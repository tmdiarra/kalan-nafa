/* Parent and teacher summary built from a learner record and the skill list. Pure function, no personal data beyond the name. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./srs.js'), require('./learner.js'));
  else { root.KN = root.KN || {}; root.KN.dashboard = factory(root.KN.srs, root.KN.learner); }
})(typeof self !== 'undefined' ? self : this, function (srs, learner) {
  function summarise(rec, skills, now, cfg) {
    var day = srs.today(now), idx = {}, by = {};
    skills.forEach(function (s) { idx[s.id] = s; });
    skills.forEach(function (s) {
      var b = by[s.subject] || (by[s.subject] = { skills: 0, started: 0, mastered: 0, due: 0, avg: 0 }), st = rec.skills[s.id];
      b.skills++;
      if (st && st.attempts) { b.started++; b.avg += st.score; }
      var status = learner.status(rec, s, idx, { now: now, cfg: cfg });
      if (status === 'mastered') b.mastered++; if (status === 'due') b.due++;
    });
    Object.keys(by).forEach(function (k) { by[k].avg = by[k].started ? Math.round(by[k].avg / by[k].started) : null; });
    var last7 = []; for (var i = 6; i >= 0; i--) { var d = srs.addDays(day, -i); last7.push({ date: d, minutes: rec.time[d] || 0 }); }
    var streak = 0, cur = day; if (!rec.time[cur]) cur = srs.addDays(day, -1);
    while (rec.time[cur]) { streak++; cur = srs.addDays(cur, -1); }
    var scored = skills.filter(function (s) { return rec.skills[s.id] && rec.skills[s.id].attempts; })
      .map(function (s) { return { id: s.id, title: s.title, score: rec.skills[s.id].score }; }).sort(function (a, b) { return b.score - a.score; });
    return { name: rec.name, level: rec.level, points: rec.points, subjects: by, dueCount: learner.dueSkills(rec, now).length,
             last7: last7, streak: streak, strengths: scored.slice(0, 3), needsWork: scored.slice(-3).reverse() };
  }
  return { summarise: summarise };
});
