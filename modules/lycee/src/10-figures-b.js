/* ===== Cap Lycée — illustrations (part B): flow, cycle, timeline, wave, free diagram, geometry, render ===== */
(function (root) {
  'use strict';
  var L = root.LYCEE, F = L.fig, P = F.p, T = P.T, TL = P.TL, esc = F.esc, col = F.col, r1 = P.r1;

  /* flow: rows of boxes joined by arrows. rows: [[{t,c},...],...] ; dir 'h' (default) or 'v' */
  F.types.flow = function (s) {
    var rows = s.rows, bw = s.bw || 130, bh = s.bh || 52, gx = s.gx || 46, gy = s.gy || 38, maxc = Math.max.apply(null, rows.map(function (r) { return r.length; }));
    var W = maxc * bw + (maxc - 1) * gx + 24, H = rows.length * bh + (rows.length - 1) * gy + 24, out = '', pos = {};
    rows.forEach(function (row, ri) {
      var rw = row.length * bw + (row.length - 1) * gx, x0 = (W - rw) / 2;
      row.forEach(function (n, ci) { var x = x0 + ci * (bw + gx), y = 12 + ri * (bh + gy); pos[n.id || (ri + ',' + ci)] = { x: x, y: y, ri: ri, ci: ci }; n._x = x; n._y = y; });
    });
    var all = []; rows.forEach(function (r) { r.forEach(function (n) { all.push(n); }); });
    var edges = s.edges || [];
    if (!s.edges) { rows.forEach(function (r, ri) { r.forEach(function (n, ci) { if (ci < r.length - 1) edges.push([n.id || ri + ',' + ci, r[ci + 1].id || ri + ',' + (ci + 1)]); }); if (ri < rows.length - 1) { var last = r[r.length - 1], first = rows[ri + 1][rows[ri + 1].length - 1]; edges.push([last.id || ri + ',' + (r.length - 1), first.id || (ri + 1) + ',' + (rows[ri + 1].length - 1)]); } }); }
    edges.forEach(function (e) {
      var a = pos[e[0]], b = pos[e[1]], lab = e[2]; if (!a || !b) return;
      var ax = a.x + bw / 2, ay = a.y + bh / 2, bx = b.x + bw / 2, by = b.y + bh / 2, x1, y1, x2, y2;
      if (Math.abs(ay - by) < 2) { x1 = ax + (bx > ax ? bw / 2 : -bw / 2); x2 = bx - (bx > ax ? bw / 2 : -bw / 2); y1 = y2 = ay; }
      else if (Math.abs(ax - bx) < 2) { y1 = ay + (by > ay ? bh / 2 : -bh / 2); y2 = by - (by > ay ? bh / 2 : -bh / 2); x1 = x2 = ax; }
      else { x1 = ax; y1 = ay + (by > ay ? bh / 2 : -bh / 2); x2 = bx; y2 = by - (by > ay ? bh / 2 : -bh / 2); }
      out += P.arrow(x1, y1, x2, y2, 'var(--c-muted)', 2) + (lab ? T((x1 + x2) / 2, (y1 + y2) / 2 - 6, lab, { size: 11, cls: 'tm' }) : '');
    });
    all.forEach(function (n, i) { var c = col(n.c, 0); out += P.rect(n._x, n._y, bw, bh, { fill: c, op: 0.13, stroke: c, sw: 2 }) + TL(n._x + bw / 2, n._y + bh / 2, n.t, Math.floor(bw / 7), { size: 12.5, w: n.b ? 700 : 500 }); });
    return F.wrapSvg(W, H, out, s.cap);
  };

  /* cycle: items arranged on a circle with arrows between them */
  F.types.cycle = function (s) {
    var n = s.items.length, W = 520, H = 360, cx = W / 2, cy = H / 2, R = Math.min(130, 38 + n * 20), out = '';
    var pts = s.items.map(function (it, i) { var a = -Math.PI / 2 + i / n * 2 * Math.PI; return { x: cx + R * 1.5 * Math.cos(a) * (W > 400 ? 1 : 1), y: cy + R * Math.sin(a), it: it, a: a }; });
    for (var i = 0; i < n; i++) { var p = pts[i], q = pts[(i + 1) % n], dx = q.x - p.x, dy = q.y - p.y, d = Math.sqrt(dx * dx + dy * dy), k = 46 / d; out += P.arrow(p.x + dx * k, p.y + dy * k, q.x - dx * k, q.y - dy * k, 'var(--c-muted)', 2); }
    pts.forEach(function (p, i) { var c = col(p.it.c, i), w = 112, h = 44; out += P.rect(p.x - w / 2, p.y - h / 2, w, h, { fill: c, op: 0.14, stroke: c, sw: 2 }) + TL(p.x, p.y, p.it.t || p.it, 16, { size: 12, w: 600 }); });
    if (s.center) out += TL(cx, cy, s.center, 16, { size: 13.5, w: 700 });
    return F.wrapSvg(W, H, out, s.cap);
  };

  /* timeline: events [{y,t,d?}] positioned in proportion to year (alternate above/below) */
  F.types.timeline = function (s) {
    var ev = s.events.slice().sort(function (a, b) { return a.y - b.y; }), W = s.w || 640, H = 240, m = 40, y0 = s.from != null ? s.from : ev[0].y, y1 = s.to != null ? s.to : ev[ev.length - 1].y, X = function (y) { return m + (y - y0) / ((y1 - y0) || 1) * (W - 2 * m); }, ay = H / 2, out = P.arrow(m - 20, ay, W - m + 20, ay, 'var(--c-muted)', 2.4);
    (s.periods || []).forEach(function (p, i) { out += P.rect(X(p.a), ay - 8, X(p.b) - X(p.a), 16, { fill: col(p.c, i + 2), op: 0.35, stroke: col(p.c, i + 2), sw: 1, rx: 3 }) + T((X(p.a) + X(p.b)) / 2, ay + 4, p.t, { size: 10.5, w: 700 }); });
    var lastTop = -99, lastBot = -99;
    ev.forEach(function (e, i) {
      var up = i % 2 === 0, x = X(e.y), c = col(e.c, i), len = 38 + ((i % 4) > 1 ? 34 : 0), yy = up ? ay - len : ay + len;
      out += line2(x, ay, x, yy, c) + P.circ(x, ay, 5, { fill: c }) + T(x, up ? yy - 20 : yy + 17, String(e.y), { size: 13, w: 700, fill: c });
      var lines = P.wrap(e.t, 16); lines.forEach(function (ln, k) { out += T(x, (up ? yy - 20 - (lines.length - k) * 13 + 0 : yy + 17 + (k + 1) * 13), ln, { size: 11.5 }); });
    });
    function line2(a, b, c, d, cc) { return P.line(a, b, c, d, cc, 1.6, '3 3'); }
    return F.wrapSvg(W, H + 40, '<g transform="translate(0,20)">' + out + '</g>', s.cap);
  };

  /* wave: sinusoid with annotated amplitude/period */
  F.types.wave = function (s) {
    var W = 540, H = 260, m = { l: 40, r: 20, t: 24, b: 30 }, pw = W - m.l - m.r, ph = H - m.t - m.b, cy = m.t + ph / 2, A = ph * 0.38, n = s.periods || 2, out = '';
    var X = function (u) { return m.l + u / n * pw; }, d = '';
    out += P.arrow(m.l, cy, W - 8, cy, 'var(--c-muted)', 1.6) + P.arrow(m.l, m.t + ph, m.l, m.t - 8, 'var(--c-muted)', 1.6);
    for (var k = 0; k <= 240; k++) { var u = n * k / 240; d += (k ? 'L' : 'M') + r1(X(u)) + ' ' + r1(cy - A * Math.sin(2 * Math.PI * u + (s.phase || 0))); }
    out += P.path(d, { stroke: '#2563eb', sw: 3 });
    if (s.annot !== false) {
      out += P.arrow(X(0.25) + 0, cy, X(0.25), cy - A, '#dc2626', 2) + T(X(0.25) + 8, cy - A / 2, s.alab || 'A', { size: 14, w: 700, fill: '#dc2626', anchor: 'start' });
      var py = cy + A + 14; out += P.arrow(X(0.0), py, X(1), py, '#059669', 2) + P.arrow(X(1), py, X(0), py, '#059669', 2) + T(X(0.5), py + 16, s.plab || 'T (période) ou λ (longueur d’onde)', { size: 12.5, w: 700, fill: '#059669' });
    }
    out += T(W - 12, cy - 8, s.xl || 't', { size: 13, anchor: 'end', w: 600 }) + T(m.l + 8, m.t + 2, s.yl || 'signal', { size: 13, anchor: 'start', w: 600 });
    return F.wrapSvg(W, H + 14, out, s.cap);
  };

  /* diagram: free-form. shapes: {k:'box'|'circle'|'ell'|'text'|'arrow'|'line'|'dash', ...} on a W×H canvas */
  F.types.diagram = function (s) {
    var W = s.w || 560, H = s.h || 320, out = '';
    (s.shapes || []).forEach(function (o, i) {
      var c = col(o.c, i);
      switch (o.k) {
        case 'box': out += P.rect(o.x, o.y, o.w, o.h, { fill: o.fill === false ? 'none' : c, op: o.op == null ? 0.14 : o.op, stroke: c, sw: o.sw || 2, rx: o.rx, dash: o.dash }) + (o.t ? TL(o.x + o.w / 2, o.y + o.h / 2, o.t, Math.max(5, Math.floor(o.w / 7)), { size: o.size || 12.5, w: o.b ? 700 : 500 }) : ''); break;
        case 'circle': out += P.circ(o.x, o.y, o.r, { fill: o.fill === false ? 'none' : c, op: o.op == null ? 0.14 : o.op, stroke: c, sw: o.sw || 2, dash: o.dash }) + (o.t ? TL(o.x, o.y, o.t, Math.max(5, Math.floor(o.r / 3.4)), { size: o.size || 12.5, w: o.b ? 700 : 500 }) : ''); break;
        case 'ell': out += '<ellipse cx="' + o.x + '" cy="' + o.y + '" rx="' + o.rx + '" ry="' + o.ry + '" fill="' + (o.fill === false ? 'none' : c) + '" fill-opacity="' + (o.op == null ? 0.14 : o.op) + '" stroke="' + c + '" stroke-width="' + (o.sw || 2) + '"' + (o.rot ? ' transform="rotate(' + o.rot + ' ' + o.x + ' ' + o.y + ')"' : '') + '/>' + (o.t ? TL(o.x, o.y, o.t, 14, { size: o.size || 12.5 }) : ''); break;
        case 'text': out += o.wrap ? TL(o.x, o.y, o.t, o.wrap, { size: o.size || 12.5, anchor: o.anchor, w: o.b ? 700 : 500, fill: o.c ? c : null, valign: o.valign }) : T(o.x, o.y, o.t, { size: o.size || 12.5, anchor: o.anchor, w: o.b ? 700 : 500, fill: o.c != null ? c : null, rot: o.rot }); break;
        case 'arrow': out += P.arrow(o.x1, o.y1, o.x2, o.y2, o.c == null ? 'var(--c-muted)' : c, o.w || 2, o.dash ? '5 4' : null) + (o.t ? T((o.x1 + o.x2) / 2 + (o.dx || 0), (o.y1 + o.y2) / 2 + (o.dy == null ? -7 : o.dy), o.t, { size: o.size || 12, w: 600, fill: o.c != null ? c : null }) : ''); break;
        case 'line': out += P.line(o.x1, o.y1, o.x2, o.y2, o.c == null ? 'var(--c-muted)' : c, o.w || 2, o.dash ? '5 4' : null); break;
        case 'path': out += P.path(o.d, { stroke: c, sw: o.w || 2.4, fill: o.fill ? c : 'none', op: o.op == null ? 0.2 : o.op, dash: o.dash ? '5 4' : null }); break;
        case 'dot': out += P.circ(o.x, o.y, o.r || 4, { fill: c }) + (o.t ? T(o.x + (o.dx == null ? 8 : o.dx), o.y + (o.dy == null ? -8 : o.dy), o.t, { size: o.size || 12.5, w: 700, anchor: o.anchor || 'start' }) : ''); break;
      }
    });
    return F.wrapSvg(W, H, out, s.cap);
  };

  /* geo: a simple geometry sketch given named points (coords in 0–100 box), polygons, segments, right-angle marks, arcs labels */
  F.types.geo = function (s) {
    var W = s.w || 480, H = s.h || 300, m = 30, X = function (x) { return m + x / 100 * (W - 2 * m); }, Y = function (y) { return H - m - y / 100 * (H - 2 * m); }, out = '', pt = s.pts || {};
    (s.polys || []).forEach(function (pl, i) { out += P.poly(pl.map(function (k) { return [X(pt[k][0]), Y(pt[k][1])]; }), { close: true, stroke: col(null, i), sw: 2.4, fill: col(null, i), op: 0.1 }); });
    (s.segs || []).forEach(function (sg, i) { var a = pt[sg[0]], b = pt[sg[1]]; out += P.line(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), sg[3] != null ? col(sg[3]) : 'var(--c-text)', 2.2, sg[4] ? '6 4' : null); if (sg[2]) out += T((X(a[0]) + X(b[0])) / 2 + (sg[5] || 0), (Y(a[1]) + Y(b[1])) / 2 - 7 + (sg[6] || 0), sg[2], { size: 13, w: 700 }); });
    (s.circles || []).forEach(function (c, i) { var o = pt[c[0]]; out += P.circ(X(o[0]), Y(o[1]), c[1] / 100 * (W - 2 * m), { stroke: col(null, i + 2), sw: 2.2 }); });
    (s.rights || []).forEach(function (r) { var v = pt[r[0]], a = pt[r[1]], b = pt[r[2]], u = [a[0] - v[0], a[1] - v[1]], w = [b[0] - v[0], b[1] - v[1]], lu = Math.hypot(u[0], u[1]), lw = Math.hypot(w[0], w[1]), k = 6; u = [u[0] / lu * k, u[1] / lu * k]; w = [w[0] / lw * k, w[1] / lw * k]; out += P.poly([[X(v[0] + u[0]), Y(v[1] + u[1])], [X(v[0] + u[0] + w[0]), Y(v[1] + u[1] + w[1])], [X(v[0] + w[0]), Y(v[1] + w[1])]], { stroke: 'var(--c-text)', sw: 1.4 }); });
    Object.keys(pt).forEach(function (k) { var p = pt[k]; out += P.circ(X(p[0]), Y(p[1]), 3.6, { fill: 'var(--c-text)' }) + T(X(p[0]) + (p[2] == null ? 10 : p[2]), Y(p[1]) + (p[3] == null ? -9 : p[3]), k, { size: 14, w: 700 }); });
    (s.notes || []).forEach(function (n) { out += T(X(n[0]), Y(n[1]), n[2], { size: 12.5, fill: col(n[3], 1), w: 700 }); });
    return F.wrapSvg(W, H, out, s.cap);
  };

  /** render a figure spec → element (never throws) */
  F.render = function (spec) {
    var h = L.U.h, box = h('figure', { class: 'fig' });
    try {
      var fn = F.types[spec.type]; if (!fn) throw new Error('type inconnu : ' + spec.type);
      var wrap = h('div', { class: 'figbox' }); wrap.innerHTML = fn(spec); box.appendChild(wrap);
    } catch (e) { box.appendChild(h('div', { class: 'callout' }, 'Illustration indisponible (' + e.message + ').')); if (root.console) console.warn('figure', e); }
    if (spec.cap) box.appendChild(h('figcaption', null, spec.cap));
    return box;
  };
})(window);
