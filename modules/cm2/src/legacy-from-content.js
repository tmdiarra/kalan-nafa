/* Rebuilds the data shapes the Cahier CM2 screens were written against (MATHS, FR, EVAL, DICTEE) from the shared content in
   content/cm2. Pure function, no globals. A test proves the result equals the original data. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.KN = root.KN || {}; root.KN.legacyCm2 = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  function fromContent(c) {
    var ACT = {}, LESSON = {}, MATHS = {}, FR = {}, EVAL = {}, DICTEE = {}, SKILL_LESSON = {};
    c.activities.forEach(function (a) { ACT[a.id] = a; });
    c.lessons.forEach(function (l) { LESSON[l.id] = l; });
    var letter = function (sub) { return sub === 'ma' ? 'm' : 'f'; };
    var toQ = function (a) {
      return a.type === 'choice' ? { q: a.prompt, o: a.options.slice(), a: a.answer, e: a.solution } : { q: a.prompt, n: (a.accept || [a.answer]).slice(), e: a.solution };
    };
    c.activities.forEach(function (a) { if (a.type === 'dictation') DICTEE[a.legacy.day] = { titre: a.title, phrases: a.segments.slice() }; });
    c.plan.days.forEach(function (d) {
      if (d.kind === 'evaluation') {
        var ev = { titre: d.theme };
        d.tasks.forEach(function (t) {
          ev[t.subject === 'ma' ? 'maths' : 'fr'] = t.quiz.map(function (id) { return toQ(ACT[id]); });
          if (t.subject === 'fr') { var R = ACT[t.activities[0]]; ev.redac = { titre: R.title, duree: R.minutes + ' minutes', consigne: R.prompt, grille: R.criteria.slice() }; }
        });
        EVAL[d.day] = ev; return;
      }
      d.tasks.forEach(function (t) {
        var L = LESSON[t.lesson], X = {
          titre: t.topic, cours: L.blocks.filter(function (b) { return b.kind === 'html'; })[0].text,
          exos: t.activities.map(function (id) { var a = ACT[id], e = { t: a.title, en: a.prompt, corr: a.solution }; if (a.hint !== undefined) e.ind = a.hint; return e; }),
          quiz: t.quiz.map(function (id) { return toQ(ACT[id]); })
        };
        (t.subject === 'ma' ? MATHS : FR)[d.day] = X; SKILL_LESSON[letter(t.subject) + d.day] = t.skill;
      });
    });
    return { MATHS: MATHS, FR: FR, EVAL: EVAL, DICTEE: DICTEE, SKILL_LESSON: SKILL_LESSON };
  }
  return { fromContent: fromContent };
});
