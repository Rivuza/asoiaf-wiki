// Shared helpers, SVG generators and the site shell for the ASOIAF wiki build.
import fs from 'node:fs';
import path from 'node:path';
import { site, portals, credits } from './data/site.mjs';

export const BUILD_DIR = import.meta.dirname;
export const SITE_DIR = path.resolve(BUILD_DIR, '..');
export const PAGES_DIR = path.join(SITE_DIR, 'pages');
export const ICONS = JSON.parse(fs.readFileSync(path.join(BUILD_DIR, 'icons.json'), 'utf8'));

// ---------------------------------------------------------------- escaping
export function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export function hexA(hex, alpha = 1) {
  let h = String(hex || '#000000').replace('#', '');
  if (h.length === 3) h = h.split('').map(c => c + c).join('');
  const n = parseInt(h, 16);
  if (Number.isNaN(n)) return `rgba(0,0,0,${alpha})`;
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}

export function fmt(n) {
  return Number(n).toLocaleString('en-US');
}

export function slugWords(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

export function initials(name) {
  const stop = new Set(['of', 'the', 'and', 'a', 'an']);
  const parts = String(name).split(/\s+/).filter(w => !stop.has(w.toLowerCase()));
  return (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : (parts[0] || '?').slice(0, 2)).toUpperCase();
}

// ---------------------------------------------------------------- icons
export function iconSvg(name, cls = '') {
  const ic = ICONS[name];
  if (!ic) throw new Error(`Missing icon: ${name}`);
  return `<svg class="icon${cls ? ' ' + cls : ''}" viewBox="${ic.viewBox}" aria-hidden="true" focusable="false">${ic.body}</svg>`;
}

// Stroke-based interface icons (inline in the HTML shell).
const stroke = (inner, extra = '') => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${extra}>${inner}</svg>`;
export const ui = {
  search: stroke('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.7-3.7"/>'),
  die: stroke('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.4" cy="8.4" r="1.05" fill="currentColor" stroke="none"/><circle cx="15.6" cy="8.4" r="1.05" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.05" fill="currentColor" stroke="none"/><circle cx="8.4" cy="15.6" r="1.05" fill="currentColor" stroke="none"/><circle cx="15.6" cy="15.6" r="1.05" fill="currentColor" stroke="none"/>'),
  sun: stroke('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/>'),
  moon: stroke('<path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.6 8.6 0 1 0 10.7 10.7Z"/>'),
  menu: stroke('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: stroke('<path d="M5 5l14 14M19 5 5 19"/>'),
  arrow: stroke('<path d="M4 12h15M13 6l6 6-6 6"/>'),
  chevronDown: stroke('<path d="m6 9 6 6 6-6"/>'),
  chevL: stroke('<path d="m14.5 5-7 7 7 7"/>'),
  chevR: stroke('<path d="m9.5 5 7 7-7 7"/>'),
  zoom: stroke('<circle cx="11" cy="11" r="6.5"/><path d="m19.5 19.5-3.8-3.8M8.6 11h4.8M11 8.6v4.8"/>'),
  pin: stroke('<path d="M12 21s7-5.6 7-11.2A7 7 0 0 0 5 9.8C5 15.4 12 21 12 21Z"/><circle cx="12" cy="9.8" r="2.4"/>'),
  book: stroke('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5Z"/>'),
};
const TICK = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`;

// ---------------------------------------------------------------- crests
const SHIELD = 'M100 8 C128 21 158 27 188 30 L188 114 C188 164 152 202 100 230 C48 202 12 164 12 114 L12 30 C42 27 72 21 100 8 Z';
const SHIELD_INNER = 'M100 22 C124 33 150 38 174 41 L174 114 C174 155 143 189 100 213 C57 189 26 155 26 114 L26 41 C50 38 76 33 100 22 Z';

export function crestSvg(cfg, label = '') {
  const { field = '#1a1f2b', field2 = '#0d1119', charge = '#d9b45e', border = '#d9b45e', icon } = cfg;
  let art = '';
  if (icon && ICONS[icon]) {
    const ic = ICONS[icon];
    const vb = ic.viewBox.split(/\s+/).map(Number);
    const vw = vb[2] || 512, vh = vb[3] || 512;
    const box = 98;
    const sc = box / Math.max(vw, vh);
    const tx = (100 - vw * sc / 2).toFixed(2), ty = (106 - vh * sc / 2).toFixed(2);
    art = `<g style="color:${charge}" transform="translate(${tx} ${ty}) scale(${sc.toFixed(4)})">${ic.body}</g>`;
  }
  const title = label ? `<title>${esc(label)}</title>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" role="img"${label ? ` aria-label="${esc(label)}"` : ''}>
${title}<defs>
<linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${field}"/><stop offset="1" stop-color="${field2}"/></linearGradient>
<radialGradient id="s" cx="0.32" cy="0.18" r="0.75"><stop offset="0" stop-color="#ffffff" stop-opacity="0.26"/><stop offset="0.55" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
</defs>
<path d="${SHIELD}" fill="url(#f)"/>
<path d="${SHIELD}" fill="url(#s)"/>
${art}
<path d="${SHIELD_INNER}" fill="none" stroke="#ffffff" stroke-opacity="0.34" stroke-width="1.6"/>
<path d="${SHIELD}" fill="none" stroke="${border}" stroke-width="7" stroke-linejoin="round"/>
<path d="${SHIELD}" fill="none" stroke="#000000" stroke-opacity="0.35" stroke-width="1.4" stroke-linejoin="round"/>
</svg>
`;
}

export function faviconSvg() {
  return crestSvg({ field: '#1b2233', field2: '#090c13', charge: '#e6c574', border: '#c9a24b', icon: 'direwolf' }, 'A Song of Ice and Fire Wiki');
}

// ---------------------------------------------------------------- hero illustration
function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// A night scene: comet, moon, layered mountains and a many-towered castle on its crag.
export function heroSvg() {
  const rnd = mulberry32(20261224);
  const stars = Array.from({ length: 170 }, () => {
    const x = (rnd() * 1600).toFixed(1);
    const y = (rnd() * 560 + 4).toFixed(1);
    const r = (rnd() * 1.35 + 0.35).toFixed(2);
    const o = (rnd() * 0.65 + 0.18).toFixed(2);
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff4dd" opacity="${o}"/>`;
  }).join('');
  const snow = Array.from({ length: 46 }, () => {
    const x = (rnd() * 1600).toFixed(1);
    const y = (560 + rnd() * 330).toFixed(1);
    const r = (rnd() * 1.5 + 0.5).toFixed(2);
    const o = (rnd() * 0.3 + 0.08).toFixed(2);
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#dbe7ff" opacity="${o}"/>`;
  }).join('');

  // Battlements helper for the castle silhouette.
  const crenels = (x0, x1, y, w = 9, h = 11, gap = 9) => {
    let out = '';
    for (let x = x0; x <= x1 - w; x += w + gap) out += `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`;
    return out;
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A comet burns over a many-towered castle on a snowy mountain ridge at night">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04060b"/><stop offset="0.34" stop-color="#0a1020"/><stop offset="0.6" stop-color="#1a2238"/><stop offset="0.8" stop-color="#3a2b3a"/><stop offset="1" stop-color="#5b3830"/></linearGradient>
<radialGradient id="horizon" cx="0.72" cy="0.72" r="0.62"><stop offset="0" stop-color="#f2a35c" stop-opacity="0.34"/><stop offset="0.5" stop-color="#b9653f" stop-opacity="0.13"/><stop offset="1" stop-color="#000000" stop-opacity="0"/></radialGradient>
<radialGradient id="moonHalo" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#dfe6f5" stop-opacity="0.42"/><stop offset="0.45" stop-color="#b9c7e2" stop-opacity="0.14"/><stop offset="1" stop-color="#000000" stop-opacity="0"/></radialGradient>
<radialGradient id="castleGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffad5c" stop-opacity="0.32"/><stop offset="1" stop-color="#ffad5c" stop-opacity="0"/></radialGradient>
<linearGradient id="tail" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ffd0a0" stop-opacity="0.95"/><stop offset="0.18" stop-color="#ff7a4a" stop-opacity="0.8"/><stop offset="0.55" stop-color="#d9432a" stop-opacity="0.38"/><stop offset="1" stop-color="#a12b22" stop-opacity="0"/></linearGradient>
<linearGradient id="tail2" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ffb37a" stop-opacity="0.8"/><stop offset="0.5" stop-color="#e2542f" stop-opacity="0.25"/><stop offset="1" stop-color="#a12b22" stop-opacity="0"/></linearGradient>
<filter id="soft" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7"/></filter>
</defs>
<rect width="1600" height="900" fill="url(#sky)"/>
<rect width="1600" height="900" fill="url(#horizon)"/>
${stars}
<circle cx="1215" cy="176" r="190" fill="url(#moonHalo)"/>
<circle cx="1215" cy="176" r="58" fill="#ece6d6" opacity="0.94"/>
<g fill="#8892a4" opacity="0.22"><circle cx="1197" cy="160" r="10"/><circle cx="1234" cy="186" r="7"/><circle cx="1211" cy="204" r="4.5"/><circle cx="1241" cy="150" r="5"/><circle cx="1190" cy="193" r="4"/></g>
<g fill="none" stroke="#0a0e17" stroke-width="2.6" stroke-linecap="round" opacity="0.85"><path d="M1010 300c6-6 12-6 17 0 5-6 11-6 17 0"/><path d="M1062 276c4-4 8-4 12 0 4-4 8-4 12 0"/><path d="M968 336c4-4 9-4 13 0 4-4 9-4 13 0"/></g>
<g transform="translate(1075 142)">
<polygon points="0,0 330,-168 344,-146 14,12" fill="url(#tail)"/>
<polygon points="8,4 270,-114 282,-100 18,12" fill="url(#tail2)"/>
<circle cx="0" cy="0" r="13" fill="#ff7f52" opacity="0.35" filter="url(#soft)"/>
<circle cx="0" cy="0" r="4.6" fill="#ffe0b8"/>
</g>
<path d="M0 592 L110 546 L200 568 L318 498 L408 544 L508 508 L602 550 L716 470 L802 522 L886 488 L984 542 L1102 500 L1218 552 L1326 506 L1424 532 L1520 482 L1600 520 L1600 900 L0 900 Z" fill="#111a2c" opacity="0.9"/>
<path d="M0 642 L150 602 L262 626 L380 562 L472 612 L600 572 L702 626 L812 578 L932 636 L1060 592 L1172 632 L1282 594 L1402 642 L1512 602 L1600 632 L1600 900 L0 900 Z" fill="#0a101c"/>
<path d="M0 722 L170 700 L332 716 L474 688 L642 720 L792 692 L930 672 L1040 640 L1130 656 L1220 640 L1330 668 L1450 646 L1600 690 L1600 900 L0 900 Z" fill="#06090f"/>
<circle cx="1165" cy="560" r="190" fill="url(#castleGlow)"/>
<g fill="#04060b">
  <rect x="1012" y="596" width="322" height="74"/>
  ${crenels(1012, 1334, 584)}
  <rect x="992" y="520" width="48" height="150"/>
  <rect x="986" y="510" width="60" height="14" rx="1.5"/>
  ${crenels(988, 1044, 500, 9, 11, 8)}
  <polygon points="1016,446 986,510 1046,510"/>
  <rect x="1086" y="530" width="36" height="140"/>
  <polygon points="1104,488 1082,530 1126,530"/>
  <rect x="1120" y="470" width="80" height="200"/>
  <rect x="1112" y="458" width="96" height="15" rx="1.5"/>
  ${crenels(1114, 1206, 447, 10, 12, 9)}
  <polygon points="1160,356 1108,458 1212,458"/>
  <rect x="1157" y="336" width="5" height="26"/>
  <polygon points="1162,338 1190,346 1162,355"/>
  <rect x="1240" y="506" width="52" height="164"/>
  <rect x="1235" y="496" width="62" height="14" rx="1.5"/>
  ${crenels(1237, 1295, 486, 9, 11, 8)}
  <polygon points="1266,446 1236,496 1296,496"/>
  <rect x="1300" y="566" width="36" height="104"/>
  <polygon points="1318,528 1297,566 1339,566"/>
  <rect x="1186" y="612" width="44" height="58" fill="#03050a"/>
  <path d="M1194 670v-32a14 14 0 0 1 28 0v32Z" fill="#020308"/>
  <rect x="1058" y="600" width="22" height="70"/>
  <polygon points="1069,568 1054,600 1084,600"/>
</g>
<g fill="#ffc06a">
  <rect x="1008" y="544" width="4.5" height="11" rx="1"/><rect x="1020" y="582" width="4.5" height="11" rx="1"/>
  <rect x="1009" y="608" width="4.5" height="11" rx="1"/>
  <rect x="1144" y="484" width="5" height="14" rx="1"/><rect x="1168" y="484" width="5" height="14" rx="1"/>
  <rect x="1144" y="528" width="5" height="14" rx="1"/><rect x="1168" y="528" width="5" height="14" rx="1"/>
  <rect x="1156" y="514" width="5" height="14" rx="1"/>
  <rect x="1157" y="398" width="5" height="11" rx="1"/>
  <rect x="1259" y="542" width="4.5" height="12" rx="1"/><rect x="1268" y="584" width="4.5" height="12" rx="1"/>
  <rect x="1258" y="618" width="4.5" height="12" rx="1"/>
  <rect x="1312" y="592" width="4.5" height="11" rx="1"/>
  <rect x="1100" y="552" width="4.5" height="11" rx="1"/>
  <rect x="1066" y="614" width="4.5" height="11" rx="1"/>
  <rect x="1218" y="618" width="4.5" height="11" rx="1"/><rect x="1290" y="612" width="4.5" height="11" rx="1"/>
</g>
<g fill="#ffdca0" opacity="0.16" filter="url(#soft)">
  <circle cx="1158" cy="514" r="26"/><circle cx="1266" cy="570" r="22"/><circle cx="1016" cy="570" r="20"/><circle cx="1100" cy="558" r="16"/>
</g>
<path d="M0 782 C 190 748 340 782 520 764 C 720 744 880 790 1060 776 C 1240 762 1420 786 1600 752 L1600 900 L0 900 Z" fill="#03050a"/>
<path d="M0 790 C 190 758 340 790 520 772 C 720 752 880 798 1060 784 C 1240 770 1420 794 1600 760" fill="none" stroke="#a9bdd8" stroke-opacity="0.16" stroke-width="2"/>
<path d="M120 830 C 300 812 470 832 650 820 M900 838 C 1080 824 1260 842 1480 822" fill="none" stroke="#a9bdd8" stroke-opacity="0.07" stroke-width="1.6"/>
${snow}
</svg>
`;
}

// ---------------------------------------------------------------- page shell
export function siteHeader(root, activeKey) {
  const links = portals.map(p => `<a class="nav-link${activeKey === p.key ? ' is-active' : ''}" href="${root}${p.href}"${activeKey === p.key ? ' aria-current="page"' : ''}>${esc(p.nav)}</a>`).join('');
  return `<header class="site-header" id="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="${root}index.html" aria-label="${esc(site.name)} — home">
      <img class="brand-mark" src="${root}assets/img/favicon.svg" alt="" width="40" height="40">
      <span class="brand-text"><span class="brand-name">A Song of Ice and Fire</span><span class="brand-sub">The Wiki of Westeros &amp; Essos</span></span>
    </a>
    <nav class="site-nav" id="site-nav" aria-label="Main navigation">${links}</nav>
    <div class="header-actions">
      <button class="icon-btn search-open" id="search-open" type="button" aria-label="Search the wiki" aria-haspopup="dialog">
        ${ui.search}<span class="search-open-label">Search</span><kbd class="kbd search-kbd" id="search-kbd">Ctrl K</kbd>
      </button>
      <button class="icon-btn" id="random-btn" type="button" data-random aria-label="Open a random article" title="Random article">${ui.die}</button>
      <button class="icon-btn theme-toggle" id="theme-toggle" type="button" aria-label="Switch to light theme" title="Switch theme"><span class="theme-icon theme-sun">${ui.sun}</span><span class="theme-icon theme-moon">${ui.moon}</span></button>
      <button class="icon-btn nav-toggle" id="nav-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="site-nav">${ui.menu}</button>
    </div>
  </div>
</header>`;
}

export function siteFooter(root) {
  const portalLinks = portals.map(p => `<li><a href="${root}${p.href}">${esc(p.label)}</a></li>`).join('');
  const creditItems = credits.map(c => {
    let tail = '';
    if (c.link) tail = ` — <a href="${c.link}" rel="noopener" target="_blank">${esc(c.linkText)}</a>`;
    else if (c.linkText) tail = ` — ${esc(c.linkText)}`;
    return `<li><span class="credit-label">${esc(c.label)}</span> ${esc(c.text)}${tail}</li>`;
  }).join('');
  return `<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-about">
      <a class="footer-brand" href="${root}index.html"><img src="${root}assets/img/favicon.svg" alt="" width="34" height="34"><span>A Song of Ice and Fire Wiki</span></a>
      <p>${esc(site.footerNote)}</p>
      <p class="footer-spoiler">${esc(site.spoiler)}</p>
    </div>
    <div class="footer-col"><h4>Portals</h4><ul>${portalLinks}</ul></div>
    <div class="footer-col footer-credits"><h4>Credits</h4><ul>${creditItems}</ul></div>
  </div>
  <div class="wrap footer-bottom"><span>Unofficial fan wiki · no accounts, no tracking · works offline</span><span class="footer-motto">“Words are wind.”</span></div>
</footer>`;
}

export function searchModal() {
  return `<div class="search-modal" id="search-modal" hidden>
  <div class="search-backdrop" data-search-close></div>
  <div class="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-title">
    <h2 id="search-title" class="sr-only">Search the wiki</h2>
    <div class="search-bar">
      ${ui.search}
      <input id="search-input" class="search-input" type="search" placeholder="Search houses, characters, places, books…" autocomplete="off" spellcheck="false" aria-label="Search the wiki" aria-controls="search-results">
      <button class="search-close-btn" type="button" data-search-close aria-label="Close search"><kbd class="kbd">Esc</kbd></button>
    </div>
    <div class="search-results" id="search-results" role="listbox" aria-label="Search results"></div>
    <div class="search-foot"><span id="search-count" class="search-count" aria-live="polite"></span><span class="search-hints"><kbd class="kbd">↑</kbd><kbd class="kbd">↓</kbd> to navigate <span class="dot">·</span> <kbd class="kbd">↵</kbd> to open <span class="dot">·</span> <kbd class="kbd">Esc</kbd> to close</span></div>
  </div>
</div>`;
}

export function lightbox() {
  return `<div class="lightbox" id="lightbox" hidden>
  <div class="lightbox-backdrop" data-lightbox-close></div>
  <div class="lightbox-stage" role="dialog" aria-modal="true" aria-label="Map viewer">
    <button class="lightbox-close" type="button" data-lightbox-close aria-label="Close map viewer">${ui.close}</button>
    <button class="lightbox-nav lightbox-prev" type="button" data-lightbox-prev aria-label="Previous map">${ui.chevL}</button>
    <figure class="lightbox-figure"><img id="lightbox-img" src="" alt=""><figcaption id="lightbox-cap"></figcaption></figure>
    <button class="lightbox-nav lightbox-next" type="button" data-lightbox-next aria-label="Next map">${ui.chevR}</button>
  </div>
</div>`;
}

export function basePage({ root = '', title, desc, bodyClass = '', active = '', content }) {
  const fullTitle = title === site.name ? `${site.name} — ${site.tagline}` : `${title} — ${site.name}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc || site.description)}">
<meta name="color-scheme" content="dark light">
<link rel="icon" href="${root}assets/img/favicon.svg" type="image/svg+xml">
<script>(function(){try{if(localStorage.getItem('asoiaf-theme')==='light'){document.documentElement.setAttribute('data-theme','light');}}catch(e){}})();</script>
<script>window.WIKI_ROOT=${JSON.stringify(root)};</script>
<link rel="stylesheet" href="${root}assets/css/fonts.css">
<link rel="stylesheet" href="${root}assets/css/style.css">
</head>
<body class="${esc(bodyClass)}">
<a class="skip-link" href="#main">Skip to content</a>
<div class="spoiler-bar" role="note"><span class="spoiler-tag">Spoiler notice</span><span class="spoiler-text">Covers all five published novels through <em>A Dance with Dragons</em> — read on at your own risk.</span></div>
${siteHeader(root, active)}
<main id="main">
${content}
</main>
${siteFooter(root)}
${searchModal()}
${lightbox()}
<script src="${root}assets/js/search-index.js" defer></script>
<script src="${root}assets/js/app.js" defer></script>
</body>
</html>
`;
}
