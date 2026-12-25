// Shared drawing helpers for the wiki's original schematic maps (SVG).
// Nothing here traces or reproduces the published maps.

export const W = 512;
export const H = 700;
export const SERIF = "Georgia, 'Times New Roman', serif";
export const INK = '#2f2419';
export const INK_SOFT = '#6f5b43';
export const SEA_INK = '#3f5a5c';
export const REGION = '#8a7455';

export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const n = v => Math.round(v * 100) / 100;

// ------------------------------------------------------------------ land, water
export function land(d) {
  return `<path d="${d}" fill="none" stroke="#5d7b7c" stroke-width="10" stroke-dasharray="1.4 6.5" stroke-linecap="round" opacity=".3"/>
  <path d="${d}" fill="url(#landGrad)" stroke="#4e4131" stroke-width="1.8" stroke-linejoin="round" filter="url(#soft)"/>`;
}

export function island(d, opts = {}) {
  return `<path d="${d}" fill="url(#landGrad)" stroke="#4e4131" stroke-width="${opts.w || 1.4}" stroke-linejoin="round"${opts.filter === false ? '' : ' filter="url(#soft)"'}/>`;
}

export function lake(cx, cy, rx, ry, rot = 0) {
  return `<g transform="rotate(${rot} ${cx} ${cy})"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#cbdcda" stroke="#6f8b88" stroke-width="1"/><ellipse cx="${cx - rx * 0.22}" cy="${cy - ry * 0.22}" rx="${rx * 0.45}" ry="${ry * 0.28}" fill="#e6efec" opacity=".55"/></g>`;
}

export function river(d, w = 1.5) {
  return `<path d="${d}" fill="none" stroke="#a7c9d2" stroke-width="${n(w + 2.2)}" stroke-linecap="round" opacity=".42"/><path d="${d}" fill="none" stroke="#6b9aac" stroke-width="${w}" stroke-linecap="round" opacity=".9"/>`;
}

export function road(d) {
  return `<path d="${d}" fill="none" stroke="#8a6f46" stroke-width="1.5" stroke-dasharray="1 5" stroke-linecap="round" opacity=".85"/>`;
}

export function trail(d) {
  return `<path d="${d}" fill="none" stroke="#8a6f46" stroke-width="1.2" stroke-dasharray="2 4" stroke-linecap="round" opacity=".75"/>`;
}

export function wave(x, y, s = 1, rot = 0) {
  return `<path d="M-8 0 q4 -3 8 0 t8 0" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="none" stroke="#5d7b7c" stroke-width="1.1" opacity=".45" stroke-linecap="round"/>`;
}

export function waves(list) {
  return list.map(([x, y, s = 1, r = 0]) => wave(x, y, s, r)).join('');
}

// ------------------------------------------------------------------ terrain marks
export function peak(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-11 7 L0 -8 L11 7" fill="#e8dcc1" stroke="#5c4c38" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M-4 -3 L0 -8 L4 -3 L2 -2 L0 -4 L-2 -2 Z" fill="#fbf5e8"/><path d="M2 1 L4 7" fill="none" stroke="#5c4c38" stroke-width=".8" opacity=".5"/></g>`;
}

export function peaks(list) {
  return list.map(([x, y, s = 1]) => peak(x, y, s)).join('');
}

export function tree(x, y, s = 1, tint = '#7c8761') {
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity=".6"><path d="M0 -7 L4 -1 H2 L5 3 H-5 L-2 1 H-4 Z" fill="${tint}"/><path d="M0 3 v3" stroke="#6b5a45" stroke-width="1"/></g>`;
}

export function trees(list, tint = '#7c8761') {
  return list.map(([x, y, s = 1]) => tree(x, y, s, tint)).join('');
}

export function tuft(x, y, s = 1, color = '#9a8a63') {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${color}" stroke-width=".9" stroke-linecap="round" opacity=".6"><path d="M0 0 q-1 -5 -3 -7 M0 0 q0 -6 0 -8 M0 0 q1 -5 3 -7"/></g>`;
}

