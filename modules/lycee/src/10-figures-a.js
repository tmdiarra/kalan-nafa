/* ===== Cap Lycée — illustration library (part A): expression compiler, frames, graphs, charts ===== */
(function (root) {
  'use strict';
  var L = root.LYCEE, U = L.U;
  var F = L.fig = { types: {} };
  var PAL = ['#2563eb', '#dc2626', '#059669', '#d97706', '#7c3aed', '#0891b2', '#db2777', '#4d7c0f'];
  F.PAL = PAL;
  function col(c, i) { if (c == null) return PAL[(i || 0) % PAL.length]; if (typeof c === 'number') return PAL[c % PAL.length]; return c; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function r1(n) { return Math.round(n * 10) / 10; }
  F.esc = esc; F.col = col;

  /* ---- primitives (all return SVG strings) ---- */
  function T(x, y, s, o) {
    o = o || {};
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" class="' + (o.cls || 't') + '" font-size="' + (o.size || 13) + '" text-anchor="' + (o.anchor || 'middle') + '"' + (o.fill ? ' fill="' + o.fill + '"' : '') + (o.w ? ' font-weight="' + o.w + '"' : '') + (o.rot ? ' transform="rotate(' + o.rot + ' ' + r1(x) + ' ' + r1(y) + ')"' : '') + '>' + esc(s) + '</text>';
  }
  /** multi-line text: wraps a string to lines of at most n chars */
  function wrap(s, n) { var words = String(s).split(' '), lines = [], cur = ''; words.forEach(function (w) { if ((cur + ' ' + w).trim().length > n && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }); if (cur) lines.push(cur); return lines; }
  function TL(x, y, s, n, o) { o = o || {}; var lines = wrap(s, n), sz = o.size || 12, lh = sz * 1.25, y0 = y - (o.valign === 'top' ? 0 : (lines.length - 1) * lh / 2); return lines.map(function (ln, i) { return T(x, y0 + i * lh + (o.valign === 'top' ? sz : sz * 0.35), ln, o); }).join(''); }
  function line(x1, y1, x2, y2, c, w, dash) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || 'currentColor') + '" stroke-width="' + (w || 1.5) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + ' stroke-linecap="round"/>'; }
  function arrow(x1, y1, x2, y2, c, w, dash) {
    var a = Math.atan2(y2 - y1, x2 - x1), s = 9 + (w || 2), p1 = [x2 - s * Math.cos(a - 0.4), y2 - s * Math.sin(a - 0.4)], p2 = [x2 - s * Math.cos(a + 0.4), y2 - s * Math.sin(a + 0.4)];
    return line(x1, y1, x2 - (s * 0.6) * Math.cos(a), y2 - (s * 0.6) * Math.sin(a), c, w || 2, dash) + '<polygon points="' + r1(x2) + ',' + r1(y2) + ' ' + r1(p1[0]) + ',' + r1(p1[1]) + ' ' + r1(p2[0]) + ',' + r1(p2[1]) + '" fill="' + c + '"/>';
  }
  function rect(x, y, w, h, o) { o = o || {}; return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (o.rx == null ? 8 : o.rx) + '" fill="' + (o.fill || 'var(--c-card)') + '" stroke="' + (o.stroke || 'var(--c-muted)') + '" stroke-width="' + (o.sw || 1.5) + '"' + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + (o.op ? ' fill-opacity="' + o.op + '"' : '') + '/>'; }
  function circ(x, y, r, o) { o = o || {}; return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + (o.fill || 'none') + '" stroke="' + (o.stroke || 'none') + '" stroke-width="' + (o.sw || 1.5) + '"' + (o.op != null ? ' fill-opacity="' + o.op + '"' : '') + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + '/>'; }
  function path(d, o) { o = o || {}; return '<path d="' + d + '" fill="' + (o.fill || 'none') + '" stroke="' + (o.stroke || 'none') + '" stroke-width="' + (o.sw || 2) + '"' + (o.op != null ? ' fill-opacity="' + o.op + '"' : '') + (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + ' stroke-linejoin="round" stroke-linecap="round"/>'; }
  function poly(pts, o) { return path('M' + pts.map(function (p) { return r1(p[0]) + ' ' + r1(p[1]); }).join('L') + (o && o.close ? 'Z' : ''), o); }
  F.p = { T: T, TL: TL, wrap: wrap, line: line, arrow: arrow, rect: rect, circ: circ, path: path, poly: poly, r1: r1 };

  function wrapSvg(w, h, inner, label) {
    return '<svg class="figsvg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label || 'Illustration') + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  F.wrapSvg = wrapSvg;

  /* ---- expression compiler: "x^2-4*x+1", "2x", "sqrt(x)", "exp(-x)", "1/x" ---- */
  function compile(src) {
    var s = String(src).replace(/\s+/g, '').replace(/π/g, 'pi').replace(/,/g, '.'), i = 0;
    function peek() { return s[i]; }
    function number() { var m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i)); if (!m) return null; i += m[0].length; var v = parseFloat(m[0]); return function () { return v; }; }
    function prim() {
      var c = peek();
      if (c === '(') { i++; var e = expr(); if (peek() !== ')') throw new Error('")" attendue dans ' + src); i++; return e; }
      if (c === '-') { i++; var p = pow(); return function (x) { return -p(x); }; }
      if (c === '+') { i++; return pow(); }
      var n = number(); if (n) return n;
      var m = /^[a-z]+/i.exec(s.slice(i)); if (!m) throw new Error('Expression invalide : ' + src);
      var id = m[0].toLowerCase(); i += id.length;
      if (id === 'x' || id === 'n' || id === 't') return function (x) { return x; };
      if (id === 'pi') return function () { return Math.PI; };
      if (id === 'e') return function () { return Math.E; };
      var fn = { sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp, ln: Math.log, log: Math.log10, sin: Math.sin, cos: Math.cos, tan: Math.tan, floor: Math.floor }[id];
      if (!fn) throw new Error('Fonction inconnue : ' + id);
      if (peek() !== '(') throw new Error('"(" attendue après ' + id); var a = prim(); return function (x) { return fn(a(x)); };
    }
    function pow() { var b = prim(); if (peek() === '^') { i++; var e = pow(); return function (x) { return Math.pow(b(x), e(x)); }; } return b; }
    function term() {
      var v = pow();
      for (;;) {
        var c = peek();
        if (c === '*') { i++; var r = pow(); v = (function (a, b) { return function (x) { return a(x) * b(x); }; })(v, r); }
        else if (c === '/') { i++; var r2 = pow(); v = (function (a, b) { return function (x) { return a(x) / b(x); }; })(v, r2); }
        else if (c && (c === '(' || /[a-z]/i.test(c))) { var r3 = pow(); v = (function (a, b) { return function (x) { return a(x) * b(x); }; })(v, r3); } // implicit product: 2x, 3(x+1)
        else return v;
      }
    }
    function expr() {
      var v = term();
      for (;;) {
        var c = peek();
        if (c === '+') { i++; var r = term(); v = (function (a, b) { return function (x) { return a(x) + b(x); }; })(v, r); }
        else if (c === '-') { i++; var r2 = term(); v = (function (a, b) { return function (x) { return a(x) - b(x); }; })(v, r2); }
        else return v;
      }
    }
    var f = expr(); if (i < s.length) throw new Error('Expression invalide : ' + src); return f;
  }
  F.compile = compile;

  /* ---- coordinate frame with grid, axes and tick labels ---- */
  function niceStep(span, target) { var raw = span / target, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
  function fmt(v) { var s = (Math.round(v * 1000) / 1000).toString().replace('.', ','); return s === '-0' ? '0' : s; }
  function frame(spec, dw, dh) {
    var W = spec.w || dw || 520, H = spec.h || dh || 340, m = { l: 44, r: 16, t: 14, b: 34 };
    var x0 = spec.x ? spec.x[0] : -5, x1 = spec.x ? spec.x[1] : 5, y0 = spec.y ? spec.y[0] : -5, y1 = spec.y ? spec.y[1] : 5;
    var pw = W - m.l - m.r, ph = H - m.t - m.b;
    var fr = { W: W, H: H, x0: x0, x1: x1, y0: y0, y1: y1, X: function (x) { return m.l + (x - x0) / (x1 - x0) * pw; }, Y: function (y) { return m.t + (1 - (y - y0) / (y1 - y0)) * ph; }, m: m, pw: pw, ph: ph };
    fr.clip = 'clip' + Math.random().toString(36).slice(2, 8);
    fr.axes = function () {
      var out = '', sx = spec.sx || niceStep(x1 - x0, spec.noGrid ? 8 : 10), sy = spec.sy || niceStep(y1 - y0, 7), v;
      if (spec.grid !== false) {
        for (v = Math.ceil(x0 / sx) * sx; v <= x1 + 1e-9; v += sx) out += line(fr.X(v), m.t, fr.X(v), m.t + ph, null, 1).replace('stroke="currentColor"', 'class="gr"');
        for (v = Math.ceil(y0 / sy) * sy; v <= y1 + 1e-9; v += sy) out += line(m.l, fr.Y(v), m.l + pw, fr.Y(v), null, 1).replace('stroke="currentColor"', 'class="gr"');
      }
      var ax = x0 <= 0 && x1 >= 0 ? fr.X(0) : m.l, ay = y0 <= 0 && y1 >= 0 ? fr.Y(0) : m.t + ph;
      out += arrow(m.l, ay, m.l + pw + 8, ay, 'var(--c-muted)', 1.6) + arrow(ax, m.t + ph, ax, m.t - 8, 'var(--c-muted)', 1.6);
      if (!spec.noTicks) {
        for (v = Math.ceil(x0 / sx) * sx; v <= x1 + 1e-9; v += sx) if (Math.abs(v) > 1e-9 || ax === m.l) out += T(fr.X(v), ay + 15, fmt(v), { size: 11, cls: 'tm' });
        for (v = Math.ceil(y0 / sy) * sy; v <= y1 + 1e-9; v += sy) if (Math.abs(v) > 1e-9 || ay === m.t + ph) out += T(ax - 6, fr.Y(v) + 4, fmt(v), { size: 11, cls: 'tm', anchor: 'end' });
        if (ax !== m.l && ay !== m.t + ph) out += T(ax - 6, ay + 14, '0', { size: 11, cls: 'tm', anchor: 'end' });
      }
      if (spec.xl) out += T(m.l + pw, ay - 8, spec.xl, { size: 12, anchor: 'end', w: 600 });
      if (spec.yl) out += T(ax + 8, m.t + 4, spec.yl, { size: 12, anchor: 'start', w: 600 });
      return out;
    };
    return fr;
  }
  F.frame = frame;

  function curvePath(fr, f, a, b, N) {
    var d = '', pen = false, py = null, span = fr.y1 - fr.y0, x, y, n = N || 260;
    for (var k = 0; k <= n; k++) {
      x = a + (b - a) * k / n; y = f(x);
      if (!isFinite(y) || y > fr.y1 + span * 2 || y < fr.y0 - span * 2 || (py !== null && Math.abs(y - py) > span * 1.5)) { pen = false; py = isFinite(y) ? y : null; continue; }
      d += (pen ? 'L' : 'M') + r1(fr.X(x)) + ' ' + r1(fr.Y(y)); pen = true; py = y;
    }
    return d;
  }

  /* ---- plot: functions, points, tangents, shaded areas, segments, polylines, sequences ---- */
  F.types.plot = function (s) {
    var fr = frame(s, 520, 340), out = '<defs><clipPath id="' + fr.clip + '"><rect x="' + fr.m.l + '" y="' + fr.m.t + '" width="' + fr.pw + '" height="' + fr.ph + '"/></clipPath></defs>' + fr.axes() + '<g clip-path="url(#' + fr.clip + ')">';
    if (s.shade) { var sf = compile(s.shade.e), a = s.shade.a, b = s.shade.b, pts = [[fr.X(a), fr.Y(0)]]; for (var k = 0; k <= 80; k++) { var xx = a + (b - a) * k / 80; pts.push([fr.X(xx), fr.Y(sf(xx))]); } pts.push([fr.X(b), fr.Y(0)]); out += poly(pts, { close: true, fill: col(s.shade.c, 0), op: 0.22 }); }
    (s.hl || []).forEach(function (y) { out += line(fr.m.l, fr.Y(y), fr.m.l + fr.pw, fr.Y(y), '#64748b', 1.3, '5 4'); });
    (s.vl || []).forEach(function (x) { out += line(fr.X(x), fr.m.t, fr.X(x), fr.m.t + fr.ph, '#64748b', 1.3, '5 4'); });
    (s.fns || []).forEach(function (fn, i) {
      var f = compile(fn.e), c = col(fn.c, i), dom = fn.dom || [fr.x0, fr.x1];
      out += path(curvePath(fr, f, dom[0], dom[1]), { stroke: c, sw: 2.6, dash: fn.dash ? '6 4' : null });
    });
    if (s.seq) { var q = compile(s.seq.e); for (var n = s.seq.x[0]; n <= s.seq.x[1]; n++) out += circ(fr.X(n), fr.Y(q(n)), 4, { fill: col(s.seq.c, 1) }); }
    if (s.tan) { var tf = compile(s.tan.e), x0 = s.tan.x0, h = 1e-5, sl = (tf(x0 + h) - tf(x0 - h)) / (2 * h), y0 = tf(x0), ln = s.tan.len || (fr.x1 - fr.x0) / 3; out += line(fr.X(x0 - ln), fr.Y(y0 - sl * ln), fr.X(x0 + ln), fr.Y(y0 + sl * ln), '#dc2626', 2.2); }
    (s.segs || []).forEach(function (sg, i) { out += line(fr.X(sg.a[0]), fr.Y(sg.a[1]), fr.X(sg.b[0]), fr.Y(sg.b[1]), col(sg.c, i + 1), sg.w || 2, sg.dash ? '5 4' : null); });
    (s.polys || []).forEach(function (pl, i) { out += poly(pl.p.map(function (p) { return [fr.X(p[0]), fr.Y(p[1])]; }), { stroke: col(pl.c, i), sw: 2.4 }); if (pl.dots) pl.p.forEach(function (p) { out += circ(fr.X(p[0]), fr.Y(p[1]), 3.5, { fill: col(pl.c, i) }); }); });
    out += '</g>';
    (s.pts || []).forEach(function (p, i) { out += circ(fr.X(p.x), fr.Y(p.y), 4.5, { fill: col(p.c, 1) }) + (p.l ? T(fr.X(p.x) + (p.dx == null ? 8 : p.dx), fr.Y(p.y) + (p.dy == null ? -8 : p.dy), p.l, { size: 12, anchor: p.anchor || 'start', w: 600 }) : ''); });
    (s.labels || []).forEach(function (lb) { out += T(fr.X(lb.x), fr.Y(lb.y), lb.t, { size: 12.5, anchor: lb.anchor || 'start', fill: col(lb.c, 0), w: 700 }); });
    (s.fns || []).forEach(function (fn, i) { if (fn.l) { var lx = fn.lx != null ? fn.lx : fr.x1 - (fr.x1 - fr.x0) * 0.04, f = compile(fn.e); out += T(fr.X(lx), fr.Y(f(lx)) - 8, fn.l, { size: 13, anchor: 'end', fill: col(fn.c, i), w: 700 }); } });
    return wrapSvg(fr.W, fr.H, out, s.cap);
  };

  /* ---- vec: points, vectors, polygons on a grid ---- */
  F.types.vec = function (s) {
    var fr = frame(Object.assign({ x: [-1, 7], y: [-1, 6], noTicks: s.ticks === false }, s), 520, 340), out = fr.axes();
    (s.polys || []).forEach(function (pl, i) { out += poly(pl.p.map(function (p) { return [fr.X(p[0]), fr.Y(p[1])]; }), { close: true, stroke: col(pl.c, i), sw: 2, fill: pl.fill ? col(pl.c, i) : 'none', op: 0.15 }); });
    (s.lines || []).forEach(function (ln, i) { out += line(fr.X(ln.a[0]), fr.Y(ln.a[1]), fr.X(ln.b[0]), fr.Y(ln.b[1]), col(ln.c, i + 3), 2, ln.dash ? '6 4' : null); if (ln.l) out += T((fr.X(ln.a[0]) + fr.X(ln.b[0])) / 2 + (ln.dx || 8), (fr.Y(ln.a[1]) + fr.Y(ln.b[1])) / 2 - 8, ln.l, { size: 13, w: 700, fill: col(ln.c, i + 3) }); });
    (s.vecs || []).forEach(function (v, i) {
      var c = col(v.c, i), a = v.a || [0, 0]; out += arrow(fr.X(a[0]), fr.Y(a[1]), fr.X(v.b[0]), fr.Y(v.b[1]), c, 2.6, v.dash ? '5 4' : null);
      if (v.l) out += T((fr.X(a[0]) + fr.X(v.b[0])) / 2 + (v.dx == null ? 6 : v.dx), (fr.Y(a[1]) + fr.Y(v.b[1])) / 2 + (v.dy == null ? -8 : v.dy), v.l, { size: 14, w: 700, fill: c });
    });
    (s.pts || []).forEach(function (p) { out += circ(fr.X(p.x), fr.Y(p.y), 4.5, { fill: '#0f172a' }) + T(fr.X(p.x) + (p.dx == null ? 8 : p.dx), fr.Y(p.y) + (p.dy == null ? -8 : p.dy), p.l || '', { size: 14, w: 700, anchor: 'start' }); });
    return wrapSvg(fr.W, fr.H, out, s.cap);
  };

  /* ---- unit circle ---- */
  F.types.circle = function (s) {
    var W = 460, H = 360, cx = 230, cy = 180, R = 135, a = (s.deg == null ? 50 : s.deg) * Math.PI / 180, mx = cx + R * Math.cos(a), my = cy - R * Math.sin(a), out = '';
    out += line(cx - R - 25, cy, cx + R + 28, cy, 'var(--c-muted)', 1.5) + line(cx, cy + R + 25, cx, cy - R - 28, 'var(--c-muted)', 1.5) + circ(cx, cy, R, { stroke: 'var(--c-text)', sw: 2 });
    if (s.special !== false) [[0, '0'], [30, 'π/6'], [45, 'π/4'], [60, 'π/3'], [90, 'π/2'], [120, '2π/3'], [135, '3π/4'], [150, '5π/6'], [180, 'π'], [210, '7π/6'], [225, '5π/4'], [240, '4π/3'], [270, '3π/2'], [300, '5π/3'], [315, '7π/4'], [330, '11π/6']].forEach(function (p) {
      var t = p[0] * Math.PI / 180; out += circ(cx + R * Math.cos(t), cy - R * Math.sin(t), 2.6, { fill: 'var(--c-muted)' }) + T(cx + (R + 19) * Math.cos(t), cy - (R + 19) * Math.sin(t) + 4, p[1], { size: 10.5, cls: 'tm' });
    });
    out += path('M' + (cx + 34) + ' ' + cy + 'A34 34 0 0 0 ' + r1(cx + 34 * Math.cos(a)) + ' ' + r1(cy - 34 * Math.sin(a)), { stroke: '#d97706', sw: 2.5 }) + T(cx + 46, cy - 12, s.alpha || 'α', { size: 15, fill: '#d97706', w: 700, anchor: 'start' });
    out += line(cx, cy, mx, my, '#0f172a', 2.4) + line(mx, my, mx, cy, '#dc2626', 2.8) + line(cx, cy, mx, cy, '#2563eb', 2.8) + circ(mx, my, 5, { fill: '#0f172a' });
    out += T(mx + 8, my - 8, 'M', { size: 14, w: 700, anchor: 'start' }) + T((cx + mx) / 2, cy + 18, 'cos α', { size: 13, fill: '#2563eb', w: 700 }) + T(mx + (Math.cos(a) >= 0 ? 8 : -8), (cy + my) / 2, 'sin α', { size: 13, fill: '#dc2626', w: 700, anchor: Math.cos(a) >= 0 ? 'start' : 'end' });
    if (s.tan) { var ty = cy - R * Math.tan(a); if (Math.abs(ty - cy) < 160) out += line(cx + R, cy, cx + R, ty, '#059669', 2.6) + line(cx, cy, cx + R, ty, '#059669', 1.2, '4 3') + T(cx + R + 6, (cy + ty) / 2, 'tan α', { size: 13, fill: '#059669', w: 700, anchor: 'start' }); }
    return wrapSvg(W, H, out, s.cap || 'Cercle trigonométrique');
  };

  /* ---- number line with intervals ---- */
  F.types.numline = function (s) {
    var W = s.w || 560, rows = (s.ints || []).length, H = 70 + rows * 46, x0 = s.x ? s.x[0] : -6, x1 = s.x ? s.x[1] : 6, m = 30, X = function (v) { return m + (v - x0) / (x1 - x0) * (W - 2 * m); }, out = '', ay = 40;
    out += arrow(m - 8, ay, W - m + 12, ay, 'var(--c-muted)', 1.8);
    for (var v = Math.ceil(x0); v <= x1; v++) out += line(X(v), ay - 5, X(v), ay + 5, 'var(--c-muted)', 1.3) + T(X(v), ay + 22, String(v).replace('-', '−'), { size: 11.5, cls: 'tm' });
    (s.ints || []).forEach(function (it, i) {
      var y = 78 + i * 46, c = col(it.c, i), a = it.a == null ? x0 - 0.4 : it.a, b = it.b == null ? x1 + 0.4 : it.b;
      out += line(X(a), y, X(b), y, c, 5);
      [[it.a, it.la, a, 1], [it.b, it.lb, b, -1]].forEach(function (e) {
        if (e[0] == null) { out += T(X(e[2]) + (e[3] > 0 ? -2 : 2), y + 5, e[3] > 0 ? '◂' : '▸', { size: 16, fill: c }); return; }
        var closed = e[1] === '[' || e[1] === ']' ? (e[3] > 0 ? e[1] === '[' : e[1] === ']') : e[1] === 'closed';
        out += circ(X(e[2]), y, 6, { fill: closed ? c : 'var(--c-card)', stroke: c, sw: 2.5 });
      });
      out += T(W - m, y - 10, it.l || '', { size: 13.5, anchor: 'end', fill: c, w: 700 });
      out += T(m, y - 10, it.t || '', { size: 12, anchor: 'start', cls: 'tm' });
    });
    (s.pts || []).forEach(function (p) { out += circ(X(p.x), ay, 5, { fill: '#dc2626' }) + T(X(p.x), ay - 12, p.l || '', { size: 13, fill: '#dc2626', w: 700 }); });
    return wrapSvg(W, H, out, s.cap);
  };

  /* ---- charts: bars, grouped bars, lines, histogram, boxplot, pie ---- */
  F.types.chart = function (s) {
    var W = s.w || 540, H = s.h || 320, m = { l: 52, r: 18, t: 26, b: 52 }, pw = W - m.l - m.r, ph = H - m.t - m.b, out = '', kind = s.kind || 'bars';
    if (kind === 'pie') {
      var tot = s.vals.reduce(function (a, b) { return a + b; }, 0), cx = 170, cy = H / 2, R = Math.min(120, H / 2 - 16), ang = -Math.PI / 2;
      s.vals.forEach(function (v, i) {
        var a2 = ang + v / tot * 2 * Math.PI, large = a2 - ang > Math.PI ? 1 : 0, c = col(null, i);
        out += path('M' + cx + ' ' + cy + 'L' + r1(cx + R * Math.cos(ang)) + ' ' + r1(cy + R * Math.sin(ang)) + 'A' + R + ' ' + R + ' 0 ' + large + ' 1 ' + r1(cx + R * Math.cos(a2)) + ' ' + r1(cy + R * Math.sin(a2)) + 'Z', { fill: c, stroke: 'var(--c-card)', sw: 2 });
        var mid = (ang + a2) / 2; if (v / tot > 0.06) out += T(cx + R * 0.62 * Math.cos(mid), cy + R * 0.62 * Math.sin(mid) + 4, Math.round(100 * v / tot) + ' %', { size: 12, fill: '#fff', w: 700 });
        out += rect(320, 40 + i * 24, 14, 14, { fill: c, rx: 3, stroke: c }) + T(342, 52 + i * 24, s.labels[i] + (s.show ? ' (' + String(v).replace('.', ',') + ')' : ''), { size: 12.5, anchor: 'start' }); ang = a2;
      });
      return wrapSvg(W, H, out, s.cap);
    }
    if (kind === 'box') {
      var bx = s.boxes, lo = s.x ? s.x[0] : Math.min.apply(null, bx.map(function (b) { return b.min; })), hi = s.x ? s.x[1] : Math.max.apply(null, bx.map(function (b) { return b.max; })), sp = (hi - lo) || 1, X2 = function (v) { return m.l + (v - lo) / sp * pw; }, st = niceStep(sp, 8);
      for (var t = Math.ceil(lo / st) * st; t <= hi + 1e-9; t += st) out += line(X2(t), m.t, X2(t), H - m.b, null, 1).replace('stroke="currentColor"', 'class="gr"') + T(X2(t), H - m.b + 16, fmt(t), { size: 11, cls: 'tm' });
      var bh = Math.min(46, ph / bx.length - 14);
      bx.forEach(function (b, i) { var y = m.t + 10 + i * (ph / bx.length) + (ph / bx.length - bh) / 2, c = col(b.c, i);
        out += line(X2(b.min), y + bh / 2, X2(b.q1), y + bh / 2, c, 2.2) + line(X2(b.q3), y + bh / 2, X2(b.max), y + bh / 2, c, 2.2) + line(X2(b.min), y + 6, X2(b.min), y + bh - 6, c, 2.2) + line(X2(b.max), y + 6, X2(b.max), y + bh - 6, c, 2.2) + rect(X2(b.q1), y, X2(b.q3) - X2(b.q1), bh, { fill: c, op: 0.22, stroke: c, sw: 2.2, rx: 3 }) + line(X2(b.med), y, X2(b.med), y + bh, c, 3.5) + T(m.l - 8, y + bh / 2 + 4, b.l || '', { size: 12, anchor: 'end', w: 700 });
        if (s.annot && i === 0) out += T(X2(b.min), y - 3, 'min', { size: 10.5, cls: 'tm' }) + T(X2(b.q1), y - 3, 'Q1', { size: 10.5, cls: 'tm' }) + T(X2(b.med), y - 3, 'médiane', { size: 10.5, cls: 'tm' }) + T(X2(b.q3), y - 3, 'Q3', { size: 10.5, cls: 'tm' }) + T(X2(b.max), y - 3, 'max', { size: 10.5, cls: 'tm' }); });
      return wrapSvg(W, H, out, s.cap);
    }
    var series = s.series || [{ n: s.yl || '', v: s.vals }], n = s.labels.length, mx = s.y ? s.y[1] : Math.max.apply(null, [].concat.apply([], series.map(function (z) { return z.v; }))) * 1.15, mn = s.y ? s.y[0] : Math.min(0, Math.min.apply(null, [].concat.apply([], series.map(function (z) { return z.v; })))), Y = function (v) { return m.t + (1 - (v - mn) / (mx - mn)) * ph; }, stp = niceStep(mx - mn, 6);
    for (var g = Math.ceil(mn / stp) * stp; g <= mx + 1e-9; g += stp) out += line(m.l, Y(g), W - m.r, Y(g), null, 1).replace('stroke="currentColor"', 'class="gr"') + T(m.l - 6, Y(g) + 4, fmt(g), { size: 11, cls: 'tm', anchor: 'end' });
    out += line(m.l, Y(0 < mn ? mn : 0), W - m.r, Y(0 < mn ? mn : 0), 'var(--c-muted)', 1.6);
    var gw = pw / n;
    if (kind === 'line') {
      series.forEach(function (z, si) { var c = col(z.c, si), pts = z.v.map(function (v, i) { return [m.l + gw * (i + 0.5), Y(v)]; }); out += poly(pts, { stroke: c, sw: 2.8 }); pts.forEach(function (p) { out += circ(p[0], p[1], 3.8, { fill: c }); }); });
    } else {
      var bw = (kind === 'hist' ? gw : gw * 0.7) / series.length;
      series.forEach(function (z, si) { var c = col(z.c, si); z.v.forEach(function (v, i) { var x = m.l + gw * i + (kind === 'hist' ? 0 : gw * 0.15) + si * bw, y = Y(Math.max(v, 0)), y0b = Y(Math.min(0, 0 < mn ? mn : 0)); out += rect(x, Math.min(y, Y(v)), bw - (kind === 'hist' ? 1 : 2), Math.abs(Y(v) - y0b) || 1, { fill: c, stroke: kind === 'hist' ? 'var(--c-card)' : c, rx: kind === 'hist' ? 0 : 3, op: 0.85 }); if (s.vlab !== false && n <= 12) out += T(x + (bw - 2) / 2, Math.min(y, Y(v)) - 5, fmt(v), { size: 10.5, cls: 'tm' }); }); });
    }
    s.labels.forEach(function (lb, i) { out += TL(m.l + gw * (i + 0.5), H - m.b + 18, String(lb), Math.max(6, Math.floor(gw / 6.5)), { size: 11.5, valign: 'top' }); });
    if (series.length > 1) series.forEach(function (z, si) { out += rect(m.l + si * 120, 4, 12, 12, { fill: col(z.c, si), rx: 2, stroke: col(z.c, si) }) + T(m.l + si * 120 + 17, 14, z.n, { size: 12, anchor: 'start' }); });
    if (s.yl) out += T(10, m.t + ph / 2, s.yl, { size: 12, rot: -90, w: 600 });
    if (s.xl) out += T(m.l + pw / 2, H - 6, s.xl, { size: 12, w: 600 });
    return wrapSvg(W, H, out, s.cap);
  };

  /* ---- normal (bell) curve ---- */
  F.types.bell = function (s) {
    var mu = s.mu || 0, sg = s.sigma || 1, W = 540, H = 280, m = { l: 20, r: 20, t: 20, b: 44 }, x0 = mu - 4 * sg, x1 = mu + 4 * sg, pw = W - m.l - m.r, ph = H - m.t - m.b,
      X = function (x) { return m.l + (x - x0) / (x1 - x0) * pw; }, f = function (x) { return Math.exp(-0.5 * Math.pow((x - mu) / sg, 2)); }, Y = function (v) { return m.t + (1 - v) * ph; }, out = '';
    if (s.shade) { s.shade.forEach(function (sh, i) { var a = Math.max(sh[0], x0), b = Math.min(sh[1], x1), pts = [[X(a), Y(0)]]; for (var k = 0; k <= 60; k++) { var x = a + (b - a) * k / 60; pts.push([X(x), Y(f(x))]); } pts.push([X(b), Y(0)]); out += poly(pts, { close: true, fill: col(sh[2], i), op: 0.3 }); if (sh[3]) out += T(X((a + b) / 2), Y(0) - 14, sh[3], { size: 12.5, w: 700 }); }); }
    var d = ''; for (var k2 = 0; k2 <= 160; k2++) { var x2 = x0 + (x1 - x0) * k2 / 160; d += (k2 ? 'L' : 'M') + r1(X(x2)) + ' ' + r1(Y(f(x2))); }
    out += path(d, { stroke: '#2563eb', sw: 3 }) + line(m.l, Y(0), W - m.r, Y(0), 'var(--c-muted)', 1.6);
    for (var i = -3; i <= 3; i++) out += line(X(mu + i * sg), Y(0), X(mu + i * sg), Y(0) + 5, 'var(--c-muted)', 1.4) + T(X(mu + i * sg), Y(0) + 20, i === 0 ? (s.mulab || 'μ') : (i < 0 ? 'μ−' : 'μ+') + (Math.abs(i) === 1 ? '' : Math.abs(i)) + 'σ', { size: 11.5, cls: 'tm' });
    out += line(X(mu), Y(0), X(mu), Y(1), '#64748b', 1.2, '4 4');
    return wrapSvg(W, H, out, s.cap || 'Courbe en cloche');
  };

  /* ---- probability tree ---- */
  F.types.tree = function (s) {
    var W = s.w || 560, leaves = 0, depth = 0;
    function count(n, d) { depth = Math.max(depth, d); if (!n.kids || !n.kids.length) { n.row = leaves++; return; } n.kids.forEach(function (k) { count(k, d + 1); }); n.row = (n.kids[0].row + n.kids[n.kids.length - 1].row) / 2; }
    var root = { l: s.root || '', kids: s.kids }; count(root, 0);
    var H = Math.max(200, leaves * 46 + 30), colW = (W - 120) / Math.max(1, depth), out = '', X = function (d) { return 40 + d * colW; }, Y = function (r) { return 24 + r * 46 + 12; };
    function draw(n, d) {
      (n.kids || []).forEach(function (k, i) {
        var x1 = X(d) + 8, y1 = (d === 0 ? (Y(root.row)) : Y(n.row)), x2 = X(d + 1) - 12, y2 = Y(k.row);
        out += line(x1, y1, x2, y2, 'var(--c-muted)', 1.8) + T((x1 + x2) / 2 + 0, (y1 + y2) / 2 - 7, String(k.p == null ? '' : k.p), { size: 12, fill: '#d97706', w: 700 });
        draw(k, d + 1);
      });
      if (d > 0) out += circ(X(d), Y(n.row), 15, { fill: 'var(--c-card)', stroke: col(n.c, d - 1), sw: 2 }) + T(X(d), Y(n.row) + 4.5, n.l || '', { size: 13, w: 700 }) + (n.r != null ? T(X(d) + 22, Y(n.row) + 4, '= ' + n.r, { size: 12, anchor: 'start', cls: 'tm' }) : '');
    }
    out += circ(X(0), Y(root.row), 6, { fill: 'var(--c-text)' }) + (s.root ? T(X(0), Y(root.row) - 12, s.root, { size: 12, cls: 'tm' }) : '');
    draw(root, 0);
    return wrapSvg(W, H, out, s.cap || 'Arbre pondéré');
  };
})(window);
