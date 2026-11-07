/* Learner record: one per child, keyed by skill id, independent of any level or app.
   All functions are pure: they return a new record and never touch storage. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./srs.js'));
  else { root.KN = root.KN || {}; root.KN.learner = factory(root.KN.srs); }
})(typeof self !== 'undefined' ? self : this, function (srs) {
  var DEFAULTS = { alpha: 0.3, lapseDays: 2, unlockScore: 60, masteredScore: 80 };
  var cfgOf = function (c) { return Object.assign({}, DEFAULTS, c || {}); };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };

  function create(o) {
    return { v: 1, id: o.id, name: o.name || '', level: o.level, skills: {}, points: 0, badges: [], time: {}, journal: {},
             updatedAt: o.now || 0, rev: 0 };
  }

  /* result: 0..1. opts: { now, difficulty, itemId, minutes, cfg } */
  function recordAttempt(rec, skillId, result, opts) {
    opts = opts || {}; var c = cfgOf(opts.cfg), r = clone(rec), day = srs.today(opts.now);
    var st = r.skills[skillId] || { score: 0, attempts: 0, correct: 0, box: 1, due: day, reviewDays: [], items: {} };
    var hit = result >= 0.5;
    st.score = st.attempts === 0 ? Math.round(result * 100) : Math.round(st.score + (result * 100 - st.score) * c.alpha);
    st.attempts += 1; if (hit) st.correct += 1;
    var n = srs.next(st.box, hit, day, c); st.box = n.box; st.due = n.due; st.last = day;
    st.reviewDays = st.reviewDays || []; st.items = st.items || {};
    if (st.box >= 3 && st.reviewDays.indexOf(day) < 0) st.reviewDays = st.reviewDays.concat(day).slice(-10);
    if (opts.itemId) { if (hit) delete st.items[opts.itemId]; else st.items[opts.itemId] = { due: srs.addDays(day, c.lapseDays) }; }
    r.skills[skillId] = st;
    r.points += Math.round(result * 10 * (opts.difficulty || 1));
    if (opts.minutes) r.time[day] = (r.time[day] || 0) + opts.minutes;
    r.rev += 1; r.updatedAt = opts.now == null ? Date.now() : opts.now;
    return r;
  }

  /* Add study minutes for the day (timer and manual additions). Returns a new record. */
  function addTime(rec, minutes, now) {
    var r = clone(rec), day = srs.today(now);
    r.time[day] = (r.time[day] || 0) + minutes; r.rev += 1; r.updatedAt = now == null ? Date.now() : now;
    return r;
  }

  /* skillsIndex: { skillId: skill }. Returns locked | new | due | mastered | learning. */
  function status(rec, skill, skillsIndex, opts) {
    var c = cfgOf(opts && opts.cfg), day = srs.today(opts && opts.now), st = rec.skills[skill.id];
    var locked = (skill.prereq || []).some(function (p) { var s = rec.skills[p]; return !s || s.score < c.unlockScore; });
    if (locked && !st) return 'locked';
    if (!st || !st.attempts) return 'new';
    if (st.due <= day) return 'due';
    if (st.score >= c.masteredScore && (st.reviewDays || []).length >= 2) return 'mastered';
    return 'learning';
  }

  function dueSkills(rec, now) {
    var day = srs.today(now);
    return Object.keys(rec.skills).filter(function (k) { return rec.skills[k].due <= day; })
      .sort(function (a, b) { return rec.skills[a].due < rec.skills[b].due ? -1 : 1; });
  }
  /* Exercise ids that missed earlier and are due again (Cap 5e rule). */
  function dueItems(rec, now) {
    var day = srs.today(now), out = [];
    Object.keys(rec.skills).forEach(function (k) {
      var it = rec.skills[k].items || {};
      Object.keys(it).forEach(function (id) { if (it[id].due <= day) out.push(id); });
    });
    return out;
  }

  /* Merge two copies of the same learner (device and cloud). Newest skill state wins; scores never lose a
     review day; points and time keep the higher value; badges are unioned. */
  function merge(a, b) {
    var hi = (b.rev > a.rev || (b.rev === a.rev && b.updatedAt > a.updatedAt)) ? b : a, lo = hi === a ? b : a;
    var out = clone(hi), ids = Object.keys(Object.assign({}, a.skills, b.skills));
    out.skills = {};
    ids.forEach(function (k) {
      var x = a.skills[k], y = b.skills[k];
      if (!x || !y) { out.skills[k] = clone(x || y); return; }
      var w = (y.last || '') > (x.last || '') || ((y.last || '') === (x.last || '') && y.attempts > x.attempts) ? y : x, l = w === x ? y : x;
      var s = clone(w);
      s.reviewDays = Array.from(new Set((x.reviewDays || []).concat(y.reviewDays || []))).sort().slice(-10);
      s.items = Object.assign({}, l.items || {}, w.items || {});
      out.skills[k] = s;
    });
    out.points = Math.max(a.points, b.points);
    out.badges = Array.from(new Set((a.badges || []).concat(b.badges || [])));
    out.time = {}; Object.keys(Object.assign({}, a.time, b.time)).forEach(function (d) { out.time[d] = Math.max(a.time[d] || 0, b.time[d] || 0); });
    out.rev = Math.max(a.rev, b.rev); out.updatedAt = Math.max(a.updatedAt, b.updatedAt);
    return out;
  }
  return { DEFAULTS: DEFAULTS, create: create, recordAttempt: recordAttempt, addTime: addTime, status: status, dueSkills: dueSkills, dueItems: dueItems, merge: merge };
});
