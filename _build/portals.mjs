// Renders the home page and the six portal pages. Each function returns a full HTML document.
import { basePage, esc, hexA, fmt, iconSvg, ui, initials } from './lib.mjs';
import {
  site, portals, home, categoryMeta, houseFilters, loreIcons, typeIcons, bookAccents,
  mapGallery, historyOrder, historyEarlier, tierLabels, categoryKey,
} from './data/site.mjs';
import { houses } from './data/houses.mjs';
import { books } from './data/books.mjs';

const crumbs = (label) => `<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span class="crumb-sep" aria-hidden="true">/</span><span aria-current="page">${esc(label)}</span></nav>`;

function pageHead({ kicker, title, lead, icon, accent, chips = [] }) {
  return `<section class="page-head" style="--accent:${accent};--accent-soft:${hexA(accent, 0.16)};--accent-line:${hexA(accent, 0.42)}">
  <span class="page-head-ghost" aria-hidden="true">${iconSvg(icon)}</span>
  <div class="wrap page-head-inner">
    ${crumbs(title)}
    <p class="kicker"><span class="kicker-mark" aria-hidden="true"></span>${esc(kicker)}</p>
    <h1>${esc(title)}</h1>
    <p class="page-lead">${esc(lead)}</p>
    ${chips.length ? `<div class="page-chips">${chips.map(c => `<span class="stat-pill">${esc(c)}</span>`).join('')}</div>` : ''}
  </div>
</section>`;
}

const sectionHead = (kicker, title, lead, extra = '') => `<div class="section-head">
  <div class="section-head-main">
    <p class="kicker"><span class="kicker-mark" aria-hidden="true"></span>${esc(kicker)}</p>
    <h2 class="section-title">${esc(title)}</h2>
  </div>
  ${lead ? `<p class="section-lead">${lead}</p>` : ''}
  ${extra}
</div>`;

