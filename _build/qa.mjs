// Post-build QA for the ASOIAF wiki.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const SITE = path.resolve(import.meta.dirname, '..');
const issues = [];
const warn = (m) => issues.push(m);

function walk(dir, out = []) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, f.name);
    if (f.isDirectory()) walk(fp, out);
    else if (f.name.endsWith('.html')) out.push(fp);
  }
  return out;
}
const files = walk(SITE);
const pages = files.filter(f => /[\\/]pages[\\/]/.test(f));
const portals = files.filter(f => !/[\\/]pages[\\/]/.test(f));

let dataAttrBad = 0, externalRuntime = 0, strays = 0, idsDup = 0, emptyLinks = 0;
const titleCounts = new Map();

for (const fp of files) {
  const rel = path.relative(SITE, fp).replace(/\\/g, '/');
  const html = fs.readFileSync(fp, 'utf8');
  // stray markup
  if (/\[\[|\*\*/.test(html)) warn(`${rel}: unrendered wiki markup`);
  if (/\bundefined\b|\[object Object\]|&amp;amp;|&amp;lt;/.test(html)) warn(`${rel}: suspicious token`);
  // duplicate ids
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  const seen = new Set();
  for (const id of ids) { if (seen.has(id)) { idsDup++; warn(`${rel}: duplicate id #${id}`); } seen.add(id); }
  // empty / placeholder hrefs
  for (const m of html.matchAll(/\bhref=""/g)) { emptyLinks++; warn(`${rel}: empty href`); }
  // data-lightbox targets
  for (const m of html.matchAll(/data-lightbox-src="([^"]+)"/g)) {
    const t = path.resolve(path.dirname(fp), m[1]);
    if (!fs.existsSync(t)) { dataAttrBad++; warn(`${rel}: missing lightbox target ${m[1]}`); }
  }
  // runtime external resources: link stylesheet, script src, img src
  for (const m of html.matchAll(/<(?:link|script|img|source|iframe)\b[^>]*?(?:href|src)="(https?:\/\/[^"]+)"/g)) {
    externalRuntime++; warn(`${rel}: external runtime resource ${m[1]}`);
  }
  // links with target blank rel
  for (const m of html.matchAll(/<a [^>]*target="_blank"[^>]*>/g)) {
    if (!/rel="noopener/.test(m[0])) warn(`${rel}: target=_blank without rel=noopener`);
  }
  // title duplicates
  const tm = html.match(/<title>([^<]+)<\/title>/);
  if (tm) { const t = tm[1]; if (titleCounts.has(t)) warn(`duplicate title: ${t} (${rel} and ${titleCounts.get(t)})`); else titleCounts.set(t, rel); }
  // text content trailing weirdness
  if (/<p>\s*<\/p>/.test(html)) warn(`${rel}: empty paragraph`);
  if (/<h2[^>]*>\s*<\/h2>/.test(html)) warn(`${rel}: empty h2`);
  // stray leftover noise patterns
  if (/No —|Hmm|Wait\b/.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) warn(`${rel}: prose noise?`);
}

// search index check
let idx = [];
try {
  const code = fs.readFileSync(path.join(SITE, 'assets/js/search-index.js'), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);
  idx = sandbox.window.WIKI_INDEX || [];
} catch (e) { warn('search index parse failed: ' + e.message); }
for (const e of idx) {
  if (!e.t || !e.u || !e.c || !e.s || !e.k) warn('index entry missing field: ' + JSON.stringify(e.t));
  const target = path.join(SITE, e.u);
  if (!fs.existsSync(target)) warn('index target missing: ' + e.u);
  if (!fs.existsSync(path.join(SITE, 'pages', e.u.replace(/^pages\//, ''))) && !e.u.endsWith('.html')) warn('bad index url ' + e.u);
}

// chapter table sanity: aggregate totals
const cd = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'chapter-data.json'), 'utf8'));
const sums = {};
for (const k of Object.keys(cd)) {
  const rows = cd[k];
  sums[k] = { rows: rows.length, words: rows.reduce((s, r) => s + r.words, 0), povs: new Set(rows.map(r => r.pov)).size };
}
for (const k of ['1', '2', '3', '4', '5']) {
  if (!sums[k]) { warn(`chapter-data missing book ${k}`); continue; }
  if (sums[k].rows < 40) warn(`chapter-data book ${k}: only ${sums[k].rows} entries`);
  if (sums[k].words < 200000) warn(`chapter-data book ${k}: only ${sums[k].words} words`);
  for (const row of cd[k]) {
    if (!row.title || !row.pov || !row.numLabel || !(row.words > 0)) warn(`chapter-data book ${k}: malformed row ${JSON.stringify(row)}`);
  }
}

// schematic maps: all four SVGs present, no scanned PNGs or stale references
for (const name of ['the-north', 'the-south', 'beyond-the-wall', 'summer-sea']) {
  if (!fs.existsSync(path.join(SITE, 'assets', 'img', 'maps', `${name}.svg`))) warn(`missing schematic map ${name}.svg`);
  if (fs.existsSync(path.join(SITE, 'assets', 'img', 'maps', `${name}.png`))) warn(`stale scanned map still present: ${name}.png`);
}
for (const fp of files) {
  const rel = path.relative(SITE, fp).replace(/\\/g, '/');
  const html = fs.readFileSync(fp, 'utf8');
  if (/assets\/img\/maps\/[a-z-]+\.png/.test(html)) warn(`${rel}: references a removed PNG map`);
  if (/Reproduced from the ebook editions|Four maps from the novels|maps taken from the novels/.test(html)) warn(`${rel}: stale map credit/copy`);
  if (/the past every player remembers|deaths of Jon Arryn/.test(html)) warn(`${rel}: old copy error`);
}

// character depth: every POV character with a page has relationships, a timeline and chapter appearances
const POV_CHARACTER_PAGES = [
  'eddard-stark', 'catelyn-stark', 'sansa-stark', 'arya-stark', 'bran-stark', 'jon-snow',
  'daenerys-targaryen', 'tyrion-lannister', 'jaime-lannister', 'cersei-lannister', 'davos-seaworth',
  'theon-greyjoy', 'samwell-tarly', 'brienne-of-tarth', 'asha-greyjoy', 'quentyn-martell',
  'barristan-selmy', 'arianne-martell', 'melisandre',
];
for (const slug of POV_CHARACTER_PAGES) {
  const fp = path.join(SITE, 'pages', `${slug}.html`);
  if (!fs.existsSync(fp)) { warn(`POV character page missing: ${slug}.html`); continue; }
  const html = fs.readFileSync(fp, 'utf8');
  if (!/class="article-section char-relations"/.test(html)) warn(`${slug}: missing relationships section`);
  if (!/class="article-section char-timeline"/.test(html)) warn(`${slug}: missing timeline section`);
  if (!/class="article-section char-appearances"/.test(html)) warn(`${slug}: missing chapter appearances section`);
  if (!/class="rel-card"/.test(html) || !/class="char-timeline-item"/.test(html) || !/class="appearance-chip/.test(html)) warn(`${slug}: character depth section is empty`);
}

// CSS checks
const css = fs.readFileSync(path.join(SITE, 'assets/css/style.css'), 'utf8');
const open = (css.match(/\{/g) || []).length, close = (css.match(/\}/g) || []).length;
if (open !== close) warn(`CSS brace mismatch: ${open} { vs ${close} }`);
const fontsCss = fs.readFileSync(path.join(SITE, 'assets/css/fonts.css'), 'utf8');
const fontRefs = [...fontsCss.matchAll(/url\(['"]?([^'")]+)['"]?\)/g)].map(m => m[1].replace(/[?#].*$/, ''));
for (const f of fontRefs) { const t = path.resolve(path.join(SITE, 'assets/css'), f); if (!fs.existsSync(t)) warn('missing font ' + f); }

// CSS class usage audit: classes used in HTML but not in CSS (rough; informational)
const defined = new Set();
for (const m of css.matchAll(/\.([a-zA-Z_][\w-]*)/g)) defined.add(m[1]);
const used = new Map();
for (const fp of files) {
  const html = fs.readFileSync(fp, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '');
  for (const m of html.matchAll(/\bclass="([^"]+)"/g)) {
    for (const c of m[1].split(/\s+/)) if (c) used.set(c, (used.get(c) || 0) + 1);
  }
}
const undefClasses = [...used.keys()].filter(c => !defined.has(c) && !c.startsWith('is-')).sort();

console.log(`HTML files: ${files.length} (${portals.length} portals, ${pages.length} pages)`);
console.log(`Search index: ${idx.length} entries; bad targets: ${idx.filter(e => !fs.existsSync(path.join(SITE, e.u))).length}`);
console.log('Chapter sums:', JSON.stringify(sums));
console.log('CSS classes used in HTML but not defined:', undefClasses.length ? undefClasses.join(', ') : '(none)');
console.log('CSS bytes:', css.length, '| open/close braces:', open, close, '| font files:', fontRefs.length);
console.log('Issues:', issues.length);
for (const i of issues.slice(0, 40)) console.log(' -', i);
