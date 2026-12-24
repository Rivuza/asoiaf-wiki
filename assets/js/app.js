/* ==========================================================================
   ASOIAF Wiki — client behaviour: theme, navigation, search, filters,
   map lightbox and random article. No dependencies, works from file://.
   ========================================================================== */
(function () {
  'use strict';

  var ROOT = typeof window.WIKI_ROOT === 'string' ? window.WIKI_ROOT : '';
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  // ------------------------------------------------------------ theme
  var THEME_KEY = 'asoiaf-theme';
  function applyTheme(theme) {
    var root = document.documentElement;
    if (theme === 'light') root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    var btn = $('#theme-toggle');
    if (btn) {
      var next = theme === 'light' ? 'dark' : 'light';
      btn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
      btn.setAttribute('title', 'Switch to ' + next + ' theme');
    }
  }
  function currentTheme() { return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
  applyTheme(currentTheme());
  var themeBtn = $('#theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', function () { applyTheme(currentTheme() === 'light' ? 'dark' : 'light'); });

  // ------------------------------------------------------------ mobile nav
  var nav = $('#site-nav');
  var navToggle = $('#nav-toggle');
  if (nav && navToggle) {
    var closeNav = function () { nav.classList.remove('is-open'); navToggle.setAttribute('aria-expanded', 'false'); navToggle.setAttribute('aria-label', 'Open navigation menu'); };
    navToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    });
    document.addEventListener('click', function (e) { if (nav.classList.contains('is-open') && !nav.contains(e.target) && e.target !== navToggle && !navToggle.contains(e.target)) closeNav(); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
  }

  // ------------------------------------------------------------ header shadow on scroll
  var header = $('#site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ------------------------------------------------------------ index normalisation
  var norm = function (s) { return String(s || '').toLowerCase().replace(/[\u2018\u2019\u02bc]/g, "'").replace(/[^a-z0-9']+/g, ' ').trim(); };
  var INDEX = (window.WIKI_INDEX || []).map(function (e) {
    return { t: e.t, u: e.u, c: e.c, s: e.s || '', k: e.k || '', _t: norm(e.t), _k: norm(e.k + ' ' + e.c) };
  });

  function search(query) {
    var q = norm(query);
    var terms = q.split(' ').filter(Boolean);
    if (!terms.length) return [];
    var phrase = q;
    var out = [];
    for (var i = 0; i < INDEX.length; i++) {
      var e = INDEX[i];
      var tNorm = e._t, kNorm = e._k, sNorm = norm(e.s);
      var ok = true, score = 0;
      for (var j = 0; j < terms.length; j++) {
        var term = terms[j];
        var inT = tNorm.indexOf(term), inK = kNorm.indexOf(term), inS = sNorm.indexOf(term);
        if (inT === -1 && inK === -1 && inS === -1) { ok = false; break; }
        if (inT !== -1) score += (inT === 0 ? 60 : 34) + (tNorm === phrase ? 120 : 0);
        if (inK !== -1) score += 12;
        if (inS !== -1) score += 4;
      }
      if (!ok) continue;
      if (tNorm === phrase) score += 150;
      else if (tNorm.indexOf(phrase) === 0) score += 60;
      if (terms.length > 1 && tNorm.indexOf(phrase) !== -1) score += 40;
      out.push({ e: e, score: score });
    }
    out.sort(function (a, b) { return b.score - a.score || a.e.t.localeCompare(b.e.t); });
    return out.slice(0, 24).map(function (x) { return x.e; });
  }

  function highlight(text, query) {
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); };
    var terms = norm(query).split(' ').filter(Boolean).map(function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
    var safe = esc(text);
    if (!terms.length) return safe;
    try {
      var re = new RegExp('(' + terms.join('|') + ')', 'ig');
      return safe.replace(re, '<mark>$1</mark>');
    } catch (err) { return safe; }
  }

  // ------------------------------------------------------------ search modal
  var modal = $('#search-modal');
  var input = $('#search-input');
  var resultsEl = $('#search-results');
  var countEl = $('#search-count');
  var openBtn = $('#search-open');
  var lastFocus = null;
  var activeIndex = -1;
  var currentResults = [];

  function setKbd() {
    var mac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
    $$('.search-kbd').forEach(function (k) { k.textContent = mac ? '\u2318 K' : 'Ctrl K'; });
  }
  setKbd();

  function typeLabel(entry) {
    var map = { Portal: 'Portal', House: 'House', Character: 'Character', Place: 'Place', Lore: 'Lore', History: 'History', Book: 'Book' };
    return map[entry.c] || entry.c;
  }
  function badgeClass(entry) {
    return 'res-badge res-badge--' + String(entry.c || 'x').toLowerCase();
  }

  function renderResults(query) {
    currentResults = search(query);
    activeIndex = -1;
    if (!query.trim()) {
      resultsEl.innerHTML = '<div class="res-empty"><p class="res-empty-title">Search houses, characters, places, books and more</p><p>Try <button class="res-suggest" type="button" data-q="knight">knight</button> <button class="res-suggest" type="button" data-q="Targaryen">Targaryen</button> <button class="res-suggest" type="button" data-q="Wall">Wall</button> or <button class="res-suggest" type="button" data-q="dragons">dragons</button>.</p><p class="res-hint">Tip: press <kbd class="kbd">/</kbd> to open search from anywhere.</p></div>';
      countEl.textContent = INDEX.length + ' articles indexed';
      return;
    }
    if (!currentResults.length) {
      resultsEl.innerHTML = '<div class="res-empty"><p class="res-empty-title">No ravens returned</p><p>Nothing matches “' + String(query).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }) + '”. Check the spelling or try a broader word such as a house name.</p></div>';
      countEl.textContent = 'No results';
      return;
    }
    resultsEl.innerHTML = currentResults.map(function (e, i) {
      return '<a class="res-item" role="option" id="search-opt-' + i + '" href="' + ROOT + e.u + '" data-index="' + i + '">' +
        '<span class="res-main"><span class="res-title">' + highlight(e.t, query) + '</span>' +
        '<span class="res-summary">' + highlight(e.s, query) + '</span></span>' +
        '<span class="' + badgeClass(e) + '">' + typeLabel(e) + '</span></a>';
    }).join('');
    countEl.textContent = currentResults.length + (currentResults.length === 1 ? ' result' : ' results');
  }

  function setActive(idx) {
    var items = $$('.res-item', resultsEl);
    if (!items.length) { activeIndex = -1; return; }
    if (idx < 0) idx = items.length - 1;
    if (idx >= items.length) idx = 0;
    activeIndex = idx;
    items.forEach(function (el, i) {
      var on = i === activeIndex;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var cur = items[activeIndex];
    if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest' });
    input.setAttribute('aria-activedescendant', 'search-opt-' + activeIndex);
  }

  function openSearch() {
    if (!modal || modal.hidden === false) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('search-open');
    input.value = '';
    renderResults('');
    setTimeout(function () { input.focus(); }, 20);
  }
  function closeSearch() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('search-open');
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
  }

  if (modal) {
    if (openBtn) openBtn.addEventListener('click', openSearch);
    $$('[data-search-close]', modal).forEach(function (el) { el.addEventListener('click', closeSearch); });
    input.addEventListener('input', function () { renderResults(input.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(activeIndex + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(activeIndex - 1); }
      else if (e.key === 'Enter') {
        if (activeIndex >= 0 && currentResults[activeIndex]) { window.location.href = ROOT + currentResults[activeIndex].u; }
        else if (currentResults.length) { window.location.href = ROOT + currentResults[0].u; }
      } else if (e.key === 'Escape') { e.preventDefault(); closeSearch(); }
    });
    resultsEl.addEventListener('click', function (e) {
      var sug = e.target.closest('.res-suggest');
      if (sug) { input.value = sug.getAttribute('data-q'); renderResults(input.value); input.focus(); }
    });
    resultsEl.addEventListener('mousemove', function (e) {
      var item = e.target.closest('.res-item');
      if (!item) return;
      var i = Number(item.getAttribute('data-index'));
      if (i !== activeIndex) {
        activeIndex = i;
        $$('.res-item', resultsEl).forEach(function (el, j) { el.classList.toggle('is-active', j === i); el.setAttribute('aria-selected', j === i ? 'true' : 'false'); });
      }
    });
  }

  // Global keyboard shortcuts.
  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) || '';
    var typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable);
    var mod = e.ctrlKey || e.metaKey;
    if (mod && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); if (modal) { if (modal.hidden) openSearch(); else closeSearch(); } return; }
    if ((e.key === '/' || e.key === '?') && !typing && !mod && !e.altKey) { if (modal && modal.hidden) { e.preventDefault(); openSearch(); } return; }
    if (modal && !modal.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeSearch(); }
      else if (e.key === 'Tab') {
        // Simple focus trap between input and results.
        var focusables = $$('a, button, input', modal).filter(function (el) { return !el.disabled && el.offsetParent !== null; });
        if (!focusables.length) return;
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
  });

  // ------------------------------------------------------------ random page
  var randomTargets = INDEX.filter(function (e) { return /^pages\//.test(e.u); }).map(function (e) { return e.u; });
  function goRandom(ev) {
    if (!randomTargets.length) return;
    var pick = randomTargets[Math.floor(Math.random() * randomTargets.length)];
    var cur = location.pathname.replace(/\\/g, '/').split('/').pop();
    var all = randomTargets.slice();
    if (all.length > 1) {
      for (var tries = 0; tries < 8 && cur && (ROOT + pick).split('/').pop() === cur; tries++) pick = randomTargets[Math.floor(Math.random() * randomTargets.length)];
    }
    if (ev && ev.currentTarget && ev.currentTarget.tagName === 'A') { ev.preventDefault(); location.href = ROOT + pick; return; }
    location.href = ROOT + pick;
  }
  $$('[data-random]').forEach(function (el) { el.addEventListener('click', goRandom); });

  // ------------------------------------------------------------ houses portal filter
  var houseGroup = $('[data-house-filter-group]');
  if (houseGroup) {
    var houseBtns = $$('[data-house-filter]', houseGroup);
    var houseSections = $$('[data-house-section]', houseGroup);
    var houseStatus = $('#house-status');
    var applyHouseFilter = function (key) {
      houseBtns.forEach(function (b) {
        var on = b.getAttribute('data-house-filter') === key;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      var shown = 0;
      houseSections.forEach(function (sec) {
        var visible = key === 'all' || sec.getAttribute('data-house-section') === key;
        sec.hidden = !visible;
        if (visible) shown += $$('.house-card', sec).length;
      });
      if (houseStatus) {
        houseStatus.textContent = key === 'all' ? 'Showing all ' + shown + ' houses'
          : key === 'great' ? 'Showing the ' + shown + ' Great Houses'
          : 'Showing the ' + shown + ' principal & minor houses';
      }
    };
    houseBtns.forEach(function (b) { b.addEventListener('click', function () { applyHouseFilter(b.getAttribute('data-house-filter')); }); });
  }

  // ------------------------------------------------------------ characters portal filter
  var charGroup = $('[data-char-filter-group]');
  if (charGroup) {
    var catBtns = $$('[data-char-filter]', charGroup);
    var cards = $$('.char-card', charGroup);
    var charInput = $('#char-filter');
    var charStatus = $('#char-status');
    var charEmpty = $('#char-empty');
    var charGrid = $('#char-grid');
    var state = { cat: 'all', q: '' };
    var applyCharFilter = function () {
      var q = norm(state.q);
      var shown = 0;
      cards.forEach(function (card) {
        var cat = card.getAttribute('data-cat');
        var hay = norm(card.getAttribute('data-search'));
        var okCat = state.cat === 'all' || cat === state.cat;
        var okQ = !q || q.split(' ').every(function (t) { return hay.indexOf(t) !== -1; });
        var show = okCat && okQ;
        card.hidden = !show;
        if (show) shown++;
      });
      catBtns.forEach(function (b) {
        var on = b.getAttribute('data-char-filter') === state.cat;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (charGrid) charGrid.hidden = shown === 0;
      if (charEmpty) charEmpty.hidden = shown !== 0;
      if (charStatus) {
        var bits = [];
        if (state.cat !== 'all') {
          var btn = catBtns.filter(function (b) { return b.getAttribute('data-char-filter') === state.cat; })[0];
          if (btn) bits.push(btn.textContent.replace(/\d+$/, '').trim());
        }
        if (state.q.trim()) bits.push('matching “' + state.q.trim() + '”');
        charStatus.textContent = shown === cards.length && !bits.length ? 'Showing all ' + cards.length + ' characters'
          : 'Showing ' + shown + ' of ' + cards.length + ' characters' + (bits.length ? ' · ' + bits.join(' · ') : '');
      }
    };
    catBtns.forEach(function (b) { b.addEventListener('click', function () { state.cat = b.getAttribute('data-char-filter'); applyCharFilter(); }); });
    if (charInput) {
      charInput.addEventListener('input', function () { state.q = charInput.value; applyCharFilter(); });
    }
    var resetBtn = $('#char-reset');
    if (resetBtn) resetBtn.addEventListener('click', function () {
      state.cat = 'all'; state.q = ''; if (charInput) charInput.value = ''; applyCharFilter();
      if (charInput) charInput.focus();
    });
    applyCharFilter();
  }

  // ------------------------------------------------------------ lightbox
  var lightbox = $('#lightbox');
  if (lightbox) {
    var lbImg = $('#lightbox-img');
    var lbCap = $('#lightbox-cap');
    var lbGroup = [];
    var lbIndex = 0;
    var lbLastFocus = null;
    var lbCounter = null;

    var showLightboxAt = function (i) {
      if (!lbGroup.length) return;
      lbIndex = (i + lbGroup.length) % lbGroup.length;
      var item = lbGroup[lbIndex];
      lbImg.src = item.src;
      lbImg.alt = item.alt || item.title || '';
      lbCap.innerHTML = '';
      var t = document.createElement('strong'); t.className = 'lightbox-title'; t.textContent = item.title || '';
      var c = document.createElement('span'); c.className = 'lightbox-caption'; c.textContent = item.caption || '';
      lbCap.appendChild(t); if (c.textContent) lbCap.appendChild(c);
      if (lbCounter) lbCounter.textContent = (lbIndex + 1) + ' / ' + lbGroup.length;
    };
    var openLightbox = function (trigger) {
      var src = trigger.getAttribute('data-lightbox-src');
      if (!src) return;
      var groupName = trigger.getAttribute('data-lightbox-group') || 'default';
      var triggers = $$('[data-lightbox-src]').filter(function (el) { return (el.getAttribute('data-lightbox-group') || 'default') === groupName; });
      if (!triggers.length) triggers = [trigger];
      lbGroup = triggers.map(function (el) {
        var img = el.querySelector('img');
        return { src: el.getAttribute('data-lightbox-src'), title: el.getAttribute('data-lightbox-title') || '', caption: el.getAttribute('data-lightbox-caption') || '', alt: (img && img.alt) || '' };
      });
      lbIndex = Math.max(0, triggers.indexOf(trigger));
      lbLastFocus = document.activeElement;
      lightbox.hidden = false;
      document.body.classList.add('lightbox-open');
      showLightboxAt(lbIndex);
      var closeBtn = $('.lightbox-close', lightbox);
      if (closeBtn) setTimeout(function () { closeBtn.focus(); }, 20);
    };
    var closeLightbox = function () {
      if (lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.classList.remove('lightbox-open');
      lbImg.removeAttribute('src');
      if (lbLastFocus && lbLastFocus.focus) { try { lbLastFocus.focus(); } catch (e) {} }
    };
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-lightbox-src]');
      if (trigger) { e.preventDefault(); openLightbox(trigger); }
    });
    $$('[data-lightbox-close]', lightbox).forEach(function (el) { el.addEventListener('click', closeLightbox); });
    var prevBtn = $('[data-lightbox-prev]', lightbox);
    var nextBtn = $('[data-lightbox-next]', lightbox);
    if (prevBtn) prevBtn.addEventListener('click', function (e) { e.stopPropagation(); showLightboxAt(lbIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function (e) { e.stopPropagation(); showLightboxAt(lbIndex + 1); });
    document.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); showLightboxAt(lbIndex - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); showLightboxAt(lbIndex + 1); }
    });
    var touchX = null;
    var stage = $('.lightbox-stage', lightbox);
    if (stage) {
      stage.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
      stage.addEventListener('touchend', function (e) {
        if (touchX === null) return;
        var dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 48) showLightboxAt(lbIndex + (dx < 0 ? 1 : -1));
        touchX = null;
      }, { passive: true });
    }
  }

  // ------------------------------------------------------------ current year etc. (no-op hooks)
  // Expose tiny API for debugging.
  window.ASOIAF = { search: search, openSearch: openSearch, closeSearch: closeSearch, norm: norm };
})();
