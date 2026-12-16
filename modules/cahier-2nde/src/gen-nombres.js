/* Générateurs · Nombres et calculs (fractions, puissances, racines, ensembles, intervalles, valeur absolue, pourcentages).
   Chaque réponse est calculée par le code ; la difficulté d = 1, 2 ou 3. */
(function (M) {
  'use strict';
  var X = M.X, n = M.n, par = M.par, Q = M.Q, def = M.def, fq = M.fq, fr = M.fr, fp = M.fp, fh = M.fh, pw = M.pw, IV = M.IV, INF = Infinity;
  var CH = 'Nombres et calculs', CP = 'Pourcentages et proportions';

  /* racine simplifiée : k = a²·b avec b sans facteur carré */
  function simpRad(k) {
    var a = 1, b = k, f;
    for (f = Math.floor(Math.sqrt(k)); f >= 2; f--) if (k % (f * f) === 0) { a = f; b = k / (f * f); break; }
    return { a: a, b: b };
  }
  M.simpRad = simpRad;
  /* écriture a√b ; pour b = 1 : entier */
  M.radStr = function (a, b) { return b === 1 ? n(a) : (a === 1 ? '' : n(a)) + '√' + b; };
  M.radOf = function (k) { var s = simpRad(k); return M.radStr(s.a, s.b); };
  var sq = function (x) { return x * x; };

  /* ---------- fractions ---------- */
  def('frac_add', CH, function (R, d) {
    var b1 = R.i(2, d > 1 ? 9 : 6), b2 = R.i(2, d > 1 ? 12 : 8), a1 = R.nz(-6, 9), a2 = R.nz(-6, 9), sub = R.b();
    var x = Q(a1, b1), y = Q(a2, b2), r = sub ? M.qsub(x, y) : M.qadd(x, y), L = M.lcm(x.d, y.d);
    return X.frac('Calculer ' + fr(a1, b1) + (sub ? ' − ' : ' + ') + fp(a2, b2) + '. Donner le résultat sous forme de fraction irréductible.', r,
      'Dénominateur commun ' + L + ' : ' + fr(x.n * L / x.d, L) + (sub ? ' − ' : ' + ') + fp(y.n * L / y.d, L) + ' = ' + fr(sub ? x.n * L / x.d - y.n * L / y.d : x.n * L / x.d + y.n * L / y.d, L) + ' = ' + fq(r) + '.');
  });

  def('frac_mul_div', CH, function (R, d) {
    var a = R.nz(-9, 9), b = R.i(2, 9), c = R.nz(-9, 9), e = R.i(2, 9), dv = d > 1 && R.b();
    var x = Q(a, b), y = Q(c, e), r = dv ? M.qdiv(x, y) : M.qmul(x, y);
    return X.frac('Calculer ' + fr(a, b) + (dv ? ' ÷ ' : ' × ') + fp(c, e) + '. Donner la fraction irréductible.', r,
      dv ? 'Diviser par une fraction, c’est multiplier par son inverse : ' + fr(a, b) + ' × ' + fp(e, c) + ' = ' + fq(r) + '.'
         : 'On multiplie les numérateurs entre eux et les dénominateurs entre eux : ' + fr(a * c, b * e) + ' = ' + fq(r) + '.');
  });

  def('frac_expr', CH, function (R, d) {
    var a = R.nz(-5, 7), b = R.i(2, 6), c = R.nz(-5, 7), e = R.i(2, 6), f = R.nz(-5, 7), g = R.i(2, 6);
    var x = Q(a, b), y = Q(c, e), z = Q(f, g), r, q, s;
    if (d === 1) {
      r = M.qadd(x, M.qmul(y, z));
      q = fr(a, b) + ' + ' + fp(c, e) + ' × ' + fp(f, g);
      s = 'La multiplication est prioritaire : ' + fp(c, e) + ' × ' + fp(f, g) + ' = ' + fq(M.qmul(y, z)) + ' ; puis ' + fq(x) + ' + ' + (M.qmul(y, z).n < 0 ? '(' + fq(M.qmul(y, z)) + ')' : fq(M.qmul(y, z))) + ' = ' + fq(r) + '.';
    } else {
      if (M.qsub(x, y).n === 0) return M.build('frac_expr', d, 'retry' + a + b + c + e);
      r = M.qdiv(M.qsub(x, y), z);
      q = '(' + fr(a, b) + ' − ' + fp(c, e) + ') ÷ ' + fp(f, g);
      s = 'Parenthèses d’abord : ' + fq(x) + ' − ' + (y.n < 0 ? '(' + fq(y) + ')' : fq(y)) + ' = ' + fq(M.qsub(x, y)) + ' ; puis on divise : ' + fq(M.qsub(x, y)) + ' × ' + fp(z.d, z.n) + ' = ' + fq(r) + '.';
    }
    return X.frac('Calculer ' + q + ' et donner la fraction irréductible.', r, s);
  });

  def('frac_irred', CH, function (R, d) {
    var g = d === 1 ? R.i(2, 6) : R.i(6, 24), p = R.i(2, 12), q = R.i(2, 13);
    while (M.gcd(p, q) !== 1 || p === q) { p = R.i(2, 12); q = R.i(2, 13); }
    var N = p * g, D = q * g, r = Q(N, D);
    return X.frac('Rendre irréductible la fraction ' + fh(N, D) + '.', r, 'PGCD(' + N + ' ; ' + D + ') = ' + g + ' donc ' + fh(N, D) + ' = ' + fh(N + ' ÷ ' + g, D + ' ÷ ' + g) + ' = ' + fq(r) + '.');
  });

  def('pgcd', CH, function (R, d) {
    var g = R.i(2, d > 1 ? 18 : 9), p = R.i(2, 14), q = R.i(2, 14);
    while (M.gcd(p, q) !== 1 || p === q) { p = R.i(2, 14); q = R.i(2, 14); }
    var a = g * Math.max(p, q), b = g * Math.min(p, q), x = a, y = b, steps = [], t;
    while (y) { steps.push(x + ' = ' + y + ' × ' + Math.floor(x / y) + ' + ' + (x % y)); t = x % y; x = y; y = t; }
    return X.num('Calculer le PGCD de ' + n(a) + ' et ' + n(b) + '.', g, 'Algorithme d’Euclide : ' + steps.join(' ; ') + '. Le dernier reste non nul est ' + g + '.');
  });

  def('prio_ops', CH, function (R, d) {
    var a = R.nz(-9, 9), b = R.nz(-6, 6), c = R.nz(-6, 6), e = R.nz(-9, 9), q, v, s;
    if (d === 1) {
      v = a + b * c - e; q = n(a) + ' + ' + par(b) + ' × ' + par(c) + ' − ' + par(e);
      s = 'Priorité à la multiplication : ' + par(b) + ' × ' + par(c) + ' = ' + n(b * c) + ' ; puis ' + n(a) + ' + ' + par(b * c) + ' − ' + par(e) + ' = ' + n(v) + '.';
    } else if (d === 2) {
      v = a - b * sq(c - e); q = n(a) + ' − ' + par(b) + ' × (' + n(c) + ' − ' + par(e) + ')²';
      s = 'Parenthèse : ' + n(c) + ' − ' + par(e) + ' = ' + n(c - e) + ' ; puissance : ' + par(c - e) + '² = ' + n(sq(c - e)) + ' ; produit : ' + par(b) + ' × ' + n(sq(c - e)) + ' = ' + n(b * sq(c - e)) + ' ; enfin ' + n(a) + ' − ' + par(b * sq(c - e)) + ' = ' + n(v) + '.';
    } else {
      var k = R.nz(2, 5);
      v = sq(a - b) - k * (c - e); q = '(' + n(a) + ' − ' + par(b) + ')² − ' + k + ' × (' + n(c) + ' − ' + par(e) + ')';
      s = '(' + n(a - b) + ')² = ' + n(sq(a - b)) + ' ; ' + k + ' × ' + par(c - e) + ' = ' + n(k * (c - e)) + ' ; résultat : ' + n(sq(a - b)) + ' − ' + par(k * (c - e)) + ' = ' + n(v) + '.';
    }
    return X.num('Calculer : ' + q + '.', v, s);
  });

  /* ---------- puissances ---------- */
  def('pow_rules', CH, function (R, d) {
    var B = R.p([2, 3, 5, 10, 7]), lo = d === 3 ? -6 : 1, a = R.i(lo, 9), b = R.i(lo, 9), c = R.i(lo, 9);
    if (a === 0) a = 2; if (b === 0) b = 3; if (c === 0) c = 1;
    var v = R.i(0, d === 1 ? 1 : 3), q, r, s;
    if (v === 0) { q = pw(B, a) + ' × ' + pw(B, b); r = a + b; s = 'a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup> : ' + n(a) + ' + ' + par(b) + ' = ' + n(r) + '.'; }
    else if (v === 1) { q = fh(pw(B, a), pw(B, b)); r = a - b; s = 'a<sup>m</sup> ÷ a<sup>n</sup> = a<sup>m−n</sup> : ' + n(a) + ' − ' + par(b) + ' = ' + n(r) + '.'; }
    else if (v === 2) { q = '(' + pw(B, a) + ')<sup>' + n(b) + '</sup>'; r = a * b; s = '(a<sup>m</sup>)<sup>n</sup> = a<sup>m×n</sup> : ' + n(a) + ' × ' + par(b) + ' = ' + n(r) + '.'; }
    else { q = fh(pw(B, a) + ' × ' + pw(B, b), pw(B, c)); r = a + b - c; s = 'On additionne au numérateur : ' + n(a + b) + ', puis on soustrait : ' + n(a + b) + ' − ' + par(c) + ' = ' + n(r) + '.'; }
    return X.num('Écrire ' + q + ' sous la forme ' + B + '<sup>n</sup>. Quelle est la valeur de n ?', r, s);
  });

  def('pow10_sci', CH, function (R, d) {
    var q, m, e, s;
    if (d === 1) {
      var digs = R.i(11, 99), k = R.i(-7, 7); if (k === 0) k = 4;
      var val = digs * Math.pow(10, k - 1);              /* m,e,...  = digs/10 × 10^k */
      var txt = k > 0 ? n(Math.round(digs * Math.pow(10, k - 1))) : (digs / 10 * Math.pow(10, k)).toFixed(Math.max(0, 1 - k)).replace('.', ',');
      m = digs / 10; e = k; q = 'Écrire le nombre ' + txt + ' en notation scientifique a × 10<sup>n</sup> (1 ≤ a < 10). Donner (a ; n).';
      s = txt + ' = ' + n(m) + ' × 10<sup>' + n(e) + '</sup>.';
    } else {
      var a1 = R.i(12, 95) / 10, a2 = R.i(12, 95) / 10, e1 = R.i(-6, 6), e2 = R.i(-6, 6);
      var mul = d === 2 || R.b();
      var mm = mul ? a1 * a2 : a1 / a2, ee = mul ? e1 + e2 : e1 - e2;
      mm = Math.round(mm * 1e6) / 1e6;
      while (mm >= 10) { mm = Math.round(mm / 10 * 1e6) / 1e6; ee++; }
      while (mm < 1) { mm = Math.round(mm * 10 * 1e6) / 1e6; ee--; }
      m = mm; e = ee;
      q = 'Écrire en notation scientifique le nombre (' + n(a1) + ' × 10<sup>' + n(e1) + '</sup>)' + (mul ? ' × ' : ' ÷ ') + '(' + n(a2) + ' × 10<sup>' + n(e2) + '</sup>), avec a arrondi au centième si nécessaire. Donner (a ; n).';
      s = 'On traite séparément les mantisses (' + n(a1) + (mul ? ' × ' : ' ÷ ') + n(a2) + ' ≈ ' + n(Math.round((mul ? a1 * a2 : a1 / a2) * 100) / 100) + ') et les puissances de 10 (' + n(e1) + (mul ? ' + ' : ' − ') + par(e2) + ' = ' + n(mul ? e1 + e2 : e1 - e2) + '), puis on ajuste pour que a soit dans [1 ; 10[ : a ≈ ' + n(Math.round(m * 100) / 100) + ', n = ' + n(e) + '.';
      m = Math.round(m * 100) / 100;
      var e2x = X.nums(q, [m, e], s, { tol: 0.0051 });
      e2x.show = '(' + n(m) + ' ; ' + n(e) + ')';
      return e2x;
    }
    return X.nums(q, [m, e], s);
  });

  def('rounding', CH, function (R, d) {
    var N = R.i(100000, 999999), v = N / 1e5, k = R.i(0, 3), trunc = d > 1 && R.b();
    var f = Math.pow(10, 5 - k), r = (trunc ? Math.floor(N / f) : Math.floor(N / f + 0.5)) / Math.pow(10, k);
    var noms = ['à l’unité', 'au dixième', 'au centième', 'au millième'];
    return X.num((trunc ? 'Donner la valeur approchée par défaut (troncature) de ' : 'Arrondir ') + n(v) + ' ' + noms[k] + '.', r,
      'On regarde le chiffre suivant : ' + n(v) + (trunc ? ' → on coupe sans arrondir : ' : ' → ') + n(r) + '.');
  });

  /* ---------- racines carrées ---------- */
  def('sqrt_simplify', CH, function (R, d) {
    var m = R.p([2, 3, 5, 6, 7, 10, 11]), k = R.i(2, d > 1 ? 9 : 5), r = k * k * m;
    return X.num('Écrire √' + r + ' sous la forme a√b, avec b entier le plus petit possible.', k * Math.sqrt(m),
      r + ' = ' + k * k + ' × ' + m + ' = ' + k + '² × ' + m + ' donc √' + r + ' = ' + k + '√' + m + '.', { form: 'radical', exact: true, show: k + '√' + m });
  });

  def('sqrt_ops', CH, function (R, d) {
    var m = R.p([2, 3, 5, 7]), a, b, c, v, q, s, o;
    if (d === 1) {
      a = R.i(2, 9); b = R.i(1, a - 1); var plus = R.b();
      v = (plus ? a + b : a - b); q = a + '√' + m + (plus ? ' + ' : ' − ') + (b === 1 ? '' : b) + '√' + m;
      s = 'On factorise √' + m + ' : (' + a + (plus ? ' + ' : ' − ') + b + ')√' + m + ' = ' + v + '√' + m + '.';
      o = { form: 'radical', exact: true, show: M.radStr(v, m) };
      return X.num('Simplifier ' + q + '.', v * Math.sqrt(m), s, o);
    }
    if (d === 2) {
      var k1 = R.i(2, 4), k2 = R.i(2, 5); c = R.i(1, 3);
      v = k1 + k2 - c; if (v <= 0) { c = 1; v = k1 + k2 - c; }
      q = '√' + (k1 * k1 * m) + ' + √' + (k2 * k2 * m) + (c === 1 ? ' − ' : ' − ' + c) + '√' + m;
      s = '√' + (k1 * k1 * m) + ' = ' + k1 + '√' + m + ' et √' + (k2 * k2 * m) + ' = ' + k2 + '√' + m + ' donc la somme vaut (' + k1 + ' + ' + k2 + ' − ' + c + ')√' + m + ' = ' + v + '√' + m + '.';
      return X.num('Écrire ' + q + ' sous la forme a√b.', v * Math.sqrt(m), s, { form: 'radical', exact: true, show: M.radStr(v, m) });
    }
    a = R.i(1, 5); b = R.i(1, 4);
    if (R.b()) {
      v = a * a - m; q = '(' + a + ' + √' + m + ')(' + a + ' − √' + m + ')';
      return X.num('Calculer ' + q + '.', v, 'Identité remarquable (A + B)(A − B) = A² − B² : ' + a + '² − (√' + m + ')² = ' + a * a + ' − ' + m + ' = ' + v + '.');
    }
    var p0 = a * a + b * b * m, p1 = 2 * a * b;
    q = '(' + a + ' + ' + (b === 1 ? '' : b) + '√' + m + ')²';
    return X.num('Développer et simplifier ' + q + ' (réponse de la forme p + q√' + m + ').', p0 + p1 * Math.sqrt(m),
      '(A + B)² = A² + 2AB + B² : ' + a * a + ' + ' + 2 * a * b + '√' + m + ' + ' + b * b + ' × ' + m + ' = ' + p0 + ' + ' + p1 + '√' + m + '.', { form: 'radical', exact: true, show: p0 + ' + ' + p1 + '√' + m });
  });

  def('rationalize', CH, function (R, d) {
    var m = R.p([2, 3, 5, 7]), k = R.i(2, 9), b = d === 1 ? 1 : R.i(2, 4);
    while (k % m === 0) k = R.i(2, 9);
    var g = M.gcd(k, b * m), nn = k / g, dd = b * m / g;
    var q = fh(k, (b === 1 ? '' : b) + '√' + m);
    return X.num('Écrire ' + q + ' sans radical au dénominateur.', k / (b * Math.sqrt(m)),
      'On multiplie le numérateur et le dénominateur par √' + m + ' : ' + fh(k + '√' + m, (b === 1 ? '' : b) + '√' + m + ' × √' + m) + ' = ' + fh(k + '√' + m, b * m) + (g > 1 ? ' = ' + fh((nn === 1 ? '' : nn) + '√' + m, dd) : '') + '.',
      { form: 'rationalized', exact: true, show: dd === 1 ? (nn === 1 ? '' : nn) + '√' + m : fh((nn === 1 ? '' : nn) + '√' + m, dd) });
  });

  def('compare_nums', CH, function (R, d) {
    var a, p, q, x, y, hx, hy, s;
    if (d === 1) { a = R.i(3, 60); p = R.i(2, 8); while (a === p * p) a = R.i(3, 60); x = Math.sqrt(a); y = p; hx = '√' + a; hy = String(p); s = a + ' et ' + p + '² = ' + p * p + ' : comme ' + (a < p * p ? a + ' < ' + p * p : a + ' > ' + p * p) + ', √' + a + (a < p * p ? ' < ' : ' > ') + p + '.'; }
    else {
      q = R.i(2, 7); p = R.i(q + 1, 4 * q); a = R.i(2, 40);
      while (Math.abs(a * q * q - p * p) < 3 || M.gcd(p, q) !== 1) { a = R.i(2, 40); p = R.i(q + 1, 4 * q); }
      x = Math.sqrt(a); y = p / q; hx = '√' + a; hy = fh(p, q);
      s = 'Les deux nombres sont positifs, on compare leurs carrés : ' + a + ' et ' + fh(p + '²', q + '²') + ' = ' + fh(p * p, q * q) + ' ; ' + a + ' = ' + fh(a * q * q, q * q) + ' ' + (a * q * q < p * p ? '<' : '>') + ' ' + fh(p * p, q * q) + '.';
    }
    var rel = x < y ? '<' : '>';
    return X.pick(R, 'Comparer ' + hx + ' et ' + hy + '. Quelle relation est vraie ?', rel === '<' ? hx + ' < ' + hy : hx + ' > ' + hy, [rel === '<' ? hx + ' > ' + hy : hx + ' < ' + hy, hx + ' = ' + hy], s);
  });

  /* ---------- ensembles de nombres ---------- */
  var SETS = ['ℕ (entiers naturels)', 'ℤ (entiers relatifs)', 'D (décimaux)', 'ℚ (rationnels)', 'ℝ (réels)'];
  var POOL = [
    ['7', 0, '7 est un entier positif.'], ['√49', 0, '√49 = 7.'], ['12/4', 0, '12/4 = 3.'], ['2 × 5', 0, 'Le produit vaut 10.'],
    ['−4', 1, '−4 est entier mais négatif.'], ['−10/5', 1, '−10/5 = −2.'], ['−√36', 1, '−√36 = −6.'], ['0 − 9', 1, 'Le résultat est −9.'],
    ['2,35', 2, '2,35 = 235/100 : écriture décimale finie.'], ['7/4', 2, '7/4 = 1,75 : décimal.'], ['−0,5', 2, '−0,5 = −1/2 : décimal.'], ['3/8', 2, '3/8 = 0,375 : décimal.'], ['1/5', 2, '1/5 = 0,2 : décimal.'], ['−5/2', 2, '−5/2 = −2,5 : décimal.'],
    ['1/3', 3, '1/3 = 0,333… : développement décimal infini ; c’est un quotient d’entiers.'], ['−4/7', 3, '−4/7 est un quotient d’entiers non décimal (7 ne divise aucune puissance de 10).'], ['2/9', 3, '2/9 = 0,222… n’est pas décimal.'], ['22/7', 3, '22/7 est un quotient d’entiers non décimal.'],
    ['√2', 4, '√2 est irrationnel.'], ['π', 4, 'π est irrationnel.'], ['√3 + 1', 4, '√3 est irrationnel, donc √3 + 1 aussi.'], ['√5', 4, '√5 est irrationnel.'], ['2π', 4, '2π est irrationnel.']
  ];
  def('nb_ensemble', CH, function (R, d) {
    var cls = R.i(0, 4), items = POOL.filter(function (p) { return p[1] === cls; });
    if (d === 1) items = items.filter(function (p) { return !/√49|12\/4|−10\/5|−√36|0 − 9|2 × 5/.test(p[0]); }) .length ? items.filter(function (p) { return !/√49|12\/4|−10\/5|−√36|0 − 9|2 × 5/.test(p[0]); }) : items;
    var it = R.p(items);
    return { q: 'Quel est le plus petit ensemble de nombres (parmi ℕ ⊂ ℤ ⊂ D ⊂ ℚ ⊂ ℝ) auquel appartient <b>' + it[0].replace('/', ' / ') + '</b> ?', kind: 'choice', opts: SETS, ans: it[1], show: SETS[it[1]], sol: it[2] };
  });

  /* ---------- intervalles ---------- */
  function ineqText(lo, hi, lc, hc) { return n(lo) + (lc ? ' ≤ ' : ' < ') + 'x' + (hc ? ' ≤ ' : ' < ') + n(hi); }
  def('interval_from_ineq', CH, function (R, d) {
    var a = R.i(-9, 5), b = a + R.i(2, 9), lc = R.b(), hc = R.b(), t = d === 1 ? R.i(0, 2) : R.i(0, 4), q, parts, s;
    if (t === 0) { q = ineqText(a, b, lc, hc); parts = [IV(a, b, lc, hc)]; }
    else if (t === 1) { var c1 = R.b(); q = 'x ' + (c1 ? '≥' : '>') + ' ' + n(a); parts = [IV(a, INF, c1, false)]; }
    else if (t === 2) { var c2 = R.b(); q = 'x ' + (c2 ? '≤' : '<') + ' ' + n(b); parts = [IV(-INF, b, false, c2)]; }
    else if (t === 3) { var c3 = R.b(), c4 = R.b(); q = 'x ' + (c3 ? '≤' : '<') + ' ' + n(a) + ' ou x ' + (c4 ? '≥' : '>') + ' ' + n(b); parts = [IV(-INF, a, false, c3), IV(b, INF, c4, false)]; }
    else { q = n(a) + ' < x ≤ ' + n(b) + ' ou x > ' + n(b + 3); parts = [IV(a, b, false, true), IV(b + 3, INF, false, false)]; }
    s = 'Un crochet tourné vers le nombre signifie que la borne est comprise (inégalité large) ; tourné vers l’extérieur, elle est exclue. ∞ est toujours exclu. Réponse : ' + M.ivStr(parts) + '.';
    return X.ivl('Écrire sous forme d’intervalle (ou de réunion d’intervalles) l’ensemble des réels x tels que : <b>' + q + '</b>.', parts, s);
  });

  function inter(A, B) {
    var lo = Math.max(A.lo, B.lo), hi = Math.min(A.hi, B.hi);
    var lc = A.lo === B.lo ? A.lc && B.lc : (A.lo > B.lo ? A.lc : B.lc);
    var hc = A.hi === B.hi ? A.hc && B.hc : (A.hi < B.hi ? A.hc : B.hc);
    if (lo > hi || (lo === hi && !(lc && hc))) return null;
    return IV(lo, hi, lc, hc);
  }
  function union(A, B) {
    if (A.lo > B.lo) { var t = A; A = B; B = t; }
    if (B.lo < A.hi || (B.lo === A.hi && (A.hc || B.lc))) {
      var hi = Math.max(A.hi, B.hi), hc = A.hi === B.hi ? A.hc || B.hc : (A.hi > B.hi ? A.hc : B.hc);
      return [IV(A.lo, hi, A.lc, hc)];
    }
    return [A, B];
  }
  function ivName(p) { return (p.lc ? '[' : ']') + p.slo + ' ; ' + p.shi + (p.hc ? ']' : '['); }
  def('interval_ops', CH, function (R, d) {
    var a = R.i(-8, 2), b = a + R.i(3, 8), c = R.i(a - 2, b - 1), e = c + R.i(3, 8);
    var A = IV(a, b, R.b(), R.b()), B = IV(c, e, R.b(), R.b()), isInter = R.b(), parts, s;
    if (isInter) { var r = inter(A, B); parts = r ? [r] : []; s = 'Les éléments communs aux deux intervalles : ' + M.ivStr(parts) + '.'; }
    else { parts = union(A, B); s = 'La réunion regroupe tous les réels de l’un ou de l’autre : ' + M.ivStr(parts) + '.'; }
    return X.ivl('Soit I = ' + ivName(A) + ' et J = ' + ivName(B) + '. Déterminer ' + (isInter ? 'I ∩ J' : 'I ∪ J') + ' (écrire ∅ si l’ensemble est vide).', parts, s);
  });

  def('abs_value', CH, function (R, d) {
    var a = R.nz(-9, 9), b = R.nz(-9, 9), c = R.nz(-6, 6), v, q, s;
    if (d === 1) { v = Math.abs(a) + Math.abs(b - c); q = '|' + n(a) + '| + |' + n(b) + ' − ' + par(c) + '|'; s = '|' + n(a) + '| = ' + Math.abs(a) + ' et |' + n(b - c) + '| = ' + Math.abs(b - c) + ' donc la somme vaut ' + v + '.'; }
    else if (d === 2) { v = Math.abs(a) * Math.abs(b) - Math.abs(c - a); q = '|' + n(a) + '| × |' + n(b) + '| − |' + n(c) + ' − ' + par(a) + '|'; s = Math.abs(a) + ' × ' + Math.abs(b) + ' − |' + n(c - a) + '| = ' + Math.abs(a * b) + ' − ' + Math.abs(c - a) + ' = ' + v + '.'; }
    else {
      var r = R.p([5, 7, 10, 11, 13, 17, 19, 20, 21, 22, 23, 26, 27, 29]), k = Math.floor(Math.sqrt(r)), rv = Math.sqrt(r);
      v = Math.abs(rv - (k + 1)) - Math.abs(rv - k);
      q = '|√' + r + ' − ' + (k + 1) + '| − |√' + r + ' − ' + k + '|';
      s = k + ' < √' + r + ' < ' + (k + 1) + ' car ' + k * k + ' < ' + r + ' < ' + (k + 1) * (k + 1) + '. Donc |√' + r + ' − ' + (k + 1) + '| = ' + (k + 1) + ' − √' + r + ' et |√' + r + ' − ' + k + '| = √' + r + ' − ' + k + '. Différence : ' + (2 * k + 1) + ' − 2√' + r + '.';
      return X.num('Calculer ' + q + ' (donner la valeur exacte, par exemple sous la forme a − b√c).', v, s, { exact: true, show: (2 * k + 1) + ' − 2√' + r });
    }
    return X.num('Calculer ' + q + '.', v, s);
  });

  def('abs_eq', CH, function (R, d) {
    var a = R.nz(-9, 9), r = d === 1 ? R.i(1, 8) : R.p([R.i(1, 9), R.i(1, 9), 0, -R.i(1, 4)]), sol, s;
    sol = r > 0 ? [a - r, a + r] : r === 0 ? [a] : [];
    s = '|x ' + (a > 0 ? '−' : '+') + ' ' + Math.abs(a) + '| = ' + n(r) + ' signifie que la distance entre x et ' + n(a) + ' vaut ' + n(r) + '. ' + (r > 0 ? 'Donc x = ' + n(a) + ' − ' + r + ' = ' + n(a - r) + ' ou x = ' + n(a) + ' + ' + r + ' = ' + n(a + r) + '.' : r === 0 ? 'Une distance nulle : x = ' + n(a) + '.' : 'Une valeur absolue n’est jamais négative : aucune solution.');
    return X.set('Résoudre dans ℝ : |x ' + (a > 0 ? '−' : '+') + ' ' + Math.abs(a) + '| = ' + n(r) + '. (Écrire ∅ s’il n’y a pas de solution.)', sol, s);
  });

  def('abs_ineq', CH, function (R, d) {
    var a = R.nz(-8, 8), r = R.i(1, 7), t = d === 1 ? 0 : R.i(0, 3), parts, sym, s, inner = '|x ' + (a > 0 ? '−' : '+') + ' ' + Math.abs(a) + '|';
    if (t === 0) { parts = [IV(a - r, a + r, true, true)]; sym = '≤'; }
    else if (t === 1) { parts = [IV(a - r, a + r, false, false)]; sym = '<'; }
    else if (t === 2) { parts = [IV(-INF, a - r, false, true), IV(a + r, INF, true, false)]; sym = '≥'; }
    else { parts = [IV(-INF, a - r, false, false), IV(a + r, INF, false, false)]; sym = '>'; }
    s = inner + ' ' + sym + ' ' + r + ' : la distance de x à ' + n(a) + ' est ' + (t < 2 ? 'inférieure' : 'supérieure') + ' à ' + r + ', donc x est ' + (t < 2 ? 'entre ' + n(a - r) + ' et ' + n(a + r) : 'à l’extérieur de ]' + n(a - r) + ' ; ' + n(a + r) + '[') + '. Réponse : ' + M.ivStr(parts) + '.';
    return X.ivl('Résoudre dans ℝ : ' + inner + ' ' + sym + ' ' + r + '. Donner l’ensemble des solutions sous forme d’intervalle(s).', parts, s);
  });

  def('bounds_ops', CH, function (R, d) {
    var a = R.i(-6, 2), b = a + R.i(2, 6), c = R.i(-4, 3), e = c + R.i(2, 5), strict = R.b();
    var p = R.nz(-3, 3), qq = d === 1 ? 0 : R.nz(-3, 3), r = R.i(-4, 4);
    var lo = Math.min(p * a, p * b) + (qq ? Math.min(qq * c, qq * e) : 0) + r, hi = Math.max(p * a, p * b) + (qq ? Math.max(qq * c, qq * e) : 0) + r;
    var expr = M.poly([r, 0], 'x'); var terms = (p === 1 ? '' : p === -1 ? '−' : p) + 'x' + (qq ? (qq < 0 ? ' − ' : ' + ') + (Math.abs(qq) === 1 ? '' : Math.abs(qq)) + 'y' : '') + (r ? M.sg(r) : '');
    var op = strict ? '<' : '≤';
    var q = 'On sait que ' + n(a) + ' ' + op + ' x ' + op + ' ' + n(b) + (qq ? ' et ' + n(c) + ' ' + op + ' y ' + op + ' ' + n(e) : '') + '. Donner le meilleur encadrement de z = ' + terms + '.';
    var s = (p < 0 ? 'Multiplier par ' + p + ' (négatif) renverse les inégalités. ' : '') + 'Pour ' + (p === 1 ? 'x' : p + 'x') + ' : ' + n(Math.min(p * a, p * b)) + ' ' + op + ' ' + (p === 1 ? 'x' : p + 'x') + ' ' + op + ' ' + n(Math.max(p * a, p * b)) + (qq ? '. Pour ' + qq + 'y : ' + n(Math.min(qq * c, qq * e)) + ' ' + op + ' ' + qq + 'y ' + op + ' ' + n(Math.max(qq * c, qq * e)) + '. On additionne membre à membre' + (r ? ' puis on ajoute ' + n(r) : '') : (r ? ', puis on ajoute ' + n(r) : '')) + ' : ' + n(lo) + ' ' + op + ' z ' + op + ' ' + n(hi) + '.';
    return X.ivl(q + ' (Réponse sous forme d’intervalle.)', [IV(lo, hi, !strict, !strict)], s);
  });

  /* ---------- pourcentages ---------- */
  def('pct_of', CP, function (R, d) {
    var t, v, q, s, k;
    if (d === 1) { t = R.p([5, 10, 15, 20, 25, 30, 40, 60, 75]); k = R.i(4, 40) * 20; v = t * k / 100; q = 'Calculer ' + t + ' % de ' + n(k) + '.'; s = n(k) + ' × ' + fh(t, 100) + ' = ' + n(v) + '.'; }
    else if (d === 2) { var tot = R.p([20, 25, 40, 50, 80, 120, 200]), part = R.i(1, tot - 1); v = Math.round(part / tot * 1000) / 10; q = 'Dans un groupe de ' + tot + ' élèves, ' + part + ' pratiquent la natation. Quel pourcentage cela représente-t-il ? (arrondir au dixième si besoin)'; s = fh(part, tot) + ' × 100 = ' + n(v) + ' %.'; return X.num(q, v, s, { tol: 0.0501 }); }
    else { t = R.p([5, 10, 20, 25]); var p0 = R.i(2, 30) * 20, sign = R.b(); var p1 = p0 * (1 + (sign ? t : -t) / 100); v = p0; q = 'Après une ' + (sign ? 'hausse' : 'baisse') + ' de ' + t + ' %, un article coûte ' + n(p1) + ' €. Quel était son prix initial (en €) ?'; s = 'Coefficient multiplicateur : ' + n(1 + (sign ? t : -t) / 100) + '. Prix initial = ' + n(p1) + ' ÷ ' + n(1 + (sign ? t : -t) / 100) + ' = ' + n(p0) + ' €.'; }
    return X.num(q, v, s);
  });

  def('pct_evolution', CP, function (R, d) {
    var v0, v1, tries = 0;
    do { v0 = R.p([20, 25, 40, 50, 80, 120, 125, 200, 250, 400]); v1 = Math.round(v0 * (1 + R.nz(-60, 90) / 100)); tries++; }
    while ((v1 === v0 || v1 <= 0 || Math.round((v1 - v0) / v0 * 1000) !== (v1 - v0) / v0 * 1000) && tries < 200);
    var t = Math.round((v1 - v0) / v0 * 1000) / 10, cm = v1 / v0;
    return X.num('Une grandeur passe de ' + n(v0) + ' à ' + n(v1) + '. Quel est le taux d’évolution en pourcentage ?', t,
      'Taux = (valeur finale − valeur initiale) ÷ valeur initiale = ' + fh(n(v1) + ' − ' + n(v0), n(v0)) + ' = ' + n(Math.round((v1 - v0) / v0 * 10000) / 10000) + ' soit ' + n(t) + ' % (' + (t > 0 ? 'hausse' : 'baisse') + ').', { tol: 0.0501 });
  });

  def('pct_successive', CP, function (R, d) {
    var t1 = R.p([10, 20, 25, 30, 40, 50]), t2 = R.p([10, 20, 25, 30, 40, 50]), s1 = R.b(), s2 = R.b();
    var c1 = 1 + (s1 ? t1 : -t1) / 100, c2 = 1 + (s2 ? t2 : -t2) / 100, g = Math.round((c1 * c2 - 1) * 10000) / 100;
    return X.num('Un prix subit une ' + (s1 ? 'hausse' : 'baisse') + ' de ' + t1 + ' % puis une ' + (s2 ? 'hausse' : 'baisse') + ' de ' + t2 + ' %. Quel est le taux d’évolution global, en % ? (arrondir au centième si besoin)', g,
      'Coefficients : ' + n(c1) + ' × ' + n(c2) + ' = ' + n(Math.round(c1 * c2 * 10000) / 10000) + ' ; taux global = ' + n(Math.round(c1 * c2 * 10000) / 10000) + ' − 1 = ' + n(g / 100) + ' soit ' + n(g) + ' %. Les taux ne s’additionnent pas !', { tol: 0.0051 });
  });

  def('pct_reciprocal', CP, function (R, d) {
    var t = R.p([10, 20, 25, 40, 50]), dec = R.b();
    var c = dec ? 1 - t / 100 : 1 + t / 100, rec = Math.round((1 / c - 1) * 1000) / 10;
    return X.num('Un prix a ' + (dec ? 'baissé' : 'augmenté') + ' de ' + t + ' %. Quelle évolution, en %, le ramène à son prix de départ ? (arrondir au dixième si besoin)', rec,
      'Coefficient aller : ' + n(c) + '. Le coefficient retour est son inverse 1 ÷ ' + n(c) + ' ≈ ' + n(Math.round(1 / c * 10000) / 10000) + ', soit un taux de ' + n(rec) + ' %.', { tol: 0.0501 });
  });
})(C2);
