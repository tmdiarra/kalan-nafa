/* Générateurs · Calcul algébrique, équations, inéquations, systèmes, problèmes de mise en équation. */
(function (M) {
  'use strict';
  var X = M.X, n = M.n, par = M.par, Q = M.Q, def = M.def, fq = M.fq, fr = M.fr, fh = M.fh, IV = M.IV, INF = Infinity, sg = M.sg;
  var CH = 'Calcul algébrique', CE = 'Équations et inéquations';

  /* polynômes : tableaux de coefficients, indice = degré */
  function pmul(p, q) { var r = [], i, j; for (i = 0; i < p.length + q.length - 1; i++) r[i] = 0; for (i = 0; i < p.length; i++) for (j = 0; j < q.length; j++) r[i + j] += p[i] * q[j]; return r; }
  function padd(p, q, k) { var r = [], i, m = Math.max(p.length, q.length); k = k === undefined ? 1 : k; for (i = 0; i < m; i++) r[i] = (p[i] || 0) + k * (q[i] || 0); return r; }
  function pev(p, x) { var s = 0, i; for (i = p.length - 1; i >= 0; i--) s = s * x + p[i]; return s; }
  /* suite de termes sans regroupement : [[coef, degré], …] */
  function terms(list, v) {
    var s = '', first = true;
    list.forEach(function (t) {
      var a = t[0], p = t[1]; if (!a) return;
      var ab = Math.abs(a), body = p === 0 ? n(ab) : (ab === 1 ? '' : n(ab)) + (v || 'x') + (p === 1 ? '' : M.sup(p));
      s += first ? (a < 0 ? '−' : '') + body : (a < 0 ? ' − ' : ' + ') + body; first = false;
    });
    return s || '0';
  }
  M.pmul = pmul; M.padd = padd; M.pev = pev; M.terms = terms;
  var lin = function (a, b) { return M.poly([b, a]); };
  var linP = function (a, b) { return M.poly([b, a], 'x', true); };
  var cx = function (a, v) { v = v || 'x'; return a === 1 ? v : a === -1 ? '−' + v : n(a) + v; };
  var Xtimes = function (a) { return a === 1 ? '' : a === -1 ? '−' : n(a); };

  /* ---------- développer ---------- */
  def('expand_double', CH, function (R, d) {
    var a = d === 1 ? 1 : R.nz(-3, 3), c = d === 1 ? 1 : R.nz(-3, 3), b = R.nz(-9, 9), e = R.nz(-9, 9);
    var P = pmul([b, a], [e, c]);
    return X.expr('Développer et réduire : A = ' + M.fac(a, b) + M.fac(c, e) + '.', M.poly(P, 'x', true), M.poly(P),
      'On distribue : ' + terms([[a * c, 2], [a * e, 1], [b * c, 1], [b * e, 0]]) + ' = ' + M.poly(P) + '.', { form: 'expanded' });
  });

  def('expand_mix', CH, function (R, d) {
    var a = R.nz(-6, 6), b = R.nz(-6, 6), k = R.nz(-4, 4), c = R.nz(-5, 5);
    var P1 = pmul([a, 1], [b, 1]), P2 = pmul([0, k], [c, 1]), P = padd(P1, P2, -1);
    return X.expr('Développer et réduire : B = (x' + sg(a) + ')(x' + sg(b) + ') − ' + (k < 0 ? '(' + n(k) + 'x)' : (k === 1 ? '' : k) + 'x') + '(x' + sg(c) + ').', M.poly(P, 'x', true), M.poly(P),
      '(x' + sg(a) + ')(x' + sg(b) + ') = ' + M.poly(P1) + ' ; ' + Xtimes(k) + 'x(x' + sg(c) + ') = ' + M.poly(P2) + ' ; on soustrait en changeant les signes : ' + M.poly(P) + '.', { form: 'expanded' });
  });

  def('ident_sq', CH, function (R, d) {
    var a = d === 1 ? 1 : R.i(1, 5), b = R.nz(-9, 9), P = [b * b, 2 * a * b, a * a], A = a === 1 ? 'x' : a + 'x';
    return X.expr('Développer avec une identité remarquable : (' + lin(a, b) + ')².', M.poly(P, 'x', true), M.poly(P),
      '(A ' + (b > 0 ? '+' : '−') + ' B)² = A² ' + (b > 0 ? '+' : '−') + ' 2AB + B² avec A = ' + A + ' et B = ' + Math.abs(b) + ' : ' + terms([[a * a, 2], [2 * a * b, 1], [b * b, 0]]) + '.', { form: 'expanded' });
  });

  def('ident_conj', CH, function (R, d) {
    var a = d === 1 ? 1 : R.i(1, 5), b = R.i(1, 9), P = [-b * b, 0, a * a], A = a === 1 ? 'x' : a + 'x';
    return X.expr('Développer avec une identité remarquable : ' + M.fac(a, b) + M.fac(a, -b) + '.', M.poly(P, 'x', true), M.poly(P),
      '(A + B)(A − B) = A² − B² avec A = ' + A + ' et B = ' + b + ' : ' + M.poly(P) + '.', { form: 'expanded' });
  });

  def('eval_expr_x', CH, function (R, d) {
    var k = R.nz(-5, 5), c = d === 1 ? [R.nz(-6, 6), R.nz(-5, 5)] : d === 2 ? [R.nz(-9, 9), R.nz(-6, 6), R.nz(-3, 3)] : [R.nz(-9, 9), R.nz(-6, 6), R.nz(-3, 3), R.nz(-2, 2)];
    var v = pev(c, k), list = [], i;
    for (i = c.length - 1; i >= 0; i--) if (c[i]) list.push(i === 0 ? par(c[i]) : '(' + n(c[i]) + ') × ' + par(k) + (i > 1 ? M.sup(i) : ''));
    return X.num('Calculer la valeur de ' + M.poly(c) + ' pour x = ' + n(k) + '.', v, 'On remplace x par ' + par(k) + ' : ' + list.join(' + ') + ' = ' + n(v) + '.');
  });

  /* ---------- factoriser ---------- */
  def('factor_common', CH, function (R, d) {
    var g = R.i(1, 5), p = R.nz(-5, 5), q = R.nz(-9, 9), tx = d > 1 || R.b();
    while (M.gcd(p, q) !== 1 || (g === 1 && !tx)) { p = R.nz(-5, 5); q = R.nz(-9, 9); if (g === 1) g = R.i(2, 5); }
    var E = tx ? M.poly([0, g * q, g * p]) : lin(g * p, g * q), inner = M.poly([q, p]), ref = (g === 1 ? '' : g) + (tx ? 'x' : '') + '(' + linP(p, q) + ')', shown = (g === 1 ? '' : g) + (tx ? 'x' : '') + '(' + inner + ')';
    return X.expr('Factoriser : ' + (tx ? 'C' : 'C') + ' = ' + E + '.', ref, shown,
      'Facteur commun : ' + (g === 1 ? '' : g) + (tx ? 'x' : '') + '. On obtient ' + shown + ' (on peut vérifier en redéveloppant).', { form: 'factored' });
  });

  def('factor_ident', CH, function (R, d) {
    var a = R.i(1, 5), b = R.i(1, 9), t = R.i(0, 2), P, ref, shown;
    if (t === 0) { P = [-b * b, 0, a * a]; ref = '(' + linP(a, -b) + ')(' + linP(a, b) + ')'; shown = M.fac(a, -b) + M.fac(a, b); }
    else { var s = t === 1 ? 1 : -1; P = [b * b, 2 * a * b * s, a * a]; ref = '(' + linP(a, s * b) + ')^2'; shown = M.fac(a, s * b) + '²'; }
    return X.expr('Factoriser à l’aide d’une identité remarquable : D = ' + M.poly(P) + '.', ref, shown,
      t === 0 ? 'D = (' + (a === 1 ? 'x' : a + 'x') + ')² − ' + b + '² = A² − B² = (A − B)(A + B) = ' + shown + '.'
              : 'D = (' + (a === 1 ? 'x' : a + 'x') + ')² ' + (t === 1 ? '+' : '−') + ' 2 × ' + (a === 1 ? 'x' : a + 'x') + ' × ' + b + ' + ' + b + '² = (A ' + (t === 1 ? '+' : '−') + ' B)² = ' + shown + '.', { form: 'factored' });
  });

  def('factor_mixed', CH, function (R, d) {
    var u = R.nz(-3, 3), v = R.nz(-6, 6), p = R.nz(-3, 3), q = R.nz(-6, 6), r = R.nz(-3, 3), s = R.nz(-6, 6), minus = R.b();
    var A = padd([q, p], [s, r], minus ? -1 : 1);
    if (A[0] === 0 && A[1] === 0) return M.build('factor_mixed', d, 'again' + u + v + p + q);
    var sgn = minus ? ' − ' : ' + ';
    var E = M.fac(u, v) + M.fac(p, q) + sgn + M.fac(u, v) + M.fac(r, s);
    var ref = '(' + linP(u, v) + ')(' + M.poly(A, 'x', true) + ')', shown = M.fac(u, v) + '(' + M.poly(A) + ')';
    return X.expr('Factoriser : E = ' + E + '.', ref, shown,
      'Le facteur commun est ' + M.fac(u, v) + ' : E = ' + M.fac(u, v) + '[' + lin(p, q) + (minus ? ' − (' : ' + (') + lin(r, s) + ')] = ' + shown + '.', { form: 'factored' });
  });

  /* ---------- équations du premier degré ---------- */
  def('eq_lin', CE, function (R, d) {
    var A1, B1, A2, B2, q, sol1;
    if (d === 1) { A1 = R.nz(-6, 6); B1 = R.nz(-9, 9); A2 = 0; B2 = R.nz(-12, 12); q = lin(A1, B1) + ' = ' + n(B2); }
    else if (d === 2) { A1 = R.nz(-7, 7); B1 = R.nz(-9, 9); A2 = R.nz(-7, 7); B2 = R.nz(-9, 9); q = lin(A1, B1) + ' = ' + lin(A2, B2); }
    else {
      var a = R.nz(-4, 5), b = R.nz(-6, 6), c = R.nz(-6, 6), e = R.nz(-4, 5), f = R.nz(-6, 6), g = R.nz(-6, 6);
      A1 = a; B1 = a * b + c; A2 = e; B2 = -e * f + g;
      q = (a === 1 ? '' : n(a)) + '(x' + sg(b) + ')' + sg(c) + ' = ' + n(e) + '(x' + sg(-f) + ')' + sg(g); if (a === e) { return M.build('eq_lin', d, 'z' + a + b + c); }
      sol1 = 'Développons : ' + lin(A1, B1) + ' = ' + lin(A2, B2) + '. ';
    }
    if (A1 === A2) return M.build('eq_lin', d, 'again' + A1 + B1);
    var r = Q(B2 - B1, A1 - A2);
    return X.num('Résoudre dans ℝ l’équation ' + q + '. (Donner la solution sous forme d’entier, de fraction ou de décimal.)', M.qv(r),
      (sol1 || '') + 'On regroupe les x d’un côté : ' + cx(A1 - A2) + ' = ' + n(B2 - B1) + ' donc x = ' + fq(r) + '.', { show: fq(r) });
  });

  def('eq_lin_frac', CE, function (R, d) {
    var a = R.nz(-6, 6), b = R.i(2, 6), c = R.nz(-6, 6), e = R.i(2, 6);
    if (b === e) e = b + 1;
    var r = Q(-b * c - e * a, e - b);
    return X.num('Résoudre dans ℝ : ' + fh('x' + sg(a), b) + ' = ' + fh('x' + sg(c), e) + '.', M.qv(r),
      'Produit en croix : ' + e + '(x' + sg(a) + ') = ' + b + '(x' + sg(c) + ') soit ' + lin(e, e * a) + ' = ' + lin(b, b * c) + ', donc ' + cx(e - b) + ' = ' + n(-b * c - e * a) + ' et x = ' + fq(r) + '.', { show: fq(r) });
  });

  /* formules à transformer */
  var FORMS = [
    ['F = m × a', 'a', 'F/m', 'On divise les deux membres par m : a = F/m.', 1],
    ['U = R × I', 'I', 'U/R', 'On divise par R : I = U/R.', 1],
    ['v = d / t', 't', 'd/v', 'On multiplie par t : v t = d, puis on divise par v : t = d/v.', 1],
    ['P = 2(L + l)', 'L', 'P/2-l', 'On divise par 2 : P/2 = L + l, donc L = P/2 − l.', 2],
    ['A = (B + b) × h / 2', 'h', '2A/(B+b)', 'On multiplie par 2 : 2A = (B + b)h, puis on divise par (B + b) : h = 2A/(B + b).', 2],
    ['V = (1/3) × B × h', 'h', '3V/B', 'On multiplie par 3 : 3V = B h, puis on divise par B : h = 3V/B.', 2],
    ['y = a x + b', 'x', '(y-b)/a', 'y − b = a x, puis x = (y − b)/a (a ≠ 0).', 2],
    ['C = 2πr', 'r', 'C/(2pi)', 'On divise par 2π : r = C/(2π).', 3],
    ['E = (1/2) m v²', 'm', '2E/v^2', 'On multiplie par 2 : 2E = m v², puis on divise par v² : m = 2E/v².', 3],
    ['S = a (1 + t)', 't', 'S/a-1', 'S/a = 1 + t donc t = S/a − 1 (a ≠ 0).', 3],
    ['1/f = 1/p + 1/q', 'q', '1/(1/f-1/p)', 'On isole 1/q = 1/f − 1/p puis on passe à l’inverse : q = 1/(1/f − 1/p).', 3]
  ];
  def('isolate', CE, function (R, d) {
    var items = FORMS.filter(function (f) { return Math.abs(f[4] - d) <= 2; }), f = R.p(items.length ? items : FORMS);
    return X.expr('Dans la relation <b>' + f[0] + '</b> (les dénominateurs sont non nuls), exprimer <b>' + f[1] + '</b> en fonction des autres grandeurs. (Écrire par exemple : ' + f[1] + ' = …)', f[2], f[1] + ' = ' + f[2].replace(/\^2/g, '²').replace('pi', 'π'), f[3]);
  });

  def('eq_tarif', CE, function (R, d) {
    var p = R.i(8, 20), q = R.i(3, p - 3), k = p - q, n0 = R.i(3, 12), b = d === 1 ? k * n0 : R.i(20, 90);
    var ctx = ['une salle de sport', 'une piscine', 'un club d’escalade', 'une médiathèque'][R.i(0, 3)];
    var head = 'Dans ' + ctx + ', le tarif A est de ' + p + ' € la séance. Le tarif B demande un abonnement de ' + b + ' € puis ' + q + ' € la séance. ';
    if (d === 1) return X.num(head + 'Pour quel nombre de séances les deux tarifs coûtent-ils exactement la même chose ?', n0,
      'Avec x séances : ' + p + 'x = ' + b + ' + ' + q + 'x ⇔ ' + k + 'x = ' + b + ' ⇔ x = ' + n0 + '.');
    var nmin = Math.floor(b / k) + 1;
    return X.num(head + 'À partir de combien de séances le tarif B est-il <b>strictement</b> plus avantageux ?', nmin,
      'On veut ' + b + ' + ' + q + 'x < ' + p + 'x ⇔ ' + b + ' < ' + k + 'x ⇔ x > ' + n(Math.round(b / k * 1000) / 1000) + '. Le plus petit entier convenable est ' + nmin + '.');
  });

  def('eq_problem', CE, function (R, d) {
    var t = R.i(0, 2);
    if (t === 0) {
      var k = R.p([3, 4]), s = k === 3 ? R.i(6, 14) : R.i(5, 10), tt = s * (k - 2);
      return X.num('Un père a ' + k + ' fois l’âge de son fils. Dans ' + tt + ' ans, il n’aura plus que 2 fois son âge. Quel est l’âge actuel du fils ?', s,
        'Soit x l’âge du fils : ' + k + 'x + ' + tt + ' = 2(x + ' + tt + ') ⇔ ' + (k - 2) + 'x = ' + tt + ' ⇔ x = ' + s + '. Le père a ' + k * s + ' ans.');
    }
    if (t === 1) {
      var w = R.i(4, 20), a = R.i(2, 9), P = 2 * (2 * w + a);
      return X.num('Un rectangle a un périmètre de ' + P + ' cm et sa longueur dépasse sa largeur de ' + a + ' cm. Quelle est sa largeur (en cm) ?', w,
        'Largeur x, longueur x + ' + a + ' : 2(x + x + ' + a + ') = ' + P + ' ⇔ 4x + ' + 2 * a + ' = ' + P + ' ⇔ x = ' + w + '.');
    }
    var x = R.i(2, 15), a2 = R.i(2, 9), b2 = R.i(1, 9), kk = R.i(2, 4);
    /* (x × kk) − a2 = x + b2'  */
    var rhs = kk * x - a2;
    return X.num('Je pense à un nombre, je le multiplie par ' + kk + ' puis je retire ' + a2 + '. Je trouve ' + rhs + '. Quel est ce nombre ?', x,
      kk + 'x − ' + a2 + ' = ' + rhs + ' ⇔ ' + kk + 'x = ' + (rhs + a2) + ' ⇔ x = ' + x + '.');
  });

  /* ---------- produit nul, quotient, carré ---------- */
  function setQ(q, qs, sol) {
    var sorted = qs.slice().sort(function (a, b) { return M.qv(a) - M.qv(b); });
    return X.set(q, sorted.map(M.qv), sol, { show: sorted.length ? 'S = {' + sorted.map(M.qs).join(' ; ') + '}' : 'S = ∅' });
  }
  M.setQ = setQ;

  def('eq_prod', CE, function (R, d) {
    var a = d === 1 ? 1 : R.nz(-4, 4), c = d === 1 ? 1 : R.nz(-4, 4), b = R.nz(-9, 9), e = R.nz(-9, 9);
    var r1 = Q(-b, a), r2 = Q(-e, c);
    if (M.qv(r1) === M.qv(r2)) return M.build('eq_prod', d, 'dup' + a + b + c + e);
    return setQ('Résoudre dans ℝ : ' + M.fac(a, b) + M.fac(c, e) + ' = 0. (Donner les solutions séparées par un point-virgule.)', [r1, r2],
      'Un produit est nul si l’un des facteurs est nul : ' + lin(a, b) + ' = 0 donc x = ' + M.qs(r1) + ', ou ' + lin(c, e) + ' = 0 donc x = ' + M.qs(r2) + '.');
  });

  def('eq_quot', CE, function (R, d) {
    var t = d === 3 ? R.i(0, 1) : 0, a, b, c, e, num, den, sol, hole, s;
    if (t === 0) {
      a = R.nz(-4, 4); b = R.nz(-9, 9); c = R.nz(-4, 4); e = R.nz(-9, 9);
      var r1 = Q(-b, a), h = Q(-e, c);
      if (M.qv(r1) === M.qv(h)) return M.build('eq_quot', d, 'dup' + a + b + c + e);
      return setQ('Résoudre dans ℝ : ' + fh(lin(a, b), lin(c, e)) + ' = 0. (Penser à la valeur interdite.)', [r1],
        'Valeur interdite : ' + lin(c, e) + ' = 0 ⇔ x = ' + M.qs(h) + '. Un quotient est nul si son numérateur est nul : ' + lin(a, b) + ' = 0 ⇔ x = ' + M.qs(r1) + ', et ' + M.qs(r1) + ' ≠ ' + M.qs(h) + '.');
    }
    var k = R.i(2, 9), plus = R.b();
    var solv = plus ? k : -k;      /* (x² − k²)/(x ± k) = 0  →  x = ±k seul */
    return setQ('Résoudre dans ℝ : ' + fh('x² − ' + k * k, 'x ' + (plus ? '+' : '−') + ' ' + k) + ' = 0.', [Q(solv)],
      'x² − ' + k * k + ' = 0 ⇔ x = ' + k + ' ou x = −' + k + '. Mais ' + (plus ? '−' + k : k) + ' annule le dénominateur : il est interdit. Il reste x = ' + (plus ? k : '−' + k) + '.');
  });

  def('eq_sq', CE, function (R, d) {
    var q, sol, s, k, a, u, v;
    if (d === 1) { k = R.i(1, 12); return setQ('Résoudre dans ℝ : x² = ' + k * k + '.', [Q(-k), Q(k)], 'Deux nombres ont pour carré ' + k * k + ' : x = ' + k + ' ou x = −' + k + '.'); }
    if (d === 2) {
      var t = R.i(0, 3);
      if (t === 0) return setQ('Résoudre dans ℝ : x² = 0.', [Q(0)], 'Seul 0 a pour carré 0.');
      if (t === 1) { k = R.i(1, 20); return setQ('Résoudre dans ℝ : x² = −' + k + '.', [], 'Un carré est toujours positif ou nul : aucune solution, S = ∅.'); }
      k = R.p([2, 3, 5, 6, 7, 10, 11, 12, 13, 18, 20]);
      var rs = M.simpRad(k), rad = M.radStr(rs.a, rs.b);
      return X.set('Résoudre dans ℝ : x² = ' + k + '. (Donner les valeurs exactes.)', [-Math.sqrt(k), Math.sqrt(k)], 'Si k > 0, x² = k a deux solutions √k et −√k : x = √' + k + ' ou x = −√' + k + ' (soit ±' + rad + ').', { show: 'S = {−√' + k + ' ; √' + k + '}' });
    }
    a = R.nz(-6, 6); k = R.i(1, 8); u = R.p([1, 2, 3]);
    var r1 = Q(a + k, u), r2 = Q(a - k, u);
    return setQ('Résoudre dans ℝ : (' + (u === 1 ? 'x' : u + 'x') + sg(-a) + ')² = ' + k * k + '.', [r1, r2], 'On a ' + (u === 1 ? 'x' : u + 'x') + sg(-a) + ' = ' + k + ' ou ' + (u === 1 ? 'x' : u + 'x') + sg(-a) + ' = −' + k + ', donc x = ' + M.qs(r1) + ' ou x = ' + M.qs(r2) + '.');
  });

  def('eq_poly_factor', CE, function (R, d) {
    var t = d === 1 ? R.i(0, 1) : R.i(0, 2), a, b, c, e;
    if (t === 0) { b = R.nz(-9, 9); return setQ('Résoudre dans ℝ : x² ' + (b > 0 ? '+' : '−') + ' ' + Math.abs(b) + 'x = 0.', [Q(0), Q(-b)], 'On factorise : x(x ' + (b > 0 ? '+' : '−') + ' ' + Math.abs(b) + ') = 0 donc x = 0 ou x = ' + n(-b) + '.'); }
    if (t === 1) { a = R.i(2, 9); return setQ('Résoudre dans ℝ : x² = ' + a + 'x. (Attention : on ne simplifie pas par x.)', [Q(0), Q(a)], 'x² − ' + a + 'x = 0 ⇔ x(x − ' + a + ') = 0 donc x = 0 ou x = ' + a + '. En divisant par x, on aurait perdu la solution 0.'); }
    a = R.nz(-7, 7); b = R.nz(-6, 6); c = R.nz(-6, 6);
    if (-a === b + c) return M.build('eq_poly_factor', d, 'dup' + a + b + c);
    e = b + c;
    return setQ('Résoudre dans ℝ : (x' + sg(a) + ')(x' + sg(-b) + ') = (x' + sg(a) + ')' + (c < 0 ? '(' + n(c) + ')' : c) + '.', [Q(-a), Q(e)],
      'On passe tout à gauche et on factorise : (x' + sg(a) + ')[(x' + sg(-b) + ') − ' + par(c) + '] = 0 ⇔ (x' + sg(a) + ')(x' + sg(-e) + ') = 0, donc x = ' + n(-a) + ' ou x = ' + n(e) + '.');
  });

  /* ---------- signes et inéquations ---------- */
  /* Résolution générique par étude de signe.
     f : x ↦ nombre ; roots, holes : fractions (Q) ; op ∈ {'>','<','≥','≤'} ; dom : [a,b] entiers pour borner l'étude. */
  function signSolve(f, rootsQ, holesQ, op, dom) {
    var pts = [], seen = {};
    function add(q, hole) { var v = q.n / q.d; if (seen[v] !== undefined) { if (hole) pts[seen[v]].hole = true; return; } seen[v] = pts.length; pts.push({ q: q, v: v, hole: !!hole }); }
    rootsQ.forEach(function (q) { add(q, false); }); holesQ.forEach(function (q) { add(q, true); });
    if (dom) { add(Q(dom[0]), false); add(Q(dom[1]), false); }
    pts.sort(function (a, b) { return a.v - b.v; });
    var k = pts.length, e = 1e-9;
    function sat(v) { return op === '>' ? v > e : op === '<' ? v < -e : op === '≥' ? v > -e : v < e; }
    var inc = [], i, x;
    for (i = 0; i <= k; i++) {
      x = i === 0 ? pts[0].v - 1 : i === k ? pts[k - 1].v + 1 : (pts[i - 1].v + pts[i].v) / 2;
      inc[2 * i] = sat(f(x)) && !(dom && (i === 0 || i === k));
      if (i < k) inc[2 * i + 1] = !pts[i].hole && sat(f(pts[i].v));
    }
    var parts = [], t = 0, s0, e0, lo, hi, lc, hc;
    while (t <= 2 * k) {
      if (!inc[t]) { t++; continue; }
      s0 = t; while (t + 1 <= 2 * k && inc[t + 1]) t++; e0 = t; t++;
      if (s0 % 2 === 0) { lo = s0 === 0 ? -INF : pts[s0 / 2 - 1].q; lc = false; } else { lo = pts[(s0 - 1) / 2].q; lc = true; }
      if (e0 % 2 === 0) { hi = e0 === 2 * k ? INF : pts[e0 / 2].q; hc = false; } else { hi = pts[(e0 - 1) / 2].q; hc = true; }
      parts.push(IV(lo, hi, lc, hc));
    }
    return parts;
  }
  M.signSolve = signSolve;
  var OPS = ['>', '<', '≥', '≤'];

  def('ineq_lin', CE, function (R, d) {
    var A1, B1, A2, B2, q, op = R.p(OPS), pre = '';
    if (d === 1) { A1 = R.nz(-6, 6); B1 = R.nz(-9, 9); A2 = 0; B2 = R.nz(-12, 12); q = lin(A1, B1) + ' ' + op + ' ' + n(B2); }
    else if (d === 2) { A1 = R.nz(-7, 7); B1 = R.nz(-9, 9); A2 = R.nz(-7, 7); B2 = R.nz(-9, 9); q = lin(A1, B1) + ' ' + op + ' ' + lin(A2, B2); }
    else {
      var a = R.nz(-4, 5), b = R.nz(-6, 6), c = R.nz(-6, 6), e = R.nz(-4, 5), f = R.nz(-6, 6), g = R.nz(-6, 6);
      A1 = a; B1 = a * b + c; A2 = e; B2 = -e * f + g;
      q = (a === 1 ? '' : n(a)) + '(x' + sg(b) + ')' + sg(c) + ' ' + op + ' ' + n(e) + '(x' + sg(-f) + ')' + sg(g);
      pre = 'Après développement : ' + lin(A1, B1) + ' ' + op + ' ' + lin(A2, B2) + '. ';
    }
    var A = A1 - A2, B = B2 - B1;
    if (A === 0) return M.build('ineq_lin', d, 'again' + A1 + B1 + A2);
    var r = Q(B, A), flip = A < 0, op2 = flip ? { '>': '<', '<': '>', '≥': '≤', '≤': '≥' }[op] : op;
    var right = op2 === '>' || op2 === '≥', closed = op2 === '≥' || op2 === '≤';
    var parts = [right ? IV(r, INF, closed, false) : IV(-INF, r, false, closed)];
    return X.ivl('Résoudre dans ℝ : ' + q + '. (Donner l’ensemble des solutions sous forme d’intervalle.)', parts,
      pre + 'On isole x : ' + cx(A) + ' ' + op + ' ' + n(B) + (flip ? ' ; on divise par ' + n(A) + ' qui est négatif, donc <b>le sens de l’inégalité change</b> : x ' + op2 + ' ' + M.qs(r) : ' ; on divise par ' + n(A) + ' : x ' + op2 + ' ' + M.qs(r)) + '. S = ' + M.ivStr(parts) + '.');
  });

  function signLine(f, lo, hi, holeNote) {
    return 'sur ]−∞ ; ' + M.qs(lo) + '[ : ' + (f(M.qv(lo) - 1) > 0 ? '+' : '−') + ' ; sur ]' + M.qs(lo) + ' ; ' + M.qs(hi) + '[ : ' + (f((M.qv(lo) + M.qv(hi)) / 2) > 0 ? '+' : '−') + ' ; sur ]' + M.qs(hi) + ' ; +∞[ : ' + (f(M.qv(hi) + 1) > 0 ? '+' : '−');
  }
  def('ineq_prod', CE, function (R, d) {
    var a = d === 1 ? 1 : R.nz(-3, 3), c = d === 1 ? R.p([1, -1]) : R.nz(-3, 3), b = R.nz(-8, 8), e = R.nz(-8, 8);
    var r1 = Q(-b, a), r2 = Q(-e, c);
    if (M.qv(r1) === M.qv(r2)) return M.build('ineq_prod', d, 'dup' + a + b + c + e);
    var op = R.p(OPS), f = function (x) { return (a * x + b) * (c * x + e); };
    var lo = M.qv(r1) < M.qv(r2) ? r1 : r2, hi = lo === r1 ? r2 : r1, parts = signSolve(f, [r1, r2], [], op);
    return X.ivl('Résoudre dans ℝ : ' + M.fac(a, b) + M.fac(c, e) + ' ' + op + ' 0. (Intervalle(s).)', parts,
      'Racines : ' + M.qs(lo) + ' et ' + M.qs(hi) + '. Signe du produit ' + signLine(f, lo, hi) + '. On cherche ' + (op === '>' || op === '≥' ? 'les x où le produit est positif' : 'les x où le produit est négatif') + (op === '≥' || op === '≤' ? ' ou nul' : '') + ' : S = ' + M.ivStr(parts) + '.');
  });

  def('ineq_quot', CE, function (R, d) {
    var a = R.nz(-3, 3), c = R.nz(-3, 3), b = R.nz(-8, 8), e = R.nz(-8, 8);
    var r1 = Q(-b, a), h = Q(-e, c);
    if (M.qv(r1) === M.qv(h)) return M.build('ineq_quot', d, 'dup' + a + b + c + e);
    var op = R.p(OPS), f = function (x) { return (a * x + b) / (c * x + e); };
    var lo = M.qv(r1) < M.qv(h) ? r1 : h, hi = lo === r1 ? h : r1, parts = signSolve(f, [r1], [h], op);
    return X.ivl('Résoudre dans ℝ : ' + fh(lin(a, b), lin(c, e)) + ' ' + op + ' 0. (Intervalle(s) ; attention à la valeur interdite.)', parts,
      'Zéro du numérateur : ' + M.qs(r1) + ' ; valeur interdite : ' + M.qs(h) + ' (toujours exclue). Signe du quotient ' + signLine(f, lo, hi) + '. S = ' + M.ivStr(parts) + '.');
  });

  /* ---------- systèmes ---------- */
  def('system_lin', CE, function (R, d) {
    var a1, b1, c1, a2, b2, c2, det, x, y;
    do { a1 = d === 1 ? 1 : R.nz(-4, 5); b1 = R.nz(-4, 5); a2 = R.nz(-4, 5); b2 = R.nz(-4, 5); det = a1 * b2 - a2 * b1; } while (!det);
    x = R.nz(-5, 6); y = R.nz(-5, 6);
    if (d === 3) { c1 = R.nz(-9, 9); c2 = R.nz(-9, 9); } else { c1 = a1 * x + b1 * y; c2 = a2 * x + b2 * y; }
    var xq = Q(c1 * b2 - c2 * b1, det), yq = Q(a1 * c2 - a2 * c1, det);
    var q = '<span class="sys">' + terms([[a1, 1]], 'x') + (b1 < 0 ? ' − ' : ' + ') + (Math.abs(b1) === 1 ? '' : Math.abs(b1)) + 'y = ' + n(c1) + '<br>' + (a2 < 0 ? '−' : '') + (Math.abs(a2) === 1 ? '' : Math.abs(a2)) + 'x' + (b2 < 0 ? ' − ' : ' + ') + (Math.abs(b2) === 1 ? '' : Math.abs(b2)) + 'y = ' + n(c2) + '</span>';
    return X.nums('Résoudre le système ' + q + ' Donner le couple (x ; y).', [M.qv(xq), M.qv(yq)],
      'On élimine y : ' + n(b2) + ' × (1) − ' + par(b1) + ' × (2) donne ' + n(det) + 'x = ' + n(c1 * b2 - c2 * b1) + ', soit x = ' + M.qs(xq) + '. En remplaçant dans (1), on trouve y = ' + M.qs(yq) + '.', { show: '(' + M.qs(xq) + ' ; ' + M.qs(yq) + ')' });
  });

  def('system_problem', CE, function (R, d) {
    var t = R.i(0, 1);
    if (t === 0) {
      var v = R.i(4, 14), m = R.i(3, 12), N = v + m, W = 4 * v + 2 * m;
      return X.num('Un parking contient des voitures (4 roues) et des motos (2 roues). On compte ' + N + ' véhicules et ' + W + ' roues. Combien y a-t-il de voitures ?', v,
        'Soit v voitures et m motos : v + m = ' + N + ' et 4v + 2m = ' + W + '. En retirant 2 × (1) à (2) : 2v = ' + (W - 2 * N) + ', donc v = ' + v + ' (et m = ' + m + ').');
    }
    var p = R.i(6, 14), q = R.i(3, p - 1), a = R.i(1, 3), b = R.i(2, 4), c = R.i(1, 2), e = R.i(3, 5);
    if (a * e - b * c === 0) e += 1;
    var A = a * p + b * q, B = c * p + e * q, who = R.b();
    return X.num('À l’entrée d’un musée, ' + a + ' adulte' + (a > 1 ? 's' : '') + ' et ' + b + ' enfants paient ' + A + ' € ; ' + c + ' adulte' + (c > 1 ? 's' : '') + ' et ' + e + ' enfants paient ' + B + ' €. Quel est le prix d’un billet ' + (who ? 'adulte' : 'enfant') + ' (en €) ?', who ? p : q,
      'Soit x le prix adulte et y le prix enfant : ' + a + 'x + ' + b + 'y = ' + A + ' et ' + c + 'x + ' + e + 'y = ' + B + '. La résolution donne x = ' + p + ' € et y = ' + q + ' €.');
  });
})(C2);