// ------------------------------------------------------------------ HOME
export function renderHome(ctx) {
  const great = houses.filter(h => h.tier === 'great');
  const portalCards = portals.map(p => `<a class="portal-card" href="${p.href}" style="--accent:${p.accent};--accent-soft:${hexA(p.accent, 0.15)};--accent-line:${hexA(p.accent, 0.4)}">
    <span class="portal-ghost" aria-hidden="true">${iconSvg(p.icon)}</span>
    <span class="portal-icon">${iconSvg(p.icon)}</span>
    <span class="portal-kicker">${esc(p.kicker)}</span>
    <h3 class="portal-title">${esc(p.title)}</h3>
    <p class="portal-blurb">${esc(p.blurb)}</p>
    <span class="portal-foot"><span class="portal-count">${esc(p.count)}</span><span class="portal-go">${esc(p.cta)} ${ui.arrow}</span></span>
  </a>`).join('');

  const crestTiles = great.map(h => `<a class="crest-tile" href="pages/${h.slug}.html" style="--tint:${hexA(h.crest.field, 0.16)};--accent:${h.crest.field}">
    <img src="assets/img/crests/${h.slug}.svg" alt="Crest of ${esc(h.name)}" width="72" height="86" loading="lazy">
    <span class="crest-tile-name">${esc(h.name.replace(/^House /, ''))}</span>
    <span class="crest-tile-words">“${esc(h.words)}”</span>
  </a>`).join('');

  const spines = books.map(b => `<a class="book-spine" href="pages/${b.slug}.html" style="--bc:${bookAccents[b.slug]};--bc-soft:${hexA(bookAccents[b.slug], 0.2)}">
    <span class="spine-top"><span class="spine-order">Book ${b.order}</span><span class="spine-year">${b.year}</span></span>
    <span class="spine-acronym">${esc(b.acronym)}</span>
    <span class="spine-title">${esc(b.title)}</span>
    <span class="spine-quote">${esc(b.quote.text)}</span>
    <span class="spine-go">Open guide ${ui.arrow}</span>
  </a>`).join('');

  const startCards = home.startHere.map(s => {
    const r = ctx.registry.get(s.slug);
    if (!r) throw new Error(`startHere slug missing: ${s.slug}`);
    const accent = ctx.accentFor(r);
    return `<a class="start-card" href="pages/${r.slug}.html" style="--accent:${accent};--accent-soft:${hexA(accent, 0.14)}">
      <span class="start-emblem">${ctx.emblem(r, '', 'emblem-md')}</span>
      <span class="start-body">
        <span class="start-kicker">${esc(s.kicker)}</span>
        <span class="start-name">${esc(r.name)}</span>
        <span class="start-blurb">${esc(s.blurb)}</span>
        <span class="start-link">Open article ${ui.arrow}</span>
      </span>
    </a>`;
  }).join('');

  const content = `<section class="hero">
  <img class="hero-art" src="assets/img/hero.svg" alt="" aria-hidden="true">
  <div class="hero-veil" aria-hidden="true"></div>
  <div class="wrap hero-inner">
    <p class="hero-kicker"><span class="kicker-line" aria-hidden="true"></span>${esc(home.kicker)}</p>
    <h1 class="hero-title">${esc(home.title)}</h1>
    <p class="hero-sub">${esc(home.subtitle)}</p>
    <p class="hero-lead">${esc(home.lead)}</p>
    <div class="hero-actions">
      <a class="btn btn-gold" href="characters.html">Explore the characters ${ui.arrow}</a>
      <a class="btn btn-ghost" href="books.html">Read the books</a>
      <button class="btn btn-quiet" type="button" data-random>${ui.die} Random page</button>
    </div>
    <div class="hero-stats" role="list" aria-label="Wiki at a glance">
      ${home.stats.map(s => `<div class="hero-stat" role="listitem"><span class="hero-stat-n">${esc(s.n)}</span><span class="hero-stat-l">${esc(s.l)}</span></div>`).join('')}
    </div>
  </div>
</section>

<section class="section portals-section">
  <div class="wrap">
    ${sectionHead('Find your way', 'Six portals into the saga', `Every article is reachable from these doors — or press <kbd class="kbd">Ctrl K</kbd> anywhere and search.`)}
    <div class="portal-grid">${portalCards}</div>
  </div>
</section>

<section class="section houses-strip-section">
  <div class="wrap">
    ${sectionHead('Heraldry & bloodlines', 'The Great Houses', `Nine houses rule the Seven Kingdoms and the Iron Islands. Their words are the ones every child in Westeros learns.`, `<a class="section-link" href="houses.html">All 18 houses ${ui.arrow}</a>`)}
    <div class="crest-strip">${crestTiles}</div>
  </div>
</section>

<section class="section shelf-section">
  <div class="wrap">
    ${sectionHead(home.shelfKicker, home.shelfTitle, esc(home.shelfNote), `<a class="section-link" href="books.html">The reading guide ${ui.arrow}</a>`)}
    <div class="book-spines">${spines}</div>
  </div>
</section>

<section class="section start-section">
  <div class="wrap">
    ${sectionHead('New to the wiki?', 'Start here', 'Six good doors into a very large world — or open a random page and see where the raven takes you.')}
    <div class="start-grid">${startCards}</div>
  </div>
</section>

<section class="section notes-section">
  <div class="wrap field-notes">
    <div class="field-note"><span class="field-note-icon">${iconSvg('shield')}</span><div><h3>Hand-written &amp; concise</h3><p>106 articles covering the published novels — each a short, readable guide rather than a dump of chapter text.</p></div></div>
    <div class="field-note"><span class="field-note-icon">${iconSvg('tower')}</span><div><h3>Four original maps</h3><p>Pore over schematic maps of the North, the South, the lands beyond the Wall and the Summer Sea, drawn for this wiki.</p></div></div>
    <div class="field-note"><span class="field-note-icon">${iconSvg('scroll')}</span><div><h3>Offline from a saved copy</h3><p>No accounts, no tracking and no network needed once you save the site: open it from disk, search with <kbd class="kbd">Ctrl K</kbd>, and switch to a light theme.</p></div></div>
  </div>
</section>`;

  return basePage({
    root: '', title: site.name, desc: site.description, bodyClass: 'page-home', active: 'home', content,
  });
}

