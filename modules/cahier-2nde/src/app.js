/* Cahier de vacances · Maths 2nde — interface : calendrier, fiche du jour, correction, impression. */
(function () {
  'use strict';
  var KEY = 'cap-2nde-vacances-v1', app = document.getElementById('app'), zone = document.getElementById('printzone');
  var S = load(), cache = {};

  function load() { try { var v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (v && v.days) return v; } catch (e) {} return { name: '', days: {} }; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function day(id) { return cache[id] || (cache[id] = C2.day(id)); }
  function dstate(id) { return S.days[id] || (S.days[id] = { r: {} }); }
  function rstate(id, n) { var d = dstate(id); return d.r[n] || (d.r[n] = { pts: null, tries: 0, seen: false, ok: false, ans: '' }); }
  function fmt(x) { return (Math.round(x * 10) / 10).toString().replace('.', ','); }
  function stats(id) {
    var d = S.days[id], done = 0, sum = 0, n = 10, i;
    if (d) for (i = 1; i <= n; i++) { var r = d.r[i]; if (r && r.pts !== null) { done++; sum += r.pts; } }
    return { done: done, sum: sum, total: n };
  }
  var PLAN = C2.PLAN, SEMS = PLAN.semesters;

  /* ---------- accueil ---------- */
  function home(semId) {
    semId = semId || S.sem || 'S1'; S.sem = semId;
    var totalDone = 0, sumAll = 0, finished = 0, i;
    PLAN.days.forEach(function (d) { var s = stats(d.id); totalDone += s.done; sumAll += s.sum; if (s.done === 10) finished++; });
    var pct = Math.round(totalDone / 400 * 100), avg = totalDone ? sumAll / totalDone * 20 : 0;
    var sem = SEMS.filter(function (s) { return s.id === semId; })[0], h = '';
    h += '<h1>Mon cahier de vacances</h1><p class="mut">Mathématiques de Seconde : 2 semestres, 4 semaines chacun, <b>10 exercices par jour</b> (environ 40 minutes). La correction est automatique ; chaque jour de bilan reprend les notions de la semaine.</p>';
    h += '<div class="card"><div class="row"><label class="grow"><span class="small mut">Mon prénom (pour l’impression)</span><br><input type="text" id="nm" value="' + esc(S.name) + '" placeholder="Prénom" style="font:inherit;padding:.4rem .6rem;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);width:100%;max-width:260px"></label>' +
      '<div class="grow"><div class="small mut">Progression : ' + finished + ' jour' + (finished > 1 ? 's' : '') + ' terminé' + (finished > 1 ? 's' : '') + ' sur 40 · ' + totalDone + ' exercices traités</div><div class="bar"><i style="width:' + pct + '%"></i></div>' +
      (totalDone ? '<div class="small">Moyenne : <b>' + fmt(avg) + ' / 20</b></div>' : '') + '</div></div></div>';
    h += '<div class="tabs" role="tablist">' + SEMS.map(function (s) { return '<button class="tab' + (s.id === semId ? ' on' : '') + '" role="tab" aria-selected="' + (s.id === semId) + '" data-act="sem" data-v="' + s.id + '"><b>' + esc(s.title) + '</b><small>' + esc(s.sub) + '</small></button>'; }).join('') + '</div>';
    sem.weeks.forEach(function (w, wi) {
      h += '<section class="week"><h3>Semaine ' + (wi + 1 + (semId === 'S2' ? 4 : 0)) + ' · ' + esc(w) + '</h3><div class="days">';
      PLAN.days.filter(function (d) { return d.sem === semId && d.week === wi + 1; }).forEach(function (d) {
        var s = stats(d.id), cls = 'day' + (d.kind === 'bilan' ? ' bilan' : '') + (s.done === 10 ? ' done' : s.done ? ' part' : '');
        h += '<a class="' + cls + '" href="#/jour/' + d.id + '"><span class="n">Jour ' + d.num + (d.kind === 'bilan' ? ' · bilan' : '') + '</span><span class="sc">' + (s.done === 10 ? fmt(s.sum) + '/10' : s.done ? s.done + '/10' : '') + '</span><span class="t">' + esc(d.title) + '</span></a>';
      });
      h += '</div></section>';
    });
    h += '<div class="card row"><span class="grow small mut">Les résultats sont gardés sur cet appareil.</span><button class="btn sec sm" data-act="reset" id="rs">Effacer ma progression</button></div>';
    app.innerHTML = h;
  }

  /* ---------- fiche du jour ---------- */
  var HELP = { num: 'Un nombre (fraction a/b, décimal avec virgule, √ accepté).', frac: 'Une fraction irréductible a/b.', nums: 'Plusieurs valeurs séparées par un point-virgule, par exemple (3 ; −2).', set: 'Les solutions séparées par un point-virgule, ou ∅.', interval: 'Un intervalle ou une réunion, par exemple ]−∞ ; 3] ou [1 ; 2[ ∪ ]5 ; +∞[.', expr: 'Une expression : x² ou x^2, produits avec ( ), fractions avec /.', text: 'Écris ta réponse.' };
  var SYMS = { num: ['√', 'π', '²'], expr: ['²', '√', 'π'], interval: ['∞', '∪', '∅', '[', ']'], set: ['∅', '√'], nums: ['√'], frac: [], text: [] };
  function exHTML(id, ex) {
    var r = rstate(id, ex.n), cls = 'ex' + (r.ok ? ' good' : r.tries && !r.seen ? ' bad' : r.seen ? ' seen' : '');
    var tags = '<span>' + esc(ex.ch) + '</span>' + (ex.tag ? '<span class="t-' + (ex.tag === 'Défi' ? 'd' : 'r') + '">' + ex.tag + '</span>' : '') + (ex.lvl > 1 ? '<span>' + new Array(ex.lvl + 1).join('★') + '</span>' : '');
    var h = '<article class="' + cls + '" id="e' + ex.n + '"><div class="head"><span class="no">' + ex.n + '</span><span class="tags">' + tags + '</span></div><div class="q">' + ex.q + '</div>';
    if (ex.kind === 'choice') {
      h += '<div class="opts" role="radiogroup">' + ex.opts.map(function (o, i) { return '<label class="opt"><input type="radio" name="o' + ex.n + '" value="' + i + '"' + (String(r.ans) === String(i) && r.ans !== '' ? ' checked' : '') + (r.ok || r.seen ? ' disabled' : '') + '><span>' + o + '</span></label>'; }).join('') + '</div>';
    } else if (ex.kind !== 'open') {
      h += '<div class="ans"><label class="small mut" for="in' + ex.n + '" style="display:none">Réponse</label><input type="text" id="in' + ex.n + '" data-n="' + ex.n + '" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(r.ans || '') + '" placeholder="Ta réponse"' + (r.ok || r.seen ? ' disabled' : '') + '></div>';
      var sy = SYMS[ex.kind] || [];
      h += '<div class="sym">' + sy.map(function (s) { return '<button type="button" data-act="sym" data-v="' + s + '" data-n="' + ex.n + '" aria-label="Insérer ' + s + '">' + s + '</button>'; }).join('') + '<span class="small mut" style="align-self:center;margin-left:.3rem">' + HELP[ex.kind] + '</span></div>';
    }
    h += '<div class="row" style="margin-top:.6rem">';
    if (ex.kind !== 'open') h += '<button class="btn sm" data-act="check" data-n="' + ex.n + '"' + (r.ok || r.seen ? ' disabled' : '') + '>Vérifier</button>';
    h += '<button class="btn sec sm" data-act="reveal" data-n="' + ex.n + '"' + (r.seen ? ' disabled' : '') + '>Voir la correction</button>';
    h += '</div><div class="fb ' + (r.ok ? 'ok' : r.tries && !r.seen ? 'ko' : '') + '" id="fb' + ex.n + '" role="status">' + (r.ok ? '✔ Bravo !' + (r.pts === 1 ? ' (1 point)' : r.pts === 0.5 ? ' (½ point : réussi au second essai)' : '') : r.tries && !r.seen && r.msg ? '✘ ' + esc(r.msg) : r.tries && !r.seen ? '✘ Ce n’est pas ça. Relis l’énoncé et réessaie, ou regarde la correction.' : '') + '</div>';
    if (r.seen) h += solHTML(ex, r);
    return h + '</article>';
  }
  function solHTML(ex, r) {
    var h = '<div class="sol"><b class="r">Réponse : ' + ex.show + '</b><br>' + ex.sol;
    if (ex.kind === 'open' && r.pts === null) h += '<div class="row" style="margin-top:.5rem"><span>Ai-je réussi ?</span><button class="btn sm" data-act="rate" data-v="1" data-n="' + ex.n + '">Oui</button><button class="btn sec sm" data-act="rate" data-v="0" data-n="' + ex.n + '">À revoir</button></div>';
    return h + '</div>';
  }
  function dayView(id) {
    var d = day(id); if (!d) { app.innerHTML = '<p>Jour introuvable. <a href="#/">Retour</a></p>'; return; }
    var idx = PLAN.days.map(function (x) { return x.id; }).indexOf(id), prev = PLAN.days[idx - 1], next = PLAN.days[idx + 1];
    var semT = SEMS.filter(function (s) { return s.id === d.sem; })[0].title;
    var h = '<div class="crumb"><a href="#/">Calendrier</a> › ' + esc(semT) + ' › semaine ' + (d.week + (d.sem === 'S2' ? 4 : 0)) + '</div>';
    h += '<h1>Jour ' + d.num + ' · ' + esc(d.title) + '</h1><p class="mut">' + (d.kind === 'bilan' ? 'Bilan : dix exercices tirés ' + (d.scope === 'semaine' ? 'des quatre jours de la semaine' : d.scope === 'semestre' ? 'de tout le semestre' : 'de toute l’année') + '. Prends ton temps, comme à un contrôle.' : 'Thème de la semaine : ' + esc(d.theme) + '. Huit exercices du jour, un défi et un rappel.') + '</p>';
    h += '<div class="row no-print"><button class="btn sec sm" data-act="printday" data-v="0">🖨 Imprimer la fiche</button><button class="btn sec sm" data-act="printday" data-v="1">🖨 Fiche + corrigé</button></div>';
    h += d.exercises.map(function (ex) { return exHTML(id, ex); }).join('');
    h += '<div class="score"><div class="wrap"><div id="sc"></div><span class="grow"></span>' + (prev ? '<a class="btn sec sm" href="#/jour/' + prev.id + '">← Jour précédent</a>' : '') + (next ? '<a class="btn sm" href="#/jour/' + next.id + '">Jour suivant →</a>' : '<a class="btn sm" href="#/">Calendrier</a>') + '</div></div>';
    app.innerHTML = h; updScore(id);
  }
  function updScore(id) {
    var s = stats(id), el = document.getElementById('sc'); if (!el) return;
    el.innerHTML = s.done === 10 ? 'Journée terminée : <span class="big">' + fmt(s.sum) + ' / 10</span> <span class="mut">(soit ' + fmt(s.sum * 2) + ' / 20)</span>' : '<b>' + s.done + ' / 10</b> exercices traités' + (s.done ? ' · ' + fmt(s.sum) + ' point' + (s.sum > 1 ? 's' : '') : '');
  }
  function repaint(id, n) {
    var d = day(id), ex = d.exercises[n - 1], el = document.getElementById('e' + n), tmp = document.createElement('div');
    tmp.innerHTML = exHTML(id, ex); el.replaceWith(tmp.firstChild); updScore(id);
  }
  function answerOf(id, n) {
    var ex = day(id).exercises[n - 1];
    if (ex.kind === 'choice') { var c = document.querySelector('input[name="o' + n + '"]:checked'); return c ? c.value : ''; }
    var i = document.getElementById('in' + n); return i ? i.value : '';
  }

  /* ---------- impression ---------- */
  function printDay(d, corr) {
    var h = '<section class="pd"><div class="meta"><div><h1>Mathématiques 2<sup>nde</sup> · Jour ' + d.num + ' — ' + esc(d.title) + '</h1><span>' + esc(SEMS.filter(function (s) { return s.id === d.sem; })[0].title) + ' · semaine ' + (d.week + (d.sem === 'S2' ? 4 : 0)) + '</span></div><div>Score : …… / 10</div></div>';
    h += '<div class="who"><span>Nom : ' + esc(S.name) + '</span><span>Date :</span></div>';
    d.exercises.forEach(function (ex) {
      h += '<div class="pe"><span class="pn">' + ex.n + '.</span>' + (ex.tag ? '<span class="tg">' + ex.tag + '</span>' : '') + ' ' + ex.q;
      if (ex.kind === 'choice') h += '<div class="opts">' + ex.opts.map(function (o) { return '<div class="opt">' + o + '</div>'; }).join('') + '</div>'; else h += '<div class="line"></div><div class="line"></div>';
      h += '</div>';
    });
    return h + '</section>';
  }
  function printCorr(ds) {
    var h = '<section class="pd cor"><h1>Corrigé</h1>';
    ds.forEach(function (d) {
      h += '<h2>Jour ' + d.num + ' (' + d.sem + ') · ' + esc(d.title) + '</h2>';
      d.exercises.forEach(function (ex) { h += '<p><b>' + ex.n + '.</b> ' + ex.show + ' — ' + ex.sol + '</p>'; });
    });
    return h + '</section>';
  }
  function doPrint(ids, corr) {
    var ds = ids.map(day), h = ds.map(function (d) { return printDay(d); }).join('');
    if (corr === 'inline') h = ds.map(function (d) { return printDay(d) + printCorr([d]); }).join(''); else if (corr) h += printCorr(ds);
    zone.innerHTML = h; setTimeout(function () { window.print(); }, 60);
  }
  function printPage() {
    var h = '<h1>Imprimer</h1><p class="mut">Ouvre la fenêtre d’impression du navigateur (choisis « Enregistrer en PDF » pour obtenir un fichier). Chaque jour tient sur une page ; le corrigé est regroupé à la fin.</p>';
    h += '<div class="card"><label class="small mut">Prénom sur les fiches</label><br><input type="text" id="nm" value="' + esc(S.name) + '" placeholder="Prénom" style="font:inherit;padding:.4rem .6rem;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink)"></div>';
    SEMS.forEach(function (s) {
      h += '<div class="card"><h2 style="margin-top:0">' + esc(s.title) + ' <span class="mut small">· ' + esc(s.sub) + '</span></h2><div class="row"><button class="btn sm" data-act="printsem" data-v="' + s.id + '" data-c="0">Les 20 fiches</button><button class="btn sec sm" data-act="printsem" data-v="' + s.id + '" data-c="1">20 fiches + corrigé à la fin</button><button class="btn sec sm" data-act="printsem" data-v="' + s.id + '" data-c="2">Corrigé seul</button></div></div>';
    });
    h += '<div class="card"><h2 style="margin-top:0">Une semaine</h2><div class="row"><select id="wk" style="font:inherit;padding:.4rem;border-radius:8px">' + PLAN.days.filter(function (d) { return d.kind === 'bilan'; }).map(function (d) { return '<option value="' + d.sem + '|' + d.week + '">' + d.sem + ' · semaine ' + (d.week + (d.sem === 'S2' ? 4 : 0)) + ' — ' + esc(d.theme) + '</option>'; }).join('') + '</select><button class="btn sm" data-act="printwk" data-c="0">Fiches</button><button class="btn sec sm" data-act="printwk" data-c="1">Fiches + corrigé</button></div></div>';
    app.innerHTML = h;
  }

  /* ---------- événements ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var act = b.dataset.act, id = (location.hash.match(/#\/jour\/(S\d-\d+)/) || [])[1], n = parseInt(b.dataset.n, 10), ex, r, res, v;
    if (act === 'sem') { S.sem = b.dataset.v; save(); home(S.sem); return; }
    if (act === 'reset') { if (b.dataset.sure) { S.days = {}; cache = {}; save(); home(S.sem); } else { b.dataset.sure = '1'; b.textContent = 'Cliquer encore pour confirmer'; } return; }
    if (act === 'sym') { var inp = document.getElementById('in' + n); if (inp && !inp.disabled) { var p = inp.selectionStart || inp.value.length; inp.value = inp.value.slice(0, p) + b.dataset.v + inp.value.slice(inp.selectionEnd || p); inp.focus(); inp.setSelectionRange(p + 1, p + 1); } return; }
    if (act === 'printday') { doPrint([id], b.dataset.v === '1' ? 'inline' : false); return; }
    if (act === 'printsem') { var ids = PLAN.days.filter(function (d) { return d.sem === b.dataset.v; }).map(function (d) { return d.id; }); var c = b.dataset.c; if (c === '2') { zone.innerHTML = printCorr(ids.map(day)); setTimeout(function () { window.print(); }, 60); } else doPrint(ids, c === '1'); return; }
    if (act === 'printwk') { var sw = document.getElementById('wk').value.split('|'); doPrint(PLAN.days.filter(function (d) { return d.sem === sw[0] && d.week === +sw[1]; }).map(function (d) { return d.id; }), b.dataset.c === '1'); return; }
    if (!id) return;
    ex = day(id).exercises[n - 1]; r = rstate(id, n);
    if (act === 'check') {
      v = answerOf(id, n); r.ans = v; res = C2.check(ex, v); r.tries++; r.msg = res.msg || '';
      if (res.ok) { r.ok = true; r.pts = r.seen ? 0 : (r.tries === 1 ? 1 : 0.5); }
      save(); repaint(id, n);
      var f = document.getElementById('fb' + n); if (f && !res.ok) f.classList.add('ko');
    } else if (act === 'reveal') {
      r.ans = answerOf(id, n) || r.ans; r.seen = true; if (!r.ok && ex.kind !== 'open') r.pts = 0; save(); repaint(id, n);
    } else if (act === 'rate') { r.pts = parseFloat(b.dataset.v); r.ok = r.pts === 1; save(); repaint(id, n); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.matches && e.target.matches('input[type=text][data-n]')) { e.preventDefault(); var b = document.querySelector('[data-act=check][data-n="' + e.target.dataset.n + '"]'); if (b && !b.disabled) b.click(); }
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'nm') { S.name = e.target.value; save(); } });

  /* ---------- routage ---------- */
  function route() {
    var h = location.hash || '#/', m;
    window.scrollTo(0, 0);
    document.querySelectorAll('[data-nav]').forEach(function (a) { a.classList.toggle('on', (a.dataset.nav === 'print') === (h === '#/imprimer')); });
    if ((m = h.match(/^#\/jour\/(S[12]-\d\d)$/))) dayView(m[1]); else if (h === '#/imprimer') printPage(); else home();
    app.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('afterprint', function () { zone.innerHTML = ''; });
  route();
})();
