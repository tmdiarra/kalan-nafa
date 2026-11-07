/* Rebuilds the CUR object the Safari CP engine and screens were written against (meta, regions, subjects, worlds, rubric,
   templates, offline sheets and the 122 nodes) from the shared content in content/cp. Pure function, no globals.
   A test proves the result equals the original curriculum. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.KN = root.KN || {}; root.KN.legacyCp = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  function fromContent(c) {
    var byId = {}, SKILL_OF = {};
    c.skills.forEach(function (s) { byId[s.id] = s; SKILL_OF[s.legacy.id] = s.id; });
    var nodes = c.skills.map(function (s) {
      var n = { id: s.legacy.id, title: s.title, prereq: (s.prereq || []).map(function (p) { return byId[p].legacy.id; }) };
      Object.keys(s.legacy.node).forEach(function (k) { n[k] = s.legacy.node[k]; });
      return n;
    });
    var cur = {}; Object.keys(c.curriculum).forEach(function (k) { cur[k] = c.curriculum[k]; });
    cur.nodes = nodes;
    return { CUR: cur, SKILL_OF: SKILL_OF };
  }
  return { fromContent: fromContent };
});
