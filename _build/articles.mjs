// Renders an individual article page: hero, infobox, table of contents, sections, book chapter data and related links.
import { basePage, esc, hexA, fmt, iconSvg, ui } from './lib.mjs';
import { tierLabels, bookAccents } from './data/site.mjs';

const ROOT = '../';

const POV_FIRST = {
  'Eddard': 'eddard-stark', 'Catelyn': 'catelyn-stark', 'Daenerys': 'daenerys-targaryen',
  'Jon': 'jon-snow', 'Arya': 'arya-stark', 'Tyrion': 'tyrion-lannister', 'Sansa': 'sansa-stark',
  'Bran': 'bran-stark', 'Davos': 'davos-seaworth', 'Theon': 'theon-greyjoy',
  'Jaime': 'jaime-lannister', 'Samwell': 'samwell-tarly',
};

function povLinkHtml(pov, ctx) {
  const slug = POV_FIRST[pov] || ctx.nameToSlug.get(pov);
  if (slug && ctx.registry.has(slug) && ctx.registry.get(slug).type === 'character') {
    return `<a href="${ROOT}pages/${slug}.html">${esc(pov)}</a>`;
  }
  return `<span>${esc(pov)}</span>`;
}

function fact(k, v) {
  if (v === undefined || v === null || String(v).trim() === '') return '';
  return `<div class="fact"><dt>${esc(k)}</dt><dd>${v}</dd></div>`;
}

