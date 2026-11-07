/* Rebuilds the data shapes the Cap 5e screens were written against (SUBJECTS, COMPETENCIES_REF, DAYS_PLAN, RAW_EXERCISES)
   from the shared content in content/5e. Pure function, no globals. A test proves the result equals the original data. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.KN = root.KN || {}; root.KN.legacy5e = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  function fromContent(c) {
    var up = function (s) { return s.toUpperCase(); }, byId = {}, skillById = {}, SKILL_OF = {}, ACT = {};
    c.skills.forEach(function (s) { skillById[s.id] = s; SKILL_OF[s.legacy.id] = s.id; });
    c.lessons.forEach(function (l) { byId[l.id] = l; });
    c.activities.forEach(function (a) { ACT[(a.legacy && a.legacy.id) || a.id] = a; });

    var subj = function (s) { return { code: up(s.id), name: s.name, color: s.color, light: s.light, targetMin: s.targetMin, weekendMin: s.weekendMin, coeff: s.coeff, icon: s.icon }; };
    var SUBJECTS = {}; c.level.subjects.forEach(function (s) { SUBJECTS[up(s.id)] = subj(s); });
    SUBJECTS[up(c.level.transversal.id)] = subj(c.level.transversal);

    var COMPETENCIES_REF = {};
    c.skills.forEach(function (s) { (COMPETENCIES_REF[up(s.subject)] = COMPETENCIES_REF[up(s.subject)] || []).push({ id: s.legacy.id, label: s.title }); });

    var RAW_EXERCISES = c.activities.filter(function (a) { return a.type === 'typed'; }).map(function (a) {
      return { id: a.legacy.id, subj: up(skillById[a.skill].subject), day: a.legacy.day, level: a.difficulty, type: a.legacy.type, comp: a.legacy.comp,
               time: a.minutes, prompt: a.prompt, answer: a.answer, accept: (a.accept || []).slice(), solution: a.solution, trap: a.trap };
    });

    var DAYS_PLAN = c.plan.days.map(function (d) {
      var out = { day: d.day, type: d.code, isWeekend: !!d.weekend, theme: d.theme, order: d.tasks.map(function (t) { return up(t.subject); }).concat(up(c.level.transversal.id)) };
      d.tasks.forEach(function (t) {
        var l = byId[t.lesson], p = { topic: t.topic, comp: skillById[t.skill].legacy.id };
        l.blocks.forEach(function (b) { if (b.kind === 'html') p.course = b.text; else if (b.kind === 'schema') p.schema = b.text; else if (b.kind === 'memo') p.memo = b.text; else if (b.kind === 'experiment') p.experiment = b.text; });
        if (t.dictation) p.dictation = ACT[t.dictation].text;
        out[up(t.subject)] = p;
      });
      return out;
    });
    return { SUBJECTS: SUBJECTS, COMPETENCIES_REF: COMPETENCIES_REF, DAYS_PLAN: DAYS_PLAN, RAW_EXERCISES: RAW_EXERCISES, SKILL_OF: SKILL_OF, ACT: ACT };
  }
  return { fromContent: fromContent };
});
