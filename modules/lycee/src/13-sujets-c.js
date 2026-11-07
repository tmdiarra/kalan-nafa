/* ===== Cap Lycée — plugs the real subjects (13-sujets-a.js, 13-sujets-b.js) into the course page =====
   L.examParts(b) now returns, for each part: part, points, consigne (the short outline), task (the full statement) and corr
   (the answer key). The exam mode, the "Évaluer" tab and the printed exam (12-print.js) all read it. */
(function (root) {
  'use strict';
  var L = root.LYCEE, U = L.U, h = U.h, inline = L.inline, S = L.SUJETS || {};
  var base = L.examParts;
  L.hasSujet = function (b) { return !!(S[b.id] && S[b.id].length === base(b).length); };
  L.examParts = function (b) {
    var parts = base(b), sj = S[b.id];
    if (!sj || sj.length !== parts.length) return parts;
    return parts.map(function (p, i) { return { part: p.part, points: p.points, consigne: p.task, task: sj[i][0], corr: sj[i][1] }; });
  };
  /* multi-line text: lines starting with four spaces are code */
  L.richLines = function (t) {
    return String(t || '').split('\n').map(function (ln) { return ln.indexOf('    ') === 0 ? h('div', { class: 'lp-mono' }, ln) : h('div', null, inline(ln)); });
  };

  var draw = L.views.draw, orig = draw.evaluer;
  draw.evaluer = function (c) {
    orig(c);
    var b = c.b; if (!L.hasSujet(b)) return;
    var parts = L.examParts(b);
    var corr = h('details', { class: 'reveal no-print', style: { marginTop: '.8rem' } }, h('summary', null, 'Voir le corrigé (après l’épreuve)'),
      parts.map(function (p) { return h('div', { class: 'callout ok', style: { marginTop: '.5rem' } }, h('b', null, p.part + ' : '), L.richLines(p.corr)); }));
    c.host.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } },
      h('h3', null, 'Sujet détaillé'),
      h('p', { class: 'muted small' }, 'Énoncé complet de l’examen blanc. Traitez-le sur papier ou en mode épreuve, puis comparez avec le corrigé et notez-vous avec la grille.'),
      parts.map(function (p, i) { return h('div', { style: { margin: '.8rem 0', paddingBottom: '.6rem', borderBottom: '1px dashed var(--c-line)' } }, h('div', { class: 'row between' }, h('h4', { style: { margin: 0 } }, (i + 1) + '. ' + p.part), h('span', { class: 'chip' }, p.points ? p.points + ' pts' : 'oral / option')), h('div', { style: { marginTop: '.4rem' } }, L.richLines(p.task))); }),
      corr));
  };
})(window);
