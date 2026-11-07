/* Shared marking for every activity type.
   mark(activity, response, opts) -> { correct: boolean|null, score: 0..1|null, expected, errors?, pending? }
   Responses: choice -> option index; typed -> string; fill -> string[]; order -> string[];
   match -> { left: right }; dictation -> string; open -> number 0..1 (self-rating) or boolean[] (criteria ticked); extension types -> { result: 0..1 }.
   Text rules reproduce Cap 5e: trim, lower case, curly apostrophes, collapsed spaces, trailing . or !, decimal comma.
   Accent-insensitive matching is opt-in per activity (accents: "loose"). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.KN = root.KN || {}; root.KN.marking = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  function normalise(s, o) {
    o = o || {};
    var t = String(s == null ? '' : s).trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').replace(/[.!]+$/, '')
      .replace(/^(-?\d+),(\d+)$/, '$1.$2');
    if (o.accents === 'loose') t = t.normalize('NFD').replace(/[̀-ͯ]/g, '');
    return t;
  }
  /* Numbers as pupils write them: spaces and decimal comma, the unicode minus, a leading label such as "x=", and fractions a/b. */
  function parseNum(s) {
    var t = String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, '').replace(/,/g, '.').replace(/\u2212/g, '-').replace(/^[a-z]+=/, '');
    var f = /^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/.exec(t);
    if (f) return +f[2] === 0 ? NaN : +f[1] / +f[2];
    return /^-?(\d+\.?\d*|\.\d+)$/.test(t) ? parseFloat(t) : NaN;
  }
  function words(s) {
    return String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[.,;:!?«»"()]/g, ' ').split(/\s+/).filter(Boolean);
  }
  /* Word-level edit distance (insert, delete, substitute) for dictation. */
  function wordErrors(expected, given) {
    var a = words(expected), b = words(given), d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (j = 1; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return { errors: d[a.length][b.length], total: a.length };
  }
  var frac = function (ok, n) { return n ? ok / n : 0; };

  function mark(act, resp, opts) {
    switch (act.type) {
      case 'choice': {
        var ok = resp === act.answer;
        return { correct: ok, score: ok ? 1 : 0, expected: act.options[act.answer] };
      }
      case 'typed': {
        var accepted = [act.answer].concat(act.accept || []), ok2;
        if (act.kind === 'number') {
          var v = parseNum(resp);
          ok2 = !isNaN(v) && accepted.some(function (x) {
            var n = parseNum(x); if (isNaN(n)) return false;
            return Math.abs(n - v) <= (act.tolerance != null ? act.tolerance : 1e-6 * Math.max(1, Math.abs(n)));   /* default: relative 1e-6 */
          });
        } else {
          var r = normalise(resp, act);
          ok2 = r !== '' && accepted.some(function (x) { return normalise(x, act) === r; });
        }
        return { correct: ok2, score: ok2 ? 1 : 0, expected: act.answer };
      }
      case 'fill': {
        var got = Array.isArray(resp) ? resp : [], hits = act.blanks.filter(function (b, i) {
          var g = normalise(got[i], act); return g !== '' && b.accept.some(function (x) { return normalise(x, act) === g; });
        }).length;
        return { correct: hits === act.blanks.length, score: frac(hits, act.blanks.length), expected: act.blanks.map(function (b) { return b.accept[0]; }) };
      }
      case 'order': {
        var g2 = Array.isArray(resp) ? resp : [], pos = act.items.filter(function (x, i) { return g2[i] === x; }).length;
        return { correct: pos === act.items.length, score: frac(pos, act.items.length), expected: act.items.slice() };
      }
      case 'match': {
        var m = resp || {}, ok3 = act.pairs.filter(function (p) { return m[p.left] === p.right; }).length;
        return { correct: ok3 === act.pairs.length, score: frac(ok3, act.pairs.length), expected: act.pairs };
      }
      case 'dictation': {
        var e = wordErrors(act.text, resp);
        return { correct: e.errors === 0, score: Math.max(0, 1 - e.errors / Math.max(1, e.total)), errors: e.errors, expected: act.text };
      }
      case 'open': {
        var s = Array.isArray(resp) ? frac(resp.filter(Boolean).length, (act.criteria || resp).length) : (resp === true ? 1 : +resp || 0);
        s = Math.max(0, Math.min(1, s));
        return { correct: s >= 0.5, score: s, expected: act.criteria };
      }
      default: { /* extension types (trace, say, numline, clock, pay, arrows): the UI judges and reports { result } */
        if (resp && typeof resp.result === 'number') {
          var sc = Math.max(0, Math.min(1, resp.result));
          return { correct: sc >= 0.5, score: sc, expected: null };
        }
        return { correct: null, score: null, expected: null, pending: true };
      }
    }
  }
  return { normalise: normalise, parseNum: parseNum, wordErrors: wordErrors, mark: mark };
});