// ------------------------------------------------------------------ HOUSES
function houseCard(h) {
  const known = !/^(not recorded|unknown|none)/i.test(h.words || '');
  return `<article class="house-card" data-tier="${h.tier}" style="--tint:${hexA(h.crest.field, 0.14)};--accent:${h.crest.field};--accent-soft:${hexA(h.crest.field, 0.14)}">
  <div class="house-card-top">
    <a class="house-crest-link" href="pages/${h.slug}.html" tabindex="-1" aria-hidden="true"><img class="house-crest" src="assets/img/crests/${h.slug}.svg" alt="" width="94" height="113" loading="lazy"></a>
    <div class="house-card-head">
      <p class="card-kicker">${esc(tierLabels[h.tier])} · ${esc(h.region)}</p>
      <h3 class="house-name"><a href="pages/${h.slug}.html">${esc(h.name)}</a></h3>
      <p class="house-epithet">${esc(h.epithet)}</p>
    </div>
  </div>
  ${known ? `<p class="house-words"><span class="quote-mark" aria-hidden="true">“</span>${esc(h.words)}<span class="quote-mark" aria-hidden="true">”</span></p>` : `<p class="house-words is-none">${esc(h.words)}</p>`}
  <p class="house-summary">${esc(h.summary)}</p>
  <div class="house-meta"><span class="meta-item">${ui.pin}<span>${esc(h.seat)}</span></span><span class="meta-sep" aria-hidden="true">·</span><span class="meta-item">${esc(h.sigil)}</span></div>
  <div class="card-foot"><span class="card-foot-note">${esc(h.founded)}</span><a class="card-link" href="pages/${h.slug}.html">Read more ${ui.arrow}</a></div>
</article>`;
}

export function renderHousesPortal() {
  const great = houses.filter(h => h.tier === 'great');
  const minor = houses.filter(h => h.tier === 'minor');
  const head = pageHead({
    kicker: 'Heraldry & bloodlines', title: 'Houses of Westeros', icon: 'castle', accent: '#c9a24b',
    lead: 'From the Kings of Winter to the meanest landed knights, the houses of Westeros are families first and factions second: proud, quarrelsome and bound by words older than the Iron Throne. Here are the great houses and the principal lesser houses of the novels.',
    chips: [`18 houses`, `${great.length} Great Houses`, `${minor.length} principal & minor houses`],
  });
  const filterButtons = houseFilters.map((f, i) => {
    const count = f.key === 'all' ? houses.length : f.key === 'great' ? great.length : minor.length;
    return `<button class="chip-btn${i === 0 ? ' is-active' : ''}" type="button" data-house-filter="${f.key}" aria-pressed="${i === 0}">${esc(f.label)}<span class="chip-count">${count}</span></button>`;
  }).join('');

  const content = `${head}
<section class="section portal-body">
  <div class="wrap" data-house-filter-group>
    <div class="toolbar">
      <div class="chips" role="group" aria-label="Filter houses by rank">${filterButtons}</div>
      <p class="filter-status" id="house-status" aria-live="polite">Showing all ${houses.length} houses</p>
    </div>

    <section class="filter-section" data-house-section="great">
      ${sectionHead('The nine', 'The Great Houses', 'The nine houses who hold the Seven Kingdoms and the Iron Islands, from Winterfell to Sunspear. Three of them — Stark, Lannister and Targaryen — have shaped the story’s last twenty years as much as any war.')}
      <div class="house-grid">${great.map(houseCard).join('')}</div>
    </section>

    <section class="filter-section" data-house-section="minor">
      ${sectionHead('Bannermen & old blood', 'Principal & Minor Houses', 'The great lords’ most powerful bannermen, the Wardens’ kin and the proud old families of the North, the Reach, Dorne and the riverlands. In the game of thrones, the lesser houses decide who wins.')}
      <div class="house-grid">${minor.map(houseCard).join('')}</div>
    </section>
  </div>
</section>`;

  return basePage({
    root: '', title: 'Houses of Westeros', desc: 'The great houses and principal minor houses of A Song of Ice and Fire: their seats, words, sigils and histories.', bodyClass: 'page-houses', active: 'houses', content,
  });
}

