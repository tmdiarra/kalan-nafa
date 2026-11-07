/* Rebuilds the two data objects the Cap Lycée screens were written against, `data` (blocks, parts, general, intro) and `course`
   (per block: note, sources, chapters with typed content blocks, quiz and glossary), from the shared content in content/lycee.
   Pure function, no globals. A test proves the result equals the original data. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.KN = root.KN || {}; root.KN.legacyLycee = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  function fromContent(c) {
    var data = { blocks: c.programme.blocks, parts: c.programme.parts, general: c.resources.general, intro: c.resources.intro };
    var course = {}, bySkill = {}, SKILL_OF = {};
    c.courses.forEach(function (k) { course[k.block] = { note: k.note, sources: k.sources, chapters: [] }; });
    c.activities.forEach(function (a) { (bySkill[a.skill] = bySkill[a.skill] || []).push(a); });
    c.lessons.forEach(function (l) {
      var acts = bySkill[l.skill] || [], pick = function (kind) { return acts.filter(function (a) { return a.legacy.kind === kind; }).sort(function (x, y) { return x.legacy.idx - y.legacy.idx; }); };
      SKILL_OF[l.legacy.block + '/' + l.legacy.chapter] = l.skill;
      course[l.legacy.block].chapters.push({
        id: l.legacy.chapter, title: l.title, time: l.minutes, sum: l.summary,
        blocks: l.blocks.map(function (b) { var o = { t: b.kind }; Object.keys(b.data).forEach(function (k) { o[k] = b.data[k]; }); return o; }),
        quiz: pick('quiz').map(function (a) { return { q: a.prompt, o: a.options, a: a.answer, e: a.solution }; }),
        gloss: pick('gloss').map(function (a) { return [a.prompt, a.solution]; })
      });
    });
    return { data: data, course: course, SKILL_OF: SKILL_OF };
  }
  return { fromContent: fromContent };
});
