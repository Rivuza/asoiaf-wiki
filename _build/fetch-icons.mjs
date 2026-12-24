// Downloads SVG path data for the heraldic icons used on house crests.
import fs from 'node:fs';
import path from 'node:path';

const icons = {
  direwolf: 'game-icons:direwolf',
  wolfhead: 'game-icons:wolf-head',
  lion: 'game-icons:lion',
  dragonhead: 'game-icons:dragon-head',
  staghead: 'game-icons:stag-head',
  giantsquid: 'game-icons:giant-squid',
  kraken: 'game-icons:kraken-tentacle',
  fish: 'mdi:fish',
  rose: 'game-icons:rose',
  falconmoon: 'game-icons:falcon-moon',
  sunspear: 'game-icons:sun-spear',
  boneknife: 'game-icons:bone-knife',
  castle: 'game-icons:castle',
  bearhead: 'game-icons:bear-head',
  archer: 'game-icons:archer',
  hound: 'game-icons:hound',
  lighthouse: 'game-icons:lighthouse',
  shiningsword: 'game-icons:shining-sword',
  trident: 'game-icons:trident',
  frog: 'game-icons:frog',
  comet: 'game-icons:comet-spark',
  sword: 'game-icons:sword-in-stone',
  snowflake: 'game-icons:snowflake-1',
  flame: 'game-icons:flame',
  crown: 'game-icons:crown',
  tower: 'game-icons:stone-tower',
  shield: 'game-icons:checked-shield',
  swordwings: 'game-icons:winged-sword',
  scroll: 'game-icons:scroll-unfurled',
};

const out = {};
for (const [key, id] of Object.entries(icons)) {
  const [prefix, name] = id.split(':');
  const url = `https://api.iconify.design/${prefix}/${name}.svg`;
  const res = await fetch(url);
  if (!res.ok) { console.log('FAILED', key, id, res.status); continue; }
  const svg = await res.text();
  const vb = (svg.match(/viewBox="([^"]+)"/) || [])[1] || '0 0 512 512';
  const body = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>[\s\S]*$/, '').trim();
  out[key] = { id, viewBox: vb, body };
  console.log('ok', key, id, body.length);
}
fs.writeFileSync(path.join(import.meta.dirname, 'icons.json'), JSON.stringify(out, null, 1));
