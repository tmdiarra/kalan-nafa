/* ===== Cap Lycée — vector drills: exercise generators, answer parsing and checking (pure, no DOM) =====
   Every answer is computed by code. A generator returns { q, fields, sol, prop? }:
   - q: statement (inline markup: **bold**, ~AB~ for a vector name);
   - fields: [{ l: label, a: expected number, tol?: tolerance }] or [{ l, choices: [...], a: index }];
   - sol: correction lines, step by step;
   - prop: true when the numeric answers only need to be proportional to the expected ones (equations of lines and planes).
   Loaded in the page as LYCEE.vdrills and in Node through module.exports (tests/lycee-vecteurs.test.js). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.LYCEE = root.LYCEE || {}; root.LYCEE.vdrills = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ---------- number formatting (French) ---------- */
  function fmt(n) {
    if (!isFinite(n)) return '?';
    var r = Math.round(n * 1000) / 1000; if (Object.is(r, -0)) r = 0;
    return String(r).replace('.', ',').replace('-', '−');
  }
  function par(n) { return n < 0 ? '(' + fmt(n) + ')' : fmt(n); }            // wraps negatives: 3 × (−2)
  function sg(n) { return n < 0 ? '− ' + fmt(-n) : '+ ' + fmt(n); }          // "+ 3" / "− 3" for sums
  function pt(a) { return '(' + a.map(fmt).join(' ; ') + ')'; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a; }
  /** √n simplified: 12 → "2√3", 16 → "4", 13 → "√13" */
  function rad(n) {
    if (n === 0) return '0'; var k = 1, m = n;
    for (var d = 2; d * d <= m; d++) while (m % (d * d) === 0) { m /= d * d; k *= d; }
    return m === 1 ? String(k) : (k === 1 ? '' : k) + '√' + m;
  }
  function frac(p, q) { if (q < 0) { p = -p; q = -q; } var g = gcd(p, q) || 1; p /= g; q /= g; return q === 1 ? fmt(p) : fmt(p) + '/' + q; }

  /* ---------- answer parsing: "−3", "2,5", "7/3", "√13", "2√3", "-√(5)" ---------- */
  function parse(s) {
    s = String(s == null ? '' : s).trim().replace(/[−–]/g, '-').replace(/\s+/g, '').replace(/,/g, '.').replace(/racine|sqrt/gi, '√').replace(/°$/, '');
    if (!s) return NaN;
    var m = /^([+-]?)(\d*\.?\d*)√\(?(\d+\.?\d*)\)?$/.exec(s);
    if (m) { var k = m[2] === '' ? 1 : parseFloat(m[2]); return (m[1] === '-' ? -1 : 1) * k * Math.sqrt(parseFloat(m[3])); }
    m = /^([+-]?\d+\.?\d*)\/([+-]?\d+\.?\d*)$/.exec(s);
    if (m) return parseFloat(m[1]) / parseFloat(m[2]);
    return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
  }
  /** checks a list of raw answers against a drill: returns one boolean per field */
  function check(d, raw) {
    if (d.prop) {
      var exp = d.fields.map(function (f) { return f.a; }), got = raw.map(parse);
      if (got.some(isNaN) || got.every(function (g) { return g === 0; })) return got.map(function () { return false; });
      var i = exp.findIndex(function (e) { return e !== 0; }), k = got[i] / exp[i];
      var ok = k !== 0 && isFinite(k) && exp.every(function (e, j) { return Math.abs(got[j] - k * e) < 1e-6; });
      return got.map(function () { return ok; });
    }
    return d.fields.map(function (f, j) {
      if (f.choices) return Number(raw[j]) === f.a;
      var v = parse(raw[j]); return !isNaN(v) && Math.abs(v - f.a) <= (f.tol == null ? 1e-6 : f.tol);
    });
  }

  /* ---------- random helpers (rnd = function returning [0,1), injectable for tests) ---------- */
  function R(rnd) {
    var r = {
      int: function (a, b) { return a + Math.floor(rnd() * (b - a + 1)); },
      nz: function (a, b) { var v; do v = r.int(a, b); while (v === 0); return v; },
      pick: function (arr) { return arr[Math.floor(rnd() * arr.length)]; },
      coin: function () { return rnd() < 0.5; },
      vec: function (a, b) { var v; do v = [r.int(a, b), r.int(a, b)]; while (!v[0] && !v[1]); return v; },
      vec3: function (a, b) { var v; do v = [r.int(a, b), r.int(a, b), r.int(a, b)]; while (!v[0] && !v[1] && !v[2]); return v; }
    };
    return r;
  }
  var YN = ['oui', 'non'];
  function dot(u, v) { return u.reduce(function (s, x, i) { return s + x * v[i]; }, 0); }
  function sub(b, a) { return b.map(function (x, i) { return x - a[i]; }); }
  function deg(c) { return Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI; }

  /* ---------- generators ---------- */
  var G = {};
  G.coords = { title: 'Coordonnées d’un vecteur', make: function (r) {
    var A = [r.int(-6, 6), r.int(-6, 6)], B = [r.int(-6, 6), r.int(-6, 6)], u = sub(B, A);
    return { q: 'Dans un repère, A' + pt(A) + ' et B' + pt(B) + '. Calculer les coordonnées de ~AB~.', fields: [{ l: 'x =', a: u[0] }, { l: 'y =', a: u[1] }],
      sol: ['On fait **arrivée moins départ** : ~AB~(x_B − x_A ; y_B − y_A).', 'x = ' + fmt(B[0]) + ' − ' + par(A[0]) + ' = **' + fmt(u[0]) + '**', 'y = ' + fmt(B[1]) + ' − ' + par(A[1]) + ' = **' + fmt(u[1]) + '**', 'Donc ~AB~' + pt(u) + '.'] };
  } };
  G.norm = { title: 'Norme et distance', make: function (r) {
    var A = [r.int(-5, 5), r.int(-5, 5)], u = r.pick([[3, 4], [6, 8], [5, 12], [1, 2], [2, 3], [1, 3], [2, 2], [4, 1], [3, 3]]).map(function (x) { return r.coin() ? x : -x; });
    if (r.coin()) u = [u[1], u[0]];
    var B = [A[0] + u[0], A[1] + u[1]], n2 = u[0] * u[0] + u[1] * u[1], n = Math.sqrt(n2);
    return { q: 'Repère orthonormé : A' + pt(A) + ', B' + pt(B) + '. Calculer la distance AB (valeur exacte, ou arrondie au centième).', fields: [{ l: 'AB =', a: n, tol: 0.006 }],
      sol: ['~AB~' + pt(u) + ' (arrivée moins départ).', 'AB = ‖~AB~‖ = √(' + par(u[0]) + '² + ' + par(u[1]) + '²) = √(' + u[0] * u[0] + ' + ' + u[1] * u[1] + ') = √' + n2 + '.', 'AB = **' + rad(n2) + '**' + (Number.isInteger(n) ? '' : ' ≈ ' + fmt(Math.round(n * 100) / 100)) + '.'] };
  } };
  G.midpoint = { title: 'Milieu d’un segment', make: function (r) {
    var A = [r.int(-6, 6), r.int(-6, 6)], B = [r.int(-6, 6), r.int(-6, 6)], I = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    return { q: 'A' + pt(A) + ' et B' + pt(B) + '. Coordonnées du milieu I de [AB] ?', fields: [{ l: 'x_I =', a: I[0] }, { l: 'y_I =', a: I[1] }],
      sol: ['x_I = (x_A + x_B)/2 = (' + fmt(A[0]) + ' ' + sg(B[0]) + ')/2 = **' + fmt(I[0]) + '**', 'y_I = (y_A + y_B)/2 = (' + fmt(A[1]) + ' ' + sg(B[1]) + ')/2 = **' + fmt(I[1]) + '**', 'Vérification : ~AI~ et ~IB~ doivent avoir les mêmes coordonnées.'] };
  } };
  G.combo = { title: 'Combinaison au + bv', make: function (r) {
    var u = r.vec(-5, 5), v = r.vec(-5, 5), a = r.nz(-3, 3), b = r.nz(-3, 3), w = [a * u[0] + b * v[0], a * u[1] + b * v[1]];
    var name = (a === 1 ? '' : a === -1 ? '−' : fmt(a)) + '~u~ ' + (b < 0 ? '− ' : '+ ') + (Math.abs(b) === 1 ? '' : fmt(Math.abs(b))) + '~v~';
    return { q: '~u~' + pt(u) + ' et ~v~' + pt(v) + '. Calculer les coordonnées de ' + name + '.', fields: [{ l: 'x =', a: w[0] }, { l: 'y =', a: w[1] }],
      sol: [fmt(a) + '~u~ = ' + pt([a * u[0], a * u[1]]) + ' et ' + fmt(b) + '~v~ = ' + pt([b * v[0], b * v[1]]) + ' (on multiplie **chaque** coordonnée).', 'On additionne coordonnée par coordonnée : x = ' + fmt(a * u[0]) + ' ' + sg(b * v[0]) + ' = **' + fmt(w[0]) + '** ; y = ' + fmt(a * u[1]) + ' ' + sg(b * v[1]) + ' = **' + fmt(w[1]) + '**.'] };
  } };
  G.para4 = { title: 'Quatrième sommet d’un parallélogramme', make: function (r) {
    var A = [r.int(-5, 4), r.int(-5, 4)], B = [A[0] + r.int(2, 6), A[1] + r.int(-2, 3)], C = [B[0] + r.int(-2, 2), B[1] + r.int(2, 5)], D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]], u = sub(B, A);
    return { q: 'A' + pt(A) + ', B' + pt(B) + ', C' + pt(C) + '. Trouver D tel que ABCD soit un parallélogramme.', fields: [{ l: 'x_D =', a: D[0] }, { l: 'y_D =', a: D[1] }],
      sol: ['ABCD parallélogramme ⇔ ~AB~ = ~DC~ (attention à l’ordre des lettres !).', '~AB~' + pt(u) + ' ; avec D(x ; y), ~DC~(' + fmt(C[0]) + ' − x ; ' + fmt(C[1]) + ' − y).', fmt(C[0]) + ' − x = ' + fmt(u[0]) + ' donc x = **' + fmt(D[0]) + '** ; ' + fmt(C[1]) + ' − y = ' + fmt(u[1]) + ' donc y = **' + fmt(D[1]) + '**.', 'Contrôle : le milieu de [AC] et celui de [BD] sont tous deux ' + pt([(A[0] + C[0]) / 2, (A[1] + C[1]) / 2]) + '.'] };
  } };
  G.det = { title: 'Déterminant et colinéarité', make: function (r) {
    var u = r.vec(-6, 6), col = r.coin(), k = r.pick([-3, -2, -1, 2, 3, 0.5, -0.5]), v = col ? [k * u[0], k * u[1]] : r.vec(-6, 6);
    if (col && (!Number.isInteger(v[0]) || !Number.isInteger(v[1]))) { u = [2 * u[0], 2 * u[1]]; v = [k * u[0], k * u[1]]; }
    var d = u[0] * v[1] - u[1] * v[0];
    return { q: '~u~' + pt(u) + ' et ~v~' + pt(v) + '. Calculer det(~u~, ~v~). Les vecteurs sont-ils colinéaires ?', fields: [{ l: 'det =', a: d }, { l: 'Colinéaires ?', choices: YN, a: d === 0 ? 0 : 1 }],
      sol: ['det(~u~, ~v~) = xy′ − yx′ (produit en croix, puis différence).', '= ' + par(u[0]) + ' × ' + par(v[1]) + ' − ' + par(u[1]) + ' × ' + par(v[0]) + ' = ' + fmt(u[0] * v[1]) + ' − ' + par(u[1] * v[0]) + ' = **' + fmt(d) + '**.', d === 0 ? 'Le déterminant est nul : les vecteurs sont **colinéaires**' + (u[0] || u[1] ? (u[0] ? ' (~v~ = ' + fmt(v[0] / u[0]) + '~u~).' : ' (~v~ = ' + fmt(v[1] / u[1]) + '~u~).') : '.') : 'Le déterminant n’est pas nul : les vecteurs **ne sont pas colinéaires**.'] };
  } };
  G.param = { title: 'Paramètre pour la colinéarité', make: function (r) {
    var c = r.nz(-4, 4), m = r.nz(-6, 6), p = m * c, divs = [];
    for (var d = 1; d <= Math.abs(p) && d <= 6; d++) if (p % d === 0) divs.push(d, -d);
    var b = r.pick(divs), a = p / b;
    return { q: '~u~(m ; ' + fmt(a) + ') et ~v~' + pt([b, c]) + '. Pour quelle valeur de m les vecteurs sont-ils colinéaires ?', fields: [{ l: 'm =', a: m }],
      sol: ['Colinéaires ⇔ det(~u~, ~v~) = 0 ⇔ m × ' + par(c) + ' − ' + par(a) + ' × ' + par(b) + ' = 0.', fmt(c) + 'm = ' + fmt(a * b) + ' donc m = ' + fmt(a * b) + ' ÷ ' + par(c) + ' = **' + fmt(m) + '**.'] };
  } };
  G.align = { title: 'Points alignés ?', make: function (r) {
    var A = [r.int(-5, 5), r.int(-5, 5)], u = r.vec(-3, 3), ok = r.coin(), k = r.pick([2, 3, -1, -2]), C = ok ? [A[0] + k * u[0], A[1] + k * u[1]] : [A[0] + k * u[0] + r.pick([-1, 1]), A[1] + k * u[1]], B = [A[0] + u[0], A[1] + u[1]];
    var w = sub(C, A), d = u[0] * w[1] - u[1] * w[0];
    return { q: 'A' + pt(A) + ', B' + pt(B) + ', C' + pt(C) + '. Calculer det(~AB~, ~AC~). Les points A, B, C sont-ils alignés ?', fields: [{ l: 'det =', a: d }, { l: 'Alignés ?', choices: YN, a: d === 0 ? 0 : 1 }],
      sol: ['On prend deux vecteurs qui ont **un point commun** : ~AB~' + pt(u) + ' et ~AC~' + pt(w) + '.', 'det = ' + par(u[0]) + ' × ' + par(w[1]) + ' − ' + par(u[1]) + ' × ' + par(w[0]) + ' = **' + fmt(d) + '**.', d === 0 ? 'det = 0 : ~AB~ et ~AC~ sont colinéaires et ont le point A en commun, donc **A, B, C sont alignés**.' : 'det ≠ 0 : les vecteurs ne sont pas colinéaires, donc **A, B, C ne sont pas alignés**.'] };
  } };
  G.lineq = { title: 'Équation cartésienne d’une droite', make: function (r) {
    var A = [r.int(-4, 4), r.int(-4, 4)], u = r.vec(-4, 4), a = u[1], b = -u[0], c = u[0] * A[1] - u[1] * A[0];
    return { q: 'Donner une équation cartésienne ax + by + c = 0 de la droite passant par A' + pt(A) + ' de vecteur directeur ~u~' + pt(u) + '.', prop: true,
      fields: [{ l: 'a =', a: a }, { l: 'b =', a: b }, { l: 'c =', a: c }],
      sol: ['M(x ; y) ∈ d ⇔ ~AM~(x ' + sg(-A[0]) + ' ; y ' + sg(-A[1]) + ') et ~u~' + pt(u) + ' sont colinéaires ⇔ det(~AM~, ~u~) = 0.', '(x ' + sg(-A[0]) + ') × ' + par(u[1]) + ' − (y ' + sg(-A[1]) + ') × ' + par(u[0]) + ' = 0.', 'En développant : **' + fmt(a) + 'x ' + sg(b) + 'y ' + sg(c) + ' = 0**.', 'Toute équation proportionnelle (tous les coefficients multipliés par un même nombre non nul) est aussi juste. Vérification : A vérifie l’équation.'] };
  } };
  G.intersect = { title: 'Intersection de deux droites', make: function (r) {
    var P = [r.int(-4, 4), r.int(-4, 4)], n1, n2; do { n1 = r.vec(-3, 3); n2 = r.vec(-3, 3); } while (n1[0] * n2[1] - n1[1] * n2[0] === 0);
    var c1 = -(n1[0] * P[0] + n1[1] * P[1]), c2 = -(n2[0] * P[0] + n2[1] * P[1]), eq = function (n, c) { return fmt(n[0]) + 'x ' + sg(n[1]) + 'y ' + sg(c) + ' = 0'; };
    return { q: 'd : ' + eq(n1, c1) + ' et d′ : ' + eq(n2, c2) + '. Trouver le point d’intersection.', fields: [{ l: 'x =', a: P[0] }, { l: 'y =', a: P[1] }],
      sol: ['Vecteurs directeurs ' + pt([-n1[1], n1[0]]) + ' et ' + pt([-n2[1], n2[0]]) + ' : déterminant ' + fmt(n1[0] * n2[1] - n1[1] * n2[0]) + ' ≠ 0, donc les droites sont sécantes.', 'On résout le système formé par les deux équations (substitution ou combinaison).', 'On trouve x = **' + fmt(P[0]) + '** et y = **' + fmt(P[1]) + '**.', 'Vérification : ' + fmt(n1[0]) + ' × ' + par(P[0]) + ' ' + sg(n1[1]) + ' × ' + par(P[1]) + ' ' + sg(c1) + ' = 0 ✓ et de même pour d′.'] };
  } };
  /* Première */
  G.dot = { title: 'Produit scalaire avec les coordonnées', make: function (r) {
    var u = r.vec(-6, 6), v = r.coin() ? [-u[1] * r.pick([1, 2, -1]), u[0] * r.pick([1, 2, -1])] : r.vec(-6, 6);
    if (r.coin()) v = r.vec(-6, 6); var p = dot(u, v);
    return { q: 'Repère orthonormé. ~u~' + pt(u) + ' et ~v~' + pt(v) + '. Calculer ~u~ · ~v~. Les vecteurs sont-ils orthogonaux ?', fields: [{ l: '~u~ · ~v~ =', a: p }, { l: 'Orthogonaux ?', choices: YN, a: p === 0 ? 0 : 1 }],
      sol: ['~u~ · ~v~ = xx′ + yy′ (repère orthonormé).', '= ' + par(u[0]) + ' × ' + par(v[0]) + ' + ' + par(u[1]) + ' × ' + par(v[1]) + ' = ' + fmt(u[0] * v[0]) + ' ' + sg(u[1] * v[1]) + ' = **' + fmt(p) + '**.', p === 0 ? 'Le produit scalaire est nul : ~u~ et ~v~ sont **orthogonaux**.' : 'Le produit scalaire n’est pas nul : les vecteurs **ne sont pas orthogonaux**' + (p > 0 ? ' (angle aigu).' : ' (angle obtus).')] };
  } };
  G.angle = { title: 'Angle entre deux vecteurs', make: function (r) {
    var u, v, p; do { u = r.vec(-5, 5); v = r.vec(-5, 5); p = dot(u, v); } while (u[0] * v[1] - u[1] * v[0] === 0);
    var n1 = dot(u, u), n2 = dot(v, v), c = p / Math.sqrt(n1 * n2), t = deg(c);
    return { q: '~u~' + pt(u) + ' et ~v~' + pt(v) + ' dans un repère orthonormé. Mesure en degrés de l’angle entre ~u~ et ~v~ (au dixième).', fields: [{ l: 'θ ≈', a: Math.round(t * 10) / 10, tol: 0.15 }],
      sol: ['~u~ · ~v~ = ' + fmt(u[0] * v[0]) + ' ' + sg(u[1] * v[1]) + ' = ' + fmt(p) + '.', '‖~u~‖ = √' + n1 + ' et ‖~v~‖ = √' + n2 + '.', 'cos θ = (~u~ · ~v~) / (‖~u~‖ × ‖~v~‖) = ' + fmt(p) + ' / √' + n1 * n2 + ' ≈ ' + fmt(Math.round(c * 10000) / 10000) + '.', 'Calculatrice en mode degrés : θ = cos⁻¹(…) ≈ **' + fmt(Math.round(t * 10) / 10) + '°**.'] };
  } };
  G.orthom = { title: 'Paramètre pour l’orthogonalité', make: function (r) {
    var b = r.pick([1, 2, 3, -1, -2, -3, 4]), a = r.nz(-5, 5), c = r.nz(-4, 4), m = -a * c / b;
    if (!Number.isInteger(m)) { c = c * b; m = -a * c / b; }
    return { q: '~u~(m ; ' + fmt(a) + ') et ~v~' + pt([b, c]) + ' (repère orthonormé). Pour quelle valeur de m sont-ils orthogonaux ?', fields: [{ l: 'm =', a: m }],
      sol: ['Orthogonaux ⇔ ~u~ · ~v~ = 0 ⇔ m × ' + par(b) + ' + ' + par(a) + ' × ' + par(c) + ' = 0.', fmt(b) + 'm ' + sg(a * c) + ' = 0 donc m = **' + fmt(m) + '**.'] };
  } };
  G.kashi = { title: 'Al-Kashi : un angle à partir des trois côtés', make: function (r) {
    var a, b, c; do { a = r.int(3, 9); b = r.int(3, 9); c = r.int(3, 12); } while (c >= a + b || a >= b + c || b >= a + c);
    var cs = (a * a + b * b - c * c) / (2 * a * b), t = deg(cs);
    return { q: 'Un triangle a pour côtés ' + a + ', ' + b + ' et ' + c + '. Mesure (au dixième de degré) de l’angle opposé au côté de longueur ' + c + ' ?', fields: [{ l: 'angle ≈', a: Math.round(t * 10) / 10, tol: 0.15 }],
      sol: ['Al-Kashi : c² = a² + b² − 2ab cos θ, où θ est l’angle **opposé** au côté c.', c * c + ' = ' + a * a + ' + ' + b * b + ' − ' + 2 * a * b + ' cos θ donc cos θ = (' + a * a + ' + ' + b * b + ' − ' + c * c + ') / ' + 2 * a * b + ' = ' + frac(a * a + b * b - c * c, 2 * a * b) + '.', 'θ = cos⁻¹(' + frac(a * a + b * b - c * c, 2 * a * b) + ') ≈ **' + fmt(Math.round(t * 10) / 10) + '°**.', cs < 0 ? 'cos θ < 0 : l’angle est obtus, ce qui est logique car ' + c + ' est le plus grand côté.' : 'Contrôle : un cosinus positif donne un angle aigu.'] };
  } };
  G.normaleq = { title: 'Droite de vecteur normal donné', make: function (r) {
    var A = [r.int(-5, 5), r.int(-5, 5)], n = r.vec(-5, 5), c = -(n[0] * A[0] + n[1] * A[1]);
    return { q: 'Droite d passant par A' + pt(A) + ' de vecteur normal ~n~' + pt(n) + '. Elle a une équation ' + fmt(n[0]) + 'x ' + sg(n[1]) + 'y + c = 0. Trouver c.', fields: [{ l: 'c =', a: c }],
      sol: ['Un vecteur normal ~n~(a ; b) donne directement les coefficients de x et de y.', 'A ∈ d : ' + fmt(n[0]) + ' × ' + par(A[0]) + ' ' + sg(n[1]) + ' × ' + par(A[1]) + ' + c = 0.', fmt(n[0] * A[0] + n[1] * A[1]) + ' + c = 0 donc c = **' + fmt(c) + '**.', 'd : ' + fmt(n[0]) + 'x ' + sg(n[1]) + 'y ' + sg(c) + ' = 0.'] };
  } };
  G.circle = { title: 'Centre et rayon d’un cercle', make: function (r) {
    var a = r.int(-5, 5), b = r.int(-5, 5), R0 = r.int(1, 6), D = -2 * a, E = -2 * b, F = a * a + b * b - R0 * R0;
    var eq = 'x² + y² ' + (D ? sg(D) + 'x ' : '') + (E ? sg(E) + 'y ' : '') + (F ? sg(F) + ' ' : '') + '= 0';
    return { q: 'Le cercle 𝒞 a pour équation ' + eq + '. Donner son centre Ω(a ; b) et son rayon r.', fields: [{ l: 'a =', a: a }, { l: 'b =', a: b }, { l: 'r =', a: R0 }],
      sol: ['On regroupe et on fait apparaître des carrés : x² ' + (D ? sg(D) + 'x' : '') + ' = (x ' + sg(-a) + ')² − ' + a * a + ' ; y² ' + (E ? sg(E) + 'y' : '') + ' = (y ' + sg(-b) + ')² − ' + b * b + '.', 'L’équation devient (x ' + sg(-a) + ')² + (y ' + sg(-b) + ')² = ' + (a * a + b * b - F) + '.', 'Centre **Ω' + pt([a, b]) + '**, rayon **r = √' + R0 * R0 + ' = ' + R0 + '**.'] };
  } };
  /* Terminale */
  G.s3coords = { title: 'Coordonnées et longueur dans l’espace', make: function (r) {
    var A = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)], u = r.pick([[1, 2, 2], [2, 3, 6], [2, 1, 2], [1, 4, 8], [4, 4, 7], [2, 6, 9], [0, 3, 4], [1, 1, 1], [1, 2, 3]]).map(function (x) { return r.coin() ? x : -x; });
    var B = [A[0] + u[0], A[1] + u[1], A[2] + u[2]], n2 = dot(u, u);
    return { q: 'Repère orthonormé de l’espace : A' + pt(A) + ', B' + pt(B) + '. Calculer ~AB~ et la longueur AB.', fields: [{ l: 'x =', a: u[0] }, { l: 'y =', a: u[1] }, { l: 'z =', a: u[2] }, { l: 'AB =', a: Math.sqrt(n2), tol: 0.006 }],
      sol: ['Arrivée moins départ, avec trois coordonnées : ~AB~' + pt(u) + '.', 'AB = √(' + u.map(function (x) { return par(x) + '²'; }).join(' + ') + ') = √' + n2 + ' = **' + rad(n2) + '**.'] };
  } };
  G.s3dot = { title: 'Produit scalaire dans l’espace', make: function (r) {
    var u = r.vec3(-4, 4), v = r.vec3(-4, 4);
    if (r.coin()) { var w = r.vec3(-3, 3); v = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; if (!v[0] && !v[1] && !v[2]) v = [-u[1], u[0], 0]; if (!v[0] && !v[1] && !v[2]) v = [0, -u[2], u[1]]; }
    var p = dot(u, v);
    return { q: '~u~' + pt(u) + ' et ~v~' + pt(v) + ' (repère orthonormé). Calculer ~u~ · ~v~. Sont-ils orthogonaux ?', fields: [{ l: '~u~ · ~v~ =', a: p }, { l: 'Orthogonaux ?', choices: YN, a: p === 0 ? 0 : 1 }],
      sol: ['~u~ · ~v~ = xx′ + yy′ + zz′.', '= ' + [0, 1, 2].map(function (i) { return par(u[i]) + ' × ' + par(v[i]); }).join(' + ') + ' = **' + fmt(p) + '**.', p === 0 ? 'Produit scalaire nul : **orthogonaux**.' : 'Produit scalaire non nul : **non orthogonaux**.'] };
  } };
  G.plane = { title: 'Équation cartésienne d’un plan', make: function (r) {
    var A = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)], n = r.vec3(-4, 4), d = -dot(n, A);
    return { q: 'Plan P passant par A' + pt(A) + ' de vecteur normal ~n~' + pt(n) + '. Son équation est ' + fmt(n[0]) + 'x ' + sg(n[1]) + 'y ' + sg(n[2]) + 'z + d = 0. Trouver d.', fields: [{ l: 'd =', a: d }],
      sol: ['~n~(a ; b ; c) normal ⇒ P : ax + by + cz + d = 0.', 'A ∈ P : ' + [0, 1, 2].map(function (i) { return par(n[i]) + ' × ' + par(A[i]); }).join(' + ') + ' + d = 0.', fmt(dot(n, A)) + ' + d = 0 donc d = **' + fmt(d) + '**.'] };
  } };
  G.paramline = { title: 'Représentation paramétrique', make: function (r) {
    var A = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)], u = r.vec3(-3, 3), t = r.nz(-3, 3), M = [A[0] + t * u[0], A[1] + t * u[1], A[2] + t * u[2]];
    return { q: 'd : x = ' + fmt(A[0]) + ' ' + sg(u[0]) + 't ; y = ' + fmt(A[1]) + ' ' + sg(u[1]) + 't ; z = ' + fmt(A[2]) + ' ' + sg(u[2]) + 't (t ∈ ℝ). Le point M' + pt(M) + ' est sur d : pour quelle valeur du paramètre t ?', fields: [{ l: 't =', a: t }],
      sol: ['Les coefficients de t donnent un vecteur directeur ~u~' + pt(u) + ' ; le point de paramètre t = 0 est ' + pt(A) + '.', 'On résout une équation, par exemple ' + (u[0] ? fmt(A[0]) + ' ' + sg(u[0]) + 't = ' + fmt(M[0]) : u[1] ? fmt(A[1]) + ' ' + sg(u[1]) + 't = ' + fmt(M[1]) : fmt(A[2]) + ' ' + sg(u[2]) + 't = ' + fmt(M[2])) + ' : t = **' + fmt(t) + '**.', 'On vérifie que la **même** valeur de t marche dans les trois équations (sinon M n’est pas sur d).'] };
  } };
  G.lineplane = { title: 'Intersection d’une droite et d’un plan', make: function (r) {
    var n, u, A, t = r.int(-3, 3); do { n = r.vec3(-3, 3); u = r.vec3(-3, 3); } while (dot(n, u) === 0);
    A = [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)]; var M = [A[0] + t * u[0], A[1] + t * u[1], A[2] + t * u[2]], d = -dot(n, M);
    return { q: 'd : x = ' + fmt(A[0]) + ' ' + sg(u[0]) + 't ; y = ' + fmt(A[1]) + ' ' + sg(u[1]) + 't ; z = ' + fmt(A[2]) + ' ' + sg(u[2]) + 't. P : ' + fmt(n[0]) + 'x ' + sg(n[1]) + 'y ' + sg(n[2]) + 'z ' + sg(d) + ' = 0. Coordonnées du point d’intersection ?', fields: [{ l: 'x =', a: M[0] }, { l: 'y =', a: M[1] }, { l: 'z =', a: M[2] }],
      sol: ['~u~ · ~n~ = ' + fmt(dot(n, u)) + ' ≠ 0 : d n’est pas parallèle à P, il y a un unique point commun.', 'On remplace x, y, z dans l’équation de P : ' + fmt(dot(n, A) + d) + ' ' + sg(dot(n, u)) + 't = 0, donc t = ' + fmt(t) + '.', 'On reporte t dans d : point **' + pt(M) + '**.'] };
  } };
  G.distplane = { title: 'Distance d’un point à un plan', make: function (r) {
    var n = r.pick([[1, 2, 2], [2, 1, 2], [2, 3, 6], [0, 3, 4], [1, 4, 8], [2, 6, 9], [4, 4, 7]]).map(function (x) { return r.coin() ? x : -x; }), d = r.int(-6, 6), M = [r.int(-4, 4), r.int(-4, 4), r.int(-4, 4)];
    var N = Math.sqrt(dot(n, n)), val = dot(n, M) + d;
    return { q: 'P : ' + fmt(n[0]) + 'x ' + sg(n[1]) + 'y ' + sg(n[2]) + 'z ' + sg(d) + ' = 0 et M' + pt(M) + '. Distance de M au plan P ?', fields: [{ l: 'distance =', a: Math.abs(val) / N, tol: 0.006 }],
      sol: ['Formule : d(M, P) = |ax_M + by_M + cz_M + d| / √(a² + b² + c²) (on peut aussi passer par le projeté orthogonal).', 'Numérateur : |' + fmt(val) + '| = ' + fmt(Math.abs(val)) + ' ; dénominateur : √' + dot(n, n) + ' = ' + fmt(N) + '.', 'Distance = **' + frac(Math.abs(val), N) + '**.'] };
  } };

  function make(kind, rnd) { var g = G[kind]; if (!g) throw new Error('drill inconnu : ' + kind); var d = g.make(R(rnd || Math.random)); d.fields.forEach(function (f) { f.a += 0; }); d.kind = kind; d.title = g.title; return d; }
  return { G: G, make: make, check: check, parse: parse, fmt: fmt, rad: rad, frac: frac, kinds: Object.keys(G) };
});
