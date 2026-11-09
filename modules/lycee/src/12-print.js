/* ===== Cap Lycée — printable documents (paper format, A4) =====
   For each course: one chapter or all chapters of the lesson, the exercise sheet, the mock exam with its marking grid, the
   flashcards, and a full booklet; each in a student version or with answer keys. L.print.open() shows a preview overlay
   (#ly-print); while it is open, the print stylesheet prints only that document. Built with DOM nodes (U.h), never innerHTML. */
(function (root) {
  'use strict';
  var L = root.LYCEE, U = L.U, h = U.h, inline = L.inline;
  var NAMES = { menu: 'Documents à imprimer', chapter: 'Chapitre du cours', lesson: 'Cours complet', exercises: 'Feuille d’exercices', exam: 'Sujet d’examen blanc', cards: 'Cartes de révision à découper', pack: 'Livret complet du cours' };
  var KEYED = { chapter: 1, lesson: 1, exercises: 1, exam: 1, pack: 1 };

  function lines(n) { var d = h('div', { class: 'lp-lines' }); for (var i = 0; i < n; i++) d.appendChild(h('div')); return d; }
  function box() { return h('span', { class: 'lp-box' }); }
  function brk() { return h('div', { class: 'lp-break' }); }
  function head(b, title, pupil) {
    var lv = L.level(b.level), s = L.subject(b.subject);
    return h('header', { class: 'lp-head' },
      h('div', { class: 'lp-kick' }, 'Cap Lycée · ' + s.name + ' · ' + lv.name + (lv.grade ? ' (' + lv.grade + ')' : '')),
      h('h1', null, title), h('div', { class: 'lp-sub' }, b.title),
      pupil ? h('div', { class: 'lp-ident' }, h('span', null, 'Nom : ……………………………'), h('span', null, 'Prénom : ……………………'), h('span', null, 'Classe : …………'), h('span', null, 'Date : ……/……/……')) : null);
  }
  /* static version of a block: worked examples show their solution, no accordion */
  function block(x) {
    if (x.t === 'ex') return h('div', { class: 'cb ex' }, h('div', { class: 'cbt' }, 'Exemple résolu' + (x.title ? ' — ' + x.title : '')), h('p', null, inline(x.q)), (x.s || []).map(function (l) { return h('p', null, inline(l)); }));
    if (x.t === 'try') return h('div', { class: 'cb try' }, h('div', { class: 'cbt' }, 'À toi de jouer' + (x.title ? ' — ' + x.title : '')), h('p', null, inline(x.q)), x.choices ? h('ol', { type: 'a' }, x.choices.map(function (c) { return h('li', null, inline(c)); })) : null, h('p', { class: 'small' }, 'Réponse : ………………………………………………'), x.s && x.s.length ? h('div', { class: 'small' }, h('b', null, 'Correction : '), x.s.map(function (l) { return h('p', null, inline(l)); })) : null);
    if (x.t === 'lab') return h('div', { class: 'cb lab' }, h('div', { class: 'cbt' }, 'Manipulation' + (x.title ? ' — ' + x.title : '')), x.x ? h('p', null, inline(x.x)) : null, h('p', { class: 'small' }, 'À faire dans l’application (onglet Cours) ou dans GeoGebra.'));
    if (x.t === 'drill') return h('div', { class: 'cb drill' }, h('div', { class: 'cbt' }, 'Entraînement' + (x.title ? ' — ' + x.title : '')), h('p', { class: 'small' }, 'Exercices générés à volonté dans l’application (onglet Cours).'));
    try { return L.renderBlock(x); } catch (e) { return null; }
  }
  function chapter(ch, n, key) {
    var sec = h('section', { class: 'lp-sec' }, h('h2', null, n + '. ' + ch.title, ch.time ? h('small', null, ' (≈ ' + ch.time + ' min)') : null));
    if (ch.sum) sec.appendChild(h('div', { class: 'lp-sum' }, h('b', null, 'L’essentiel : '), inline(ch.sum)));
    ch.blocks.forEach(function (x) { var el = block(x); if (el) sec.appendChild(el); });
    if (ch.gloss && ch.gloss.length) sec.appendChild(h('div', null, h('h3', null, 'Vocabulaire'), h('table', { class: 'lp-tbl' }, h('tbody', null, ch.gloss.map(function (g) { return h('tr', null, h('td', null, h('b', null, g[0])), h('td', null, inline(g[1]))); })))));
    if (ch.quiz && ch.quiz.length) {
      sec.appendChild(h('h3', null, 'Testez-vous'));
      sec.appendChild(h('ol', { class: 'lp-q' }, ch.quiz.map(function (q) { return h('li', null, inline(q.q), h('div', { class: 'lp-opts' }, q.o.map(function (o) { return h('span', null, box(), ' ', inline(o)); }))); })));
      if (key) sec.appendChild(h('div', { class: 'lp-key' }, h('h3', null, 'Corrigé du quiz'), h('ol', null, ch.quiz.map(function (q) { return h('li', null, h('b', null, inline(q.o[q.a])), q.e ? [' — ', inline(q.e)] : null); }))));
    }
    return sec;
  }
  function exercises(b, key) {
    var out = [h('section', { class: 'lp-sec' }, h('h2', null, 'Exercices'), h('ol', { class: 'lp-q' }, b.exercices.map(function (e) { return h('li', null, h('p', { class: 'lp-qt' }, e.q), lines(6)); })))];
    if (key) out.push(brk(), h('section', { class: 'lp-sec lp-key' }, h('h2', null, 'Corrigé des exercices'), h('ol', null, b.exercices.map(function (e) {
      return h('li', null, e.a.split('\n').map(function (ln) { return h('div', { class: ln.indexOf('    ') === 0 ? 'lp-mono' : null }, ln); }));
    }))));
    return out;
  }
  function exam(b, key) {
    var parts = L.examParts(b), total = parts.reduce(function (a, p) { return a + p.points; }, 0), mins = L.examMinutes(b);
    var dur = mins >= 60 ? Math.floor(mins / 60) + ' h' + (mins % 60 ? ' ' + mins % 60 : '') : mins + ' min';
    var out = [h('section', { class: 'lp-sec' }, h('h2', null, b.examen.title), h('p', { class: 'lp-meta' }, 'Durée : ' + dur + ' · Barème : ' + total + ' points · Note : ……… / ' + total),
      parts.map(function (p) { return h('div', { class: 'lp-part' }, h('div', { class: 'lp-ph' }, h('b', null, p.part), h('span', { class: 'lp-pts' }, '/ ' + p.points + ' pts')), p.task ? h('div', { class: 'lp-task' }, L.richLines ? L.richLines(p.task) : inline(p.task)) : null, lines(Math.max(6, Math.min(16, Math.round(p.points) + 4)))); }),
      L.hasSujet && L.hasSujet(b) ? null : h('p', { class: 'lp-meta' }, 'Ce sujet est un canevas : l’enseignant peut le compléter avec des documents et un barème détaillé.'))];
    if (key && parts.some(function (p) { return p.corr; })) out.push(brk(), h('section', { class: 'lp-sec lp-key' }, h('h2', null, 'Corrigé'), parts.map(function (p) { return h('div', { class: 'lp-part' }, h('div', { class: 'lp-ph' }, h('b', null, p.part), h('span', { class: 'lp-pts' }, p.points ? p.points + ' pts' : '')), L.richLines(p.corr)); })));
    var grid = L.grid(b);
    if (key && grid.length) out.push(brk(), h('section', { class: 'lp-sec lp-key' }, h('h2', null, 'Fiche d’évaluation critériée'),
      h('table', { class: 'lp-tbl' }, h('thead', null, h('tr', null, h('th', null, 'Critère'), h('th', null, 'Barème'), L.GRID_LEVELS.map(function (n) { return h('th', null, n); }), h('th', null, 'Note'))),
        h('tbody', null, grid.map(function (g) { return h('tr', null, h('td', null, h('b', null, g.name)), h('td', null, '/ ' + g.max), g.levels.map(function (lv) { return h('td', null, box(), ' ', h('small', null, lv.min + '–' + lv.max + ' : ' + lv.text)); }), h('td', null, '')); }))),
      h('p', { class: 'lp-meta' }, 'Total : ……… / ' + grid.reduce(function (a, g) { return a + g.max; }, 0)), h('h3', null, 'Appréciation'), lines(4)));
    return out;
  }
  function cards(b) {
    var cs = L.cardsFor(b);
    return h('section', { class: 'lp-sec' }, h('h2', null, 'Cartes de révision'), h('p', { class: 'lp-meta' }, 'Découper selon les pointillés et plier au milieu : la question d’un côté, la réponse de l’autre.'),
      h('div', { class: 'lp-cards' }, cs.map(function (k) { return h('div', { class: 'lp-card' }, h('div', null, inline(k.q || k.front || '')), h('div', null, inline(k.a || k.back || ''))); })));
  }
  function programme(b) {
    return h('section', { class: 'lp-sec' }, h('h2', null, 'Cadre du programme'), h('p', null, b.exigences || ''),
      h('h3', null, 'Compétences visées'), h('table', { class: 'lp-tbl' }, h('tbody', null, L.competences(b).map(function (k) { return h('tr', null, h('td', null, h('b', null, k.name), k.def ? ' : ' + k.def : ''), h('td', { class: 'lp-self' }, box(), ' acquis ', box(), ' en cours ', box(), ' à travailler')); }))),
      b.contenus && b.contenus.length ? [h('h3', null, 'Contenus'), h('ul', null, b.contenus.map(function (x) { return h('li', null, x); }))] : null);
  }

  function doc(kind, bid, chid, v) {
    var b = L.byId[bid], crs = L.course(bid), key = v === 'prof', d = h('div', { class: 'lp-doc' });
    if (!b) { d.appendChild(h('p', null, 'Cours introuvable.')); return d; }
    var chs = crs ? crs.chapters : [], ci = Math.max(0, chs.map(function (c) { return c.id; }).indexOf(chid));
    var add = function (x) { [].concat(x).forEach(function (y) { if (y) d.appendChild(y); }); };
    if (kind === 'chapter' && chs.length) add([head(b, 'Cours · chapitre ' + (ci + 1), true), chapter(chs[ci], ci + 1, key)]);
    else if (kind === 'lesson' && chs.length) { add(head(b, 'Cours', true)); chs.forEach(function (ch, i) { if (i) add(brk()); add(chapter(ch, i + 1, key)); }); }
    else if (kind === 'exercises') add([head(b, key ? 'Exercices et corrigé' : 'Exercices', !key)].concat(exercises(b, key)));
    else if (kind === 'exam') add([head(b, key ? 'Examen blanc : sujet et grille' : 'Examen blanc', !key)].concat(exam(b, key)));
    else if (kind === 'cards') add([head(b, 'Cartes de révision', false), cards(b)]);
    else if (kind === 'pack') {
      add([head(b, 'Livret du cours', true), programme(b)]);
      chs.forEach(function (ch, i) { add([brk(), chapter(ch, i + 1, key)]); });
      add([brk()].concat(exercises(b, key), [brk()], exam(b, key), [brk(), cards(b)]));
    } else add(menu(b, chs.length));
    return d;
  }
  function btn(kind, bid, chid, v, label, cls) { return h('button', { type: 'button', class: 'btn sm ' + (cls || 'secondary'), onclick: function () { open(kind, bid, chid, v); } }, label); }
  function menu(b, nch) {
    var rows = [];
    if (nch) rows.push(['📘 Cours complet (' + nch + ' chapitres)', [btn('lesson', b.id, '', 'eleve', 'Élève'), btn('lesson', b.id, '', 'prof', 'Avec corrigés')]]);
    rows.push(['✍️ Feuille d’exercices', [btn('exercises', b.id, '', 'eleve', 'Élève'), btn('exercises', b.id, '', 'prof', 'Avec corrigé')]]);
    rows.push(['📝 Examen blanc', [btn('exam', b.id, '', 'eleve', 'Sujet'), btn('exam', b.id, '', 'prof', 'Sujet + grille critériée')]]);
    rows.push(['🧠 Cartes de révision à découper', [btn('cards', b.id, '', 'eleve', 'Imprimer')]]);
    rows.push(['📚 Livret complet (programme, cours, exercices, examen, cartes)', [btn('pack', b.id, '', 'eleve', 'Élève'), btn('pack', b.id, '', 'prof', 'Avec corrigés')]]);
    return h('div', { class: 'lp-menu' }, h('h2', null, '🖨️ Imprimer : ' + L.blockLabel(b)), h('p', { class: 'muted' }, 'Chaque document s’ouvre en aperçu au format A4, puis s’imprime ou s’enregistre en PDF depuis la fenêtre d’impression.'),
      rows.map(function (r) { return h('div', { class: 'lp-mrow' }, h('span', null, r[0]), h('span', { class: 'row' }, r[1])); }));
  }
  var STATE = null;
  function open(kind, bid, chid, v) {
    STATE = { kind: kind, bid: bid };
    var o = document.getElementById('ly-print');
    if (!o) { o = h('div', { id: 'ly-print', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Aperçu avant impression' }); document.body.appendChild(o); }
    U.clear(o);
    var bar = h('div', { class: 'lp-bar no-print' }, h('b', null, NAMES[kind] || 'Imprimer'), h('span', { class: 'row' },
      KEYED[kind] ? [btn(kind, bid, chid, 'eleve', 'Version élève', v === 'prof' ? 'secondary' : ''), btn(kind, bid, chid, 'prof', kind === 'exam' ? 'Sujet + grille' : 'Avec corrigé', v === 'prof' ? '' : 'secondary')] : null,
      kind !== 'menu' ? btn('menu', bid, '', 'eleve', 'Autres documents') : null,
      kind !== 'menu' ? h('button', { type: 'button', class: 'btn sm ok', onclick: function () { root.print(); } }, '🖨️ Imprimer') : null,
      h('button', { type: 'button', class: 'btn sm secondary', 'aria-label': 'Fermer l’aperçu', onclick: close }, '✕ Fermer')));
    o.appendChild(bar); o.appendChild(doc(kind, bid, chid, v || 'eleve'));
    document.body.classList.add('ly-printing'); o.scrollTop = 0;
  }
  function close() { var o = document.getElementById('ly-print'); if (o) U.clear(o); document.body.classList.remove('ly-printing'); STATE = null; }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && STATE) close(); });
  L.print = { open: open, close: close, doc: doc };

  /* print buttons above each tab of a course page */
  function bar(c, tab) {
    var b = c.b, crs = L.course(b.id), chs = crs ? crs.chapters : [], ci = Math.max(0, chs.map(function (x) { return x.id; }).indexOf(c.chap)), items = [];
    if (tab === 'cours' && chs.length) items.push(btn('chapter', b.id, chs[ci].id, 'eleve', '🖨️ Ce chapitre'), btn('lesson', b.id, '', 'eleve', '🖨️ Tout le cours'));
    if (tab === 'exercer') items.push(btn('exercises', b.id, '', 'eleve', '🖨️ Feuille d’exercices'), btn('exercises', b.id, '', 'prof', '🖨️ Corrigé'));
    if (tab === 'evaluer') items.push(btn('exam', b.id, '', 'eleve', '🖨️ Sujet'), btn('exam', b.id, '', 'prof', '🖨️ Sujet + grille'));
    if (tab === 'reviser') items.push(btn('cards', b.id, '', 'eleve', '🖨️ Cartes à découper'));
    if (tab === 'programme') items.push(btn('pack', b.id, '', 'eleve', '🖨️ Livret complet'));
    items.push(btn('menu', b.id, '', 'eleve', '🖨️ Tous les documents', 'ghost'));
    return h('div', { class: 'row wrap no-print lp-tabbar' }, items);
  }
  Object.keys(L.views.draw).forEach(function (tab) {
    var orig = L.views.draw[tab];
    L.views.draw[tab] = function (c) { c.host.appendChild(bar(c, tab)); return orig(c); };
  });
})(window);
