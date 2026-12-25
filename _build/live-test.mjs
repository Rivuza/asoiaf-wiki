// Verify the deployed GitHub Pages site over HTTPS (HTTP checks + headless Chrome smoke test).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const BASE = 'https://rivuza.github.io/asoiaf-wiki/';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 9336;
const profile = path.join(os.tmpdir(), 'wiki-cdp-live');
fs.rmSync(profile, { recursive: true, force: true });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const results = [];
function check(name, ok, detail = '') { results.push({ name, ok }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`); }

async function head(url) {
  try { const r = await fetch(url, { redirect: 'follow' }); return { status: r.status, type: r.headers.get('content-type') || '', len: (await r.arrayBuffer()).byteLength }; }
  catch (e) { return { status: 0, err: e.message }; }
}

// 1. HTTP checks for entry points and key assets
for (const rel of ['', 'houses.html', 'characters.html', 'places.html', 'books.html', 'history.html', 'lore.html', 'pages/eddard-stark.html', 'pages/book-storm-of-swords.html', 'pages/winterfell.html',
  'assets/css/style.css', 'assets/css/fonts.css', 'assets/js/app.js', 'assets/js/search-index.js', '.nojekyll',
  'assets/img/hero.svg', 'assets/img/favicon.svg', 'assets/img/crests/house-stark.svg', 'assets/img/maps/the-north.svg', 'assets/img/maps/summer-sea.svg',
  'assets/fonts/cinzel-700.woff2', 'assets/fonts/lora-400.woff2', 'assets/fonts/inter-400.woff2']) {
  const r = await head(BASE + rel);
  check(`live: ${rel || 'index.html'}`, r.status === 200, `${r.status} ${r.len}B ${r.type}`);
}

// 2. All 113 pages return 200
const indexSrc = fs.readFileSync('A:/ASOIAF-Wiki/assets/js/search-index.js', 'utf8');
const idx = JSON.parse(indexSrc.slice(indexSrc.indexOf('['), indexSrc.lastIndexOf(']') + 1));
const urls = ['', ...idx.map(e => e.u)];
const statuses = await Promise.all(urls.map(u => head(BASE + u).then(r => r.status)));
check('live: all 113 pages HTTP 200', statuses.every(s => s === 200), `ok=${statuses.filter(s => s === 200).length}/${statuses.length}`);

// 3. Headless Chrome test against the live origin
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--window-size=1440,1000', 'about:blank'], { stdio: 'ignore' });
try {
  for (let i = 0; i < 80; i++) { try { const r = await fetch(`http://127.0.0.1:${PORT}/json/version`); if (r.ok) break; } catch {} await sleep(250); }
  const target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let seq = 0; const pending = new Map(); const events = [];
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) { const { res, rej } = pending.get(msg.id); pending.delete(msg.id); msg.error ? rej(new Error(msg.error.message)) : res(msg.result); }
    else if (msg.method) events.push(msg);
  };
  const send = (method, params = {}) => new Promise((res, rej) => { const id = ++seq; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
  const evaluate = async (expression) => { const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable'); await send('Network.enable');
  const errorsSince = (from = 0) => events.slice(from).filter(e => e.method === 'Runtime.exceptionThrown' || (e.method === 'Log.entryAdded' && e.params.entry.level === 'error') || (e.method === 'Network.loadingFailed' && !e.params.canceled)).map(e => e.method === 'Network.loadingFailed' ? `NETFAIL ${e.params.errorText}` : e.params.entry?.text || e.params.exceptionDetails?.text || 'error');
  async function goto(rel) {
    events.length = 0;
    await send('Page.navigate', { url: BASE + rel });
    for (let i = 0; i < 100; i++) { await sleep(100); if ((await evaluate('document.readyState').catch(() => '')) === 'complete') break; }
    await sleep(600);
    await evaluate('document.fonts.ready.then(() => true)').catch(() => {});
  }

  await goto('');
  check('live chrome: home title', (await evaluate('document.title')).includes('A Song of Ice and Fire'), await evaluate('document.title'));
  check('live chrome: no spoiler alerts', await evaluate(`!document.querySelector('.spoiler-bar, .hero-spoiler, .footer-spoiler') && !/Spoiler notice|Spoiler note|Spoilers ahead/.test(document.body.innerText)`));
  const fonts = await evaluate(`({ cinzel: document.fonts.check('16px Cinzel'), lora: document.fonts.check('16px Lora'), inter: document.fonts.check('16px Inter'), loaded: [...document.fonts].filter(f => f.status === 'loaded').length, total: document.fonts.size })`);
  check('live chrome: local fonts load', fonts.cinzel && fonts.lora && fonts.inter && fonts.loaded >= 4, JSON.stringify(fonts));
  const idxLen = await evaluate('(window.WIKI_INDEX || []).length');
  check('live chrome: search index 113 entries', idxLen === 113, 'entries=' + idxLen);
  await evaluate(`(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 500)); return true; })()`);
  const broken = await evaluate(`[...document.images].filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).map(i => i.getAttribute('src'))`);
  check('live chrome: all home images load', broken.length === 0, broken.join(', '));
  check('live chrome: no errors on home', errorsSince(0).length === 0, errorsSince(0).join(' | '));

  // search -> article navigation
  await evaluate(`document.getElementById('search-open').click()`); await sleep(200);
  await evaluate(`(() => { const i = document.getElementById('search-input'); i.value = 'daenerys'; i.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`); await sleep(200);
  const res = await evaluate(`({ n: document.querySelectorAll('.res-item').length, first: document.querySelector('.res-item .res-title')?.textContent, href: document.querySelector('.res-item')?.getAttribute('href') })`);
  check('live chrome: search finds Daenerys Targaryen', res.n > 0 && /Daenerys Targaryen/.test(res.first || ''), JSON.stringify(res));
  await evaluate(`(() => { const i = document.getElementById('search-input'); i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); return true; })()`);
  await sleep(1600);
  check('live chrome: search navigates to live article', (await evaluate('location.href')).endsWith('/asoiaf-wiki/pages/daenerys-targaryen.html'), await evaluate('location.href'));
  await evaluate('document.fonts.ready.then(() => true)').catch(() => {});
  const artImgs = await evaluate(`[...document.images].filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).map(i => i.getAttribute('src'))`);
  check('live chrome: article images load', artImgs.length === 0, artImgs.join(', '));
  const liveDepth = await evaluate(`({ rels: document.querySelectorAll('.rel-card').length, timeline: document.querySelectorAll('.char-timeline-item').length, chips: document.querySelectorAll('.appearance-chip').length, heading: document.querySelector('.char-appearances h2')?.textContent.trim() })`);
  check('live chrome: Daenerys character depth (relationships, timeline, POV chapters)', liveDepth.rels === 7 && liveDepth.timeline === 4 && liveDepth.chips === 31 && /Chapter appearances/.test(liveDepth.heading || ''), JSON.stringify(liveDepth));
  check('live chrome: no errors on article', errorsSince(0).length === 0, errorsSince(0).join(' | '));

  // direct load of book page + lightbox on places
  await goto('pages/book-storm-of-swords.html');
  check('live chrome: Storm of Swords chapter table + POV bars', (await evaluate(`document.querySelectorAll('.chapter-details tbody tr').length === 82 && document.querySelectorAll('.pov-row').length === 12`)));
  check('live chrome: no errors on book page', errorsSince(0).length === 0, errorsSince(0).join(' | '));
  await goto('pages/book-dance-with-dragons.html');
  check('live chrome: Dance with Dragons chapter table + POV bars', (await evaluate(`document.querySelectorAll('.chapter-details tbody tr').length === 73 && document.querySelectorAll('.pov-row').length === 18 && !document.querySelector('.chapter-note')`)));
  check('live chrome: no errors on ADWD page', errorsSince(0).length === 0, errorsSince(0).join(' | '));
  await goto('places.html');
  await evaluate(`document.querySelector('.map-card .map-open').click()`); await sleep(400);
  const lb = await evaluate(`({ hidden: document.getElementById('lightbox').hidden, complete: document.getElementById('lightbox-img').complete, nw: document.getElementById('lightbox-img').naturalWidth, src: document.getElementById('lightbox-img').getAttribute('src') })`);
  check('live chrome: map lightbox opens with loaded image', !lb.hidden && lb.complete && lb.nw > 0, JSON.stringify(lb));
  await evaluate(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`);
  // theme toggle persistence on live origin
  await evaluate(`document.getElementById('theme-toggle').click()`); await sleep(250);
  const th = await evaluate(`({ attr: document.documentElement.getAttribute('data-theme'), stored: localStorage.getItem('asoiaf-theme') })`);
  check('live chrome: light theme toggles & persists', th.attr === 'light' && th.stored === 'light', JSON.stringify(th));
  await evaluate(`document.getElementById('theme-toggle').click()`);
  ws.close();
} finally {
  chrome.kill();
}
const failed = results.filter(r => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} live checks passed`);
if (failed.length) process.exitCode = 1;