export function dunes(list) {
  return list.map(([x, y, s = 1]) => `<path d="M-7 0 q3.5 -3.5 7 0 t7 0" transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#a08a66" stroke-width="1" stroke-linecap="round" opacity=".55"/>`).join('');
}

export function iceCracks(list) {
  return list.map(([x, y, s = 1]) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#7fa3ad" stroke-width=".9" stroke-linecap="round" opacity=".55"><path d="M-9 2 L-2 -1 L2 3 L9 -2 M-2 -1 L-4 -6 M2 3 L5 7"/></g>`).join('');
}

// ------------------------------------------------------------------ markers & labels
export function marker(x, y, kind = 'town') {
  const shapes = {
    capital: '<path d="M0 -4.6 L4.6 0 L0 4.6 L-4.6 0 Z" fill="#7a3b2e" stroke="#2f2419" stroke-width="1"/><circle r="1.35" fill="#fbf4e3"/>',
    castle: '<rect x="-2.7" y="-2.7" width="5.4" height="5.4" fill="#fbf4e3" stroke="#2f2419" stroke-width="1.3"/><rect x="-1" y="-1" width="2" height="2" fill="#3b2f23"/>',
    city: '<circle r="3.1" fill="#3b2f23"/><circle r="4.7" fill="none" stroke="#3b2f23" stroke-width=".9"/>',
    fort: '<circle r="4.2" fill="#fbf4e3" stroke="#2f2419" stroke-width="1.3"/><circle r="1.2" fill="#3b2f23"/>',
    town: '<circle r="2.1" fill="#3b2f23"/>',
    ruin: '<path d="M-3 -3 L3 3 M3 -3 L-3 3" stroke="#3b2f23" stroke-width="1.4" stroke-linecap="round"/>',
  };
  return `<g transform="translate(${x} ${y})">${shapes[kind] || shapes.town}</g>`;
}

export function label(x, y, text, opts = {}) {
  const {
    anchor = 'start', size = 9, weight = 600, italic = false, fill = INK,
    halo = '#f7efdc', spacing = 0, haloW = 3, rotate = 0, opacity = 1,
  } = opts;
  const tr = rotate ? ` transform="rotate(${rotate} ${x} ${y})"` : '';
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${SERIF}" font-size="${size}" font-weight="${weight}"${italic ? ' font-style="italic"' : ''}${spacing ? ` letter-spacing="${spacing}"` : ''} fill="${fill}" paint-order="stroke" stroke="${halo}" stroke-width="${haloW}" stroke-linejoin="round" opacity="${opacity}"${tr}>${esc(text)}</text>`;
}

export function seaLabel(x, y, text, opts = {}) {
  return label(x, y, text, { fill: SEA_INK, halo: '#dbe6e1', weight: 600, italic: false, opacity: 0.82, ...opts });
}

export function region(x, y, text, opts = {}) {
  return label(x, y, text, { fill: REGION, halo: 'none', haloW: 0, weight: 700, spacing: 1.8, opacity: 0.88, anchor: 'middle', ...opts });
}

export function place(name, x, y, kind, lx, ly, opts = {}) {
  return marker(x, y, kind) + label(lx, ly, name, opts);
}

// ------------------------------------------------------------------ frame pieces
export function compass(cx, cy, r = 20) {
  const inner = r * 0.18;
  const dirs = [-90, -45, 0, 45, 90, 135, 180, 225];
  let star = '';
  for (const deg of dirs) {
    const long = deg % 90 === 0;
    const len = r * (long ? 0.86 : 0.56);
    const a = deg * Math.PI / 180;
    const tip = [cx + Math.cos(a) * len, cy + Math.sin(a) * len];
    const l = [cx + Math.cos(a - Math.PI / 4) * inner, cy + Math.sin(a - Math.PI / 4) * inner];
    const rr = [cx + Math.cos(a + Math.PI / 4) * inner, cy + Math.sin(a + Math.PI / 4) * inner];
    const dark = long && deg !== 90 && deg !== 270;
    star += `<path d="M${n(tip[0])} ${n(tip[1])} L${n(l[0])} ${n(l[1])} L${n(cx)} ${n(cy)} Z" fill="${dark ? '#3b2f23' : '#d8c49a'}"/>`;
    star += `<path d="M${n(tip[0])} ${n(tip[1])} L${n(rr[0])} ${n(rr[1])} L${n(cx)} ${n(cy)} Z" fill="${dark ? '#d8c49a' : '#3b2f23'}"/>`;
  }
  return `<g aria-hidden="true"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#faf2df" fill-opacity=".78" stroke="#3b2f23" stroke-width="1"/><circle cx="${cx}" cy="${cy}" r="${n(r * 0.72)}" fill="none" stroke="#3b2f23" stroke-width=".5" opacity=".55"/>${star}<circle cx="${cx}" cy="${cy}" r="1.7" fill="#fbf4e3" stroke="#3b2f23" stroke-width=".8"/>${label(cx, cy - r - 4, 'N', { anchor: 'middle', size: 8.5, weight: 700, halo: '#f7efdc', haloW: 2.4 })}</g>`;
}

export function cartouche(title, w = 300) {
  const x = (W - w) / 2;
  const y = 26;
  const h = 46;
  return `<g filter="url(#soft)">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#fbf4e3" stroke="#3b2f23" stroke-width="1.5"/>
    <rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="3" fill="none" stroke="#3b2f23" stroke-width=".6" opacity=".65"/>
    <text x="256" y="${y + 23}" text-anchor="middle" font-family="${SERIF}" font-size="18.5" font-weight="700" letter-spacing="2.8" fill="#2f2419">${esc(title)}</text>
    <text x="256" y="${y + 37}" text-anchor="middle" font-family="${SERIF}" font-size="7.2" font-style="italic" letter-spacing="1" fill="#7a664b">Original schematic map · drawn for the ASOIAF Wiki</text>
  </g>`;
}

const CORNER = `<g fill="none" stroke="#3b2f23" stroke-width="1" opacity=".62"><path d="M24 50 A26 26 0 0 0 50 24"/><path d="M24 40 A16 16 0 0 0 40 24"/><circle cx="31" cy="31" r="1.6" fill="#3b2f23" stroke="none"/></g>`;

export function wrap(title, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
<defs>
  <linearGradient id="seaGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dfe9e4"/><stop offset="1" stop-color="#c7d8d3"/></linearGradient>
  <linearGradient id="landGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8f0dc"/><stop offset="1" stop-color="#ecdfc3"/></linearGradient>
  <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#5a3e1f" stop-opacity="0"/><stop offset="1" stop-color="#5a3e1f" stop-opacity=".2"/></radialGradient>
  <filter id="soft" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#2c2418" flood-opacity=".26"/></filter>
  <clipPath id="clip"><rect x="16" y="16" width="480" height="668" rx="3"/></clipPath>
</defs>
<rect width="${W}" height="${H}" fill="#efe4cb"/>
<g clip-path="url(#clip)">
  <rect x="16" y="16" width="480" height="668" fill="url(#seaGrad)"/>
  ${body}
  <rect x="16" y="16" width="480" height="668" fill="url(#vig)" pointer-events="none"/>
</g>
<g clip-path="url(#clip)">${CORNER}<g transform="translate(${W},0) scale(-1,1)">${CORNER}</g><g transform="translate(0,${H}) scale(1,-1)">${CORNER}</g><g transform="translate(${W},${H}) scale(-1,-1)">${CORNER}</g></g>
<rect x="10" y="10" width="492" height="680" rx="5" fill="none" stroke="#3b2f23" stroke-width="2.2"/>
<rect x="16" y="16" width="480" height="668" rx="3" fill="none" stroke="#3b2f23" stroke-width=".9"/>
</svg>
`;
}
