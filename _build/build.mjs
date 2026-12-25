// Build script for the ASOIAF wiki: generates portals, 106 article pages, crests and the search index.
import fs from 'node:fs';
import path from 'node:path';
import {
  BUILD_DIR, SITE_DIR, PAGES_DIR, crestSvg, faviconSvg, heroSvg, esc, hexA, initials, iconSvg, fmt,
} from './lib.mjs';
import {
  site, portals, categoryMeta, loreIcons, typeIcons, bookAccents, categoryKey,
} from './data/site.mjs';
import { houses } from './data/houses.mjs';
import { charactersA } from './data/characters-a.mjs';
import { charactersB } from './data/characters-b.mjs';
import { characterExtrasA } from './data/characters-extras-a.mjs';
import { characterExtrasB } from './data/characters-extras-b.mjs';
import { places } from './data/places.mjs';
import { lore } from './data/lore.mjs';
import { history } from './data/history.mjs';
import { books } from './data/books.mjs';
import {
  renderHome, renderHousesPortal, renderCharactersPortal, renderPlacesPortal,
  renderBooksPortal, renderHistoryPortal, renderLorePortal,
} from './portals.mjs';
import { renderArticlePage } from './articles.mjs';

const characterExtras = { ...characterExtrasA, ...characterExtrasB };
const chars = [...charactersA, ...charactersB].map(c => (characterExtras[c.slug] ? { ...c, ...characterExtras[c.slug] } : c));

// ------------------------------------------------------------------ registry
const TYPE_META = {
  house: { label: 'House', portal: 'houses' },
  character: { label: 'Character', portal: 'characters' },
  place: { label: 'Place', portal: 'places' },
  lore: { label: 'Lore', portal: 'lore' },
  history: { label: 'History', portal: 'history' },
  book: { label: 'Book', portal: 'books' },
};

const portalByKey = Object.fromEntries(portals.map(p => [p.key, p]));
const registry = new Map();
for (const [type, items] of [['house', houses], ['character', chars], ['place', places], ['lore', lore], ['history', history], ['book', books]]) {
  for (const item of items) {
    if (registry.has(item.slug)) throw new Error(`Duplicate slug: ${item.slug}`);
    const portalKey = TYPE_META[type].portal;
    const portal = portalByKey[portalKey];
    registry.set(item.slug, {
      slug: item.slug, type, label: TYPE_META[type].label, portalKey, portalNav: portal.nav, portal,
      name: item.name || item.title, item,
    });
  }
}

const houseBySlug = new Map(houses.map(h => [h.slug, h]));
const nameToSlug = new Map(chars.map(c => [c.name, c.slug]));
const catByKey = Object.fromEntries(categoryMeta.map(m => [m.key, m]));
const loreAccents = {
  'nights-watch': '#8ea2bd', 'religions': '#c9a24b', 'magic': '#c46a48',
  'orders-and-societies': '#9b8bd0', 'prophecies': '#7ba6c9', 'dragons': '#b0433e',
};

function accentFor(entry) {
  const it = entry.item;
  switch (entry.type) {
    case 'house': return it.crest.field;
    case 'character': {
      const cat = categoryMeta.find(m => m.name === it.category);
      return cat ? cat.color : '#b59d7e';
    }
    case 'place': return '#6f9fc4';
    case 'lore': return loreAccents[it.slug] || '#8d7cc4';
    case 'history': return '#b8724a';
    case 'book': return bookAccents[it.slug] || '#b58a4e';
    default: return '#c9a24b';
  }
}

function emblem(entry, root, cls = '') {
  const it = entry.item;
  const type = entry.type;
  const wrap = (inner, extraStyle = '') => `<span class="emblem ${cls}"${extraStyle ? ` style="${extraStyle}"` : ''}>${inner}</span>`;
  if (type === 'house') {
    return wrap(`<img class="emblem-crest-img" src="${root}assets/img/crests/${it.slug}.svg" alt="" loading="lazy">`, `--ec:${it.crest.field};--ec-soft:${hexA(it.crest.field, 0.16)}`);
  }
  if (type === 'character') {
    if (it.house && houseBySlug.has(it.house)) {
      return wrap(`<img class="emblem-crest-img" src="${root}assets/img/crests/${it.house}.svg" alt="" loading="lazy">`, `--ec:${accentFor(entry)};--ec-soft:${hexA(accentFor(entry), 0.16)}`);
    }
    return wrap(`<span class="emblem-mono">${esc(initials(it.name))}</span>`, `--ec:${accentFor(entry)};--ec-soft:${hexA(accentFor(entry), 0.16)}`);
  }
  let icon = typeIcons[type] || 'shield';
  if (type === 'lore') icon = loreIcons[it.slug] || 'comet';
  return wrap(iconSvg(icon), `--ec:${accentFor(entry)};--ec-soft:${hexA(accentFor(entry), 0.16)}`);
}