// ------------------------------------------------------------------ CHARACTERS
function charCard(ctx, c) {
  const r = ctx.registry.get(c.slug);
  const cat = ctx.catByKey[categoryKey[c.category]] || { color: '#b09a7a', name: c.category };
  const house = c.house ? ctx.houseBySlug.get(c.house) : null;
  const searchKey = [c.name, c.epithet, c.aliases, c.category, house ? house.name : ''].join(' ').toLowerCase();
  const isPov = /\bPOV\b/.test(c.books || '');
  return `<article class="char-card" data-cat="${cat.key || categoryKey[c.category]}" data-search="${esc(searchKey)}" style="--accent:${cat.color};--accent-soft:${hexA(cat.color, 0.14)};--accent-line:${hexA(cat.color, 0.42)}">
  <div class="char-top">
    ${ctx.emblem(r, '', 'emblem-md')}
    <div class="char-head">
      <p class="card-kicker"><span class="cat-dot" style="--cat:${cat.color}" aria-hidden="true"></span>${esc(c.category)}${house ? ` · ${esc(house.name)}` : ''}</p>
      <h3 class="char-name"><a href="pages/${c.slug}.html">${esc(c.name)}</a></h3>
      <p class="char-epithet">${esc(c.epithet)}</p>
    </div>
  </div>
  <p class="char-summary">${esc(c.summary)}</p>
  <div class="card-foot">
    <span class="card-foot-note">${isPov ? '<span class="mini-tag">POV</span> Point-of-view character' : esc(c.books ? 'Appears in the saga' : '')}</span>
    <a class="card-link" href="pages/${c.slug}.html">Read article ${ui.arrow}</a>
  </div>
</article>`;
}

export function renderCharactersPortal(ctx) {
  const chars = ctx.characters;
  const order = categoryMeta.map(m => m.name);
  const counts = {};
  for (const c of chars) counts[c.category] = (counts[c.category] || 0) + 1;
  const head = pageHead({
    kicker: 'Lords, ladies, knights & rogues', title: 'Characters of the Saga', icon: 'crown', accent: '#c05a52',
    lead: 'From the crypts of Winterfell to the fighting pits of Meereen: fifty-nine lives caught up in the War of the Five Kings and the wars beyond it. Filter by allegiance, or search for a name or epithet.',
    chips: [`${chars.length} characters`, `${order.filter(n => counts[n]).length} factions & walks of life`, '9 point-of-view characters'],
  });
  const chips = [`<button class="chip-btn is-active" type="button" data-char-filter="all" aria-pressed="true">All characters<span class="chip-count">${chars.length}</span></button>`]
    .concat(order.filter(n => counts[n]).map(n => {
      const meta = categoryMeta.find(m => m.name === n);
      return `<button class="chip-btn" type="button" data-char-filter="${meta.key}" aria-pressed="false"><span class="cat-dot" style="--cat:${meta.color}" aria-hidden="true"></span>${esc(n)}<span class="chip-count">${counts[n]}</span></button>`;
    })).join('');

  const cards = chars.slice().sort((a, b) => a.name.localeCompare(b.name)).map(c => charCard(ctx, c)).join('');

  const content = `${head}
<section class="section portal-body">
  <div class="wrap" data-char-filter-group>
    <div class="toolbar toolbar-stack">
      <div class="chars-controls">
        <div class="chips chips-scroll" role="group" aria-label="Filter characters by category">${chips}</div>
        <label class="filter-search" for="char-filter">
          ${ui.search}
          <input type="search" id="char-filter" placeholder="Filter by name or epithet…" autocomplete="off" spellcheck="false" aria-label="Filter characters by name or epithet">
        </label>
      </div>
      <p class="filter-status" id="char-status" aria-live="polite">Showing all ${chars.length} characters</p>
    </div>
    <div class="char-grid" id="char-grid">${cards}</div>
    <div class="empty-state" id="char-empty" hidden>
      <span class="empty-icon">${ui.search}</span>
      <h3>No ravens returned</h3>
      <p>No character matches that filter. Try another allegiance, or clear the search box.</p>
      <button class="btn btn-ghost btn-sm" type="button" id="char-reset">Clear filters</button>
    </div>
  </div>
</section>`;

  return basePage({
    root: '', title: 'Characters of the Saga', desc: 'Biographies of the characters of A Song of Ice and Fire: Starks, Lannisters, Targaryens, Baratheons and many more.', bodyClass: 'page-characters', active: 'characters', content,
  });
}

