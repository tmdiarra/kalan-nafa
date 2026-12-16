/* Générateurs · Fonctions : image, antécédent, lecture graphique, fonctions affines et droites, fonctions de référence, variations. */
(function (M) {
  'use strict';
  var X = M.X, n = M.n, par = M.par, Q = M.Q, def = M.def, fq = M.fq, fh = M.fh, IV = M.IV, INF = Infinity, sg = M.sg, setQ = M.setQ, signSolve = M.signSolve;
  var CF = 'Fonctions', CG = 'Droites et systèmes';

  /* ---------- image et antécédent ---------- */
  def('fn_image', CF, function (R, d) {
    var k = R.nz(-5, 5), q, v, s;
    if (d === 1) { var a = R.nz(-6, 6), b = R.nz(-9, 9); v = Q(a * k + b); q = 'f(x) = ' + M.poly([b, a]); s = 'f(' + n(k) + ') = ' + par(a) + ' × ' + par(k) + sg(b) + ' = ' + n(v.n) + '.'; }
    else if (d === 2) { var c = [R.nz(-9, 9), R.nz(-6, 6), R.nz(-3, 3)]; v = Q(M.pev(c, k)); q = 'f(x) = ' + M.poly(c); s = 'f(' + n(k) + ') = ' + par(c[2]) + ' × ' + par(k) + '²' + sg(c[1]) + ' × ' + par(k) + sg(c[0]) + ' = ' + n(v.n) + '.'; }
    else {
      var a3 = R.nz(-4, 4), b3 = R.nz(-6, 6), c3 = R.nz(1, 3), d3 = R.nz(-6, 6);
      while (c3 * k + d3 === 0) d3 = R.nz(-6, 6);
      v = Q(a3 * k + b3, c3 * k + d3); q = 'f(x) = ' + fh(M.poly([b3, a3]), M.poly([d3, c3]));
      s = 'f(' + n(k) + ') = ' + fh(n(a3 * k + b3), n(c3 * k + d3)) + ' = ' + fq(v) + '.';
    }
    return X.num('Soit ' + q + '. Calculer l’image de ' + n(k) + ' par f, c’est-à-dire f(' + n(k) + ').', M.qv(v), s, { show: fq(v) });
  });

  def('fn_antecedent', CF, function (R, d) {
    if (d === 1) {
      var a = R.nz(-5, 5), b = R.nz(-9, 9), y = R.nz(-12, 12), r = Q(y - b, a);
      return setQ('Soit f(x) = ' + M.poly([b, a]) + '. Déterminer l’antécédent de ' + n(y) + ' par f.', [r], 'On résout f(x) = ' + n(y) + ' : ' + M.poly([b, a]) + ' = ' + n(y) + ' ⇔ ' + n(a) + 'x = ' + n(y - b) + ' ⇔ x = ' + M.qs(r) + '.');
    }
    var t = R.i(0, 5), a2 = d === 2 ? 1 : R.nz(-3, 3), c = R.nz(-9, 9), y2 = a2 * t * t + c, sols = t === 0 ? [Q(0)] : [Q(-t), Q(t)];
    return setQ('Soit f(x) = ' + M.poly([c, 0, a2]) + '. Déterminer les antécédents de ' + n(y2) + ' par f (écrire ∅ s’il n’y en a pas).', sols,
      'f(x) = ' + n(y2) + ' ⇔ ' + M.poly([c, 0, a2]) + ' = ' + n(y2) + ' ⇔ x² = ' + n(t * t) + (t === 0 ? ' ⇔ x = 0.' : ' ⇔ x = ' + t + ' ou x = −' + t + '.'));
  });

  def('fn_table_read', CF, function (R, d) {
    var a = R.nz(-2, 2), b = R.nz(-4, 4), c = R.nz(-3, 3), xs = [-3, -2, -1, 0, 1, 2, 3], ys = xs.map(function (x) { return a * x * x + b * x + c; });
    var tab = '<table class="vt"><tr><th>x</th>' + xs.map(function (x) { return '<td>' + n(x) + '</td>'; }).join('') + '</tr><tr><th>f(x)</th>' + ys.map(function (y) { return '<td>' + n(y) + '</td>'; }).join('') + '</tr></table>';
    var expr = M.poly([c, b, a]);
    if (d === 1) { var i = R.i(0, 6); return X.num('Le tableau donne quelques valeurs d’une fonction f.' + tab + 'Quelle est l’image de ' + n(xs[i]) + ' par f ?', ys[i], 'On lit la colonne de x = ' + n(xs[i]) + ' : f(' + n(xs[i]) + ') = ' + n(ys[i]) + '.'); }
    var j = R.i(0, 6), y = ys[j], ant = []; xs.forEach(function (x, ii) { if (ys[ii] === y) ant.push(x); });
    return X.set('Le tableau donne quelques valeurs d’une fonction f.' + tab + 'Quels sont les antécédents de ' + n(y) + ' lus dans le tableau ?', ant, 'On cherche dans la deuxième ligne les colonnes où f(x) = ' + n(y) + ' : x = ' + ant.map(n).join(' ou x = ') + '.');
  });

  def('domain_choice', CF, function (R, d) {
    var a = R.i(1, 9), c = R.i(1, 4), t = R.i(0, 5), f, good, why;
    if (t === 0) { f = fh(1, 'x − ' + a); good = 'ℝ∖{' + a + '}'; why = 'Le dénominateur s’annule pour x = ' + a + '.'; }
    else if (t === 1) { f = '√(x − ' + a + ')'; good = '[' + a + ' ; +∞['; why = 'Il faut x − ' + a + ' ≥ 0, soit x ≥ ' + a + '.'; }
    else if (t === 2) { f = '√(' + (c * 2) + 'x − ' + (c * 2 * a) + ')'; good = '[' + a + ' ; +∞['; why = 'Il faut ' + c * 2 + 'x − ' + c * 2 * a + ' ≥ 0, soit x ≥ ' + a + '.'; }
    else if (t === 3) { f = fh('x + ' + R.i(1, 9), c + 'x + ' + c * a); good = 'ℝ∖{−' + a + '}'; why = 'Le dénominateur s’annule pour ' + c + 'x + ' + c * a + ' = 0, soit x = −' + a + '.'; }
    else if (t === 4) { f = fh(1, '√(x − ' + a + ')'); good = ']' + a + ' ; +∞['; why = 'Il faut x − ' + a + ' > 0 : la racine doit être strictement positive car elle est au dénominateur.'; }
    else { f = 'x² − ' + a + 'x + ' + c; good = 'ℝ'; why = 'Un polynôme est défini pour tout réel.'; }
    var all = ['ℝ', 'ℝ∖{' + a + '}', 'ℝ∖{−' + a + '}', '[' + a + ' ; +∞[', ']' + a + ' ; +∞[', ']−∞ ; ' + a + ']'];
    var bad = R.shuffle(all.filter(function (o) { return o !== good; })).slice(0, 3);
    return X.pick(R, 'Quel est l’ensemble de définition de la fonction f : x ↦ ' + f + ' ?', good, bad, why);
  });

  def('pt_on_curve', CF, function (R, d) {
    var c = [R.nz(-6, 6), R.nz(-4, 4), R.nz(1, 2) * (R.b() ? 1 : -1)], k = R.nz(-4, 4), v = M.pev(c, k), yes = R.b(), y = yes ? v : v + R.nz(-3, 3);
    return X.vf(R, 'Soit f(x) = ' + M.poly(c) + ' et 𝒞 sa courbe représentative. Le point A(' + n(k) + ' ; ' + n(y) + ') appartient-il à 𝒞 ?', yes,
      'On calcule f(' + n(k) + ') = ' + n(v) + '. ' + (yes ? 'C’est bien l’ordonnée de A : A ∈ 𝒞.' : 'Or l’ordonnée de A est ' + n(y) + ' ≠ ' + n(v) + ' : A ∉ 𝒞.'));
  });

  /* ---------- lecture graphique ---------- */
  var X0 = -3, NN = 8;
  function mkYs(R) {
    var ys, tries = 0, i, y, mx, mn, ok;
    do {
      ys = [R.i(-3, 3)];
      for (i = 1; i < NN; i++) { y = ys[i - 1] + R.nz(-3, 3); y = Math.max(-5, Math.min(5, y)); ys.push(y); }
      mx = Math.max.apply(null, ys); mn = Math.min.apply(null, ys);
      ok = mx - mn >= 5 && ys.every(function (v, j) { return j === 0 || v !== ys[j - 1]; }) && mx > 0 && mn < 0;
      tries++;
    } while (!ok && tries < 200);
    return ys;
  }
  function svg(ys) {
    var xs0 = X0 - 1, xs1 = X0 + ys.length, lo = Math.min.apply(null, ys.concat(0)) - 1, hi = Math.max.apply(null, ys.concat(0)) + 1, U = 26;
    var W = (xs1 - xs0) * U, H = (hi - lo) * U, gx = function (x) { return (x - xs0) * U; }, gy = function (y) { return (hi - y) * U; }, s = '', i;
    for (i = xs0; i <= xs1; i++) s += '<line x1="' + gx(i) + '" y1="0" x2="' + gx(i) + '" y2="' + H + '" class="g"/>';
    for (i = lo; i <= hi; i++) s += '<line x1="0" y1="' + gy(i) + '" x2="' + W + '" y2="' + gy(i) + '" class="g"/>';
    s += '<line x1="0" y1="' + gy(0) + '" x2="' + W + '" y2="' + gy(0) + '" class="ax"/><line x1="' + gx(0) + '" y1="0" x2="' + gx(0) + '" y2="' + H + '" class="ax"/>';
    for (i = xs0 + 1; i < xs1; i++) if (i) s += '<text x="' + gx(i) + '" y="' + (gy(0) + 12) + '" text-anchor="middle">' + n(i) + '</text>';
    for (i = lo + 1; i < hi; i++) if (i) s += '<text x="' + (gx(0) - 4) + '" y="' + (gy(i) + 4) + '" text-anchor="end">' + n(i) + '</text>';
    s += '<polyline class="cv" fill="none" points="' + ys.map(function (y, j) { return gx(X0 + j) + ',' + gy(y); }).join(' ') + '"/>';
    ys.forEach(function (y, j) { s += '<circle class="pt" cx="' + gx(X0 + j) + '" cy="' + gy(y) + '" r="3"/>'; });
    return '<svg class="gr" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="Courbe d’une fonction f">' + s + '</svg>';
  }
  function fAt(ys, x) { var i = Math.floor(x - X0); if (i >= ys.length - 1) return ys[ys.length - 1]; if (i < 0) return ys[0]; return ys[i] + (ys[i + 1] - ys[i]) * (x - X0 - i); }
  /* abscisses où f(x)=k ; null si une portion plate est à ce niveau ou si une abscisse n'est pas un demi-entier */
  function cross(ys, k) {
    var out = [], i, a, b, x;
    for (i = 0; i < ys.length; i++) {
      a = ys[i];
      if (a === k) out.push(X0 + i);
      if (i < ys.length - 1) {
        b = ys[i + 1];
        if (a === k && b === k) return null;
        if ((a - k) * (b - k) < 0) { x = X0 + i + (k - a) / (b - a); if (Math.abs(x * 2 - Math.round(x * 2)) > 1e-9) return null; out.push(x); }
      }
    }
    return out;
  }
  var CAP = 'La courbe ci-dessous représente une fonction f définie sur [−3 ; 4].';

  def('graph_image', CF, function (R, d) {
    var ys = mkYs(R), i = R.i(0, NN - 1), j = (i + R.i(2, 5)) % NN;
    if (d === 1) return X.num(CAP + svg(ys) + 'Lire graphiquement f(' + n(X0 + i) + ').', ys[i], 'On se place en x = ' + n(X0 + i) + ' sur l’axe horizontal, on monte jusqu’à la courbe, on lit l’ordonnée : f(' + n(X0 + i) + ') = ' + n(ys[i]) + '.');
    return X.nums(CAP + svg(ys) + 'Lire graphiquement f(' + n(X0 + i) + ') et f(' + n(X0 + j) + '). Donner le couple (f(' + n(X0 + i) + ') ; f(' + n(X0 + j) + ')).', [ys[i], ys[j]], 'On lit f(' + n(X0 + i) + ') = ' + n(ys[i]) + ' et f(' + n(X0 + j) + ') = ' + n(ys[j]) + '.');
  });

  def('graph_antecedents', CF, function (R, d) {
    var ys, k, c, t = 0;
    do { ys = mkYs(R); k = d === 3 && R.b() ? Math.max.apply(null, ys) + 1 : R.p(ys); c = cross(ys, k); t++; } while ((!c || (d === 1 && c.length > 2) || (d > 1 && c.length > 3)) && t < 300);
    c = c || [];
    return X.set(CAP + svg(ys) + 'Déterminer les antécédents de ' + n(k) + ' par f. (Écrire ∅ s’il n’y en a pas.)', c,
      'On trace la droite horizontale d’équation y = ' + n(k) + ' et on lit les abscisses des points d’intersection avec la courbe : ' + (c.length ? 'x = ' + c.map(n).join(' ; ') : 'aucun point, donc aucun antécédent') + '.');
  });

  def('graph_extremum', CF, function (R, d) {
    var ys = mkYs(R), a = d === 1 ? 0 : R.i(0, 3), b = d === 1 ? NN - 1 : R.i(a + 3, NN - 1), part = ys.slice(a, b + 1);
    var mn = Math.min.apply(null, part), mx = Math.max.apply(null, part);
    return X.nums(CAP + svg(ys) + 'Sur l’intervalle [' + n(X0 + a) + ' ; ' + n(X0 + b) + '], donner le minimum puis le maximum de f. Réponse : (minimum ; maximum).', [mn, mx],
      'Sur cet intervalle, le point le plus bas de la courbe a pour ordonnée ' + n(mn) + ' et le plus haut ' + n(mx) + '.');
  });

  def('graph_variation', CF, function (R, d) {
    var ys, t = 0, dec, others;
    do {
      ys = mkYs(R); var all = [], decs = [], i, j, isDec;
      for (i = 0; i < NN; i++) for (j = i + 1; j < NN; j++) {
        isDec = true; for (var m = i; m < j; m++) if (ys[m + 1] >= ys[m]) isDec = false;
        (isDec ? decs : all).push([i, j]);
      }
      dec = decs.filter(function (p) { return p[1] - p[0] >= (d === 1 ? 1 : 2) || decs.length < 3; });
      t++;
    } while ((!decs.length || all.length < 3) && t < 300);
    var good = R.p(decs.length ? (dec.length ? dec : decs) : [[0, 1]]);
    var bad = R.shuffle(all).slice(0, 3), txt = function (p) { return '[' + n(X0 + p[0]) + ' ; ' + n(X0 + p[1]) + ']'; };
    return X.pick(R, CAP + svg(ys) + 'Sur lequel de ces intervalles f est-elle strictement décroissante ?', txt(good), bad.map(txt),
      'f est décroissante quand la courbe « descend » en allant de la gauche vers la droite : c’est le cas sur ' + txt(good) + ' (les autres intervalles contiennent une montée).');
  });

  def('graph_ineq', CF, function (R, d) {
    var ys, t = 0, c, op = R.p(['≥', '≤', '>', '<']);
    do { ys = mkYs(R); c = cross(ys, 0); t++; } while ((!c || c.length < 1 || c.length > 4) && t < 300);
    c = c || [];
    var f = function (x) { return fAt(ys, x); }, parts = signSolve(f, c.map(function (x) { return Q(Math.round(x * 2), 2); }), [], op, [X0, X0 + NN - 1]);
    return X.ivl(CAP + svg(ys) + 'Résoudre graphiquement f(x) ' + op + ' 0 sur [−3 ; 4]. (Réponse sous forme d’intervalle(s) ; écrire ∅ si l’ensemble est vide.)', parts,
      'On repère les abscisses où la courbe coupe l’axe horizontal (' + (c.length ? c.map(n).join(' ; ') : 'aucune') + ') puis on garde les parties de courbe ' + (op === '≥' || op === '>' ? 'au-dessus' : 'au-dessous') + ' de l’axe. S = ' + M.ivStr(parts) + '.');
  });

  /* ---------- fonctions affines et droites ---------- */
  function linQ(a, b) {
    var s = '';
    if (a.n !== 0) s += (a.n < 0 ? '−' : '') + (Math.abs(a.n) === a.d ? '' : (a.d === 1 ? Math.abs(a.n) : fh(Math.abs(a.n), a.d))) + 'x';
    if (b.n !== 0) s += (s ? (b.n < 0 ? ' − ' : ' + ') : (b.n < 0 ? '−' : '')) + (b.d === 1 ? Math.abs(b.n) : fh(Math.abs(b.n), b.d));
    return s || '0';
  }
  function refQ(a, b) { return '(' + a.n + '/' + a.d + ')*x+(' + b.n + '/' + b.d + ')'; }
  function twoPts(R, d) {
    var x1 = R.nz(-5, 5), x2, y1, y2, a, b;
    if (d === 1) { var s = R.nz(-4, 4), p = R.nz(-6, 6); x2 = x1 + R.nz(-4, 4); y1 = s * x1 + p; y2 = s * x2 + p; }
    else { x2 = x1 + R.nz(-5, 5); y1 = R.nz(-6, 6); y2 = R.nz(-6, 6); }
    a = Q(y2 - y1, x2 - x1); b = M.qsub(Q(y1), M.qmul(a, Q(x1)));
    return { x1: x1, y1: y1, x2: x2, y2: y2, a: a, b: b };
  }
  var slopeSol = function (P) { return 'Coefficient directeur : a = ' + fh('y<sub>B</sub> − y<sub>A</sub>', 'x<sub>B</sub> − x<sub>A</sub>') + ' = ' + fh(n(P.y2) + ' − ' + par(P.y1), n(P.x2) + ' − ' + par(P.x1)) + ' = ' + fq(P.a) + '. '; };

  def('affine_from_pts', CF, function (R, d) {
    var P = twoPts(R, d);
    return X.expr('Soit f une fonction affine telle que f(' + n(P.x1) + ') = ' + n(P.y1) + ' et f(' + n(P.x2) + ') = ' + n(P.y2) + '. Déterminer l’expression de f(x).', refQ(P.a, P.b), 'f(x) = ' + linQ(P.a, P.b),
      'f(x) = ax + b avec a = ' + fh(n(P.y2) + ' − ' + par(P.y1), n(P.x2) + ' − ' + par(P.x1)) + ' = ' + fq(P.a) + '. Puis b = f(' + n(P.x1) + ') − a × ' + par(P.x1) + ' = ' + fq(P.b) + '.');
  });

  def('line_eq_pts', CG, function (R, d) {
    var P = twoPts(R, d), A = 'A(' + n(P.x1) + ' ; ' + n(P.y1) + ')', B = 'B(' + n(P.x2) + ' ; ' + n(P.y2) + ')';
    if (d === 3 && R.i(0, 3) === 0) {
      var yb = P.y1 + R.nz(-5, 5); if (yb === P.y1) yb++;
      return X.text('Déterminer l’équation de la droite (AB) avec A(' + n(P.x1) + ' ; ' + n(P.y1) + ') et B(' + n(P.x1) + ' ; ' + n(yb) + '). (Écrire x = … ou y = …)', ['x=' + P.x1], 'x = ' + n(P.x1), 'A et B ont la même abscisse : la droite (AB) est verticale, son équation est x = ' + n(P.x1) + ' (elle n’a pas d’équation réduite y = ax + b).');
    }
    return X.expr('Déterminer l’équation réduite de la droite (AB) avec ' + A + ' et ' + B + '. (Écrire y = …)', refQ(P.a, P.b), 'y = ' + linQ(P.a, P.b),
      slopeSol(P) + 'Puis b = y<sub>A</sub> − a x<sub>A</sub> = ' + fq(P.b) + '.');
  });

  def('affine_coef', CG, function (R, d) {
    var P = twoPts(R, d);
    return X.num('Dans un repère, on donne A(' + n(P.x1) + ' ; ' + n(P.y1) + ') et B(' + n(P.x2) + ' ; ' + n(P.y2) + '). Calculer le coefficient directeur de la droite (AB).', M.qv(P.a), slopeSol(P), { show: fq(P.a) });
  });

  def('affine_var_choice', CF, function (R, d) {
    var a = R.nz(-5, 5), b = R.nz(-9, 9), r = Q(-b, a), rs = M.qs(r);
    var s1 = 'f est strictement croissante et f(x) > 0 pour x > ' + rs, s2 = 'f est strictement croissante et f(x) > 0 pour x < ' + rs,
      s3 = 'f est strictement décroissante et f(x) > 0 pour x > ' + rs, s4 = 'f est strictement décroissante et f(x) > 0 pour x < ' + rs;
    return X.pick(R, 'Soit f(x) = ' + M.poly([b, a]) + '. Quelle affirmation est correcte ?', a > 0 ? s1 : s4, [a > 0 ? s2 : s3, a > 0 ? s3 : s2, a > 0 ? s4 : s1],
      'Le coefficient directeur est ' + n(a) + (a > 0 ? ' > 0 : f est croissante' : ' < 0 : f est décroissante') + '. f s’annule en x = ' + rs + ' ; elle est positive ' + (a > 0 ? 'à droite' : 'à gauche') + ' de cette valeur.');
  });

  def('line_eq_parallel', CG, function (R, d) {
    var m = d === 3 ? Q(R.nz(-5, 5), 2) : Q(R.nz(-4, 4)), p = R.nz(-6, 6), a = R.nz(-4, 4), b = R.nz(-6, 6), c = M.qsub(Q(b), M.qmul(m, Q(a)));
    return X.expr('La droite d a pour équation y = ' + linQ(m, Q(p)) + '. Déterminer l’équation réduite de la droite parallèle à d passant par A(' + n(a) + ' ; ' + n(b) + ').', refQ(m, c), 'y = ' + linQ(m, c),
      'Deux droites parallèles ont le même coefficient directeur : a = ' + fq(m) + '. Puis b = ' + n(b) + ' − ' + fq(m) + ' × ' + par(a) + ' = ' + fq(c) + '.');
  });

  def('line_inter', CG, function (R, d) {
    var a1, a2, b1, b2;
    do { a1 = R.nz(-4, 4); a2 = R.nz(-4, 4); } while (a1 === a2);
    if (d === 1) { var x0 = R.nz(-5, 5), y0 = R.nz(-6, 6); b1 = y0 - a1 * x0; b2 = y0 - a2 * x0; } else { b1 = R.nz(-8, 8); b2 = R.nz(-8, 8); }
    var x = Q(b2 - b1, a1 - a2), y = M.qadd(M.qmul(Q(a1), x), Q(b1));
    return X.nums('Déterminer les coordonnées du point d’intersection des droites d₁ : y = ' + M.poly([b1, a1]) + ' et d₂ : y = ' + M.poly([b2, a2]) + '. Réponse : (x ; y).', [M.qv(x), M.qv(y)],
      'On résout ' + M.poly([b1, a1]) + ' = ' + M.poly([b2, a2]) + ' : ' + n(a1 - a2) + 'x = ' + n(b2 - b1) + ' donc x = ' + M.qs(x) + ', puis y = ' + M.qs(y) + '.', { show: '(' + M.qs(x) + ' ; ' + M.qs(y) + ')' });
  });

  def('pt_on_line', CG, function (R, d) {
    var a = R.nz(-4, 4), b = R.nz(-6, 6), x = R.nz(-5, 5), yes = R.b(), v = a * x + b, y = yes ? v : v + R.nz(-3, 3);
    return X.vf(R, 'Le point M(' + n(x) + ' ; ' + n(y) + ') appartient-il à la droite d’équation y = ' + M.poly([b, a]) + ' ?', yes,
      'Pour x = ' + n(x) + ', on trouve ' + n(v) + '. ' + (yes ? 'C’est l’ordonnée de M : M appartient à la droite.' : 'L’ordonnée de M est ' + n(y) + ' ≠ ' + n(v) + ' : M n’appartient pas à la droite.'));
  });

  /* ---------- fonctions de référence ---------- */
  var REFS = [
    { nm: function (v) { return v + '²'; }, ex: 'carré', mono: function (p, q) { return p >= 0 ? 'inc' : q <= 0 ? 'dec' : null; }, ivs: [[1, 6], [-6, -1], [0, 5], [-5, 0], [-4, 5]] },
    { nm: function (v) { return '1/' + v; }, ex: 'inverse', mono: function (p, q) { return 'dec'; }, ivs: [[1, 8], [-8, -1], [2, 9], [-9, -2]] },
    { nm: function (v) { return '√' + v; }, ex: 'racine carrée', mono: function () { return 'inc'; }, ivs: [[0, 9], [1, 12], [4, 20]] },
    { nm: function (v) { return v + '³'; }, ex: 'cube', mono: function () { return 'inc'; }, ivs: [[-5, 5], [1, 6], [-6, -1]] }
  ];
  def('ref_compare', CF, function (R, d) {
    var f = R.p(REFS), iv = R.p(f.ivs), m = f.mono(iv[0], iv[1]);
    var pa = iv[0], qb = iv[1], lo = n(pa), hi = n(qb);
    var good = m === 'inc' ? f.nm('a') + ' < ' + f.nm('b') : m === 'dec' ? f.nm('a') + ' > ' + f.nm('b') : 'On ne peut pas conclure';
    var bad = [f.nm('a') + ' < ' + f.nm('b'), f.nm('a') + ' > ' + f.nm('b'), f.nm('a') + ' = ' + f.nm('b'), 'On ne peut pas conclure'].filter(function (o) { return o !== good; });
    return X.pick(R, 'Soient a et b deux réels tels que ' + lo + ' ≤ a < b ≤ ' + hi + '. Comparer ' + f.nm('a') + ' et ' + f.nm('b') + '.', good, bad,
      'La fonction ' + f.ex + ' est ' + (m === 'inc' ? 'strictement croissante' : m === 'dec' ? 'strictement décroissante' : 'décroissante sur ]−∞ ; 0] puis croissante sur [0 ; +∞[, donc on ne peut pas conclure sur [' + lo + ' ; ' + hi + '] qui contient 0') + (m ? ' sur [' + lo + ' ; ' + hi + '] : l’ordre est ' + (m === 'inc' ? 'conservé.' : 'inversé.') : '.'));
  });

  def('ref_equations', CF, function (R, d) {
    var t = d === 1 ? R.i(0, 1) : R.i(0, 4);
    if (t === 0) {
      var p = R.nz(-9, 9), q = d === 1 ? 1 : R.i(1, 5);
      while (M.gcd(p, q) !== 1) p = R.nz(-9, 9);
      return setQ('Résoudre dans ℝ : ' + fh(1, 'x') + ' = ' + (q === 1 ? n(p) : M.fr(p, q)) + '.', [Q(q, p)], 'Deux nombres non nuls sont égaux si leurs inverses le sont : x = 1 ÷ ' + (q === 1 ? par(p) : '(' + M.fr(p, q) + ')') + ' = ' + M.qs(Q(q, p)) + '.');
    }
    if (t === 1) { var k = R.i(0, 9); return setQ('Résoudre dans ℝ : √x = ' + k + '.', [Q(k * k)], 'On élève au carré (les deux membres sont positifs) : x = ' + k + '² = ' + k * k + '.'); }
    if (t === 2) { var c = R.nz(-5, 5); return setQ('Résoudre dans ℝ : x³ = ' + n(c * c * c) + '.', [Q(c)], 'La fonction cube est strictement croissante : elle prend chaque valeur une seule fois ; ' + par(c) + '³ = ' + n(c * c * c) + ' donc x = ' + n(c) + '.'); }
    if (t === 3) { var kk = R.i(1, 9); return setQ('Résoudre dans ℝ : √x = −' + kk + '.', [], 'Une racine carrée est toujours positive ou nulle : aucune solution.'); }
    return setQ('Résoudre dans ℝ : ' + fh(1, 'x') + ' = 0.', [], 'Un inverse n’est jamais nul : l’équation n’a aucune solution.');
  });

  def('sq_ineq', CF, function (R, d) {
    var op = R.p(['≥', '≤', '>', '<']), k = d === 3 ? R.p([0, -R.i(1, 9), R.i(1, 12)]) : R.i(1, 12), parts, s;
    var kk = k > 0 ? k * k : k;
    if (kk > 0) { parts = signSolve(function (x) { return x * x - kk; }, [Q(-k), Q(k)], [], op); s = 'x² ' + op + ' ' + kk + ' : les solutions de x² = ' + kk + ' sont −' + k + ' et ' + k + '. La parabole est ' + (op === '≥' || op === '>' ? 'au-dessus' : 'au-dessous') + ' de la droite y = ' + kk + ' ' + (op === '≥' || op === '>' ? 'à l’extérieur' : 'entre') + ' des solutions. S = ' + M.ivStr(parts) + '.'; }
    else if (kk === 0) { parts = signSolve(function (x) { return x * x; }, [Q(0)], [], op); s = 'x² est positif ou nul, et nul seulement en 0. S = ' + M.ivStr(parts) + '.'; }
    else { parts = (op === '≥' || op === '>') ? [IV(-INF, INF, false, false)] : []; s = 'Un carré est toujours ≥ 0 > ' + kk + ' : ' + (parts.length ? 'l’inégalité est vraie pour tout réel, S = ℝ.' : 'l’inégalité n’est jamais vraie, S = ∅.'); }
    var ans = parts;
    return X.ivl('Résoudre dans ℝ : x² ' + op + ' ' + n(kk) + '. (Écrire ℝ pour l’ensemble des réels, ∅ si aucun réel ne convient.)', ans, s);
  });

  /* ---------- tableaux de variations ---------- */
  function vtab(xs, ys) {
    var r1 = '<th>x</th>', r2 = '<th>f(x)</th>', i;
    for (i = 0; i < xs.length; i++) { r1 += '<td>' + n(xs[i]) + '</td>' + (i < xs.length - 1 ? '<td></td>' : ''); r2 += '<td><b>' + n(ys[i]) + '</b></td>' + (i < xs.length - 1 ? '<td class="ar">' + (ys[i + 1] > ys[i] ? '↗' : '↘') + '</td>' : ''); }
    return '<table class="vt"><tr>' + r1 + '</tr><tr>' + r2 + '</tr></table>';
  }
  function mkVar(R, k) {
    var xs = [R.i(-6, -3)], ys = [R.i(-5, 5)], up = R.b(), i;
    for (i = 1; i < k; i++) { xs.push(xs[i - 1] + R.i(3, 5)); ys.push(ys[i - 1] + (up ? 1 : -1) * R.i(2, 6)); up = !up; }
    return { xs: xs, ys: ys };
  }
  def('var_table_compare', CF, function (R, d) {
    var T = mkVar(R, d === 3 ? 4 : 3), xs = T.xs, ys = T.ys, i = R.i(0, xs.length - 2), p, q, good, s;
    if (d < 3) {
      p = R.i(xs[i] + 1, xs[i + 1] - 2); q = R.i(p + 1, xs[i + 1] - 1);
      good = ys[i + 1] > ys[i] ? 'f(' + n(p) + ') < f(' + n(q) + ')' : 'f(' + n(p) + ') > f(' + n(q) + ')';
      s = n(p) + ' et ' + n(q) + ' sont dans [' + n(xs[i]) + ' ; ' + n(xs[i + 1]) + '] où f est ' + (ys[i + 1] > ys[i] ? 'croissante : l’ordre est conservé' : 'décroissante : l’ordre est inversé') + '.';
    } else {
      var j = i === 0 ? 1 : 0, lo1 = Math.min(ys[i], ys[i + 1]), hi1 = Math.max(ys[i], ys[i + 1]), lo2 = Math.min(ys[j], ys[j + 1]), hi2 = Math.max(ys[j], ys[j + 1]);
      if (Math.max(lo1, lo2) >= Math.min(hi1, hi2)) return M.build('var_table_compare', d, 'again' + xs.join('') + ys.join(''));
      p = R.i(xs[i] + 1, xs[i + 1] - 1); q = R.i(xs[j] + 1, xs[j + 1] - 1);
      good = 'On ne peut pas conclure'; s = n(p) + ' et ' + n(q) + ' ne sont pas dans le même intervalle de monotonie et les valeurs possibles de f(' + n(p) + ') et f(' + n(q) + ') se chevauchent : le tableau ne suffit pas à comparer.';
    }
    var A = 'f(' + n(p) + ')', B = 'f(' + n(q) + ')';
    return X.pick(R, 'Voici le tableau de variations d’une fonction f.' + vtab(xs, ys) + 'Que peut-on dire de ' + A + ' et ' + B + ' ?', good,
      [A + ' < ' + B, A + ' > ' + B, 'On ne peut pas conclure'].filter(function (o) { return o !== good; }).concat(good === 'On ne peut pas conclure' ? [A + ' = ' + B] : []).slice(0, 3), s);
  });

  def('var_table_extrema', CF, function (R, d) {
    var T = mkVar(R, d === 1 ? 3 : 4), xs = T.xs, ys = T.ys, mx = Math.max.apply(null, ys), mn = Math.min.apply(null, ys);
    if (ys.filter(function (v) { return v === mx; }).length > 1 || ys.filter(function (v) { return v === mn; }).length > 1) return M.build('var_table_extrema', d, 'again' + ys.join(''));
    var wantMax = R.b(), v = wantMax ? mx : mn, x = xs[ys.indexOf(v)];
    return X.nums('Voici le tableau de variations d’une fonction f définie sur [' + n(xs[0]) + ' ; ' + n(xs[xs.length - 1]) + '].' + vtab(xs, ys) + 'Donner le ' + (wantMax ? 'maximum' : 'minimum') + ' de f sur cet intervalle et la valeur de x où il est atteint. Réponse : (' + (wantMax ? 'maximum' : 'minimum') + ' ; x).', [v, x],
      'On repère la plus ' + (wantMax ? 'grande' : 'petite') + ' valeur de la ligne f(x) : ' + n(v) + ', atteinte pour x = ' + n(x) + '.');
  });

  def('rate', CF, function (R, d) {
    var a = R.nz(-6, 6), b = a + R.nz(1, 6), q, v, s;
    if (d === 1) { var m = R.nz(-5, 5), p = R.nz(-9, 9); v = Q(m); q = 'f(x) = ' + M.poly([p, m]); s = 'Pour une fonction affine, le taux de variation est constant et vaut le coefficient directeur ' + n(m) + '. Vérification : ' + fh('f(' + n(b) + ') − f(' + n(a) + ')', n(b) + ' − ' + par(a)) + ' = ' + n(m) + '.'; }
    else if (d === 2) { v = Q(a + b); q = 'f(x) = x²'; s = fh('f(' + n(b) + ') − f(' + n(a) + ')', n(b) + ' − ' + par(a)) + ' = ' + fh(n(b * b) + ' − ' + n(a * a), n(b - a)) + ' = ' + n(a + b) + ' (car b² − a² = (b − a)(b + a)).'; }
    else { if (a === 0 || b === 0) { a = 2; b = 5; } v = Q(-1, a * b); q = 'f(x) = 1/x'; s = fh('1/' + par(b) + ' − 1/' + par(a), n(b) + ' − ' + par(a)) + ' = ' + fh(fh(n(a - b), n(a * b)), n(b - a)) + ' = ' + fq(v) + ' (ici a × b = ' + n(a * b) + ').'; }
    return X.num('Soit ' + q + '. Calculer le taux de variation de f entre ' + n(a) + ' et ' + n(b) + ' : ' + fh('f(' + n(b) + ') − f(' + n(a) + ')', n(b) + ' − ' + par(a)) + '.', M.qv(v), s, { show: fq(v) });
  });

  def('fn_model_rect', CF, function (R, d) {
    var p = R.i(5, 15), k = R.i(1, p - 1);
    var head = 'On dispose de ' + 2 * p + ' m de grillage pour entourer un enclos rectangulaire. On note x sa longueur (en m) avec 0 < x < ' + p + '. Sa largeur est alors ' + p + ' − x et son aire est A(x) = x(' + p + ' − x). ';
    if (d === 1) return X.num(head + 'Calculer l’aire de l’enclos pour x = ' + k + '.', k * (p - k), 'A(' + k + ') = ' + k + ' × (' + p + ' − ' + k + ') = ' + k + ' × ' + (p - k) + ' = ' + k * (p - k) + ' m².');
    if (d === 2) return setQ(head + 'Pour quelles valeurs de x l’aire vaut-elle ' + k * (p - k) + ' m² ? (Donner toutes les solutions.)', k === p - k ? [Q(k)] : [Q(k), Q(p - k)],
      'x(' + p + ' − x) = ' + k * (p - k) + ' est vérifiée par x = ' + k + ' (largeur ' + (p - k) + ') et, par symétrie du rectangle, par x = ' + (p - k) + '.');
    return X.nums(head + 'Pour quelle valeur de x l’aire est-elle maximale, et quelle est cette aire maximale ? On admet que A(x) est maximale lorsque x et ' + p + ' − x sont égaux. Réponse : (x ; aire).', [p / 2, p * p / 4],
      'Pour un périmètre donné, l’aire est maximale quand le rectangle est un carré : x = ' + p + '/2 = ' + n(p / 2) + ' et A = ' + n(p / 2) + ' × ' + n(p / 2) + ' = ' + n(p * p / 4) + ' m².');
  });
})(C2);