// ------------------------------------------------------------------ chapter data
const chapterData = JSON.parse(fs.readFileSync(path.join(BUILD_DIR, 'chapter-data.json'), 'utf8'));
const chapterByBook = {
  'book-game-of-thrones': chapterData['1'],
  'book-clash-of-kings': chapterData['2'],
  'book-storm-of-swords': chapterData['3'],
  'book-feast-for-crows': chapterData['4'],
  'book-dance-with-dragons': chapterData['5'],
};

function bookStats(book) {
  const chapters = chapterByBook[book.slug];
  if (!chapters) return null;
  return {
    count: chapters.length,
    povCount: new Set(chapters.map(c => c.pov)).size,
    words: chapters.reduce((s, c) => s + c.words, 0),
    chapters,
  };
}

// ------------------------------------------------------------------ inline markup + links
const PORTAL_ALIAS = {
  home: 'index.html', houses: 'houses.html', characters: 'characters.html', places: 'places.html',
  books: 'books.html', history: 'history.html', timeline: 'history.html', lore: 'lore.html',
};
const PORTAL_TITLES = {
  home: 'Home', houses: 'Houses of Westeros', characters: 'Characters of the Saga', places: 'Places of the Seven Kingdoms',
  books: 'The Books', history: 'History of the Seven Kingdoms', timeline: 'History of the Seven Kingdoms', lore: 'Lore & Legends',
};
const broken = [];
const leftover = [];
const linkCount = { n: 0 };

function resolveLink(slug) {
  if (registry.has(slug)) return { href: `pages/${slug}.html`, title: registry.get(slug).name };
  if (PORTAL_ALIAS[slug]) return { href: PORTAL_ALIAS[slug], title: PORTAL_TITLES[slug] || slug };
  return null;
}