// ------------------------------------------------------------------ PLACES
function placeCard(ctx, p) {
  const mapSrc = `assets/img/maps/${p.map}.svg`;
  const mapCaption = p.mapCaption || '';
  return `<article class="place-card" style="--tint:${hexA('#6f9fc4', 0.12)}">
  <div class="place-top">
    <span class="place-type">${esc(p.type)}</span>
    <span class="place-region">${ui.pin}${esc(p.region)}</span>
  </div>
  <h3 class="place-name"><a href="pages/${p.slug}.html">${esc(p.name)}</a></h3>
  <p class="place-epithet">${esc(p.epithet)}</p>
  <p class="place-summary">${esc(p.summary)}</p>
  <div class="place-ruler"><span class="meta-label">Ruler</span><span>${esc(p.ruler)}</span></div>
  <div class="card-foot">
    <button class="card-link card-link-btn" type="button" data-lightbox-src="${mapSrc}" data-lightbox-title="${esc(p.name)}" data-lightbox-caption="${esc(mapCaption)}" data-lightbox-group="place-${p.slug}">${ui.zoom} View map</button>
    <a class="card-link" href="pages/${p.slug}.html">Read more ${ui.arrow}</a>
  </div>
</article>`;
}

export function renderPlacesPortal(ctx) {
  const head = pageHead({
    kicker: 'Castles, cities & far shores', title: 'Places of the Seven Kingdoms', icon: 'tower', accent: '#6f9fc4',
    lead: 'From the thousand-year-old halls of Winterfell to the Great Pyramid of Meereen, these are the fortresses, cities and wild places that shape the story — with four original schematic maps drawn for this wiki. Click any map to enlarge it.',
    chips: [`${ctx.places.length} places`, `${mapGallery.length} original maps`, 'Westeros & Essos'],
  });
  const gallery = mapGallery.map(m => {
    const src = `assets/img/maps/${m.file}`;
    return `<figure class="map-card">
      <button class="map-open" type="button" data-lightbox-src="${src}" data-lightbox-title="${esc(m.title)}" data-lightbox-caption="${esc(m.caption)}" data-lightbox-group="gallery" aria-label="Enlarge map: ${esc(m.title)}">
        <img src="${src}" alt="${esc(m.alt)}" width="512" height="700" loading="lazy">
        <span class="map-open-badge">${ui.zoom} Enlarge</span>
      </button>
      <figcaption><span class="map-title">${esc(m.title)}</span><span class="map-caption">${esc(m.caption)}</span></figcaption>
    </figure>`;
  }).join('');

  const content = `${head}
<section class="section maps-section" id="maps">
  <div class="wrap">
    ${sectionHead('The known world', 'Four original schematic maps', 'Drawn for this wiki from the novels’ geography — not scans of the published maps. Open any map for a larger view; once open, use the arrows or your keyboard to move through the gallery.')}
    <div class="map-gallery">${gallery}</div>
  </div>
</section>
<section class="section portal-body places-body">
  <div class="wrap">
    ${sectionHead('The realm', 'Castles, cities & wild places', 'Thirteen places at the heart of the saga, from the Wall in the far North to the slaver cities of Slaver’s Bay. Each card’s <em>View map</em> button opens its map.')}
    <div class="place-grid">${ctx.places.map(p => placeCard(ctx, p)).join('')}</div>
  </div>
</section>`;

  return basePage({
    root: '', title: 'Places of the Seven Kingdoms', desc: 'Castles, cities and regions of A Song of Ice and Fire, with four original schematic maps of the North, the South, beyond the Wall and the Summer Sea.', bodyClass: 'page-places', active: 'places', content,
  });
}

