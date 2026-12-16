/* Générateurs · Statistiques, probabilités, échantillonnage, logique, algorithmique (Python) et problèmes. */
(function (M) {
  'use strict';
  var X = M.X, n = M.n, par = M.par, Q = M.Q, def = M.def, fq = M.fq, fh = M.fh, IV = M.IV, esc = M.esc;
  var CS = 'Statistiques', CP = 'Probabilités', CL = 'Logique et ensembles', CA = 'Algorithmique et Python', CB = 'Problèmes';
  var list = function (a) { return a.map(n).join(' ; '); };
  var sorted = function (a) { return a.slice().sort(function (x, y) { return x - y; }); };
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  function series(R, len, lo, hi) { var a = [], i; for (i = 0; i < len; i++) a.push(R.i(lo, hi)); return a; }
  function median(s) { var k = s.length; return k % 2 ? s[(k - 1) / 2] : (s[k / 2 - 1] + s[k / 2]) / 2; }
  function quart(s, p) { return s[Math.ceil(s.length * p) - 1]; }

  /* ---------- statistiques ---------- */
  def('mean', CS, function (R, d) {
    var len = R.p([4, 5, 10]), a = series(R, len, 2, d === 1 ? 15 : 20), sum = a.reduce(function (x, y) { return x + y; }, 0), m = sum / len;
    return X.num('Voici les notes d’un élève : ' + list(a) + '. Calculer la moyenne de cette série.', m, 'Somme : ' + a.map(n).join(' + ') + ' = ' + n(sum) + ' ; moyenne = ' + n(sum) + ' ÷ ' + len + ' = ' + n(m) + '.');
  });

  def('mean_weighted', CS, function (R, d) {
    var N = R.p([20, 25, 50]), k = d === 1 ? 4 : 5, vals = [], eff = [], left = N, i;
    for (i = 0; i < k; i++) vals.push(R.i(0, 20));
    vals = sorted(Array.from(new Set(vals))); k = vals.length;
    for (i = 0; i < k - 1; i++) { var e = R.i(1, Math.max(1, left - (k - 1 - i))); eff.push(e); left -= e; } eff.push(left);
    var S = 0; eff.forEach(function (e, j) { S += e * vals[j]; });
    var tab = '<table class="vt"><tr><th>Valeur</th>' + vals.map(function (v) { return '<td>' + n(v) + '</td>'; }).join('') + '</tr><tr><th>Effectif</th>' + eff.map(function (v) { return '<td>' + n(v) + '</td>'; }).join('') + '</tr></table>';
    return X.num('Voici la répartition des notes d’une classe de ' + N + ' élèves.' + tab + 'Calculer la moyenne de la série.', S / N,
      'Moyenne = ' + fh(vals.map(function (v, j) { return eff[j] + '×' + n(v); }).join(' + '), N) + ' = ' + fh(n(S), N) + ' = ' + n(S / N) + '.');
  });

  def('median', CS, function (R, d) {
    var len = d === 1 ? R.p([5, 7, 9]) : R.p([6, 8, 9, 10, 11]), a = series(R, len, 1, 30), s = sorted(a), m = median(s);
    return X.num('Déterminer la médiane de la série : ' + list(a) + '.', m, 'On range : ' + list(s) + '. ' + (len % 2 ? 'L’effectif ' + len + ' est impair : la médiane est la valeur centrale, de rang ' + (len + 1) / 2 + '.' : 'L’effectif ' + len + ' est pair : on fait la moyenne des valeurs de rangs ' + len / 2 + ' et ' + (len / 2 + 1) + ' : ' + fh(n(s[len / 2 - 1]) + ' + ' + n(s[len / 2]), 2) + ' = ' + n(m) + '.'));
  });

  def('quartiles', CS, function (R, d) {
    var len = d === 1 ? R.p([8, 12]) : R.p([7, 9, 10, 11, 13]), a = series(R, len, 1, 40), s = sorted(a), q1 = quart(s, 0.25), q3 = quart(s, 0.75);
    return X.nums('Pour la série ' + list(a) + ', déterminer le premier quartile Q₁ et le troisième quartile Q₃ (Q₁ : plus petite valeur telle qu’au moins 25 % des données lui soient inférieures ou égales ; Q₃ : au moins 75 %). Réponse : (Q₁ ; Q₃).', [q1, q3],
      'Série ordonnée : ' + list(s) + '. ' + len + ' × 0,25 = ' + n(len / 4) + ' → rang ' + Math.ceil(len / 4) + ' : Q₁ = ' + n(q1) + ' ; ' + len + ' × 0,75 = ' + n(len * 0.75) + ' → rang ' + Math.ceil(len * 0.75) + ' : Q₃ = ' + n(q3) + '.');
  });

  def('range_iqr', CS, function (R, d) {
    var len = R.p([8, 10, 12]), a = series(R, len, 2, 50), s = sorted(a), q1 = quart(s, 0.25), q3 = quart(s, 0.75);
    return X.nums('Pour la série ' + list(a) + ', calculer l’étendue puis l’écart interquartile. Réponse : (étendue ; écart interquartile).', [s[len - 1] - s[0], q3 - q1],
      'Série ordonnée : ' + list(s) + '. Étendue = ' + n(s[len - 1]) + ' − ' + n(s[0]) + ' = ' + n(s[len - 1] - s[0]) + '. Q₁ = ' + n(q1) + ', Q₃ = ' + n(q3) + ' donc écart interquartile = ' + n(q3 - q1) + '.');
  });

  def('variance', CS, function (R, d) {
    var len = R.p([4, 5]), m = R.i(6, 14), a, last, t = 0;
    do { a = series(R, len - 1, 2, 18); last = m * len - a.reduce(function (x, y) { return x + y; }, 0); t++; } while ((last < 1 || last > 20) && t < 200);
    if (last < 1 || last > 20) { a = [m - 2, m + 2, m - 1]; if (len === 5) a.push(m + 1); last = m * len - a.reduce(function (x, y) { return x + y; }, 0); }
    a.push(last);
    var dev = a.map(function (x) { return (x - m) * (x - m); }), V = dev.reduce(function (x, y) { return x + y; }, 0) / len;
    var head = 'Série : ' + list(a) + ' (moyenne ' + n(m) + '). ';
    if (d === 1) return X.num(head + 'Calculer la variance de cette série.', V, 'V = ' + fh('Σ (x − ' + n(m) + ')²', len) + ' = ' + fh(dev.join(' + '), len) + ' = ' + n(V) + '.');
    return X.num(head + 'Calculer l’écart-type de cette série, arrondi au centième.', r2(Math.sqrt(V)), 'Variance V = ' + fh(dev.join(' + '), len) + ' = ' + n(V) + ' ; écart-type σ = √' + n(V) + ' ≈ ' + n(r2(Math.sqrt(V))) + '.', { tol: 0.0051 });
  });

  def('freq_percent', CS, function (R, d) {
    var N = R.p([40, 50, 80, 120, 200, 250]), cats = ['sport', 'musique', 'théâtre', 'lecture'], eff = [], left = N, i;
    for (i = 0; i < 3; i++) { var e = R.i(Math.round(N / 10), Math.round(N / 3)); eff.push(e); left -= e; } eff.push(left);
    var j = R.i(0, 3), f = Math.round(eff[j] / N * 1000) / 10;
    var tab = '<table class="vt"><tr><th>Activité</th>' + cats.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr><tr><th>Effectif</th>' + eff.map(function (v) { return '<td>' + v + '</td>'; }).join('') + '</tr></table>';
    return X.num('Un club de ' + N + ' adhérents se répartit ainsi.' + tab + 'Quelle est la fréquence (en %) de l’activité « ' + cats[j] + ' » ? (Arrondir au dixième.)', f, 'Fréquence = ' + fh(eff[j], N) + ' = ' + n(Math.round(eff[j] / N * 10000) / 10000) + ' soit ' + n(f) + ' %.', { tol: 0.0501 });
  });

  /* ---------- échantillonnage ---------- */
  def('fluct_interval', CS, function (R, d) {
    var p = R.i(6, 14) * 5 / 100, N = R.p([100, 400, 2500]), h = 1 / Math.sqrt(N), lo = Math.round((p - h) * 10000) / 10000, hi = Math.round((p + h) * 10000) / 10000;
    return X.ivl('Un fabricant affirme que ' + n(p * 100) + ' % de ses pièces sont conformes. On prélève un échantillon de ' + N + ' pièces. Donner l’intervalle de fluctuation au seuil de 95 % de la fréquence de pièces conformes : [p − 1/√n ; p + 1/√n].', [IV(lo, hi, true, true)],
      '1/√' + N + ' = ' + n(h) + '. Intervalle : [' + n(p) + ' − ' + n(h) + ' ; ' + n(p) + ' + ' + n(h) + '] = [' + n(lo) + ' ; ' + n(hi) + '].');
  });

  def('fluct_decision', CS, function (R, d) {
    var p = R.i(6, 14) * 5 / 100, N = R.p([100, 400]), h = 1 / Math.sqrt(N), inside = R.b(), off = inside ? R.i(0, 6) / 10 * h : (1.3 + R.i(0, 8) / 10) * h, f = Math.round((p + (R.b() ? 1 : -1) * off) * N) / N;
    var lo = p - h, hi = p + h, isIn = f >= lo - 1e-9 && f <= hi + 1e-9, k = Math.round(f * N);
    var g = 'Oui : la fréquence observée est dans l’intervalle, on ne remet pas en cause l’affirmation.', b = 'Non : la fréquence observée est hors de l’intervalle, on remet en cause l’affirmation.';
    return X.pick(R, 'Un site affirme que ' + n(p * 100) + ' % de ses visiteurs sont satisfaits. Sur un échantillon de ' + N + ' visiteurs, ' + k + ' le sont. L’affirmation est-elle compatible avec cette observation (seuil de 95 %) ?', isIn ? g : b, [isIn ? b : g],
      'Intervalle de fluctuation : [' + n(Math.round(lo * 10000) / 10000) + ' ; ' + n(Math.round(hi * 10000) / 10000) + ']. Fréquence observée : ' + k + '/' + N + ' = ' + n(f) + ', ' + (isIn ? 'dans l’intervalle.' : 'hors de l’intervalle.'));
  });

  /* ---------- probabilités ---------- */
  def('proba_equi', CP, function (R, d) {
    var t = R.i(0, 2), q, c, tot, s;
    if (t === 0) { var r = R.i(2, 8), b = R.i(2, 8), v = R.i(1, 6), col = R.i(0, 2), cnt = [r, b, v][col], nm = ['rouge', 'bleue', 'verte'][col]; tot = r + b + v; c = cnt; q = 'Une urne contient ' + r + ' boules rouges, ' + b + ' bleues et ' + v + ' vertes, indiscernables au toucher. On tire une boule au hasard. Quelle est la probabilité qu’elle soit ' + nm + ' ?'; s = 'Équiprobabilité : ' + cnt + ' cas favorables sur ' + tot + ' cas possibles.'; }
    else if (t === 1) { var ev = R.p([['paire', [2, 4, 6]], ['un multiple de 3', [3, 6]], ['supérieure ou égale à 5', [5, 6]], ['un nombre premier', [2, 3, 5]], ['un diviseur de 12', [1, 2, 3, 4, 6]]]); tot = 6; c = ev[1].length; q = 'On lance un dé équilibré à 6 faces. Quelle est la probabilité que le résultat soit ' + (ev[0] === 'paire' ? 'pair' : ev[0]) + ' ?'; s = 'Issues favorables : ' + ev[1].join(', ') + ' soit ' + c + ' cas sur 6.'; }
    else { var cd = R.p([['un roi', 4], ['un cœur', 8], ['une figure (valet, dame ou roi)', 12], ['l’as de trèfle', 1], ['une carte noire', 16]]); tot = 32; c = cd[1]; q = 'On tire une carte au hasard dans un jeu de 32 cartes. Quelle est la probabilité d’obtenir ' + cd[0] + ' ?'; s = cd[1] + ' cartes favorables sur 32.'; }
    var P = Q(c, tot);
    return X.frac(q + ' (Réponse : fraction irréductible.)', P, s + ' P = ' + fh(c, tot) + ' = ' + fq(P) + '.');
  });

  def('proba_contraire', CP, function (R, d) {
    if (d < 3) { var p = R.i(1, 19) * 5 / 100; return X.num('Un événement A a pour probabilité ' + n(p) + '. Quelle est la probabilité de l’événement contraire ?', Math.round((1 - p) * 100) / 100, 'P(non A) = 1 − P(A) = 1 − ' + n(p) + ' = ' + n(Math.round((1 - p) * 100) / 100) + '.'); }
    var k = R.i(2, 4), P = Q(Math.pow(2, k) - 1, Math.pow(2, k));
    return X.frac('On lance ' + k + ' fois une pièce équilibrée. Quelle est la probabilité d’obtenir <b>au moins un</b> Pile ? (Fraction irréductible.)', P, 'Contraire : « aucun Pile » = ' + k + ' Face de suite, de probabilité (1/2)' + M.sup(k) + ' = 1/' + Math.pow(2, k) + '. Donc P = 1 − 1/' + Math.pow(2, k) + ' = ' + fq(P) + '.');
  });

  def('proba_union', CP, function (R, d) {
    var a = R.i(2, 8) / 10, b = R.i(2, 8) / 10, i = R.i(1, Math.floor(Math.min(a, b) * 10)) / 10 - (R.b() ? 0.05 : 0), u = Math.round((a + b - i) * 100) / 100;
    i = Math.round(i * 100) / 100;
    if (u > 1) return M.build('proba_union', d, 'again' + a + b + i);
    if (d === 1 || R.b()) return X.num('On donne P(A) = ' + n(a) + ', P(B) = ' + n(b) + ' et P(A ∩ B) = ' + n(i) + '. Calculer P(A ∪ B).', u, 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ' + n(a) + ' + ' + n(b) + ' − ' + n(i) + ' = ' + n(u) + '.');
    return X.num('On donne P(A) = ' + n(a) + ', P(B) = ' + n(b) + ' et P(A ∪ B) = ' + n(u) + '. Calculer P(A ∩ B).', i, 'P(A ∩ B) = P(A) + P(B) − P(A ∪ B) = ' + n(a) + ' + ' + n(b) + ' − ' + n(u) + ' = ' + n(i) + '.');
  });

  def('proba_table', CP, function (R, d) {
    var a = R.i(10, 40), b = R.i(10, 40), c = R.i(10, 40), e = R.i(10, 40), N = a + b + c + e;
    var tab = '<table class="vt"><tr><th></th><th>Demi-pensionnaires</th><th>Externes</th></tr><tr><th>Filles</th><td>' + a + '</td><td>' + b + '</td></tr><tr><th>Garçons</th><td>' + c + '</td><td>' + e + '</td></tr></table>';
    var t = d === 1 ? R.i(0, 1) : R.i(0, 3), q, cnt, s;
    if (t === 0) { q = 'P(F) où F : « l’élève est une fille »'; cnt = a + b; s = 'Filles : ' + a + ' + ' + b + ' = ' + cnt + '.'; }
    else if (t === 1) { q = 'P(F ∩ D) où D : « l’élève est demi-pensionnaire »'; cnt = a; s = 'Filles demi-pensionnaires : ' + a + '.'; }
    else if (t === 2) { q = 'P(F ∪ D)'; cnt = a + b + c; s = 'Filles ou demi-pensionnaires : ' + a + ' + ' + b + ' + ' + c + ' = ' + cnt + '.'; }
    else { q = 'P(non D)'; cnt = b + e; s = 'Externes : ' + b + ' + ' + e + ' = ' + cnt + '.'; }
    var P = Q(cnt, N);
    return X.frac('Dans un lycée, on interroge ' + N + ' élèves au hasard.' + tab + 'Calculer ' + q + '. (Fraction irréductible.)', P, s + ' P = ' + fh(cnt, N) + ' = ' + fq(P) + '.');
  });

  def('proba_two_dice', CP, function (R, d) {
    var ev = R.p([['la somme des deux dés vaut 7', function (x, y) { return x + y === 7; }], ['la somme vaut 10 ou plus', function (x, y) { return x + y >= 10; }], ['les deux dés donnent le même résultat', function (x, y) { return x === y; }], ['au moins un des dés donne 6', function (x, y) { return x === 6 || y === 6; }], ['le produit des deux résultats est pair', function (x, y) { return (x * y) % 2 === 0; }]]), c = 0, x, y;
    for (x = 1; x <= 6; x++) for (y = 1; y <= 6; y++) if (ev[1](x, y)) c++;
    var P = Q(c, 36);
    return X.frac('On lance deux dés équilibrés à 6 faces. Quelle est la probabilité que ' + ev[0] + ' ? (Fraction irréductible.)', P, 'Il y a 6 × 6 = 36 couples équiprobables ; ' + c + ' sont favorables. P = ' + fh(c, 36) + ' = ' + fq(P) + '.');
  });

  def('proba_comb', CP, function (R, d) {
    var r = R.i(1, 4), b = R.i(1, 4), N = r + b, both = R.b(), P;
    if (both) P = Q(r * r, N * N); else P = Q(2 * r * b, N * N);
    return X.frac('Une urne contient ' + r + ' boule' + (r > 1 ? 's' : '') + ' rouge' + (r > 1 ? 's' : '') + ' et ' + b + ' boule' + (b > 1 ? 's' : '') + ' bleue' + (b > 1 ? 's' : '') + '. On tire une boule, on la remet, puis on en tire une seconde. Quelle est la probabilité ' + (both ? 'd’obtenir deux boules rouges' : 'd’obtenir une rouge et une bleue (dans un ordre quelconque)') + ' ? (Fraction irréductible.)', P,
      'Avec remise, il y a ' + N + ' × ' + N + ' = ' + N * N + ' tirages équiprobables. ' + (both ? 'Favorables : ' + r + ' × ' + r + ' = ' + r * r + '.' : 'Favorables : rouge puis bleue (' + r * b + ') ou bleue puis rouge (' + r * b + ') soit ' + 2 * r * b + '.') + ' P = ' + fq(P) + '.');
  });

  def('combinatoire', CP, function (R, d) {
    var t = R.i(0, 2), a = R.i(2, 5), b = R.i(2, 5), c = R.i(2, 4);
    if (t === 0) return X.num('Un menu propose ' + a + ' entrées, ' + b + ' plats et ' + c + ' desserts. Combien de repas différents (entrée, plat, dessert) peut-on composer ?', a * b * c, 'Principe multiplicatif : ' + a + ' × ' + b + ' × ' + c + ' = ' + a * b * c + '.');
    if (t === 1) return X.num('Un code est formé de ' + (a + 1) + ' chiffres (de 0 à 9, répétitions autorisées). Combien de codes différents existe-t-il ?', Math.pow(10, a + 1), 'Pour chaque chiffre il y a 10 choix : 10' + M.sup(a + 1) + ' = ' + n(Math.pow(10, a + 1)) + '.');
    return X.num('On tire successivement, sans remise, ' + 2 + ' cartes parmi ' + (b + 4) + ' cartes numérotées, en tenant compte de l’ordre. Combien de tirages différents ?', (b + 4) * (b + 3), 'Premier tirage : ' + (b + 4) + ' choix ; second : ' + (b + 3) + ' choix. Total : ' + (b + 4) + ' × ' + (b + 3) + ' = ' + (b + 4) * (b + 3) + '.');
  });

  /* ---------- logique et ensembles ---------- */
  var NEG = [
    ['Tous les élèves de la classe ont plus de 15 ans.', 'Il existe au moins un élève de la classe qui a 15 ans ou moins.', ['Aucun élève de la classe n’a plus de 15 ans.', 'Tous les élèves de la classe ont moins de 15 ans.', 'Il existe un élève de la classe qui a plus de 15 ans.']],
    ['Il existe un réel x tel que x² < 0.', 'Pour tout réel x, x² ≥ 0.', ['Pour tout réel x, x² > 0.', 'Il existe un réel x tel que x² > 0.', 'Pour tout réel x, x² ≤ 0.']],
    ['Pour tout entier n, n² ≥ n.', 'Il existe un entier n tel que n² < n.', ['Pour tout entier n, n² < n.', 'Il existe un entier n tel que n² ≤ n.', 'Il n’existe aucun entier n tel que n² ≥ n.']],
    ['Tous les nombres premiers sont impairs.', 'Il existe un nombre premier pair.', ['Tous les nombres premiers sont pairs.', 'Aucun nombre premier n’est impair.', 'Il existe un nombre premier impair.']],
    ['Aucun élève n’est absent.', 'Au moins un élève est absent.', ['Tous les élèves sont absents.', 'Un seul élève est absent.', 'Au moins un élève est présent.']],
    ['x > 2 ou x < −1', '−1 ≤ x ≤ 2', ['x ≤ 2 ou x ≥ −1', '−1 < x < 2', 'x ≤ −1 et x ≥ 2']],
    ['n est pair et multiple de 3.', 'n est impair ou n n’est pas multiple de 3.', ['n est impair et n’est pas multiple de 3.', 'n est impair ou multiple de 3.', 'n est pair ou n’est pas multiple de 3.']]
  ];
  def('logic_negation', CL, function (R, d) {
    var it = R.p(NEG);
    return X.pick(R, 'Quelle est la négation de la proposition : « ' + it[0] + ' » ?', '« ' + it[1] + ' »', it[2].map(function (o) { return '« ' + o + ' »'; }),
      'La négation de « pour tout » est « il existe … tel que non » ; celle de « il existe » est « pour tout … non » ; celle de « et » est « ou » (et réciproquement). Ici : ' + it[1]);
  });

  var IMPL = [
    ['n est multiple de 6', 'n est pair', 'n n’est pas multiple de 6', 'n est impair', false],
    ['le quadrilatère est un carré', 'le quadrilatère est un rectangle', 'le quadrilatère n’est pas un carré', 'le quadrilatère n’est pas un rectangle', false],
    ['x > 3', 'x² > 9', 'x ≤ 3', 'x² ≤ 9', false],
    ['un nombre se termine par 0', 'il est divisible par 5', 'un nombre ne se termine pas par 0', 'il n’est pas divisible par 5', false],
    ['le triangle est équilatéral', 'le triangle est isocèle', 'le triangle n’est pas équilatéral', 'le triangle n’est pas isocèle', false],
    ['un triangle a trois angles égaux', 'ses trois côtés sont égaux', 'un triangle n’a pas trois angles égaux', 'ses trois côtés ne sont pas tous égaux', true],
    ['x + 2 = 5', 'x = 3', 'x + 2 ≠ 5', 'x ≠ 3', true],
    ['n est un multiple de 4', 'n est pair', 'n n’est pas un multiple de 4', 'n est impair', false]
  ];
  def('logic_implication', CL, function (R, d) {
    var it = R.p(IMPL), P = it[0], Qq = it[1], nP = it[2], nQ = it[3], t = R.i(0, 2);
    var base = 'Si ' + P + ', alors ' + Qq + '.';
    if (t === 0) return X.pick(R, 'On considère l’implication : « ' + base + ' ». Quelle est sa <b>réciproque</b> ?', 'Si ' + Qq + ', alors ' + P + '.', ['Si ' + nP + ', alors ' + nQ + '.', 'Si ' + nQ + ', alors ' + nP + '.', 'Si ' + P + ', alors ' + nQ + '.'], 'La réciproque échange les deux propositions : Q ⇒ P.');
    if (t === 1) return X.pick(R, 'On considère l’implication : « ' + base + ' ». Quelle est sa <b>contraposée</b> ?', 'Si ' + nQ + ', alors ' + nP + '.', ['Si ' + Qq + ', alors ' + P + '.', 'Si ' + nP + ', alors ' + nQ + '.', 'Si ' + P + ', alors ' + nQ + '.'], 'La contraposée (non Q ⇒ non P) a toujours la même valeur de vérité que l’implication de départ.');
    return X.vf(R, 'L’implication « ' + base + ' » est vraie. Sa réciproque « Si ' + Qq + ', alors ' + P + ' » est-elle vraie ?', it[4], it[4] ? 'Ici la réciproque est vraie aussi : les deux propositions sont équivalentes.' : 'Non : la réciproque d’une implication vraie n’est pas toujours vraie. Il suffit d’un contre-exemple.');
  });

  var EQV = [['x = 3', 'x² = 9', '⇒'], ['x² = 4', 'x = 2 ou x = −2', '⇔'], ['x > 2', 'x > 0', '⇒'], ['x² > 4', 'x > 2', '⇐'], ['x ≥ 1', 'x² ≥ 1', '⇒'], ['n est pair', 'n² est pair', '⇔'], ['x + 1 = 4', 'x = 3', '⇔'], ['|x| = 5', 'x = 5', '⇐'], ['ABCD est un carré', 'ABCD a quatre angles droits', '⇒'], ['a × b = 0', 'a = 0 ou b = 0', '⇔'], ['a² = b²', 'a = b', '⇐']];
  def('logic_equiv', CL, function (R, d) {
    var it = R.p(EQV), opts = ['⇒', '⇐', '⇔'], ai = opts.indexOf(it[2]);
    return { q: 'Compléter par le bon symbole (⇒ , ⇐ ou ⇔) : « ' + it[0] + ' &nbsp;<b>…</b>&nbsp; ' + it[1] + ' ».', kind: 'choice', opts: opts, ans: ai, show: it[2],
      sol: it[2] === '⇔' ? 'Chaque proposition entraîne l’autre : c’est une équivalence.' : it[2] === '⇒' ? 'Si « ' + it[0] + ' » alors « ' + it[1] + ' », mais la réciproque est fausse (il existe un contre-exemple).' : 'C’est « ' + it[1] + ' » qui entraîne « ' + it[0] + ' », mais pas l’inverse.' };
  });

  var CTR = [
    ['Pour tout réel x, x² ≥ x.', function (x) { return x * x >= x; }, [0.5, 2, -1, 3, 10, -3, 1]],
    ['Pour tout réel x, √(x²) = x.', function (x) { return Math.sqrt(x * x) === x; }, [-3, 4, 2, 5, 0, 7, 1.5]],
    ['Pour tout réel x, x + 1/x ≥ 2.', function (x) { return x === 0 || x + 1 / x >= 2; }, [-2, 1, 2, 3, 0.5, 4, 5]],
    ['Pour tout réel x non nul, 1/x < x.', function (x) { return x === 0 || 1 / x < x; }, [0.5, 2, 3, 4, 5, 10, 1.5]],
    ['Pour tout réel x, x² > 4 ⇒ x > 2.', function (x) { return !(x * x > 4) || x > 2; }, [-3, 3, 4, 5, 2.5, 10, 6]]
  ];
  def('logic_counter', CL, function (R, d) {
    var it = R.p(CTR), good = it[2].filter(function (x) { return !it[1](x); }), bad = it[2].filter(function (x) { return it[1](x); });
    var g = R.p(good), b = R.shuffle(bad).slice(0, 3);
    return X.pick(R, 'La proposition « ' + it[0] + ' » est fausse. Quel nombre fournit un contre-exemple ?', n(g), b.map(n), 'Un contre-exemple est une valeur pour laquelle la proposition ne marche pas. Pour x = ' + n(g) + ', elle est fausse ; pour les autres valeurs proposées, elle est vérifiée.');
  });

  def('set_ops', CL, function (R, d) {
    var E = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], pickSet = function () { return sorted(R.shuffle(E).slice(0, R.i(4, 7))); }, A = pickSet(), B = pickSet();
    var t = d === 1 ? R.i(0, 1) : R.i(0, 3), res, nm;
    var has = function (S, x) { return S.indexOf(x) >= 0; };
    if (t === 0) { res = A.filter(function (x) { return has(B, x); }); nm = 'A ∩ B'; }
    else if (t === 1) { res = sorted(Array.from(new Set(A.concat(B)))); nm = 'A ∪ B'; }
    else if (t === 2) { res = A.filter(function (x) { return !has(B, x); }); nm = 'A \\ B (éléments de A qui ne sont pas dans B)'; }
    else { res = E.filter(function (x) { return !has(A, x); }); nm = 'le complémentaire de A dans E = {1 ; 2 ; … ; 12}'; }
    return X.set('Soit A = {' + list(A) + '} et B = {' + list(B) + '}. Déterminer ' + nm + '. (Écrire les éléments séparés par des points-virgules, ∅ si l’ensemble est vide.)', res, 'On repère les éléments concernés : ' + (res.length ? '{' + list(res) + '}' : '∅') + '.');
  });

  var PRED = [['n est pair', function (x) { return x % 2 === 0; }], ['n est un multiple de 3', function (x) { return x % 3 === 0; }], ['n est un multiple de 5', function (x) { return x % 5 === 0; }], ['n est supérieur à 20', function (x) { return x > 20; }], ['n est un carré parfait', function (x) { var r = Math.round(Math.sqrt(x)); return r * r === x; }]];
  def('logic_andor', CL, function (R, d) {
    var i = R.i(0, 4), j = (i + R.i(1, 4)) % 5, P = PRED[i], Qp = PRED[j], form = R.i(0, 3), t = 0, good = [], bad = [], cand = [];
    var f = [['(' + P[0] + ') <b>et</b> (' + Qp[0] + ')', function (x) { return P[1](x) && Qp[1](x); }], ['(' + P[0] + ') <b>ou</b> (' + Qp[0] + ')', function (x) { return P[1](x) || Qp[1](x); }], ['(' + P[0] + ') <b>et non</b> (' + Qp[0] + ')', function (x) { return P[1](x) && !Qp[1](x); }], ['<b>non</b> (' + P[0] + ') <b>et</b> (' + Qp[0] + ')', function (x) { return !P[1](x) && Qp[1](x); }]][form];
    for (t = 1; t <= 40; t++) (f[1](t) ? good : bad).push(t);
    if (!good.length || bad.length < 3) return M.build('logic_andor', d, 'again' + i + j + form);
    var g = R.p(good);
    return X.pick(R, 'Parmi ces entiers, lequel vérifie la proposition : ' + f[0] + ' ?', n(g), R.shuffle(bad).slice(0, 3).map(n), 'On teste chaque nombre : seul ' + n(g) + ' rend la proposition vraie.');
  });

  /* ---------- Python ---------- */
  function code(c) { return '<pre class="code">' + esc(c) + '</pre>'; }
  def('py_trace', CA, function (R, d) {
    var t = d === 1 ? R.i(0, 1) : d === 2 ? R.i(2, 3) : R.i(3, 4), src, v, s;
    if (t === 0) { var A = R.i(1, 4), B = R.i(6, 12); src = 's = 0\nfor i in range(' + A + ', ' + B + '):\n    s = s + i\nprint(s)'; v = 0; for (var i = A; i < B; i++) v += i; s = 'range(' + A + ', ' + B + ') parcourt ' + A + ', …, ' + (B - 1) + ' (' + B + ' exclu). La somme vaut ' + v + '.'; }
    else if (t === 1) { var N = R.i(3, 6); src = 'p = 1\nfor i in range(1, ' + (N + 1) + '):\n    p = p * i\nprint(p)'; v = 1; for (var k = 1; k <= N; k++) v *= k; s = 'p = 1 × 2 × … × ' + N + ' = ' + v + '.'; }
    else if (t === 2) { var Nn = R.i(10, 40), K = R.i(2, 6); src = 'c = 0\nfor i in range(' + Nn + '):\n    if i % ' + K + ' == 0:\n        c = c + 1\nprint(c)'; v = 0; for (var m = 0; m < Nn; m++) if (m % K === 0) v++; s = 'On compte les entiers de 0 à ' + (Nn - 1) + ' divisibles par ' + K + ' : ' + v + '.'; }
    else if (t === 3) { var u0 = R.i(1, 5), a = R.i(2, 3), b = R.i(1, 5), it = R.i(3, 5); src = 'u = ' + u0 + '\nfor i in range(' + it + '):\n    u = ' + a + ' * u + ' + b + '\nprint(u)'; v = u0; var tr = [v]; for (var z = 0; z < it; z++) { v = a * v + b; tr.push(v); } s = 'Valeurs successives de u : ' + tr.join(' → ') + '.'; }
    else { var c0 = R.p([1000, 2000, 500]), tx = R.p([1.1, 1.05, 1.2]), T = c0 * R.p([1.5, 2]); src = 'c = ' + c0 + '\nn = 0\nwhile c < ' + T + ':\n    c = c * ' + String(tx) + '\n    n = n + 1\nprint(n)'; var cc = c0; v = 0; while (cc < T) { cc = cc * tx; v++; } s = 'On multiplie le capital par ' + n(tx) + ' tant qu’il est inférieur à ' + T + '. Il faut ' + v + ' passages dans la boucle.'; }
    return X.num('Qu’affiche ce programme Python ?' + code(src), v, s);
  });

  def('py_fn', CA, function (R, d) {
    var a = R.nz(-3, 4), b = R.nz(-5, 5), c = R.nz(-6, 6), k = R.nz(-4, 5), v = a * k * k + b * k + c;
    return X.num('Qu’affiche ce programme Python ?' + code('def f(x):\n    return ' + a + ' * x**2 + (' + b + ') * x + (' + c + ')\n\nprint(f(' + k + '))'), v, 'f(' + n(k) + ') = ' + par(a) + ' × ' + par(k) + '² + ' + par(b) + ' × ' + par(k) + ' + ' + par(c) + ' = ' + n(v) + '. (En Python, x**2 désigne x².)');
  });

  def('py_list', CA, function (R, d) {
    var L = series(R, R.i(5, 7), 1, 20), t = R.i(0, 3), q, v, s, Ls = '[' + L.join(', ') + ']';
    if (t === 0) { q = 'print(sum(L))'; v = L.reduce(function (x, y) { return x + y; }, 0); s = 'sum(L) additionne tous les éléments : ' + v + '.'; }
    else if (t === 1) { q = 'print(max(L) - min(L))'; v = Math.max.apply(null, L) - Math.min.apply(null, L); s = 'max = ' + Math.max.apply(null, L) + ', min = ' + Math.min.apply(null, L) + ' : étendue ' + v + '.'; }
    else if (t === 2) { var i = R.i(0, 2); q = 'print(L[' + i + '] + L[-1])'; v = L[i] + L[L.length - 1]; s = 'Les indices commencent à 0 : L[' + i + '] = ' + L[i] + ' ; L[-1] est le dernier élément : ' + L[L.length - 1] + '. Somme : ' + v + '.'; }
    else { var T = R.i(6, 14); q = 'c = 0\nfor x in L:\n    if x > ' + T + ':\n        c = c + 1\nprint(c)'; v = L.filter(function (x) { return x > T; }).length; s = 'On compte les éléments strictement supérieurs à ' + T + ' : ' + v + '.'; }
    return X.num('Qu’affiche ce programme Python ?' + code('L = ' + Ls + '\n' + q), v, s);
  });

  def('py_if', CA, function (R, d) {
    var a = R.i(2, 4), b = R.i(3, 6), k = R.i(1, 30);
    var out = k % (a * b) === 0 ? 'A' : k % a === 0 ? 'B' : k % b === 0 ? 'C' : 'D';
    return X.text('Qu’affiche ce programme Python ? (Répondre par la lettre.)' + code('def test(n):\n    if n % ' + a * b + ' == 0:\n        return "A"\n    elif n % ' + a + ' == 0:\n        return "B"\n    elif n % ' + b + ' == 0:\n        return "C"\n    else:\n        return "D"\n\nprint(test(' + k + '))'), [out], out,
      'Les conditions sont testées dans l’ordre. Pour n = ' + k + ' : multiple de ' + a * b + ' ? ' + (k % (a * b) === 0 ? 'oui → A' : 'non') + (k % (a * b) === 0 ? '' : ' ; multiple de ' + a + ' ? ' + (k % a === 0 ? 'oui → B' : 'non') + (k % a === 0 ? '' : ' ; multiple de ' + b + ' ? ' + (k % b === 0 ? 'oui → C' : 'non → D'))) + '.');
  });

  def('py_complete', CA, function (R, d) {
    var t = R.i(0, 2), N = R.i(4, 9), head, good, bad, goal;
    if (t === 0) { goal = 'la somme des carrés des entiers de 1 à ' + N; head = 's = 0\nfor i in range(1, ' + (N + 1) + '):\n    ______\nprint(s)'; good = 's = s + i**2'; bad = ['s = i**2', 's = s + i', 's = s * i**2']; }
    else if (t === 1) { goal = 'le nombre de multiples de 3 parmi les entiers de 1 à ' + N * 3; head = 'c = 0\nfor i in range(1, ' + (N * 3 + 1) + '):\n    if ______:\n        c = c + 1\nprint(c)'; good = 'i % 3 == 0'; bad = ['i / 3 == 0', 'i % 3 = 0', 'i // 3 == 0']; }
    else { goal = 'la moyenne de la liste L'; head = 'L = [4, 8, 15, 3]\ns = 0\nfor x in L:\n    s = s + x\nmoyenne = ______\nprint(moyenne)'; good = 's / len(L)'; bad = ['s / sum(L)', 's * len(L)', 'sum(L) / s']; }
    return X.pick(R, 'On veut calculer ' + goal + '. Quelle instruction faut-il écrire à la place des tirets ?' + code(head), good, bad, 'L’instruction correcte est « ' + good + ' ». Les autres ne calculent pas la grandeur demandée (ou sont syntaxiquement fausses : en Python, le test d’égalité s’écrit ==).');
  });

  /* ---------- problèmes de synthèse ---------- */
  def('prob_remise_tva', CB, function (R, d) {
    var P = R.i(4, 40) * 10, tva = R.p([5.5, 10, 20]), rem = R.p([10, 15, 20, 25, 30]), ttc = P * (1 + tva / 100), fin = Math.round(ttc * (1 - rem / 100) * 100) / 100;
    return X.num('Un article coûte ' + n(P) + ' € hors taxes. On ajoute une TVA de ' + n(tva) + ' %, puis un magasin accorde une remise de ' + rem + ' % sur le prix TTC. Quel est le prix final, en euros (arrondi au centime) ?', fin,
      'Prix TTC = ' + n(P) + ' × ' + n(1 + tva / 100) + ' = ' + n(Math.round(ttc * 100) / 100) + ' €. Après remise : × ' + n(1 - rem / 100) + ' → ' + n(fin) + ' €.', { tol: 0.0051 });
  });

  def('prob_vitesse', CB, function (R, d) {
    var v1, v2, t1, t2, tries = 0;
    do { v1 = R.i(4, 16) * 5; v2 = R.i(4, 16) * 5; t1 = R.i(1, 3); t2 = R.i(1, 3); tries++; } while (((v1 * t1 + v2 * t2) * 10) % (t1 + t2) !== 0 && tries < 100);
    var d1 = v1 * t1, d2 = v2 * t2, avg = (d1 + d2) / (t1 + t2);
    return X.num('Un cycliste parcourt ' + d1 + ' km à ' + v1 + ' km/h, puis ' + d2 + ' km à ' + v2 + ' km/h. Quelle est sa vitesse moyenne sur l’ensemble du trajet, en km/h ?', avg,
      'Durées : ' + d1 + ' ÷ ' + v1 + ' = ' + t1 + ' h et ' + d2 + ' ÷ ' + v2 + ' = ' + t2 + ' h. Vitesse moyenne = distance totale ÷ durée totale = ' + (d1 + d2) + ' ÷ ' + (t1 + t2) + ' = ' + n(avg) + ' km/h (ce n’est pas la moyenne des deux vitesses).');
  });

  def('prob_mix', CB, function (R, d) {
    var V1, V2, c1, c2, tries = 0;
    do { V1 = R.i(1, 8) * 5; V2 = R.i(1, 8) * 5; c1 = R.i(1, 12) * 5; c2 = R.i(1, 12) * 5; tries++; } while (((V1 * c1 + V2 * c2) * 10) % (V1 + V2) !== 0 && tries < 200);
    var c = (V1 * c1 + V2 * c2) / (V1 + V2);
    return X.num('On mélange ' + V1 + ' L d’une solution à ' + c1 + ' % de sucre avec ' + V2 + ' L d’une solution à ' + c2 + ' %. Quelle est la concentration (en %) du mélange ?', c,
      'Quantité de sucre : ' + V1 + ' × ' + c1 + '/100 + ' + V2 + ' × ' + c2 + '/100 = ' + n((V1 * c1 + V2 * c2) / 100) + ' L pour ' + (V1 + V2) + ' L. Concentration : ' + n(c) + ' %.');
  });

  def('prob_ombre', CB, function (R, d) {
    var r = R.p([[1.5, 2.5], [1.8, 1.2], [2, 3], [1.2, 1.6], [1.6, 2]]), S = R.i(4, 30) * 5, h = Math.round(r[0] / r[1] * S * 100) / 100;
    return X.num('À la même heure, une personne de ' + n(r[0]) + ' m projette une ombre de ' + n(r[1]) + ' m, et un arbre projette une ombre de ' + n(S) + ' m. Quelle est la hauteur de l’arbre (en m, arrondie au centième) ?', h,
      'Les triangles formés sont semblables (Thalès) : ' + fh('hauteur', n(S)) + ' = ' + fh(n(r[0]), n(r[1])) + ' donc hauteur = ' + n(S) + ' × ' + n(r[0]) + ' ÷ ' + n(r[1]) + ' ≈ ' + n(h) + ' m.', { tol: 0.0051 });
  });

  def('prob_echelle', CB, function (R, d) {
    var tr = R.p([[5, 3, 4], [13, 5, 12], [2.5, 1.5, 2], [6.5, 2.5, 6], [10, 6, 8]]);
    return X.num('Une échelle de ' + n(tr[0]) + ' m est appuyée contre un mur vertical. Son pied est à ' + n(tr[1]) + ' m du mur. À quelle hauteur l’échelle touche-t-elle le mur (en m) ?', tr[2],
      'Le triangle est rectangle (mur / sol) : h² = ' + n(tr[0]) + '² − ' + n(tr[1]) + '² = ' + n(tr[0] * tr[0]) + ' − ' + n(tr[1] * tr[1]) + ' = ' + n(tr[2] * tr[2]) + ' donc h = ' + n(tr[2]) + ' m.');
  });

  def('prob_aire_triangle', CB, function (R, d) {
    var x1 = R.i(-5, 0), x2 = x1 + R.i(3, 8), h = R.i(2, 7), x3 = R.i(x1, x2);
    return X.num('Dans un repère orthonormé d’unité 1 cm, on donne A(' + n(x1) + ' ; 0), B(' + n(x2) + ' ; 0) et C(' + n(x3) + ' ; ' + h + '). Calculer l’aire du triangle ABC (en cm²).', (x2 - x1) * h / 2,
      'La base [AB] est sur l’axe des abscisses : AB = ' + (x2 - x1) + ' cm. La hauteur issue de C est son ordonnée : ' + h + ' cm. Aire = ' + fh(n(x2 - x1) + ' × ' + h, 2) + ' = ' + n((x2 - x1) * h / 2) + ' cm².');
  });

  def('prob_interets', CB, function (R, d) {
    var C = R.i(2, 20) * 500, t = R.p([1, 2, 3, 4, 5]), yrs = R.i(2, 5), v = Math.round(C * Math.pow(1 + t / 100, yrs) * 100) / 100;
    return X.num('On place ' + n(C) + ' € à intérêts composés au taux annuel de ' + t + ' %. Quelle somme possède-t-on au bout de ' + yrs + ' ans (arrondie au centime) ?', v,
      'Chaque année le capital est multiplié par ' + n(1 + t / 100) + ' : ' + n(C) + ' × ' + n(1 + t / 100) + M.sup(yrs) + ' ≈ ' + n(v) + ' €.', { tol: 0.0051 });
  });

  def('prob_echelle_carte', CB, function (R, d) {
    var sc = R.p([25000, 50000, 100000, 200000, 250000]), cm = R.i(2, 40) / 2, km = Math.round(cm * sc / 100000 * 1000) / 1000;
    return X.num('Sur une carte à l’échelle 1/' + n(sc) + ', deux villes sont distantes de ' + n(cm) + ' cm. Quelle est la distance réelle, en km ?', km,
      'Distance réelle = ' + n(cm) + ' × ' + n(sc) + ' = ' + n(cm * sc) + ' cm = ' + n(km) + ' km (1 km = 100 000 cm).');
  });

  def('prob_debit', CB, function (R, d) {
    var p = R.p([[12, 6, 4], [20, 30, 12], [15, 10, 6], [12, 4, 3], [60, 20, 15], [18, 9, 6], [30, 15, 10], [24, 8, 6]]);
    return X.num('Un robinet remplit une baignoire en ' + p[0] + ' minutes, un second en ' + p[1] + ' minutes. Combien de minutes faut-il pour la remplir avec les deux robinets ouverts ensemble ?', p[2],
      'En 1 minute : ' + fh(1, p[0]) + ' + ' + fh(1, p[1]) + ' = ' + fh(p[0] + p[1], p[0] * p[1]) + ' de la baignoire. Durée : ' + fh(p[0] * p[1], p[0] + p[1]) + ' = ' + n(p[2]) + ' min.');
  });
})(C2);