function emphasize(s) {
  return s
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

function inline(text, root, from) {
  let s = esc(text);
  const tokens = [];
  s = s.replace(/\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g, (m, slugRaw, labelRaw) => {
    const slug = slugRaw.trim();
    const res = resolveLink(slug);
    if (!res) {
      broken.push({ from, slug });
      return labelRaw ? labelRaw.trim() : slug;
    }
    linkCount.n += 1;
    const label = labelRaw ? emphasize(labelRaw.trim()) : esc(res.title);
    tokens.push(`<a href="${root}${res.href}" title="${esc(res.title)}">${label}</a>`);
    return `\u0000${tokens.length - 1}\u0000`;
  });
  s = emphasize(s);
  s = s.replace(/\u0000(\d+)\u0000/g, (m, idx) => tokens[Number(idx)]);
  if (s.includes('**') || s.includes('[[')) leftover.push({ from, excerpt: String(text).slice(0, 90) });
  return s;
}

const ctx = {
  registry, houseBySlug, nameToSlug, catByKey, categoryMeta, portalByKey, accentFor, emblem, inline,
  houseFilters: null, characters: chars, places, lore, history, books, bookStats, chapterByBook, chapterData,
};

// ------------------------------------------------------------------ build all pages in memory
const output = []; // { rel, html }
const portalPages = [
  ['index.html', renderHome(ctx)],
  ['houses.html', renderHousesPortal(ctx)],
  ['characters.html', renderCharactersPortal(ctx)],
  ['places.html', renderPlacesPortal(ctx)],
  ['books.html', renderBooksPortal(ctx)],
  ['history.html', renderHistoryPortal(ctx)],
  ['lore.html', renderLorePortal(ctx)],
];
for (const [rel, html] of portalPages) output.push({ rel, html });

for (const r of registry.values()) {
  output.push({ rel: `pages/${r.slug}.html`, html: renderArticlePage(r, ctx) });
}

if (broken.length) {
  console.error('Broken wiki links:');
  for (const b of broken) console.error(`  [[${b.slug}]] in ${b.from}`);
  process.exit(1);
}

// ------------------------------------------------------------------ search index
function keywords(r) {
  const it = r.item;
  const parts = [r.slug.replace(/-/g, ' '), it.epithet || '', r.label, r.portalNav, r.portal.label];
  if (r.type === 'house') parts.push(it.region, it.seat, it.words, it.sigil, it.founded, it.titles || '', (it.members || []).join(' '));
  if (r.type === 'character') {
    parts.push(it.category, it.aliases, it.titles || '', it.books, it.born || '', it.status || '');
    if (it.house && houseBySlug.has(it.house)) parts.push(houseBySlug.get(it.house).name);
    for (const rel of it.relationships || []) parts.push(rel.role || '', rel.name || (rel.slug && registry.get(rel.slug)?.name) || '', rel.note || '');
    for (const t of it.timeline || []) parts.push(t.when || '', t.title || '', t.text || '');
  }
  if (r.type === 'place') parts.push(it.type, it.region, it.ruler, it.allegiance, it.founded || '', it.mapCaption || '');
  if (r.type === 'lore' || r.type === 'history') parts.push(it.kind || '', it.era || '', (it.facts || []).flat().join(' '));
  if (r.type === 'book') parts.push(it.acronym, String(it.year), it.era, it.quote ? it.quote.src : '', (it.facts || []).flat().join(' '), 'novel book');
  parts.push((it.sections || []).map(s => s.h).join(' '));
  return parts.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
}

const searchEntries = [
  { t: 'Home', u: 'index.html', c: 'Portal', s: site.description, k: 'home start wiki a song of ice and fire game of thrones westeros essos offline' },
  ...portals.map(p => ({ t: p.title, u: p.href, c: 'Portal', s: p.blurb, k: [p.label, p.kicker, p.nav, p.count, 'portal'].join(' ') })),
  ...[...registry.values()].map(r => ({
    t: r.name, u: `pages/${r.slug}.html`, c: r.label, s: r.item.summary || '', k: keywords(r),
  })),
];

// ------------------------------------------------------------------ write files
fs.mkdirSync(PAGES_DIR, { recursive: true });
fs.mkdirSync(path.join(SITE_DIR, 'assets', 'img', 'crests'), { recursive: true });
fs.mkdirSync(path.join(SITE_DIR, 'assets', 'js'), { recursive: true });

// Clean stale generated pages/crests.
for (const dir of [PAGES_DIR, path.join(SITE_DIR, 'assets', 'img', 'crests')]) {
  for (const f of fs.readdirSync(dir)) {
    if (/\.(html|svg)$/i.test(f)) fs.unlinkSync(path.join(dir, f));
  }
}

for (const { rel, html } of output) {
  fs.writeFileSync(path.join(SITE_DIR, rel), html, 'utf8');
}

for (const h of houses) {
  fs.writeFileSync(path.join(SITE_DIR, 'assets', 'img', 'crests', `${h.slug}.svg`), crestSvg(h.crest, `Crest of ${h.name}`), 'utf8');
}
fs.writeFileSync(path.join(SITE_DIR, 'assets', 'img', 'hero.svg'), heroSvg(), 'utf8');
fs.writeFileSync(path.join(SITE_DIR, 'assets', 'img', 'favicon.svg'), faviconSvg(), 'utf8');

const indexJs = `window.WIKI_INDEX=${JSON.stringify(searchEntries)};\n`;
fs.writeFileSync(path.join(SITE_DIR, 'assets', 'js', 'search-index.js'), indexJs, 'utf8');

// ------------------------------------------------------------------ post-build link check
const errors = [];
for (const { rel, html } of output) {
  const fromDir = path.dirname(path.join(SITE_DIR, rel));
  for (const m of html.matchAll(/\b(?:href|src)="([^"]*)"/g)) {
    let url = m[1];
    if (!url || /^(https?:|mailto:|data:|javascript:)/i.test(url)) continue;
    url = url.split('#')[0].split('?')[0];
    if (!url) continue;
    const target = path.resolve(fromDir, url);
    if (!fs.existsSync(target)) errors.push(`${rel}: missing ${m[1]}`);
  }
  // anchor check within page
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(x => x[1]));
  for (const m of html.matchAll(/\bhref="#([^"]+)"/g)) {
    if (!ids.has(m[1])) errors.push(`${rel}: missing anchor #${m[1]}`);
  }
}

if (leftover.length) {
  console.log(`\nMarkup left unrendered in ${leftover.length} place(s):`);
  for (const l of leftover) console.log(`  ${l.from}: ${l.excerpt}`);
}
if (errors.length) {
  console.error(`\nLink problems (${errors.length}):`);
  for (const e of errors.slice(0, 40)) console.error('  ' + e);
  process.exit(1);
}

const typeCounts = {};
for (const r of registry.values()) typeCounts[r.type] = (typeCounts[r.type] || 0) + 1;
console.log(`Built ${output.length} pages: ${portalPages.length} portals + ${registry.size} articles.`);
console.log('Articles by type:', JSON.stringify(typeCounts));
console.log(`Resolved ${linkCount.n} wiki links; broken: ${broken.length}.`);
console.log('Index entries:', searchEntries.length, '· search-index.js', (Buffer.byteLength(indexJs) / 1024).toFixed(1) + ' KB');
console.log('Output OK: no missing targets or anchors.');