// ------------------------------------------------------------------ BOOKS
function bookCard(ctx, b) {
  const st = ctx.bookStats(b);
  const accent = bookAccents[b.slug];
  const stats = st
    ? `<span class="stat-chip"><strong>${st.count}</strong> chapters</span><span class="stat-chip"><strong>${st.povCount}</strong> POVs</span><span class="stat-chip"><strong>${fmt(st.words)}</strong> words</span>`
    : `<span class="stat-chip"><strong>Overview</strong> only</span><span class="stat-chip">Chapter table not included</span>`; // reserved for books added later
  return `<article class="book-card" id="${b.slug}" style="--bc:${accent};--bc-soft:${hexA(accent, 0.14)};--accent:${accent}">
  <div class="book-card-plate">
    <span class="book-order">Book ${b.order}</span>
    <span class="book-acronym">${esc(b.acronym)}</span>
    <span class="book-plate-title">${esc(b.title)}</span>
    <span class="book-year">${b.year}</span>
  </div>
  <div class="book-card-body">
    <p class="card-kicker">Book ${b.order} of ${books.length} · published ${b.year} · set in ${esc(b.era)}</p>
    <h2 class="book-title"><a href="pages/${b.slug}.html">${esc(b.title)}</a></h2>
    <p class="book-quote">“${esc(b.quote.text)}” <cite>— ${esc(b.quote.src)}</cite></p>
    <p class="book-summary">${esc(b.summary)}</p>
    <div class="book-stats">${stats}</div>
    <div class="card-foot"><span class="card-foot-note">${st ? 'Chapter guide & POV breakdown included' : 'Overview of the novel'}</span><a class="card-link" href="pages/${b.slug}.html">Open the book guide ${ui.arrow}</a></div>
  </div>
</article>`;
}

export function renderBooksPortal(ctx) {
  const totalWords = Object.values(ctx.chapterData).flat().reduce((s, ch) => s + ch.words, 0);
  const head = pageHead({
    kicker: 'Five novels, one unfinished song', title: 'The Books', icon: 'scroll', accent: '#b58a4e',
    lead: 'Five novels published between 1996 and 2011, with a sixth still awaited. Each guide covers what happens in the book and why it matters — and every one comes with a chapter-by-chapter table and POV breakdown.',
    chips: [`5 published novels`, '1996 – 2011', `${(totalWords / 1e6).toFixed(2)} million words across all five`],
  });
  const order = books.map(b => `<a class="order-step" href="#${b.slug}" style="--bc:${bookAccents[b.slug]}"><span class="order-n">${b.order}</span><span class="order-text"><strong>${esc(b.title)}</strong><small>${b.year}</small></span></a><span class="order-arrow" aria-hidden="true">${ui.arrow}</span>`).join('');
  const future = `<span class="order-step is-future"><span class="order-n">6</span><span class="order-text"><strong>The Winds of Winter</strong><small>awaited</small></span></span>`;
  const cards = books.map(b => bookCard(ctx, b)).join('');

  const content = `${head}
<section class="section portal-body books-body">
  <div class="wrap">
    ${sectionHead('Reading order', 'From Summerhall to Meereen', 'The novels should be read in publication order; A Feast for Crows and A Dance with Dragons run in parallel and can be read either way round, though publication order is shown here.')}
    <div class="order-strip" aria-label="Publication order">${order}${future}</div>
    <div class="book-shelf">${cards}</div>
    <p class="table-note">${iconSvg('scroll')}<span>Chapter counts, POV breakdowns and word counts come from the digital editions of all five novels and are approximate; they include prologues and epilogues. <em>A Dance with Dragons</em> is counted from its PDF edition.</span></p>
  </div>
</section>`;

  return basePage({
    root: '', title: 'The Books', desc: 'A reading guide to the five published novels of A Song of Ice and Fire, with chapter tables and POV statistics for all five.', bodyClass: 'page-books', active: 'books', content,
  });
}

