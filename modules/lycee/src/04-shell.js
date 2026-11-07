/* ===== Cap Lycée — application shell: router, header, modals, toasts, tools drawer, onboarding ===== */
(function (root) {
  'use strict';
  var L = root.LYCEE, U = L.U, S = L.store, h = U.h, ui = L.ui;
  var routes = [], current = { path: '', params: {}, query: {} };

  /* ---------- toasts & modals ---------- */
  ui.toast = function (msg, ms) {
    var zone = document.getElementById('toasts'); if (!zone) return;
    var t = h('div', { class: 'toast', role: 'status' }, msg); zone.appendChild(t); while (zone.children.length > 3) zone.removeChild(zone.firstChild);
    setTimeout(function () { t.remove(); }, ms || 3200);
  };
  ui.modal = function (o) {
    var prev = document.activeElement;
    var ov = h('div', { class: 'overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': o.title || 'Fenêtre' });
    function close() { ov.remove(); document.removeEventListener('keydown', onKey); if (prev && prev.focus) try { prev.focus(); } catch (e) { /* ignore */ } if (o.onClose) o.onClose(); }
    function onKey(e) { if (e.key === 'Escape' && !o.persistent) close(); }
    var acts = (o.actions || [{ label: 'Fermer' }]).map(function (a) {
      return h('button', { type: 'button', class: 'btn ' + (a.cls || 'secondary'), onclick: function () { var r = a.onClick ? a.onClick(close) : undefined; if (r !== false) close(); } }, a.label);
    });
    var box = h('div', { class: 'modal' + (o.wide ? ' wide' : '') }, o.title ? h('h2', null, o.title) : null, o.body, h('div', { class: 'row', style: { marginTop: '1rem', justifyContent: 'flex-end' } }, acts));
    ov.appendChild(box);
    ov.addEventListener('mousedown', function (e) { if (e.target === ov && !o.persistent) close(); });
    document.addEventListener('keydown', onKey); document.body.appendChild(ov);
    var f = box.querySelector('input,select,textarea,button'); if (f) f.focus();
    return { close: close, el: box };
  };
  ui.confirm = function (msg, yes, title) {
    ui.modal({ title: title || 'Confirmer', body: h('p', null, msg), actions: [{ label: 'Annuler' }, { label: 'Confirmer', cls: 'danger', onClick: function () { yes(); } }] });
  };
  ui.field = function (label, input) { return h('label', { class: 'field' }, label, input); };
  ui.tabs = function (items, active, onSel, color) {
    return h('div', { class: 'tabs', role: 'tablist', style: color ? { '--sc': color } : null }, items.map(function (it) {
      return h('button', { type: 'button', role: 'tab', 'aria-selected': it.id === active ? 'true' : 'false', onclick: function () { onSel(it.id); } }, it.label);
    }));
  };
  ui.ring = function (pct, color, label) {
    return h('div', { class: 'ring', style: { '--p': pct, '--sc': color || 'var(--c-ok)' }, role: 'img', 'aria-label': (label || 'Maîtrise') + ' ' + pct + ' %' }, h('b', null, pct + '%'));
  };
  ui.bar = function (pct, color, big) { return h('div', { class: 'bar' + (big ? ' big' : ''), style: { '--sc': color || 'var(--c-ok)' }, role: 'progressbar', 'aria-valuenow': pct, 'aria-valuemin': 0, 'aria-valuemax': 100 }, h('i', { style: { width: U.clamp(pct, 0, 100) + '%' } })); };
  ui.speakBtn = function (text) {
    return h('button', { type: 'button', class: 'btn ghost sm no-print', 'aria-label': 'Lire à voix haute', onclick: function () { if (!L.speak(text, 0.95)) ui.toast('Lecture vocale indisponible sur cet appareil.'); } }, '🔊 Écouter');
  };
  ui.link = function (href, text, cls) { return h('a', { href: href, class: cls || null }, text); };
  ui.ext = function (href, text, cls) { return h('a', { href: href, class: cls || null, target: '_blank', rel: 'noopener noreferrer' }, text, h('span', { class: 'sr-only' }, ' (nouvel onglet)')); };

  /* ---------- router ---------- */
  L.route = function (pattern, fn) {
    var keys = [], re = new RegExp('^' + pattern.replace(/:([a-z]+)/g, function (_, k) { keys.push(k); return '([^/]+)'; }) + '/?$');
    routes.push({ re: re, keys: keys, fn: fn });
  };
  L.go = function (path) { if (location.hash === '#' + path) L.render(); else location.hash = path; };
  L.url = function () { return current; };
  function parseHash() {
    var raw = location.hash.replace(/^#/, '') || '/', q = {}, i = raw.indexOf('?');
    if (i !== -1) { raw.slice(i + 1).split('&').forEach(function (p) { var kv = p.split('='); if (kv[0]) q[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || '').replace(/\+/g, ' ')); }); raw = raw.slice(0, i); }
    return { path: raw, query: q };
  }
  L.render = function () {
    var p = parseHash(), main = document.getElementById('app'), match = null;
    for (var i = 0; i < routes.length && !match; i++) { var m = routes[i].re.exec(p.path); if (m) { var params = {}; routes[i].keys.forEach(function (k, j) { params[k] = decodeURIComponent(m[j + 1]); }); match = { r: routes[i], params: params }; } }
    current = { path: p.path, params: match ? match.params : {}, query: p.query };
    U.clear(main); L.stopSpeak();
    if (!match) { main.appendChild(h('div', { class: 'card center' }, h('h2', null, 'Page introuvable'), h('p', null, ui.link('#/', 'Retour à l’accueil')))); }
    else { try { match.r.fn(main, current.params, current.query); } catch (e) { console.error(e); main.appendChild(h('div', { class: 'callout bad' }, 'Une erreur est survenue : ' + e.message)); } }
    ui.renderHeader(); main.focus({ preventScroll: true });
    if (!current.query.keep) root.scrollTo(0, 0);
  };

  /* ---------- header ---------- */
  function navItems() {
    var role = S.state.profile.role;
    if (role === 'teacher') return [['#/classe', 'Ma classe'], ['#/matieres', 'Programme'], ['#/recherche', 'Recherche'], ['#/carnet', 'Carnet'], ['#/reperes', 'Repères']];
    if (role === 'parent') return [['#/parent', 'Suivi de mon enfant'], ['#/matieres', 'Programme'], ['#/reperes', 'Repères']];
    return [['#/', 'Accueil'], ['#/matieres', 'Matières'], ['#/reviser', 'Réviser'], ['#/recherche', 'Recherche'], ['#/carnet', 'Carnet'], ['#/progres', 'Progrès'], ['#/reperes', 'Repères']];
  }
  ui.renderHeader = function () {
    var hd = document.getElementById('appHeader'); U.clear(hd);
    var cur = '#' + (current.path || '/');
    var items = navItems();
    var best = null; items.forEach(function (it) { var p = it[0].slice(1); if (p === '/' ? current.path === '/' : current.path.indexOf(p) === 0) best = it[0]; });
    if (!best && (current.path.indexOf('/cours') === 0 || current.path.indexOf('/matiere') === 0)) best = '#/matieres';
    var due = S.state.profile.role === 'student' ? S.dueKeys().length : 0;
    var st = L.cloud.status, label = { off: 'Hors ligne (local)', connecting: 'Connexion…', signedout: 'Non connecté', syncing: 'Synchronisation…', synced: 'Synchronisé', error: 'Erreur de synchro' }[st] || '';
    var chipCls = st === 'synced' ? 'chip ok' : st === 'error' ? 'chip bad' : 'chip';
    hd.appendChild(h('div', { class: 'inner' },
      h('a', { class: 'brand', href: '#/', 'aria-label': 'Cap Lycée, accueil' }, h('div', { class: 'logo', 'aria-hidden': 'true' }, '🎓'), h('div', null, h('b', null, 'Cap Lycée'), h('span', null, 'Seconde · Première · Terminale'))),
      h('nav', { class: 'nav', 'aria-label': 'Navigation principale' }, items.map(function (it) {
        return h('a', { href: it[0], 'aria-current': it[0] === best ? 'page' : null }, it[1], it[0] === '#/reviser' && due ? h('span', { class: 'chip', style: { marginLeft: '.35rem', background: 'var(--c-accent)', color: '#1e1b4b' } }, String(due)) : null);
      })),
      h('div', { class: 'hdr-right' },
        h('a', { class: chipCls, href: '#/compte', title: L.cloud.statusMsg || label, style: { textDecoration: 'none' } }, (st === 'synced' ? '☁️ ' : st === 'off' ? '💾 ' : '☁️ ') + label),
        h('button', { type: 'button', class: 'btn sm secondary', style: { color: '#fff', borderColor: 'rgba(255,255,255,.5)' }, onclick: ui.prefsModal, 'aria-label': 'Réglages de confort' }, '⚙️'),
        h('a', { class: 'btn sm warn', href: '#/compte' }, '👤 ' + (S.state.profile.name || 'Mon compte')))));
  };

  /* ---------- preferences ---------- */
  ui.prefsModal = function () {
    var p = S.state.prefs;
    function sel(opts, val, key) {
      return h('select', { class: 'input', onchange: function (e) { p[key] = e.target.value; S.applyPrefs(); S.save(); ui.renderHeader(); } }, opts.map(function (o) { return h('option', { value: o[0], selected: o[0] === val }, o[1]); }));
    }
    function chk(label, key) { return h('label', { class: 'row', style: { margin: '.4rem 0' } }, h('input', { type: 'checkbox', checked: !!p[key], onchange: function (e) { p[key] = e.target.checked; S.applyPrefs(); S.save(); } }), label); }
    ui.modal({
      title: 'Réglages de confort', body: h('div', null,
        ui.field('Taille du texte', sel([['normal', 'Normale'], ['large', 'Grande'], ['xlarge', 'Très grande']], p.size, 'size')),
        ui.field('Thème', sel([['auto', 'Automatique (appareil)'], ['light', 'Clair'], ['dark', 'Sombre']], p.theme, 'theme')),
        chk('Police adaptée à la dyslexie', 'dys'), chk('Contraste renforcé', 'contrast'), chk('Mode calme (sans animations)', 'calm'),
        h('p', { class: 'muted small' }, 'Ces réglages sont enregistrés avec votre profil.'))
    });
  };

  /* ---------- onboarding ---------- */
  ui.onboarding = function () {
    var st = S.state, role = 'student';
    var name = h('input', { type: 'text', placeholder: 'Prénom', 'aria-label': 'Prénom', value: st.profile.name });
    var lvl = h('select', { class: 'input', 'aria-label': 'Niveau' }, L.LEVELS.map(function (l) { return h('option', { value: l.id, selected: l.id === st.profile.level }, l.name + ' (' + l.grade + ')'); }));
    var roleBox = h('div', { class: 'seg', role: 'group', 'aria-label': 'Profil' });
    var lvlField = ui.field('Classe', lvl);
    function drawRoles() {
      U.clear(roleBox);
      [['student', '🎒 Élève'], ['teacher', '👩‍🏫 Enseignant'], ['parent', '👪 Parent']].forEach(function (r) { roleBox.appendChild(h('button', { type: 'button', 'aria-pressed': role === r[0] ? 'true' : 'false', onclick: function () { role = r[0]; drawRoles(); lvlField.classList.toggle('hidden', role !== 'student'); } }, r[1])); });
    }
    drawRoles();
    ui.modal({
      title: 'Bienvenue sur Cap Lycée', persistent: true,
      body: h('div', null, h('p', null, 'Comprendre le programme, mener ses recherches et réviser, de la Seconde à la Terminale. Vos données restent sur cet appareil ; connectez un compte pour les retrouver partout.'),
        h('div', { style: { margin: '.8rem 0' } }, roleBox), ui.field('Prénom', name), lvlField),
      actions: [{ label: 'Commencer', cls: 'ok', onClick: function () {
        st.profile.name = name.value.trim() || (role === 'student' ? 'Élève' : role === 'teacher' ? 'Enseignant' : 'Parent'); st.profile.role = role; st.profile.level = lvl.value; st.onboarded = true; S.save();
        L.go(role === 'teacher' ? '/classe' : role === 'parent' ? '/parent' : '/'); }
      }]
    });
  };

  /* ---------- tools drawer: calculator, timer, quick note ---------- */
  function calcEval(src) {
    // Recursive-descent parser: no eval(). Supports + - * / ^ % ( ) sqrt sin cos tan ln log exp abs pi e, degrees toggle outside.
    var s = src.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/,/g, '.').replace(/π/g, 'pi').replace(/√/g, 'sqrt'), i = 0;
    function ws() { while (s[i] === ' ') i++; }
    function num() {
      ws(); var m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(s.slice(i)); if (!m) return null; i += m[0].length; return parseFloat(m[0]);
    }
    function ident() { ws(); var m = /^[a-z]+/i.exec(s.slice(i)); if (!m) return null; i += m[0].length; return m[0].toLowerCase(); }
    function prim() {
      ws(); var c = s[i];
      if (c === '(') { i++; var v = expr(); ws(); if (s[i] !== ')') throw new Error('Parenthèse manquante'); i++; return v; }
      if (c === '-') { i++; return -pow(); }
      if (c === '+') { i++; return pow(); }
      var n = num(); if (n !== null) return n;
      var id = ident(); if (!id) throw new Error('Expression invalide');
      if (id === 'pi') return Math.PI; if (id === 'e') return Math.E;
      var fn = { sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, log: Math.log10, exp: Math.exp, abs: Math.abs }[id];
      if (!fn) throw new Error('Fonction inconnue : ' + id);
      ws(); if (s[i] !== '(') throw new Error('Parenthèse attendue'); return fn(prim());
    }
    function pow() { var b = prim(); ws(); if (s[i] === '^') { i++; return Math.pow(b, pow()); } if (s[i] === '%') { i++; return b / 100; } return b; }
    function term() { var v = pow(); for (;;) { ws(); if (s[i] === '*') { i++; v *= pow(); } else if (s[i] === '/') { i++; v /= pow(); } else return v; } }
    function expr() { var v = term(); for (;;) { ws(); if (s[i] === '+') { i++; v += term(); } else if (s[i] === '-') { i++; v -= term(); } else return v; } }
    var r = expr(); ws(); if (i < s.length) throw new Error('Expression invalide'); return r;
  }
  L.calcEval = calcEval;

  function buildDrawer() {
    var dr = document.getElementById('drawer'); U.clear(dr);
    var disp = h('input', { type: 'text', class: 'input', 'aria-label': 'Calcul', placeholder: 'ex : 2*(3+4)^2', style: { fontFamily: 'var(--font-mono)', fontSize: '1.2rem' } });
    var out = h('div', { class: 'bold', style: { fontSize: '1.3rem', minHeight: '1.8rem', margin: '.3rem 0' }, 'aria-live': 'polite' });
    var deg = false;
    function run() {
      try { var src = disp.value; if (deg) src = src.replace(/(sin|cos|tan)\(([^()]*)\)/g, function (_, f, a) { return f + '((' + a + ')*pi/180)'; }); var r = calcEval(src); out.textContent = '= ' + (Math.abs(r) < 1e-12 ? 0 : +r.toPrecision(12)).toString().replace('.', ','); }
      catch (e) { out.textContent = '⚠ ' + e.message; }
    }
    disp.addEventListener('keydown', function (e) { if (e.key === 'Enter') run(); });
    var keys = ['7', '8', '9', '÷', '(', '4', '5', '6', '×', ')', '1', '2', '3', '−', '^', '0', '.', 'π', '+', '√(', 'sin(', 'cos(', 'tan(', 'ln(', 'log('];
    var grid = h('div', { class: 'calc-grid' }, keys.map(function (k) { return h('button', { type: 'button', onclick: function () { disp.value += k; disp.focus(); } }, k); }));
    var tmDisp = h('div', { class: 'timer', 'aria-live': 'off' }, '25:00'), tm = null, left = 1500, mode = 'travail';
    function drawT() { tmDisp.textContent = U.pad(Math.floor(left / 60)) + ':' + U.pad(left % 60); }
    function tick() { left--; if (left <= 0) { clearInterval(tm); tm = null; ui.toast(mode === 'travail' ? '⏰ Pause de 5 minutes !' : '⏰ On reprend !', 5000); mode = mode === 'travail' ? 'pause' : 'travail'; left = mode === 'travail' ? 1500 : 300; try { new (root.AudioContext || root.webkitAudioContext)().resume(); } catch (e) { /* ignore */ } } drawT(); }
    var quick = h('textarea', { placeholder: 'Idée, question, définition à retenir…', 'aria-label': 'Note rapide' });
    dr.appendChild(h('div', { class: 'row between' }, h('h2', { style: { margin: 0 } }, '🧰 Outils'), h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { dr.classList.remove('open'); dr.setAttribute('aria-hidden', 'true'); } }, 'Fermer')));
    dr.appendChild(h('div', { class: 'card flat', style: { marginTop: '1rem' } }, h('h3', null, 'Calculatrice'), disp, out,
      h('div', { class: 'row', style: { margin: '.4rem 0' } }, h('button', { type: 'button', class: 'btn sm', onclick: run }, 'Calculer'), h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { disp.value = ''; out.textContent = ''; } }, 'Effacer'),
        h('label', { class: 'row small' }, h('input', { type: 'checkbox', onchange: function (e) { deg = e.target.checked; } }), 'degrés')), grid));
    dr.appendChild(h('div', { class: 'card flat', style: { marginTop: '1rem' } }, h('h3', null, 'Minuteur 25 / 5'), tmDisp,
      h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn sm ok', onclick: function () { if (!tm) tm = setInterval(tick, 1000); } }, '▶ Démarrer'),
        h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { clearInterval(tm); tm = null; } }, '⏸ Pause'),
        h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { clearInterval(tm); tm = null; mode = 'travail'; left = 1500; drawT(); } }, '↺'))));
    dr.appendChild(h('div', { class: 'card flat', style: { marginTop: '1rem' } }, h('h3', null, 'Note rapide'), quick,
      h('button', { type: 'button', class: 'btn sm', style: { marginTop: '.4rem' }, onclick: function () {
        if (!quick.value.trim()) return;
        S.state.notes.unshift({ id: U.uid('n'), title: 'Note rapide du ' + U.fmtDate(U.today()), body: quick.value.trim(), tags: ['rapide'], sources: [], bid: null, created: Date.now(), updated: Date.now() }); S.save(); quick.value = ''; ui.toast('Note ajoutée au carnet'); } }, 'Ajouter au carnet')));
  }
  ui.toggleDrawer = function () {
    var dr = document.getElementById('drawer'); if (!dr.firstChild) buildDrawer();
    var open = dr.classList.toggle('open'); dr.setAttribute('aria-hidden', open ? 'false' : 'true');
  };

  /* ---------- boot ---------- */
  L.boot = function () {
    S.load(); S.applyPrefs();
    root.matchMedia && root.matchMedia('(prefers-color-scheme: dark)').addEventListener && root.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { S.applyPrefs(); });
    document.getElementById('toolsFab').addEventListener('click', ui.toggleDrawer);
    root.addEventListener('hashchange', L.render);
    L.cloud.onStatus(function () { ui.renderHeader(); var el = document.getElementById('syncNote'); if (el) el.textContent = L.cloud.statusMsg; });
    L.cloud.onAuth(function () { if (!S.state.onboarded && L.cloud.user) { S.state.onboarded = true; if (L.cloud.profile) { S.state.profile.role = L.cloud.profile.role || S.state.profile.role; S.state.profile.name = S.state.profile.name || L.cloud.profile.name; } S.save({ noCloud: true }); } L.render(); });
    S.onChange(function () { /* views re-render themselves when needed */ });
    root.addEventListener('beforeunload', function () { if (L.cloud.dirty) L.cloud.flush(); });
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && L.cloud.dirty) L.cloud.flush(); });
    if (!location.hash) location.hash = '/';
    L.render();
    if (!S.state.onboarded) ui.onboarding();
    L.cloud.init();
  };
})(window);
