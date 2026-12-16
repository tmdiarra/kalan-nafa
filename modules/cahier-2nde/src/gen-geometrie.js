/* Générateurs · Géométrie : repérage, vecteurs, colinéarité, rappels (Pythagore, Thalès, volumes, échelles, conversions). */
(function (M) {
  'use strict';
  var X = M.X, n = M.n, par = M.par, Q = M.Q, def = M.def, fq = M.fq, fh = M.fh, v = M.v;
  var CR = 'Repérage et géométrie plane', CV = 'Vecteurs', CM = 'Géométrie et mesures';
  var pt = function (name, x, y) { return name + '(' + n(x) + ' ; ' + n(y) + ')'; };
  var rpt = function (R, lim) { return [R.i(-lim, lim), R.i(-lim, lim)]; };
  var radSol = function (k) { var s = M.simpRad(k); return s.b === 1 ? n(s.a) : M.radStr(s.a, s.b); };

  def('dist_ab', CR, function (R, d) {
    var A, B, dx, dy;
    if (d === 1) { var t = R.p([[3, 4], [6, 8], [5, 12], [8, 6], [4, 3]]); A = rpt(R, 4); dx = t[0] * R.p([1, -1]); dy = t[1] * R.p([1, -1]); }
    else { A = rpt(R, 5); do { dx = R.nz(-6, 6); dy = R.i(-6, 6); } while (dx === 0 && dy === 0); }
    B = [A[0] + dx, A[1] + dy];
    var k = dx * dx + dy * dy, s = M.simpRad(k), val = Math.sqrt(k);
    return X.num('Dans un repère orthonormé, on donne ' + pt('A', A[0], A[1]) + ' et ' + pt('B', B[0], B[1]) + '. Calculer la distance AB (valeur exacte, radical simplifié).', val,
      'AB² = (x<sub>B</sub> − x<sub>A</sub>)² + (y<sub>B</sub> − y<sub>A</sub>)² = ' + par(dx) + '² + ' + par(dy) + '² = ' + k + ', donc AB = √' + k + (s.b === 1 ? ' = ' + s.a : (s.a > 1 ? ' = ' + radSol(k) : '')) + '.', { form: 'radical', exact: true, show: radSol(k) });
  });

  def('midpoint', CR, function (R, d) {
    var A = rpt(R, 7), B = rpt(R, 7);
    if (d === 1) { B = [A[0] + 2 * R.nz(-3, 3), A[1] + 2 * R.nz(-3, 3)]; }
    var m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    return X.nums('Calculer les coordonnées du milieu I du segment [AB] avec ' + pt('A', A[0], A[1]) + ' et ' + pt('B', B[0], B[1]) + '. Réponse : (x ; y).', m,
      'I = (' + fh('x<sub>A</sub> + x<sub>B</sub>', 2) + ' ; ' + fh('y<sub>A</sub> + y<sub>B</sub>', 2) + ') = (' + fh(n(A[0]) + ' + ' + par(B[0]), 2) + ' ; ' + fh(n(A[1]) + ' + ' + par(B[1]), 2) + ') = (' + n(m[0]) + ' ; ' + n(m[1]) + ').');
  });

  def('fourth_vertex', CV, function (R, d) {
    var A = rpt(R, 5), B = rpt(R, 5), C = rpt(R, 5);
    while ((B[0] - A[0]) * (C[1] - B[1]) === (B[1] - A[1]) * (C[0] - B[0])) { A = rpt(R, 5); B = rpt(R, 5); C = rpt(R, 5); }
    var D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]];
    return X.nums('Dans un repère, on donne ' + pt('A', A[0], A[1]) + ', ' + pt('B', B[0], B[1]) + ' et ' + pt('C', C[0], C[1]) + '. Déterminer les coordonnées du point D tel que ABCD soit un parallélogramme. Réponse : (x ; y).', D,
      'ABCD est un parallélogramme ⇔ ' + v('AB') + ' = ' + v('DC') + '. ' + v('AB') + '(' + n(B[0] - A[0]) + ' ; ' + n(B[1] - A[1]) + ') et ' + v('DC') + '(' + n(C[0]) + ' − x<sub>D</sub> ; ' + n(C[1]) + ' − y<sub>D</sub>) donc D(' + n(D[0]) + ' ; ' + n(D[1]) + ').');
  });

  def('vec_coords', CV, function (R, d) {
    var A = rpt(R, 6), B = rpt(R, 6);
    return X.nums('Dans un repère, ' + pt('A', A[0], A[1]) + ' et ' + pt('B', B[0], B[1]) + '. Déterminer les coordonnées du vecteur ' + v('AB') + '. Réponse : (x ; y).', [B[0] - A[0], B[1] - A[1]],
      v('AB') + '(x<sub>B</sub> − x<sub>A</sub> ; y<sub>B</sub> − y<sub>A</sub>) = (' + n(B[0]) + ' − ' + par(A[0]) + ' ; ' + n(B[1]) + ' − ' + par(A[1]) + ') = (' + n(B[0] - A[0]) + ' ; ' + n(B[1] - A[1]) + ').');
  });

  def('vec_ops', CV, function (R, d) {
    var u = [R.nz(-6, 6), R.nz(-6, 6)], w = [R.nz(-6, 6), R.nz(-6, 6)], p = d === 1 ? 1 : R.nz(-4, 4), q = d === 1 ? R.p([1, -1]) : R.nz(-4, 4);
    var co = function (k, name) { return k === 1 ? '' : k === -1 ? '−' : (k < 0 ? '(' + n(k) + ')' : n(k)); };
    var res = [p * u[0] + q * w[0], p * u[1] + q * w[1]];
    var expr = (p === 1 ? '' : p === -1 ? '−' : n(p)) + v('u') + (q < 0 ? ' − ' : ' + ') + (Math.abs(q) === 1 ? '' : Math.abs(q)) + v('w');
    return X.nums('Soient ' + v('u') + '(' + n(u[0]) + ' ; ' + n(u[1]) + ') et ' + v('w') + '(' + n(w[0]) + ' ; ' + n(w[1]) + '). Calculer les coordonnées de ' + expr + '. Réponse : (x ; y).', res,
      'On calcule coordonnée par coordonnée : x = ' + par(p) + ' × ' + par(u[0]) + ' + ' + par(q) + ' × ' + par(w[0]) + ' = ' + n(res[0]) + ' ; y = ' + par(p) + ' × ' + par(u[1]) + ' + ' + par(q) + ' × ' + par(w[1]) + ' = ' + n(res[1]) + '.');
  });

  def('vec_norm', CV, function (R, d) {
    var a, b;
    if (d === 1) { var t = R.p([[3, 4], [5, 12], [6, 8], [8, 15]]); a = t[0] * R.p([1, -1]); b = t[1] * R.p([1, -1]); } else { a = R.nz(-7, 7); b = R.nz(-7, 7); }
    var k = a * a + b * b;
    return X.num('Calculer la norme du vecteur ' + v('u') + '(' + n(a) + ' ; ' + n(b) + ') (valeur exacte, radical simplifié).', Math.sqrt(k),
      '‖' + v('u') + '‖ = √(' + par(a) + '² + ' + par(b) + '²) = √' + k + ' = ' + radSol(k) + '.', { form: 'radical', exact: true, show: radSol(k) });
  });

  def('vec_translation', CV, function (R, d) {
    var A = rpt(R, 6), u = [R.nz(-5, 5), R.nz(-5, 5)];
    return X.nums('Soit ' + pt('A', A[0], A[1]) + ' et ' + v('u') + '(' + n(u[0]) + ' ; ' + n(u[1]) + '). Déterminer les coordonnées du point B, image de A par la translation de vecteur ' + v('u') + '. Réponse : (x ; y).', [A[0] + u[0], A[1] + u[1]],
      'B est l’image de A par la translation de vecteur ' + v('u') + ' ⇔ ' + v('AB') + ' = ' + v('u') + ', donc B(' + n(A[0]) + ' + ' + par(u[0]) + ' ; ' + n(A[1]) + ' + ' + par(u[1]) + ') = (' + n(A[0] + u[0]) + ' ; ' + n(A[1] + u[1]) + ').');
  });

  def('vec_chasles', CV, function (R, d) {
    var L = R.shuffle(['A', 'B', 'C', 'D', 'E', 'F']).slice(0, d === 1 ? 4 : 5), k = L.length - 1, terms = [], i;
    for (i = 0; i < k; i++) terms.push(R.b() || d === 1 ? { t: v(L[i] + L[i + 1]), s: 1 } : { t: v(L[i + 1] + L[i]), s: -1 });
    if (d > 1) terms = R.shuffle(terms);
    var expr = terms.map(function (t, j) { return (j ? (t.s < 0 ? ' − ' : ' + ') : (t.s < 0 ? '−' : '')) + t.t; }).join('');
    var good = v(L[0] + L[k]), bad = [v(L[k] + L[0]), v(L[0] + L[k - 1]), v(L[1] + L[k])];
    return X.pick(R, 'Simplifier : ' + expr + '. Le résultat est le vecteur…', good, bad,
      'On remplace chaque vecteur « à l’envers » par l’opposé du vecteur à l’endroit, puis on applique la relation de Chasles ' + v('XY') + ' + ' + v('YZ') + ' = ' + v('XZ') + ' : on obtient ' + good + '.');
  });

  def('vec_parallelo', CV, function (R, d) {
    var L = R.shuffle(['A', 'B', 'C', 'D', 'E', 'F', 'K', 'L', 'M', 'N', 'P', 'R', 'S', 'T']).slice(0, 4), a = L[0], b = L[1], c = L[2], e = L[3], name = L.join('');
    if (R.b()) {
      var good = v(a + b) + ' = ' + v(e + c);
      return X.pick(R, name + ' est un parallélogramme. Quelle égalité est vraie ?', good, [v(a + b) + ' = ' + v(c + e), v(a + c) + ' = ' + v(b + e), v(a + e) + ' = ' + v(c + b)],
        'Dans un parallélogramme ' + name + ', les côtés opposés sont parallèles et de même longueur : ' + v(a + b) + ' = ' + v(e + c) + ' (et ' + v(a + e) + ' = ' + v(b + c) + ').');
    }
    var g2 = v(a + c) + ' = ' + v(a + b) + ' + ' + v(a + e);
    return X.pick(R, name + ' est un parallélogramme. Quelle égalité est vraie ?', g2, [v(a + c) + ' = ' + v(a + b) + ' − ' + v(a + e), v(a + c) + ' = ' + v(b + a) + ' + ' + v(a + e), v(a + c) + ' = ' + v(a + b) + ' + ' + v(e + a)],
      'Règle du parallélogramme : la diagonale ' + v(a + c) + ' est la somme des deux côtés issus de ' + a + ' : ' + g2 + '.');
  });

  def('parallelogram_check', CV, function (R, d) {
    var A = rpt(R, 4), B = rpt(R, 5), C = rpt(R, 5), yes = R.b(), D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]];
    if (!yes) { D = [D[0] + R.nz(-2, 2), D[1] + R.i(-2, 2)]; }
    var ab = [B[0] - A[0], B[1] - A[1]], dc = [C[0] - D[0], C[1] - D[1]], eq = ab[0] === dc[0] && ab[1] === dc[1];
    return X.vf(R, 'Soit ' + pt('A', A[0], A[1]) + ', ' + pt('B', B[0], B[1]) + ', ' + pt('C', C[0], C[1]) + ' et ' + pt('D', D[0], D[1]) + '. ABCD est-il un parallélogramme ?', eq,
      v('AB') + '(' + n(ab[0]) + ' ; ' + n(ab[1]) + ') et ' + v('DC') + '(' + n(dc[0]) + ' ; ' + n(dc[1]) + '). ' + (eq ? 'Les deux vecteurs sont égaux : ABCD est un parallélogramme.' : 'Ils sont différents : ABCD n’est pas un parallélogramme.'));
  });

  def('colinear_test', CV, function (R, d) {
    if (d === 1) {
      var a = R.nz(-5, 5), b = R.nz(-5, 5), yes = R.b(), k = R.p([-3, -2, 2, 3]), c = a * k, e = yes ? b * k : b * k + R.nz(-2, 2), det = a * e - b * c;
      return X.vf(R, 'Les vecteurs ' + v('u') + '(' + n(a) + ' ; ' + n(b) + ') et ' + v('w') + '(' + n(c) + ' ; ' + n(e) + ') sont-ils colinéaires ?', det === 0,
        'Déterminant : ' + par(a) + ' × ' + par(e) + ' − ' + par(b) + ' × ' + par(c) + ' = ' + n(det) + (det === 0 ? ' = 0 : les vecteurs sont colinéaires.' : ' ≠ 0 : les vecteurs ne sont pas colinéaires.'));
    }
    var b2 = R.nz(-6, 6), c2 = R.nz(-6, 6), e2 = R.nz(-6, 6), off = d === 3 ? R.nz(-4, 4) : 0, kk = Q(b2 * c2, e2), xv = M.qsub(kk, Q(off));
    var first = off ? 'k' + (off > 0 ? ' + ' + off : ' − ' + -off) : 'k';
    return X.num('Déterminer le réel k pour que les vecteurs ' + v('u') + '(' + first + ' ; ' + n(b2) + ') et ' + v('w') + '(' + n(c2) + ' ; ' + n(e2) + ') soient colinéaires.', M.qv(xv),
      'Colinéaires ⇔ (' + first + ') × ' + par(e2) + ' − ' + par(b2) + ' × ' + par(c2) + ' = 0 ⇔ ' + first + ' = ' + M.qs(kk) + (off ? ' ⇔ k = ' + M.qs(xv) : '') + '.', { show: fq(xv) });
  });

  def('collinear_pts', CV, function (R, d) {
    var A = rpt(R, 4), B = [A[0] + R.nz(-3, 3), A[1] + R.nz(-3, 3)], t = R.p([-2, 2, 3, -1]), yes = R.b();
    var C = [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])];
    if (!yes) C = [C[0] + R.nz(-2, 2), C[1] + R.i(-1, 1)];
    var ab = [B[0] - A[0], B[1] - A[1]], ac = [C[0] - A[0], C[1] - A[1]], det = ab[0] * ac[1] - ab[1] * ac[0];
    return X.vf(R, 'Les points ' + pt('A', A[0], A[1]) + ', ' + pt('B', B[0], B[1]) + ' et ' + pt('C', C[0], C[1]) + ' sont-ils alignés ?', det === 0,
      v('AB') + '(' + n(ab[0]) + ' ; ' + n(ab[1]) + ') et ' + v('AC') + '(' + n(ac[0]) + ' ; ' + n(ac[1]) + '). Déterminant : ' + par(ab[0]) + ' × ' + par(ac[1]) + ' − ' + par(ab[1]) + ' × ' + par(ac[0]) + ' = ' + n(det) + (det === 0 ? ' : colinéaires, donc A, B, C sont alignés.' : ' ≠ 0 : A, B, C ne sont pas alignés.'));
  });

  var NATURES = ['isocèle (non rectangle)', 'rectangle (non isocèle)', 'rectangle isocèle', 'quelconque'];
  def('triangle_nature', CR, function (R, d) {
    var t = R.i(0, 3), A = rpt(R, 2), a, b, B, C, m;
    do { a = R.nz(-4, 4); b = R.nz(-4, 4); m = R.p([2, 3, -2]); } while (a === b || a === -b);
    if (t === 0) { B = [A[0] + a, A[1] + b]; C = [A[0] + b, A[1] + a]; }
    else if (t === 1) { B = [A[0] + a, A[1] + b]; C = [A[0] - b * m, A[1] + a * m]; }
    else if (t === 2) { B = [A[0] + a, A[1] + b]; C = [A[0] - b, A[1] + a]; }
    else { B = [A[0] + a, A[1] + b]; C = [A[0] + R.nz(-5, 5), A[1] + R.nz(-5, 5)]; }
    var L = [A, B, C], nm = ['A', 'B', 'C'], mp = R.shuffle([0, 1, 2]);
    var P = mp.map(function (i) { return L[i]; });                    /* le sommet de l'angle droit change de place */
    var s2 = function (p, q) { return (p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1]); };
    var ab = s2(P[0], P[1]), bc = s2(P[1], P[2]), ca = s2(P[2], P[0]);
    var sq = [ab, bc, ca].sort(function (x, y) { return x - y; }), right = sq[0] + sq[1] === sq[2] && sq[0] > 0, iso = ab === bc || bc === ca || ca === ab;
    if (new Set([ab, bc, ca]).size === 1 || sq[0] === 0 || (sq[0] + sq[1] === sq[2] ? false : false)) return M.build('triangle_nature', d, 'again' + a + b + t);
    var idx = right && iso ? 2 : right ? 1 : iso ? 0 : 3;
    return { q: 'Dans un repère orthonormé, on donne ' + pt('A', P[0][0], P[0][1]) + ', ' + pt('B', P[1][0], P[1][1]) + ' et ' + pt('C', P[2][0], P[2][1]) + '. Quelle est la nature du triangle ABC ?', kind: 'choice', opts: NATURES, ans: idx, show: NATURES[idx],
      sol: 'AB² = ' + ab + ', BC² = ' + bc + ', CA² = ' + ca + '. ' + (iso ? 'Deux côtés ont la même longueur : le triangle est isocèle. ' : 'Les trois longueurs sont différentes. ') + (right ? 'De plus ' + sq[0] + ' + ' + sq[1] + ' = ' + sq[2] + ' : d’après la réciproque du théorème de Pythagore, il est rectangle.' : 'La somme des deux plus petits carrés (' + (sq[0] + sq[1]) + ') est différente du plus grand (' + sq[2] + ') : il n’est pas rectangle.') };
  });

  def('proj_axis', CR, function (R, d) {
    var A = rpt(R, 7), t = d === 1 ? R.i(0, 1) : R.i(0, 3), res, txt;
    if (t === 0) { res = [A[0], 0]; txt = 'l’axe des abscisses'; } else if (t === 1) { res = [0, A[1]]; txt = 'l’axe des ordonnées'; }
    else if (t === 2) { var k = R.nz(-5, 5); res = [A[0], k]; txt = 'la droite d’équation y = ' + n(k); } else { var k2 = R.nz(-5, 5); res = [k2, A[1]]; txt = 'la droite d’équation x = ' + n(k2); }
    return X.nums('Dans un repère orthonormé, donner les coordonnées du projeté orthogonal de ' + pt('A', A[0], A[1]) + ' sur ' + txt + '. Réponse : (x ; y).', res,
      'Le projeté orthogonal est le pied de la perpendiculaire menée de A à ' + txt + ' : il garde ' + (t === 0 || t === 2 ? 'l’abscisse ' + n(A[0]) : 'l’ordonnée ' + n(A[1])) + ' et prend l’autre coordonnée de la droite : (' + n(res[0]) + ' ; ' + n(res[1]) + ').');
  });

  /* ---------- rappels de collège utiles au lycée ---------- */
  def('pythagore_side', CM, function (R, d) {
    var tr = R.p([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25]]), a, b, c, hyp = R.b(), rest, q, s;
    if (d === 1) { a = tr[0]; b = tr[1]; c = tr[2]; } else { a = R.i(2, 9); b = R.i(2, 9); c = null; }
    if (hyp) {
      var k = a * a + b * b; q = 'ABC est rectangle en A avec AB = ' + a + ' cm et AC = ' + b + ' cm. Calculer BC (valeur exacte).'; s = 'BC² = AB² + AC² = ' + a * a + ' + ' + b * b + ' = ' + k + ' donc BC = √' + k + ' = ' + radSol(k) + ' cm.';
      return X.num(q, Math.sqrt(k), s, { form: 'radical', exact: true, show: radSol(k) + ' cm' });
    }
    var h = d === 1 ? c : Math.max(a, b) + R.i(1, 4), l = d === 1 ? R.p([a, b]) : Math.min(a, b), k2 = h * h - l * l;
    return X.num('ABC est rectangle en A avec BC = ' + h + ' cm et AB = ' + l + ' cm. Calculer AC (valeur exacte).', Math.sqrt(k2), 'AC² = BC² − AB² = ' + h * h + ' − ' + l * l + ' = ' + k2 + ' donc AC = √' + k2 + ' = ' + radSol(k2) + ' cm.', { form: 'radical', exact: true, show: radSol(k2) + ' cm' });
  });

  def('thales_len', CM, function (R, d) {
    var AB = R.i(6, 15), AM = R.i(2, AB - 2), AC = R.i(6, 20), AN = AM * AC / AB, ans = Math.round(AN * 100) / 100;
    return X.num('Dans le triangle ABC, M ∈ [AB] et N ∈ [AC] avec (MN) // (BC). On donne AB = ' + AB + ' cm, AM = ' + AM + ' cm et AC = ' + AC + ' cm. Calculer AN (arrondir au centième si besoin).', ans,
      'Théorème de Thalès : ' + fh('AM', 'AB') + ' = ' + fh('AN', 'AC') + ' donc AN = ' + fh(AM + ' × ' + AC, AB) + ' = ' + n(ans) + ' cm.', { tol: 0.0051 });
  });

  def('volumes', CM, function (R, d) {
    var t = R.i(0, 3), k, q, s;
    if (t === 0) { var r = R.i(2, 6), h = R.i(3, 10); k = r * r * h; q = 'un cylindre de rayon ' + r + ' cm et de hauteur ' + h + ' cm'; s = 'V = π r² h = π × ' + r + '² × ' + h + ' = ' + k + 'π cm³.'; }
    else if (t === 1) { var r2 = R.p([3, 6]); k = 4 * r2 * r2 * r2 / 3; q = 'une boule de rayon ' + r2 + ' cm'; s = 'V = ' + fh(4, 3) + ' π r³ = ' + fh(4, 3) + ' π × ' + r2 + '³ = ' + k + 'π cm³.'; }
    else if (t === 2) { var r3 = R.i(2, 6), h3 = 3 * R.i(1, 4); k = r3 * r3 * h3 / 3; q = 'un cône de rayon ' + r3 + ' cm et de hauteur ' + h3 + ' cm'; s = 'V = ' + fh(1, 3) + ' π r² h = ' + fh(1, 3) + ' π × ' + r3 + '² × ' + h3 + ' = ' + k + 'π cm³.'; }
    else { var c = R.i(3, 9), h4 = 3 * R.i(1, 5); return X.num('Calculer le volume d’une pyramide de base carrée de côté ' + c + ' cm et de hauteur ' + h4 + ' cm (en cm³).', c * c * h4 / 3, 'V = ' + fh(1, 3) + ' × aire de la base × hauteur = ' + fh(1, 3) + ' × ' + c + '² × ' + h4 + ' = ' + n(c * c * h4 / 3) + ' cm³.'); }
    return X.num('Calculer le volume exact de ' + q + ' (donner la valeur exacte en fonction de π, en cm³).', k * Math.PI, s, { exact: true, show: k + 'π' });
  });

  def('scale_area_vol', CM, function (R, d) {
    var q = R.i(2, 5), p = R.i(1, q - 1);
    while (M.gcd(p, q) !== 1) p = R.i(1, q - 1);
    var vol = d === 3 && R.b(), k = vol ? 3 : 2, base = Math.pow(q, k) * R.i(1, 5), res = base * Math.pow(p, k) / Math.pow(q, k);
    return X.num('Une réduction de rapport ' + fh(p, q) + ' est appliquée à un solide. ' + (vol ? 'Son volume initial est ' + n(base) + ' cm³.' : 'Une de ses faces a pour aire initiale ' + n(base) + ' cm².') + ' Quel est ' + (vol ? 'le volume' : 'l’aire') + ' après réduction (en ' + (vol ? 'cm³' : 'cm²') + ') ?', res,
      'Un rapport k multiplie les longueurs par k, les aires par k² et les volumes par k³ : ' + n(base) + ' × (' + fh(p, q) + ')' + M.sup(k) + ' = ' + n(res) + '.');
  });

  def('conversions', CM, function (R, d) {
    var t = R.i(0, 4), q, a, s;
    if (t === 0) { var ms = R.i(2, 30); a = ms * 3.6; q = 'Convertir ' + n(ms) + ' m/s en km/h.'; s = '1 m/s = 3,6 km/h donc ' + n(ms) + ' × 3,6 = ' + n(a) + ' km/h.'; }
    else if (t === 1) { var kh = R.i(2, 20) * 18; a = kh / 3.6; q = 'Convertir ' + n(kh) + ' km/h en m/s.'; s = 'On divise par 3,6 : ' + n(kh) + ' ÷ 3,6 = ' + n(a) + ' m/s.'; }
    else if (t === 2) { var m2 = R.i(2, 90) / 10; a = m2 * 10000; q = 'Convertir ' + n(m2) + ' m² en cm².'; s = '1 m² = 10 000 cm² donc ' + n(m2) + ' × 10 000 = ' + n(a) + ' cm².'; }
    else if (t === 3) { var h = R.i(1, 4) + R.p([0.25, 0.5, 0.75]); a = h * 60; q = 'Convertir ' + n(h) + ' h en minutes.'; s = n(h) + ' × 60 = ' + n(a) + ' min.'; }
    else { var L = R.i(2, 90) / 10; a = L * 1000; q = 'Convertir ' + n(L) + ' L en cm³.'; s = '1 L = 1 dm³ = 1 000 cm³ donc ' + n(L) + ' × 1 000 = ' + n(a) + ' cm³.'; }
    return X.num(q, Math.round(a * 1e6) / 1e6, s);
  });
})(C2);
