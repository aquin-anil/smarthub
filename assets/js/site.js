(function () {
  'use strict';

  var S = window.HubStore, P = window.HubPlates, esc = S.esc;
  var $ = function (id) { return document.getElementById(id); };
  var PROJECTS = [], APPS = [];
  function loadData() {
    PROJECTS = S.load().map(function (p, i) { p.index = S.pad(i + 1); return p; });
    APPS = S.loadApps();
  }
  loadData();
  var state = { cat: 'All', q: '', view: 'list' };

  var ICON_COPY = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="5" y="5" width="8" height="8" rx="1"/><path d="M3 11V3.5A.5.5 0 0 1 3.5 3H11" stroke-linecap="round"/></svg>';

  /* ---------- toast + copy ---------- */
  var toastTimer;
  function toast(msg, bad) {
    var t = $('toast');
    $('toastText').textContent = msg;
    t.classList.toggle('bad', !!bad);
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }
  function copy(url) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = url; ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast('Copied ' + S.host(url)); } catch (e) { toast('Unable to copy URL', true); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(function () { toast('Copied ' + S.host(url)); }, fallback);
    } else fallback();
  }

  /* ---------- static bits derived from data ---------- */
  function renderMeta() {
    var cats = {}, roots = {};
    PROJECTS.forEach(function (p) { cats[p.category] = 1; var r = S.rootDomain(p.url); roots[r] = (roots[r] || 0) + 1; });
    document.querySelectorAll('[data-n="total"]').forEach(function (n) { n.textContent = PROJECTS.length; });
    document.querySelectorAll('[data-n="cats"]').forEach(function (n) { n.textContent = Object.keys(cats).length; });
    $('hosts').innerHTML = Object.keys(roots).sort(function (a, b) { return roots[b] - roots[a]; })
      .map(function (r) { return '<span class="chip">*.' + esc(r) + ' (' + roots[r] + ')</span>'; }).join('');
    $('footCount').textContent = PROJECTS.length + ' Verified Deployments';
    $('year').textContent = new Date().getFullYear();

    var names = PROJECTS.map(function (p) { return '<span>' + esc(p.name) + '</span>'; }).join('');
    var set = '<div class="ticker-set">' + names + '</div>';
    $('ticker').innerHTML = set + set.replace('class="ticker-set"', 'class="ticker-set" aria-hidden="true"');
  }

  /* ---------- featured ---------- */
  function renderFeatured() {
    var list = PROJECTS.filter(function (p) { return p.featured; });
    var sec = $('featured');
    sec.hidden = !list.length;
    $('works').innerHTML = list.map(function (p, i) {
      var h = S.host(p.url);
      return '<article class="bcard" data-reveal style="--d:' + (i % 3) * .08 + 's">' +
        '<a class="bc-plate" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">' +
          '<div class="plate">' + P.svg(p.previewType, p.name) + '</div>' +
          '<span class="plate-tag mono">' + esc(h) + '</span><span class="plate-go" aria-hidden="true">↗</span></a>' +
        '<div class="bc-body">' +
          '<div class="bc-meta mono"><span>' + p.index + '</span><span>/</span><span class="cat">' + esc(p.category) + '</span></div>' +
          '<h3>' + esc(p.name) + '</h3>' +
          '<p>' + esc(p.description) + '</p>' +
          '<div class="bc-actions">' +
            '<a class="btn" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">Visit Website <span class="arr">↗</span></a>' +
            '<button type="button" class="copy-btn" data-copy="' + esc(p.url) + '" title="Copy deployment URL">' + ICON_COPY + 'Copy URL</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
    observeReveals();
  }

  /* ---------- android apps ---------- */
  var ICON_DL = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M8 2v8m0 0L4.5 6.5M8 10l3.5-3.5M3 13h10" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function renderApps() {
    $('appsEmpty').hidden = APPS.length > 0;
    $('appGrid').hidden = !APPS.length;
    $('appGrid').innerHTML = APPS.map(function (a, i) {
      var meta = [a.version ? 'v' + esc(a.version.replace(/^v/i, '')) : '', a.size ? esc(a.size) : '', 'Android'].filter(Boolean).join(' · ');
      return '<article class="app-card">' +
        '<div class="app-top"><span class="mono app-no">' + S.pad(i + 1) + '</span><span class="app-ico" aria-hidden="true">' + esc(a.name.charAt(0).toUpperCase()) + '</span></div>' +
        '<h3>' + esc(a.name) + '</h3>' +
        '<p>' + esc(a.description) + '</p>' +
        '<p class="mono app-meta">' + meta + '</p>' +
        '<a class="btn" href="' + esc(a.url) + '" target="_blank" rel="noopener noreferrer"' + (/play\.google/.test(a.url) ? '' : ' download') + '>' + ICON_DL + ' ' + esc(S.appButton(a.url)) + '</a>' +
      '</article>';
    }).join('');
  }

  /* ---------- filters ---------- */
  function renderCats() {
    var counts = {};
    PROJECTS.forEach(function (p) { counts[p.category] = (counts[p.category] || 0) + 1; });
    var names = ['All'].concat(Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a] || a.localeCompare(b); }));
    if (names.indexOf(state.cat) < 0) state.cat = 'All';
    $('cats').innerHTML = names.map(function (c) {
      var n = c === 'All' ? PROJECTS.length : counts[c];
      return '<button type="button" role="tab" aria-selected="' + (state.cat === c) + '" data-cat="' + esc(c) + '">' + esc(c) + '<sup>' + n + '</sup></button>';
    }).join('');
  }

  function filtered() {
    var q = state.q.trim().toLowerCase();
    return PROJECTS.filter(function (p) {
      if (state.cat !== 'All' && p.category !== state.cat) return false;
      if (!q) return true;
      return (p.name + ' ' + p.category + ' ' + p.description + ' ' + p.url + ' ' + p.index).toLowerCase().indexOf(q) > -1;
    });
  }

  function renderDirectory() {
    var list = filtered(), table = $('viewTable'), tiles = $('tiles'), empty = $('empty');
    $('counter').textContent = 'Showing ' + list.length + ' of ' + PROJECTS.length + ' entries';
    empty.hidden = list.length > 0;
    table.hidden = !list.length || state.view !== 'list';
    tiles.hidden = !list.length || state.view !== 'tiles';

    $('ledgerBody').innerHTML = list.map(function (p) {
      var h = S.host(p.url);
      return '<tr data-id="' + esc(p.id) + '">' +
        '<td class="c-no">' + p.index + '</td>' +
        '<td class="c-name"><a href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' + esc(p.name) + '</a></td>' +
        '<td class="c-cat"><span>' + esc(p.category) + '</span></td>' +
        '<td class="c-desc">' + esc(p.description) + '</td>' +
        '<td class="c-host">' + esc(h) + '</td>' +
        '<td class="c-act"><button type="button" class="copy-btn" data-copy="' + esc(p.url) + '" title="Copy URL">' + ICON_COPY + 'Copy</button>' +
        '<a class="visit" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer" aria-label="Visit ' + esc(p.name) + '">Visit <span aria-hidden="true">↗</span></a></td>' +
      '</tr>';
    }).join('');

    tiles.innerHTML = list.map(function (p) {
      var h = S.host(p.url);
      return '<article class="tile">' +
        '<div class="plate">' + P.svg(p.previewType, '') +
          '<span class="tile-no mono">' + p.index + '</span><span class="tile-cat mono">' + esc(p.category) + '</span><span class="plate-go" aria-hidden="true">↗</span></div>' +
        '<div class="tile-body"><h3><a href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' + esc(p.name) + '</a></h3>' +
        '<p>' + esc(p.description) + '</p>' +
        '<div class="tile-foot"><button type="button" class="copy-btn" data-copy="' + esc(p.url) + '" title="Copy ' + esc(p.url) + '">' + ICON_COPY + esc(h) + '</button><span class="mono">Visit ↗</span></div></div>' +
      '</article>';
    }).join('');
  }

  function setQuery(v) {
    state.q = v;
    var i = $('filterInput');
    if (i.value !== v) i.value = v;
    $('filterClear').hidden = !v;
    $('filterKbd').hidden = !!v;
    renderDirectory();
  }

  function setView(v) {
    state.view = v;
    $('viewList').setAttribute('aria-pressed', String(v === 'list'));
    $('viewTiles').setAttribute('aria-pressed', String(v === 'tiles'));
    renderDirectory();
  }

  /* ---------- peek preview (cursor follower) ---------- */
  function initPeek() {
    if (!window.matchMedia('(hover:hover) and (pointer:fine) and (min-width:1061px)').matches) return;
    var peek = $('peek'), plate = $('peekPlate'), body = $('ledgerBody');
    var tx = 0, ty = 0, x = 0, y = 0, raf = null, last = '';
    var byId = {};
    PROJECTS.forEach(function (p) { byId[p.id] = p; });

    function loop() {
      x += (tx - x) * .18; y += (ty - y) * .18;
      peek.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + ((tx - x) * .04).toFixed(2) + 'deg)';
      raf = requestAnimationFrame(loop);
    }
    function pos(e) { tx = e.clientX + 28; ty = e.clientY - 120; if (tx + 310 > innerWidth) tx = e.clientX - 330; ty = Math.max(76, Math.min(innerHeight - 240, ty)); }

    body.addEventListener('mouseover', function (e) {
      var tr = e.target.closest('tr'); if (!tr) return;
      var p = byId[tr.getAttribute('data-id')]; if (!p) return;
      if (p.id !== last) { plate.innerHTML = P.svg(p.previewType, ''); last = p.id; }
      pos(e);
      if (!peek.classList.contains('on')) { x = tx; y = ty; }
      peek.classList.add('on');
      if (!raf) raf = requestAnimationFrame(loop);
    });
    body.addEventListener('mousemove', pos);
    body.addEventListener('mouseleave', function () { peek.classList.remove('on'); cancelAnimationFrame(raf); raf = null; });
  }

  /* ---------- palette ---------- */
  function initPalette() {
    var dlg = $('palette'), input = $('palInput'), list = $('palList'), active = 0, items = [];
    function draw() {
      var q = input.value.trim().toLowerCase();
      items = PROJECTS.filter(function (p) { return !q || (p.name + ' ' + p.category + ' ' + p.url + ' ' + p.description).toLowerCase().indexOf(q) > -1; });
      if (active >= items.length) active = 0;
      list.innerHTML = items.length ? items.map(function (p, i) {
        return '<div class="pal-item' + (i === active ? ' on' : '') + '" role="option" id="pal' + i + '" aria-selected="' + (i === active) + '" data-i="' + i + '">' +
          '<span class="n">' + p.index + '</span><span class="nm">' + esc(p.name) + '</span><span class="ht">' + esc(S.host(p.url)) + '</span></div>';
      }).join('') : '<div class="pal-empty">No projects match “' + esc(input.value) + '”</div>';
      var on = list.querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest' });
    }
    function open() { input.value = ''; active = 0; draw(); if (!dlg.open) dlg.showModal(); input.focus(); }
    function go(i) { var p = items[i]; if (p) { window.open(p.url, '_blank', 'noopener'); dlg.close(); } }
    $('openPalette').addEventListener('click', open);
    input.addEventListener('input', function () { active = 0; draw(); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); active = Math.min(items.length - 1, active + 1); draw(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(0, active - 1); draw(); }
      else if (e.key === 'Enter') { e.preventDefault(); go(active); }
    });
    list.addEventListener('click', function (e) { var it = e.target.closest('.pal-item'); if (it) go(+it.getAttribute('data-i')); });
    list.addEventListener('mousemove', function (e) { var it = e.target.closest('.pal-item'); if (it && +it.getAttribute('data-i') !== active) { active = +it.getAttribute('data-i'); list.querySelectorAll('.pal-item').forEach(function (n, i) { n.classList.toggle('on', i === active); }); } });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    return open;
  }

  /* ---------- nav: sliding indicator + scrollspy + mobile menu ---------- */
  function initNav() {
    var nav = $('nav'), ind = $('navInd'), links = [].slice.call(nav.querySelectorAll('a'));
    function move(link) {
      if (!link) { nav.style.setProperty('--o', 0); return; }
      nav.style.setProperty('--x', link.offsetLeft + 'px');
      nav.style.setProperty('--w', link.offsetWidth + 'px');
      nav.style.setProperty('--o', 1);
    }
    function activate(id) { var cur = null; links.forEach(function (a) { var on = a.getAttribute('data-sec') === id; a.classList.toggle('on', on); if (on) cur = a; }); move(cur); }
    var ids = ['overview', 'manifesto', 'featured', 'directory', 'apps'];
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) activate(e.target.id); }); }, { rootMargin: '-30% 0px -60% 0px' });
      ids.forEach(function (id) { var el = $(id); if (el) io.observe(el); });
    }
    window.addEventListener('resize', function () { var a = nav.querySelector('a.on'); move(a); });

    var m = $('mnav');
    function toggle(open) { m.classList.toggle('open', open); m.setAttribute('aria-hidden', String(!open)); $('menuBtn').setAttribute('aria-expanded', String(open)); document.body.style.overflow = open ? 'hidden' : ''; }
    $('menuBtn').addEventListener('click', function () { toggle(true); });
    $('menuClose').addEventListener('click', function () { toggle(false); });
    m.addEventListener('click', function (e) { if (e.target.closest('a')) toggle(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && m.classList.contains('open')) toggle(false); });
  }

  /* ---------- reveal on scroll ---------- */
  var revealIO;
  function observeReveals() {
    var els = document.querySelectorAll('[data-reveal]:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    revealIO = revealIO || new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { revealIO.observe(e); });
  }

  /* ---------- init ---------- */
  renderMeta(); renderFeatured(); renderCats(); renderDirectory(); renderApps(); initPeek(); initNav(); observeReveals();
  var openPalette = initPalette();

  $('filterInput').addEventListener('input', function (e) { setQuery(e.target.value); });
  $('filterClear').addEventListener('click', function () { setQuery(''); $('filterInput').focus(); });
  $('cats').addEventListener('click', function (e) { var b = e.target.closest('button[data-cat]'); if (!b) return; state.cat = b.getAttribute('data-cat'); renderCats(); renderDirectory(); });
  $('resetFilters').addEventListener('click', function () { state.cat = 'All'; renderCats(); setQuery(''); });
  $('viewList').addEventListener('click', function () { setView('list'); });
  $('viewTiles').addEventListener('click', function () { setView('tiles'); });
  document.body.addEventListener('click', function (e) { var b = e.target.closest('[data-copy]'); if (b) copy(b.getAttribute('data-copy')); });

  document.addEventListener('keydown', function (e) {
    var tag = document.activeElement && document.activeElement.tagName, typing = tag === 'INPUT' || tag === 'TEXTAREA';
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
    else if (e.key === '/' && !typing && !$('palette').open) { e.preventDefault(); var f = $('filterInput'); f.scrollIntoView({ behavior: 'smooth', block: 'center' }); f.focus(); }
    else if (e.key === 'Escape' && document.activeElement === $('filterInput')) { if (state.q) setQuery(''); else document.activeElement.blur(); }
  });
})();
