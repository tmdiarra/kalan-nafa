/* Course aux nombres — original question generators, one bank per level (CP to Terminale).
   Same format as the competition: short mental-calculation questions, no calculator, no written working. Each generator
   returns { q, a, kind, opts?, sol }: kind 'num' (numeric answer, fractions accepted), 'txt' (accepted strings) or 'qcm'.
   A run is reproducible from its seed (CAN.make(level, seed)). Works in the browser and in Node tests. */
(function (root) {
  'use strict';
  function rng(seed) { var s = seed >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  var r, R = function (a, b) { return a + Math.floor(r() * (b - a + 1)); }, P = function (a) { return a[Math.floor(r() * a.length)]; };
  var round = function (x, d) { var p = Math.pow(10, d || 6); return Math.round(x * p) / p; };
  /* French number formatting: decimal comma, narrow spaces between thousands */
  function f(x) {
    var s = String(round(x, 6)), neg = s[0] === '-'; if (neg) s = s.slice(1);
    var p = s.split('.'); return (neg ? '−' : '') + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (p[1] ? ',' + p[1] : '');
  }
  var N = function (q, a, sol) { return { q: q, a: a, kind: 'num', sol: sol || f(a) }; };
  var T = function (q, acc, sol) { return { q: q, a: acc, kind: 'txt', sol: sol || acc[0] }; };
  var C = function (q, opts, i, sol) { return { q: q, a: opts[i], kind: 'qcm', opts: opts, sol: sol || opts[i] }; };
  /* multiple choice with the right answer first in `opts`, shown in random order */
  var Q = function (q, opts) { var s = shuffle(opts.slice()); return C(q, s, s.indexOf(opts[0])); };
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function hm(m) { return Math.floor(m / 60) + ' h ' + (m % 60 < 10 ? '0' : '') + (m % 60); }
  function hmAcc(m) { var H = Math.floor(m / 60), M = m % 60, mm = (M < 10 ? '0' : '') + M; return [H + 'h' + mm, H + 'h' + M, H + 'h' + mm + 'min', H + 'h' + M + 'min', H + ':' + mm]; }
  function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }
  function fr(n, d) { var g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : n + '/' + d; }

  var BANK = {};
  BANK.cp = [
    function () { var a = R(1, 9), b = R(1, 9 - Math.min(8, a - 1)); b = R(1, 10 - a); return N(a + ' + ' + b + ' =', a + b); },
    function () { var a = R(1, 9); return N('Complète : ' + a + ' + … = 10', 10 - a); },
    function () { var a = R(1, 10); return N('Le double de ' + a + ' est', 2 * a); },
    function () { var a = R(5, 19), b = R(1, a - 1 < 9 ? a - 1 : 9); return N(a + ' − ' + b + ' =', a - b); },
    function () { var d = R(1, 9), u = R(0, 9); return N(d + ' dizaines et ' + u + ' unités, c’est le nombre', 10 * d + u); },
    function () { var a = R(10, 98); return N('Le nombre qui vient juste après ' + a, a + 1); },
    function () { var a = R(11, 99); return N('Le nombre qui vient juste avant ' + a, a - 1); },
    function () { var a = R(25, 99); return Q('Quel est le plus grand nombre ?', [String(a), String(a - R(3, 9)), String(a - R(10, 19))]); },
    function () { var a = R(1, 6), b = R(1, 6); return N('J’ai ' + a + ' billes, j’en gagne ' + b + '. Combien en ai-je ?', a + b); },
    function () { var s = R(0, 5) * 2; return N('Suite : ' + s + ', ' + (s + 2) + ', ' + (s + 4) + ', … Quel nombre vient ensuite ?', s + 6); },
    function () { var a = R(1, 4); return N('Combien de pattes ont ' + a + ' chiens ?', 4 * a); },
    function () { var a = R(2, 5); return N('J’ai ' + a + ' pièces de 2 €. Combien ai-je d’euros ?', 2 * a); }
  ];
  BANK.ce1 = [
    function () { var a = R(11, 49), b = R(11, 49); return N(a + ' + ' + b + ' =', a + b); },
    function () { var a = R(10, 90); return N('Complète : ' + a + ' + … = 100', 100 - a); },
    function () { var a = R(2, 5), b = R(2, 10); return N(a + ' × ' + b + ' =', a * b); },
    function () { var a = R(20, 99), b = R(3, 19); return N(a + ' − ' + b + ' =', a - b); },
    function () { var a = R(10, 50); return N('La moitié de ' + (2 * a), a); },
    function () { var c = R(1, 9), d = R(0, 9), u = R(0, 9); return N(c + ' centaines, ' + d + ' dizaines et ' + u + ' unités, c’est le nombre', 100 * c + 10 * d + u); },
    function () { var a = R(2, 9); return N('Combien de dizaines dans ' + (a * 10) + ' ?', a); },
    function () { var a = R(10, 30); return N(a + ' + 9 =', a + 9); },
    function () { var h = R(1, 11); return T('Il est ' + h + ' h. Quelle heure sera-t-il dans 2 heures ?', [(h + 2) + 'h', (h + 2) + 'h00', String(h + 2)], (h + 2) + ' h'); },
    function () { var a = R(2, 9); return N(a + ' m = … cm', a * 100); },
    function () { var a = R(2, 6), p = R(2, 5); return N(a + ' paquets de ' + p + ' bonbons. Combien de bonbons ?', a * p); },
    function () { var a = R(5, 9) * 10; return N('Le double de ' + a, 2 * a); }
  ];
  BANK.ce2 = [
    function () { var a = R(2, 9), b = R(2, 9); return N(a + ' × ' + b + ' =', a * b); },
    function () { var a = R(100, 900); return N('Complète : ' + a + ' + … = 1 000'.replace('1 000', '1 000'), 1000 - a); },
    function () { var a = R(12, 89); return N(a + ' × 10 =', a * 10); },
    function () { var a = R(120, 480), b = R(110, 390); return N(a + ' + ' + b + ' =', a + b); },
    function () { var b = R(2, 9), q = R(2, 9); return N('Dans ' + (b * q) + ', combien de fois ' + b + ' ?', q); },
    function () { var a = R(2, 9); return N('Le quart de ' + (4 * a), a); },
    function () { var a = R(1, 9); return N(a + ' km = … m', a * 1000); },
    function () { var a = R(2, 9); return N(a + ' kg = … g', a * 1000); },
    function () { var m = R(1, 3) * 15; return N('Combien de minutes dans 1 h ' + m + ' min ?', 60 + m); },
    function () { var a = R(150, 950); return N(a + ' − 99 =', a - 99); },
    function () { var c = R(2, 9); return N('Périmètre d’un carré de côté ' + c + ' cm (en cm)', 4 * c); },
    function () { var a = R(3, 8), p = R(3, 9); return N('Un cahier coûte ' + p + ' €. Combien coûtent ' + a + ' cahiers ?', a * p); }
  ];
  BANK.cm1 = [
    function () { var a = R(6, 9), b = R(6, 9); return N(a + ' × ' + b + ' =', a * b); },
    function () { var b = R(3, 9), q = R(3, 9); return N('Complète : ' + b + ' × … = ' + (b * q), q); },
    function () { var a = R(201, 899); return N(a + ' + 99 =', a + 99); },
    function () { var a = R(1100, 9900); return N('Combien de centaines dans ' + f(a) + ' ?', Math.floor(a / 100)); },
    function () { var a = R(10, 990); return N('Complète : ' + a + ' + … = 1 000', 1000 - a); },
    function () { var a = R(12, 99); return N(a + ' × 100 =', a * 100); },
    function () { var a = R(3, 25) * 2; return N('La moitié de ' + a + ' plus le double de ' + (a / 2), a / 2 + a); },
    function () { var d = R(2, 9), q = R(5, 12); return N('Quel est le quotient de ' + (d * q) + ' par ' + d + ' ?', q); },
    function () { var a = R(3, 9), b = R(2, 4); return N(a + ' m ' + (b * 10) + ' cm = … cm', a * 100 + b * 10); },
    function () { var m = R(70, 200); return T('Écris ' + m + ' min en heures et minutes', hmAcc(m), hm(m) + ' min'); },
    function () { var a = R(2, 9) * 4; return N('Le quart de ' + a, a / 4); },
    function () { var a = R(2, 9), p = R(2, 6); return N(a + ' stylos à ' + p + ' € et un cahier à 3 €. Total en € ?', a * p + 3); },
    function () { var a = R(15, 45); return N(a + ' × 4 =', a * 4); },
    function () { var k = R(2, 6); return Q('Quelle fraction est égale à la moitié ?', [k + '/' + (2 * k), '1/3', k + '/' + (k + 2), '2/3']); }
  ];
  BANK.cm2 = [
    function () { var a = R(6, 9), b = R(6, 12); return N(a + ' × ' + b + ' =', a * b); },
    function () { var a = R(101, 999) / 10; return N(f(a) + ' × 100 =', round(a * 100)); },
    function () { var a = R(1001, 9999) / 100; return N(f(a) + ' ÷ 10 =', round(a / 10, 4)); },
    function () { var a = R(100, 900); return N('Complète : 1 000 − … = ' + a, 1000 - a); },
    function () { var u = R(10, 40), c = R(1, 9), m = R(1, 9); return N('Écris le nombre décimal égal à ' + u + ' + ' + c + '/100 + ' + m + '/1000', round(u + c / 100 + m / 1000, 4)); },
    function () { var a = R(1, 9) / 10 + R(1, 9); return N('Le double de ' + f(a), round(2 * a, 4)); },
    function () { var g = R(11, 99) * 100; return N(f(g) + ' g = … kg', g / 1000); },
    function () { var n = R(2, 5), p = R(5, 15) / 10 * n; var u = round(p / n, 2), k = R(6, 9); return N(n + ' baguettes coûtent ' + f(p) + ' €. Combien coûtent ' + k + ' baguettes (en €) ?', round(u * k, 2)); },
    function () { var a = R(12, 49); return N(a + ' × 5 × 2 =', a * 10); },
    function () { var h = R(7, 10), m = R(2, 5) * 10, add = P([30, 45, 75]); return T('Il est ' + h + ' h ' + m + '. Quelle heure sera-t-il dans ' + (add === 45 ? 'trois quarts d’heure' : add === 30 ? 'une demi-heure' : '1 h 15 min') + ' ?', hmAcc(h * 60 + m + add), hm(h * 60 + m + add)); },
    function () { var c = R(3, 12); return N('Un triangle équilatéral a un périmètre de ' + (3 * c) + ' cm. Longueur d’un côté (cm) ?', c); },
    function () { var a = R(12, 99), b = R(12, 99); return N('Chiffre des unités de ' + a + ' × ' + b, (a * b) % 10); },
    function () { var d = R(11, 19), u = R(11, 19); return N('Le nombre égal à ' + d + ' dizaines et ' + u + ' unités', d * 10 + u); },
    function () { var a = R(11, 99) / 100; return N(f(a) + ' × 30 =', round(a * 30, 4)); },
    function () { var n = R(24, 60) * 2; return N('25 % de ' + (n * 2), n / 2); },
    function () { var L = R(2, 9) * 6; return N('Une corde de ' + L + ' cm coupée en morceaux de 2 cm ou de 3 cm : combien de morceaux de plus avec 2 cm ?', L / 2 - L / 3); }
  ];
  BANK['6e'] = BANK.cm2.slice(0, 6).concat([
    function () { var a = R(2, 9), b = R(2, 9); return N(a + ' × ' + b + ' × 10 =', a * b * 10); },
    function () { var d = P([4, 5, 10]), n = R(1, d - 1), q = d * R(2, 9); return N('Les ' + n + '/' + d + ' de ' + q, q / d * n); },
    function () { var a = R(2, 12), b = R(2, 12); return N('Aire d’un rectangle de ' + a + ' cm sur ' + b + ' cm (en cm²)', a * b); },
    function () { var a = R(25, 85); return N('Angle complémentaire de ' + a + '° (en degrés)', 90 - a); },
    function () { var p = P([10, 20, 50]), n = R(2, 9) * 10; return N(p + ' % de ' + n, n * p / 100); },
    function () { var a = R(2, 9), b = R(2, 9), c = R(2, 9); return N(a + ' + ' + b + ' × ' + c + ' =', a + b * c); },
    function () { var x = [R(8, 14), R(8, 14), R(8, 14)]; var s = x[0] + x[1] + x[2]; x[2] += (3 - s % 3) % 3; return N('Moyenne de ' + x.join(' ; '), (x[0] + x[1] + x[2]) / 3); },
    function () { var a = R(2, 9) * 10 + R(1, 9) / 10; return N('Arrondi à l’unité de ' + f(a), Math.round(a)); },
    function () { var cl = R(1, 9) * 25; return N(cl + ' cL = … L', cl / 100); },
    function () { var a = R(13, 39); return N(a + ' × 11 =', a * 11); }
  ]);
  BANK['5e'] = [
    function () { var a = R(2, 9), b = R(2, 9), c = R(2, 9); return N(a + ' × (' + b + ' + ' + c + ') =', a * (b + c)); },
    function () { var a = R(10, 30), b = R(2, 5), c = R(2, 5); return N(a + ' − ' + b + ' × ' + c + ' =', a - b * c); },
    function () { var a = R(-9, -1), b = R(1, 12); return N('(' + f(a) + ') + ' + b + ' =', a + b); },
    function () { var a = R(-9, -1), b = R(-9, -1); return N('(' + f(a) + ') + (' + f(b) + ') =', a + b); },
    function () { var a = R(1, 9), b = R(2, 12); return N(a + ' − ' + b + ' =', a - b); },
    function () { var n = R(2, 9), k = R(2, 6), d = n + R(1, 6); var g = gcd(n, d); n /= g; d /= g; return T('Simplifie ' + (n * k) + '/' + (d * k) + ' (forme irréductible)', [fr(n, d)]); },
    function () { var d = P([4, 6, 8]); return N('1/2 + 1/' + d + ' =', 0.5 + 1 / d, fr(d / 2 + 1, d)); },
    function () { var x = R(2, 9); return N('Pour x = ' + x + ', 3x + 2 =', 3 * x + 2); },
    function () { var a = R(30, 80), b = R(30, 150 - a - 10); return N('Dans un triangle, deux angles mesurent ' + a + '° et ' + b + '°. Le troisième (en degrés) ?', 180 - a - b); },
    function () { var p = P([10, 20, 25, 50]), n = R(2, 16) * 20; return N(p + ' % de ' + n, n * p / 100); },
    function () { var n = R(3, 9), u = R(2, 6); return N(n + ' kg coûtent ' + (n * u) + ' €. Prix de ' + (n + 2) + ' kg (en €) ?', (n + 2) * u); },
    function () { var r = P([1, 1, 2]), t = r * R(2, 5); return N('Probabilité d’obtenir un nombre pair avec un dé à 6 faces (fraction)', 0.5, '1/2'); },
    function () { var a = R(2, 9); return N('Opposé de ' + f(-a) + ' ?', a); },
    function () { var a = R(2, 5), b = R(2, 5); return Q('Le plus petit nombre :', [f(-a - b), f(-a), '0', f(b)]); }
  ];
  BANK['4e'] = [
    function () { var a = R(2, 9), b = R(2, 9); return N('(' + f(-a) + ') × ' + b + ' =', -a * b); },
    function () { var a = R(2, 9), b = R(2, 9); return N('(' + f(-a) + ') × (' + f(-b) + ') =', a * b); },
    function () { var n = R(2, 5); return N('10' + ['⁰', '¹', '²', '³', '⁴', '⁵'][n] + ' × 10' + ['⁰', '¹', '²', '³', '⁴', '⁵'][2] + ' = 10 puissance …', n + 2); },
    function () { var a = P([2, 3]), n = R(2, 4); return N(a + (n === 2 ? '²' : n === 3 ? '³' : '⁴') + ' =', Math.pow(a, n)); },
    function () { var d = P([3, 4, 5]); return N('2/' + d + ' × 3/' + (d + 1) + ' =', 6 / (d * (d + 1)), fr(6, d * (d + 1))); },
    function () { var a = R(2, 6), b = R(1, 9); return T('Développe ' + a + '(x + ' + b + ')', [a + 'x+' + (a * b)], a + 'x + ' + (a * b)); },
    function () { var x = R(2, 9), a = R(2, 5), b = R(1, 9); return N('Résous ' + a + 'x + ' + b + ' = ' + (a * x + b) + '. x =', x); },
    function () { var k = R(1, 4); return N('Hypoténuse d’un triangle rectangle de côtés ' + (3 * k) + ' et ' + (4 * k) + ' ?', 5 * k); },
    function () { var p = P([10, 20, 25]), n = R(2, 10) * 20; return N('Un prix de ' + n + ' € augmente de ' + p + ' %. Nouveau prix (en €) ?', n * (1 + p / 100)); },
    function () { var a = R(11, 99) / 10, e = R(3, 6); return T('Écris ' + f(a * Math.pow(10, e)) + ' en notation scientifique', [f(a).replace(',', '.') + 'x10^' + (e + 1), f(a / 10).replace(',', '.') + 'x10^' + (e + 1)], f(a / 10) + ' × 10^' + (e + 1)); },
    function () { var v = R(4, 12) * 10, t = P([2, 3]); return N('Une voiture roule à ' + v + ' km/h pendant ' + t + ' h. Distance (km) ?', v * t); },
    function () { var a = R(2, 9); return N('(' + f(-a) + ')² =', a * a); }
  ];
  BANK['4e'][9] = function () { var m = R(11, 99), e = R(3, 6), v = m / 10 * Math.pow(10, e); return T('Écris ' + f(v) + ' en notation scientifique (a × 10^n)', [String(m / 10) + 'x10^' + e, String(m / 10) + '×10^' + e, String(m / 10) + '*10^' + e, String(m / 10) + 'e' + e], f(m / 10) + ' × 10^' + e); };
  BANK['3e'] = [
    function () { var x = R(-6, 9), a = R(2, 6), b = R(-9, 9); return N('Résous ' + a + 'x ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + ' = ' + f(a * x + b) + '. x =', x); },
    function () { var a = R(21, 99); return N(a + '² − ' + (a - 1) + '² =', a * a - (a - 1) * (a - 1)); },
    function () { var a = P([16, 25, 36, 49, 64, 81, 100, 121, 144]); return N('√' + a + ' =', Math.sqrt(a)); },
    function () { var a = R(2, 5), b = R(-5, 5), x = R(-3, 4); return N('f(x) = ' + a + 'x ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + '. f(' + f(x) + ') =', a * x + b); },
    function () { var r = R(1, 5), b = R(1, 7); return N('Une urne contient ' + r + ' boules rouges et ' + b + ' bleues. P(rouge) ?', r / (r + b), fr(r, r + b)); },
    function () { var k = P([2, 3, 4]), a = R(2, 6); return N('Thalès : AM = ' + a + ', AB = ' + (k * a) + ', AN = 3. AC = ?', 3 * k); },
    function () { var p = P([10, 20, 50]); return N('Une hausse de ' + p + ' % puis une baisse de ' + p + ' % : coefficient multiplicateur global ?', round((1 + p / 100) * (1 - p / 100), 4)); },
    function () { var a = R(2, 9) * 6, b = R(2, 9) * 6; return N('PGCD de ' + a + ' et ' + b, gcd(a, b)); },
    function () { var a = R(2, 9); return T('Factorise x² − ' + (a * a), ['(x-' + a + ')(x+' + a + ')', '(x+' + a + ')(x-' + a + ')'], '(x − ' + a + ')(x + ' + a + ')'); },
    function () { var a = R(2, 9); return N('(x + ' + a + ')² : coefficient de x dans le développement', 2 * a); },
    function () { var n = R(2, 6); return N('2' + ['', '', '²', '³', '⁴', '⁵', '⁶'][n] + ' × 2 =', Math.pow(2, n + 1)); },
    function () { var v = R(3, 9) * 10; return N('Volume d’un cube d’arête ' + (v / 10) + ' cm (cm³)', Math.pow(v / 10, 3)); }
  ];
  BANK['2nde'] = [
    function () { var a = R(2, 5), b = R(2, 7); return N('3/' + a + ' + 1/' + (a * 2) + ' =', 3 / a + 1 / (2 * a), fr(7, 2 * a)); },
    function () { var n = R(2, 6), m = R(-4, -1); return N('2^' + n + ' × 2^(' + m + ') = 2 puissance …', n + m); },
    function () { var a = P([2, 3, 5]), k = R(2, 4); return T('Écris √' + (a * k * k) + ' sous la forme a√b', [k + '√' + a, k + 'v' + a, k + 'sqrt' + a], k + '√' + a); },
    function () { var a = R(-5, 5), r = R(1, 4); return T('Solutions de |x − ' + a + '| ≤ ' + r + ' (intervalle)', ['[' + (a - r) + ';' + (a + r) + ']'], '[' + (a - r) + ' ; ' + (a + r) + ']'); },
    function () { var t = P([5, 10, 20, 25]); return N('Coefficient multiplicateur d’une baisse de ' + t + ' %', 1 - t / 100); },
    function () { var a = R(2, 9); return T('Factorise x² − ' + (2 * a) + 'x + ' + (a * a), ['(x-' + a + ')²', '(x-' + a + ')^2', '(x-' + a + ')(x-' + a + ')'], '(x − ' + a + ')²'); },
    function () { var x1 = R(-5, 5), y1 = R(-5, 5), x2 = R(-5, 5), y2 = R(-5, 5); return T('A(' + x1 + ' ; ' + y1 + '), B(' + x2 + ' ; ' + y2 + '). Coordonnées du vecteur AB', ['(' + (x2 - x1) + ';' + (y2 - y1) + ')'], '(' + (x2 - x1) + ' ; ' + (y2 - y1) + ')'); },
    function () { var x = R(-4, 4), a = R(1, 3); return N('f(x) = ' + a + 'x² − 1. f(' + x + ') =', a * x * x - 1); },
    function () { var v = [R(5, 15), R(5, 15), R(5, 15), R(5, 15), R(5, 15)].sort(function (p, q) { return p - q; }); return N('Médiane de ' + v.join(' ; '), v[2]); },
    function () { var a = R(2, 9); return N('(√' + a + ')² =', a); },
    function () { var a = R(2, 9), b = R(2, 9); return N('Résous ' + a + 'x = ' + (a * b) + '. x =', b); },
    function () { var p = R(2, 8) * 10; return N('Un prix passe de ' + (p * 10) + ' € à ' + (p * 10 + p) + ' €. Évolution en % ?', 10); }
  ];
  BANK['1ere'] = BANK['2nde'].slice(0, 6).concat([
    function () { var a = R(1, 5), b = R(-5, 5); return T('Dérivée de f(x) = ' + a + 'x² ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + 'x', [(2 * a) + 'x' + (b < 0 ? b : '+' + b)], (2 * a) + 'x ' + (b < 0 ? '− ' + (-b) : '+ ' + b)); },
    function () { var u = R(1, 5), q = P([2, 3]); return N('Suite géométrique u₀ = ' + u + ', raison ' + q + '. u₃ =', u * Math.pow(q, 3)); },
    function () { var u = R(1, 9), r = R(2, 5); return N('Suite arithmétique u₀ = ' + u + ', raison ' + r + '. u₁₀ =', u + 10 * r); },
    function () { var x1 = R(1, 4), x2 = x1 + R(1, 4); return N('Produit des racines de x² − ' + (x1 + x2) + 'x + ' + (x1 * x2), x1 * x2); },
    function () { var p = R(2, 8) / 10; return N('P(A) = ' + f(p) + '. P(non A) =', round(1 - p, 2)); },
    function () { var a = R(1, 5), b = R(1, 5), c = R(1, 5), d = R(1, 5); return N('u(' + a + ' ; ' + b + '), v(' + c + ' ; ' + d + '). u·v =', a * c + b * d); }
  ]);
  BANK.tle = BANK['1ere'].slice(6).concat([
    function () { var a = R(2, 5); return T('Dérivée de e^(' + a + 'x)', [a + 'e^(' + a + 'x)', a + 'e^' + a + 'x', a + 'exp(' + a + 'x)'], a + 'e^(' + a + 'x)'); },
    function () { var n = R(2, 5); return N('ln(e^' + n + ') =', n); },
    function () { return Q('Limite de e^(−x) quand x tend vers +∞ :', ['0', '1', '+∞', '−∞']); },
    function () { var a = R(1, 4); return N('∫ de 0 à ' + a + ' de 2x dx =', a * a); },
    function () { var n = R(3, 6); return N('Nombre de combinaisons de 2 éléments parmi ' + n, n * (n - 1) / 2); },
    function () { var p = P([0.2, 0.5]), n = P([2, 3]); return N('X suit B(' + n + ' ; ' + f(p) + '). E(X) =', round(n * p, 2)); }
  ]);

  var LEVELS = { cp: 'CP', ce1: 'CE1', ce2: 'CE2', cm1: 'CM1', cm2: 'CM2', '6e': '6e', '5e': '5e', '4e': '4e', '3e': '3e', '2nde': 'Seconde', '1ere': 'Première', tle: 'Terminale' };
  /* 30 questions, every generator used before any repeats, harder ones (end of the bank) towards the end of the sheet */
  function make(level, seed, n) {
    var bank = BANK[level]; if (!bank) throw new Error('CAN: niveau inconnu ' + level);
    r = rng(seed); n = n || 30;
    /* successive rounds through the bank, each round from easy to hard and using different generators, so that two
       questions of the same kind are never next to each other */
    var order = [], qs = [], left = n;
    while (left > 0) { var k = Math.min(left, bank.length), round = shuffle(bank.map(function (g, i) { return i; })).slice(0, k).sort(function (a, b) { return a - b; }); if (order.length && round[0] === order[order.length - 1]) round.push(round.shift()); order = order.concat(round); left -= k; }
    for (var i = 0; i < n; i++) { var q = null, k = 0; do { q = bank[order[i]](); k++; } while (k < 5 && qs.some(function (x) { return x.q === q.q; })); qs.push(q); }
    return qs;
  }
  /* answer checking: numbers (comma or point, fractions, spaces) or normalised text */
  function num(s) {
    s = String(s).replace(/\s| |€|cm²|cm³|cm|km|kg|mL|cL|°/g, '').replace(/−/g, '-').replace(',', '.');
    var m = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/); if (m) return +m[1] / +m[2];
    return s !== '' && isFinite(+s) ? +s : NaN;
  }
  var norm = function (s) { return String(s).toLowerCase().replace(/\s| /g, '').replace(/−/g, '-').replace(/,/g, '.').replace(/min$/, '').replace(/×/g, 'x'); };
  function check(q, ans) {
    if (ans == null || String(ans).trim() === '') return false;
    if (q.kind === 'num') { var x = num(ans); return isFinite(x) && Math.abs(x - q.a) < 1e-6 * Math.max(1, Math.abs(q.a)); }
    if (q.kind === 'qcm') return ans === q.a;
    return q.a.some(function (a) { return norm(a) === norm(ans); });
  }
  root.CAN = { make: make, check: check, levels: LEVELS, banks: BANK, fmt: f };
})(typeof window !== 'undefined' ? window : globalThis);
