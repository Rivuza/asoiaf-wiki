// Downloads the web fonts used by the wiki into assets/fonts and writes assets/css/fonts.css
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const FONT_DIR = path.join(ROOT, 'assets', 'fonts');
const CSS_DIR = path.join(ROOT, 'assets', 'css');
fs.mkdirSync(FONT_DIR, { recursive: true });
fs.mkdirSync(CSS_DIR, { recursive: true });

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const families = [
  'Cinzel:wght@500;600;700',
  'Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500',
  'Inter:wght@400;500;600;700',
];

let cssOut = '/* Local web fonts (SIL Open Font License) — downloaded from Google Fonts */\n';
for (const fam of families) {
  const url = `https://fonts.googleapis.com/css2?family=${fam}&display=swap`;
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`CSS fetch failed for ${fam}: ${res.status}`);
  const css = await res.text();
  const blocks = css.split('/*').map(s => '/*' + s);
  for (const block of blocks) {
    const comment = (block.match(/^\/\*([^*]+)\*\//) || [])[1]?.trim() || '';
    if (comment !== 'latin') continue;
    const family = (block.match(/font-family:\s*'([^']+)'/) || [])[1];
    const style = (block.match(/font-style:\s*(\w+)/) || [])[1] || 'normal';
    const weight = (block.match(/font-weight:\s*(\d+)/) || [])[1] || '400';
    const src = (block.match(/url\(([^)]+)\)/) || [])[1];
    const range = (block.match(/unicode-range:\s*([^;]+);/) || [])[1];
    if (!family || !src) continue;
    const slug = family.toLowerCase().replace(/\s+/g, '-');
    const file = `${slug}-${weight}${style === 'italic' ? '-italic' : ''}.woff2`;
    const buf = Buffer.from(await (await fetch(src)).arrayBuffer());
    fs.writeFileSync(path.join(FONT_DIR, file), buf);
    cssOut += `@font-face{font-family:'${family}';font-style:${style};font-weight:${weight};font-display:swap;src:url('../fonts/${file}') format('woff2');unicode-range:${range};}\n`;
    console.log('saved', file, buf.length, 'bytes');
  }
}
fs.writeFileSync(path.join(CSS_DIR, 'fonts.css'), cssOut);
console.log('fonts.css written');
