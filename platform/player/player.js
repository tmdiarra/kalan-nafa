/* Generic Kalan Nafa level player. Reads window.KN_CONTENT (level, skills, lessons, activities) and runs any level:
   skill map by subject, lessons, practice with shared marking, review of due skills, progress in the shared learner record. */
(function () {
  var C = window.KN_CONTENT, learner = KN.learner, srs = KN.srs, M = KN.marking;
  var R = KN.record.create({ level: C.level.id, nick: 'Élève' });
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var md = function (s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>'); };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var byId = {}, acts = {}, lessons = {}, subj = {};
  C.skills.forEach(function (s) { byId[s.id] = s; }); C.activities.forEach(function (a) { (acts[a.skill] = acts[a.skill] || []).push(a); });
  C.lessons.forEach(function (l) { (lessons[l.skill] = lessons[l.skill] || []).push(l); }); C.level.subjects.forEach(function (s) { subj[s.id] = s; });
  $('#ttl').textContent = C.level.label; $('#tag').textContent = 'Parcours par compétences';
  $('#foot').textContent = 'Kalan Nafa · Les progrès restent sur cet appareil. Contenu rédigé d’après les programmes ; à vérifier dans le Bulletin officiel.';
  var draft = C.level.status !== 'published', S;   /* S = current practice session */
  var status = function (sk) { var rec = R.record(); return rec ? learner.status(rec, sk, byId, { now: Date.now() }) : 'new'; };
  var LBL = { locked: 'Prérequis à revoir', new: 'À découvrir', due: 'À réviser', mastered: 'Acquise', learning: 'En cours' };
  var main = function (h) { $('#main').innerHTML = h; var m = $('#main'); m.focus({ preventScroll: true }); window.scrollTo(0, 0); };
  var crumb = function (t) { return '<nav class="crumb"><a href="#/">← Toutes les compétences</a>' + (t ? ' · ' + esc(t) : '') + '</nav>'; };

  function home() {
    var rec = R.record(), due = rec ? learner.dueSkills(rec, Date.now()).filter(function (k) { return byId[k] && acts[k]; }) : [], h = '';
    if (draft) h += '<p class="banner" role="note"><b>Brouillon.</b> Les compétences sont proposées d’après les programmes et doivent être relues par un enseignant. Les exercices actuels sont des exemples.</p>';
    if (due.length) h += '<section class="panel row"><span><b>' + due.length + '</b> compétence' + (due.length > 1 ? 's' : '') + ' à réviser aujourd’hui</span><a class="btn" href="#/review">Réviser</a></section>';
    C.level.subjects.forEach(function (s) {
      var L = C.skills.filter(function (k) { return k.subject === s.id; }); if (!L.length) return;
      var done = L.filter(function (k) { return status(k) === 'mastered'; }).length;
      h += '<h2>' + esc(s.name) + '</h2><p class="sub">' + done + ' acquise' + (done > 1 ? 's' : '') + ' sur ' + L.length + '</p><div class="bar" aria-hidden="true"><i style="width:' + Math.round(100 * done / L.length) + '%"></i></div><div class="skills" style="margin-top:10px">';
      L.forEach(function (k) {
        var st = status(k), n = (acts[k.id] || []).length;
        h += '<a class="sk ' + st + '" href="#/skill/' + k.id + '"><b>' + esc(k.title) + '</b><span class="st">' + LBL[st] + (n ? ' · ' + n + ' exercice' + (n > 1 ? 's' : '') : ' · contenu à venir') + '</span></a>';
      });
      h += '</div>';
    });
    main(h);
  }

  function block(b) {
    var d = b.data || {}, t = b.text || d.text || d.t || '', ti = b.title || d.title || '';
    if (b.kind === 'list' && Array.isArray(d.items)) return '<ul>' + d.items.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul>';
    if (b.kind === 'h') return '<h3>' + md(t) + '</h3>';
    if (!t) return '';
    if (/^(definition|def|example|ex|memo|key|warn|tip|form)$/.test(b.kind)) return '<div class="callout"><b>' + esc(ti || { definition: 'Définition', def: 'Définition', example: 'Exemple', ex: 'Exemple', memo: 'À retenir', key: 'À retenir', warn: 'Attention', tip: 'Astuce', form: 'Formule' }[b.kind]) + '</b>' + md(t) + '</div>';
    return '<p>' + md(t) + '</p>';
  }
  function skill(id) {
    var k = byId[id]; if (!k) return home();
    var h = crumb(subj[k.subject] && subj[k.subject].name) + '<h2>' + esc(k.title) + '</h2><p class="sub">' + LBL[status(k)] +
      (k.official && k.official.status !== 'reviewed' ? ' · rattachement au programme à vérifier' : '') + '</p>';
    var pre = (k.prereq || []).map(function (p) { return byId[p] ? '<a href="#/skill/' + p + '">' + esc(byId[p].title) + '</a>' : ''; }).filter(Boolean);
    if (pre.length) h += '<p class="note sub">Avant : ' + pre.join(' · ') + '</p>';
    (lessons[id] || []).forEach(function (l) { h += '<section class="panel"><h3>' + esc(l.title) + '</h3>' + (l.summary ? '<p><i>' + esc(l.summary) + '</i></p>' : '') + l.blocks.map(block).join('') + '</section>'; });
    if (!(lessons[id] || []).length) h += '<p class="panel">La leçon de cette compétence n’est pas encore rédigée.</p>';
    var n = (acts[id] || []).length;
    h += n ? '<p><a class="btn" href="#/practice/' + id + '">S’exercer (' + Math.min(n, 6) + ' question' + (Math.min(n, 6) > 1 ? 's' : '') + ')</a></p>' : '<p class="note sub">Pas encore d’exercice pour cette compétence.</p>';
    main(h);
  }

  /* ----- practice ----- */
  function start(ids, back) {
    var pool = []; ids.forEach(function (k) { pool = pool.concat(shuffle(acts[k] || []).slice(0, ids.length > 1 ? 2 : 6)); });
    S = { items: shuffle(pool).slice(0, 8), i: 0, total: 0, back: back }; if (!S.items.length) return home(); question();
  }
  function question() {
    if (S.i >= S.items.length) { var avg = Math.round(100 * S.total / S.items.length); return main(crumb() + '<section class="panel"><h2>Séance terminée</h2><p>Résultat : <b>' + avg + ' %</b> (' + S.items.length + ' questions).</p><p>Les compétences concernées seront proposées à nouveau selon vos réponses.</p><a class="btn" href="#/">Retour aux compétences</a></section>'); }
    var a = S.items[S.i], k = byId[a.skill], h = crumb(k.title) + '<section class="panel"><p class="st">Question ' + (S.i + 1) + ' sur ' + S.items.length + '</p><h3>' + md(a.prompt) + '</h3><div id="q"></div><div id="fb" role="status"></div></section>';
    main(h); render(a);
  }
  function settle(a, resp, extra) {
    var r = M.mark(a, resp), sc = r.score == null ? 0 : r.score; S.total += sc;
    R.attempt(a.skill, sc, { difficulty: a.difficulty || 1, itemId: a.id });
    var exp = Array.isArray(r.expected) ? r.expected.map(function (x) { return typeof x === 'object' ? x.left + ' → ' + x.right : x; }).join(' ; ') : r.expected;
    $('#fb').innerHTML = '<div class="fb ' + (r.correct ? 'ok' : 'no') + '"><b>' + (r.correct ? 'Bien joué.' : sc > 0 ? 'En partie juste.' : 'Pas tout à fait.') + '</b>' +
      (!r.correct && exp != null && a.type !== 'open' ? '<br>Réponse attendue : ' + esc(exp) : '') + (a.solution ? '<br>' + md(a.solution) : '') + '</div>' +
      '<p><button class="btn" id="nx" type="button">' + (S.i + 1 < S.items.length ? 'Suivante' : 'Terminer') + '</button></p>';
    $('#nx').onclick = function () { S.i++; question(); }; $('#nx').focus();
    var q = $('#q'); if (q) q.querySelectorAll('button,input,select,textarea').forEach(function (e) { e.disabled = true; });
  }
  function render(a) {
    var q = $('#q'), once = false, go = function (resp) { if (once) return; once = true; settle(a, resp); };
    if (a.type === 'choice') {
      var order = shuffle(a.options.map(function (t, i) { return { t: t, i: i }; }));
      q.innerHTML = '<div class="opts">' + order.map(function (o) { return '<button type="button" class="opt" data-i="' + o.i + '">' + md(o.t) + '</button>'; }).join('') + '</div>';
      q.querySelectorAll('.opt').forEach(function (b) { b.onclick = function () { var i = +b.dataset.i; go(i); q.querySelectorAll('.opt').forEach(function (x) { if (+x.dataset.i === a.answer) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); }); }; });
    } else if (a.type === 'typed') {
      q.innerHTML = '<div class="row"><input id="ans" autocomplete="off" aria-label="Votre réponse"><button class="btn" id="ok" type="button">Valider</button></div>' + (a.hint ? '<p class="st">Indice : ' + esc(a.hint) + '</p>' : '');
      $('#ok').onclick = function () { go($('#ans').value); }; $('#ans').onkeydown = function (e) { if (e.key === 'Enter') go(this.value); }; $('#ans').focus();
    } else if (a.type === 'fill') {
      q.innerHTML = '<div class="row">' + a.blanks.map(function (b, i) { return '<input data-b="' + i + '" aria-label="Case ' + (i + 1) + '">'; }).join('') + '<button class="btn" id="ok" type="button">Valider</button></div>';
      $('#ok').onclick = function () { go([].map.call(q.querySelectorAll('input'), function (x) { return x.value; })); };
    } else if (a.type === 'order') {
      var left = shuffle(a.items), got = [];
      var draw = function () { q.innerHTML = '<p>Votre ordre : <b>' + esc(got.join(' → ') || '…') + '</b></p><div>' + left.map(function (t, i) { return '<button type="button" class="chipb" data-i="' + i + '">' + esc(t) + '</button>'; }).join('') + '</div><p class="row"><button class="btn alt" id="rs" type="button">Recommencer</button><button class="btn" id="ok" type="button"' + (left.length ? ' disabled' : '') + '>Valider</button></p>';
        q.querySelectorAll('.chipb').forEach(function (b) { b.onclick = function () { got.push(left.splice(+b.dataset.i, 1)[0]); draw(); }; });
        $('#rs').onclick = function () { left = shuffle(a.items); got = []; draw(); }; $('#ok').onclick = function () { go(got); }; };
      draw();
    } else if (a.type === 'match') {
      var rights = shuffle(a.pairs.map(function (p) { return p.right; }));
      q.innerHTML = a.pairs.map(function (p, i) { return '<div class="row" style="margin:6px 0"><span style="min-width:40%">' + esc(p.left) + '</span><select data-l="' + i + '" aria-label="' + esc(p.left) + '"><option value="">…</option>' + rights.map(function (r) { return '<option>' + esc(r) + '</option>'; }).join('') + '</select></div>'; }).join('') + '<p><button class="btn" id="ok" type="button">Valider</button></p>';
      $('#ok').onclick = function () { var m = {}; a.pairs.forEach(function (p, i) { m[p.left] = q.querySelector('[data-l="' + i + '"]').value; }); go(m); };
    } else {   /* open and other types: self-check */
      q.innerHTML = '<textarea rows="4" style="width:100%" aria-label="Votre réponse"></textarea><p><button class="btn" id="ok" type="button">Voir la correction</button></p><div id="self"></div>';
      $('#ok').onclick = function () {
        $('#self').innerHTML = (a.solution ? '<div class="callout"><b>Correction</b>' + md(a.solution) + '</div>' : '') + (a.criteria ? '<ul>' + a.criteria.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' : '') +
          '<p>Comment était votre réponse ?</p><p><button class="chipb" data-v="1" type="button">Réussie</button><button class="chipb" data-v=".5" type="button">En partie</button><button class="chipb" data-v="0" type="button">À revoir</button></p>';
        $('#ok').disabled = true; $('#self').querySelectorAll('[data-v]').forEach(function (b) { b.onclick = function () { a = Object.assign({}, a, { solution: '' }); go(+b.dataset.v); }; });
      };
    }
  }

  function review() {
    var rec = R.record(), due = rec ? learner.dueSkills(rec, Date.now()).filter(function (k) { return byId[k] && acts[k]; }) : [];
    if (!due.length) return main(crumb() + '<p class="panel">Rien à réviser pour le moment.</p>'); start(due.slice(0, 5));
  }
  function route() {
    var p = (location.hash || '#/').split('/');
    if (p[1] === 'skill') return skill(p[2]); if (p[1] === 'practice' && byId[p[2]]) return start([p[2]]); if (p[1] === 'review') return review(); home();
  }
  window.addEventListener('hashchange', route);
  R.init().then(route, route);
})();