function tocHtml(items) {
  return `<nav class="toc" aria-label="Contents">
  <h2 class="toc-title">Contents</h2>
  <ol class="toc-list">${items.map((t, i) => `<li><a href="#${t.id}"><span class="toc-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span>${esc(t.label)}</span></a></li>`).join('')}</ol>
</nav>`;
}

// ------------------------------------------------------------------ infoboxes
function houseInfobox(r, ctx) {
  const h = r.item;
  const known = !/^(not recorded|unknown|none)/i.test(h.words || '');
  const members = (h.members || []).map(name => {
    const slug = ctx.nameToSlug.get(name);
    return slug ? `<li><a href="${ROOT}pages/${slug}.html">${esc(name)}</a></li>` : `<li><span>${esc(name)}</span></li>`;
  }).join('');
  const facts = [
    fact('Region', esc(h.region)),
    fact('Seat', esc(h.seat)),
    fact('Words', known ? `<em>“${esc(h.words)}”</em>` : esc(h.words)),
    fact('Sigil', esc(h.sigil)),
    fact('Founded', esc(h.founded)),
    fact('Titles', esc(h.titles)),
  ].join('');
  return `<div class="infobox">
  <div class="infobox-head">
    <img class="infobox-crest" src="${ROOT}assets/img/crests/${h.slug}.svg" alt="Crest of ${esc(h.name)}" width="118" height="142">
    <p class="infobox-kicker">${esc(tierLabels[h.tier] || 'House')}</p>
    <p class="infobox-title">${esc(h.name)}</p>
    <p class="infobox-epithet">${esc(h.epithet)}</p>
  </div>
  <dl class="fact-list">${facts}</dl>
  ${members ? `<div class="infobox-section"><h3 class="infobox-subtitle">Notable members</h3><ul class="member-list">${members}</ul></div>` : ''}
</div>`;
}

function characterInfobox(r, ctx) {
  const c = r.item;
  const house = c.house ? ctx.houseBySlug.get(c.house) : null;
  const cat = ctx.categoryMeta.find(m => m.name === c.category);
  const facts = [
    fact('Born', esc(c.born)),
    c.died ? fact('Died', esc(c.died)) : fact('Status', esc(c.status)),
    fact('Titles', esc(c.titles)),
    fact('Aliases', esc(c.aliases)),
    house ? fact('House', `<a href="${ROOT}pages/${house.slug}.html">${esc(house.name)}</a>`) : '',
    fact('Allegiance', ctx.inline(c.allegiance, ROOT, c.slug)),
    fact('Appears in', esc(c.books)),
  ].join('');
  const quote = c.quote
    ? `<blockquote class="infobox-quote"><p>“${esc(c.quote.text)}”</p><cite>— ${esc(c.quote.src)}</cite></blockquote>`
    : '';
  return `<div class="infobox">
  <div class="infobox-head">
    ${ctx.emblem(r, ROOT, 'emblem-xl infobox-emblem')}
    <p class="infobox-kicker"><span class="cat-dot" style="--cat:${cat ? cat.color : '#b59d7e'}" aria-hidden="true"></span>${esc(c.category)}</p>
    <p class="infobox-title">${esc(c.name)}</p>
    <p class="infobox-epithet">${esc(c.epithet)}</p>
  </div>
  <dl class="fact-list">${facts}</dl>
  ${quote}
</div>`;
}

function placeInfobox(r, ctx) {
  const p = r.item;
  const src = `${ROOT}assets/img/maps/${p.map}.svg`;
  const facts = [
    fact('Type', esc(p.type)),
    fact('Region', esc(p.region)),
    fact('Ruler', esc(p.ruler)),
    fact('Allegiance', ctx.inline(p.allegiance, ROOT, p.slug)),
    fact('Founded', esc(p.founded)),
  ].join('');
  return `<div class="infobox">
  <div class="infobox-head infobox-head--place">
    <button type="button" class="map-thumb" data-lightbox-src="${src}" data-lightbox-title="${esc(p.name)}" data-lightbox-caption="${esc(p.mapCaption || '')}" data-lightbox-group="place-map-${p.slug}" aria-label="Enlarge map: ${esc(p.mapCaption || p.name)}">
      <img src="${src}" alt="${esc(p.mapCaption || p.name)}" loading="lazy">
      <span class="map-thumb-zoom">${ui.zoom} Enlarge map</span>
    </button>
    <p class="infobox-kicker">${esc(p.type)}</p>
    <p class="infobox-title">${esc(p.name)}</p>
    <p class="infobox-epithet">${esc(p.epithet)}</p>
  </div>
  <dl class="fact-list">${facts}</dl>
  ${p.mapCaption ? `<p class="infobox-map-caption">${esc(p.mapCaption)}</p>` : ''}
</div>`;
}

function loreInfobox(r, ctx) {
  const l = r.item;
  const facts = (l.facts || []).map(([k, v]) => fact(k, ctx.inline(v, ROOT, l.slug))).join('');
  return `<div class="infobox">
  <div class="infobox-head">
    ${ctx.emblem(r, ROOT, 'emblem-xl infobox-emblem')}
    <p class="infobox-kicker">${esc(l.kind || 'Lore')}</p>
    <p class="infobox-title">${esc(l.name)}</p>
    <p class="infobox-epithet">${esc(l.epithet)}</p>
  </div>
  <dl class="fact-list">${facts}</dl>
</div>`;
}

function historyInfobox(r, ctx) {
  const h = r.item;
  const facts = [
    fact('Era', esc(h.era)),
    ...(h.facts || []).map(([k, v]) => fact(k, ctx.inline(v, ROOT, h.slug))),
  ].join('');
  return `<div class="infobox">
  <div class="infobox-head">
    ${ctx.emblem(r, ROOT, 'emblem-xl infobox-emblem')}
    <p class="infobox-kicker">${esc(h.kind || 'History')}</p>
    <p class="infobox-title">${esc(h.name)}</p>
    <p class="infobox-epithet">${esc(h.epithet)}</p>
  </div>
  <dl class="fact-list">${facts}</dl>
</div>`;
}

function bookInfobox(r, ctx) {
  const b = r.item;
  const st = ctx.bookStats(b);
  const accent = bookAccents[b.slug];
  const facts = [
    fact('Published', String(b.year)),
    fact('In-world era', esc(b.era)),
    fact('Series', `A Song of Ice and Fire · Book ${b.order} of 5`),
    ...(st ? [fact('Length', `${fmt(st.count)} entries · ${fmt(st.words)} words`)] : [fact('Chapter table', 'Not included')]),
    ...(b.facts || []).map(([k, v]) => fact(k, ctx.inline(v, ROOT, b.slug))),
  ].join('');
  return `<div class="infobox infobox-book" style="--bc:${accent}">
  <div class="infobox-head infobox-head--book">
    <div class="book-plate"><span class="book-order">Book ${b.order}</span><span class="book-acronym">${esc(b.acronym)}</span><span class="book-plate-title">${esc(b.title)}</span><span class="book-year">${b.year}</span></div>
    <p class="infobox-kicker">A Song of Ice and Fire · Book ${b.order} of 5</p>
    <p class="infobox-title">${esc(b.title)}</p>
    <p class="infobox-epithet">Published ${b.year} · set in ${esc(b.era)}</p>
  </div>
  <blockquote class="infobox-quote"><p>“${esc(b.quote.text)}”</p><cite>— ${esc(b.quote.src)}</cite></blockquote>
  <dl class="fact-list">${facts}</dl>
</div>`;
}

// ------------------------------------------------------------------ book chapters
function chapterSection(r, ctx) {
  const book = r.item;
  const chapters = ctx.chapterByBook[book.slug];
  if (!chapters) return '';

  const map = new Map();
  for (const ch of chapters) {
    const e = map.get(ch.pov) || { pov: ch.pov, count: 0, words: 0 };
    e.count += 1; e.words += ch.words;
    map.set(ch.pov, e);
  }
  const rows = [...map.values()].sort((a, b) => b.count - a.count || b.words - a.words || a.pov.localeCompare(b.pov));
  const totalWords = chapters.reduce((s, ch) => s + ch.words, 0);
  const povRows = rows.map(v => {
    const pct = (v.words / totalWords * 100).toFixed(1);
    return `<div class="pov-row">
      <div class="pov-name">${povLinkHtml(v.pov, ctx)}</div>
      <div class="pov-track" aria-hidden="true"><span style="width:${pct}%"></span></div>
      <div class="pov-num"><strong>${v.count}</strong> ${v.count === 1 ? 'chapter' : 'chapters'} <span class="pov-dot" aria-hidden="true">·</span> ${fmt(v.words)} words</div>
    </div>`;
  }).join('');

  const tableRows = chapters.map(ch => {
    const multi = ch.title && ch.title !== ch.pov && !/^(Prologue|Epilogue)$/i.test(ch.pov);
    const cell = multi
      ? `<span class="ct-title">${esc(ch.title)}</span><span class="ct-pov">${esc(ch.pov)}</span>`
      : `<span class="ct-title">${esc(ch.pov === 'Prologue' || ch.pov === 'Epilogue' ? ch.pov : (ch.title || ch.pov))}</span>`;
    return `<tr><td class="ch-num">${esc(ch.numLabel)}</td><td>${cell}</td><td class="num">${fmt(ch.words)}</td></tr>`;
  }).join('');

  return `<section class="article-section chapter-block" id="chapters">
  <h2><span class="h-mark" aria-hidden="true">◆</span>Chapters &amp; POVs</h2>
  <p class="chapter-intro">How <em>${esc(book.title)}</em> is structured, drawn from the digital edition: <strong>${chapters.length} entries</strong> and <strong>${fmt(totalWords)} words</strong> in all.</p>
  <div class="pov-panel">
    <div class="pov-panel-head"><h3 class="subhead">Points of view</h3><span class="pov-total">${rows.length} POVs · ${fmt(totalWords)} words</span></div>
    <div class="pov-list">${povRows}</div>
    <p class="chart-note">Bars show each point of view’s share of the novel’s word count; prologues and epilogues are counted as their own.</p>
  </div>
  <details class="chapter-details">
    <summary><span class="ch-sum-title">Chapter-by-chapter table</span><span class="ch-sum-meta">${chapters.length} entries <span class="chev" aria-hidden="true">${ui.chevronDown}</span></span></summary>
    <div class="table-scroll" tabindex="0" role="region" aria-label="Chapter-by-chapter table">
      <table class="chapter-table">
        <thead><tr><th scope="col" class="ch-num">#</th><th scope="col">POV / Chapter</th><th scope="col" class="num">Words</th></tr></thead>
        <tbody>${tableRows}</tbody>
        <tfoot><tr><td class="ch-num"></td><td>Total · ${chapters.length} entries</td><td class="num">${fmt(totalWords)}</td></tr></tfoot>
      </table>
    </div>
  </details>
  <p class="chapter-footnote">${iconSvg('scroll')}<span>Counts come from the digital edition of this novel and are approximate; they include the prologue${chapters.some(c => c.pov === 'Epilogue') ? ' and epilogue' : ''}.</span></p>
</section>`;
}

// ------------------------------------------------------------------ character depth
function povSlug(pov, ctx) {
  return POV_FIRST[pov] || ctx.nameToSlug.get(pov) || null;
}

function characterChapters(c, ctx) {
  const groups = [];
  for (const book of [...ctx.books].sort((a, b) => a.order - b.order)) {
    const rows = (ctx.chapterByBook[book.slug] || []).filter(ch => povSlug(ch.pov, ctx) === c.slug);
    if (!rows.length) continue;
    groups.push({ book, rows, words: rows.reduce((s, ch) => s + ch.words, 0) });
  }
  return groups;
}

function relationshipSection(c, ctx) {
  const rels = c.relationships || [];
  if (!rels.length) return '';
  const cards = rels.map(rel => {
    const entry = rel.slug ? ctx.registry.get(rel.slug) : null;
    const name = entry ? entry.name : (rel.name || rel.slug || '');
    const emblem = entry
      ? `<a class="rel-emblem" href="${ROOT}pages/${entry.slug}.html" tabindex="-1" aria-hidden="true">${ctx.emblem(entry, ROOT, 'emblem-sm')}</a>`
      : '';
    const nameHtml = entry
      ? `<a class="rel-name" href="${ROOT}pages/${entry.slug}.html">${esc(name)}</a>`
      : `<span class="rel-name">${esc(name)}</span>`;
    return `<li class="rel-card">
      ${emblem}
      <div class="rel-body">
        <p class="rel-role">${esc(rel.role || '')}</p>
        ${nameHtml}
        ${rel.note ? `<p class="rel-note">${ctx.inline(rel.note, ROOT, c.slug)}</p>` : ''}
      </div>
    </li>`;
  }).join('');
  return `<section class="article-section char-relations" id="relationships">
  <h2><span class="h-mark" aria-hidden="true">◆</span>Relationships</h2>
  <p class="char-section-intro">The people, houses and places that shaped ${esc(c.name)}’s story.</p>
  <ul class="rel-grid">${cards}</ul>
</section>`;
}

function timelineSection(c, ctx) {
  const items = c.timeline || [];
  if (!items.length) return '';
  const rows = items.map(t => `<li class="char-timeline-item">
    <span class="char-timeline-dot" aria-hidden="true"></span>
    <div class="char-timeline-when">${esc(t.when || '')}</div>
    <div class="char-timeline-body">
      ${t.title ? `<h3>${esc(t.title)}</h3>` : ''}
      ${t.text ? `<p>${ctx.inline(t.text, ROOT, c.slug)}</p>` : ''}
    </div>
  </li>`).join('');
  return `<section class="article-section char-timeline" id="timeline">
  <h2><span class="h-mark" aria-hidden="true">◆</span>Timeline</h2>
  <p class="char-section-intro">Key moments in ${esc(c.name)}’s life, from the histories and the five published novels. Dates are approximate where the books leave them unstated.</p>
  <ol class="char-timeline-list">${rows}</ol>
</section>`;
}

function appearancesSection(c, groups) {
  if (!groups.length) return '';
  const totalChapters = groups.reduce((s, g) => s + g.rows.length, 0);
  const totalWords = groups.reduce((s, g) => s + g.words, 0);
  const cards = groups.map(g => {
    const chips = g.rows.map(ch => {
      const titled = ch.title && ch.title !== ch.pov && !/^(Prologue|Epilogue)$/i.test(ch.pov);
      return `<li class="appearance-chip${titled ? ' has-title' : ''}">
        <span class="appearance-num">${esc(ch.numLabel)}</span>${titled ? `<span class="appearance-title">${esc(ch.title)}</span>` : ''}
        <span class="appearance-words">${fmt(ch.words)} words</span>
      </li>`;
    }).join('');
    return `<article class="appearance-book">
      <div class="appearance-book-head">
        <h3><a href="${ROOT}pages/${g.book.slug}.html">${esc(g.book.title)}</a></h3>
        <span>${g.rows.length} ${g.rows.length === 1 ? 'chapter' : 'chapters'} · ${fmt(g.words)} words</span>
      </div>
      <ol class="appearance-list">${chips}</ol>
    </article>`;
  }).join('');
  return `<section class="article-section char-appearances" id="chapters">
  <h2><span class="h-mark" aria-hidden="true">◆</span>Chapter appearances</h2>
  <p class="char-section-intro">Chapters narrated from ${esc(c.name)}’s point of view — <strong>${totalChapters} ${totalChapters === 1 ? 'chapter' : 'chapters'}</strong> and <strong>${fmt(totalWords)} words</strong>. This counts POV chapters only; chapters where ${esc(c.name)} appears without a point of view are not included.</p>
  <div class="appearance-books">${cards}</div>
</section>`;
}

// ------------------------------------------------------------------ page
export function renderArticlePage(r, ctx, contentHtml) {
  const it = r.item;
  const type = r.type;
  const portal = ctx.portalByKey[r.portalKey];
  const accent = ctx.accentFor(r);
  const accentSoft = hexA(accent, 0.16);
  const accentLine = hexA(accent, 0.42);
  const style = `--accent:${accent};--accent-soft:${accentSoft};--accent-line:${accentLine}`;

  // Hero chips.
  const chips = [];
  if (type === 'house') {
    chips.push(`<span class="chip">${esc(tierLabels[it.tier] || 'House')}</span>`);
    chips.push(`<span class="chip">${ui.pin}${esc(it.region)}</span>`);
    chips.push(`<span class="chip">${esc(it.seat)}</span>`);
  } else if (type === 'character') {
    const cat = ctx.categoryMeta.find(m => m.name === it.category);
    const house = it.house ? ctx.houseBySlug.get(it.house) : null;
    chips.push(`<span class="chip"><span class="cat-dot" style="--cat:${cat ? cat.color : '#b59d7e'}" aria-hidden="true"></span>${esc(it.category)}</span>`);
    if (house) chips.push(`<a class="chip chip-link" href="${ROOT}pages/${house.slug}.html">${esc(house.name)}</a>`);
    if (it.books) chips.push(`<span class="chip chip-muted">${esc(it.books.split(',')[0].replace(/\s*\(POV\)\s*/, '') + (it.books.includes(',') ? ' +' + (it.books.split(',').length - 1) + ' more' : ''))}</span>`);
  } else if (type === 'place') {
    chips.push(`<span class="chip">${esc(it.type)}</span>`);
    chips.push(`<span class="chip">${ui.pin}${esc(it.region)}</span>`);
  } else if (type === 'lore') {
    chips.push(`<span class="chip">${esc(it.kind || 'Lore')}</span>`);
    const f = (it.facts || [])[0];
    if (f) chips.push(`<span class="chip chip-muted">${esc(f[0])}: ${esc(f[1])}</span>`);
  } else if (type === 'history') {
    chips.push(`<span class="chip">${esc(it.era)}</span>`);
    chips.push(`<span class="chip chip-muted">${esc(it.kind || 'History')}</span>`);
  } else if (type === 'book') {
    chips.push(`<span class="chip">Book ${it.order} of 5</span>`);
    chips.push(`<span class="chip">Published ${it.year}</span>`);
    chips.push(`<span class="chip chip-muted">Set in ${esc(it.era)}</span>`);
  }

  const hero = `<section class="article-hero" style="${style}">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${ROOT}index.html">Home</a><span class="crumb-sep" aria-hidden="true">/</span><a href="${ROOT}${portal.href}">${esc(portal.nav)}</a><span class="crumb-sep" aria-hidden="true">/</span><span aria-current="page">${esc(r.name)}</span></nav>
    <div class="article-heading">
      <p class="kicker"><span class="kicker-mark" aria-hidden="true"></span>${esc(portal.kicker)}</p>
      <h1>${esc(r.name)}</h1>
      <p class="article-epithet">${esc(it.epithet || '')}</p>
      <p class="article-lead">${esc(it.summary || '')}</p>
      <div class="meta-chips">${chips.join('')}</div>
    </div>
  </div>
</section>`;

  const infobox = type === 'house' ? houseInfobox(r, ctx)
    : type === 'character' ? characterInfobox(r, ctx)
    : type === 'place' ? placeInfobox(r, ctx)
    : type === 'lore' ? loreInfobox(r, ctx)
    : type === 'history' ? historyInfobox(r, ctx)
    : bookInfobox(r, ctx);

  const tocItems = it.sections.map((s, i) => ({ id: `s${i + 1}`, label: s.h }));
  const charChapters = type === 'character' ? characterChapters(it, ctx) : [];
  if (type === 'character') {
    if ((it.relationships || []).length) tocItems.push({ id: 'relationships', label: 'Relationships' });
    if ((it.timeline || []).length) tocItems.push({ id: 'timeline', label: 'Timeline' });
    if (charChapters.length) tocItems.push({ id: 'chapters', label: 'Chapter appearances' });
  }
  if (type === 'book') tocItems.push({ id: 'chapters', label: 'Chapters & POVs' });

  const sectionsHtml = it.sections.map((s, i) => `<section class="article-section" id="s${i + 1}">
  <h2><span class="h-mark" aria-hidden="true">◆</span>${esc(s.h)}</h2>
  ${s.p.map(p => String(p).split(/\n+/).filter(Boolean).map(x => `<p>${ctx.inline(x, ROOT, r.slug)}</p>`).join('')).join('')}
</section>`).join('');

  const chapterHtml = type === 'book' ? chapterSection(r, ctx) : '';
  const characterDepthHtml = type === 'character'
    ? `${relationshipSection(it, ctx)}\n${timelineSection(it, ctx)}\n${appearancesSection(it, charChapters)}`
    : '';

  const layout = `<div class="article-layout" style="${style}">
  <aside class="sidebar" aria-label="Article details">
    ${infobox}
    ${tocHtml(tocItems)}
  </aside>
  <article class="prose">
    ${sectionsHtml}
    ${characterDepthHtml}
    ${chapterHtml}
  </article>
</div>`;

  // Related pages.
  const related = (it.related || []).map(slug => ctx.registry.get(slug)).filter(Boolean);
  const relatedHtml = related.length ? `<section class="related">
  <div class="wrap">
    <div class="section-head">
      <div class="section-head-main">
        <p class="kicker"><span class="kicker-mark" aria-hidden="true"></span>Continue exploring</p>
        <h2 class="section-title">Related pages</h2>
      </div>
    </div>
    <div class="related-grid">${related.map(x => {
      const a = ctx.accentFor(x);
      return `<a class="related-card" href="${ROOT}pages/${x.slug}.html" style="--accent:${a};--accent-soft:${hexA(a, 0.14)}">
      ${ctx.emblem(x, ROOT, 'emblem-sm')}
      <span class="related-text"><span class="related-kind">${esc(x.label)} · ${esc(x.portalNav)}</span><span class="related-name">${esc(x.name)}</span><span class="related-epi">${esc(x.item.epithet || '')}</span></span>
      <span class="related-arrow" aria-hidden="true">${ui.arrow}</span>
    </a>`;
    }).join('')}</div>
  </div>
</section>` : '';

  return basePage({
    root: ROOT, title: r.name, desc: `${it.summary || ''}`, bodyClass: `page-article page-type-${type}`, active: r.portalKey, content: `${hero}\n${layout}\n${relatedHtml}`,
  });
}
