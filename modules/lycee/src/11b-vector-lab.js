/* ===== Cap Lycée — interactive course blocks: "lab" (manipulations), "try" (checked exercise) and "drill" (generated practice) =====
   Registered in L.extraBlocks, which renderBlock (11-course-reader.js) calls for kinds it does not know.
   lab 2D : { t:"lab", mode, title, x:"consigne", pts:{A:[x,y],…}, range:{x:[a,b],y:[c,d]}, k: number, goals:[{id, x}] }
   lab 3D : { t:"lab", mode:"space", title, x, pts:{A:[x,y,z],…}, segs:[["A","B"],…], faces:[["A","B","C"],…], vecs:[["A","G",colour,label],…],
              line:{ a:[x,y,z], u:[a,b,c], t:[min,max], l:"d" }, show:["AG",…], dots:[["AG","BD"],…] }
   try    : { t:"try", title, q, fields:[{l, a, tol}] | choices:[…] + a, hints:[…], s:[…] }
   drill  : { t:"drill", title, kinds:["coords","norm",…], x:"consigne" } */
(function (root) {
  'use strict';
  var L = root.LYCEE, U = L.U, h = U.h, D = L.vdrills, NS = 'http://www.w3.org/2000/svg';
  var PAL = (L.fig && L.fig.PAL) || ['#2563eb', '#dc2626', '#059669', '#d97706', '#7c3aed', '#0891b2'];
  var fmt = D.fmt, inline = function (t) { return L.inline(t); };
  L.extraBlocks = L.extraBlocks || {};

  /* ---------- small SVG string helpers ---------- */
  function r1(n) { return Math.round(n * 10) / 10; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function ln(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + c + '" stroke-width="' + (w || 1.5) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>'; }
  function arr(x1, y1, x2, y2, c, w, dash) {
    var a = Math.atan2(y2 - y1, x2 - x1), s = 11, L2 = Math.hypot(x2 - x1, y2 - y1); if (L2 < 2) return '';
    var p1 = [x2 - s * Math.cos(a - 0.38), y2 - s * Math.sin(a - 0.38)], p2 = [x2 - s * Math.cos(a + 0.38), y2 - s * Math.sin(a + 0.38)];
    return ln(x1, y1, x2 - 0.7 * s * Math.cos(a), y2 - 0.7 * s * Math.sin(a), c, w || 2.6, dash) + '<polygon points="' + r1(x2) + ',' + r1(y2) + ' ' + r1(p1[0]) + ',' + r1(p1[1]) + ' ' + r1(p2[0]) + ',' + r1(p2[1]) + '" fill="' + c + '"/>';
  }
  function tx(x, y, s, o) { o = o || {}; return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-size="' + (o.size || 13) + '" text-anchor="' + (o.anchor || 'middle') + '" fill="' + (o.fill || 'currentColor') + '"' + (o.w ? ' font-weight="' + o.w + '"' : '') + ' class="vl-t">' + esc(s) + '</text>'; }
  function vlabel(x, y, s, c) { var w = 4 * s.length + 1; return tx(x, y, s, { fill: c, w: 700, size: 14 }) + '<line x1="' + r1(x - w) + '" y1="' + r1(y - 14) + '" x2="' + r1(x + w - 2) + '" y2="' + r1(y - 14) + '" stroke="' + c + '" stroke-width="1.3"/><polygon points="' + r1(x + w + 1) + ',' + r1(y - 14) + ' ' + r1(x + w - 3) + ',' + r1(y - 16.5) + ' ' + r1(x + w - 3) + ',' + r1(y - 11.5) + '" fill="' + c + '"/>'; }
  function poly(pts, c, op, stroke) { return '<polygon points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="' + c + '" fill-opacity="' + (op == null ? 0.15 : op) + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>'; }
  function circ(x, y, r, o) { o = o || {}; return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + (o.fill || 'none') + '" stroke="' + (o.stroke || 'none') + '" stroke-width="' + (o.sw || 1.5) + '"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + '/>'; }
  function svgEl(tag, at) { var e = document.createElementNS(NS, tag); Object.keys(at || {}).forEach(function (k) { e.setAttribute(k, at[k]); }); return e; }

  /* ---------- vector maths ---------- */
  function V(a, b) { return [b[0] - a[0], b[1] - a[1]]; }
  function det(u, v) { return u[0] * v[1] - u[1] * v[0]; }
  function dot(u, v) { return u[0] * v[0] + u[1] * v[1]; }
  function nrm(u) { return Math.hypot(u[0], u[1]); }
  function P(a) { return '(' + fmt(a[0]) + ' ; ' + fmt(a[1]) + ')'; }
  function par(n) { return n < 0 ? '(' + fmt(n) + ')' : fmt(n); }
  function sg(n) { return n < 0 ? '− ' + fmt(-n) : '+ ' + fmt(n); }
  function shift(v, a) { return a ? '(' + v + ' ' + sg(-a) + ')' : v; }                 // (x − a), or x when a = 0
  function coef(f) { return f.indexOf('/') !== -1 ? '(' + f + ')' : f === '1' ? '' : f === '−1' ? '−' : f; } // 1/2 → (1/2) before x
  function sqrtTxt(n2) { var n = Math.sqrt(n2); return Number.isInteger(Math.round(n2 * 1000) / 1000) && Number.isInteger(n2) ? (Number.isInteger(n) ? fmt(n) : D.rad(n2) + ' ≈ ' + fmt(Math.round(n * 100) / 100)) : '≈ ' + fmt(Math.round(n * 100) / 100); }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a; }
  function eqTxt(a, b, c) {             // "2x − 3y + 6 = 0", simplified by the gcd and with a positive leading coefficient
    var g = gcd(gcd(a, b), c) || 1; a /= g; b /= g; c /= g; if (a < 0 || (a === 0 && b < 0)) { a = -a; b = -b; c = -c; }
    var s = ''; function term(k, v) { if (!k) return; var abs = Math.abs(k), coef = abs === 1 && v ? '' : fmt(abs); s += (s ? (k < 0 ? ' − ' : ' + ') : (k < 0 ? '−' : '')) + coef + v; }
    term(a, 'x'); term(b, 'y'); term(c, ''); return (s || '0') + ' = 0';
  }
  function angDeg(u, v) { var n = nrm(u) * nrm(v); return n ? Math.acos(Math.max(-1, Math.min(1, dot(u, v) / n))) * 180 / Math.PI : NaN; }

  /* ---------- 2D modes: default points, drawing and readouts ---------- */
  var C0 = PAL[0], C1 = PAL[1], C2 = PAL[2], C3 = PAL[3], C4 = PAL[4];
  var MODES = {
    translation: { pts: { A: [1, 1], B: [4, 2], C: [2, 4] }, draw: function (p, f) {
      var u = V(p.A, p.B), Dp = [p.C[0] + u[0], p.C[1] + u[1]]; p.D = Dp;
      return poly([p.A, p.B, Dp, p.C].map(f), C0, 0.1) + ln(f(p.A)[0], f(p.A)[1], f(Dp)[0], f(Dp)[1], 'var(--c-muted)', 1.2, '5 4') + ln(f(p.B)[0], f(p.B)[1], f(p.C)[0], f(p.C)[1], 'var(--c-muted)', 1.2, '5 4')
        + circ(f([(p.A[0] + Dp[0]) / 2, (p.A[1] + Dp[1]) / 2])[0], f([(p.A[0] + Dp[0]) / 2, (p.A[1] + Dp[1]) / 2])[1], 4, { fill: C3 })
        + arr(f(p.A)[0], f(p.A)[1], f(p.B)[0], f(p.B)[1], C0) + arr(f(p.C)[0], f(p.C)[1], f(Dp)[0], f(Dp)[1], C0) + pin(f(Dp), 'D', C1);
    }, read: function (p) {
      var u = V(p.A, p.B), w = V(p.C, p.D), m = [(p.A[0] + p.D[0]) / 2, (p.A[1] + p.D[1]) / 2];
      return ['~AB~' + P(u) + ' et ~CD~' + P(w) + ' : **mêmes coordonnées, donc ~AB~ = ~CD~**.', 'D est l’image de C par la translation de vecteur ~AB~ : D' + P(p.D) + '.', 'Milieu de [AD] = milieu de [BC] = ' + P(m) + ' (point orange) : **ABDC est un parallélogramme**' + (det(u, V(p.A, p.C)) === 0 ? ' **aplati** (A, B, C alignés).' : '.')];
    }, goals: { flat: function (p) { var u = V(p.A, p.B); return (u[0] || u[1]) && det(u, V(p.A, p.C)) === 0; }, rect: function (p) { var u = V(p.A, p.B), v = V(p.A, p.C); return nrm(u) && nrm(v) && dot(u, v) === 0; }, zero: function (p) { return p.A[0] === p.B[0] && p.A[1] === p.B[1]; } } },

    chasles: { pts: { A: [0, 0], B: [3, 3], C: [6, 1] }, draw: function (p, f) {
      return arr(f(p.A)[0], f(p.A)[1], f(p.B)[0], f(p.B)[1], C0) + arr(f(p.B)[0], f(p.B)[1], f(p.C)[0], f(p.C)[1], C3) + arr(f(p.A)[0], f(p.A)[1], f(p.C)[0], f(p.C)[1], C2, 3.2);
    }, read: function (p) {
      var u = V(p.A, p.B), v = V(p.B, p.C), w = V(p.A, p.C);
      return ['~AB~' + P(u) + ' (bleu) + ~BC~' + P(v) + ' (orange) = ' + P([u[0] + v[0], u[1] + v[1]]) + '.', '~AC~' + P(w) + ' (vert) : **on retrouve ~AB~ + ~BC~ = ~AC~**, quelle que soit la position de B.', 'Longueurs : AB + BC ≈ ' + fmt(Math.round((nrm(u) + nrm(v)) * 100) / 100) + ' ≥ AC ≈ ' + fmt(Math.round(nrm(w) * 100) / 100) + ' : on additionne des **déplacements**, pas des longueurs.'];
    }, goals: { back: function (p) { return p.A[0] === p.C[0] && p.A[1] === p.C[1] && (p.A[0] !== p.B[0] || p.A[1] !== p.B[1]); }, line: function (p) { var u = V(p.A, p.B), v = V(p.B, p.C); return nrm(u) && nrm(v) && det(u, v) === 0 && dot(u, v) > 0; } } },

    scalar: { pts: { A: [0, 0], B: [2, 1] }, k: 2, slider: [-3, 3, 0.5], draw: function (p, f, k) {
      var u = V(p.A, p.B), E = [p.A[0] + k * u[0], p.A[1] + k * u[1]], o = [p.A[0], p.A[1] - 0.6];
      return arr(f(o)[0], f(o)[1], f([o[0] + k * u[0], o[1] + k * u[1]])[0], f([o[0] + k * u[0], o[1] + k * u[1]])[1], C1, 3) + arr(f(p.A)[0], f(p.A)[1], f(p.B)[0], f(p.B)[1], C0) + ln(f(p.A)[0], f(p.A)[1], f(E)[0], f(E)[1], 'var(--c-muted)', 1, '3 4');
    }, read: function (p, k) {
      var u = V(p.A, p.B); return ['~u~ = ~AB~' + P(u) + ' (bleu) ; k = **' + fmt(k) + '** ; k~u~' + P([k * u[0], k * u[1]]) + ' (rouge, dessiné un peu plus bas).', k === 0 ? 'k = 0 : k~u~ est le **vecteur nul**.' : 'Même direction que ~u~, ' + (k > 0 ? '**même sens**' : '**sens contraire**') + ', norme multipliée par |k| = ' + fmt(Math.abs(k)) + '.'];
    }, goals: { neg: function (p, k) { return k < 0; }, zero: function (p, k) { return k === 0; }, half: function (p, k) { return k === 0.5 || k === -0.5; } } },

    coords: { pts: { A: [1, 1], B: [5, 3] }, draw: function (p, f) {
      var Cc = [p.B[0], p.A[1]], I = [(p.A[0] + p.B[0]) / 2, (p.A[1] + p.B[1]) / 2], u = V(p.A, p.B);
      return ln(f(p.A)[0], f(p.A)[1], f(Cc)[0], f(Cc)[1], C3, 2, '6 4') + ln(f(Cc)[0], f(Cc)[1], f(p.B)[0], f(p.B)[1], C2, 2, '6 4')
        + (u[0] ? tx((f(p.A)[0] + f(Cc)[0]) / 2, f(Cc)[1] + (u[1] >= 0 ? 18 : -8), 'x_B − x_A = ' + fmt(u[0]), { fill: C3, size: 12, w: 700 }) : '')
        + (u[1] ? tx(f(Cc)[0] + (u[0] >= 0 ? 8 : -8), (f(Cc)[1] + f(p.B)[1]) / 2, 'y_B − y_A = ' + fmt(u[1]), { fill: C2, size: 12, w: 700, anchor: u[0] >= 0 ? 'start' : 'end' }) : '')
        + arr(f(p.A)[0], f(p.A)[1], f(p.B)[0], f(p.B)[1], C0) + circ(f(I)[0], f(I)[1], 4.5, { fill: C4 }) + tx(f(I)[0] - 10, f(I)[1] - 8, 'I', { fill: C4, w: 700, anchor: 'end' });
    }, read: function (p) {
      var u = V(p.A, p.B), n2 = dot(u, u), I = [(p.A[0] + p.B[0]) / 2, (p.A[1] + p.B[1]) / 2];
      return ['~AB~(' + fmt(p.B[0]) + ' − ' + par(p.A[0]) + ' ; ' + fmt(p.B[1]) + ' − ' + par(p.A[1]) + ') = **' + P(u) + '** (arrivée moins départ).', 'AB = √(' + par(u[0]) + '² + ' + par(u[1]) + '²) = √' + fmt(n2) + ' = **' + sqrtTxt(n2) + '** (théorème de Pythagore dans le triangle pointillé).', 'Milieu I de [AB] : ((' + fmt(p.A[0]) + ' ' + sg(p.B[0]) + ')/2 ; (' + fmt(p.A[1]) + ' ' + sg(p.B[1]) + ')/2) = **' + P(I) + '**.'];
    }, goals: { five: function (p) { var u = V(p.A, p.B); return u[0] && u[1] && dot(u, u) === 25; }, vert: function (p) { var u = V(p.A, p.B); return !u[0] && u[1]; }, opp: function (p) { return p.A[0] === -p.B[0] && p.A[1] === -p.B[1] && (p.A[0] || p.A[1]); } } },

    colin: { pts: { U: [3, 1], V: [1, 3] }, origin: true, draw: function (p, f) {
      var O = [0, 0], S = [p.U[0] + p.V[0], p.U[1] + p.V[1]], d = det(p.U, p.V);
      return poly([O, p.U, S, p.V].map(f), d === 0 ? C1 : C2, 0.18) + arr(f(O)[0], f(O)[1], f(p.U)[0], f(p.U)[1], C0) + arr(f(O)[0], f(O)[1], f(p.V)[0], f(p.V)[1], C3)
        + vlabel(f(p.U)[0] + 12, f(p.U)[1] - 6, 'u', C0) + vlabel(f(p.V)[0] + 12, f(p.V)[1] - 6, 'v', C3);
    }, read: function (p) {
      var u = p.U, v = p.V, d = det(u, v), k = u[0] ? v[0] / u[0] : u[1] ? v[1] / u[1] : NaN;
      return ['~u~' + P(u) + ' ; ~v~' + P(v) + '.', 'det(~u~, ~v~) = ' + par(u[0]) + ' × ' + par(v[1]) + ' − ' + par(u[1]) + ' × ' + par(v[0]) + ' = **' + fmt(d) + '**.', d === 0 ? '**Déterminant nul : ~u~ et ~v~ sont colinéaires**' + (isFinite(k) ? ' (~v~ = ' + fmt(Math.round(k * 1000) / 1000) + '~u~)' : '') + ' ; le parallélogramme est aplati.' : 'Déterminant non nul : pas colinéaires. Aire du parallélogramme vert = |det| = **' + fmt(Math.abs(d)) + '** unités d’aire.'];
    }, goals: { det0: function (p) { return det(p.U, p.V) === 0 && nrm(p.U) && nrm(p.V); }, opp: function (p) { return det(p.U, p.V) === 0 && dot(p.U, p.V) < 0; }, area6: function (p) { return Math.abs(det(p.U, p.V)) === 6; } } },

    line: { pts: { A: [0, 1], P: [2, 2] }, draw: function (p, f, k, fr) {
      var u = V(p.A, p.P); if (!nrm(u)) return ''; var big = 40, a = [p.A[0] - big * u[0], p.A[1] - big * u[1]], b = [p.A[0] + big * u[0], p.A[1] + big * u[1]];
      return '<g clip-path="url(#' + fr.clip + ')">' + ln(f(a)[0], f(a)[1], f(b)[0], f(b)[1], C2, 2.4) + '</g>' + arr(f(p.A)[0], f(p.A)[1], f(p.P)[0], f(p.P)[1], C0, 3) + vlabel((f(p.A)[0] + f(p.P)[0]) / 2 - 4, (f(p.A)[1] + f(p.P)[1]) / 2 - 10, 'u', C0);
    }, read: function (p) {
      var u = V(p.A, p.P), al = u[0], be = u[1]; if (!nrm(u)) return ['Le vecteur directeur doit être **non nul** : écarte P de A.'];
      var a = be, b = -al, c = al * p.A[1] - be * p.A[0], out = ['Vecteur directeur ~u~ = ~AP~' + P(u) + '.', 'M(x ; y) ∈ d ⇔ det(~AM~, ~u~) = 0 ⇔ ' + shift('x', p.A[0]) + ' × ' + par(be) + ' − ' + shift('y', p.A[1]) + ' × ' + par(al) + ' = 0.', 'Équation cartésienne : **' + eqTxt(a, b, c) + '**.'];
      out.push(al === 0 ? 'Droite **verticale** : pas d’équation réduite (x = ' + fmt(p.A[0]) + ').' : 'Équation réduite : y = ' + (be ? coef(D.frac(be, al)) + 'x' : '') + (c ? (be ? (c / al > 0 ? ' + ' : ' − ') : (c / al > 0 ? '' : '−')) + D.frac(Math.abs(c), Math.abs(al)) : (be ? '' : '0')) + '  (coefficient directeur m = y_u / x_u = ' + D.frac(be, al) + ').');
      return out;
    }, goals: { o: function (p) { var u = V(p.A, p.P); return nrm(u) && det(p.A, u) === 0; }, horiz: function (p) { var u = V(p.A, p.P); return u[0] && !u[1]; }, vert: function (p) { var u = V(p.A, p.P); return !u[0] && u[1]; } } },

    dot: { pts: { U: [4, 0], V: [2, 3] }, origin: true, draw: function (p, f) {
      var O = [0, 0], u = p.U, v = p.V, s = dot(u, v), n2 = dot(u, u), out = '';
      if (n2) { var Hh = [s / n2 * u[0], s / n2 * u[1]], big = 30; out += ln(f([-big * u[0], -big * u[1]])[0], f([-big * u[0], -big * u[1]])[1], f([big * u[0], big * u[1]])[0], f([big * u[0], big * u[1]])[1], 'var(--c-line)', 1.2) + ln(f(v)[0], f(v)[1], f(Hh)[0], f(Hh)[1], 'var(--c-muted)', 1.4, '5 4') + ln(f(O)[0], f(O)[1], f(Hh)[0], f(Hh)[1], s >= 0 ? C2 : C1, 6) + circ(f(Hh)[0], f(Hh)[1], 4, { fill: 'var(--c-muted)' }) + tx(f(Hh)[0], f(Hh)[1] + 20, 'H', { size: 12, w: 700 }); }
      var a1 = Math.atan2(u[1], u[0]), a2 = Math.atan2(v[1], v[0]), d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      if (nrm(u) && nrm(v)) { var R0 = 26, o = f(O), pa = [o[0] + R0 * Math.cos(-a1), o[1] + R0 * Math.sin(-a1)], pb = [o[0] + R0 * Math.cos(-a2), o[1] + R0 * Math.sin(-a2)]; out += '<path d="M' + r1(pa[0]) + ' ' + r1(pa[1]) + ' A' + R0 + ' ' + R0 + ' 0 0 ' + (d > 0 ? 0 : 1) + ' ' + r1(pb[0]) + ' ' + r1(pb[1]) + '" fill="none" stroke="' + C4 + '" stroke-width="2"/>'; }
      return out + arr(f(O)[0], f(O)[1], f(u)[0], f(u)[1], C0) + arr(f(O)[0], f(O)[1], f(v)[0], f(v)[1], C3) + vlabel(f(u)[0] + 12, f(u)[1] - 6, 'u', C0) + vlabel(f(v)[0] + 12, f(v)[1] - 6, 'v', C3);
    }, read: function (p) {
      var u = p.U, v = p.V, s = dot(u, v), t = angDeg(u, v);
      return ['~u~ · ~v~ = xx′ + yy′ = ' + par(u[0]) + ' × ' + par(v[0]) + ' + ' + par(u[1]) + ' × ' + par(v[1]) + ' = **' + fmt(s) + '**.', '‖~u~‖ = ' + sqrtTxt(dot(u, u)) + ' ; ‖~v~‖ = ' + sqrtTxt(dot(v, v)) + (isFinite(t) ? ' ; angle θ ≈ **' + fmt(Math.round(t * 10) / 10) + '°** (arc violet), cos θ ≈ ' + fmt(Math.round(Math.cos(t * Math.PI / 180) * 1000) / 1000) + '.' : '.'),
        s === 0 ? '**Produit scalaire nul : ~u~ ⊥ ~v~** (H est en O).' : s > 0 ? 'Produit **positif** : angle aigu ; H (projeté de l’extrémité de ~v~ sur la direction de ~u~) est du côté de ~u~ (trait vert).' : 'Produit **négatif** : angle obtus ; H est du côté opposé à ~u~ (trait rouge).', 'Projection : ~u~ · ~v~ = ±‖~u~‖ × OH, avec + si H est du côté de ~u~.'];
    }, goals: { zero: function (p) { return dot(p.U, p.V) === 0 && nrm(p.U) && nrm(p.V); }, neg: function (p) { return dot(p.U, p.V) < 0; }, same: function (p) { return det(p.U, p.V) === 0 && dot(p.U, p.V) > 0; } } },

    triangle: { pts: { A: [0, 0], B: [5, 0], C: [1, 3] }, draw: function (p, f) {
      var out = poly([p.A, p.B, p.C].map(f), C0, 0.08, C0);
      ['A', 'B', 'C'].forEach(function (k, i) { var o = p[['B', 'C', 'A'][i]], q = p[['C', 'A', 'B'][i]], m = [(o[0] + q[0]) / 2, (o[1] + q[1]) / 2]; out += tx(f(m)[0], f(m)[1] - 6, ['a', 'b', 'c'][i], { size: 13, w: 700, fill: C3 }); });
      return out;
    }, read: function (p) {
      var a2 = dot(V(p.B, p.C), V(p.B, p.C)), b2 = dot(V(p.C, p.A), V(p.C, p.A)), c2 = dot(V(p.A, p.B), V(p.A, p.B)), a = Math.sqrt(a2), b = Math.sqrt(b2), c = Math.sqrt(c2);
      if (!a || !b || !c) return ['Les trois points doivent être distincts.'];
      var cA = (b2 + c2 - a2) / (2 * b * c), A = Math.acos(Math.max(-1, Math.min(1, cA))) * 180 / Math.PI, s = dot(V(p.A, p.B), V(p.A, p.C));
      return ['a = BC = ' + sqrtTxt(a2) + ' ; b = CA = ' + sqrtTxt(b2) + ' ; c = AB = ' + sqrtTxt(c2) + '.', 'Al-Kashi en A : a² = b² + c² − 2bc cos Â, donc cos Â = (b² + c² − a²)/(2bc) = (' + fmt(b2) + ' + ' + fmt(c2) + ' − ' + fmt(a2) + ')/(2bc) ≈ ' + fmt(Math.round(cA * 1000) / 1000) + '.', 'Â ≈ **' + fmt(Math.round(A * 10) / 10) + '°** ; contrôle : ~AB~ · ~AC~ = ' + fmt(s) + (s === 0 ? ' → **triangle rectangle en A** (et a² = b² + c² : Pythagore !).' : s < 0 ? ' < 0 → angle Â obtus.' : ' > 0 → angle Â aigu.')];
    }, goals: { right: function (p) { var u = V(p.A, p.B), v = V(p.A, p.C); return nrm(u) && nrm(v) && dot(u, v) === 0; }, obtuse: function (p) { return dot(V(p.A, p.B), V(p.A, p.C)) < 0 && det(V(p.A, p.B), V(p.A, p.C)) !== 0; } } },

    normal: { pts: { A: [1, 2], N: [3, 3] }, draw: function (p, f, k, fr) {
      var n = V(p.A, p.N); if (!nrm(n)) return ''; var u = [-n[1], n[0]], big = 40, a = [p.A[0] - big * u[0], p.A[1] - big * u[1]], b = [p.A[0] + big * u[0], p.A[1] + big * u[1]], e = 0.35 / nrm(n);
      var q1 = [p.A[0] + e * n[0], p.A[1] + e * n[1]], q2 = [q1[0] + e * u[0], q1[1] + e * u[1]], q3 = [p.A[0] + e * u[0], p.A[1] + e * u[1]];
      return '<g clip-path="url(#' + fr.clip + ')">' + ln(f(a)[0], f(a)[1], f(b)[0], f(b)[1], C2, 2.4) + '</g>' + '<polyline points="' + [q1, q2, q3].map(function (q) { return r1(f(q)[0]) + ',' + r1(f(q)[1]); }).join(' ') + '" fill="none" stroke="var(--c-muted)" stroke-width="1.4"/>' + arr(f(p.A)[0], f(p.A)[1], f(p.N)[0], f(p.N)[1], C1, 3) + vlabel(f(p.N)[0] + 12, f(p.N)[1] - 6, 'n', C1);
    }, read: function (p) {
      var n = V(p.A, p.N); if (!nrm(n)) return ['Le vecteur normal doit être **non nul**.'];
      var c = -(n[0] * p.A[0] + n[1] * p.A[1]);
      return ['Vecteur normal ~n~ = ~AN~' + P(n) + ' : il donne directement **a = ' + fmt(n[0]) + '** et **b = ' + fmt(n[1]) + '**.', 'M ∈ d ⇔ ~AM~ · ~n~ = 0 ⇔ ' + fmt(n[0]) + ' × ' + shift('x', p.A[0]) + ' ' + sg(n[1]) + ' × ' + shift('y', p.A[1]) + ' = 0.', 'Équation : **' + eqTxt(n[0], n[1], c) + '** (c = ' + fmt(c) + ' s’obtient en écrivant que A est sur d).', 'Un vecteur directeur de d est (−b ; a) = ' + P([-n[1], n[0]]) + '.'];
    }, goals: { o: function (p) { var n = V(p.A, p.N); return nrm(n) && dot(n, p.A) === 0; }, horiz: function (p) { var n = V(p.A, p.N); return !n[0] && n[1]; } } },

    circle: { pts: { A: [1, 2], B: [5, 4], M: [5, 6] }, draw: function (p, f, k, fr) {
      var Om = [(p.A[0] + p.B[0]) / 2, (p.A[1] + p.B[1]) / 2], r = nrm(V(p.A, p.B)) / 2, s = dot(V(p.M, p.A), V(p.M, p.B)), c = s === 0 ? C2 : s < 0 ? C3 : C1;
      return circ(f(Om)[0], f(Om)[1], r * fr.sc, { stroke: C0, sw: 2 }) + ln(f(p.A)[0], f(p.A)[1], f(p.B)[0], f(p.B)[1], 'currentColor', 1.6) + circ(f(Om)[0], f(Om)[1], 3.5, { fill: 'currentColor' }) + tx(f(Om)[0], f(Om)[1] + 18, 'Ω', { size: 13, w: 700 })
        + arr(f(p.M)[0], f(p.M)[1], f(p.A)[0], f(p.A)[1], c, 2.2) + arr(f(p.M)[0], f(p.M)[1], f(p.B)[0], f(p.B)[1], c, 2.2);
    }, read: function (p) {
      var a = V(p.M, p.A), b = V(p.M, p.B), s = dot(a, b), Om = [(p.A[0] + p.B[0]) / 2, (p.A[1] + p.B[1]) / 2], r2 = dot(V(p.A, p.B), V(p.A, p.B)) / 4;
      return ['~MA~' + P(a) + ' ; ~MB~' + P(b) + ' ; ~MA~ · ~MB~ = **' + fmt(s) + '**.', s === 0 ? '**Produit nul : M est sur le cercle de diamètre [AB]** (angle droit en M).' : s < 0 ? 'Produit négatif : M est **à l’intérieur** du cercle (angle AMB obtus).' : 'Produit positif : M est **à l’extérieur** du cercle (angle AMB aigu).', 'Cercle : centre Ω' + P(Om) + ' (milieu de [AB]), rayon² = ' + fmt(r2) + ' : ' + shift('x', Om[0]) + '² + ' + shift('y', Om[1]) + '² = ' + fmt(r2) + '.'];
    }, goals: { on: function (p) { var ok = function (q) { return p.M[0] !== q[0] || p.M[1] !== q[1]; }; return ok(p.A) && ok(p.B) && dot(V(p.M, p.A), V(p.M, p.B)) === 0; }, inside: function (p) { return dot(V(p.M, p.A), V(p.M, p.B)) < 0; } } }
  };
  var GOALTXT = { flat: 'Aplatis ABDC (A, B, C alignés).', rect: 'Fais de ABDC un rectangle.', zero: 'Obtiens le vecteur nul.', back: 'Ramène C sur A : ~AB~ + ~BA~ = ?', line: 'Aligne A, B, C dans cet ordre.', neg: 'Inverse le sens.', half: 'Prends la moitié du vecteur.', five: 'Obtiens AB = 5 avec un vecteur « en biais ».', vert: 'Rends ~AB~ vertical.', opp: 'Place B au symétrique de A par rapport à O.', det0: 'Rends ~u~ et ~v~ colinéaires.', area6: 'Obtiens un parallélogramme d’aire 6.', o: 'Fais passer la droite par l’origine O.', horiz: 'Rends la droite horizontale.', same: 'Obtiens le produit scalaire maximal pour ces longueurs.', right: 'Rends le triangle rectangle en A.', obtuse: 'Rends l’angle Â obtus.', on: 'Place M sur le cercle.', inside: 'Place M à l’intérieur du cercle.' };
  function pin(q, l, c) { return circ(q[0], q[1], 5, { fill: c }) + tx(q[0] + 10, q[1] - 8, l, { fill: c, w: 700, anchor: 'start', size: 14 }); }

  var uid = 0;
  function lab2d(x) {
    var M = MODES[x.mode]; if (!M) return h('div', { class: 'cb warn' }, 'Manipulation inconnue : ' + x.mode);
    var pts = {}, src = x.pts || M.pts; Object.keys(src).forEach(function (k) { pts[k] = src[k].slice(); });
    var init = JSON.stringify(pts), rg = x.range || { x: [-2, 8], y: [-2, 6] }, k = x.k != null ? x.k : M.k, W = 520, m = 26;
    var sc = (W - 2 * m) / (rg.x[1] - rg.x[0]), H = Math.round((rg.y[1] - rg.y[0]) * sc + 2 * m), id = 'vl' + (++uid);
    var f = function (q) { return [m + (q[0] - rg.x[0]) * sc, H - m - (q[1] - rg.y[0]) * sc]; }, fr = { sc: sc, clip: id + 'c' };
    var svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'vl-svg', role: 'application', 'aria-label': (x.title || 'Manipulation') + ' : déplacez les points à la souris, au doigt ou avec les flèches du clavier' });
    var grid = '<defs><clipPath id="' + fr.clip + '"><rect x="' + m + '" y="' + m + '" width="' + (W - 2 * m) + '" height="' + (H - 2 * m) + '"/></clipPath></defs>';
    for (var gx = Math.ceil(rg.x[0]); gx <= rg.x[1]; gx++) grid += ln(f([gx, rg.y[0]])[0], f([gx, rg.y[0]])[1], f([gx, rg.y[1]])[0], f([gx, rg.y[1]])[1], gx === 0 ? 'var(--c-muted)' : 'var(--c-line)', gx === 0 ? 1.6 : 1) + (gx && gx % 2 === 0 ? tx(f([gx, 0])[0], Math.min(H - 6, Math.max(14, f([gx, 0])[1] + 15)), fmt(gx), { size: 10, fill: 'var(--c-muted)' }) : '');
    for (var gy = Math.ceil(rg.y[0]); gy <= rg.y[1]; gy++) grid += ln(f([rg.x[0], gy])[0], f([rg.x[0], gy])[1], f([rg.x[1], gy])[0], f([rg.x[1], gy])[1], gy === 0 ? 'var(--c-muted)' : 'var(--c-line)', gy === 0 ? 1.6 : 1) + (gy && gy % 2 === 0 ? tx(Math.max(8, Math.min(W - 8, f([0, gy])[0] - 8)), f([0, gy])[1] + 4, fmt(gy), { size: 10, fill: 'var(--c-muted)', anchor: 'end' }) : '');
    if (M.origin) grid += circ(f([0, 0])[0], f([0, 0])[1], 3.5, { fill: 'currentColor' }) + tx(f([0, 0])[0] - 8, f([0, 0])[1] + 16, 'O', { size: 12, w: 700 });
    var gGrid = svgEl('g'), gDraw = svgEl('g'), gPts = svgEl('g'); gGrid.innerHTML = grid; svg.appendChild(gGrid); svg.appendChild(gDraw); svg.appendChild(gPts);
    var read = h('div', { class: 'vl-read', 'aria-live': 'polite' }), goalsBox = h('ul', { class: 'vl-goals' }), done = {};
    var handles = {};
    Object.keys(pts).forEach(function (name, i) {
      var g = svgEl('g', { class: 'vl-h', tabindex: '0', role: 'button' }), c = PAL[(i + (M.origin ? 0 : 0)) % PAL.length];
      var big = svgEl('circle', { r: '16', fill: 'transparent' }), dotE = svgEl('circle', { r: '7', fill: name === 'P' || name === 'N' || name === 'U' || name === 'V' ? 'var(--c-card)' : c, stroke: c, 'stroke-width': '3' }), lab = svgEl('text', { 'font-size': '15', 'font-weight': '700', fill: c, class: 'vl-t' });
      lab.textContent = name === 'U' ? '' : name === 'V' ? '' : name; g.appendChild(big); g.appendChild(dotE); g.appendChild(lab); gPts.appendChild(g); handles[name] = { g: g, lab: lab };
      function setFrom(ev) {
        var pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; var q = pt.matrixTransform(svg.getScreenCTM().inverse());
        var X = Math.round(rg.x[0] + (q.x - m) / sc), Y = Math.round(rg.y[0] + (H - m - q.y) / sc);
        X = Math.max(Math.ceil(rg.x[0]), Math.min(Math.floor(rg.x[1]), X)); Y = Math.max(Math.ceil(rg.y[0]), Math.min(Math.floor(rg.y[1]), Y));
        if (X !== pts[name][0] || Y !== pts[name][1]) { pts[name] = [X, Y]; update(); }
      }
      g.addEventListener('pointerdown', function (ev) { ev.preventDefault(); g.setPointerCapture(ev.pointerId); g.classList.add('drag'); var mv = function (e) { setFrom(e); }, up = function () { g.classList.remove('drag'); g.removeEventListener('pointermove', mv); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up); }; g.addEventListener('pointermove', mv); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up); });
      g.addEventListener('keydown', function (ev) { var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[ev.key]; if (!d) return; ev.preventDefault(); var X = pts[name][0] + d[0], Y = pts[name][1] + d[1]; if (X < rg.x[0] || X > rg.x[1] || Y < rg.y[0] || Y > rg.y[1]) return; pts[name] = [X, Y]; update(); });
    });
    var slider = null, kOut = null;
    if (M.slider) {
      kOut = h('output', { class: 'vl-k' }, fmt(k));
      slider = h('input', { type: 'range', min: M.slider[0], max: M.slider[1], step: M.slider[2], value: k, 'aria-label': 'Valeur du réel k', oninput: function (e) { k = parseFloat(e.target.value); kOut.textContent = fmt(k); update(); } });
    }
    var coordsLine = h('div', { class: 'vl-coords small muted' });
    function update() {
      gDraw.innerHTML = M.draw(pts, f, k, fr);
      Object.keys(handles).forEach(function (n) { var q = f(pts[n]), hd = handles[n]; hd.g.setAttribute('transform', 'translate(' + r1(q[0]) + ',' + r1(q[1]) + ')'); hd.lab.setAttribute('x', '10'); hd.lab.setAttribute('y', '-10'); hd.g.setAttribute('aria-label', 'Point ' + n + ' ' + P(pts[n]) + ', déplaçable avec les flèches'); });
      U.clear(coordsLine); coordsLine.appendChild(document.createTextNode(Object.keys(pts).filter(function (n) { return n.length === 1; }).map(function (n) { return (n === 'U' ? 'extrémité de u ' : n === 'V' ? 'extrémité de v ' : n) + P(pts[n]); }).join('   ·   ')));
      U.clear(read); M.read(pts, k).forEach(function (l) { read.appendChild(h('p', null, inline(l))); });
      U.clear(goalsBox); (x.goals || []).forEach(function (gl) {
        var ok = M.goals && M.goals[gl.id] && M.goals[gl.id](pts, k); if (ok) done[gl.id] = 1;
        goalsBox.appendChild(h('li', { class: done[gl.id] ? 'ok' : '' }, h('span', { 'aria-hidden': 'true' }, done[gl.id] ? '✅ ' : '🎯 '), inline(gl.x || GOALTXT[gl.id] || gl.id), done[gl.id] && ok ? h('span', { class: 'vl-bravo' }, ' Bravo !') : null));
      });
    }
    var reset = h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { pts = JSON.parse(init); k = x.k != null ? x.k : M.k; if (slider) { slider.value = k; kOut.textContent = fmt(k); } update(); } }, '↺ Réinitialiser');
    update();
    return h('div', { class: 'cb lab' }, h('div', { class: 'cbt' }, 'Manipulation interactive' + (x.title ? ' — ' + x.title : '')),
      x.x ? h('p', null, inline(x.x)) : null,
      h('p', { class: 'small muted vl-help' }, '🖐️ Fais glisser les points (souris ou doigt). Au clavier : Tab pour choisir un point, puis les flèches.'),
      h('div', { class: 'vl-stage' }, svg), slider ? h('label', { class: 'vl-slider' }, h('span', null, 'k = '), kOut, slider) : null, coordsLine, read,
      x.goals && x.goals.length ? h('div', null, h('div', { class: 'small bold' }, 'Défis'), goalsBox) : null, h('div', { class: 'row' }, reset));
  }

  /* ---------- 3D scene: rotate by dragging, optional parametric line with slider ---------- */
  function lab3d(x) {
    var pts = {}; Object.keys(x.pts || {}).forEach(function (k) { pts[k] = x.pts[k]; });
    var yaw = -0.6, pitch = 0.42, W = 520, H = 380, t = x.line ? (x.line.t0 != null ? x.line.t0 : 0) : 0;
    var all = Object.keys(pts).map(function (k) { return pts[k]; }); if (x.line) [x.line.t[0], x.line.t[1]].forEach(function (tt) { all.push(x.line.a.map(function (v, i) { return v + tt * x.line.u[i]; })); });
    var ctr = [0, 1, 2].map(function (i) { var mn = Math.min.apply(null, all.map(function (p) { return p[i]; })), mx = Math.max.apply(null, all.map(function (p) { return p[i]; })); return (mn + mx) / 2; });
    var span = Math.max.apply(null, all.map(function (p) { return Math.hypot(p[0] - ctr[0], p[1] - ctr[1], p[2] - ctr[2]); })) || 1, sc = 150 / span;
    function proj(p) { var X = p[0] - ctr[0], Y = p[1] - ctr[1], Z = p[2] - ctr[2], x1 = X * Math.cos(yaw) - Y * Math.sin(yaw), y1 = X * Math.sin(yaw) + Y * Math.cos(yaw); return [W / 2 + sc * x1, H / 2 - sc * (Z * Math.cos(pitch) - y1 * Math.sin(pitch)), y1 * Math.cos(pitch) + Z * Math.sin(pitch)]; }
    function vec(n) { var a = pts[n[0]], b = pts[n[1]]; return [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; }
    function P3(a) { return '(' + a.map(fmt).join(' ; ') + ')'; }
    var svg = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'vl-svg vl-3d', role: 'img', 'aria-label': (x.title || 'Figure dans l’espace') + ' : faites glisser pour tourner la figure' });
    var read = h('div', { class: 'vl-read', 'aria-live': 'polite' }), slider = null, tOut = null;
    function draw() {
      var s = '', O = proj([0, 0, 0]);
      if (x.axes !== false) [[1, 0, 0, 'x'], [0, 1, 0, 'y'], [0, 0, 1, 'z']].forEach(function (a, i) { var e = proj([a[0] * span * 0.55, a[1] * span * 0.55, a[2] * span * 0.55]); s += arr(O[0], O[1], e[0], e[1], 'var(--c-muted)', 1.4) + tx(e[0] + 8, e[1] - 4, a[3], { size: 12, fill: 'var(--c-muted)', anchor: 'start' }); });
      (x.faces || []).forEach(function (fc, i) { s += poly(fc.map(function (n) { return proj(Array.isArray(n) ? n : pts[n]); }), fc.c || PAL[(i + 2) % PAL.length], 0.16); });
      (x.segs || []).forEach(function (sg2) { var a = proj(pts[sg2[0]]), b = proj(pts[sg2[1]]); s += ln(a[0], a[1], b[0], b[1], 'currentColor', 1.4, sg2[2] ? '5 4' : null); });
      if (x.line) { var l0 = x.line.a.map(function (v, i) { return v + x.line.t[0] * x.line.u[i]; }), l1 = x.line.a.map(function (v, i) { return v + x.line.t[1] * x.line.u[i]; }), a2 = proj(l0), b2 = proj(l1); s += ln(a2[0], a2[1], b2[0], b2[1], PAL[2], 2.4) + tx(b2[0] + 8, b2[1], x.line.l || 'd', { fill: PAL[2], w: 700, anchor: 'start' }); }
      (x.vecs || []).forEach(function (v, i) { var a = proj(pts[v[0]]), b = proj(pts[v[1]]), c = v[2] != null ? (typeof v[2] === 'number' ? PAL[v[2] % PAL.length] : v[2]) : PAL[i % PAL.length]; s += arr(a[0], a[1], b[0], b[1], c, 2.8); if (v[3]) s += vlabel((a[0] + b[0]) / 2 + 10, (a[1] + b[1]) / 2 - 4, v[3], c); });
      Object.keys(pts).forEach(function (n) { if (x.hide && x.hide.indexOf(n) !== -1) return; var q = proj(pts[n]); s += circ(q[0], q[1], 3.8, { fill: 'currentColor' }) + tx(q[0] + 7, q[1] - 7, n, { w: 700, size: 13, anchor: 'start' }); });
      if (x.line) { var Mm = x.line.a.map(function (v, i) { return v + t * x.line.u[i]; }), q2 = proj(Mm); s += circ(q2[0], q2[1], 6, { fill: PAL[1] }) + tx(q2[0] + 9, q2[1] + 16, 'M', { fill: PAL[1], w: 700, anchor: 'start' }); }
      svg.innerHTML = s;
      U.clear(read);
      if (x.line) { var M2 = x.line.a.map(function (v, i) { return v + t * x.line.u[i]; }); read.appendChild(h('p', null, inline('t = **' + fmt(t) + '** → M(' + x.line.a.map(function (v, i) { return fmt(v) + ' ' + (x.line.u[i] < 0 ? '− ' : '+ ') + fmt(Math.abs(x.line.u[i])) + ' × ' + par(t); }).join(' ; ') + ') = **' + P3(M2) + '**' + (x.line.plane ? planeTxt(x.line.plane, M2) : '')))); }
      (x.show || []).forEach(function (n) { var v = vec(n); read.appendChild(h('p', null, inline('~' + n + '~' + P3(v) + ' ; ' + n + ' = ' + sqrtTxt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2])))); });
      (x.dots || []).forEach(function (d) { var a = vec(d[0]), b = vec(d[1]), p = a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; read.appendChild(h('p', null, inline('~' + d[0] + '~ · ~' + d[1] + '~ = ' + [0, 1, 2].map(function (i) { return par(a[i]) + ' × ' + par(b[i]); }).join(' + ') + ' = **' + fmt(p) + '**' + (p === 0 ? ' → orthogonaux.' : '.')))); });
    }
    function planeTxt(pl, M2) { var v = pl.n[0] * M2[0] + pl.n[1] * M2[1] + pl.n[2] * M2[2] + pl.d; if (Math.abs(v) < 1e-9) v = 0; return ' ; dans ' + pl.l + ' : ' + fmt(Math.round(v * 1000) / 1000) + (v === 0 ? ' = 0 → **M est dans le plan !**' : ' ≠ 0 → M n’est pas dans le plan'); }
    var drag = null;
    svg.addEventListener('pointerdown', function (e) { drag = [e.clientX, e.clientY, yaw, pitch]; svg.setPointerCapture(e.pointerId); });
    svg.addEventListener('pointermove', function (e) { if (!drag) return; yaw = drag[2] - (e.clientX - drag[0]) * 0.01; pitch = Math.max(-1.4, Math.min(1.4, drag[3] + (e.clientY - drag[1]) * 0.01)); draw(); });
    ['pointerup', 'pointercancel'].forEach(function (ev) { svg.addEventListener(ev, function () { drag = null; }); });
    function view(y, p) { return function () { yaw = y; pitch = p; draw(); }; }
    if (x.line) { tOut = h('output', { class: 'vl-k' }, fmt(t)); slider = h('input', { type: 'range', min: x.line.t[0], max: x.line.t[1], step: x.line.step || 0.25, value: t, 'aria-label': 'Valeur du paramètre t', oninput: function (e) { t = parseFloat(e.target.value); tOut.textContent = fmt(t); draw(); } }); }
    draw();
    return h('div', { class: 'cb lab' }, h('div', { class: 'cbt' }, 'Manipulation interactive' + (x.title ? ' — ' + x.title : '')), x.x ? h('p', null, inline(x.x)) : null,
      h('p', { class: 'small muted vl-help' }, '🖐️ Fais glisser la figure pour la faire tourner. Ou choisis une vue :'),
      h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn sm secondary', onclick: view(-0.6, 0.42) }, 'Perspective'), h('button', { type: 'button', class: 'btn sm secondary', onclick: view(0, 0) }, 'De face'), h('button', { type: 'button', class: 'btn sm secondary', onclick: view(0, 1.4) }, 'De dessus'), h('button', { type: 'button', class: 'btn sm secondary', onclick: view(-1.57, 0) }, 'De côté')),
      h('div', { class: 'vl-stage' }, svg), slider ? h('label', { class: 'vl-slider' }, h('span', null, 't = '), tOut, slider) : null, read);
  }

  L.extraBlocks.lab = function (x) { return x.mode === 'space' ? lab3d(x) : lab2d(x); };

  /* ---------- answer form shared by "try" and "drill" ---------- */
  function answerForm(d, onResult) {
    var inputs = d.fields.map(function (fd, i) {
      if (fd.choices) { var sel = h('select', { 'aria-label': fd.l.replace(/~/g, '') }, [h('option', { value: '' }, '—')].concat(fd.choices.map(function (c, j) { return h('option', { value: String(j) }, c); }))); return sel; }
      return h('input', { type: 'text', inputmode: 'text', autocomplete: 'off', spellcheck: 'false', class: 'vl-in', 'aria-label': fd.l.replace(/~/g, ''), onkeydown: function (e) { if (e.key === 'Enter') verify(); } });
    });
    var fb = h('div', { 'aria-live': 'polite' });
    function verify() {
      var raw = inputs.map(function (el) { return el.value; }), res = D.check(d, raw), all = res.every(Boolean);
      inputs.forEach(function (el, i) { el.classList.toggle('ok', res[i]); el.classList.toggle('bad', !res[i] && raw[i] !== ''); });
      U.clear(fb); fb.appendChild(h('div', { class: 'callout ' + (all ? 'ok' : 'warn') }, all ? '✅ Juste ! ' + (d.prop ? 'Toute équation proportionnelle est acceptée.' : 'Bien joué.') : raw.some(function (r) { return r === ''; }) ? 'Remplis toutes les cases.' : (d.hinted ? '❌ Pas encore. Relis la méthode, demande un indice ou corrige les cases en rouge.' : '❌ Pas encore. Corrige les cases en rouge, ou ouvre la correction pas à pas.')));
      onResult(all);
    }
    var row = h('div', { class: 'vl-fields' }, d.fields.map(function (fd, i) { return h('label', { class: 'vl-field' }, h('span', null, inline(fd.l)), inputs[i]); }));
    return { el: h('div', null, row, h('div', { class: 'small muted' }, 'Écris les nombres comme 3, −2, 2,5, 7/3 ou √13.'), h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn sm', onclick: verify }, 'Vérifier')), fb), inputs: inputs };
  }

  /* ---------- "try": one exercise written in the course ---------- */
  L.extraBlocks['try'] = function (x) {
    var box = h('div', { class: 'cb try' }, h('div', { class: 'cbt' }, 'À toi de jouer' + (x.title ? ' — ' + x.title : '')), h('p', null, inline(x.q)));
    if (x.choices) {
      var fb = h('div', { 'aria-live': 'polite' }), btns = x.choices.map(function (c, i) {
        return h('button', { type: 'button', class: 'opt', onclick: function () { btns.forEach(function (b, j) { b.classList.remove('right', 'wrong'); if (j === i) b.classList.add(i === x.a ? 'right' : 'wrong'); }); U.clear(fb); fb.appendChild(h('div', { class: 'callout ' + (i === x.a ? 'ok' : 'warn') }, i === x.a ? '✅ Exact.' : '❌ Non. Réessaie, ou ouvre un indice.')); if (i === x.a && L.store) { try { L.store.addXP(1); } catch (e) { /* no store in tests */ } } } }, inline(c));
      });
      box.appendChild(h('div', { class: 'opts' }, btns)); box.appendChild(fb);
    } else box.appendChild(answerForm({ fields: x.fields, prop: x.prop, hinted: !!(x.hints && x.hints.length) }, function (ok) { if (ok && L.store) { try { L.store.addXP(1); } catch (e) { /* ignore */ } } }).el);
    var hints = x.hints || [], shown = 0, hb = h('div');
    if (hints.length) { var hbtn = h('button', { type: 'button', class: 'btn sm ghost', onclick: function () { if (shown < hints.length) hb.appendChild(h('div', { class: 'callout' }, h('b', null, '💡 Indice ' + (shown + 1) + ' : '), inline(hints[shown++]))); if (shown >= hints.length) hbtn.disabled = true; } }, '💡 Un indice'); box.appendChild(h('div', { class: 'row' }, hbtn)); box.appendChild(hb); }
    if (x.s && x.s.length) box.appendChild(h('details', { class: 'reveal' }, h('summary', null, 'Voir la correction détaillée'), h('div', { style: { marginTop: '.4rem' } }, x.s.map(function (l) { return h('p', null, inline(l)); }))));
    return box;
  };

  /* ---------- "drill": unlimited generated exercises ---------- */
  L.extraBlocks.drill = function (x) {
    var kinds = (x.kinds || []).filter(function (k) { return D.G[k]; }); if (!kinds.length) return null;
    var cur = kinds[0], score = { ok: 0, n: 0, streak: 0 }, stage = h('div'), sc = h('div', { class: 'small muted', 'aria-live': 'polite' });
    var tabs = kinds.length > 1 ? h('div', { class: 'row vl-tabs', role: 'group', 'aria-label': 'Type d’exercice' }, kinds.map(function (k) { return h('button', { type: 'button', class: 'btn sm ' + (k === cur ? '' : 'secondary'), 'data-k': k, onclick: function () { cur = k; Array.prototype.forEach.call(tabs.children, function (b) { b.className = 'btn sm ' + (b.getAttribute('data-k') === cur ? '' : 'secondary'); }); next(); } }, D.G[k].title); })) : null;
    function showScore() { U.clear(sc); sc.appendChild(document.createTextNode(score.n ? 'Réussis du premier coup : ' + score.ok + ' / ' + score.n + (score.streak > 1 ? ' · série en cours : ' + score.streak + ' 🔥' : '') : 'Chaque exercice est nouveau : entraîne-toi jusqu’à réussir 5 fois de suite.')); }
    function next() {
      var d = D.make(cur), first = true; U.clear(stage);
      stage.appendChild(h('p', { class: 'bold' }, inline(d.q)));
      stage.appendChild(answerForm(d, function (ok) { if (first) { score.n++; if (ok) { score.ok++; score.streak++; } else score.streak = 0; first = false; showScore(); if (ok && L.store) { try { L.store.addXP(1); } catch (e) { /* ignore */ } } } }).el);
      stage.appendChild(h('details', { class: 'reveal' }, h('summary', null, 'Voir la correction pas à pas'), h('div', { style: { marginTop: '.4rem' } }, d.sol.map(function (l) { return h('p', null, inline(l)); }))));
      stage.appendChild(h('div', { class: 'row', style: { marginTop: '.5rem' } }, h('button', { type: 'button', class: 'btn sm ok', onclick: next }, '↻ Nouvel exercice')));
    }
    next(); showScore();
    return h('div', { class: 'cb drill' }, h('div', { class: 'cbt' }, 'Entraînement illimité' + (x.title ? ' — ' + x.title : '')), x.x ? h('p', { class: 'small' }, inline(x.x)) : null, tabs, sc, stage);
  };
})(window);