// ------------------------------------------------------------------ HISTORY
export function renderHistoryPortal(ctx) {
  const head = pageHead({
    kicker: 'Wars, conquests & cataclysms', title: 'History of the Seven Kingdoms', icon: 'flame', accent: '#b8724a',
    lead: 'The past hangs over every page of the saga. From the Doom that ended Valyria to the war still raging in the present, these are the turning points that made the world of A Song of Ice and Fire.',
    chips: ['5 turning points', '2 BC – 300 AC', 'From Valyria to the Wall'],
  });
  const ages = `<div class="ages-strip" aria-label="Earlier ages">
    <span class="ages-label">Earlier ages</span>
    ${historyEarlier.map(a => `<span class="age-pill">${esc(a)}</span>`).join('')}
  </div>`;

  const items = historyOrder.map(slug => ctx.registry.get(slug)).filter(Boolean).map((r, i) => {
    const it = r.item;
    const facts = (it.facts || []).slice(0, 2).map(([k, v]) => `<div class="tl-fact"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    return `<li class="timeline-item" style="--accent:${hexA('#b8724a', 1)}">
      <span class="timeline-dot" aria-hidden="true"></span>
      <div class="timeline-card">
        <div class="timeline-head">
          <p class="card-kicker">Turning point ${String(i + 1).padStart(2, '0')}</p>
          <span class="era-pill">${esc(it.era)}</span>
        </div>
        <h2 class="timeline-title"><a href="pages/${r.slug}.html">${esc(it.name)}</a></h2>
        <p class="timeline-epithet">${esc(it.epithet)}</p>
        <p class="timeline-summary">${esc(it.summary)}</p>
        ${facts ? `<dl class="timeline-facts">${facts}</dl>` : ''}
        <div class="card-foot"><span></span><a class="card-link" href="pages/${r.slug}.html">Read the full history ${ui.arrow}</a></div>
      </div>
    </li>`;
  }).join('');

  const content = `${head}
<section class="section portal-body">
  <div class="wrap">
    ${ages}
    <ol class="timeline">${items}</ol>
  </div>
</section>`;

  return basePage({
    root: '', title: 'History of the Seven Kingdoms', desc: 'The history of A Song of Ice and Fire: the Doom of Valyria, Aegon’s Conquest, the Dance of the Dragons, Robert’s Rebellion and the War of the Five Kings.', bodyClass: 'page-history', active: 'history', content,
  });
}

// ------------------------------------------------------------------ LORE
export function renderLorePortal(ctx) {
  const head = pageHead({
    kicker: 'The Watch, the gods & old magic', title: 'Lore & Legends', icon: 'comet', accent: '#8d7cc4',
    lead: 'Beyond the wars of kings lies the deeper strangeness of the world: an order sworn to guard a wall of ice, gods old and new, shadowbinders and greenseers, prophecies that never quite mean what they seem — and dragons, returned.',
    chips: ['6 studies', 'The Wall to Asshai', 'Gods, orders, magic & dragons'],
  });
  const cards = ctx.lore.map(l => {
    const r = ctx.registry.get(l.slug);
    const facts = (l.facts || []).slice(0, 2).map(([k, v]) => `<div class="lore-fact"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    return `<article class="lore-card" style="--accent:${ctx.accentFor(r)};--accent-soft:${hexA(ctx.accentFor(r), 0.15)};--accent-line:${hexA(ctx.accentFor(r), 0.42)}">
      <div class="lore-card-top">
        ${ctx.emblem(r, '', 'emblem-lg')}
        <div>
          <p class="card-kicker">${esc(l.kind)}</p>
          <h2 class="lore-name"><a href="pages/${l.slug}.html">${esc(l.name)}</a></h2>
          <p class="lore-epithet">${esc(l.epithet)}</p>
        </div>
      </div>
      <p class="lore-summary">${esc(l.summary)}</p>
      <dl class="lore-facts">${facts}</dl>
      <div class="card-foot"><span class="card-foot-note">Study ${ctx.lore.indexOf(l) + 1} of ${ctx.lore.length}</span><a class="card-link" href="pages/${l.slug}.html">Read the study ${ui.arrow}</a></div>
    </article>`;
  }).join('');

  const content = `${head}
<section class="section portal-body">
  <div class="wrap">
    ${sectionHead('The deeper strangeness', 'Six studies in lore', 'Everything that lies beyond the game of thrones: the brotherhood on the Wall, the faiths of the Seven Kingdoms, the orders that serve them, the old powers stirring, prophecy and dragons.')}
    <div class="lore-grid">${cards}</div>
  </div>
</section>`;

  return basePage({
    root: '', title: 'Lore & Legends', desc: 'Lore of A Song of Ice and Fire: the Night’s Watch, religions, magic, orders and societies, prophecies and dragons.', bodyClass: 'page-lore', active: 'lore', content,
  });
}
