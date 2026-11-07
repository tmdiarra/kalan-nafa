/* Spaced repetition: five Leitner boxes (1, 3, 7, 14, 30 days). A miss returns to box 1 and is due after lapseDays
   (default 2, the Cap 5e rule). Dates are ISO yyyy-mm-dd strings in UTC, so results do not depend on the device clock zone. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.KN = root.KN || {}; root.KN.srs = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  var INTERVALS = [null, 1, 3, 7, 14, 30];
  function addDays(iso, n) { var d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function today(now) { return new Date(now == null ? Date.now() : now).toISOString().slice(0, 10); }
  function next(box, correct, day, cfg) {
    var lapse = (cfg && cfg.lapseDays) || 2;
    if (!correct) return { box: 1, due: addDays(day, lapse) };
    var b = Math.min(5, (box || 1) + 1);
    return { box: b, due: addDays(day, INTERVALS[b]) };
  }
  return { INTERVALS: INTERVALS, addDays: addDays, today: today, next: next };
});
