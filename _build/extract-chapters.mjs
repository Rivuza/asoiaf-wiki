// Extracts the chapter structure of the first four novels from their TXT editions in the local library.
// Book 5 (ADWD) is extracted from its PDF by extract-adwd.py and its entry here is preserved on rebuild.
// Output: chapter-data.json next to this script
import fs from 'node:fs';
import path from 'node:path';

const LIB = 'A:/myebooks/content/George_RR_Martin-Ice_and_Fire_books_1-5';
const files = {
  1: 'Martin_George_RR-Ice_and_Fire_1-Game_of_Thrones/Martin, George RR - Ice and Fire 1 - Game of Thrones.txt',
  2: 'Martin_George_RR-Ice_and_Fire_2-A_Clash_of_Kings/Martin, George RR - Ice and Fire 2 - A Clash of Kings.txt',
  3: 'Martin_George_RR-Ice_and_Fire_3-A_Storm_of_Swords/Martin, George RR - Ice and Fire 3 - A Storm of Swords.txt',
  4: 'Martin_George_RR-Ice_and_Fire_4-A_Feast_for_Crows/Martin, George RR - Ice and Fire 4 - A Feast for Crows.txt',
};

const POV_ALIASES = {
  CALTELYN: 'Catelyn', CATIELYN: 'Catelyn', CATELYN: 'Catelyn',
  DAFNERYS: 'Daenerys', DAENERYS: 'Daenerys',
  ARYA: 'Arya', TYRION: 'Tyrion', DAVOS: 'Davos', JON: 'Jon', JAIME: 'Jaime',
  SAMWELL: 'Samwell', BRAN: 'Bran', SANSA: 'Sansa', EDDARD: 'Eddard', THEON: 'Theon',
  PROLOGUE: 'Prologue', EPILOGUE: 'Epilogue',
};
const normPov = s => POV_ALIASES[s.trim().toUpperCase()] || s.trim().replace(/\b\w/g, c => c.toUpperCase());
const titleCase = s => s.trim().toLowerCase().replace(/\b[a-z]/g, c => c.toUpperCase());
const TITLE_FIX = { Of: 'of', The: 'the', In: 'in', On: 'on', And: 'and', Back: 'Back', A: 'a', To: 'to' };
function titleCaseChapter(s) {
  const words = titleCase(s).split(' ');
  return words.map((w, i) => (i > 0 && TITLE_FIX[w] ? TITLE_FIX[w] : w)).join(' ');
}

const AFFC_TITLES = {
  'Prologue': 'Prologue', 'The Prophet': 'Aeron Greyjoy', 'The Captain of Guards': 'Areo Hotah',
  'Cersei': 'Cersei Lannister', 'Brienne': 'Brienne of Tarth', 'Samwell': 'Samwell Tarly',
  'Arya': 'Arya Stark', 'Jaime': 'Jaime Lannister', 'Sansa': 'Sansa Stark',
  'The Soiled Knight': 'Arys Oakheart', 'The Iron Captain': 'Victarion Greyjoy',
  'The Drowned Man': 'Aeron Greyjoy', 'The Queenmaker': 'Arianne Martell',
  'Alayne': 'Sansa Stark', 'The Reaver': 'Victarion Greyjoy', 'Cat of the Canals': 'Arya Stark',
  'The Princess in the Tower': 'Arianne Martell', 'The Kraken\'s Daughter': 'Asha Greyjoy', 'Meanwhile, Back On The Wall ...': 'Samwell Tarly',
};

