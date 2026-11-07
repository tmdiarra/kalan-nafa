/* KNViz 5e pack: interactive maths illustrations for the 5e programme (relative numbers, priorities, central symmetry,
   triangle inequality, distributivity, parallelograms, angles and parallel lines, areas, circles, prisms). Same accessibility
   principles as viz.js (picture + digits + words, one step at a time, large buttons, read-aloud, no timer, no penalty).
   Needs modules/cm2/src/viz.js first. */
(function (root) {
  'use strict';
  var V = root.KNViz; if (!V) return;
  var K = V.kit, b = K.b, step = K.step, row = K.row, say = K.say, svg = K.svg, ok = K.ok, info = K.info, esc = K.esc, nf = K.nf, clamp = K.clamp, r6 = K.round6, def = V.def;
  var POS = '#2563eb', NEG = '#dc2626', OKC = '#16a34a', VIO = '#7c3aed';
  var sgn = function (x) { return x > 0 ? '+' + nf(x) : nf(x); };
  var par = function (x) { return x < 0 ? '(' + nf(x) + ')' : '(+' + nf(x) + ')'; };
  var rad = function (d) { return d * Math.PI / 180; };

  /* ======================================================================= rel: relative numbers on a number line */
  def('rel', {
    init: function (p) { return { a: p.a == null ? -3 : p.a, b: p.b == null ? 5 : p.b, go: false }; },
    view: function (s, p) {
      var mode = p.mode || 'add', W = 660, L = 30, R = W - 30, mn = -10, mx = 10, X = function (v) { return L + (v - mn) / (mx - mn) * (R - L); }, g = '';
      g += '<line x1="' + L + '" y1="80" x2="' + R + '" y2="80" stroke="currentColor" stroke-width="3"/>';
      for (var v = mn; v <= mx; v++) g += '<line x1="' + X(v) + '" y1="' + (v === 0 ? 66 : 72) + '" x2="' + X(v) + '" y2="' + (v === 0 ? 94 : 88) + '" stroke="currentColor" stroke-width="' + (v === 0 ? 3 : 1.4) + '"/><text x="' + X(v) + '" y="112" text-anchor="middle" font-size="13" fill="' + (v < 0 ? NEG : v > 0 ? POS : 'currentColor') + '">' + nf(v) + '</text>';
      var h = '';
      if (mode === 'cmp') {
        g += '<circle cx="' + X(s.a) + '" cy="80" r="9" fill="' + NEG + '"/><text x="' + X(s.a) + '" y="56" text-anchor="middle" font-size="15" font-weight="700" fill="' + NEG + '">A</text>';
        g += '<circle cx="' + X(s.b) + '" cy="80" r="9" fill="' + POS + '"/><text x="' + X(s.b) + '" y="56" text-anchor="middle" font-size="15" font-weight="700" fill="' + POS + '">B</text>';
        h = svg(W, 125, g, 'Droite graduée de moins dix à dix') + row(step('a', 'A (rouge)', nf(s.a)) + step('b', 'B (bleu)', nf(s.b)));
        var c = s.a < s.b ? '<' : s.a > s.b ? '>' : '=';
        return h + '<p class="vz-big">' + nf(s.a) + ' ' + c + ' ' + nf(s.b) + '</p>' + say(s.a === s.b ? 'Les deux nombres sont égaux.' : 'Le plus petit est celui qui est le plus à gauche : <b>' + nf(Math.min(s.a, s.b)) + '</b>.') + info('Distance à zéro de A : ' + nf(Math.abs(s.a)) + ' ; de B : ' + nf(Math.abs(s.b)) + '.');
      }
      var sub = mode === 'sub', bb = sub ? -s.b : s.b, res = s.a + bb, ok2 = res >= mn && res <= mx;
      g += '<circle cx="' + X(s.a) + '" cy="80" r="8" fill="currentColor"/>';
      if (s.go && ok2) { var col = bb >= 0 ? POS : NEG; g += '<path d="M' + X(s.a) + ' 66 Q ' + (X(s.a) + X(res)) / 2 + ' 20 ' + X(res) + ' 66" fill="none" stroke="' + col + '" stroke-width="3.5"/><path d="M' + X(res) + ' 68 l ' + (bb >= 0 ? -10 : 10) + ' -8 l 0 12 z" fill="' + col + '"/><circle cx="' + X(res) + '" cy="80" r="9" fill="' + OKC + '"/>'; }
      h = svg(W, 125, g, 'Droite graduée de moins dix à dix') + row(step('a', 'Départ', nf(s.a)) + step('b', sub ? 'On soustrait' : 'On ajoute', sgn(s.b)) + b('go', s.go ? '↺ Effacer la flèche' : '▶ Faire le déplacement', '', s.go ? 'alt' : 'ok') + b('say', '🔊', '', 'sm', 'Écouter'));
      var expr = par(s.a) + (sub ? ' − ' : ' + ') + par(s.b);
      if (sub) h += say('Soustraire ' + par(s.b) + ', c’est ajouter son opposé ' + par(-s.b) + ' : ' + par(s.a) + ' + ' + par(-s.b) + '.');
      h += say(bb >= 0 ? 'On ajoute un nombre positif : on se déplace de <b>' + nf(bb) + '</b> vers la <b style="color:' + POS + '">droite</b>.' : 'On ajoute un nombre négatif : on se déplace de <b>' + nf(-bb) + '</b> vers la <b style="color:' + NEG + '">gauche</b>.');
      return h + (s.go ? (ok2 ? '<p class="vz-big">' + expr + ' = <span style="color:' + OKC + '">' + nf(res) + '</span></p>' : info('Le résultat ' + nf(res) + ' sort de la droite : change un des nombres.')) : info('Choisis le départ et le nombre, puis appuie sur « Faire le déplacement ».'));
    },
    act: function (s, a, v) { if (a === 'a') { s.a = clamp(s.a + (+v), -10, 10); } if (a === 'b') { s.b = clamp(s.b + (+v), -10, 10); } if (a === 'go') s.go = !s.go; },
    say: function (s, p) { var sub = p.mode === 'sub', r = s.a + (sub ? -s.b : s.b); return p.mode === 'cmp' ? 'A vaut ' + s.a + ', B vaut ' + s.b : s.a + (sub ? ' moins ' : ' plus ') + '(' + s.b + ') égale ' + r; }
  });

  /* ======================================================================= prio: step-by-step calculation with priorities */
  /* p.steps: [[expression with the next operation between « and », explanation], ...]; the last one is the result. */
  def('prio', {
    init: function () { return { i: 0 }; },
    view: function (s, p) {
      var st = p.steps, show = function (e) { return esc(e).replace(/«([^»]*)»/g, '<span style="background:rgba(245,158,11,.35);border-radius:6px;padding:0 4px;color:' + NEG + ';font-weight:700">$1</span>'); };
      var h = '<div style="font-size:1.35rem;line-height:2;font-family:inherit">';
      for (var i = 0; i <= s.i; i++) h += '<div' + (i === s.i ? '' : ' style="opacity:.55"') + '>' + (i ? '= ' : '') + show(st[i][0]) + '</div>';
      h += '</div>' + say('<b>Étape ' + (s.i + 1) + ' sur ' + st.length + '.</b> ' + esc(st[s.i][1]));
      h += row(b('mv', '◀ Revenir', -1, 'alt') + b('mv', 'Étape suivante ▶', 1, 'ok') + b('reset', '↺', '', 'alt', 'Recommencer') + b('say', '🔊', '', 'sm', 'Écouter'));
      return h + (s.i === st.length - 1 ? ok('Calcul terminé.') : info('L’opération surlignée est celle que l’on fait maintenant.'));
    },
    act: function (s, a, v, p) { if (a === 'mv') s.i = clamp(s.i + (+v), 0, p.steps.length - 1); if (a === 'reset') s.i = 0; },
    say: function (s, p) { return p.steps[s.i][0].replace(/[«»]/g, '') + '. ' + p.steps[s.i][1]; }
  });

  /* ======================================================================= symc: central symmetry on a grid */
  def('symc', {
    init: function (p) { var L = {}; (p.cells || []).forEach(function (c) { L[c] = 1; }); return { L: L, R: {}, mode: 'voir', checked: false }; },
    img: function (c, n) { var q = c.split(',').map(Number); return (n - 1 - q[0]) + ',' + (n - 1 - q[1]); },
    view: function (s, p) {
      var n = p.n || 9, self = this, h = '<div style="display:grid;grid-template-columns:repeat(' + n + ',1fr);gap:2px;max-width:420px;margin:auto;position:relative">';
      var img = {}; Object.keys(s.L).forEach(function (c) { img[self.img(c, n)] = 1; });
      for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
        var k = x + ',' + y, centre = x === (n - 1) / 2 && y === (n - 1) / 2, cls = '', st = '';
        if (s.L[k]) st = 'background:' + POS;
        else if (s.mode === 'voir' && img[k]) st = 'background:rgba(220,38,38,.55)';
        else if (s.mode === 'toi' && s.R[k]) st = 'background:' + (s.checked && !img[k] ? '#f59e0b' : NEG);
        if (s.mode === 'toi' && s.checked && img[k] && !s.R[k]) st += ';outline:3px dashed ' + NEG;
        h += '<button type="button" class="vz-q' + cls + '" data-vz="c" data-vz-v="' + k + '" aria-label="carreau ' + (x + 1) + ', ' + (y + 1) + '" style="aspect-ratio:1;' + st + '">' + (centre ? '<b style="font-size:1.1rem">O</b>' : '') + '</button>';
      }
      h += '</div>' + row(b('mode', '👀 Voir l’image', 'voir', s.mode === 'voir' ? 'ok' : 'alt') + b('mode', '✏️ À toi de construire l’image', 'toi', s.mode === 'toi' ? 'ok' : 'alt') + (s.mode === 'toi' ? b('check', 'Vérifier', '', 'warn') : '') + b('reset', '↺', '', 'alt', 'Recommencer'));
      if (s.mode === 'toi' && s.checked) {
        var miss = Object.keys(img).filter(function (k) { return !s.R[k]; }).length, extra = Object.keys(s.R).filter(function (k) { return !img[k]; }).length;
        h += miss + extra ? info((miss ? miss + ' carreau(x) manquant(s) (pointillés). ' : '') + (extra ? extra + ' carreau(x) en trop (orange). ' : '') + 'Compte les carreaux jusqu’à O, puis autant de l’autre côté, à l’opposé.') : ok('Bravo : c’est bien le symétrique par rapport à O !');
      }
      return h + say(s.mode === 'voir' ? 'Touche les carreaux pour dessiner la figure bleue. Son image par la symétrie de centre O (le demi-tour) apparaît en rouge.' : 'La figure bleue est fixe. Colorie son image : chaque carreau va de l’autre côté de O, à la même distance.');
    },
    act: function (s, a, v, p) {
      if (a === 'c') { if (s.mode === 'voir') { if (s.L[v]) delete s.L[v]; else s.L[v] = 1; } else if (!s.L[v]) { if (s.R[v]) delete s.R[v]; else s.R[v] = 1; } s.checked = false; }
      if (a === 'mode') { s.mode = v; s.checked = false; s.R = {}; }
      if (a === 'check') s.checked = true;
      if (a === 'reset') { var L = {}; (p.cells || []).forEach(function (c) { L[c] = 1; }); s.L = L; s.R = {}; s.checked = false; }
    }
  });

  /* ======================================================================= tri: triangle inequality with three sticks */
  def('tri', {
    init: function (p) { return { a: p.a || 6, b: p.b || 4, c: p.c || 3 }; },
    view: function (s) {
      var L = [s.a, s.b, s.c], big = Math.max.apply(null, L), sum = s.a + s.b + s.c - big, g = '', S = 22;
      var cos = (s.b * s.b + s.a * s.a - s.c * s.c) / (2 * s.a * s.b), A = [30, 170], B = [30 + s.a * S, 170];
      if (big < sum && Math.abs(cos) <= 1) {
        var ang = Math.acos(cos), C = [30 + Math.cos(ang) * s.b * S, 170 - Math.sin(ang) * s.b * S];
        g += '<path d="M' + A + ' L' + B + ' L' + C + ' Z" fill="rgba(37,99,235,.18)" stroke="none"/><line x1="' + A[0] + '" y1="' + A[1] + '" x2="' + B[0] + '" y2="' + B[1] + '" stroke="' + POS + '" stroke-width="6"/><line x1="' + A[0] + '" y1="' + A[1] + '" x2="' + C[0] + '" y2="' + C[1] + '" stroke="' + NEG + '" stroke-width="6"/><line x1="' + B[0] + '" y1="' + B[1] + '" x2="' + C[0] + '" y2="' + C[1] + '" stroke="' + OKC + '" stroke-width="6"/>';
      } else {
        g += '<line x1="30" y1="170" x2="' + (30 + s.a * S) + '" y2="170" stroke="' + POS + '" stroke-width="6"/><line x1="30" y1="150" x2="' + (30 + s.b * S) + '" y2="150" stroke="' + NEG + '" stroke-width="6"/><line x1="' + (30 + s.a * S - s.c * S) + '" y1="130" x2="' + (30 + s.a * S) + '" y2="130" stroke="' + OKC + '" stroke-width="6"/>';
        g += '<text x="30" y="110" font-size="14" fill="currentColor">' + (big === sum ? 'Les bâtons se rejoignent à plat : les points sont alignés.' : 'Les deux petits bâtons sont trop courts pour se rejoindre.') + '</text>';
      }
      var h = svg(330, 190, g, 'Trois bâtons de ' + s.a + ', ' + s.b + ' et ' + s.c + ' centimètres') + row(step('a', 'bleu', s.a + ' cm') + step('b', 'rouge', s.b + ' cm') + step('c', 'vert', s.c + ' cm'));
      h += '<p class="vz-big">Plus grand : ' + big + ' cm · somme des deux autres : ' + sum + ' cm</p>';
      return h + (big < sum ? ok(big + ' < ' + sum + ' : le triangle existe.') : info(big + (big === sum ? ' = ' : ' > ') + sum + ' : pas de vrai triangle.')) + say('Règle : le plus grand côté doit être plus petit que la somme des deux autres.');
    },
    act: function (s, a, v) { if (a === 'a' || a === 'b' || a === 'c') s[a] = clamp(s[a] + (+v), 1, 12); },
    say: function (s) { var big = Math.max(s.a, s.b, s.c), sum = s.a + s.b + s.c - big; return 'Côtés ' + s.a + ', ' + s.b + ' et ' + s.c + '. ' + (big < sum ? 'Le triangle existe.' : 'Pas de triangle.'); }
  });

  /* ======================================================================= lit: distributivity with a rectangle k × (a + b) */
  def('lit', {
    init: function (p) { return { k: p.k || 3, a: p.a || 5, b: p.b || 2, show: false }; },
    view: function (s, p) {
      var u = Math.min(28, 300 / (s.a + s.b)), g = '', H = s.k * 18, x0 = 30, y0 = 20;
      g += '<rect x="' + x0 + '" y="' + y0 + '" width="' + s.a * u + '" height="' + H + '" fill="rgba(37,99,235,.35)" stroke="' + POS + '" stroke-width="2"/><rect x="' + (x0 + s.a * u) + '" y="' + y0 + '" width="' + s.b * u + '" height="' + H + '" fill="rgba(220,38,38,.3)" stroke="' + NEG + '" stroke-width="2"/>';
      g += '<text x="' + (x0 + s.a * u / 2) + '" y="' + (y0 + H + 18) + '" text-anchor="middle" font-size="14" fill="' + POS + '">' + (p.letter ? 'x' : s.a) + '</text><text x="' + (x0 + s.a * u + s.b * u / 2) + '" y="' + (y0 + H + 18) + '" text-anchor="middle" font-size="14" fill="' + NEG + '">' + s.b + '</text><text x="16" y="' + (y0 + H / 2 + 5) + '" text-anchor="middle" font-size="14" fill="currentColor">' + s.k + '</text>';
      var a = p.letter ? 'x' : s.a, h = svg(380, y0 + H + 30, g, 'Rectangle de ' + s.k + ' sur ' + a + ' plus ' + s.b);
      h += row(step('k', 'k (hauteur)', s.k) + (p.letter ? '' : step('a', 'a (bleu)', s.a)) + step('b', 'b (rouge)', s.b) + b('show', s.show ? 'Masquer' : 'Développer', '', 'ok'));
      h += '<p class="vz-big">' + s.k + ' × (' + a + ' + ' + s.b + ')' + (s.show ? ' = <span style="color:' + POS + '">' + s.k + ' × ' + a + '</span> + <span style="color:' + NEG + '">' + s.k + ' × ' + s.b + '</span>' + (p.letter ? ' = ' + s.k + 'x + ' + (s.k * s.b) : ' = ' + (s.k * s.a) + ' + ' + (s.k * s.b) + ' = ' + (s.k * (s.a + s.b))) : '') + '</p>';
      return h + say('L’aire du grand rectangle est la somme des aires du rectangle bleu et du rectangle rouge : on multiplie <b>chaque</b> terme par ' + s.k + '.');
    },
    act: function (s, a, v) { if (a === 'k') s.k = clamp(s.k + (+v), 1, 9); if (a === 'a') s.a = clamp(s.a + (+v), 1, 20); if (a === 'b') s.b = clamp(s.b + (+v), 1, 12); if (a === 'show') s.show = !s.show; }
  });

  /* ======================================================================= para: parallelogram, diagonals and special cases */
  def('para', {
    init: function (p) { return { a: p.a || 6, c: p.c || 4, ang: p.ang || 60, diag: true }; },
    view: function (s) {
      var u = 26, A = [40, 170], Bp = [40 + s.a * u, 170], dx = Math.cos(rad(s.ang)) * s.c * u, dy = Math.sin(rad(s.ang)) * s.c * u, D = [A[0] + dx, A[1] - dy], C = [Bp[0] + dx, Bp[1] - dy], M = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], g = '';
      g += '<path d="M' + A + ' L' + Bp + ' L' + C + ' L' + D + ' Z" fill="rgba(37,99,235,.15)" stroke="currentColor" stroke-width="2.5"/>';
      g += '<line x1="' + A[0] + '" y1="' + A[1] + '" x2="' + Bp[0] + '" y2="' + Bp[1] + '" stroke="' + POS + '" stroke-width="4"/><line x1="' + D[0] + '" y1="' + D[1] + '" x2="' + C[0] + '" y2="' + C[1] + '" stroke="' + POS + '" stroke-width="4"/><line x1="' + A[0] + '" y1="' + A[1] + '" x2="' + D[0] + '" y2="' + D[1] + '" stroke="' + NEG + '" stroke-width="4"/><line x1="' + Bp[0] + '" y1="' + Bp[1] + '" x2="' + C[0] + '" y2="' + C[1] + '" stroke="' + NEG + '" stroke-width="4"/>';
      if (s.diag) g += '<line x1="' + A[0] + '" y1="' + A[1] + '" x2="' + C[0] + '" y2="' + C[1] + '" stroke="' + VIO + '" stroke-dasharray="6 4" stroke-width="2"/><line x1="' + Bp[0] + '" y1="' + Bp[1] + '" x2="' + D[0] + '" y2="' + D[1] + '" stroke="' + VIO + '" stroke-dasharray="6 4" stroke-width="2"/><circle cx="' + M[0] + '" cy="' + M[1] + '" r="5" fill="' + VIO + '"/>';
      [['A', A, -14, 16], ['B', Bp, 6, 16], ['C', C, 6, -4], ['D', D, -16, -4]].forEach(function (q) { g += '<text x="' + (q[1][0] + q[2]) + '" y="' + (q[1][1] + q[3]) + '" font-size="14" font-weight="700" fill="currentColor">' + q[0] + '</text>'; });
      var d1 = Math.hypot(C[0] - A[0], C[1] - A[1]) / u, d2 = Math.hypot(D[0] - Bp[0], D[1] - Bp[1]) / u;
      var nat = s.ang === 90 && s.a === s.c ? 'un carré' : s.ang === 90 ? 'un rectangle' : s.a === s.c ? 'un losange' : 'un parallélogramme quelconque';
      var h = svg(40 + 12 * u + 160, 200, g, 'Parallélogramme ABCD') + row(step('a', 'côté bleu', s.a + ' cm') + step('c', 'côté rouge', s.c + ' cm') + step('ang', 'angle en A', s.ang + '°') + b('diag', s.diag ? 'Cacher les diagonales' : 'Montrer les diagonales', '', 'alt'));
      h += '<p class="vz-big">C’est ' + nat + '.</p>';
      h += say('Côtés opposés de même couleur : même longueur et parallèles. Angles : Â = Ĉ = ' + s.ang + '° et B̂ = D̂ = ' + (180 - s.ang) + '°.');
      return h + (s.diag ? info('Diagonales : ' + nf(r6(Math.round(d1 * 10) / 10)) + ' cm et ' + nf(r6(Math.round(d2 * 10) / 10)) + ' cm. Elles se coupent en leur milieu (point violet)' + (Math.abs(d1 - d2) < 0.05 ? ', et elles ont la même longueur' : '') + (s.a === s.c ? ', et elles sont perpendiculaires' : '') + '.') : '');
    },
    act: function (s, a, v) { if (a === 'a') s.a = clamp(s.a + (+v), 2, 8); if (a === 'c') s.c = clamp(s.c + (+v), 2, 6); if (a === 'ang') s.ang = clamp(s.ang + 15 * (+v), 30, 150); if (a === 'diag') s.diag = !s.diag; }
  });

  /* ======================================================================= paral: two lines cut by a transversal */
  def('paral', {
    init: function (p) { return { t: p.t || 60, tilt: 0, kind: p.kind || 'alt' }; },
    view: function (s) {
      var W = 420, g = '', y1 = 60, y2 = 150, cx = 210, tilt = s.tilt * 5;
      var L2 = function (x) { return y2 + (x - cx) * Math.tan(rad(tilt)); };
      g += '<line x1="20" y1="' + y1 + '" x2="400" y2="' + y1 + '" stroke="' + POS + '" stroke-width="3"/><line x1="20" y1="' + L2(20) + '" x2="400" y2="' + L2(400) + '" stroke="' + POS + '" stroke-width="3"/>';
      var dx = Math.cos(rad(s.t)), dy = Math.sin(rad(s.t)), P1 = [cx, y1];
      var k = (y2 - y1) / dy, P2x = cx + dx * k; var P2 = [P2x, L2(P2x)];
      g += '<line x1="' + (cx - dx * 60) + '" y1="' + (y1 - dy * 60) + '" x2="' + (P2[0] + dx * 60) + '" y2="' + (P2[1] + dy * 60) + '" stroke="currentColor" stroke-width="2.5"/>';
      var a1 = s.t, a2 = s.t + tilt;
      var arc = function (P, start, sweep, col) { var r = 26, x1 = P[0] + r * Math.cos(rad(start)), yy1 = P[1] + r * Math.sin(rad(start)), x2 = P[0] + r * Math.cos(rad(start + sweep)), yy2 = P[1] + r * Math.sin(rad(start + sweep)); return '<path d="M' + P + ' L' + x1 + ' ' + yy1 + ' A' + r + ' ' + r + ' 0 0 1 ' + x2 + ' ' + yy2 + ' Z" fill="' + col + '" opacity=".6"/>'; };
      if (s.kind === 'alt') { g += arc(P1, 0, a1, '#f59e0b') + arc(P2, 180 + tilt, a2, '#f59e0b'); }
      else { g += arc(P1, 0, a1, '#f59e0b') + arc(P2, tilt, a2, '#f59e0b'); }
      var eq = tilt === 0;
      var h = svg(W, 210, g, 'Deux droites coupées par une sécante');
      h += row(step('t', 'angle de la sécante', s.t + '°') + step('tilt', 'pencher la 2e droite', (tilt > 0 ? '+' : '') + tilt + '°') + b('kind', s.kind === 'alt' ? 'Voir les angles correspondants' : 'Voir les angles alternes-internes', '', 'alt'));
      var v1 = s.t, v2 = s.t + tilt;
      h += '<p class="vz-big">Angles ' + (s.kind === 'alt' ? 'alternes-internes' : 'correspondants') + ' : ' + v1 + '° et ' + v2 + '°</p>';
      return h + (eq ? ok('Les droites bleues sont parallèles : les deux angles orange sont égaux.') : info('Les droites bleues ne sont pas parallèles : les angles orange sont différents.')) + say('Si deux angles alternes-internes (ou correspondants) sont égaux, alors les droites sont parallèles.');
    },
    act: function (s, a, v) { if (a === 't') s.t = clamp(s.t + 5 * (+v), 30, 150); if (a === 'tilt') s.tilt = clamp(s.tilt + (+v), -4, 4); if (a === 'kind') s.kind = s.kind === 'alt' ? 'cor' : 'alt'; }
  });

  /* ======================================================================= tarea: area of a parallelogram or a triangle from a rectangle */
  def('tarea', {
    init: function (p) { return { shape: p.shape || 'tri', bse: p.b || 6, h: p.h || 4, off: 2, cut: false }; },
    view: function (s) {
      var u = 30, x0 = 30, y0 = 190, g = '', B = s.bse * u, H = s.h * u, o = s.off * u;
      for (var i = 0; i <= 12; i++) g += '<line x1="' + (x0 + i * u) + '" y1="' + (y0 - 6 * u) + '" x2="' + (x0 + i * u) + '" y2="' + y0 + '" stroke="currentColor" stroke-opacity=".12"/>';
      for (i = 0; i <= 6; i++) g += '<line x1="' + x0 + '" y1="' + (y0 - i * u) + '" x2="' + (x0 + 12 * u) + '" y2="' + (y0 - i * u) + '" stroke="currentColor" stroke-opacity=".12"/>';
      g += '<rect x="' + x0 + '" y="' + (y0 - H) + '" width="' + B + '" height="' + H + '" fill="none" stroke="' + VIO + '" stroke-dasharray="6 4" stroke-width="2"/>';
      var area = s.shape === 'tri' ? s.bse * s.h / 2 : s.bse * s.h;
      if (s.shape === 'tri') g += '<path d="M' + x0 + ' ' + y0 + ' L' + (x0 + B) + ' ' + y0 + ' L' + (x0 + o) + ' ' + (y0 - H) + ' Z" fill="rgba(37,99,235,.35)" stroke="' + POS + '" stroke-width="3"/>' + (s.cut ? '<path d="M' + (x0 + B) + ' ' + y0 + ' L' + (x0 + B) + ' ' + (y0 - H) + ' L' + (x0 + o) + ' ' + (y0 - H) + ' Z" fill="rgba(220,38,38,.25)" stroke="' + NEG + '" stroke-dasharray="4 3"/><path d="M' + x0 + ' ' + y0 + ' L' + x0 + ' ' + (y0 - H) + ' L' + (x0 + o) + ' ' + (y0 - H) + ' Z" fill="rgba(220,38,38,.25)" stroke="' + NEG + '" stroke-dasharray="4 3"/>' : '');
      else g += (s.cut ? '<rect x="' + x0 + '" y="' + (y0 - H) + '" width="' + B + '" height="' + H + '" fill="rgba(37,99,235,.35)" stroke="' + POS + '" stroke-width="3"/>' : '<path d="M' + x0 + ' ' + y0 + ' L' + (x0 + B) + ' ' + y0 + ' L' + (x0 + B + o) + ' ' + (y0 - H) + ' L' + (x0 + o) + ' ' + (y0 - H) + ' Z" fill="rgba(37,99,235,.35)" stroke="' + POS + '" stroke-width="3"/>');
      g += '<line x1="' + (x0 + o) + '" y1="' + (y0 - H) + '" x2="' + (x0 + o) + '" y2="' + y0 + '" stroke="' + OKC + '" stroke-width="3"/><text x="' + (x0 + o + 6) + '" y="' + (y0 - H / 2) + '" font-size="14" fill="' + OKC + '">h = ' + s.h + '</text><text x="' + (x0 + B / 2) + '" y="' + (y0 + 16) + '" text-anchor="middle" font-size="14" fill="currentColor">base = ' + s.bse + '</text>';
      var h = svg(x0 + 12 * u + 20, y0 + 24, g, (s.shape === 'tri' ? 'Triangle' : 'Parallélogramme') + ' de base ' + s.bse + ' et de hauteur ' + s.h);
      h += row(b('shape', '🔺 Triangle', 'tri', s.shape === 'tri' ? 'ok' : 'alt') + b('shape', '▱ Parallélogramme', 'par', s.shape === 'par' ? 'ok' : 'alt') + step('bse', 'base', s.bse) + step('h', 'hauteur', s.h) + step('off', 'décaler le sommet', s.off) + b('cut', s.cut ? 'Revenir' : (s.shape === 'tri' ? 'Comparer au rectangle' : 'Découper et recoller'), '', 'warn'));
      h += '<p class="vz-big">' + (s.shape === 'tri' ? '(' + s.bse + ' × ' + s.h + ') ÷ 2 = ' + nf(area) : s.bse + ' × ' + s.h + ' = ' + area) + ' carreaux</p>';
      return h + say(s.shape === 'tri' ? 'Le triangle occupe la moitié du rectangle pointillé : les deux morceaux rouges, ensemble, ont la même aire que le triangle.' : 'On découpe un triangle d’un côté et on le recolle de l’autre : on obtient un rectangle de même aire, base × hauteur.') + info('La hauteur (en vert) est perpendiculaire à la base. Décaler le sommet ne change pas l’aire.');
    },
    act: function (s, a, v) { if (a === 'shape') { s.shape = v; s.cut = false; } if (a === 'bse') s.bse = clamp(s.bse + (+v), 2, 8); if (a === 'h') s.h = clamp(s.h + (+v), 1, 6); if (a === 'off') s.off = clamp(s.off + (+v), 0, 4); if (a === 'cut') s.cut = !s.cut; }
  });

  /* ======================================================================= circle: circumference and disc area */
  def('circle', {
    init: function (p) { return { r: p.r || 3, show: 'p' }; },
    view: function (s) {
      var u = 22, cx = 120, cy = 110, R = s.r * u, g = '', P = 2 * Math.PI * s.r, A = Math.PI * s.r * s.r;
      g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="' + (s.show === 'a' ? 'rgba(37,99,235,.35)' : 'none') + '" stroke="' + (s.show === 'p' ? NEG : 'currentColor') + '" stroke-width="' + (s.show === 'p' ? 5 : 2) + '"/><line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + R) + '" y2="' + cy + '" stroke="' + OKC + '" stroke-width="3"/><text x="' + (cx + R / 2) + '" y="' + (cy - 6) + '" text-anchor="middle" font-size="13" fill="' + OKC + '">r = ' + s.r + '</text><circle cx="' + cx + '" cy="' + cy + '" r="3" fill="currentColor"/>';
      if (s.show === 'p') { var len = Math.min(P * 8, 200); g += '<line x1="250" y1="200" x2="' + (250 + len) + '" y2="200" stroke="' + NEG + '" stroke-width="5"/><text x="250" y="190" font-size="12" fill="currentColor">le cercle déroulé (réduit)</text>'; for (var i = 0; i < 3; i++) g += '<line x1="' + (250 + i * 2 * s.r * 8) + '" y1="214" x2="' + (250 + (i + 1) * 2 * s.r * 8) + '" y2="214" stroke="' + OKC + '" stroke-width="4" opacity="' + (i % 2 ? .6 : 1) + '"/>'; g += '<text x="250" y="232" font-size="12" fill="currentColor">≈ 3 diamètres et un peu plus</text>'; }
      var h = svg(470, 240, g, 'Cercle de rayon ' + s.r);
      h += row(step('r', 'rayon', s.r + ' cm') + b('show', '⭕ Périmètre', 'p', s.show === 'p' ? 'ok' : 'alt') + b('show', '🔵 Aire', 'a', s.show === 'a' ? 'ok' : 'alt') + b('say', '🔊', '', 'sm', 'Écouter'));
      h += s.show === 'p' ? '<p class="vz-big">P = 2 × π × ' + s.r + ' ≈ ' + nf(Math.round(P * 100) / 100) + ' cm</p>' + say('Le tour du cercle mesure un peu plus de 3 fois le diamètre (' + 2 * s.r + ' cm) : π ≈ 3,14.') : '<p class="vz-big">A = π × ' + s.r + ' × ' + s.r + ' ≈ ' + nf(Math.round(A * 100) / 100) + ' cm²</p>' + say('L’aire du disque vaut un peu plus de 3 carrés de côté ' + s.r + ' cm (' + s.r * s.r + ' cm² chacun).');
      return h;
    },
    act: function (s, a, v) { if (a === 'r') s.r = clamp(s.r + (+v), 1, 4); if (a === 'show') s.show = v; },
    say: function (s) { return s.show === 'p' ? 'Rayon ' + s.r + ' centimètres. Périmètre environ ' + Math.round(2 * Math.PI * s.r * 10) / 10 + ' centimètres.' : 'Aire environ ' + Math.round(Math.PI * s.r * s.r) + ' centimètres carrés.'; }
  });

  /* ======================================================================= prism: volume = base area × height, layer by layer */
  def('prism', {
    init: function (p) { return { base: p.base || 'tri', Ab: p.Ab || 6, h: p.h || 3, n: 1 }; },
    view: function (s) {
      var g = '', W = 380, x0 = 60, y0 = 190, lh = 26, shape = function (y, op) { if (s.base === 'tri') return '<path d="M' + x0 + ' ' + y + ' L' + (x0 + 150) + ' ' + y + ' L' + (x0 + 190) + ' ' + (y - 22) + ' Z" fill="rgba(37,99,235,' + op + ')" stroke="' + POS + '" stroke-width="2"/>'; if (s.base === 'cyl') return '<ellipse cx="' + (x0 + 90) + '" cy="' + (y - 10) + '" rx="90" ry="16" fill="rgba(124,58,237,' + op + ')" stroke="' + VIO + '" stroke-width="2"/>'; return '<path d="M' + x0 + ' ' + y + ' L' + (x0 + 150) + ' ' + y + ' L' + (x0 + 190) + ' ' + (y - 22) + ' L' + (x0 + 40) + ' ' + (y - 22) + ' Z" fill="rgba(22,163,74,' + op + ')" stroke="' + OKC + '" stroke-width="2"/>'; };
      for (var i = 0; i < s.h; i++) g += shape(y0 - i * lh, i < s.n ? .5 : .06);
      g += '<text x="' + (x0 + 210) + '" y="' + (y0 - 4) + '" font-size="13" fill="currentColor">étage 1</text><text x="' + (x0 + 210) + '" y="' + (y0 - (s.h - 1) * lh - 4) + '" font-size="13" fill="currentColor">étage ' + s.h + '</text>';
      var name = s.base === 'tri' ? 'prisme à base triangulaire' : s.base === 'cyl' ? 'cylindre' : 'prisme à base en parallélogramme';
      var h = svg(W, 205, g, name + ' de ' + s.h + ' étages');
      h += row(b('base', '🔺 Prisme', 'tri', s.base === 'tri' ? 'ok' : 'alt') + b('base', '▱ Prisme', 'par', s.base === 'par' ? 'ok' : 'alt') + b('base', '🥫 Cylindre', 'cyl', s.base === 'cyl' ? 'ok' : 'alt'));
      h += row(step('Ab', 'aire de la base', s.Ab + ' cm²') + step('h', 'hauteur', s.h + ' cm') + b('fill', '➕ Remplir un étage', '', 'ok') + b('empty', '↺ Vider', '', 'alt'));
      h += '<p class="vz-big">' + s.n + ' étage' + (s.n > 1 ? 's' : '') + ' × ' + s.Ab + ' cm³ = ' + (s.n * s.Ab) + ' cm³</p>';
      return h + (s.n === s.h ? ok('Plein ! V = aire de la base × hauteur = ' + s.Ab + ' × ' + s.h + ' = ' + (s.Ab * s.h) + ' cm³ = ' + nf(s.Ab * s.h) + ' mL.') : info('Chaque étage d’1 cm de haut contient ' + s.Ab + ' cm³ (autant que l’aire de la base).'));
    },
    act: function (s, a, v) { if (a === 'base') s.base = v; if (a === 'Ab') s.Ab = clamp(s.Ab + (+v), 1, 30); if (a === 'h') { s.h = clamp(s.h + (+v), 1, 6); s.n = Math.min(s.n, s.h); } if (a === 'fill') s.n = Math.min(s.h, s.n + 1); if (a === 'empty') s.n = 0; }
  });
})(typeof window !== 'undefined' ? window : globalThis);
