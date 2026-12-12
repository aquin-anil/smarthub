(function () {
  'use strict';

  /* Only this address opens the dashboard. Client-side gate — see Data → "How saving works". */
  var ADMIN_EMAIL = 'aquinanil2010@gmail.com';
  var SESSION_KEY = 'hubsmart.admin.session';

  var S = window.HubStore, P = window.HubPlates, esc = S.esc;
  var $ = function (id) { return document.getElementById(id); };
  var list = S.load(), apps = S.loadApps();
  var ui = { view: 'overview', q: '', cat: 'All', editing: null };
  var TITLES = { overview: 'Overview', projects: 'Projects', apps: 'Android apps', data: 'Data' };

  /* ---------- helpers ---------- */
  var toastTimer;
  function toast(msg, bad) {
    var t = $('toast'); $('toastText').textContent = msg; t.classList.toggle('bad', !!bad); t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function persist(next) {
    try { list = S.save(next); return true; }
    catch (e) { toast('Could not save — browser storage is unavailable.', true); return false; }
  }
  function persistApps(next) {
    try { apps = S.saveApps(next); return true; }
    catch (e) { toast('Could not save — browser storage is unavailable.', true); return false; }
  }
  function fmtDate(ts) {
    if (!ts) return '—';
    var d = new Date(ts), diff = Date.now() - ts;
    if (diff < 6e4) return 'Just now';
    if (diff < 36e5) return Math.floor(diff / 6e4) + ' min ago';
    if (diff < 864e5) return Math.floor(diff / 36e5) + ' h ago';
    return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function confirmDlg(title, body, yes, danger) {
    return new Promise(function (resolve) {
      var d = $('confirm'), y = $('cYes'), n = $('cNo');
      $('cTitle').textContent = title; $('cBody').textContent = body; y.textContent = yes || 'Confirm';
      y.className = 'btn' + (danger ? ' danger' : '');
      function done(v) { y.removeEventListener('click', ok); n.removeEventListener('click', no); d.removeEventListener('close', onClose); if (d.open) d.close(); resolve(v); }
      function ok() { done(true); } function no() { done(false); } function onClose() { done(false); }
      y.addEventListener('click', ok); n.addEventListener('click', no); d.addEventListener('close', onClose);
      d.showModal();
    });
  }
  function download(name, text, type) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: type || 'application/json' }));
    a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  function exportable() { return list.map(function (p) { return { id: p.id, name: p.name, category: p.category, description: p.description, url: p.url, featured: p.featured, previewType: p.previewType }; }); }

  /* ---------- gate ---------- */
  function enter(email, instant) {
    function show() {
      $('gate').hidden = true; $('app').hidden = false;
      $('whoami').textContent = email; $('whoami').title = email;
      document.title = 'Admin — HubSmart';
      route(); renderAll();
    }
    if (instant) { show(); return; }
    $('gate').classList.add('leaving');
    setTimeout(show, 380);
  }
  function initGate() {
    var field = $('gateField'), msg = $('gateMsg'), input = $('gateEmail');
    var saved = null;
    try { saved = sessionStorage.getItem(SESSION_KEY); } catch (e) { /* ignore */ }

    if (saved === ADMIN_EMAIL) { enter(saved, true); }
    input.addEventListener('input', function () { field.classList.remove('err'); msg.textContent = ''; });
    $('gateForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim().toLowerCase();
      field.classList.remove('err'); void field.offsetWidth;
      if (!v) { field.classList.add('err'); msg.textContent = 'Enter your Gmail address.'; return; }
      if (!/^[^\s@]+@gmail\.com$/.test(v)) { field.classList.add('err'); msg.textContent = 'Use your Gmail address (name@gmail.com).'; return; }
      if (v !== ADMIN_EMAIL) { field.classList.add('err'); msg.textContent = 'This Gmail is not authorised for admin access.'; input.select(); return; }
      try { sessionStorage.setItem(SESSION_KEY, v); } catch (e2) { /* ignore */ }
      enter(v);
    });
  }

  /* ---------- routing ---------- */
  function route() {
    var h = (location.hash || '#overview').replace('#', '');
    ui.view = TITLES[h] ? h : 'overview';
    document.querySelectorAll('.view').forEach(function (v) { v.hidden = v.getAttribute('data-view') !== ui.view; });
    document.querySelectorAll('[data-nav]').forEach(function (a) { var on = a.getAttribute('data-nav') === ui.view; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    $('viewTitle').textContent = TITLES[ui.view];
    if (ui.view === 'overview') requestAnimationFrame(renderBars);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', function () { if (!$('app').hidden) route(); });

  /* ---------- overview ---------- */
  function categories() { var c = {}; list.forEach(function (p) { c[p.category] = (c[p.category] || 0) + 1; }); return c; }
  function renderOverview() {
    var h = new Date().getHours(), g = h < 5 ? 'Late night' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
    $('greeting').innerHTML = g + ', <em>Aquin.</em>';
    $('today').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

    var n = $('notice'); n.className = 'notice';
    n.innerHTML = '<span><b>Local mode.</b> Edits save in this browser. To publish for everyone: Data → <b>Copy as code</b>, paste into <code>store.js</code>, push to GitHub.</span><a class="ulink" href="#data">How →</a>';

    var cats = categories(), roots = {};
    list.forEach(function (p) { roots[S.rootDomain(p.url)] = 1; });
    var feat = list.filter(function (p) { return p.featured; }).length;
    $('stats').innerHTML =
      '<div><dt>Projects</dt><dd>' + list.length + '</dd></div>' +
      '<div><dt>Featured</dt><dd>' + feat + '<small>on homepage</small></dd></div>' +
      '<div><dt>Categories</dt><dd>' + Object.keys(cats).length + '</dd></div>' +
      '<div><dt>Android apps</dt><dd>' + apps.length + '</dd></div>' +
      '<div><dt>Hosting roots</dt><dd>' + Object.keys(roots).length + '</dd></div>';

    var names = Object.keys(cats).sort(function (a, b) { return cats[b] - cats[a] || a.localeCompare(b); });
    var max = Math.max.apply(null, names.map(function (k) { return cats[k]; }));
    $('catTotal').textContent = names.length + ' categories';
    $('catBars').innerHTML = names.map(function (k) {
      return '<li><span>' + esc(k) + '</span><span class="track"><i class="fill" data-w="' + Math.round(cats[k] / max * 100) + '"></i></span><span class="n">' + cats[k] + '</span></li>';
    }).join('');

    var edited = list.filter(function (p) { return p.updatedAt; }).sort(function (a, b) { return b.updatedAt - a.updatedAt; }).slice(0, 5);
    var rows = edited.length ? edited : list.slice(0, 5);
    $('recent').innerHTML = rows.map(function (p) {
      return '<li><span class="nm">' + esc(p.name) + '</span><span class="when">' + (p.updatedAt ? fmtDate(p.updatedAt) : 'Original') + '</span><span class="u">' + esc(S.host(p.url)) + '</span></li>';
    }).join('');
    renderBars();
  }
  function renderBars() { requestAnimationFrame(function () { document.querySelectorAll('.fill').forEach(function (f) { f.style.width = f.getAttribute('data-w') + '%'; }); }); }

  /* ---------- projects ---------- */
  function renderCatSelect() {
    var cats = Object.keys(categories()).sort();
    if (cats.indexOf(ui.cat) < 0) ui.cat = 'All';
    $('pCat').innerHTML = '<option value="All">All categories</option>' + cats.map(function (c) { return '<option' + (c === ui.cat ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('');
    $('catList').innerHTML = cats.map(function (c) { return '<option value="' + esc(c) + '">'; }).join('');
  }
  function visible() {
    var q = ui.q.trim().toLowerCase();
    return list.filter(function (p) {
      if (ui.cat !== 'All' && p.category !== ui.cat) return false;
      return !q || (p.name + ' ' + p.category + ' ' + p.url + ' ' + p.description).toLowerCase().indexOf(q) > -1;
    });
  }
  function renderProjects() {
    var rows = visible(), filtered = ui.q.trim() || ui.cat !== 'All';
    $('pCount').textContent = rows.length + ' of ' + list.length + ' projects';
    $('reorderHint').hidden = !filtered;
    $('pEmpty').hidden = rows.length > 0;
    $('pBody').parentNode.parentNode.hidden = rows.length === 0;
    $('pBody').innerHTML = rows.map(function (p) {
      var i = list.indexOf(p);
      return '<tr data-id="' + esc(p.id) + '">' +
        '<td class="c-no"><span class="order"><span class="mv"><button type="button" data-act="up" aria-label="Move ' + esc(p.name) + ' up"' + (filtered || i === 0 ? ' disabled' : '') + '>▲</button><button type="button" data-act="down" aria-label="Move ' + esc(p.name) + ' down"' + (filtered || i === list.length - 1 ? ' disabled' : '') + '>▼</button></span>' + S.pad(i + 1) + '</span></td>' +
        '<td class="c-pr"><span class="nm">' + esc(p.name) + '</span><a class="ur ulink" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' + esc(S.host(p.url)) + ' ↗</a></td>' +
        '<td class="c-ca"><span class="tag">' + esc(p.category) + '</span></td>' +
        '<td class="c-ft"><label class="switch"><input type="checkbox" data-act="feat"' + (p.featured ? ' checked' : '') + ' aria-label="Featured: ' + esc(p.name) + '"><span class="track"></span></label></td>' +
        '<td class="c-ed">' + fmtDate(p.updatedAt) + '</td>' +
        '<td class="c-ac"><button type="button" class="ibtn" data-act="edit">Edit</button><button type="button" class="ibtn del" data-act="del">Delete</button></td>' +
      '</tr>';
    }).join('');
  }

  function move(id, dir) {
    var i = list.findIndex(function (p) { return p.id === id; }), j = i + dir;
    if (i < 0 || j < 0 || j >= list.length) return;
    var next = list.slice(); var t = next[i]; next[i] = next[j]; next[j] = t;
    if (persist(next)) { renderAll(); var b = document.querySelector('tr[data-id="' + id + '"] [data-act="' + (dir < 0 ? 'up' : 'down') + '"]'); if (b && !b.disabled) b.focus(); }
  }

  /* ---------- drawer / form ---------- */
  function fillMotifs() { $('fMotif').innerHTML = S.MOTIFS.map(function (m) { return '<option value="' + m[0] + '">' + m[1] + '</option>'; }).join(''); }
  function setErr(name, text) { var f = document.querySelector('[data-f="' + name + '"]'); f.classList.toggle('err', !!text); f.querySelector('.msg').textContent = text || ''; }
  function updatePreview() { $('fPreview').innerHTML = P.svg($('fMotif').value, ''); }
  function openDrawer(id) {
    var p = id ? list.filter(function (x) { return x.id === id; })[0] : null;
    ui.editing = p ? p.id : null;
    $('drawerKicker').textContent = p ? 'Editing ' + S.pad(list.indexOf(p) + 1) : 'New entry';
    $('drawerTitle').textContent = p ? 'Edit project' : 'Add project';
    $('drawerSave').textContent = p ? 'Save changes' : 'Add project';
    $('fName').value = p ? p.name : ''; $('fUrl').value = p ? p.url : 'https://';
    $('fCat').value = p ? p.category : ''; $('fDesc').value = p ? p.description : '';
    $('fMotif').value = p ? p.previewType : 'generic'; $('fFeatured').checked = p ? p.featured : false;
    ['name', 'url', 'category', 'description'].forEach(function (n) { setErr(n, ''); });
    $('descCount').textContent = $('fDesc').value.length + ' / 240';
    updatePreview();
    $('drawer').showModal(); $('fName').focus();
  }
  function submitForm(e) {
    e.preventDefault();
    var name = $('fName').value.trim(), url = S.safeUrl($('fUrl').value), cat = $('fCat').value.trim(), desc = $('fDesc').value.trim(), bad = false;
    setErr('name', ''); setErr('url', ''); setErr('category', ''); setErr('description', '');
    if (!name) { setErr('name', 'Name is required.'); bad = true; }
    if (!url) { setErr('url', 'Enter a full URL starting with http:// or https://'); bad = true; }
    else if (list.some(function (p) { return p.url === url && p.id !== ui.editing; })) { setErr('url', 'Another project already uses this URL.'); bad = true; }
    if (!cat) { setErr('category', 'Pick or type a category.'); bad = true; }
    if (!desc) { setErr('description', 'Add a short description.'); bad = true; }
    if (bad) { var first = document.querySelector('#drawer .field.err input, #drawer .field.err textarea'); if (first) first.focus(); return; }

    var rec = { name: name, url: url, category: cat, description: desc, featured: $('fFeatured').checked, previewType: $('fMotif').value, updatedAt: Date.now() };
    var next;
    if (ui.editing) next = list.map(function (p) { return p.id === ui.editing ? Object.assign({}, p, rec) : p; });
    else { rec.id = 'p' + Date.now().toString(36); next = list.concat([rec]); }
    if (persist(next)) { $('drawer').close(); toast(ui.editing ? 'Saved “' + name + '”' : 'Added “' + name + '”'); renderAll(); }
  }

  /* ---------- android apps ---------- */
  function renderApps() {
    $('aEmpty').hidden = apps.length > 0;
    $('aBody').parentNode.parentNode.hidden = apps.length === 0;
    $('aBody').innerHTML = apps.map(function (a, i) {
      return '<tr data-id="' + esc(a.id) + '">' +
        '<td class="c-no"><span class="order"><span class="mv"><button type="button" data-act="up" aria-label="Move up"' + (i === 0 ? ' disabled' : '') + '>▲</button><button type="button" data-act="down" aria-label="Move down"' + (i === apps.length - 1 ? ' disabled' : '') + '>▼</button></span>' + S.pad(i + 1) + '</span></td>' +
        '<td class="c-pr"><span class="nm">' + esc(a.name) + '</span><a class="ur ulink" href="' + esc(a.url) + '" target="_blank" rel="noopener noreferrer">' + esc(S.host(a.url)) + ' ↗</a></td>' +
        '<td class="c-ed">' + esc(a.version || '—') + '</td>' +
        '<td class="c-ed">' + esc(a.size || '—') + '</td>' +
        '<td class="c-ed">' + fmtDate(a.updatedAt) + '</td>' +
        '<td class="c-ac"><button type="button" class="ibtn" data-act="edit">Edit</button><button type="button" class="ibtn del" data-act="del">Delete</button></td>' +
      '</tr>';
    }).join('');
  }
  function openAppDrawer(id) {
    var a = id ? apps.filter(function (x) { return x.id === id; })[0] : null;
    ui.editingApp = a ? a.id : null;
    $('appDrawerTitle').textContent = a ? 'Edit app' : 'Add app';
    $('appDrawerSave').textContent = a ? 'Save changes' : 'Add app';
    $('aName').value = a ? a.name : ''; $('aUrl').value = a ? a.url : 'https://';
    $('aVer').value = a ? a.version : ''; $('aSize').value = a ? a.size : ''; $('aDesc').value = a ? a.description : '';
    ['aname', 'aurl', 'adesc'].forEach(function (n) { setErr(n, ''); });
    $('appDrawer').showModal(); $('aName').focus();
  }
  function submitApp(e) {
    e.preventDefault();
    var name = $('aName').value.trim(), url = S.safeUrl($('aUrl').value), bad = false;
    setErr('aname', ''); setErr('aurl', ''); setErr('adesc', '');
    if (!name) { setErr('aname', 'Name is required.'); bad = true; }
    if (!url) { setErr('aurl', 'Enter a full link starting with http:// or https://'); bad = true; }
    if (bad) return;
    var rec = { name: name, url: url, version: $('aVer').value.trim(), size: $('aSize').value.trim(), description: $('aDesc').value.trim(), updatedAt: Date.now() };
    var next;
    if (ui.editingApp) next = apps.map(function (a) { return a.id === ui.editingApp ? Object.assign({}, a, rec) : a; });
    else { rec.id = 'a' + Date.now().toString(36); next = apps.concat([rec]); }
    if (persistApps(next)) { $('appDrawer').close(); toast((ui.editingApp ? 'Saved “' : 'Added “') + name + '”'); renderAll(); }
  }
  function moveApp(id, dir) {
    var i = apps.findIndex(function (a) { return a.id === id; }), j = i + dir;
    if (i < 0 || j < 0 || j >= apps.length) return;
    var next = apps.slice(), t = next[i]; next[i] = next[j]; next[j] = t;
    if (persistApps(next)) renderAll();
  }

  /* ---------- render all ---------- */
  function renderAll() { renderCatSelect(); renderOverview(); renderProjects(); renderApps(); }

  /* ---------- init ---------- */
  fillMotifs();
  initGate();

  $('newProject').addEventListener('click', function () { openDrawer(null); });
  $('drawerClose').addEventListener('click', function () { $('drawer').close(); });
  $('drawerCancel').addEventListener('click', function () { $('drawer').close(); });
  $('drawer').addEventListener('click', function (e) { if (e.target === $('drawer')) $('drawer').close(); });
  $('projectForm').addEventListener('submit', submitForm);
  $('fMotif').addEventListener('change', updatePreview);
  $('fDesc').addEventListener('input', function () { $('descCount').textContent = this.value.length + ' / 240'; setErr('description', ''); });
  ['fName', 'fUrl', 'fCat'].forEach(function (id) { $(id).addEventListener('input', function () { setErr({ fName: 'name', fUrl: 'url', fCat: 'category' }[id], ''); }); });

  $('signOut').addEventListener('click', function () { try { sessionStorage.removeItem(SESSION_KEY); } catch (e) { /* ignore */ } location.hash = ''; location.reload(); });

  $('pSearch').addEventListener('input', function () { ui.q = this.value; renderProjects(); });
  $('pCat').addEventListener('change', function () { ui.cat = this.value; renderProjects(); });
  $('pBody').addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var tr = b.closest('tr'), id = tr.getAttribute('data-id'), act = b.getAttribute('data-act');
    var p = list.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    if (act === 'edit') openDrawer(id);
    else if (act === 'up') move(id, -1);
    else if (act === 'down') move(id, 1);
    else if (act === 'del') {
      confirmDlg('Delete “' + p.name + '”?', 'It will be removed from the public directory in this browser. You can restore the originals from Data → Reset.', 'Delete project', true).then(function (ok) {
        if (!ok) return;
        var next = list.filter(function (x) { return x.id !== id; });
        if (!next.length) { toast('Keep at least one project.', true); return; }
        if (persist(next)) { toast('Deleted “' + p.name + '”'); renderAll(); }
      });
    }
  });
  $('pBody').addEventListener('change', function (e) {
    var cb = e.target.closest('[data-act="feat"]'); if (!cb) return;
    var id = cb.closest('tr').getAttribute('data-id');
    var next = list.map(function (p) { return p.id === id ? Object.assign({}, p, { featured: cb.checked, updatedAt: Date.now() }) : p; });
    if (persist(next)) { toast(cb.checked ? 'Featured on homepage' : 'Removed from featured'); renderOverview(); renderProjects(); }
    else cb.checked = !cb.checked;
  });

  $('newApp').addEventListener('click', function () { openAppDrawer(null); });
  $('appDrawerClose').addEventListener('click', function () { $('appDrawer').close(); });
  $('appDrawerCancel').addEventListener('click', function () { $('appDrawer').close(); });
  $('appDrawer').addEventListener('click', function (e) { if (e.target === $('appDrawer')) $('appDrawer').close(); });
  $('appForm').addEventListener('submit', submitApp);
  $('aBody').addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var id = b.closest('tr').getAttribute('data-id'), act = b.getAttribute('data-act');
    var a = apps.filter(function (x) { return x.id === id; })[0]; if (!a) return;
    if (act === 'edit') openAppDrawer(id);
    else if (act === 'up') moveApp(id, -1);
    else if (act === 'down') moveApp(id, 1);
    else if (act === 'del') {
      confirmDlg('Delete “' + a.name + '”?', 'The download disappears from the public site.', 'Delete app', true).then(function (ok) {
        if (ok && persistApps(apps.filter(function (x) { return x.id !== id; }))) { toast('Deleted “' + a.name + '”'); renderAll(); }
      });
    }
  });

  /* data tools */
  $('exportJson').addEventListener('click', function () { download('hubsmart-backup.json', JSON.stringify({ projects: exportable(), apps: apps }, null, 2)); toast('Downloaded hubsmart-backup.json'); });
  $('copyCode').addEventListener('click', function () {
    var code = 'var APP_DEFAULTS = ' + JSON.stringify(apps, null, 2) + ';\n\nvar DEFAULTS = ' + JSON.stringify(exportable(), null, 2) + ';';
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(code).then(function () { toast('Copied — paste over the PASTE AREA in store.js'); }, function () { toast('Copy blocked by browser', true); });
    else { var ta = document.createElement('textarea'); ta.value = code; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast('Copied — paste over the PASTE AREA in store.js'); } catch (e) { toast('Copy blocked by browser', true); } ta.remove(); }
  });
  $('importLbl').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('importFile').click(); } });
  $('importFile').addEventListener('change', function () {
    var f = this.files[0], input = this; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      var parsed = null, parsedApps = null;
      try {
        var j = JSON.parse(r.result);
        if (j && !Array.isArray(j)) { parsedApps = S.normalizeApps(j.apps); j = j.projects; }
        parsed = S.normalize(j);
      } catch (e) { /* invalid */ }
      if (!parsed) { toast('That file has no valid projects.', true); input.value = ''; return; }
      confirmDlg('Replace with ' + parsed.length + ' imported projects?', 'This overwrites your current list of ' + list.length + ' projects in this browser.', 'Replace list', true).then(function (ok) {
        if (ok && persist(parsed)) { if (parsedApps) persistApps(parsedApps); toast('Imported ' + parsed.length + ' projects'); renderAll(); }
        input.value = '';
      });
    };
    r.readAsText(f);
  });
  $('resetAll').addEventListener('click', function () {
    confirmDlg('Reset to defaults?', 'All local additions, edits and ordering will be discarded and the original ten projects restored.', 'Reset everything', true).then(function (ok) {
      if (ok) { list = S.reset(); apps = S.loadApps(); toast('Restored default projects'); renderAll(); }
    });
  });
})();
