/* Cahier de vacances · Mathématiques 2nde — noyau.
   Aléa déterministe, mise en forme française, fractions, analyseur d'expressions et correcteur.
   Aucune dépendance : le même fichier tourne dans le navigateur et sous Node (tests). */
var C2 = (function () {
  'use strict';
  var M = { G: {}, ORDER: [] };

  /* ---------- aléa déterministe (un exercice = une graine) ---------- */
  function hash(s) {
    var h = 1779033703 ^ s.length;
    for (var i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^ (h >>> 16)) >>> 0;
  }
  function Rng(seed) {
    var a = hash(String(seed));
    this.next = function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  Rng.prototype.i = function (a, b) { return a + Math.floor(this.next() * (b - a + 1)); };
  Rng.prototype.nz = function (a, b) { var v; do { v = this.i(a, b); } while (v === 0); return v; };
  Rng.prototype.p = function (arr) { return arr[this.i(0, arr.length - 1)]; };
  Rng.prototype.b = function () { return this.next() < 0.5; };
  Rng.prototype.shuffle = function (arr) {
    var a = arr.slice(), i, j, t;
    for (i = a.length - 1; i > 0; i--) { j = this.i(0, i); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  M.Rng = Rng;

  /* ---------- nombres, fractions ---------- */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function Q(n, d) {
    if (d === undefined) d = 1;
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(n, d) || 1;
    return { n: n / g, d: d / g };
  }
  M.gcd = gcd; M.Q = Q;
  M.lcm = function (a, b) { return Math.abs(a * b) / gcd(a, b); };
  M.qadd = function (a, b) { return Q(a.n * b.d + b.n * a.d, a.d * b.d); };
  M.qsub = function (a, b) { return Q(a.n * b.d - b.n * a.d, a.d * b.d); };
  M.qmul = function (a, b) { return Q(a.n * b.n, a.d * b.d); };
  M.qdiv = function (a, b) { if (!b.n) throw new Error('division par 0'); return Q(a.n * b.d, a.d * b.n); };
  M.qv = function (a) { return a.n / a.d; };

  /* Nombre à l'écriture française : virgule, vrai signe moins, espace fine entre milliers. */
  M.n = function (x) {
    if (typeof x === 'string') return x;
    var r = Math.round(x * 1e9) / 1e9, neg = r < 0;
    var s = Math.abs(r).toFixed(9).replace(/0+$/, '').replace(/\.$/, '');
    var p = s.split('.');
    if (p[0].length > 4) p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return (neg ? '−' : '') + p.join(',');
  };
  M.par = function (x) { return x < 0 ? '(' + M.n(x) + ')' : M.n(x); };
  M.sg = function (x) { return x < 0 ? ' − ' + M.n(-x) : ' + ' + M.n(x); };
  M.fh = function (a, b) { return '<span class="fr"><i>' + a + '</i><i>' + b + '</i></span>'; };
  /* fraction non simplifiée n/d (entiers), signe devant */
  M.fr = function (a, b) { return (a * b < 0 ? '−' : '') + M.fh(Math.abs(a), Math.abs(b)); };
  M.fp = function (a, b) { return a * b < 0 ? '(' + M.fr(a, b) + ')' : M.fr(a, b); };
  M.fq = function (q) { return q.d === 1 ? M.n(q.n) : (q.n < 0 ? '−' : '') + M.fh(Math.abs(q.n), q.d); };
  M.ft = function (q) { return q.d === 1 ? String(q.n) : q.n + '/' + q.d; };
  M.qs = function (q) { return (q.n < 0 ? '\u2212' : '') + Math.abs(q.n) + (q.d === 1 ? '' : '/' + q.d); };   /* texte : −3/2 */
  M.v = function (name) { return '<span class="vec">' + name + '</span>'; };                                       /* vecteur AB */
  M.esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  M.sup = function (e) { return e === 2 ? '²' : e === 3 ? '³' : '<sup>' + M.n(e) + '</sup>'; };
  M.pw = function (b, e) { return b + M.sup(e); };

  /* Polynôme : c[k] est le coefficient de v^k.  plain = écriture saisissable (3x^2-2x+5). */
  M.poly = function (c, v, plain) {
    v = v || 'x';
    var s = '', first = true, p, a, ab, body;
    for (p = c.length - 1; p >= 0; p--) {
      a = c[p]; if (!a) continue;
      ab = Math.abs(a);
      if (p === 0) body = plain ? String(ab) : M.n(ab);
      else body = (ab === 1 ? '' : (plain ? String(ab) : M.n(ab))) + v + (p === 1 ? '' : plain ? '^' + p : M.sup(p));
      if (first) s += (a < 0 ? (plain ? '-' : '−') : '') + body;
      else s += plain ? (a < 0 ? '-' : '+') + body : (a < 0 ? ' − ' : ' + ') + body;
      first = false;
    }
    return s || '0';
  };
  /* (ax+b) en facteur */
  M.fac = function (a, b, v) { return '(' + M.poly([b, a], v) + ')'; };

  /* ---------- intervalles ---------- */
  var INF = Infinity;
  function es(e) {
    if (e === INF) return '+∞'; if (e === -INF) return '−∞';
    if (e && typeof e === 'object') return (e.n < 0 ? '−' : '') + Math.abs(e.n) + (e.d === 1 ? '' : '/' + e.d);
    return M.n(e);
  }
  function ev(e) { return e && typeof e === 'object' ? e.n / e.d : e; }
  M.IV = function (lo, hi, lc, hc) { return { lo: ev(lo), hi: ev(hi), lc: !!lc, hc: !!hc, slo: es(lo), shi: es(hi) }; };
  M.ivStr = function (parts) {
    if (!parts.length) return '∅';
    return parts.map(function (p) { return (p.lc ? '[' : ']') + p.slo + ' ; ' + p.shi + (p.hc ? ']' : '['); }).join(' ∪ ');
  };

  /* ---------- analyseur d'expressions (réponses des élèves et références) ---------- */
  function prep(x) {
    return String(x).replace(/[\s  ]+/g, '').replace(/[−–—]/g, '-').replace(/[×·]/g, '*')
      .replace(/÷/g, '/').replace(/,/g, '.').replace(/²/g, '^2').replace(/³/g, '^3').replace(/π/g, 'pi').replace(/√/g, '√');
  }
  function parse(src) {
    var s = prep(src), pos = 0, vars = {};
    function fail() { throw new Error('syntaxe'); }
    function isDigit(c) { return c >= '0' && c <= '9'; }
    function startsFactor(c) { return c !== undefined && (isDigit(c) || c === '.' || c === '(' || c === '√' || /[A-Za-z]/.test(c)); }
    function expr() {
      var v = term(), c;
      for (;;) {
        c = s[pos];
        if (c === '+') { pos++; v = (function (a, b) { return function (e) { return a(e) + b(e); }; })(v, term()); }
        else if (c === '-') { pos++; v = (function (a, b) { return function (e) { return a(e) - b(e); }; })(v, term()); }
        else return v;
      }
    }
    function term() {
      var v = unary(), c;
      for (;;) {
        c = s[pos];
        if (c === '*') { pos++; v = (function (a, b) { return function (e) { return a(e) * b(e); }; })(v, unary()); }
        else if (c === '/') { pos++; v = (function (a, b) { return function (e) { return a(e) / b(e); }; })(v, unary()); }
        else if (startsFactor(c)) { v = (function (a, b) { return function (e) { return a(e) * b(e); }; })(v, power()); }
        else return v;
      }
    }
    function unary() {
      var c = s[pos];
      if (c === '-') { pos++; var u = unary(); return function (e) { return -u(e); }; }
      if (c === '+') { pos++; return unary(); }
      return power();
    }
    function power() {
      var b = atom();
      if (s[pos] === '^') {
        pos++;
        var neg = false; if (s[pos] === '-') { neg = true; pos++; } else if (s[pos] === '+') pos++;
        var x = power();
        return function (e) { var ex = x(e); return Math.pow(b(e), neg ? -ex : ex); };
      }
      return b;
    }
    function atom() {
      var c = s[pos], m;
      if (c === undefined) fail();
      if (isDigit(c) || c === '.') {
        m = /^\d*\.?\d+|^\d+\.?/.exec(s.slice(pos)); if (!m) fail();
        pos += m[0].length; var val = parseFloat(m[0]); return function () { return val; };
      }
      if (c === '(') { pos++; var v = expr(); if (s[pos] !== ')') fail(); pos++; return v; }
      if (c === '√') { pos++; var a = power(); return function (e) { return Math.sqrt(a(e)); }; }
      if (s.substr(pos, 4) === 'sqrt') {
        pos += 4; if (s[pos] !== '(') fail(); pos++; var r = expr(); if (s[pos] !== ')') fail(); pos++;
        return function (e) { return Math.sqrt(r(e)); };
      }
      if (s.substr(pos, 3) === 'abs') {
        pos += 3; if (s[pos] !== '(') fail(); pos++; var q = expr(); if (s[pos] !== ')') fail(); pos++;
        return function (e) { return Math.abs(q(e)); };
      }
      if (s.substr(pos, 2) === 'pi') { pos += 2; return function () { return Math.PI; }; }
      if (/[A-Za-z]/.test(c)) { pos++; vars[c] = 1; return function (e) { var t = e[c]; return t === undefined ? NaN : t; }; }
      fail();
    }
    var f = expr();
    if (pos !== s.length) fail();
    return { f: f, vars: vars, s: s };
  }
  M.parse = parse;
  function constVal(str) {
    var p = parse(str);
    for (var k in p.vars) throw new Error('variable');
    return p.f({});
  }
  M.val = function (str) { try { return constVal(str); } catch (e) { return NaN; } };

  /* ---------- extraction d'une réponse brute ---------- */
  function cleanNum(raw) {
    var s = String(raw).trim().replace(/^[A-Za-z]\([^)]*\)\s*=\s*/, '').replace(/^[A-Za-z]\s*=\s*/, '');
    if (!/pi$/i.test(s)) s = s.replace(/\s*(?:[A-Za-zµ]+[²³]?(?:\/[A-Za-zµ]+[²³]?)?|[€%°])$/, function (m, off, all) {
      return /[\d)]\s*$/.test(all.slice(0, off)) ? '' : m;
    });
    return s;
  }
  function listItems(raw) {
    var s = String(raw).trim().replace(/^[A-Za-z]\s*=\s*/, '').replace(/^[A-Za-z]\s*=\s*/, '');
    s = s.replace(/^[{(\[]|[})\]]$/g, '').replace(/\s+et\s+/g, ';');
    return s.split(';');
  }
  function radicalIssue(raw) {
    var s = prep(raw), re = /(?:√|sqrt)\(?(\d+(?:\.\d+)?)\)?/g, m, k;
    while ((m = re.exec(s))) {
      var r = parseFloat(m[1]);
      if (r !== Math.floor(r)) return true;
      for (k = 2; k * k <= r; k++) if (r % (k * k) === 0) return true;
    }
    return false;
  }
  function parseIv(raw) {
    var s = String(raw).replace(/[\s  ]+/g, '').replace(/[−–—]/g, '-');
    if (/^(∅|\{\}|vide|aucune|pasdesolution)$/i.test(s)) return [];
    if (/^(ℝ|r)$/i.test(s)) return [{ lo: -INF, hi: INF, lc: false, hc: false }];
    var parts = s.split(/∪|U|u|ou/), out = [];
    function end(t) {
      var m = /^([+-]?)(∞|inf|infini)$/i.exec(t);
      if (m) return m[1] === '-' ? -INF : INF;
      return constVal(t);
    }
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i], m = /^([\[\]])(.+);(.+)([\[\]])$/.exec(p);
      if (!m) throw new Error('intervalle');
      var lo = end(m[2]), hi = end(m[3]);
      if (isNaN(lo) || isNaN(hi)) throw new Error('bornes');
      out.push({ lo: lo, hi: hi, lc: m[1] === '[', hc: m[4] === ']' });
    }
    out.sort(function (a, b) { return a.lo - b.lo; });
    return out;
  }
  function close(a, b, tol) {
    if (a === b) return true;
    return Math.abs(a - b) <= (tol === undefined ? 1e-9 * Math.max(1, Math.abs(b)) : tol);
  }
  var SAMPLES = [-2.3, 0.7, 1.9, 3.1, -0.45, 2.6, -3.7, 4.4];
  function varsOf(p) { return Object.keys(p.vars); }
  function sample(vs, k) {
    var env = {}, i; for (i = 0; i < vs.length; i++) env[vs[i]] = SAMPLES[(k + i * 3) % SAMPLES.length] + i * 0.37;
    return env;
  }
  function topLevelSum(s) {
    var depth = 0, i, c, prev;
    for (i = 0; i < s.length; i++) {
      c = s[i]; prev = s[i - 1];
      if (c === '(') depth++; else if (c === ')') depth--;
      else if ((c === '+' || c === '-') && depth === 0 && i > 0 && '^*/('.indexOf(prev) < 0) return true;
    }
    return false;
  }

  var OK = { ok: true }, NO = function (m) { return { ok: false, msg: m || '' }; };
  var chk = {
    num: function (ex, raw) {
      var s = cleanNum(raw), v = constVal(s);
      if (!isFinite(v)) throw new Error('nan');
      var tol = ex.tol != null ? ex.tol : 1e-9 * Math.max(1, Math.abs(ex.ans));
      if (Math.abs(v - ex.ans) > tol) {
        if (ex.exact && Math.abs(v - ex.ans) < 0.02) return NO('Tu donnes une valeur approchée ; la valeur exacte est attendue.');
        return NO();
      }
      if (ex.form === 'radical' && radicalIssue(s)) return NO('La valeur est juste, mais le radical n’est pas simplifié.');
      if (ex.form === 'rationalized' && /\/\(?(?:√|sqrt)/.test(prep(s))) return NO('La valeur est juste, mais il reste un radical au dénominateur.');
      return OK;
    },
    frac: function (ex, raw) {
      var s = prep(cleanNum(raw)), m = /^(-?\d+)(?:\/(\d+))?$/.exec(s);
      if (!m) {
        if (Math.abs(constVal(s) - ex.ans.n / ex.ans.d) < 1e-9) return NO('Donne la réponse sous forme de fraction a/b.');
        return NO();
      }
      var a = parseInt(m[1], 10), b = m[2] ? parseInt(m[2], 10) : 1;
      if (!b) return NO();
      if (a * ex.ans.d !== ex.ans.n * b) return NO();
      if (gcd(a, b) !== 1) return NO('Valeur juste, mais la fraction n’est pas irréductible.');
      return OK;
    },
    nums: function (ex, raw) {
      var it = listItems(raw);
      if (it.length !== ex.ans.length) return NO('Il faut ' + ex.ans.length + ' valeurs séparées par un point-virgule (;).');
      for (var i = 0; i < it.length; i++) {
        var v = constVal(cleanNum(it[i]));
        if (!close(v, ex.ans[i], ex.tol)) return NO();
      }
      return OK;
    },
    set: function (ex, raw) {
      var s = String(raw).replace(/\s+/g, '');
      if (/^(S=)?(∅|\{\}|vide|aucune|pasdesolution)$/i.test(s)) return ex.ans.length ? NO() : OK;
      var it = listItems(raw).filter(function (t) { return t.trim() !== ''; });
      var got = it.map(function (t) { return constVal(cleanNum(t)); }).sort(function (a, b) { return a - b; });
      var exp = ex.ans.slice().sort(function (a, b) { return a - b; });
      if (got.length !== exp.length) return NO(exp.length ? 'Combien de solutions as-tu trouvées ? Sépare-les par un point-virgule.' : '');
      for (var i = 0; i < exp.length; i++) if (!close(got[i], exp[i], ex.tol)) return NO();
      return OK;
    },
    interval: function (ex, raw) {
      var got = parseIv(raw), exp = ex.ans, i;
      if (got.length !== exp.length) return NO();
      for (i = 0; i < exp.length; i++) {
        var g = got[i], e = exp[i];
        if (!close(g.lo, e.lo, 1e-9) || !close(g.hi, e.hi, 1e-9)) return NO();
        if (isFinite(e.lo) && g.lc !== e.lc) return NO('Regarde les crochets : sont-ils ouverts ou fermés ?');
        if (isFinite(e.hi) && g.hc !== e.hc) return NO('Regarde les crochets : sont-ils ouverts ou fermés ?');
      }
      return OK;
    },
    expr: function (ex, raw) {
      var s = String(raw).trim().replace(/^[A-Za-z]\([A-Za-z,]*\)\s*=\s*/, '').replace(/^[A-Za-z]\s*=\s*/, '');
      var P = parse(s), R = parse(ex.ans), rv = varsOf(R), pv = varsOf(P), i, k, bad = 0, good = 0;
      for (i = 0; i < pv.length; i++) if (rv.indexOf(pv[i]) < 0) return NO();
      var all = rv;
      for (k = 0; k < 8; k++) {
        var env = sample(all, k), a = R.f(env), b = P.f(env);
        if (!isFinite(a) || Math.abs(a) > 1e9) continue;
        good++;
        if (!isFinite(b) || Math.abs(a - b) > 1e-7 * Math.max(1, Math.abs(a))) bad++;
      }
      if (good < 3 || bad) return NO();
      if (ex.form === 'expanded' && /[()]/.test(P.s)) return NO('C’est équivalent, mais il reste des parenthèses : développe et réduis complètement.');
      if (ex.form === 'factored') {
        if (topLevelSum(P.s) || P.s.indexOf('(') < 0) return NO('C’est équivalent, mais ce n’est pas une forme factorisée (un produit).');
      }
      return OK;
    },
    choice: function (ex, raw) { return parseInt(raw, 10) === ex.ans ? OK : NO(); },
    text: function (ex, raw) {
      var norm = function (t) { return String(t).replace(/\u2212/g, '-').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s'"«»’.]/g, ''); };
      var g = norm(raw);
      for (var i = 0; i < ex.ans.length; i++) if (norm(ex.ans[i]) === g) return OK;
      return NO();
    }
  };
  M.check = function (ex, raw) {
    raw = raw == null ? '' : String(raw);
    if (!raw.trim()) return NO('Écris une réponse.');
    if (!chk[ex.kind]) return NO();
    try { return chk[ex.kind](ex, raw); }
    catch (e) { return NO('Réponse non reconnue : vérifie l’écriture (fraction a/b, point-virgule entre deux valeurs, √ pour une racine).'); }
  };
  M.parseIv = parseIv;

  /* ---------- fabrique d'exercices ---------- */
  var X = M.X = {};
  function ext(e, o) { if (o) for (var k in o) e[k] = o[k]; return e; }
  X.num = function (q, v, sol, o) { return ext({ q: q, kind: 'num', ans: v, show: M.n(v), sol: sol }, o); };
  X.frac = function (q, f, sol, o) { return ext({ q: q, kind: 'frac', ans: f, show: M.fq(f), sol: sol }, o); };
  X.nums = function (q, arr, sol, o) { return ext({ q: q, kind: 'nums', ans: arr, show: '(' + arr.map(M.n).join(' ; ') + ')', sol: sol }, o); };
  X.set = function (q, arr, sol, o) {
    return ext({ q: q, kind: 'set', ans: arr, show: arr.length ? 'S = {' + arr.map(M.n).join(' ; ') + '}' : 'S = ∅', sol: sol }, o);
  };
  X.ivl = function (q, parts, sol, o) { return ext({ q: q, kind: 'interval', ans: parts, show: M.ivStr(parts), sol: sol }, o); };
  X.expr = function (q, ref, show, sol, o) { return ext({ q: q, kind: 'expr', ans: ref, show: show, sol: sol }, o); };
  X.text = function (q, list, show, sol, o) { return ext({ q: q, kind: 'text', ans: list, show: show, sol: sol }, o); };
  X.open = function (q, show, sol, o) { return ext({ q: q, kind: 'open', show: show, sol: sol }, o); };
  /* QCM : bonne réponse + mauvaises, mélangées */
  X.pick = function (R, q, good, bad, sol, o) {
    var all = R.shuffle([good].concat(bad));
    return ext({ q: q, kind: 'choice', opts: all, ans: all.indexOf(good), show: good, sol: sol }, o);
  };
  X.vf = function (R, q, truth, sol, o) {
    return ext({ q: q, kind: 'choice', opts: ['Vrai', 'Faux'], ans: truth ? 0 : 1, show: truth ? 'Vrai' : 'Faux', sol: sol }, o);
  };

  /* ---------- registre des générateurs ---------- */
  M.def = function (id, chapter, fn) {
    if (M.G[id]) throw new Error('générateur en double : ' + id);
    M.G[id] = { id: id, ch: chapter, fn: fn }; M.ORDER.push(id);
  };
  /* Construit un exercice : identifiant, difficulté 1..3, graine. */
  M.build = function (id, lvl, seed) {
    var g = M.G[id]; if (!g) throw new Error('générateur inconnu : ' + id);
    var R = new Rng(seed + '|' + id + '|' + lvl), ex = g.fn(R, lvl || 1);
    ex.gen = id; ex.ch = g.ch; ex.lvl = lvl || 1;
    return ex;
  };
  return M;
})();
if (typeof module !== 'undefined') module.exports = C2;