function parseBook(n, text) {
  const lines = text.split(/\r?\n/);
  const headings = [];
  let lastHeadingLine = 0;
  let authorNoteLine = 0;
  if (n === 1) {
    const povs = new Set(['PROLOGUE', 'BRAN', 'CATELYN', 'DAENERYS', 'EDDARD', 'JON', 'ARYA', 'TYRION', 'SANSA', 'DAFNERYS']);
    lines.forEach((l, i) => {
      const t = l.trim();
      if (povs.has(t)) { headings.push({ line: i, pov: normPov(t), title: normPov(t) }); lastHeadingLine = i; }
    });
    headings.forEach((h, i) => { h.num = i; if (h.title !== 'Prologue') h.numLabel = String(i); else h.numLabel = 'P'; });
  } else if (n === 2 || n === 3) {
    for (let i = 0; i < lines.length; i++) {
      const t = lines[i].trim();
      if (/^PROLOGUE$/i.test(t)) { headings.push({ line: i, pov: 'Prologue', title: 'Prologue' }); lastHeadingLine = i; }
      else if (/^EPILOGUE$/i.test(t)) { headings.push({ line: i, pov: 'Epilogue', title: 'Epilogue' }); lastHeadingLine = i; }
      else {
        const m = t.match(/^chapter\s+([0-9OIl]+)/i);
        if (m) {
          let j = i + 1;
          while (j < lines.length && !lines[j].trim()) j++;
          const rawPov = lines[j].trim().replace(/[^A-Za-z]/g, '');
          headings.push({ line: i, pov: normPov(rawPov), title: normPov(rawPov), num: parseInt(m[1].replace(/[O]/g, '0').replace(/[Il]/g, '1'), 10) });
          lastHeadingLine = j;
        }
      }
    }
    // For numbered chapters, number labels: Prologue = P, then chapter num (or 1..n if numbers missing)
    let numbered = 0;
    headings.forEach(h => {
      if (/^(Prologue|Epilogue)$/.test(h.pov)) h.numLabel = h.pov === 'Prologue' ? 'P' : 'E';
      else { numbered++; h.numLabel = String(h.num || numbered); if (!h.num) h.num = numbered; }
    });
  } else if (n === 4) {
    const titles = new Set(['PROLOGUE', 'THE PROPHET', 'THE CAPTAIN OF GUARDS', 'CERSEI', 'BRIENNE', 'SAMWELL', 'ARYA', 'JAIME', 'SANSA', 'THE SOILED KNIGHT', "THE KRAKEN'S DAUGHTER", 'THE IRON CAPTAIN', 'THE DROWNED MAN', 'THE QUEENMAKER', 'ALAYNE', 'THE REAVER', 'CAT OF THE CANALS', 'THE PRINCESS IN THE TOWER']);
    lines.forEach((l, i) => {
      const t = l.trim().replace(/[?\uFFFD\u2019]S\b/g, '\'S');
      if (l.trim() === 'MEANWHILE, BACK ON THE WALL . . .') { authorNoteLine = i; return; }
      if (titles.has(t)) {
        const titleNorm = (t === 'PROLOGUE' ? 'Prologue' : titleCase(t).replace(/ Of /g, ' of ').replace(/ The /g, ' the ').replace(/ In /g, ' in ')).replace(/'S\b/g, '\'s');
        headings.push({ line: i, title: titleCaseChapter(t).replace(/'S\b/g, '\'s'), pov: AFFC_TITLES[titleNorm] || titleNorm });
        lastHeadingLine = i;
      }
    });
    headings.forEach((h, i) => { h.numLabel = h.title === 'Prologue' ? 'P' : String(i); });
  }
  // find end of main text (appendix)
  let endLine = n === 4 && authorNoteLine ? authorNoteLine : lines.length;
  for (let i = lastHeadingLine + 1; i < lines.length; i++) {
    const t = lines[i].trim();
    if (i - lastHeadingLine > 15 && (/^APPENDIX\b/.test(t) || /^THE KINGS AND THEIR COURTS$/.test(t) || /^THE KING ON THE IRON THRONE$/.test(t) || /^THE KING IN THE NIGHT'S WATCH$/.test(t))) { endLine = Math.min(endLine, i); break; }
  }
  // word counts
  for (let h = 0; h < headings.length; h++) {
    const from = headings[h].line + 1, to = h + 1 < headings.length ? headings[h + 1].line : endLine;
    const chunk = lines.slice(h + 1 === headings.length ? from : from, to).join(' ');
    headings[h].words = chunk.split(/\s+/).filter(w => /[A-Za-z0-9]/.test(w)).length;
  }
  return headings;
}

const out = {};
for (const [n, rel] of Object.entries(files)) {
  const text = fs.readFileSync(path.join(LIB, rel), 'utf8');
  const heads = parseBook(+n, text);
  out[n] = heads;
  const total = heads.reduce((a, h) => a + h.words, 0);
  console.log(`\nBook ${n}: ${heads.length} chapters; total words ${total}`);
  console.log(heads.map(h => `${h.numLabel}:${h.title}${h.pov !== h.title ? '(' + h.pov + ')' : ''}[${h.words}]`).join(' | '));
}
const outFile = path.join(import.meta.dirname, 'chapter-data.json');
let existing = {};
try { existing = JSON.parse(fs.readFileSync(outFile, 'utf8')); } catch {}
if (existing['5']) out['5'] = existing['5'];
fs.writeFileSync(outFile, JSON.stringify(out, null, 1));
