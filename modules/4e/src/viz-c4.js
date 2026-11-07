/* KNViz cycle 4 pack (4e and 3e): Pythagoras, powers, cosine / trigonometry, double distributivity, translation and
   homothety on a grid, pyramid and cone volumes, Ohm's law, median, Thales, functions, probability tree.
   Same accessibility principles as viz.js: picture + digits + words, one step at a time, large buttons, read-aloud,
   no timer, no penalty. Needs modules/cm2/src/viz.js first. */
(function (root) {
  'use strict';
  var V = root.KNViz; if (!V) return;
  var K = V.kit, b = K.b, step = K.step, row = K.row, say = K.say, svg = K.svg, ok = K.ok, info = K.info, esc = K.esc, nf = K.nf, clamp = K.clamp, def = V.def;
  var POS = '#2563eb', NEG = '#dc2626', OKC = '#16a34a', VIO = '#7c3aed', ORA = '#f59e0b';
  var rad = function (d) { return d * Math.PI / 180; };
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  var n2 = function (x) { return nf(r2(x)); };
  var pt = function (P) { return P[0].toFixed(1) + ' ' + P[1].toFixed(1); };
  var txt = function (x, y, t, col, sz, anc) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="' + (anc || 'middle') + '" font-size="' + (sz || 14) + '" font-weight="700" fill="' + (col || 'currentColor') + '">' + t + '</text>'; };

  /* ======================================================================= pyth: Pythagoras (direct and converse) */
  /* p.mode: 'direct' (find the hypotenuse), 'side' (find a leg), 'recip' (is the triangle right-angled?) */
  def('pyth', {
    init: function (p) { return { a: p.a || 3, b: p.b || 4, c: p.c || 5, sq: true }; },
    view: function (s, p) {
      var mode = p.mode || 'direct', a = s.a, bb = s.b, u = Math.min(22, 130 / (a + bb)), g = '';
      var C0 = [150, 200], A0 = [150 + bb * u, 200], B0 = [150, 200 - a * u], dx = A0[0] - B0[0], dy = A0[1] - B0[1];
      if (s.sq) {
        g += '<path d="M' + pt(C0) + ' L' + pt(B0) + ' L' + pt([B0[0] - a * u, B0[1]]) + ' L' + pt([C0[0] - a * u, C0[1]]) + ' Z" fill="' + POS + '" fill-opacity=".18" stroke="' + POS + '"/>';
        g += '<path d="M' + pt(C0) + ' L' + pt(A0) + ' L' + pt([A0[0], A0[1] + bb * u]) + ' L' + pt([C0[0], C0[1] + bb * u]) + ' Z" fill="' + NEG + '" fill-opacity=".15" stroke="' + NEG + '"/>';
        g += '<path d="M' + pt(B0) + ' L' + pt(A0) + ' L' + pt([A0[0] + dy, A0[1] - dx]) + ' L' + pt([B0[0] + dy, B0[1] - dx]) + ' Z" fill="' + VIO + '" fill-opacity=".14" stroke="' + VIO + '"/>';
      }
      g += '<path d="M' + pt(C0) + ' L' + pt(A0) + ' L' + pt(B0) + ' Z" fill="rgba(245,158,11,.25)" stroke="currentColor" stroke-width="2.5"/>';
      g += '<path d="M' + pt([C0[0], C0[1] - 12]) + ' L' + pt([C0[0] + 12, C0[1] - 12]) + ' L' + pt([C0[0] + 12, C0[1]]) + '" fill="none" stroke="currentColor"/>';
      g += txt(C0[0] - 12, C0[1] + 16, 'C') + txt(A0[0] + 10, A0[1] + 16, 'A') + txt(B0[0] - 12, B0[1] - 4, 'B');
      g += txt(C0[0] - 8, (C0[1] + B0[1]) / 2, nf(a), POS, 14, 'end') + txt((C0[0] + A0[0]) / 2, C0[1] - 6, nf(bb), NEG);
      var h = '', c2 = a * a + bb * bb;
      if (mode === 'recip') {
        g += txt((A0[0] + B0[0]) / 2 + 10, (A0[1] + B0[1]) / 2 - 8, nf(s.c), VIO, 14, 'start');
        h = svg(320, 340, g, 'Triangle ABC et carrés construits sur ses côtés') + row(step('a', 'BC', nf(a)) + step('b', 'CA', nf(bb)) + step('c', 'AB (le plus grand)', nf(s.c)) + b('sq', s.sq ? 'Cacher les carrés' : 'Montrer les carrés', '', 'alt') + b('say', '🔊', '', 'sm', 'Écouter'));
        var big = s.c * s.c, rt = big === c2;
        h += '<p class="vz-big">AB² = ' + nf(s.c) + '² = ' + nf(big) + ' &nbsp; ; &nbsp; BC² + CA² = ' + nf(a * a) + ' + ' + nf(bb * bb) + ' = ' + nf(c2) + '</p>';
        h += rt ? ok('Les deux résultats sont égaux : d’après la réciproque du théorème de Pythagore, le triangle est rectangle (angle droit en C).') : info('Les deux résultats sont différents (' + nf(big) + ' ≠ ' + nf(c2) + ') : le triangle n’est pas rectangle. Le dessin, lui, garde un angle droit : c’est seulement un modèle.');
        return h + say('On compare le carré du plus grand côté à la somme des carrés des deux autres.');
      }
      if (mode === 'side') {
        var hyp = Math.max(s.c, bb + 1), leg = Math.sqrt(hyp * hyp - bb * bb);
        g += txt((A0[0] + B0[0]) / 2 + 10, (A0[1] + B0[1]) / 2 - 8, nf(hyp), VIO, 14, 'start');
        h = svg(320, 340, g, 'Triangle rectangle ABC') + row(step('c', 'hypoténuse AB', nf(hyp)) + step('b', 'CA', nf(bb)) + b('sq', s.sq ? 'Cacher les carrés' : 'Montrer les carrés', '', 'alt') + b('say', '🔊', '', 'sm', 'Écouter'));
        h += '<p class="vz-big">BC² = AB² − CA² = ' + nf(hyp * hyp) + ' − ' + nf(bb * bb) + ' = ' + nf(hyp * hyp - bb * bb) + '</p>';
        h += say('BC = √' + nf(hyp * hyp - bb * bb) + ' ≈ <b>' + n2(leg) + '</b>. Pour un côté de l’angle droit, on <b>soustrait</b> : le carré de l’hypoténuse est le plus grand.');
        return h + info('Le dessin n’est pas à l’échelle pour la longueur cherchée.');
      }
      var c = Math.sqrt(c2), whole = Math.round(c) * Math.round(c) === c2;
      g += txt((A0[0] + B0[0]) / 2 + 10, (A0[1] + B0[1]) / 2 - 8, '?', VIO, 16, 'start');
      h = svg(320, 340, g, 'Triangle rectangle en C et carrés sur ses côtés') + row(step('a', 'BC (bleu)', nf(a)) + step('b', 'CA (rouge)', nf(bb)) + b('sq', s.sq ? 'Cacher les carrés' : 'Montrer les carrés', '', 'alt') + b('say', '🔊', '', 'sm', 'Écouter'));
      h += '<p class="vz-big"><span style="color:' + VIO + '">AB²</span> = <span style="color:' + POS + '">' + nf(a) + '²</span> + <span style="color:' + NEG + '">' + nf(bb) + '²</span> = ' + nf(a * a) + ' + ' + nf(bb * bb) + ' = ' + nf(c2) + '</p>';
      h += say('L’aire du carré violet (sur l’hypoténuse) est égale à la somme des aires du carré bleu et du carré rouge.');
      return h + (whole ? ok('AB = √' + nf(c2) + ' = ' + nf(Math.round(c)) + ' : longueur entière !') : info('AB = √' + nf(c2) + ' ≈ ' + n2(c) + ' (valeur arrondie au centième).'));
    },
    act: function (s, a, v) { if (a === 'a') s.a = clamp(s.a + (+v), 1, 15); if (a === 'b') s.b = clamp(s.b + (+v), 1, 15); if (a === 'c') s.c = clamp(s.c + (+v), 2, 25); if (a === 'sq') s.sq = !s.sq; },
    say: function (s, p) { return p.mode === 'recip' ? 'AB au carré vaut ' + s.c * s.c + ', la somme des deux autres carrés vaut ' + (s.a * s.a + s.b * s.b) : 'AB au carré égale ' + s.a + ' au carré plus ' + s.b + ' au carré, soit ' + (s.a * s.a + s.b * s.b); }
  });

  /* ======================================================================= pow: powers (positive and negative exponents) */
  /* p.base, p.n ; p.sci: true shows scientific notation of a number p.x */
  def('pow', {
    init: function (p) { return { a: p.base || 10, n: p.n == null ? 3 : p.n, open: true }; },
    view: function (s, p) {
      var a = s.a, n = s.n, h = '', fac = [], i, m = Math.abs(n);
      for (i = 0; i < Math.min(m, 10); i++) fac.push('<span style="color:' + (i % 2 ? POS : VIO) + '">' + nf(a) + '</span>');
      var val = Math.pow(a, n), show;
      if (a === 10) show = n >= 0 ? '1' + '<span style="color:' + NEG + '">' + new Array(n + 1).join('0') + '</span>' : '0,' + '<span style="color:' + NEG + '">' + new Array(m).join('0') + '</span>1';
      else show = n >= 0 ? nf(val) : '1/' + nf(Math.pow(a, m)) + (Math.pow(a, m) <= 1000 ? ' ≈ ' + nf(Math.round(val * 10000) / 10000) : '');
      h += '<p class="vz-big">' + nf(a) + '<sup>' + nf(n) + '</sup> = ' + show + '</p>';
      if (s.open) {
        if (n > 0) h += say('<b>' + nf(a) + '<sup>' + n + '</sup></b> = ' + fac.join(' × ') + (m > 10 ? ' × …' : '') + ' : <b>' + n + '</b> facteurs égaux à ' + nf(a) + '.');
        else if (n === 0) h += say('Par convention, <b>' + nf(a) + '<sup>0</sup> = 1</b> (on n’a multiplié par aucun facteur).');
        else h += say('<b>' + nf(a) + '<sup>' + n + '</sup></b> = 1 ÷ (' + fac.join(' × ') + ') : c’est l’<b>inverse</b> de ' + nf(a) + '<sup>' + m + '</sup>.');
      }
      if (a === 10) h += info(n >= 0 ? '10<sup>' + n + '</sup> s’écrit 1 suivi de <b>' + n + '</b> zéro' + (n > 1 ? 's' : '') + '.' : '10<sup>' + n + '</sup> : le chiffre 1 est à la <b>' + m + '</b><sup>e</sup> place après la virgule.');
      h += row(step('a', 'base', nf(a)) + step('n', 'exposant', nf(n)) + b('open', s.open ? 'Cacher le produit' : 'Développer le produit', '', 'alt') + b('say', '🔊', '', 'sm', 'Écouter'));
      var lad = '';
      for (i = -3; i <= 4; i++) lad += '<span class="vz-b sm" style="' + (i === n ? 'background:' + OKC + ';color:#fff' : '') + '">' + nf(a) + '<sup>' + i + '</sup></span>';
      return h + '<div class="vz-row" aria-hidden="true">' + lad + '</div>' + info('Chaque pas vers la droite multiplie par ' + nf(a) + ' ; chaque pas vers la gauche divise par ' + nf(a) + '.');
    },
    act: function (s, a, v) { if (a === 'a') s.a = clamp(s.a + (+v), 2, 10); if (a === 'n') s.n = clamp(s.n + (+v), -4, 9); if (a === 'open') s.open = !s.open; },
    say: function (s) { return s.a + ' puissance ' + s.n + ' égale ' + nf(r2(Math.pow(s.a, s.n))); }
  });

  /* ======================================================================= trig: cosine (4e) or the three ratios (3e) in a right triangle */
  def('trig', {
    init: function (p) { return { ang: p.ang || 40, hyp: p.hyp || 6, r: p.r || 'cos' }; },
    view: function (s, p) {
      var all = !!p.all, u = 34, A = [40, 220], ca = Math.cos(rad(s.ang)), sa = Math.sin(rad(s.ang)), adj = s.hyp * ca, opp = s.hyp * sa;
      var Cc = [A[0] + adj * u, 220], Bb = [A[0] + adj * u, 220 - opp * u], g = '';
      g += '<path d="M' + pt(A) + ' L' + pt(Cc) + ' L' + pt(Bb) + ' Z" fill="rgba(245,158,11,.2)" stroke="currentColor" stroke-width="2"/>';
      g += '<line x1="' + A[0] + '" y1="' + A[1] + '" x2="' + Cc[0].toFixed(1) + '" y2="' + Cc[1] + '" stroke="' + POS + '" stroke-width="5"/>';
      g += '<line x1="' + A[0] + '" y1="' + A[1] + '" x2="' + Bb[0].toFixed(1) + '" y2="' + Bb[1].toFixed(1) + '" stroke="' + VIO + '" stroke-width="5"/>';
      g += '<line x1="' + Cc[0].toFixed(1) + '" y1="' + Cc[1] + '" x2="' + Bb[0].toFixed(1) + '" y2="' + Bb[1].toFixed(1) + '" stroke="' + NEG + '" stroke-width="5"/>';
      g += '<path d="M' + pt([Cc[0] - 12, 220]) + ' L' + pt([Cc[0] - 12, 208]) + ' L' + pt([Cc[0], 208]) + '" fill="none" stroke="currentColor"/>';
      g += '<path d="M' + pt([A[0] + 30, 220]) + ' A 30 30 0 0 0 ' + pt([A[0] + 30 * ca, 220 - 30 * sa]) + '" fill="none" stroke="' + ORA + '" stroke-width="3"/>';
      g += txt(A[0] - 10, 236, 'A') + txt(Cc[0] + 10, 236, 'C') + txt(Bb[0] + 10, Bb[1] - 4, 'B') + txt(A[0] + 48, 212, nf(s.ang) + '°', ORA, 13, 'start');
      g += txt((A[0] + Cc[0]) / 2, 242, 'adjacent ' + n2(adj), POS, 13) + txt((A[0] + Bb[0]) / 2 - 16, (A[1] + Bb[1]) / 2 - 6, 'hypoténuse ' + nf(s.hyp), VIO, 13, 'end') + (all ? txt(Cc[0] + 8, (Cc[1] + Bb[1]) / 2, 'opposé ' + n2(opp), NEG, 13, 'start') : '');
      var h = svg(470, 255, g, 'Triangle ABC rectangle en C, angle en A de ' + s.ang + ' degrés');
      h += row(step('ang', 'angle Â', nf(s.ang) + '°') + step('hyp', 'hypoténuse AB', nf(s.hyp)) + (all ? b('r', 'Rapport : ' + s.r, '', 'alt') : '') + b('say', '🔊', '', 'sm', 'Écouter'));
      var r = all ? s.r : 'cos', num = r === 'cos' ? adj : opp, den = r === 'tan' ? adj : s.hyp, nm = r === 'cos' ? 'adjacent' : 'opposé', dn = r === 'tan' ? 'adjacent' : 'hypoténuse';
      h += '<p class="vz-big">' + r + '(Â) = ' + nm + ' ÷ ' + dn + ' = ' + n2(num) + ' ÷ ' + n2(den) + ' ≈ <span style="color:' + OKC + '">' + nf(Math.round(num / den * 1000) / 1000) + '</span></p>';
      h += say('Change la longueur de l’hypoténuse : le triangle grandit, mais le rapport reste le même. Il ne dépend que de l’angle.');
      return h + info(all ? 'Moyen mnémotechnique : SOH CAH TOA (Sinus = Opposé / Hypoténuse, Cosinus = Adjacent / Hypoténuse, Tangente = Opposé / Adjacent).' : 'Côté adjacent : côté de l’angle droit qui touche l’angle Â. Hypoténuse : côté opposé à l’angle droit, le plus long.');
    },
    act: function (s, a, v) { if (a === 'ang') s.ang = clamp(s.ang + 5 * (+v), 10, 80); if (a === 'hyp') s.hyp = clamp(s.hyp + (+v), 2, 9); if (a === 'r') s.r = s.r === 'cos' ? 'sin' : s.r === 'sin' ? 'tan' : 'cos'; },
    say: function (s) { return 'Angle ' + s.ang + ' degrés, cosinus environ ' + nf(Math.round(Math.cos(rad(s.ang)) * 1000) / 1000); }
  });

  /* ======================================================================= dist: double distributivity (area model) */
  /* p.letter: (x + b)(x + d) ; p.sq: true shows (a + b)² with a = b-side square (identité remarquable) */
  def('dist', {
    init: function (p) { return { a: p.a || 5, b: p.b || 2, c: p.c || 4, d: p.d || 3, k: 0 }; },
    view: function (s, p) {
      var L = !!p.letter, sq = !!p.sq, a = s.a, bb = s.b, c = sq ? s.a : s.c, d = sq ? s.b : s.d, u = Math.min(26, 260 / (a + bb), 160 / (c + d)), x0 = 50, y0 = 30, g = '';
      var cols = [[a, POS], [bb, NEG]], rows = [[c, VIO], [d, ORA]], tA = L ? 'x' : nf(a), tC = L ? 'x' : nf(c);
      var lab = [[L ? 'x²' : nf(a * c), a * c, POS], [L ? nf(bb) + 'x' : nf(bb * c), bb * c, NEG], [L ? nf(d) + 'x' : nf(a * d), a * d, VIO], [L ? nf(bb * d) : nf(bb * d), bb * d, ORA]];
      var cells = [[0, 0, 0], [1, 0, 1], [0, 1, 2], [1, 1, 3]];
      cells.forEach(function (q) {
        var x = x0 + (q[0] ? a * u : 0), y = y0 + (q[1] ? c * u : 0), w = cols[q[0]][0] * u, hh = rows[q[1]][0] * u, shown = s.k > q[2];
        g += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + hh.toFixed(1) + '" fill="' + (shown ? lab[q[2]][2] : '#94a3b8') + '" fill-opacity="' + (shown ? '.3' : '.12') + '" stroke="currentColor"/>';
        if (shown) g += txt(x + w / 2, y + hh / 2 + 5, lab[q[2]][0], lab[q[2]][2], 15);
      });
      g += txt(x0 + a * u / 2, y0 - 8, tA, POS) + txt(x0 + a * u + bb * u / 2, y0 - 8, nf(bb), NEG) + txt(x0 - 8, y0 + c * u / 2 + 5, tC, VIO, 14, 'end') + txt(x0 - 8, y0 + c * u + d * u / 2 + 5, nf(d), ORA, 14, 'end');
      var h = svg(x0 + (a + bb) * u + 40, y0 + (c + d) * u + 20, g, 'Rectangle découpé en quatre parties');
      var left = sq ? '(' + tA + ' + ' + nf(bb) + ')²' : '(' + tA + ' + ' + nf(bb) + ')(' + tC + ' + ' + nf(d) + ')';
      var parts = lab.slice(0, s.k).map(function (q) { return '<span style="color:' + q[2] + '">' + q[0] + '</span>'; });
      h += '<p class="vz-big">' + left + ' = ' + (parts.join(' + ') || '…') + '</p>';
      if (s.k === 4) h += L ? ok('On réduit : ' + left + ' = x² + ' + nf(bb + d) + 'x + ' + nf(bb * d) + (sq ? ' — c’est l’identité (a + b)² = a² + 2ab + b².' : '.')) : ok('Total : ' + nf(a * c) + ' + ' + nf(bb * c) + ' + ' + nf(a * d) + ' + ' + nf(bb * d) + ' = ' + nf((a + bb) * (c + d)) + ' = ' + nf(a + bb) + ' × ' + nf(c + d) + '.');
      h += row((L ? '' : step('a', 'bleu', nf(a))) + step('b', 'rouge', nf(bb)) + (sq ? '' : (L ? '' : step('c', 'violet', nf(c))) + step('d', 'orange', nf(d))) + b('k', s.k < 4 ? 'Produit suivant ▶' : '↺ Recommencer', '', s.k < 4 ? 'ok' : 'alt') + b('say', '🔊', '', 'sm', 'Écouter'));
      return h + say('Chaque terme de la première parenthèse multiplie chaque terme de la seconde : <b>4 produits</b>, un par rectangle.');
    },
    act: function (s, a, v) {
      if (a === 'k') { s.k = s.k < 4 ? s.k + 1 : 0; return; }
      if (a === 'a') s.a = clamp(s.a + (+v), 1, 9); if (a === 'b') s.b = clamp(s.b + (+v), 1, 6); if (a === 'c') s.c = clamp(s.c + (+v), 1, 9); if (a === 'd') s.d = clamp(s.d + (+v), 1, 6);
    },
    say: function (s) { return 'Quatre produits : ' + s.a * s.c + ', ' + s.b * s.c + ', ' + s.a * s.d + ', ' + s.b * s.d; }
  });

  /* ======================================================================= move: translation (4e), rotation, homothety (3e) on a grid */
  /* p.kind: 'transl' | 'homot' | 'rot' ; p.shape: [[x,y],...] grid points (default: a flag) */
  def('move', {
    init: function (p) { return { dx: p.dx == null ? 4 : p.dx, dy: p.dy == null ? 2 : p.dy, k: p.k || 2, rot: 90, go: true }; },
    view: function (s, p) {
      var kind = p.kind || 'transl', n = 14, u = 22, W = n * u, g = '', O = kind === 'transl' ? [5, 5] : [6, 6], sh = p.shape || (kind === 'transl' ? [[2, 2], [2, 6], [4, 5], [2, 4]] : [[7, 7], [7, 9], [8.5, 8.5], [7, 8]]);
      for (var i = 0; i <= n; i++) g += '<line x1="' + i * u + '" y1="0" x2="' + i * u + '" y2="' + W + '" stroke="currentColor" stroke-opacity=".15"/><line x1="0" y1="' + i * u + '" x2="' + W + '" y2="' + i * u + '" stroke="currentColor" stroke-opacity=".15"/>';
      var P = function (q) { return (q[0] * u) + ' ' + (W - q[1] * u); };
      var poly = function (pts, col) { return '<path d="M' + pts.map(P).join(' L') + ' Z" fill="' + col + '" fill-opacity=".35" stroke="' + col + '" stroke-width="2.5"/>'; };
      var img, txtW;
      if (kind === 'homot') { img = sh.map(function (q) { return [O[0] + s.k * (q[0] - O[0]), O[1] + s.k * (q[1] - O[1])]; }); }
      else if (kind === 'rot') { var t = rad(s.rot), c = Math.round(Math.cos(t)), sn = Math.round(Math.sin(t)); img = sh.map(function (q) { var x = q[0] - O[0], y = q[1] - O[1]; return [O[0] + x * c - y * sn, O[1] + x * sn + y * c]; }); }
      else img = sh.map(function (q) { return [q[0] + s.dx, q[1] + s.dy]; });
      var clip = function (q) { return Math.max(-2, Math.min(n + 2, q)); };
      img = img.map(function (q) { return [clip(q[0]), clip(q[1])]; });
      g += poly(sh, POS);
      if (s.go) {
        g += poly(img, NEG);
        if (kind === 'transl') g += '<line x1="' + sh[0][0] * u + '" y1="' + (W - sh[0][1] * u) + '" x2="' + img[0][0] * u + '" y2="' + (W - img[0][1] * u) + '" stroke="' + OKC + '" stroke-width="3" marker-end="url(#vzarr)"/>';
        else { g += '<circle cx="' + O[0] * u + '" cy="' + (W - O[1] * u) + '" r="5" fill="' + OKC + '"/>' + txt(O[0] * u - 10, W - O[1] * u + 18, 'O', OKC); g += '<line x1="' + O[0] * u + '" y1="' + (W - O[1] * u) + '" x2="' + img[0][0] * u + '" y2="' + (W - img[0][1] * u) + '" stroke="' + OKC + '" stroke-dasharray="5 4"/>'; }
      }
      g = '<defs><marker id="vzarr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="' + OKC + '"/></marker></defs>' + g;
      var h = svg(W, W, g, 'Quadrillage avec une figure bleue et son image rouge');
      if (kind === 'homot') {
        h += row(step('k', 'rapport k', nf(s.k)) + b('go', s.go ? 'Cacher l’image' : 'Montrer l’image', '', 'alt') + b('say', '🔊', '', 'sm', 'Écouter'));
        txtW = s.k > 0 ? 'Rapport k = ' + nf(s.k) + ' : l’image est ' + (Math.abs(s.k) > 1 ? 'un agrandissement' : Math.abs(s.k) < 1 ? 'une réduction' : 'la figure elle-même') + ', du même côté que O.' : 'Rapport négatif k = ' + nf(s.k) + ' : l’image est de l’autre côté de O (comme un demi-tour).';
        h += say(txtW) + info('Longueurs multipliées par ' + nf(Math.abs(s.k)) + ', aires multipliées par ' + nf(s.k * s.k) + ' ; les angles ne changent pas.');
      } else if (kind === 'rot') {
        h += row(b('rot', 'Tourner de 90° de plus', '', 'ok') + b('go', s.go ? 'Cacher l’image' : 'Montrer l’image', '', 'alt') + b('say', '🔊', '', 'sm', 'Écouter'));
        h += say('Rotation de centre O, d’angle <b>' + s.rot + '°</b> dans le sens inverse des aiguilles d’une montre.') + info('Chaque point reste à la même distance de O ; la figure garde sa forme et ses dimensions.');
      } else {
        h += row(step('dx', 'vers la droite', nf(s.dx)) + step('dy', 'vers le haut', nf(s.dy)) + b('go', s.go ? 'Cacher l’image' : 'Montrer l’image', '', 'alt') + b('say', '🔊', '', 'sm', 'Écouter'));
        h += say('Translation : chaque point glisse de <b>' + Math.abs(s.dx) + '</b> carreau(x) vers la ' + (s.dx >= 0 ? 'droite' : 'gauche') + ' et de <b>' + Math.abs(s.dy) + '</b> vers le ' + (s.dy >= 0 ? 'haut' : 'bas') + ' : même direction, même sens, même longueur (flèche verte).');
        h += info('La figure ne tourne pas et ne change pas de taille : on obtient la même figure, déplacée.');
      }
      return h;
    },
    act: function (s, a, v) {
      if (a === 'dx') s.dx = clamp(s.dx + (+v), -2, 8); if (a === 'dy') s.dy = clamp(s.dy + (+v), -2, 7);
      if (a === 'k') { s.k = clamp(r1(s.k + 0.5 * (+v)), -2, 2.5); if (s.k === 0) s.k = r1(0.5 * (+v)); }
      if (a === 'rot') s.rot = (s.rot + 90) % 360 || 360; if (a === 'go') s.go = !s.go;
    },
    say: function (s) { return 'Déplacement de ' + s.dx + ' vers la droite et ' + s.dy + ' vers le haut'; }
  });

  /* ======================================================================= pyra: pyramid / cone = one third of the prism / cylinder */
  def('pyra', {
    init: function (p) { return { B: p.B || 12, h: p.h || 5, fill: 0 }; },
    view: function (s, p) {
      var cone = p.shape === 'cone', g = '', H = 150, w = 150, x0 = 40, y0 = 190, lvl = s.fill / 3 * H;
      if (cone) {
        g += '<ellipse cx="' + (x0 + w / 2) + '" cy="' + (y0 - H) + '" rx="' + w / 2 + '" ry="14" fill="none" stroke="currentColor" stroke-dasharray="5 4"/><line x1="' + x0 + '" y1="' + (y0 - H) + '" x2="' + x0 + '" y2="' + y0 + '" stroke="currentColor" stroke-dasharray="5 4"/><line x1="' + (x0 + w) + '" y1="' + (y0 - H) + '" x2="' + (x0 + w) + '" y2="' + y0 + '" stroke="currentColor" stroke-dasharray="5 4"/>';
        g += '<rect x="' + x0 + '" y="' + (y0 - lvl).toFixed(1) + '" width="' + w + '" height="' + lvl.toFixed(1) + '" fill="' + POS + '" fill-opacity=".35"/><ellipse cx="' + (x0 + w / 2) + '" cy="' + y0 + '" rx="' + w / 2 + '" ry="14" fill="' + POS + '" fill-opacity=".2" stroke="currentColor"/>';
        g += '<path d="M' + x0 + ' ' + y0 + ' L' + (x0 + w / 2) + ' ' + (y0 - H) + ' L' + (x0 + w) + ' ' + y0 + '" fill="' + ORA + '" fill-opacity=".25" stroke="' + ORA + '" stroke-width="2.5"/>';
      } else {
        var d = 40;
        g += '<path d="M' + x0 + ' ' + y0 + ' L' + (x0 + w) + ' ' + y0 + ' L' + (x0 + w + d) + ' ' + (y0 - 25) + ' L' + (x0 + w + d) + ' ' + (y0 - 25 - H) + ' L' + (x0 + d) + ' ' + (y0 - 25 - H) + ' L' + x0 + ' ' + (y0 - H) + ' Z" fill="none" stroke="currentColor" stroke-dasharray="5 4"/>';
        g += '<rect x="' + x0 + '" y="' + (y0 - lvl).toFixed(1) + '" width="' + w + '" height="' + lvl.toFixed(1) + '" fill="' + POS + '" fill-opacity=".35"/><path d="M' + x0 + ' ' + y0 + ' L' + (x0 + w) + ' ' + y0 + ' L' + (x0 + w + d) + ' ' + (y0 - 25) + ' L' + (x0 + d) + ' ' + (y0 - 25) + ' Z" fill="' + POS + '" fill-opacity=".2" stroke="currentColor"/>';
        var S = [x0 + (w + d) / 2, y0 - H];
        g += '<path d="M' + x0 + ' ' + y0 + ' L' + S[0] + ' ' + S[1] + ' L' + (x0 + w) + ' ' + y0 + ' M' + S[0] + ' ' + S[1] + ' L' + (x0 + w + d) + ' ' + (y0 - 25) + '" fill="none" stroke="' + ORA + '" stroke-width="2.5"/>';
      }
      for (var i = 0; i < 3; i++) g += '<rect x="' + (260 + i * 46) + '" y="60" width="36" height="36" rx="6" fill="' + (i < s.fill ? POS : 'none') + '" fill-opacity=".5" stroke="currentColor"/>' + txt(278 + i * 46, 84, i < s.fill ? '✓' : String(i + 1));
      g += txt(330, 130, s.fill + ' ' + (cone ? 'cône' : 'pyramide') + (s.fill > 1 ? 's' : '') + ' versée' + (s.fill > 1 ? 's' : ''), 'currentColor', 13);
      var h = svg(420, 220, g, cone ? 'Un cône dans un cylindre de même base et même hauteur' : 'Une pyramide dans un prisme de même base et même hauteur');
      h += row(step('B', 'aire de la base (cm²)', nf(s.B)) + step('h', 'hauteur (cm)', nf(s.h)) + b('fill', s.fill < 3 ? 'Verser le contenu ▶' : '↺ Vider', '', s.fill < 3 ? 'ok' : 'alt') + b('say', '🔊', '', 'sm', 'Écouter'));
      h += say('Il faut <b>3</b> ' + (cone ? 'cônes' : 'pyramides') + ' pleins pour remplir le ' + (cone ? 'cylindre' : 'prisme') + ' de même base et de même hauteur.');
      h += '<p class="vz-big">V = (B × h) ÷ 3 = (' + nf(s.B) + ' × ' + nf(s.h) + ') ÷ 3 = ' + n2(s.B * s.h / 3) + ' cm³</p>';
      return h + (s.fill === 3 ? ok((cone ? 'Le cylindre' : 'Le prisme') + ' est plein : ' + nf(s.B * s.h) + ' cm³ = 3 × ' + n2(s.B * s.h / 3) + ' cm³.') : info('Verse le contenu, une fois après l’autre.'));
    },
    act: function (s, a, v) { if (a === 'fill') s.fill = s.fill < 3 ? s.fill + 1 : 0; if (a === 'B') s.B = clamp(s.B + 3 * (+v), 3, 60); if (a === 'h') s.h = clamp(s.h + (+v), 1, 15); },
    say: function (s) { return 'Volume égale ' + s.B + ' fois ' + s.h + ' divisé par 3, soit ' + nf(r2(s.B * s.h / 3)) + ' centimètres cubes'; }
  });

  /* ======================================================================= ohm: U = R × I (and P = U × I with p.power) */
  def('ohm', {
    init: function (p) { return { U: p.U || 6, R: p.R || 100, pts: [] }; },
    view: function (s, p) {
      var I = s.U / s.R, mA = Math.round(I * 1000 * 10) / 10, g = '', W = 420;
      g += '<rect x="30" y="30" width="200" height="120" rx="10" fill="none" stroke="currentColor" stroke-width="3"/>';
      g += '<rect x="20" y="70" width="20" height="40" fill="' + NEG + '"/>' + txt(46, 94, 'U = ' + nf(s.U) + ' V', NEG, 12, 'start');
      g += '<rect x="110" y="20" width="60" height="20" fill="' + ORA + '" stroke="currentColor"/>' + txt(140, 14, 'R = ' + nf(s.R) + ' Ω', ORA, 12);
      g += '<circle cx="230" cy="90" r="18" fill="#fff" stroke="currentColor" stroke-width="2"/>' + txt(230, 96, 'A', POS, 15) + txt(262, 96, nf(mA) + ' mA', POS, 13, 'start');
      var X = function (i) { return 270 + i / 60 * 140; }, Y = function (u) { return 170 - u / 12 * 140; };
      g += '<line x1="270" y1="170" x2="415" y2="170" stroke="currentColor"/><line x1="270" y1="170" x2="270" y2="25" stroke="currentColor"/>' + txt(412, 186, 'I (mA)', 'currentColor', 11, 'end') + txt(276, 24, 'U (V)', 'currentColor', 11, 'start');
      s.pts.forEach(function (q) { if (q[1] <= 60) g += '<circle cx="' + X(q[1]).toFixed(1) + '" cy="' + Y(q[0]).toFixed(1) + '" r="4" fill="' + POS + '"/>'; });
      if (s.pts.length > 1) g += '<line x1="270" y1="170" x2="' + X(Math.min(60, 12 / s.R * 1000)).toFixed(1) + '" y2="' + Y(Math.min(12, 0.06 * s.R)).toFixed(1) + '" stroke="' + POS + '" stroke-dasharray="5 4"/>';
      var h = svg(W, 195, g, 'Circuit avec générateur, résistance et ampèremètre ; graphique U en fonction de I');
      h += row(step('U', 'tension U', nf(s.U) + ' V') + step('R', 'résistance R', nf(s.R) + ' Ω') + b('pt', '📍 Noter la mesure', '', 'ok') + b('clr', '↺', '', 'alt', 'Effacer les mesures') + b('say', '🔊', '', 'sm', 'Écouter'));
      h += '<p class="vz-big">I = U ÷ R = ' + nf(s.U) + ' ÷ ' + nf(s.R) + ' = ' + nf(Math.round(I * 10000) / 10000) + ' A = ' + nf(mA) + ' mA</p>';
      if (p.power) h += say('Puissance reçue : P = U × I = ' + nf(s.U) + ' × ' + nf(Math.round(I * 10000) / 10000) + ' ≈ ' + nf(Math.round(s.U * I * 1000) / 1000) + ' W.');
      h += say('Si on double la tension, l’intensité double : U et I sont <b>proportionnelles</b> (loi d’Ohm, U = R × I).');
      return h + (s.pts.length > 1 ? info(s.pts.length + ' mesures notées : les points sont alignés avec l’origine.') : info('Change U, puis note plusieurs mesures pour tracer la caractéristique.'));
    },
    act: function (s, a, v) {
      if (a === 'U') s.U = clamp(s.U + (+v), 0, 12); if (a === 'R') { s.R = clamp(s.R + 50 * (+v), 50, 500); s.pts = []; }
      if (a === 'pt') { s.pts.push([s.U, s.U / s.R * 1000]); if (s.pts.length > 12) s.pts.shift(); } if (a === 'clr') s.pts = [];
    },
    say: function (s) { return 'Intensité ' + nf(Math.round(s.U / s.R * 10000) / 10) + ' milliampères'; }
  });

  /* ======================================================================= median: ordered series, median and range */
  def('median', {
    init: function (p) { return { v: (p.vals || [12, 8, 15, 10, 14, 9, 11]).slice(), sorted: false, sel: 0 }; },
    view: function (s) {
      var v = s.sorted ? s.v.slice().sort(function (x, y) { return x - y; }) : s.v, n = v.length, h = '', sv = s.v.slice().sort(function (x, y) { return x - y; });
      var med = n % 2 ? sv[(n - 1) / 2] : (sv[n / 2 - 1] + sv[n / 2]) / 2, mean = s.v.reduce(function (a, x) { return a + x; }, 0) / n;
      h += '<div class="vz-row">';
      v.forEach(function (x, i) {
        var mid = s.sorted && (n % 2 ? i === (n - 1) / 2 : i === n / 2 - 1 || i === n / 2);
        h += '<span class="vz-b" style="min-width:2.6em;' + (mid ? 'background:' + OKC + ';color:#fff' : '') + (!s.sorted && i === s.sel ? ';outline:3px solid ' + ORA : '') + '">' + nf(x) + '</span>';
      });
      h += '</div>';
      h += row(b('sort', s.sorted ? 'Remettre dans l’ordre du relevé' : 'Ranger dans l’ordre croissant', '', 'ok') + b('add', '+ une valeur', '', 'alt') + b('del', '− une valeur', '', 'alt') + (s.sorted ? '' : step('val', 'valeur entourée', nf(s.v[s.sel])) + b('next', 'Valeur suivante', '', 'sm')) + b('say', '🔊', '', 'sm', 'Écouter'));
      h += say(s.sorted ? (n % 2 ? n + ' valeurs (nombre impair) : la médiane est la valeur du milieu, la <b>' + ((n + 1) / 2) + '</b><sup>e</sup>.' : n + ' valeurs (nombre pair) : la médiane est entre la ' + n / 2 + '<sup>e</sup> et la ' + (n / 2 + 1) + '<sup>e</sup> valeur.') : 'Pour trouver la médiane, on commence toujours par ranger les valeurs.');
      h += '<p class="vz-big">Médiane : <span style="color:' + OKC + '">' + n2(med) + '</span> &nbsp; Moyenne : ' + n2(mean) + ' &nbsp; Étendue : ' + nf(sv[n - 1]) + ' − ' + nf(sv[0]) + ' = ' + nf(sv[n - 1] - sv[0]) + '</p>';
      return h + info('Au moins la moitié des valeurs sont inférieures ou égales à la médiane, au moins la moitié sont supérieures ou égales.');
    },
    act: function (s, a, v) {
      if (a === 'sort') s.sorted = !s.sorted;
      if (a === 'add' && s.v.length < 12) s.v.push(10);
      if (a === 'del' && s.v.length > 3) { s.v.pop(); s.sel = Math.min(s.sel, s.v.length - 1); }
      if (a === 'next') s.sel = (s.sel + 1) % s.v.length;
      if (a === 'val') s.v[s.sel] = clamp(s.v[s.sel] + (+v), 0, 20);
    },
    say: function (s) { var sv = s.v.slice().sort(function (x, y) { return x - y; }), n = sv.length; return 'Médiane ' + nf(n % 2 ? sv[(n - 1) / 2] : (sv[n / 2 - 1] + sv[n / 2]) / 2); }
  });

  /* ======================================================================= thales: two triangles in Thales configuration (3e) */
  def('thales', {
    init: function (p) { return { k: p.k || 0.6, AB: p.AB || 10, AC: p.AC || 8, papillon: !!p.papillon }; },
    view: function (s) {
      var A = [60, 200], B = [380, 200], C = [240, 40], k = s.k, sg = s.papillon ? -1 : 1, g = '';
      var M = [A[0] + sg * k * (B[0] - A[0]), A[1] + sg * k * (B[1] - A[1])], N = [A[0] + sg * k * (C[0] - A[0]), A[1] + sg * k * (C[1] - A[1])];
      if (s.papillon) { A = [220, 130]; B = [380, 200]; C = [320, 30]; M = [A[0] - k * (B[0] - A[0]), A[1] - k * (B[1] - A[1])]; N = [A[0] - k * (C[0] - A[0]), A[1] - k * (C[1] - A[1])]; }
      g += '<path d="M' + pt(A) + ' L' + pt(B) + ' L' + pt(C) + ' Z" fill="' + POS + '" fill-opacity=".12" stroke="' + POS + '" stroke-width="2.5"/>';
      g += '<path d="M' + pt(A) + ' L' + pt(M) + ' L' + pt(N) + ' Z" fill="' + NEG + '" fill-opacity=".15" stroke="' + NEG + '" stroke-width="2.5"/>';
      g += txt(A[0] - 12, A[1] + 4, 'A') + txt(B[0] + 12, B[1] + 4, 'B', POS) + txt(C[0] + 10, C[1] - 4, 'C', POS) + txt(M[0], M[1] + 18, 'M', NEG) + txt(N[0] - 12, N[1] - 4, 'N', NEG);
      var h = svg(440, 230, g, s.papillon ? 'Configuration papillon' : 'Triangle ABC et triangle AMN emboîtés');
      var am = r2(k * s.AB), an = r2(k * s.AC);
      h += row(step('k', 'position de (MN)', nf(k)) + step('AB', 'AB', nf(s.AB)) + step('AC', 'AC', nf(s.AC)) + b('pap', s.papillon ? 'Voir triangles emboîtés' : 'Voir le papillon', '', 'alt') + b('say', '🔊', '', 'sm', 'Écouter'));
      h += '<p class="vz-big">AM/AB = AN/AC = MN/BC = ' + nf(am) + '/' + nf(s.AB) + ' = ' + nf(an) + '/' + nf(s.AC) + ' = ' + nf(k) + '</p>';
      return h + say('(MN) est parallèle à (BC) : les longueurs du petit triangle sont proportionnelles à celles du grand, avec le coefficient ' + nf(k) + '.') + info('Pour calculer une longueur : écrire l’égalité des trois rapports, puis utiliser l’égalité des produits en croix.');
    },
    act: function (s, a, v) { if (a === 'k') s.k = clamp(r1(s.k + 0.1 * (+v)), 0.2, 0.9); if (a === 'AB') s.AB = clamp(s.AB + (+v), 4, 20); if (a === 'AC') s.AC = clamp(s.AC + (+v), 4, 20); if (a === 'pap') s.papillon = !s.papillon; },
    say: function (s) { return 'Rapport ' + nf(s.k); }
  });

  /* ======================================================================= func: function f(x) = ax + b (or a·x² with p.square), table and graph */
  def('func', {
    init: function (p) { return { a: p.a == null ? 2 : p.a, b: p.b == null ? 1 : p.b, x: 1 }; },
    view: function (s, p) {
      var sq = !!p.square, lin = !!p.linear, bb = lin ? 0 : s.b, f = function (x) { return sq ? s.a * x * x + bb : s.a * x + bb; };
      var X = function (x) { return 210 + x * 30; }, Y = function (y) { return 130 - y * 10; }, g = '', i;
      for (i = -6; i <= 6; i++) g += '<line x1="' + X(i) + '" y1="10" x2="' + X(i) + '" y2="250" stroke="currentColor" stroke-opacity=".1"/>';
      g += '<line x1="20" y1="' + Y(0) + '" x2="400" y2="' + Y(0) + '" stroke="currentColor"/><line x1="' + X(0) + '" y1="10" x2="' + X(0) + '" y2="250" stroke="currentColor"/>';
      var d = '';
      for (i = -6; i <= 6; i += 0.25) { var y = f(i); if (y >= -12 && y <= 12) d += (d ? ' L' : 'M') + X(i).toFixed(1) + ' ' + Y(y).toFixed(1); else if (d && d.slice(-1) !== 'M') d += ' M'; }
      d = d.replace(/ M$/, '').replace(/M(?= L| M|$)/g, '');
      if (d) g += '<path d="' + d + '" fill="none" stroke="' + POS + '" stroke-width="3"/>';
      var fx = f(s.x);
      if (fx >= -12 && fx <= 12) g += '<line x1="' + X(s.x) + '" y1="' + Y(0) + '" x2="' + X(s.x) + '" y2="' + Y(fx) + '" stroke="' + ORA + '" stroke-dasharray="4 3"/><line x1="' + X(0) + '" y1="' + Y(fx) + '" x2="' + X(s.x) + '" y2="' + Y(fx) + '" stroke="' + ORA + '" stroke-dasharray="4 3"/><circle cx="' + X(s.x) + '" cy="' + Y(fx) + '" r="6" fill="' + NEG + '"/>';
      var expr = sq ? nf(s.a) + 'x²' + (bb ? (bb > 0 ? ' + ' : ' − ') + nf(Math.abs(bb)) : '') : nf(s.a) + 'x' + (bb ? (bb > 0 ? ' + ' : ' − ') + nf(Math.abs(bb)) : '');
      var h = svg(420, 260, g, 'Repère et courbe de la fonction f');
      h += row(step('a', 'a', nf(s.a)) + (lin ? '' : step('b', 'b', nf(s.b))) + step('x', 'x', nf(s.x)) + b('say', '🔊', '', 'sm', 'Écouter'));
      h += '<p class="vz-big">f(x) = ' + expr + ' &nbsp;→&nbsp; f(' + nf(s.x) + ') = ' + nf(fx) + '</p>';
      var tb = '<table class="vz-pv"><tr><th>x</th>', tr = '<tr><th>f(x)</th>';
      for (i = -2; i <= 3; i++) { tb += '<td>' + nf(i) + '</td>'; tr += '<td>' + nf(f(i)) + '</td>'; }
      h += '<div class="vz-tw">' + tb + '</tr>' + tr + '</tr></table></div>';
      if (sq) return h + say('Image de ' + nf(s.x) + ' : on remplace x par ' + nf(s.x) + '. Le point (' + nf(s.x) + ' ; ' + nf(fx) + ') est sur la courbe.');
      return h + say('La courbe est une <b>droite</b>. a = ' + nf(s.a) + ' est le <b>coefficient directeur</b> : quand x augmente de 1, f(x) augmente de ' + nf(s.a) + '.' + (lin ? ' Fonction linéaire : la droite passe par l’origine (proportionnalité).' : ' b = ' + nf(bb) + ' est l’<b>ordonnée à l’origine</b>.'));
    },
    act: function (s, a, v) { if (a === 'a') s.a = clamp(s.a + (+v), -4, 4); if (a === 'b') s.b = clamp(s.b + (+v), -6, 6); if (a === 'x') s.x = clamp(s.x + (+v), -5, 5); },
    say: function (s) { return 'f de ' + s.x + ' égale ' + (s.a * s.x + s.b); }
  });

  /* ======================================================================= tree: two-stage probability tree */
  def('tree', {
    init: function (p) { return { r: p.r || 3, n: p.n || 5, rep: p.rep !== false, i: 0 }; },
    view: function (s) {
      var r = s.r, n = s.n, w = n - r, g = '', p1 = [r / n, w / n], p2 = s.rep ? [[r / n, w / n], [r / n, w / n]] : [[(r - 1) / (n - 1), w / (n - 1)], [r / (n - 1), (w - 1) / (n - 1)]];
      var f1 = s.rep ? [[r, n], [w, n]] : [[r, n], [w, n]], f2 = s.rep ? [[[r, n], [w, n]], [[r, n], [w, n]]] : [[[r - 1, n - 1], [w, n - 1]], [[r, n - 1], [w - 1, n - 1]]];
      var fr = function (q) { return q[0] + '/' + q[1]; }, lab = ['R', 'B'], col = [NEG, POS], leaves = [];
      var O = [30, 130];
      for (var i = 0; i < 2; i++) {
        var P = [170, i ? 190 : 70];
        g += '<line x1="' + O[0] + '" y1="' + O[1] + '" x2="' + P[0] + '" y2="' + P[1] + '" stroke="' + col[i] + '" stroke-width="2.5"/>' + txt((O[0] + P[0]) / 2, (O[1] + P[1]) / 2 - 6, fr(f1[i]), col[i], 13) + txt(P[0] + 10, P[1] + 5, lab[i], col[i], 15, 'start');
        for (var j = 0; j < 2; j++) {
          var Q = [330, P[1] + (j ? 28 : -28)], k = i * 2 + j, prob = p1[i] * p2[i][j];
          g += '<line x1="' + (P[0] + 24) + '" y1="' + P[1] + '" x2="' + Q[0] + '" y2="' + Q[1] + '" stroke="' + col[j] + '" stroke-width="' + (k === s.i ? 4 : 2) + '"/>' + txt((P[0] + 24 + Q[0]) / 2, (P[1] + Q[1]) / 2 - 5, fr(f2[i][j]), col[j], 12) + txt(Q[0] + 8, Q[1] + 5, lab[i] + lab[j], k === s.i ? OKC : 'currentColor', 14, 'start');
          leaves.push([lab[i] + lab[j], f1[i][0] * f2[i][j][0], f1[i][1] * f2[i][j][1], prob]);
        }
      }
      var h = svg(400, 250, g, 'Arbre de probabilités à deux épreuves');
      var L = leaves[s.i];
      h += row(step('r', 'boules rouges', nf(r)) + step('n', 'boules en tout', nf(n)) + b('rep', s.rep ? 'Avec remise' : 'Sans remise', '', 'alt') + b('i', 'Issue suivante ▶', '', 'ok') + b('say', '🔊', '', 'sm', 'Écouter'));
      h += '<p class="vz-big">P(' + L[0] + ') = ' + fr(f1[L[0] === 'RR' || L[0] === 'RB' ? 0 : 1]) + ' × … = ' + L[1] + '/' + L[2] + ' ≈ ' + nf(Math.round(L[3] * 1000) / 1000) + '</p>';
      h += say('On <b>multiplie</b> les probabilités le long d’un chemin. La somme des probabilités des 4 issues vaut 1.');
      return h + info(s.rep ? 'Avec remise : la deuxième épreuve est identique à la première.' : 'Sans remise : il reste une boule de moins pour le deuxième tirage.');
    },
    act: function (s, a, v) {
      if (a === 'r') s.r = clamp(s.r + (+v), 1, s.n - 1); if (a === 'n') { s.n = clamp(s.n + (+v), 3, 10); s.r = clamp(s.r, 1, s.n - 1); }
      if (a === 'rep') s.rep = !s.rep; if (a === 'i') s.i = (s.i + 1) % 4;
    },
    say: function (s) { return s.r + ' boules rouges sur ' + s.n; }
  });
})(typeof window !== 'undefined' ? window : globalThis);
