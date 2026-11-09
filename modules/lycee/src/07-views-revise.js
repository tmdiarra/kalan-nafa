/* ===== Cap Lycée — revision engines (flashcards, quiz) and the revision hub ===== */
(function (root) {
  'use strict';
  /* course questions may hold inline markup (**bold**, ~AB~ vectors); other questions are plain text */
  function rich(t) { return root.LYCEE.inline ? root.LYCEE.inline(t) : String(t == null ? '' : t); }
  var L = root.LYCEE, U = L.U, S = L.store, h = U.h, ui = L.ui;

  /* ---------- Flashcard session ---------- */
  ui.flashSession = function (host, keys, opts) {
    opts = opts || {};
    var queue = U.shuffle(keys).filter(function (k) { return L.cardByKey(k, S.state); }), total = queue.length, done = 0, requeued = {}, stats = [0, 0, 0, 0], flipped = false;
    var box = h('div'); host.appendChild(box);
    if (!total) { box.appendChild(h('div', { class: 'card center' }, h('p', null, 'Aucune carte disponible.'))); return; }
    function onKey(e) {
      if (!document.body.contains(box)) { document.removeEventListener('keydown', onKey); return; }
      if (/INPUT|TEXTAREA|SELECT/.test((e.target.tagName || ''))) return;
      if (e.key === ' ' || e.key === 'Enter') { if (!flipped) { e.preventDefault(); flip(); } }
      else if (flipped && e.key >= '1' && e.key <= '4') rate(parseInt(e.key, 10) - 1);
    }
    document.addEventListener('keydown', onKey);
    function flip() { flipped = true; draw(); }
    function rate(g) {
      var k = queue[0], c = L.cardByKey(k, S.state); S.review(k, g); stats[g]++;
      queue.shift();
      if (g === 0 && (requeued[k] || 0) < 2) { requeued[k] = (requeued[k] || 0) + 1; queue.splice(Math.min(queue.length, 3), 0, k); }
      else done++;
      flipped = false; draw();
    }
    function draw() {
      U.clear(box);
      if (!queue.length) {
        var ok = stats[2] + stats[3];
        box.appendChild(h('div', { class: 'card center' }, h('div', { style: { fontSize: '2.5rem' } }, '🎉'), h('h2', null, 'Séance terminée'), h('p', null, total + ' cartes · ' + ok + ' réussies · ' + stats[0] + ' à revoir.'),
          h('p', { class: 'muted small' }, 'Les cartes ratées reviennent aujourd’hui ; les autres reviendront plus tard, de plus en plus espacées.'),
          h('div', { class: 'row', style: { justifyContent: 'center' } }, h('a', { class: 'btn', href: '#/reviser' }, 'Retour à la révision'), h('a', { class: 'btn secondary', href: '#/progres' }, 'Mes progrès'))));
        S.addXP(5); S.save({ silent: true }); if (opts.onDone) opts.onDone(); return;
      }
      var k = queue[0], c = L.cardByKey(k, S.state), rec = S.state.srs[k];
      var sub = c.bid ? L.subject(L.byId[c.bid].subject) : null;
      box.appendChild(h('div', { class: 'row between' }, h('b', null, opts.title || 'Cartes mémoire'), h('span', { class: 'chip' }, (done + 1 > total ? total : done + 1) + ' / ' + total)));
      box.appendChild(ui.bar(Math.round(100 * done / total), sub ? sub.color : null));
      var face = h('div', { class: 'flash', style: { '--sc': sub ? sub.color : 'var(--c-primary)' } },
        h('div', { class: 'flash-face' + (flipped ? ' back' : ''), tabindex: '0', role: 'button', 'aria-label': flipped ? 'Verso de la carte' : 'Recto : appuyer pour retourner', onclick: function () { if (!flipped) flip(); }, onkeydown: function (e) { if ((e.key === 'Enter' || e.key === ' ') && !flipped) { e.preventDefault(); e.stopPropagation(); flip(); } } },
          h('div', { class: 'tag' }, c.tag + (rec ? ' · boîte ' + rec.box : '')),
          h('div', null, c.front),
          flipped ? h('hr', { style: { width: '100%', border: 'none', borderTop: '2px dashed var(--c-line)', margin: '1rem 0' } }) : null,
          flipped ? h('div', { class: 'bold' }, c.back) : h('div', { class: 'small muted', style: { marginTop: '1rem' } }, 'Réfléchissez, puis appuyez sur Espace ou touchez la carte.')));
      box.appendChild(face);
      if (flipped) box.appendChild(h('div', { class: 'rate' }, [['À revoir', 'danger', '1'], ['Difficile', 'secondary', '2'], ['Bien', 'ok', '3'], ['Facile', 'warn', '4']].map(function (r, i) { return h('button', { type: 'button', class: 'btn ' + r[1], onclick: function () { rate(i); } }, r[0] + ' (' + r[2] + ')'); })));
      else box.appendChild(h('div', { class: 'center' }, h('button', { type: 'button', class: 'btn', onclick: flip }, 'Retourner la carte')));
      box.appendChild(h('div', { class: 'row', style: { justifyContent: 'center', marginTop: '.4rem' } }, ui.speakBtn(flipped ? c.front + '. ' + c.back : c.front)));
    }
    draw();
  };

  /* ---------- Quiz session ---------- */
  ui.quizSession = function (host, questions, opts) {
    opts = opts || {};
    var i = 0, score = 0, wrong = [], results = [], box = h('div'); host.appendChild(box);
    function draw() {
      U.clear(box);
      if (i >= questions.length) return finish();
      var q = questions[i], answered = false;
      box.appendChild(h('div', { class: 'row between' }, h('b', null, opts.title || 'Quiz'), h('span', { class: 'chip' }, (i + 1) + ' / ' + questions.length)));
      box.appendChild(h('div', { class: 'progress-dots' }, questions.map(function (_, j) { return h('i', { class: j < i ? (results[j] ? 'ok' : 'ko') : j === i ? 'on' : '' }); })));
      var fb = h('div', { 'aria-live': 'polite' }), next = h('button', { type: 'button', class: 'btn hidden', onclick: function () { i++; draw(); } }, i === questions.length - 1 ? 'Voir le résultat' : 'Question suivante →');
      var btns = q.options.map(function (o) {
        var b = h('button', { type: 'button', class: 'opt', onclick: function () {
          if (answered) return; answered = true; var ok = o === q.answer; results[i] = ok;
          btns.forEach(function (x) { x.disabled = true; if (x.dataset.v === q.answer) x.classList.add('right'); }); if (!ok) b.classList.add('wrong');
          if (ok) score++; else wrong.push(q);
          U.append(fb, h('div', { class: 'callout ' + (ok ? 'ok' : 'bad') }, h('b', null, ok ? 'Exact ! ' : ['Pas tout à fait. La bonne réponse : ', rich(q.answer), '. ']), rich(q.why)));
          next.classList.remove('hidden'); next.focus(); } }, rich(o));
        b.dataset.v = o; return b;
      });
      box.appendChild(h('div', { class: 'card', style: { '--sc': opts.color || 'var(--c-primary)' } }, h('div', { class: 'small bold muted' }, q.tag), h('h3', { style: { marginTop: '.3rem' } }, rich(q.q)), btns, fb, h('div', { style: { marginTop: '.6rem' } }, next)));
    }
    function finish() {
      var n = questions.length, pct = Math.round(100 * score / n), added = 0;
      wrong.forEach(function (q) { if (!q.noCard && q.key) { var r = S.state.srs[q.key]; if (!r) { S.state.srs[q.key] = { box: 1, due: U.today(), seen: 0 }; added++; } else { r.box = 1; r.due = U.today(); added++; } } });
      S.addXP(5 + score); S.save({ silent: true });
      box.appendChild(h('div', { class: 'card center' }, h('div', { style: { fontSize: '2.5rem' } }, pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '💪'), h('h2', null, score + ' / ' + n + ' (' + pct + ' %)'),
        h('p', null, pct >= 80 ? 'Excellent travail !' : pct >= 50 ? 'Bonne base : reprenez les points manqués.' : 'Ce n’est qu’un début : relisez le programme puis réessayez.'),
        added ? h('p', { class: 'muted small' }, added + ' carte' + (added > 1 ? 's' : '') + ' ajoutée' + (added > 1 ? 's' : '') + ' à vos révisions du jour.') : null,
        wrong.length ? h('div', { style: { textAlign: 'left' } }, h('h4', null, 'À retenir'), h('ul', { class: 'plain small' }, wrong.map(function (q) { return h('li', null, q.why); }))) : null,
        h('div', { class: 'row', style: { justifyContent: 'center' } }, h('button', { type: 'button', class: 'btn', onclick: function () { U.clear(host); ui.quizSession(host, U.shuffle(questions).map(function (q) { return Object.assign({}, q, { options: q.ordered ? q.options : U.shuffle(q.options) }); }), opts); } }, '↻ Recommencer'), h('a', { class: 'btn secondary', href: '#/reviser' }, 'Retour à la révision'))));
      if (opts.onDone) opts.onDone();
    }
    draw();
  };

  /* ---------- Revision hub ---------- */
  var TABS = [{ id: 'jour', label: '🗂️ Aujourd’hui' }, { id: 'quiz', label: '❓ Quiz' }, { id: 'plan', label: '📅 Plan de révision' }, { id: 'examens', label: '⏱️ Examens blancs' }];
  L.route('/reviser', function (main, p, q) {
    var tab = q.tab || 'jour', st = S.state;
    main.appendChild(h('h2', null, 'Réviser'));
    main.appendChild(ui.tabs(TABS, tab, function (id) { L.go('/reviser?tab=' + id); }));
    var host = h('div'); main.appendChild(host);
    ({ jour: tabJour, quiz: tabQuiz, plan: tabPlan, examens: tabExamens }[tab] || tabJour)(host);
  });

  function scopeControls(state, onChange) {
    var sSub = h('select', { 'aria-label': 'Matière', onchange: function (e) { state.subject = e.target.value; onChange(); } }, [h('option', { value: '' }, 'Toutes les matières')].concat(L.SUBJECTS.map(function (s) { return h('option', { value: s.id, selected: state.subject === s.id }, s.name); })));
    var sLvl = h('select', { 'aria-label': 'Niveau', onchange: function (e) { state.level = e.target.value; onChange(); } }, [h('option', { value: '' }, 'Tous les niveaux')].concat(L.LEVELS.map(function (l) { return h('option', { value: l.id, selected: state.level === l.id }, l.name); })));
    return h('div', { class: 'grid c2' }, ui.field('Matière', sSub), ui.field('Niveau', sLvl));
  }
  function scopeBlocks(sc) { return L.blocks.filter(function (b) { return (!sc.subject || b.subject === sc.subject) && (!sc.level || b.level === sc.level); }); }

  function tabJour(host) {
    var st = S.state, sc = { subject: '', level: '' };
    var body = h('div'); 
    function draw() {
      U.clear(body);
      var due = S.dueKeys({ subject: sc.subject || null, level: sc.level || null });
      var blocks = scopeBlocks(sc), fresh = S.newKeys(blocks), all = L.allCards().length;
      body.appendChild(h('div', { class: 'grid c3' },
        h('div', { class: 'card center' }, h('div', { class: 'bold', style: { fontSize: '2rem', color: due.length ? 'var(--c-warn)' : 'var(--c-ok)' } }, String(due.length)), h('div', { class: 'small muted' }, 'cartes à revoir')),
        h('div', { class: 'card center' }, h('div', { class: 'bold', style: { fontSize: '2rem' } }, String(Object.keys(st.srs).length)), h('div', { class: 'small muted' }, 'cartes en apprentissage')),
        h('div', { class: 'card center' }, h('div', { class: 'bold', style: { fontSize: '2rem' } }, String(fresh.length)), h('div', { class: 'small muted' }, 'nouvelles cartes disponibles (sur ' + all + ' au total)'))));
      body.appendChild(h('div', { class: 'row', style: { margin: '1rem 0' } },
        h('button', { type: 'button', class: 'btn warn', disabled: !due.length, onclick: function () { go(due, 'Révision du jour'); } }, '⏰ Réviser les ' + due.length + ' cartes dues'),
        h('button', { type: 'button', class: 'btn', disabled: !fresh.length, onclick: function () { var ks = U.pick(fresh, 10); ks.forEach(function (k) { S.addToSrs(k); }); S.save({ silent: true }); go(ks, 'Nouvelles cartes'); } }, '✨ Découvrir 10 nouvelles cartes')));
      // Leitner distribution
      var dist = [0, 0, 0, 0, 0, 0, 0]; Object.keys(st.srs).forEach(function (k) { dist[st.srs[k].box]++; });
      var mx = Math.max.apply(null, dist.concat([1]));
      body.appendChild(h('div', { class: 'card' }, h('h3', null, 'Mes boîtes de Leitner'), h('p', { class: 'muted small' }, 'Boîte 1 = à apprendre ; boîte 6 = acquise (revue tous les 30 jours).'),
        h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '.5rem', alignItems: 'end', height: '130px' } }, [1, 2, 3, 4, 5, 6].map(function (b) { return h('div', { class: 'center' }, h('div', { class: 'small' }, String(dist[b])), h('div', { style: { height: Math.max(4, 90 * dist[b] / mx) + 'px', background: 'var(--c-primary)', borderRadius: '6px 6px 0 0', opacity: .4 + b / 10 } }), h('div', { class: 'small bold' }, 'B' + b)); }))));
      // weak notions across the profile level
      var weak = []; blocks.forEach(function (b) { var bp = st.prog[b.id]; if (!bp) return; L.topics(b).forEach(function (t) { t.items.forEach(function (it) { var m = bp.notion[it.idx]; if (m === 1) weak.push({ b: b, it: it }); }); }); });
      if (weak.length) body.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Notions marquées « à revoir » (' + weak.length + ')'), h('ul', { class: 'clean' }, weak.slice(0, 12).map(function (w) { return h('li', { style: { padding: '.25rem 0' } }, h('a', { href: '#/cours/' + w.b.id }, L.subject(w.b.subject).icon + ' ' + L.level(w.b.level).short), ' — ' + w.it.text); }))));
    }
    function go(keys, title) { U.clear(host); host.appendChild(h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { L.render(); } }, '← Retour')); ui.flashSession(host, keys, { title: title }); }
    host.appendChild(scopeControls(sc, draw)); host.appendChild(body); draw();
  }

  function tabQuiz(host) {
    var sc = { subject: '', level: S.state.profile.level }, n = 10;
    var info = h('p', { class: 'muted small' });
    function upd() { info.textContent = scopeBlocks(sc).length + ' cours dans la sélection.'; }
    var nSel = h('select', { 'aria-label': 'Nombre de questions', onchange: function (e) { n = parseInt(e.target.value, 10); } }, [5, 10, 15, 20].map(function (x) { return h('option', { value: x, selected: x === 10 }, x + ' questions'); }));
    host.appendChild(h('div', { class: 'card' }, h('h3', null, 'Quiz mixte'), h('p', { class: 'muted small' }, 'Questions générées automatiquement à partir du programme officiel du rapport. Les erreurs rejoignent vos cartes de révision.'),
      scopeControls(sc, upd), ui.field('Longueur', nSel), info,
      h('button', { type: 'button', class: 'btn', onclick: function () {
        var bl = scopeBlocks(sc), qs = L.buildQuiz(bl, n);
        if (qs.length < 3) { ui.toast('Pas assez de matière dans cette sélection. Élargissez le niveau ou la matière.'); return; }
        U.clear(host); host.appendChild(h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { L.render(); } }, '← Retour')); ui.quizSession(host, qs, { title: 'Quiz mixte' }); } }, '▶ Lancer le quiz')));
    upd();
  }

  function tabPlan(host) {
    var st = S.state, plan = st.plan;
    function make(examDate, bids, perWeek) {
      var days = [], d = U.today(), left = U.diffDays(d, examDate);
      if (left < 1) { ui.toast('Choisissez une date d’examen future.'); return null; }
      var order = bids.slice().sort(function (a, c) { return S.mastery(a) - S.mastery(c); }), occ = {}, k = 0;
      for (var i = 0; i < left; i++) {
        var day = U.addDays(d, i), dow = new Date(day + 'T12:00:00').getDay();
        if (perWeek < 7 && ((dow + 6) % 7) >= perWeek) continue; // rest days at the end of the week
        if (left - i <= 2) { days.push({ d: day, bid: null, task: 'Révision générale : cartes dues + un quiz mixte', done: false }); continue; }
        var bid = order[k++ % order.length]; occ[bid] = (occ[bid] || 0) + 1;
        var task = ['Relire le programme et noter chaque notion (🔴 🟠 🟢)', 'Cartes du cours + quiz de 10 questions', 'Exercices corrigés + examen blanc chronométré', 'Révision flash : notions à revoir et cartes dues'][Math.min(occ[bid] - 1, 3)];
        days.push({ d: day, bid: bid, task: task, tab: ['programme', 'reviser', 'exercer', 'reviser'][Math.min(occ[bid] - 1, 3)], done: false });
      }
      return { exam: examDate, blocks: bids, perWeek: perWeek, days: days, created: U.today() };
    }
    var dateIn = h('input', { type: 'date', value: plan ? plan.exam : '', min: U.addDays(U.today(), 2), 'aria-label': 'Date de l’examen' });
    var perWeek = h('select', { 'aria-label': 'Jours de travail par semaine' }, [[7, '7 jours'], [6, '6 jours'], [5, '5 jours (week-end libre)'], [4, '4 jours']].map(function (o) { return h('option', { value: o[0], selected: plan ? plan.perWeek === o[0] : o[0] === 5 }, o[1]); }));
    var lvl = st.profile.level, checks = {};
    var list = h('div', { class: 'grid c2' });
    L.blocks.filter(function (b) { return b.level === lvl; }).forEach(function (b) {
      var on = plan ? plan.blocks.indexOf(b.id) !== -1 : true; var cb = h('input', { type: 'checkbox', checked: on }); checks[b.id] = cb;
      list.appendChild(h('label', { class: 'row', style: { flexWrap: 'nowrap' } }, cb, L.subject(b.subject).icon + ' ' + L.subject(b.subject).name));
    });
    host.appendChild(h('div', { class: 'card' }, h('h3', null, 'Générer mon plan jusqu’à l’examen'), h('p', { class: 'muted small' }, 'Les cours les moins maîtrisés passent en premier. Chaque cours revient plusieurs fois avec une tâche différente (relire, mémoriser, s’entraîner, réviser). Les deux derniers jours sont consacrés à la révision générale.'),
      h('div', { class: 'grid c2' }, ui.field('Date de l’examen', dateIn), ui.field('Rythme', perWeek)), h('h4', null, 'Matières de ' + L.level(lvl).name), list,
      h('div', { class: 'row', style: { marginTop: '.8rem' } }, h('button', { type: 'button', class: 'btn', onclick: function () {
        var bids = Object.keys(checks).filter(function (k) { return checks[k].checked; }); if (!dateIn.value) { ui.toast('Indiquez la date de l’examen.'); return; } if (!bids.length) { ui.toast('Choisissez au moins une matière.'); return; }
        var pl = make(dateIn.value, bids, parseInt(perWeek.value, 10)); if (!pl) return; st.plan = pl; S.save(); L.render(); } }, plan ? 'Régénérer le plan' : 'Générer le plan'),
        plan ? h('button', { type: 'button', class: 'btn danger', onclick: function () { st.plan = null; S.save(); L.render(); } }, 'Supprimer le plan') : null)));
    if (plan && plan.days.length) {
      var doneN = plan.days.filter(function (x) { return x.done; }).length;
      host.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, 'Mon planning — examen le ' + U.fmtDate(plan.exam)), h('span', { class: 'chip ok' }, doneN + ' / ' + plan.days.length + ' faits')), ui.bar(U.pct(doneN, plan.days.length), 'var(--c-ok)'),
        h('div', { class: 'table-wrap', style: { marginTop: '.6rem' } }, h('table', { class: 'data' }, h('thead', null, h('tr', null, ['Fait', 'Jour', 'Cours', 'Tâche'].map(function (t) { return h('th', null, t); }))),
          h('tbody', null, plan.days.map(function (day) {
            var b = day.bid && L.byId[day.bid], today = day.d === U.today();
            return h('tr', { style: today ? { background: 'var(--c-accent-soft)' } : null }, h('td', null, h('input', { type: 'checkbox', checked: day.done, 'aria-label': 'Fait le ' + day.d, onchange: function (e) { day.done = e.target.checked; if (day.done) S.addXP(5); S.save({ silent: true }); } })),
              h('td', null, new Date(day.d + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' }) + (today ? ' (aujourd’hui)' : '')),
              h('td', null, b ? h('a', { href: '#/cours/' + b.id + '/' + (day.tab || 'programme') }, L.subject(b.subject).icon + ' ' + L.subject(b.subject).name) : h('a', { href: '#/reviser' }, 'Toutes matières')), h('td', null, day.task));
          }))))));
    }
  }

  function tabExamens(host) {
    var lvl = S.state.profile.level;
    host.appendChild(h('div', { class: 'callout' }, 'Chaque cours propose un sujet d’examen blanc chronométré et une fiche d’évaluation critériée. Choisissez une épreuve pour la passer en conditions réelles.'));
    host.appendChild(h('div', { class: 'seg', role: 'group', 'aria-label': 'Niveau' }, L.LEVELS.map(function (l) { return h('button', { type: 'button', 'aria-pressed': lvl === l.id ? 'true' : 'false', onclick: function () { S.state.profile.level = l.id; S.save(); L.render(); } }, l.name); })));
    host.appendChild(h('div', { class: 'card table-wrap', style: { marginTop: '1rem' } }, h('table', { class: 'data' }, h('thead', null, h('tr', null, ['Matière', 'Épreuve', 'Durée', 'Dernier essai', 'Auto-évaluation', ''].map(function (t) { return h('th', null, t); }))),
      h('tbody', null, L.blocks.filter(function (b) { return b.level === lvl; }).map(function (b) {
        var bp = S.state.prog[b.id] || {}, m = L.examMinutes(b);
        return h('tr', null, h('td', null, L.subject(b.subject).icon + ' ' + L.subject(b.subject).name), h('td', null, b.examen.title), h('td', null, m >= 60 ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 : '') : m + ' min'), h('td', null, bp.exam ? U.fmtDate(bp.exam.date) : '—'), h('td', null, bp.eval ? bp.eval.score + ' / ' + bp.eval.max : '—'), h('td', null, h('a', { class: 'btn sm', href: '#/cours/' + b.id + '/evaluer' }, 'Ouvrir')));
      })))));
  }
})(window);
