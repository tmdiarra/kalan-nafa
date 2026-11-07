/* Course aux nombres — one page for every level (dist/can/#cm2, #5e, #2nde…).
   Tabs: Entraînement (30 original questions in 10 minutes, auto-corrected), Sujets officiels (the competition papers of the
   « course aux nombres » folder for this level, opened with a 10-minute clock), Fiche papier (a printable sheet in the
   competition layout, with its answer key) and Mes résultats (history kept on this device). */
(function () {
  'use strict';
  var CAN = window.CAN, SUJETS = window.CAN_SUJETS || [], LV = CAN.levels, KEYS = Object.keys(LV);
  var app = document.getElementById('app'), pr = document.getElementById('can-print');
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var LS = 'kn:can:v1';
  function load() { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(LS, JSON.stringify(d)); } catch (e) {} }
  /* app ids (hub, level pages) → CAN level */
  var FROM_APP = { lycee: '2nde', seconde: '2nde', premiere: '1ere', terminale: 'tle' };
  function levelFromHash() {
    var h = (location.hash || '').replace('#', '').split('/')[0].toLowerCase();
    if (LV[h]) return h; if (FROM_APP[h]) return FROM_APP[h];
    try { var last = JSON.parse(localStorage.getItem('kn:last')); if (last && (LV[last.id] || FROM_APP[last.id])) return LV[last.id] ? last.id : FROM_APP[last.id]; } catch (e) {}
    return 'cm2';
  }
  var st = { level: levelFromHash(), tab: 'entrainement', run: null, mins: 10, timer: null };

  function fmtTime(s) { s = Math.max(0, s); return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60); }
  function newSeed() { return Math.floor(Math.random() * 1e9); }

  function render() {
    var lv = st.level, h = '';
    h += '<div class="card"><div class="row between"><div><b>Niveau</b> <span class="muted small">· 30 questions en 10 minutes, sans calculatrice ni calcul posé</span></div></div><div class="chips" role="group" aria-label="Choisir le niveau" style="margin-top:8px">';
    KEYS.forEach(function (k) { h += '<button class="chip' + (k === lv ? ' on' : '') + '" data-lv="' + k + '" aria-pressed="' + (k === lv) + '">' + esc(LV[k]) + '</button>'; });
    h += '</div><div class="tabs" role="tablist">';
    [['entrainement', '🏃 Entraînement'], ['sujets', '📄 Sujets officiels (' + SUJETS.filter(function (s) { return s.level === lv; }).length + ')'], ['fiche', '🖨️ Fiche papier'], ['resultats', '📈 Mes résultats']].forEach(function (t) { h += '<button class="tab' + (st.tab === t[0] ? ' on' : '') + '" role="tab" aria-selected="' + (st.tab === t[0]) + '" data-tab="' + t[0] + '">' + t[1] + '</button>'; });
    h += '</div></div>';
    if (st.tab === 'entrainement') h += st.run ? runView() : startView();
    if (st.tab === 'sujets') h += sujetsView();
    if (st.tab === 'fiche') h += ficheView();
    if (st.tab === 'resultats') h += resultsView();
    app.innerHTML = h;
    if (st.run && !st.run.done) { var first = app.querySelector('.q input'); if (first && !st.run.focused) { first.focus(); st.run.focused = true; } }
  }

  function startView() {
    var d = load()[st.level] || [], best = d.reduce(function (m, r) { return Math.max(m, r.score); }, 0);
    return '<div class="card"><h2 style="margin-top:0">Entraînement · ' + esc(LV[st.level]) + '</h2>' +
      '<p>Une épreuve de <b>30 questions</b> de calcul mental, comme le jour de la course : on écrit seulement le résultat. Les questions sont nouvelles à chaque essai.</p>' +
      '<div class="row"><span class="muted small">Durée :</span>' + [[10, '10 min'], [15, '15 min'], [0, 'Sans chrono']].map(function (m) { return '<button class="chip' + (st.mins === m[0] ? ' on' : '') + '" data-mins="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div>' +
      '<div class="row" style="margin-top:12px"><button class="btn" data-act="start">▶ Commencer</button>' + (d.length ? '<span class="muted small">Meilleur score : <b>' + best + ' / 30</b> · ' + d.length + ' essai' + (d.length > 1 ? 's' : '') + '</span>' : '') + '</div>' +
      '<p class="muted small" style="margin-bottom:0">Pour répondre : un nombre (virgule acceptée, par exemple 2,5), une fraction (3/4), ou une durée (2h15). Entrée passe à la question suivante.</p></div>';
  }
  function qHtml(q, i, done, ans) {
    var cls = done ? (CAN.check(q, ans) ? ' ok' : ' bad') : '', inp;
    if (q.kind === 'qcm') inp = '<div class="opts" role="radiogroup" aria-label="Question ' + (i + 1) + '">' + q.opts.map(function (o) { return '<label><input type="radio" name="q' + i + '" value="' + esc(o) + '"' + (ans === o ? ' checked' : '') + (done ? ' disabled' : '') + ' data-qi="' + i + '"> ' + esc(o) + '</label>'; }).join('') + '</div>';
    else inp = '<input type="text" inputmode="' + (q.kind === 'num' ? 'decimal' : 'text') + '" autocomplete="off" aria-label="Réponse à la question ' + (i + 1) + '" data-qi="' + i + '" value="' + esc(ans || '') + '"' + (done ? ' disabled' : '') + '>';
    return '<div class="q' + cls + '"><div class="n">' + (i + 1) + '</div><div><div class="t">' + esc(q.q) + '</div>' + inp + (done ? '<div class="sol">' + (CAN.check(q, ans) ? '✅ Juste' : '❌ Réponse : <b>' + esc(q.sol) + '</b>') + '</div>' : '') + '</div></div>';
  }
  function runView() {
    var r = st.run, h = '';
    if (!r.done) {
      var left = r.mins ? r.mins * 60 - Math.floor((Date.now() - r.start) / 1000) : null;
      h += '<div class="timer' + (left != null && left <= 60 ? ' low' : '') + '"><span id="clock">' + (left != null ? '⏱ ' + fmtTime(left) : '⏱ sans chrono') + '</span><span class="small muted">' + r.answers.filter(function (a) { return a; }).length + ' / 30 répondues</span><button class="btn sm" data-act="finish">Rendre ma copie</button></div>';
    } else {
      var sc = r.qs.filter(function (q, i) { return CAN.check(q, r.answers[i]); }).length;
      h += '<div class="card row between"><div><div class="score">' + sc + ' / 30</div><div class="muted small">' + esc(LV[r.level]) + ' · ' + (r.secs != null ? 'en ' + fmtTime(r.secs) : '') + '</div></div><div class="row"><button class="btn" data-act="start">Nouvelle épreuve</button><button class="btn ghost" data-act="print-run">🖨️ Imprimer cette épreuve</button><button class="btn ghost" data-act="close-run">Terminer</button></div></div>';
    }
    h += '<div class="qs">' + r.qs.map(function (q, i) { return qHtml(q, i, r.done, r.answers[i]); }).join('') + '</div>';
    if (!r.done) h += '<div class="row" style="margin:14px 0"><button class="btn" data-act="finish">Rendre ma copie</button></div>';
    return h;
  }
  function start() {
    clearInterval(st.timer);
    st.run = { level: st.level, seed: newSeed(), mins: st.mins, start: Date.now(), answers: [], done: false };
    st.run.qs = CAN.make(st.level, st.run.seed);
    st.timer = setInterval(tick, 1000); render();
  }
  function tick() {
    var r = st.run; if (!r || r.done) { clearInterval(st.timer); return; }
    var el = document.getElementById('clock'); if (!r.mins) return;
    var left = r.mins * 60 - Math.floor((Date.now() - r.start) / 1000);
    if (el) { el.textContent = '⏱ ' + fmtTime(left); el.parentNode.classList.toggle('low', left <= 60); }
    if (left <= 0) finish();
  }
  function finish() {
    var r = st.run; if (!r || r.done) return;
    collect(); r.done = true; r.secs = Math.floor((Date.now() - r.start) / 1000); clearInterval(st.timer);
    var sc = r.qs.filter(function (q, i) { return CAN.check(q, r.answers[i]); }).length, d = load();
    (d[r.level] = d[r.level] || []).push({ date: new Date().toISOString().slice(0, 10), score: sc, secs: r.secs, mins: r.mins, seed: r.seed });
    d[r.level] = d[r.level].slice(-50); save(d);
    try { if (window.KN && KN.record) { var rec = KN.record.create({ level: r.level, nick: 'Élève' }); rec.init && rec.init(); rec.attempt(r.level + '.ma.calcul-mental', sc / 30); } } catch (e) {}
    render(); window.scrollTo(0, 0);
  }
  function collect() {
    var r = st.run; if (!r) return;
    [].forEach.call(app.querySelectorAll('[data-qi]'), function (el) { var i = +el.dataset.qi; if (el.type === 'radio') { if (el.checked) r.answers[i] = el.value; } else r.answers[i] = el.value; });
  }

  function sujetsView() {
    var list = SUJETS.filter(function (s) { return s.level === st.level; }).sort(function (a, b) { return b.year - a.year || a.order - b.order; });
    var h = '<div class="card"><h2 style="margin-top:0">Sujets officiels · ' + esc(LV[st.level]) + '</h2>';
    if (!list.length) return h + '<p>Aucun sujet officiel pour ce niveau dans le dossier « course aux nombres ». Utilisez l’entraînement : les questions sont générées pour ce niveau.</p></div>';
    h += '<p class="muted small">Sujets des éditions précédentes. « Épreuve » ouvre le sujet avec un compte à rebours de 10 minutes : imprimez-le ou faites-le à l’écran sur une feuille, puis corrigez en classe.</p><ul class="list">';
    list.forEach(function (s) { h += '<li><span><b>' + esc(s.title) + '</b> ' + (s.lang === 'en' ? '<span class="badge">English</span>' : '') + '</span><span class="row"><button class="btn sm" data-act="exam" data-file="' + esc(s.file) + '" data-title="' + esc(s.title) + '">⏱ Épreuve 10 min</button><a class="btn sm ghost" href="sujets/' + esc(s.file) + '" target="_blank" rel="noopener">Ouvrir / imprimer</a></span></li>'; });
    return h + '</ul></div>';
  }
  function openExam(file, title) {
    var v = document.createElement('div'); v.className = 'viewer'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-label', title);
    v.innerHTML = '<div class="bar"><b>' + esc(title) + '</b><span class="clock" id="vclock">10:00</span><span class="row"><button class="btn sm" id="vgo">▶ Départ</button><a class="btn sm ghost" style="color:#fff;border-color:#fff" href="sujets/' + esc(file) + '" target="_blank" rel="noopener">Ouvrir à part</a><button class="btn sm ghost" style="color:#fff;border-color:#fff" id="vclose">✕ Fermer</button></span></div><iframe src="sujets/' + esc(file) + '" title="' + esc(title) + '"></iframe>';
    document.body.appendChild(v);
    var t = null, end = 0, clock = v.querySelector('#vclock');
    v.querySelector('#vgo').onclick = function () { if (t) return; end = Date.now() + 600000; this.textContent = 'En cours…'; t = setInterval(function () { var left = Math.round((end - Date.now()) / 1000); clock.textContent = fmtTime(left); clock.classList.toggle('low', left <= 60); if (left <= 0) { clearInterval(t); clock.textContent = 'Stylos levés !'; } }, 500); };
    v.querySelector('#vclose').onclick = function () { clearInterval(t); v.remove(); };
  }

  function ficheView() {
    return '<div class="card"><h2 style="margin-top:0">Fiche papier · ' + esc(LV[st.level]) + '</h2><p>Une épreuve de 30 questions à imprimer, présentée comme le jour de la course (colonnes « Réponse » et « Jury »), avec son corrigé sur une page séparée. Chaque fiche porte un numéro : la même fiche peut être réimprimée.</p>' +
      '<div class="row"><button class="btn" data-act="print-new">🖨️ Nouvelle fiche</button><label class="row small">N° de fiche <input id="seed" inputmode="numeric" style="width:9rem;min-height:40px;font:inherit;padding:4px 8px;border-radius:10px;border:2px solid var(--line)"></label><button class="btn ghost sm" data-act="print-seed">Réimprimer ce numéro</button></div></div>';
  }
  function sheet(level, seed) {
    var qs = CAN.make(level, seed), half = 15;
    var table = function (from, to, key) { var h = '<table' + (key ? ' class="key"' : '') + '><thead><tr><th></th><th>Calcul</th><th>' + (key ? 'Réponse attendue' : 'Réponse') + '</th>' + (key ? '' : '<th>Jury</th>') + '</tr></thead><tbody>'; for (var i = from; i < to; i++) { var q = qs[i]; h += '<tr><td class="n">' + (i + 1) + '</td><td>' + esc(q.q) + (q.kind === 'qcm' && !key ? '<br>' + q.opts.map(function (o) { return '☐ ' + esc(o); }).join('&nbsp;&nbsp; ') : '') + '</td><td class="r">' + (key ? '<b>' + esc(q.sol) + '</b>' : '') + '</td>' + (key ? '' : '<td class="j"></td>') + '</tr>'; } return h + '</tbody></table>'; };
    var head = '<h2>Course aux nombres · ' + esc(LV[level]) + '</h2><div class="small">Entraînement Kalan Nafa · fiche n° ' + seed + ' · 30 questions en 10 minutes · calculatrice et calcul posé interdits</div>';
    return '<div class="pdoc">' + head + '<div class="ident"><span>Nom : ………………………</span><span>Prénom : ………………</span><span>Classe : ' + esc(LV[level]) + '</span><span>Score : …… / 30</span></div><div class="cols">' + table(0, half) + table(half, 30) + '</div><div class="pbreak"></div>' +
      '<h2>Corrigé · fiche n° ' + seed + '</h2><div class="cols">' + table(0, half, true) + table(half, 30, true) + '</div></div>';
  }
  function openPrint(level, seed) {
    pr.innerHTML = '<div class="pbar"><b>Fiche n° ' + seed + ' · ' + esc(LV[level]) + '</b><span class="row"><button class="btn sm" data-act="do-print">🖨️ Imprimer</button><button class="btn sm ghost" data-act="close-print">✕ Fermer</button></span></div>' + sheet(level, seed);
    document.body.classList.add('printing'); pr.scrollTop = 0;
  }

  function resultsView() {
    var d = load(), h = '<div class="card"><h2 style="margin-top:0">Mes résultats</h2>', any = false;
    KEYS.forEach(function (k) {
      var l = d[k]; if (!l || !l.length) return; any = true;
      var best = l.reduce(function (m, r) { return Math.max(m, r.score); }, 0), last = l.slice(-8);
      h += '<h3>' + esc(LV[k]) + ' <span class="muted small">· meilleur score ' + best + ' / 30 · ' + l.length + ' essai' + (l.length > 1 ? 's' : '') + '</span></h3><ul class="list">' + last.reverse().map(function (r) { return '<li><span>' + esc(r.date) + '</span><span><b>' + r.score + ' / 30</b> <span class="muted small">' + (r.mins ? 'en ' + fmtTime(r.secs) + ' (chrono ' + r.mins + ' min)' : 'sans chrono') + '</span></span><button class="btn sm ghost" data-act="print-hist" data-lv="' + k + '" data-seed="' + r.seed + '">🖨️ Fiche</button></li>'; }).join('') + '</ul>';
    });
    if (!any) h += '<p class="muted">Aucun essai pour l’instant. Les scores sont gardés sur cet appareil.</p>';
    return h + '</div>';
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-lv],[data-tab],[data-mins],[data-act]'); if (!t) return;
    var a = t.dataset.act;
    if (a === 'print-hist') { openPrint(t.dataset.lv, +t.dataset.seed); return; }
    if (t.dataset.lv && !a) { if (st.run && !st.run.done && !confirmLeave()) return; st.level = t.dataset.lv; st.run = null; clearInterval(st.timer); history.replaceState(null, '', '#' + st.level); render(); return; }
    if (t.dataset.tab) { collect(); st.tab = t.dataset.tab; render(); return; }
    if (t.dataset.mins != null && !a) { st.mins = +t.dataset.mins; render(); return; }
    if (a === 'start') start();
    else if (a === 'finish') finish();
    else if (a === 'close-run') { st.run = null; render(); }
    else if (a === 'print-run') openPrint(st.run.level, st.run.seed);
    else if (a === 'print-new') openPrint(st.level, newSeed());
    else if (a === 'print-seed') { var s = parseInt((document.getElementById('seed') || {}).value, 10); if (s >= 0) openPrint(st.level, s); }
    else if (a === 'do-print') window.print();
    else if (a === 'close-print') { document.body.classList.remove('printing'); pr.innerHTML = ''; }
    else if (a === 'exam') openExam(t.dataset.file, t.dataset.title);
  });
  /* the running test keeps its answers when the page re-renders; Enter moves to the next answer */
  app.addEventListener('input', function (e) { if (st.run && e.target.dataset.qi != null) { st.run.answers[+e.target.dataset.qi] = e.target.value; var c = app.querySelector('.timer .small'); if (c) c.textContent = st.run.answers.filter(function (x) { return x; }).length + ' / 30 répondues'; } });
  app.addEventListener('change', function (e) { if (st.run && e.target.type === 'radio') st.run.answers[+e.target.dataset.qi] = e.target.value; });
  app.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.dataset.qi != null) { e.preventDefault(); var all = [].slice.call(app.querySelectorAll('input[type=text]')), i = all.indexOf(e.target); if (all[i + 1]) all[i + 1].focus(); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('printing')) { document.body.classList.remove('printing'); pr.innerHTML = ''; } });
  function confirmLeave() { finish(); return true; }
  window.addEventListener('hashchange', function () { var l = levelFromHash(); if (l !== st.level) { st.level = l; st.run = null; render(); } });
  window.__can = { st: st, start: start, finish: finish, render: render, openPrint: openPrint };
  render();
})();
