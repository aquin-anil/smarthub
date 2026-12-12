/* HubSmart motion layer. Vanilla, no deps. Safe to delete along with fx.css. */
(function () {
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function raf(fn) { var t = 0; return function (e) { if (t) return; t = requestAnimationFrame(function () { t = 0; fn(e); }); }; }

  /* intro curtain, once per session */
  if (!reduce) {
    var seen = false;
    try { seen = sessionStorage.getItem('hubsmart.intro') === '1'; sessionStorage.setItem('hubsmart.intro', '1'); } catch (e) { /* ignore */ }
    if (!seen) {
      document.documentElement.classList.add('fx-intro');
      var c = document.createElement('div');
      c.className = 'fx-curtain'; c.setAttribute('aria-hidden', 'true');
      c.innerHTML = '<span>Hub<i>Smart</i> ✦</span>';
      document.body.insertBefore(c, document.body.firstChild);
      setTimeout(function () { c.remove(); document.documentElement.classList.remove('fx-intro'); }, 2000);
    }
  }

  /* scroll: progress bar, header state, back-to-top, parallax numerals */
  var bar = document.createElement('div'); bar.className = 'fx-progress'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
  var top = document.createElement('button'); top.type = 'button'; top.className = 'fx-top'; top.setAttribute('aria-label', 'Back to top'); top.textContent = '↑';
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
  document.body.appendChild(top);
  var header = $('.site-header');
  var words = [];
  var mt = $('#manifestoText');
  if (mt && !reduce) {
    (function split(node) {
      [].slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var f = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (t) { if (!t) return; if (/^\s+$/.test(t)) { f.appendChild(document.createTextNode(t)); return; } var sp = document.createElement('span'); sp.className = 'w'; sp.textContent = t; f.appendChild(sp); words.push(sp); });
          node.replaceChild(f, n);
        } else if (n.nodeType === 1) split(n);
      });
    })(mt);
  }
  function litWords() {
    if (!words.length) return;
    var r = mt.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * .85 - r.top) / (r.height + innerHeight * .35)));
    var n = Math.round(p * words.length);
    words.forEach(function (w, i) { w.classList.toggle('lit', i < n); });
  }
  var onScroll = raf(function () {
    var h = document.documentElement, max = h.scrollHeight - innerHeight, y = scrollY;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    if (header) header.classList.toggle('fx-scrolled', y > 8);
    top.classList.toggle('on', y > innerHeight * .8);
    litWords();
  });
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

  if (reduce) return;

  /* floating star in hero */
  var hero = $('.hero');
  if (hero) {
    var st = document.createElement('div'); st.className = 'fx-star'; st.setAttribute('aria-hidden', 'true');
    st.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z"/></svg>';
    hero.appendChild(st);
    if (fine) {
      hero.addEventListener('pointermove', raf(function (e) { var r = hero.getBoundingClientRect(); hero.style.setProperty('--hx', (e.clientX - r.left) + 'px'); hero.style.setProperty('--hy', (e.clientY - r.top) + 'px'); hero.style.setProperty('--glow', 1); }));
      hero.addEventListener('pointerleave', function () { hero.style.setProperty('--glow', 0); });
    }
  }

  /* count-up numbers */
  function countUp(el) {
    var to = parseInt(el.textContent, 10); if (!isFinite(to) || to < 1) return;
    var t0 = performance.now(), dur = 1100;
    (function step(t) { var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e); if (k < 1) requestAnimationFrame(step); })(t0);
  }
  var cio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { cio.unobserve(e.target); countUp(e.target); } }); }, { threshold: .6 }) : null;
  if (cio) $$('.colophon .big').forEach(function (n) { cio.observe(n); });

  /* staggered entrance for dynamic cards */
  var sio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('fx-in'); sio.unobserve(e.target); } }); }, { rootMargin: '0px 0px -6% 0px' }) : null;
  function stagger(root, sel) {
    if (!root) return;
    function run() {
      var items = $$(sel, root).filter(function (n) { return !n.classList.contains('fx-item'); });
      items.forEach(function (n, i) { n.classList.add('fx-item'); n.style.setProperty('--i', i % 3); if (sio) sio.observe(n); else n.classList.add('fx-in'); });
      $$('tbody tr', root).forEach(function (tr, i) { tr.style.setProperty('--i', Math.min(i, 12)); });
    }
    run(); new MutationObserver(run).observe(root, { childList: true });
  }
  stagger($('#tiles'), '.tile'); stagger($('#appGrid'), '.app-card');
  var lb = $('#ledgerBody');
  if (lb) { var setI = function () { $$('tr', lb).forEach(function (tr, i) { tr.style.setProperty('--i', Math.min(i, 12)); }); }; setI(); new MutationObserver(setI).observe(lb, { childList: true }); }
  
  /* spotlight + 3D tilt (mouse only) */
  if (fine) {
    document.addEventListener('pointermove', raf(function (e) {
      var c = e.target.closest && e.target.closest('.tile, .app-card, .bcard'); if (!c) return;
      var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }), { passive: true });

    /* magnetic buttons */
    $$('.hero .btn, .head-actions .btn').forEach(function (b) {
      b.classList.add('fx-magnet');
      b.addEventListener('pointermove', raf(function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .22).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * .3).toFixed(1) + 'px)'; }));
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }

  /* footer big word: letters rise */
  var fw = $('.foot-word');
  if (fw) {
    var txt = fw.textContent; fw.setAttribute('aria-hidden', 'true'); fw.innerHTML = '';
    txt.split('').forEach(function (ch, i) { var s = document.createElement('span'); s.className = 'fx-l'; s.style.setProperty('--i', i); s.textContent = ch; fw.appendChild(s); });
    if (sio) sio.observe(fw); else fw.classList.add('fx-in');
  }

  /* H2 words rise (ScrollFloat-like) */
  $$('.sec-head h2').forEach(function (h) {
    var i = 0;
    (function split(node) {
      [].slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var f = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (t) { if (!t) return; if (/^\s+$/.test(t)) { f.appendChild(document.createTextNode(t)); return; } var o = document.createElement('span'); o.className = 'hw'; var inn = document.createElement('span'); inn.style.setProperty('--i', i++); inn.textContent = t; o.appendChild(inn); f.appendChild(o); });
          node.replaceChild(f, n);
        } else if (n.nodeType === 1 && !n.classList.contains('hw')) split(n);
      });
    })(h);
  });

  /* ScrambleText on mono eyebrows when revealed */
  var CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·';
  function scramble(el) {
    var to = el.textContent, t0 = performance.now(), dur = 700;
    (function step(t) { var k = Math.min(1, (t - t0) / dur), n = Math.floor(to.length * k); var out = to.slice(0, n); for (var j = n; j < to.length; j++) out += to[j] === ' ' ? ' ' : CH[Math.floor(Math.random() * CH.length)]; el.textContent = out; if (k < 1) requestAnimationFrame(step); else el.textContent = to; })(t0);
  }
  var scio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { scio.unobserve(e.target); scramble(e.target); } }); }, { threshold: 1 }) : null;
  if (scio) $$('.sec-head .no').forEach(function (n) { scio.observe(n); });

  /* click sparks on copy buttons + brand mark */
  function sparks(x, y) {
    for (var i = 0; i < 9; i++) {
      var s = document.createElement('i'); s.className = 'fx-spark'; s.textContent = '✦';
      var a = Math.PI * 2 * i / 9 + Math.random() * .5, d = 36 + Math.random() * 34;
      s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.setProperty('--dx', (Math.cos(a) * d).toFixed(0) + 'px'); s.style.setProperty('--dy', (Math.sin(a) * d).toFixed(0) + 'px');
      document.body.appendChild(s); setTimeout(function (n) { n.remove(); }.bind(null, s), 760);
    }
  }
  document.body.addEventListener('click', function (e) { if (e.target.closest('.copy-btn, .brand-mark')) sparks(e.clientX, e.clientY); });

  /* tiny delight: reach the page end */
  var end = false;
  addEventListener('scroll', raf(function () {
    if (!end && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {
      end = true; var f = $('#toast'), t = $('#toastText');
      if (f && t) { t.textContent = 'You reached the end ✦ thanks for looking'; f.classList.add('show'); setTimeout(function () { f.classList.remove('show'); }, 2600); }
    }
  }), { passive: true });
})();
