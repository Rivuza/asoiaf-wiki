// Headless Chrome (CDP) smoke tests + screenshots for the built wiki.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 9333;
const BASE = 'file:///A:/ASOIAF-Wiki/';
const OUT = path.join(os.tmpdir(), 'wiki-shots');
fs.mkdirSync(OUT, { recursive: true });
const profile = path.join(os.tmpdir(), 'wiki-cdp-profile');
fs.rmSync(profile, { recursive: true, force: true });

const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--window-size=1440,1000', 'about:blank',
], { stdio: 'ignore' });

async function getVersion() {
  for (let i = 0; i < 60; i++) {
    try { const r = await fetch(`http://127.0.0.1:${PORT}/json/version`); if (r.ok) return await r.json(); } catch {}
    await sleep(250);
  }
  throw new Error('Chrome did not start');
}

const results = [];
function check(name, ok, detail = '') {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
}

try {
  await getVersion();
  const target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let seq = 0;
  const pending = new Map();
  const events = [];
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) { const { res, rej } = pending.get(msg.id); pending.delete(msg.id); msg.error ? rej(new Error(msg.error.message)) : res(msg.result); }
    else if (msg.method) events.push(msg);
  };
  const send = (method, params = {}) => new Promise((res, rej) => {
    const id = ++seq; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error('eval failed: ' + JSON.stringify(r.exceptionDetails.exception?.description || r.exceptionDetails.text));
    return r.result.value;
  };
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Log.enable');
  await send('Network.enable');
  const netRequests = [];
  const origOnMessage = ws.onmessage;
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.method === 'Network.requestWillBeSent') netRequests.push(msg.params.request.url);
    return origOnMessage(ev);
  };

  async function setViewport(width, height, mobile = false) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
  }
  async function goto(rel, wait = 450) {
    events.length = 0;
    await send('Page.navigate', { url: BASE + rel });
    for (let i = 0; i < 80; i++) {
      await sleep(100);
      const rs = await evaluate('document.readyState');
      if (rs === 'complete') break;
    }
    await sleep(wait);
    await evaluate('document.fonts.ready.then(() => true)');
  }
  async function shot(name, full = false) {
    let params = { format: 'png' };
    if (full) {
      const m = await send('Page.getLayoutMetrics');
      params = { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: m.cssContentSize.width, height: Math.min(m.cssContentSize.height, 6000), scale: 1 } };
    }
    const r = await send('Page.captureScreenshot', params);
    fs.writeFileSync(path.join(OUT, name), Buffer.from(r.data, 'base64'));
  }
  const errorsSince = (from = 0) => events.slice(from).filter(e => e.method === 'Runtime.exceptionThrown' || (e.method === 'Log.entryAdded' && e.params.entry.level === 'error')).map(e => e.method === 'Runtime.exceptionThrown' ? e.params.exceptionDetails.exception?.description || e.params.exceptionDetails.text : e.params.entry.text + ' ' + (e.params.entry.url || ''));
  // Scroll through a page so loading="lazy" images fetch, then report any that failed.
  async function brokenImagesAfterScroll() {
    await evaluate(`(async () => {
      const step = Math.max(300, Math.floor(innerHeight * 0.8));
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 150)); }
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
      await new Promise(r => setTimeout(r, 700));
      await Promise.all([...document.images].filter(img => img.getAttribute('src')).map(img => img.complete ? true : new Promise(res => { img.addEventListener('load', res, { once: true }); img.addEventListener('error', res, { once: true }); setTimeout(res, 2500); })));
      return true;
    })()`);
    await sleep(250);
    return await evaluate(`[...document.images].filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).map(i => i.getAttribute('src'))`);
  }

  // -------------------------------------------------- 1. home page
  await setViewport(1440, 1000);
  await goto('index.html');
  check('home: title', (await evaluate('document.title')).includes('A Song of Ice and Fire'));
  const fonts = await evaluate(`({ cinzel: document.fonts.check('16px Cinzel'), lora: document.fonts.check('16px Lora'), inter: document.fonts.check('16px Inter'), loaded: [...document.fonts].filter(f=>f.status==='loaded').length, total: document.fonts.size })`);
  check('fonts loaded locally', fonts.cinzel && fonts.lora && fonts.inter && fonts.loaded >= 4, JSON.stringify(fonts));
  const brokenImgs = await brokenImagesAfterScroll();
  check('home: all images load', brokenImgs.length === 0, brokenImgs.join(', '));
  const idxCount = await evaluate('(window.WIKI_INDEX || []).length');
  check('search index global loaded', idxCount === 113, 'entries=' + idxCount);
  const hStats = await evaluate(`(() => { const s=[...document.querySelectorAll('.hero-stat')].map(e=>e.getBoundingClientRect()); const top=s[0].top; return { sameRow: s.every(r=>Math.abs(r.top-top)<2), n:s.length, right: Math.max(...s.map(r=>r.right)) }; })()`);
  check('home: 5 hero stats on one row', hStats.sameRow, JSON.stringify(hStats));
  const spoilerUI = await evaluate(`({ els: document.querySelectorAll('.spoiler-bar, .hero-spoiler, .footer-spoiler').length, text: /Spoiler notice|Spoiler note|Spoilers ahead/.test(document.body.innerText) })`);
  check('home: no spoiler alerts', spoilerUI.els === 0 && !spoilerUI.text, JSON.stringify(spoilerUI));
  check('home: no runtime errors', errorsSince(0).length === 0, errorsSince(0).join(' | '));
  await shot('cdp-home.png');

  // -------------------------------------------------- 2. search modal
  await evaluate(`document.getElementById('search-open').click()`);
  await sleep(200);
  check('search: modal opens', await evaluate(`!document.getElementById('search-modal').hidden && document.activeElement.id === 'search-input'`));
  await evaluate(`(() => { const i=document.getElementById('search-input'); i.value='knight'; i.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await sleep(120);
  const res1 = await evaluate(`({ n: document.querySelectorAll('.res-item').length, first: document.querySelector('.res-item .res-title')?.textContent, count: document.getElementById('search-count').textContent })`);
  check('search: "knight" returns results', res1.n > 0, JSON.stringify(res1));
  await shot('cdp-search.png');
  // keyboard nav
  await evaluate(`document.getElementById('search-input').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}))`);
  await sleep(80);
  const active1 = await evaluate(`document.querySelectorAll('.res-item.is-active').length`);
  check('search: ArrowDown activates first result', active1 === 1);
  // search "daenerys" -> first result Daenerys Targaryen
  await evaluate(`(() => { const i=document.getElementById('search-input'); i.value='daenerys'; i.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await sleep(120);
  const res2 = await evaluate(`({ n: document.querySelectorAll('.res-item').length, first: document.querySelector('.res-item .res-title')?.textContent, href: document.querySelector('.res-item')?.getAttribute('href') })`);
  check('search: "daenerys" first hit', res2.n > 0 && /Daenerys/i.test(res2.first || ''), JSON.stringify(res2));
  // accent-insensitive / smart apostrophe check
  await evaluate(`(() => { const i=document.getElementById('search-input'); i.value="night's watch"; i.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await sleep(120);
  const res3 = await evaluate(`({ n: document.querySelectorAll('.res-item').length, first: document.querySelector('.res-item .res-title')?.textContent })`);
  check('search: apostrophe query works', res3.n > 0, JSON.stringify(res3));
  // Enter navigates
  await evaluate(`(() => { const i=document.getElementById('search-input'); i.value='daenerys'; i.dispatchEvent(new Event('input',{bubbles:true})); i.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true})); return true; })()`);
  await sleep(700);
  check('search: Enter opens article', (await evaluate('location.href')).endsWith('pages/daenerys-targaryen.html'), await evaluate('location.pathname'));
  check('article: search index loaded from ../', (await evaluate('(window.WIKI_INDEX || []).length')) === 113);
  await setViewport(1440, 1400);
  await goto('pages/eddard-stark.html');
  const artBroken = await brokenImagesAfterScroll();
  check('article: all images load', artBroken.length === 0, artBroken.join(', '));
  const edDepth = await evaluate(`({ rels: document.querySelectorAll('.rel-card').length, timeline: document.querySelectorAll('.char-timeline-item').length, appBooks: document.querySelectorAll('.appearance-book').length, appChips: document.querySelectorAll('.appearance-chip').length, toc: [...document.querySelectorAll('.toc-list a')].map(a => a.textContent.trim()), typo: /deaths of Jon Arryn/.test(document.body.innerText), heading: document.querySelector('.char-appearances h2')?.textContent.trim() })`);
  check('character: Eddard has relationships, timeline & chapter references', edDepth.rels === 6 && edDepth.timeline === 5 && edDepth.appBooks === 1 && edDepth.appChips === 15 && edDepth.toc.some(t => /Relationships/.test(t)) && edDepth.toc.some(t => /Timeline/.test(t)) && edDepth.toc.some(t => /Chapter appearances/.test(t)) && !edDepth.typo && /Chapter appearances/.test(edDepth.heading || ''), JSON.stringify(edDepth));
  await goto('pages/jon-snow.html');
  const jonDepth = await evaluate(`({ books: document.querySelectorAll('.appearance-book').length, chips: document.querySelectorAll('.appearance-chip').length, titles: [...document.querySelectorAll('.appearance-book-head h3')].map(h => h.textContent.trim()) })`);
  check('character: Jon Snow combines first-name and full-name POV chapters (42 across 4 books)', jonDepth.books === 4 && jonDepth.chips === 42, JSON.stringify(jonDepth));
  await goto('pages/eddard-stark.html');
  await shot('cdp-article-character.png');
  check('article: no runtime errors', errorsSince(0).length === 0, errorsSince(0).join(' | '));

  // -------------------------------------------------- 3. theme toggle
  await goto('index.html');
  await evaluate(`document.getElementById('theme-toggle').click()`);
  await sleep(350);
  const light = await evaluate(`({ attr: document.documentElement.getAttribute('data-theme'), bg: getComputedStyle(document.body).backgroundColor, stored: localStorage.getItem('asoiaf-theme'), label: document.getElementById('theme-toggle').getAttribute('aria-label') })`);
  check('theme: toggles to light & stores', light.attr === 'light' && light.stored === 'light' && /dark/.test(light.label), JSON.stringify(light));
  await setViewport(1440, 1100);
  await evaluate('window.scrollTo(0, 0)');
  await shot('cdp-home-light.png');
  await goto('pages/house-stark.html');
  await evalThemeStillLight();
  async function evalThemeStillLight() {
    const t = await evaluate(`document.documentElement.getAttribute('data-theme')`);
    check('theme: persists across pages', t === 'light');
    await setViewport(1440, 1300);
    await evaluate('window.scrollTo(0, 0)');
    await shot('cdp-house-light.png');
  }
  for (const [rel, name, h] of [
    ['houses.html', 'cdp-light-houses.png', 1100],
    ['characters.html', 'cdp-light-characters.png', 1100],
    ['books.html', 'cdp-light-books.png', 950],
    ['history.html', 'cdp-light-history.png', 1100],
    ['lore.html', 'cdp-light-lore.png', 1100],
    ['pages/magic.html', 'cdp-light-article-lore.png', 1300],
    ['pages/book-game-of-thrones.html', 'cdp-light-article-book.png', 1300],
    ['pages/arya-stark.html', 'cdp-light-article-character.png', 1300],
  ]) {
    await setViewport(1440, h);
    await goto(rel);
    await evaluate('window.scrollTo(0, 0)');
    await sleep(120);
    await shot(name);
  }
  await setViewport(1440, 1100);
  await goto('index.html');
  await evaluate(`document.getElementById('theme-toggle').click()`);
  await sleep(200);
  check('theme: back to dark', (await evaluate(`document.documentElement.getAttribute('data-theme')`)) === null);

  // -------------------------------------------------- 4. houses portal filter
  await setViewport(1440, 1100);
  await goto('houses.html');
  await evaluate(`document.querySelector('[data-house-filter="great"]').click()`);
  await sleep(100);
  const hf1 = await evaluate(`({ greatHidden: document.querySelector('[data-house-section="great"]').hidden, minorHidden: document.querySelector('[data-house-section="minor"]').hidden, status: document.getElementById('house-status').textContent, visible: [...document.querySelectorAll('.house-card')].filter(c => c.offsetParent !== null).length })`);
  check('houses: Great filter', !hf1.greatHidden && hf1.minorHidden && hf1.visible === 9, JSON.stringify(hf1));
  await evaluate(`document.querySelector('[data-house-filter="minor"]').click()`);
  await sleep(100);
  const hf2 = await evaluate(`({ greatHidden: document.querySelector('[data-house-section="great"]').hidden, minorHidden: document.querySelector('[data-house-section="minor"]').hidden, visible: [...document.querySelectorAll('.house-card')].filter(c => c.offsetParent !== null).length })`);
  check('houses: Minor filter', hf2.greatHidden && !hf2.minorHidden && hf2.visible === 9, JSON.stringify(hf2));
  await evaluate(`document.querySelector('[data-house-filter="all"]').click()`);
  const hf3 = await evaluate(`[...document.querySelectorAll('.house-card')].filter(c => c.offsetParent !== null).length`);
  check('houses: All filter restores 18', hf3 === 18, 'visible=' + hf3);
  const hb = await brokenImagesAfterScroll();
  check('houses: all crests load', hb.length === 0, hb.join(', '));
  await evaluate('window.scrollTo(0,0)');
  await sleep(150);
  await shot('cdp-houses.png');

  // -------------------------------------------------- 5. characters portal filter
  await goto('characters.html');
  check('characters: 59 cards', (await evaluate(`document.querySelectorAll('.char-card').length`)) === 59);
  await evaluate(`document.querySelector('[data-char-filter="stark"]').click()`);
  await sleep(100);
  const cf1 = await evaluate(`({ vis: [...document.querySelectorAll('.char-card')].filter(c => !c.hidden).length, status: document.getElementById('char-status').textContent, names: [...document.querySelectorAll('.char-card')].filter(c => !c.hidden).map(c => c.querySelector('.char-name').textContent) })`);
  check('characters: Stark filter', cf1.vis === 8, JSON.stringify(cf1));
  await evaluate(`(() => { const i=document.getElementById('char-filter'); i.value='arya'; i.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await sleep(100);
  const cf2 = await evaluate(`({ vis: [...document.querySelectorAll('.char-card')].filter(c => !c.hidden).map(c => c.querySelector('.char-name').textContent), empty: !document.getElementById('char-empty').hidden })`);
  check('characters: text filter combines with chip (Stark + arya => Arya Stark)', cf2.vis.length === 1 && cf2.vis[0] === 'Arya Stark' && !cf2.empty, JSON.stringify(cf2));
  await evaluate(`(() => { const i=document.getElementById('char-filter'); i.value='zzzz'; i.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await sleep(100);
  const cf3 = await evaluate(`({ emptyHidden: document.getElementById('char-empty').hidden, gridHidden: document.getElementById('char-grid').hidden })`);
  check('characters: empty state shows', !cf3.emptyHidden && cf3.gridHidden, JSON.stringify(cf3));
  await evaluate(`document.getElementById('char-reset').click()`);
  await sleep(100);
  const cf4 = await evaluate(`({ vis: [...document.querySelectorAll('.char-card')].filter(c => !c.hidden).length, val: document.getElementById('char-filter').value })`);
  check('characters: reset restores all', cf4.vis === 59 && cf4.val === '', JSON.stringify(cf4));
  await evaluate(`(() => { const i=document.getElementById('char-filter'); i.value='snow'; i.dispatchEvent(new Event('input',{bubbles:true})); return true; })()`);
  await sleep(100);
  const cf5 = await evaluate(`[...document.querySelectorAll('.char-card')].filter(c => !c.hidden).map(c => c.querySelector('.char-name').textContent)`);
  check('characters: text search "snow" finds Jon Snow (and Ramsay Snow alias)', cf5.includes('Jon Snow') && cf5.every(n => /snow/i.test(n) || n === 'Ramsay Bolton'), JSON.stringify(cf5));
  await evaluate(`document.getElementById('char-reset').click()`);
  await sleep(100);
  await shot('cdp-characters.png');
  check('characters: no runtime errors', errorsSince(0).length === 0, errorsSince(0).join(' | '));

  // -------------------------------------------------- 6. places + lightbox
  await setViewport(1440, 1100);
  await goto('places.html');
  const pb = await evaluate(`[...document.querySelectorAll('.maps-section img')].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src'))`);
  check('places: maps load', pb.length === 0, pb.join(', '));
  await shot('cdp-places.png');
  await evaluate(`document.querySelector('.map-card .map-open').click()`);
  await sleep(250);
  const lb1 = await evaluate(`({ hidden: document.getElementById('lightbox').hidden, src: document.getElementById('lightbox-img').getAttribute('src'), cap: document.getElementById('lightbox-cap').textContent, body: document.body.className })`);
  check('lightbox: opens with first map', !lb1.hidden && /the-north\.svg/.test(lb1.src) && /The North/.test(lb1.cap), JSON.stringify(lb1));
  await shot('cdp-lightbox.png');
  await evaluate(`document.querySelector('[data-lightbox-next]').click()`);
  await sleep(150);
  const lb2 = await evaluate(`document.getElementById('lightbox-img').getAttribute('src')`);
  check('lightbox: next goes to second map', /the-south\.svg/.test(lb2), lb2);
  await evaluate(`document.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true}))`);
  await sleep(120);
  check('lightbox: ArrowLeft returns to first', /the-north\.svg/.test(await evaluate(`document.getElementById('lightbox-img').getAttribute('src')`)));
  await evaluate(`document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))`);
  await sleep(150);
  check('lightbox: Escape closes', await evaluate(`document.getElementById('lightbox').hidden && !document.body.classList.contains('lightbox-open')`));
  // place card lightbox on place page
  await goto('pages/winterfell.html');
  const pb2 = await brokenImagesAfterScroll();
  check('place article: images load', pb2.length === 0, pb2.join(', '));
  await evaluate('window.scrollTo(0,0)');
  await sleep(150);
  await evaluate(`document.querySelector('.map-thumb').click()`);
  await sleep(250);
  const lb3 = await evaluate(`({ hidden: document.getElementById('lightbox').hidden, src: document.getElementById('lightbox-img').getAttribute('src'), cap: document.getElementById('lightbox-cap').textContent })`);
  check('place article: map lightbox opens', !lb3.hidden && /the-north\.svg/.test(lb3.src), JSON.stringify(lb3));
  await evaluate(`document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))`);
  await setViewport(1440, 1400);
  await shot('cdp-article-place.png');

  // -------------------------------------------------- 7. book article + chapters details
  await goto('pages/book-storm-of-swords.html');
  await setViewport(1440, 1500);
  const bd = await evaluate(`(() => { const d=document.querySelector('.chapter-details'); const r={ openBefore: d.open, rows: d.querySelectorAll('tbody tr').length, povRows: document.querySelectorAll('.pov-row').length, firstPov: document.querySelector('.pov-name')?.textContent.trim() }; d.querySelector('summary').click(); r.openAfter = d.open; return r; })()`);
  check('book: chapter details expands with 82 rows & POV bars', bd.rows === 82 && bd.povRows === 12 && bd.openAfter, JSON.stringify(bd));
  await sleep(250);
  await shot('cdp-article-book.png');
  await goto('pages/book-dance-with-dragons.html');
  const bd2 = await evaluate(`(() => { const d=document.querySelector('.chapter-details'); const r={ rows: d.querySelectorAll('tbody tr').length, povRows: document.querySelectorAll('.pov-row').length, firstPov: document.querySelector('.pov-name')?.textContent.trim(), firstLink: document.querySelector('.pov-name a')?.getAttribute('href'), hasNote: !!document.querySelector('.chapter-note'), spoilerBar: !!document.querySelector('.spoiler-bar'), hasEpilogue: [...d.querySelectorAll('tbody tr')].some(tr => tr.textContent.includes('Epilogue')), titles: d.querySelectorAll('.ct-pov').length }; d.querySelector('summary').click(); r.openAfter = d.open; return r; })()`);
  check('ADWD: chapter table with 73 rows, 18 POV bars & titled chapters', bd2.rows === 73 && bd2.povRows === 18 && bd2.openAfter && !bd2.hasNote && !bd2.spoilerBar && bd2.hasEpilogue && bd2.titles > 20, JSON.stringify(bd2));

  // -------------------------------------------------- 8. other article types + portals screenshots + errors
  await setViewport(1440, 1400);
  await goto('pages/house-stark.html'); await shot('cdp-article-house.png');
  await goto('pages/magic.html'); await shot('cdp-article-lore.png');
  await goto('pages/aegons-conquest.html'); await shot('cdp-article-history.png');
  await goto('pages/book-game-of-thrones.html'); await shot('cdp-article-book-2.png');
  check('articles: no runtime errors', errorsSince(0).length === 0, errorsSince(0).join(' | '));

  await setViewport(1440, 1500);
  await goto('books.html'); await shot('cdp-books.png');
  await goto('history.html'); await shot('cdp-history.png');
  await goto('lore.html'); await shot('cdp-lore.png');
  check('portals: no runtime errors', errorsSince(0).length === 0, errorsSince(0).join(' | '));

  // -------------------------------------------------- 9. mobile viewport + nav toggle
  await setViewport(390, 844, true);
  await goto('index.html');
  const mob = await evaluate(`({ overflow: document.documentElement.scrollWidth > window.innerWidth + 1, sw: document.documentElement.scrollWidth, iw: window.innerWidth, navVisible: getComputedStyle(document.getElementById('site-nav')).display, toggleVisible: getComputedStyle(document.getElementById('nav-toggle')).display })`);
  check('mobile: no horizontal overflow on home', !mob.overflow, JSON.stringify(mob));
  await shot('cdp-mobile-home.png');
  await evaluate(`document.getElementById('nav-toggle').click()`);
  await sleep(150);
  check('mobile: nav toggle opens menu', await evaluate(`document.getElementById('site-nav').classList.contains('is-open') && document.getElementById('nav-toggle').getAttribute('aria-expanded') === 'true'`));
  await shot('cdp-mobile-nav.png');
  await evaluate(`document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))`);
  await sleep(100);
  check('mobile: Escape closes menu', await evaluate(`!document.getElementById('site-nav').classList.contains('is-open')`));
  await goto('pages/eddard-stark.html');
  const mob2 = await evaluate(`({ overflow: document.documentElement.scrollWidth > 390, sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
  check('mobile: no horizontal overflow on article', !mob2.overflow, JSON.stringify(mob2));
  await shot('cdp-mobile-article.png');
  await evaluate(`(() => { const el = document.getElementById('relationships'); el.scrollIntoView({ behavior: 'instant', block: 'start' }); window.scrollBy(0, -80); return true; })()`);
  await sleep(150);
  await shot('cdp-mobile-character-relationships.png');
  await evaluate(`(() => { const el = document.getElementById('chapters'); el.scrollIntoView({ behavior: 'instant', block: 'start' }); window.scrollBy(0, -80); return true; })()`);
  await sleep(150);
  await shot('cdp-mobile-character-chapters.png');
  const mobDepth = await evaluate(`({ relW: document.querySelector('.rel-grid').getBoundingClientRect().width, cardW: document.querySelector('.rel-card').getBoundingClientRect().width, bookW: document.querySelector('.appearance-book').getBoundingClientRect().width, overflow: document.documentElement.scrollWidth > 390 })`);
  check('mobile: character depth sections fit viewport', !mobDepth.overflow && mobDepth.relW <= 390 && mobDepth.bookW <= 390, JSON.stringify(mobDepth));
  await goto('pages/book-storm-of-swords.html');
  const mob3 = await evaluate(`({ overflow: document.documentElement.scrollWidth > 390, sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
  check('mobile: no horizontal overflow on book', !mob3.overflow, JSON.stringify(mob3));
  await shot('cdp-mobile-book.png');
  await goto('pages/book-dance-with-dragons.html');
  const mob3b = await evaluate(`({ overflow: document.documentElement.scrollWidth > 390, sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
  check('mobile: no horizontal overflow on ADWD book', !mob3b.overflow, JSON.stringify(mob3b));
  await shot('cdp-mobile-book-adwd.png');
  await goto('characters.html');
  const mob4 = await evaluate(`({ overflow: document.documentElement.scrollWidth > window.innerWidth + 1, sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
  check('mobile: no horizontal overflow on characters', !mob4.overflow, JSON.stringify(mob4));
  await goto('places.html');
  const mob5 = await evaluate(`({ overflow: document.documentElement.scrollWidth > window.innerWidth + 1, sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
  check('mobile: no horizontal overflow on places', !mob5.overflow, JSON.stringify(mob5));
  await goto('houses.html');
  const mob6 = await evaluate(`({ overflow: document.documentElement.scrollWidth > window.innerWidth + 1, sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
  check('mobile: no horizontal overflow on houses', !mob6.overflow, JSON.stringify(mob6));
  await shot('cdp-mobile-houses.png');

  // random page
  await setViewport(1440, 1000);
  await goto('index.html');
  const before = await evaluate('location.href');
  await evaluate(`document.getElementById('random-btn').click()`);
  await sleep(700);
  const after = await evaluate('location.href');
  check('random: navigates to an article', after !== before && /\/pages\/[\w-]+\.html$/.test(after), after);

  // offline saved-copy claim: every resource loaded from file:// (no network requests)
  const remoteRequests = netRequests.filter(u => /^https?:/i.test(u));
  check('offline copy: loads from file:// with zero network requests', remoteRequests.length === 0, remoteRequests.length ? remoteRequests.join(', ') : `requests=${netRequests.length}, all local`);

  ws.close();
  const failed = results.filter(r => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
  if (failed.length) process.exitCode = 1;
} catch (err) {
  console.error('TEST HARNESS ERROR:', err);
  process.exitCode = 2;
} finally {
  chrome.kill();
}
