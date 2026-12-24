// Validate content data: slugs, wiki links, related pages.
import { houses } from './data/houses.mjs';
import { charactersA } from './data/characters-a.mjs';
import { charactersB } from './data/characters-b.mjs';
import { places } from './data/places.mjs';
import { lore } from './data/lore.mjs';
import { history } from './data/history.mjs';
import { books } from './data/books.mjs';

const groups = { houses, characters: [...charactersA, ...charactersB], places, lore, history, books };
const all = new Map();
let dup = 0;
for (const [g, arr] of Object.entries(groups)) {
  for (const a of arr) {
    if (all.has(a.slug)) { console.log('DUP', a.slug, g, all.get(a.slug)); dup++; }
    all.set(a.slug, g);
  }
  console.log(g.padEnd(12), arr.length);
}
const portals = new Set(['home', 'houses', 'characters', 'places', 'books', 'timeline', 'lore', 'history']);
const badLinks = [];
const badRelated = [];
const linkRe = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;
for (const [slug, g] of all) {
  const a = [...groups[g]].find(x => x.slug === slug);
  let text = JSON.stringify(a);
  let m;
  while ((m = linkRe.exec(text))) {
    const t = m[1].trim();
    if (!all.has(t) && !portals.has(t)) badLinks.push([slug, t]);
  }
  for (const r of (a.related || [])) {
    if (!all.has(r) && !portals.has(r)) badRelated.push([slug, r]);
    if (r === slug) badRelated.push([slug, r + ' (self)']);
  }
  if (a.house && !all.has(a.house)) badRelated.push([slug, 'house:' + a.house]);
  if (a.house === slug) badRelated.push([slug, 'house self']);
}
console.log('Total articles:', all.size, 'dups:', dup);
console.log('Bad links:', badLinks.length);
for (const b of badLinks) console.log('  LINK', b[0], '->', b[1]);
console.log('Bad related:', badRelated.length);
for (const b of badRelated) console.log('  REL', b[0], '->', b[1]);
