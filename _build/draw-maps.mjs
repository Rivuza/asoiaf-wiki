// Draws the wiki's four original schematic maps as SVG.
// These are original illustrations drawn for this wiki from the novels' geography —
// they are not scans, tracings or reproductions of the published maps.
// Run: node _build/draw-maps.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { northMap } from './map-north.mjs';
import { southMap } from './map-south.mjs';
import { wallMap } from './map-wall.mjs';
import { summerMap } from './map-summer.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, '..', 'assets', 'img', 'maps');
fs.mkdirSync(OUT, { recursive: true });

const maps = {
  'the-north': northMap,
  'the-south': southMap,
  'beyond-the-wall': wallMap,
  'summer-sea': summerMap,
};

for (const [name, draw] of Object.entries(maps)) {
  const svg = draw();
  const file = path.join(OUT, `${name}.svg`);
  fs.writeFileSync(file, svg, 'utf8');
  console.log(`Drew ${path.relative(path.resolve(__dirname, '..'), file)} (${(Buffer.byteLength(svg) / 1024).toFixed(1)} KB)`);
}
