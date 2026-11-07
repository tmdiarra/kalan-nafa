/* KNViz: interactive maths illustrations designed for pupils with dyscalculia.
   Principles: every quantity is shown three ways (concrete picture, digits, words) and can be read aloud (🔊); one colour code
   everywhere (units blue, tens red, hundreds green; classes shaded); large buttons rather than sliders; step-by-step reveals;
   no timer, no penalty. A lesson block { t: 'viz', k: kind, p: params, id } renders with KNViz.html(block). Each widget keeps its
   state by id, so the app can re-render the page without losing it. Widgets handle their own clicks (data-vz), never data-act. */
(function (root) {
  'use strict';
  var DEF = {}, ST = {}, PAR = {};
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var NB = ' ';
  var round6 = function (x) { return Math.round(x * 1e6) / 1e6; };
  var clamp = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  /* French number formatting: spaces between classes, decimal comma */
  function nf(x) {
    var s = String(round6(x)), neg = s[0] === '-';
    if (neg) s = s.slice(1);
    var parts = s.split('.'), i = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, NB);
    return (neg ? '−' : '') + (parts[1] ? i + ',' + parts[1] : i);
  }
  /* Colour code: rank inside a class (u, d, c) and class (units, thousands, millions, decimals) */
  var RANK = ['#2563eb', '#dc2626', '#16a34a'];
  var CLASSBG = ['rgba(37,99,235,.08)', 'rgba(22,163,74,.10)', 'rgba(234,88,12,.10)'];
  var DECBG = 'rgba(124,58,237,.10)', DECCOL = '#7c3aed';
  var rankColor = function (pos) { return pos < 0 ? DECCOL : RANK[pos % 3]; };

  /* ---------- French number words (traditional spelling) ---------- */
  var U = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
  var TENS = ['', 'dix', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante'];
  function w100(r, fin) {
    if (r < 17) return U[r];
    if (r < 20) return 'dix-' + U[r - 10];
    var t = Math.floor(r / 10), u = r % 10;
    if (t === 7) return u === 1 ? 'soixante et onze' : 'soixante-' + w100(10 + u, fin);
    if (t === 9) return 'quatre-vingt-' + w100(10 + u, fin);
    if (t === 8) return u === 0 ? 'quatre-vingt' + (fin ? 's' : '') : 'quatre-vingt-' + U[u];
    return TENS[t] + (u === 0 ? '' : u === 1 ? ' et un' : '-' + U[u]);
  }
  function w1000(n, fin) {
    var c = Math.floor(n / 100), r = n % 100, s = '';
    if (c) s = (c > 1 ? U[c] + ' ' : '') + 'cent' + (c > 1 && r === 0 && fin ? 's' : '');
    if (r) s += (s ? ' ' : '') + w100(r, fin);
    return s;
  }
  function words(n) {
    n = Math.floor(n);
    if (n === 0) return 'zéro';
    var out = [], g = Math.floor(n / 1e9), m = Math.floor(n / 1e6) % 1000, k = Math.floor(n / 1000) % 1000, r = n % 1000;
    if (g) out.push(w1000(g, true) + ' milliard' + (g > 1 ? 's' : ''));
    if (m) out.push(w1000(m, true) + ' million' + (m > 1 ? 's' : ''));
    if (k) out.push(k === 1 ? 'mille' : w1000(k, false) + ' mille');
    if (r) out.push(w1000(r, true));
    return out.join(' ');
  }
  var DECNAME = ['', 'dixième', 'centième', 'millième'];
  function decWords(v, dec) { /* v = integer count of 10^-dec */
    var p = Math.pow(10, dec), i = Math.floor(v / p), f = v % p;
    if (!dec || !f) return words(i);
    return words(i) + ' unité' + (i > 1 ? 's' : '') + ' et ' + words(f) + ' ' + DECNAME[dec] + (f > 1 ? 's' : '');
  }
  var FRN = { 2: 'demi', 3: 'tiers', 4: 'quart' };
  function fracWords(n, d) {
    var name = FRN[d] || (d === 100 ? 'centième' : d === 1000 ? 'millième' : (['', '', '', '', '', 'cinquième', 'sixième', 'septième', 'huitième', 'neuvième', 'dixième', 'onzième', 'douzième'][d] || (words(d) + 'ième')));
    return words(n) + ' ' + name + (n > 1 && name !== 'tiers' ? 's' : '');
  }

  /* ---------- small UI helpers ---------- */
  var b = function (act, label, val, cls, aria) { return '<button type="button" class="vz-b' + (cls ? ' ' + cls : '') + '" data-vz="' + act + '"' + (val !== undefined ? ' data-vz-v="' + esc(val) + '"' : '') + ' aria-label="' + esc(aria || label) + '">' + label + '</button>'; };
  var step = function (act, label, value, aria) { return '<span class="vz-step">' + b(act, '−', -1, '', 'Diminuer ' + (aria || label)) + '<span class="vz-sv"><small>' + esc(label) + '</small><b>' + value + '</b></span>' + b(act, '+', 1, '', 'Augmenter ' + (aria || label)) + '</span>'; };
  var row = function (h) { return '<div class="vz-row">' + h + '</div>'; };
  var say = function (txt) { return '<p class="vz-say">' + txt + '</p>'; };
  var svg = function (w, h, inner, label) { return '<svg class="vz-svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label || '') + '">' + inner + '</svg>'; };
  var ok = function (t) { return '<p class="vz-ok">✅ ' + t + '</p>'; };
  var info = function (t) { return '<p class="vz-info">' + t + '</p>'; };

  function def(k, o) { DEF[k] = o; }

  /* ======================================================================= place: place-value table */
  def('place', {
    init: function (p) { var dec = p.dec || 0; return { v: Math.round(p.n * Math.pow(10, dec)), msg: '' }; },
    cols: function (s, p) { var dec = p.dec || 0, ip = Math.floor(s.v / Math.pow(10, dec)), len = String(ip).length; return clamp(p.cols || Math.ceil(Math.max(len, 3) / 3) * 3, 3, 9); },
    view: function (s, p) {
      var dec = p.dec || 0, cols = this.cols(s, p), CL = ['Classe des unités', 'Classe des milliers', 'Classe des millions'], RN = ['u', 'd', 'c'];
      var dig = function (k) { return Math.floor(s.v / Math.pow(10, k + dec)) % 10; };
      var head = '', sub = '', cells = '', ctl = '', top = 0;
      for (var t = cols - 1; t > 0; t--) if (dig(t)) { top = t; break; }
      for (var c = cols / 3 - 1; c >= 0; c--) head += '<th colspan="3" style="background:' + CLASSBG[c] + '">' + CL[c] + '</th>';
      if (dec) head += '<th colspan="' + dec + '" style="background:' + DECBG + '">Partie décimale</th>';
      for (var k = cols - 1; k >= -dec; k--) {
        var col = rankColor(k), bg = k < 0 ? DECBG : CLASSBG[Math.floor(k / 3)];
        sub += '<th style="background:' + bg + ';color:' + col + '">' + (k >= 0 ? RN[k % 3] : DECNAME[-k].slice(0, 4) + '.') + '</th>';
        cells += '<td style="background:' + bg + '"><span class="vz-dig" style="color:' + col + '">' + (k > top ? '' : dig(k)) + '</span>' + (k === 0 && dec ? '<span class="vz-comma">,</span>' : '') + '</td>';
        ctl += '<td>' + b('up', '▲', k, 'sm', 'Augmenter le chiffre') + b('dn', '▼', k, 'sm', 'Diminuer le chiffre') + '</td>';
      }
      var parts = [];
      for (k = cols - 1; k >= -dec; k--) { var d = dig(k); if (d) parts.push('<span style="color:' + rankColor(k) + '">' + d + ' × ' + nf(Math.pow(10, k)) + '</span>'); }
      var h = '<div class="vz-tw"><table class="vz-pv"><thead><tr>' + head + '</tr><tr>' + sub + '</tr></thead><tbody><tr>' + cells + '</tr><tr class="vz-ctl">' + ctl + '</tr></tbody></table></div>';
      h += '<p class="vz-big">' + nf(s.v / Math.pow(10, dec)) + ' ' + b('say', '🔊', '', 'sm', 'Écouter le nombre') + '</p>';
      h += say('<b>En lettres :</b> ' + esc(decWords(s.v, dec)));
      h += say('<b>Décomposition :</b> ' + (parts.join(' + ') || '0'));
      if (p.shift) h += row(b('x10', '× 10') + b('d10', '÷ 10') + b('x100', '× 100')) + info('Quand on multiplie par 10, chaque chiffre glisse d’une colonne vers la gauche : il vaut 10 fois plus.');
      if (s.msg) h += info(s.msg);
      return h;
    },
    act: function (s, a, v, p) {
      var dec = p.dec || 0, cols = this.cols(s, p), max = Math.pow(10, cols + dec); s.msg = '';
      if (a === 'up' || a === 'dn') { var k = +v, pw = Math.pow(10, k + dec), d = Math.floor(s.v / pw) % 10, nd = a === 'up' ? (d + 1) % 10 : (d + 9) % 10; s.v += (nd - d) * pw; }
      else if (a === 'x10' || a === 'x100') { var f = a === 'x10' ? 10 : 100; if (s.v * f < max) s.v *= f; else s.msg = 'Le tableau est plein : ce nombre deviendrait trop grand.'; }
      else if (a === 'd10') { if (s.v % 10 === 0) s.v /= 10; else s.msg = dec ? 'Il faudrait une colonne de plus après la virgule.' : 'Le chiffre des unités sortirait du tableau : on obtient un nombre décimal (' + nf(s.v / 10) + ').'; }
    },
    say: function (s, p) { return decWords(s.v, p.dec || 0); }
  });

  /* ======================================================================= line: number line */
  def('line', {
    init: function (p) { return { k: Math.round((p.value - p.min) / p.step) }; },
    val: function (s, p) { return round6(p.min + s.k * p.step); },
    lab: function (x, p) {
      if (p.mode === 'frac') { var n = Math.round(x * p.den); return n % p.den === 0 ? String(n / p.den) : n + '/' + p.den; }
      return nf(x);
    },
    view: function (s, p) {
      var x = this.val(s, p), W = 640, H = 120, L = 30, R = W - 30, sx = function (v) { return L + (v - p.min) / (p.max - p.min) * (R - L); };
      var n = p.ticks, lab = p.label || 1, g = '<line x1="' + L + '" y1="60" x2="' + R + '" y2="60" stroke="currentColor" stroke-width="3"/>';
      for (var i = 0; i <= n; i++) {
        var v = p.min + (p.max - p.min) * i / n, X = sx(v), big = i % lab === 0;
        g += '<line x1="' + X + '" y1="' + (big ? 46 : 52) + '" x2="' + X + '" y2="' + (big ? 74 : 68) + '" stroke="currentColor" stroke-width="' + (big ? 2.5 : 1.2) + '"/>';
        if (big) g += '<text x="' + X + '" y="96" text-anchor="middle" font-size="14" fill="currentColor">' + esc(this.lab(v, p)) + '</text>';
      }
      var extra = '';
      if (p.mode === 'round') {
        var Rr = p.roundTo, lo = Math.floor(x / Rr) * Rr, hi = lo + Rr, near = x - lo < hi - x ? lo : hi;
        if (lo >= p.min && hi <= p.max) g += '<rect x="' + sx(lo) + '" y="54" width="' + (sx(hi) - sx(lo)) + '" height="12" fill="rgba(245,158,11,.35)"/>' +
          '<circle cx="' + sx(near) + '" cy="60" r="8" fill="#16a34a"/>';
        extra = say(nf(x) + ' est entre <b>' + nf(lo) + '</b> et <b>' + nf(hi) + '</b>. Il est plus près de <b style="color:#16a34a">' + nf(near) + '</b> : c’est l’arrondi.');
      }
      if (p.complement) { var up = Math.floor(x) + 1; g += '<path d="M' + sx(x) + ' 40 Q ' + (sx(x) + sx(up)) / 2 + ' 10 ' + sx(up) + ' 40" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="5 4"/>'; extra += say('Pour aller jusqu’à <b>' + up + '</b>, il manque <b style="color:#16a34a">' + nf(round6(up - x)) + '</b>.'); }
      g += '<path d="M' + sx(x) + ' 58 l -9 -18 h 18 z" fill="#dc2626"/>';
      var h = svg(W, H, g, 'Droite graduée, curseur sur ' + nf(x));
      h += row(b('mv', '⏪', -(p.big || 10), '', 'Reculer beaucoup') + b('mv', '◀', -1, '', 'Reculer') + '<span class="vz-big">' + esc(this.lab(x, p)) + (p.mode === 'frac' ? ' = ' + nf(x) : '') + '</span>' + b('mv', '▶', 1, '', 'Avancer') + b('mv', '⏩', p.big || 10, '', 'Avancer beaucoup') + b('say', '🔊', '', 'sm', 'Écouter'));
      if (p.mode === 'frac') { var num = Math.round(x * p.den); h += say(esc(fracWords(num, p.den)) + (num > p.den && num % p.den ? ' = ' + Math.floor(num / p.den) + ' + ' + (num % p.den) + '/' + p.den : '')); }
      return h + extra;
    },
    act: function (s, a, v, p) { if (a === 'mv') s.k = clamp(s.k + (+v), 0, Math.round((p.max - p.min) / p.step)); },
    say: function (s, p) { var x = this.val(s, p); return p.mode === 'frac' ? fracWords(Math.round(x * p.den), p.den) : nf(x).replace(',', ' virgule ').replace(/ /g, ' '); }
  });

  /* ======================================================================= blocks: base-ten blocks with exchanges */
  function blockSvg(kind, n) {
    var out = '', show = Math.min(n, 19);
    for (var i = 0; i < show; i++) {
      if (kind === 'c') out += '<svg class="vz-blk" viewBox="0 0 44 44"><rect x="2" y="2" width="40" height="40" fill="' + RANK[2] + '" opacity=".85"/><path d="M2 6h40M2 10h40M2 14h40M2 18h40M2 22h40M2 26h40M2 30h40M2 34h40M2 38h40M6 2v40M10 2v40M14 2v40M18 2v40M22 2v40M26 2v40M30 2v40M34 2v40M38 2v40" stroke="#fff" stroke-width=".6"/></svg>';
      else if (kind === 'd') out += '<svg class="vz-blk bar" viewBox="0 0 8 44"><rect x="1" y="2" width="6" height="40" fill="' + RANK[1] + '"/><path d="M1 6h6M1 10h6M1 14h6M1 18h6M1 22h6M1 26h6M1 30h6M1 34h6M1 38h6" stroke="#fff" stroke-width=".6"/></svg>';
      else out += '<svg class="vz-blk cube" viewBox="0 0 10 10"><rect x="1" y="1" width="8" height="8" fill="' + RANK[0] + '"/></svg>';
    }
    return out + (n > show ? '<b> +' + (n - show) + '</b>' : '');
  }
  def('blocks', {
    init: function (p) { return { c: Math.floor(p.a / 100), d: Math.floor(p.a / 10) % 10, u: p.a % 10, done: false, msg: '' }; },
    view: function (s, p) {
      var v = s.c * 100 + s.d * 10 + s.u, NAMES = { c: 'centaines (plaques)', d: 'dizaines (barres)', u: 'unités (cubes)' };
      var col = function (k, i) {
        var n = s[k], x = '';
        if (n >= 10 && k !== 'c') x = b('ex', '🔁 Échanger 10 contre 1 ' + (k === 'u' ? 'barre' : 'plaque'), k, 'warn');
        if (k !== 'u' && n > 0) x += b('br', '🔨 Casser 1 ' + (k === 'd' ? 'barre en 10 cubes' : 'plaque en 10 barres'), k, 'alt');
        return '<div class="vz-bcol" style="border-color:' + RANK[i] + '"><div class="vz-bh" style="color:' + RANK[i] + '">' + n + ' ' + NAMES[k] + '</div><div class="vz-bb">' + blockSvg(k, n) + '</div><div>' + step('st' + k, k, n) + '</div><div class="vz-row">' + x + '</div></div>';
      };
      var h = '<div class="vz-bgrid">' + col('c', 2) + col('d', 1) + col('u', 0) + '</div>';
      h += '<p class="vz-big">' + nf(v) + ' ' + b('say', '🔊', '', 'sm', 'Écouter') + '</p>' + say(esc(words(v)));
      if (p.b && !s.done) h += row(b('go', p.op === '-' ? '➖ Retirer ' + nf(p.b) : '➕ Ajouter ' + nf(p.b)));
      if (s.done) { var res = p.op === '-' ? p.a - p.b : p.a + p.b; h += s.u < 10 && s.d < 10 ? ok((p.op === '-' ? nf(p.a) + ' − ' : nf(p.a) + ' + ') + nf(p.b) + ' = ' + nf(res) + '. Chaque colonne a 9 éléments ou moins : on lit le résultat.') : info('Fais d’abord les échanges : pas plus de 9 éléments par colonne.'); }
      if (s.msg) h += info(s.msg);
      return h;
    },
    act: function (s, a, v, p) {
      s.msg = '';
      if (a.indexOf('st') === 0) { var k = a.slice(2); s[k] = clamp(s[k] + (+v), 0, 30); }
      else if (a === 'ex') { var nx = v === 'u' ? 'd' : 'c'; if (s[v] >= 10) { s[v] -= 10; s[nx] += 1; } }
      else if (a === 'br') { var lo = v === 'd' ? 'u' : 'd'; if (s[v] > 0) { s[v] -= 1; s[lo] += 10; } }
      else if (a === 'go') {
        var bc = Math.floor(p.b / 100), bd = Math.floor(p.b / 10) % 10, bu = p.b % 10;
        if (p.op === '-') {
          if (s.u < bu) { s.msg = 'Pas assez de cubes pour en retirer ' + bu + ' : casse une barre !'; return; }
          if (s.d < bd) { s.msg = 'Pas assez de barres pour en retirer ' + bd + ' : casse une plaque !'; return; }
          if (s.c < bc) { s.msg = 'Pas assez de plaques.'; return; }
          s.c -= bc; s.d -= bd; s.u -= bu;
        } else { s.c += bc; s.d += bd; s.u += bu; if (s.u >= 10 || s.d >= 10) s.msg = 'Une colonne a 10 éléments ou plus : fais un échange !'; }
        s.done = true;
      }
    },
    say: function (s) { return words(s.c * 100 + s.d * 10 + s.u); }
  });

  /* ======================================================================= array: multiplication rectangle (area model) */
  def('array', {
    init: function (p) { return { r: p.r, c: p.c }; },
    view: function (s, p) {
      var cs = Math.max(8, Math.min(22, Math.floor(560 / Math.max(s.c, 1)))), W = s.c * cs + 40, H = s.r * cs + 40, g = '';
      var rt = p.split ? Math.floor(s.r / 10) * 10 : 0, ct = p.split ? Math.floor(s.c / 10) * 10 : 0;
      var zoneCol = function (i, j) { if (!p.split) return '#2563eb'; var a = i < rt, bb = j < ct; return a && bb ? '#16a34a' : a || bb ? '#dc2626' : '#2563eb'; };
      for (var i = 0; i < s.r; i++) for (var j = 0; j < s.c; j++) g += '<rect x="' + (30 + j * cs) + '" y="' + (30 + i * cs) + '" width="' + (cs - 2) + '" height="' + (cs - 2) + '" rx="2" fill="' + zoneCol(i, j) + '" opacity=".75"/>';
      g += '<text x="' + (30 + s.c * cs / 2) + '" y="20" text-anchor="middle" font-size="14" fill="currentColor">' + s.c + '</text><text x="14" y="' + (30 + s.r * cs / 2) + '" text-anchor="middle" font-size="14" fill="currentColor">' + s.r + '</text>';
      if (p.split && ct && ct < s.c) g += '<line x1="' + (30 + ct * cs - 1) + '" y1="26" x2="' + (30 + ct * cs - 1) + '" y2="' + (34 + s.r * cs) + '" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"/>';
      if (p.split && rt && rt < s.r) g += '<line x1="26" y1="' + (30 + rt * cs - 1) + '" x2="' + (34 + s.c * cs) + '" y2="' + (30 + rt * cs - 1) + '" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"/>';
      var h = svg(W, H, g, s.r + ' rangées de ' + s.c);
      h += row(step('r', 'rangées', s.r) + step('c', 'colonnes', s.c) + b('say', '🔊', '', 'sm', 'Écouter'));
      h += '<p class="vz-big">' + s.r + ' × ' + s.c + ' = ' + nf(s.r * s.c) + '</p>';
      if (p.split) {
        var ru = s.r - rt, cu = s.c - ct, pp = [];
        if (rt && ct) pp.push('<span style="color:#16a34a">' + rt + ' × ' + ct + ' = ' + rt * ct + '</span>');
        if (rt && cu) pp.push('<span style="color:#dc2626">' + rt + ' × ' + cu + ' = ' + rt * cu + '</span>');
        if (ru && ct) pp.push('<span style="color:#dc2626">' + ru + ' × ' + ct + ' = ' + ru * ct + '</span>');
        if (ru && cu) pp.push('<span style="color:#2563eb">' + ru + ' × ' + cu + ' = ' + ru * cu + '</span>');
        h += say('On découpe le rectangle en morceaux faciles : ' + pp.join(' ; ') + '. On additionne : <b>' + nf(s.r * s.c) + '</b>.');
      }
      return h;
    },
    act: function (s, a, v, p) { if (a === 'r') s.r = clamp(s.r + (+v), 1, p.maxr || 20); if (a === 'c') s.c = clamp(s.c + (+v), 1, p.maxc || 30); },
    say: function (s) { return s.r + ' fois ' + s.c + ' égale ' + words(s.r * s.c); }
  });

  /* ======================================================================= share: division as packing into groups */
  def('share', {
    init: function (p) { return { n: p.n, d: p.d }; },
    view: function (s) {
      var q = Math.floor(s.n / s.d), r = s.n % s.d, h = '<div class="vz-share">';
      for (var i = 0; i < q; i++) { h += '<span class="vz-pack">'; for (var j = 0; j < s.d; j++) h += '<i class="vz-dot"></i>'; h += '<small>' + (i + 1) + '</small></span>'; }
      if (r) { h += '<span class="vz-pack rest">'; for (j = 0; j < r; j++) h += '<i class="vz-dot grey"></i>'; h += '<small>reste</small></span>'; }
      h += '</div>' + row(step('n', 'objets', s.n) + step('d', 'par paquet', s.d) + b('say', '🔊', '', 'sm', 'Écouter'));
      h += '<p class="vz-big">' + s.n + ' = ' + s.d + ' × <span style="color:#2563eb">' + q + '</span> + <span style="color:#dc2626">' + r + '</span></p>';
      return h + say('<span style="color:#2563eb">' + q + ' paquets</span> de ' + s.d + ', il reste <span style="color:#dc2626">' + r + '</span>. Le reste est plus petit que ' + s.d + ' : sinon on pourrait faire un paquet de plus.');
    },
    act: function (s, a, v) { if (a === 'n') s.n = clamp(s.n + (+v), 1, 100); if (a === 'd') s.d = clamp(s.d + (+v), 2, 12); },
    say: function (s) { return s.n + ' égale ' + s.d + ' fois ' + Math.floor(s.n / s.d) + ' plus ' + (s.n % s.d); }
  });

  /* ======================================================================= hundred: multiples on a 1-100 grid */
  def('hundred', {
    init: function (p) { return { k: p.k || 3, sel: null }; },
    view: function (s) {
      var h = '<div class="vz-100">';
      for (var i = 1; i <= 100; i++) h += '<button type="button" class="vz-c' + (i % s.k === 0 ? ' on' : '') + (s.sel === i ? ' sel' : '') + '" data-vz="pick" data-vz-v="' + i + '">' + i + '</button>';
      h += '</div>' + row(step('k', 'multiples de', s.k));
      if (s.sel) {
        var n = s.sel, sum = String(n).split('').reduce(function (a, c) { return a + (+c); }, 0);
        h += say(n % s.k === 0 ? '<b>' + n + ' = ' + s.k + ' × ' + n / s.k + '</b> : ' + n + ' est un multiple de ' + s.k + '.' : n + ' n’est pas un multiple de ' + s.k + ' : ' + n + ' = ' + s.k + ' × ' + Math.floor(n / s.k) + ' + ' + n % s.k + '.');
        if (s.k === 3 || s.k === 9) h += info('Astuce : somme des chiffres de ' + n + ' = ' + sum + (sum % s.k === 0 ? ', multiple de ' + s.k + ' ✔' : ', pas un multiple de ' + s.k));
      } else h += info('Touche un nombre pour savoir s’il est dans la table de ' + s.k + '. Regarde les motifs que forment les cases colorées.');
      return h;
    },
    act: function (s, a, v) { if (a === 'k') s.k = clamp(s.k + (+v), 2, 10); if (a === 'pick') s.sel = +v; }
  });

  /* ======================================================================= steps: written calculation, one step at a time */
  var PLACES = { '-3': 'millièmes', '-2': 'centièmes', '-1': 'dixièmes', 0: 'unités', 1: 'dizaines', 2: 'centaines', 3: 'milliers', 4: 'dizaines de mille', 5: 'centaines de mille', 6: 'millions' };
  var parseD = function (x) { var s = String(x).replace(',', '.'), d = (s.split('.')[1] || '').length; return { v: Math.round(parseFloat(s) * Math.pow(10, d)), d: d }; };
  function buildSteps(p) {
    var st = [], a, bb, i;
    if (p.op === 'add' || p.op === 'sub') {
      var A = parseD(p.a), Bv = parseD(p.b), d = Math.max(A.d, Bv.d);
      a = A.v * Math.pow(10, d - A.d); bb = Bv.v * Math.pow(10, d - Bv.d);
      var res = p.op === 'add' ? a + bb : a - bb, n = Math.max(String(a).length, String(res).length), carry = 0, digits = [];
      for (i = 0; i < n; i++) {
        var da = Math.floor(a / Math.pow(10, i)) % 10, db = Math.floor(bb / Math.pow(10, i)) % 10, place = PLACES[i - d] || ('rang ' + i), txt;
        if (p.op === 'add') { var t = da + db + carry; txt = 'Colonne des ' + place + ' : ' + da + ' + ' + db + (carry ? ' + ' + carry + ' (retenue)' : '') + ' = ' + t + (t >= 10 ? ' → j’écris ' + (t % 10) + ' et je retiens 1.' : ' → j’écris ' + t + '.'); digits.push(t % 10); carry = t >= 10 ? 1 : 0; }
        else { var top = da, need = db + carry; if (top < need) { txt = 'Colonne des ' + place + ' : ' + top + ' est plus petit que ' + need + '. J’ajoute 10 en haut : ' + (top + 10) + ' − ' + need + ' = ' + (top + 10 - need) + '. En échange, j’ajoute 1 (la retenue) en bas dans la colonne suivante.'; digits.push(top + 10 - need); carry = 1; } else { txt = 'Colonne des ' + place + ' : ' + top + ' − ' + need + ' = ' + (top - need) + '.'; digits.push(top - need); carry = 0; } }
        if (i === n - 1 && digits[i] === 0 && n > 1 && p.op === 'add') txt = 'Plus rien à ajouter.';
        st.push({ txt: txt, col: i - d });
      }
      return { kind: 'col', a: a, b: bb, d: d, res: res, n: n, steps: st, sign: p.op === 'add' ? '+' : '−' };
    }
    if (p.op === 'mul') {
      a = p.a; bb = p.b; var bs = String(bb), parts = [];
      for (i = 0; i < bs.length; i++) {
        var dg = +bs[bs.length - 1 - i], pw = Math.pow(10, i), pr = a * dg * pw, nm = ['unités', 'dizaines', 'centaines'][i];
        if (dg === 0) st.push({ txt: 'Chiffre des ' + nm + ' : 0. ' + nf(a) + ' × 0 = 0 : je passe cette ligne (attention au décalage pour la suivante).', line: null });
        else st.push({ txt: 'Chiffre des ' + nm + ' : ' + dg + '. ' + nf(a) + ' × ' + dg + (i ? ' ' + nm : '') + ' = ' + nf(pr) + (i ? ' (j’écris ' + (i === 1 ? 'un 0' : i + ' zéros') + ' à droite, puis ' + nf(a) + ' × ' + dg + ')' : '') + '.', line: pr });
        parts.push(pr);
      }
      st.push({ txt: 'J’additionne les lignes : ' + parts.filter(function (x) { return x; }).map(nf).join(' + ') + ' = ' + nf(a * bb) + '.', line: 'sum' });
      return { kind: 'mul', a: a, b: bb, res: a * bb, steps: st };
    }
    /* division */
    a = p.a; bb = p.b; var ds = String(a), cur = 0, q = '', started = false, out = [];
    for (i = 0; i < ds.length; i++) {
      cur = cur * 10 + (+ds[i]);
      if (!started && cur < bb && i < ds.length - 1) { out.push('Dans ' + cur + ', combien de fois ' + bb + ' ? Ça ne va pas : je prends un chiffre de plus.'); continue; }
      started = true;
      var qd = Math.floor(cur / bb), r = cur - qd * bb;
      out.push('Dans <b>' + cur + '</b>, combien de fois ' + bb + ' ? <b style="color:#2563eb">' + qd + ' fois</b> (' + qd + ' × ' + bb + ' = ' + qd * bb + '). Il reste ' + r + '.' + (i < ds.length - 1 ? ' J’abaisse le ' + ds[i + 1] + '.' : ''));
      q += qd; cur = r;
    }
    out.push('Quotient <b>' + nf(+q) + '</b>, reste <b>' + cur + '</b>. Vérification : ' + bb + ' × ' + nf(+q) + ' + ' + cur + ' = ' + nf(a) + ' ✔');
    return { kind: 'div', a: a, b: bb, q: +q, r: cur, steps: out.map(function (t) { return { txt: t }; }) };
  }
  def('steps', {
    init: function () { return { i: 0 }; },
    view: function (s, p) {
      var S = buildSteps(p), k = s.i, h = '';
      if (S.kind === 'col') {
        var n = S.n + 1, cell = function (x, i, show, cls) { var pos = i - S.d; return '<td class="' + (cls || '') + '" style="color:' + rankColor(pos) + '">' + (show ? x : '') + (pos === 0 && S.d ? '<span class="vz-comma">,</span>' : '') + '</td>'; };
        var line = function (v, show, lead) { var t = '<tr><td class="op">' + (lead || '') + '</td>'; for (var i = n - 1; i >= 0; i--) { var dg = Math.floor(v / Math.pow(10, i)) % 10, has = v >= Math.pow(10, i) || i <= S.d; t += cell(dg, i, has && show(i)); } return t + '</tr>'; };
        h += '<div class="vz-tw"><table class="vz-col"><tbody>' + line(S.a, function () { return true; }) + line(S.b, function () { return true; }, S.sign) +
          '<tr class="bar"><td colspan="' + (n + 1) + '"></td></tr>' + line(S.res, function (i) { return i < k; }) + '</tbody></table></div>';
      } else if (S.kind === 'mul') {
        h += '<div class="vz-tw"><table class="vz-col"><tbody><tr><td class="op"></td><td>' + nf(S.a) + '</td></tr><tr><td class="op">×</td><td>' + nf(S.b) + '</td></tr><tr class="bar"><td colspan="2"></td></tr>';
        S.steps.slice(0, k).forEach(function (x) { if (x.line === 'sum') h += '<tr class="bar"><td colspan="2"></td></tr><tr><td class="op">=</td><td><b>' + nf(S.res) + '</b></td></tr>'; else if (x.line !== null) h += '<tr><td class="op"></td><td>' + nf(x.line) + '</td></tr>'; });
        h += '</tbody></table></div>';
      } else {
        var tbl = ''; for (var m = 1; m <= 9; m++) tbl += '<span>' + m + ' × ' + S.b + ' = <b>' + m * S.b + '</b></span>';
        h += '<div class="vz-div"><div class="vz-col"><b>' + nf(S.a) + '</b> ÷ <b>' + S.b + '</b><br>Quotient : <b style="color:#2563eb">' + (k >= S.steps.length ? nf(S.q) : '…') + '</b></div><div class="vz-mult"><small>Table de ' + S.b + ' (aide)</small>' + tbl + '</div></div>';
      }
      h += '<ol class="vz-steps">' + S.steps.slice(0, k).map(function (x) { return '<li>' + x.txt + '</li>'; }).join('') + '</ol>';
      h += row((k < S.steps.length ? b('next', 'Étape suivante ▶', '', 'ok') : ok('Calcul terminé.')) + b('reset', '↺ Recommencer', '', 'alt') + (k ? b('say', '🔊', '', 'sm', 'Écouter l’étape') : ''));
      return h;
    },
    act: function (s, a, v, p) { var n = buildSteps(p).steps.length; if (a === 'next') s.i = Math.min(n, s.i + 1); if (a === 'reset') s.i = 0; },
    say: function (s, p) { var S = buildSteps(p), t = S.steps[Math.max(0, s.i - 1)]; return t ? t.txt.replace(/<[^>]+>/g, '') : ''; }
  });

  /* ======================================================================= strat: mental-calculation strategies */
  def('strat', {
    init: function (p) { return { n: p.n || 48, k: p.k || 5 }; },
    view: function (s) {
      var n = s.n, k = s.k, lines;
      if (k === 5) lines = [n + ' × 10 = ' + nf(n * 10), nf(n * 10) + ' ÷ 2 = <b>' + nf(n * 5) + '</b>'];
      else if (k === 50) lines = [n + ' × 100 = ' + nf(n * 100), nf(n * 100) + ' ÷ 2 = <b>' + nf(n * 50) + '</b>'];
      else if (k === 25) lines = [n + ' × 100 = ' + nf(n * 100), nf(n * 100) + ' ÷ 4 = <b>' + nf(n * 25) + '</b>'];
      else if (k === 99) lines = [n + ' × 100 = ' + nf(n * 100), nf(n * 100) + ' − ' + n + ' = <b>' + nf(n * 99) + '</b>'];
      else lines = [n + ' × 10 = ' + nf(n * 10), nf(n * 10) + ' + ' + n + ' = <b>' + nf(n * 11) + '</b>'];
      var h = row([5, 50, 25, 99, 11].map(function (x) { return b('k', '× ' + x, x, x === k ? 'ok' : 'alt'); }).join('')) + row(step('n', 'nombre', n));
      h += '<p class="vz-big">' + n + ' × ' + k + ' = ?</p><ol class="vz-steps">' + lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ol>';
      return h + info({ 5: '× 5, c’est la moitié de × 10.', 50: '× 50, c’est la moitié de × 100.', 25: '× 25, c’est le quart de × 100.', 99: '× 99, c’est × 100 moins une fois le nombre.', 11: '× 11, c’est × 10 plus une fois le nombre.' }[k]);
    },
    act: function (s, a, v) { if (a === 'k') s.k = +v; if (a === 'n') s.n = clamp(s.n + (+v) * (s.k === 25 ? 4 : 2), 2, 200); }
  });

  /* ======================================================================= barm: bar model for word problems */
  def('barm', {
    init: function () { return { i: 0 }; },
    view: function (s, p) {
      var tot = p.segs.reduce(function (a, x) { return a + x[1]; }, 0), W = 620, X = 10, g = '', COLS = ['#2563eb', '#dc2626', '#16a34a', '#f59e0b', '#7c3aed'];
      p.segs.forEach(function (x, i) { var w = x[1] / tot * (W - 20), shown = !x[2] || s.i > i; g += '<rect x="' + X + '" y="30" width="' + w + '" height="44" fill="' + COLS[i % 5] + '" opacity=".8" stroke="#fff" stroke-width="2"/><text x="' + (X + w / 2) + '" y="57" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">' + (shown ? nf(x[1]) : '?') + '</text><text x="' + (X + w / 2) + '" y="92" text-anchor="middle" font-size="12" fill="currentColor">' + esc(x[0]) + '</text>'; X += w; });
      g += '<path d="M10 20 v-8 h' + (W - 20) + ' v8" fill="none" stroke="currentColor"/><text x="' + W / 2 + '" y="10" text-anchor="middle" font-size="13" fill="currentColor">' + esc(p.total) + '</text>';
      var h = svg(W, 100, g, 'Schéma en barre') + '<ol class="vz-steps">' + p.steps.slice(0, s.i).map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ol>';
      return h + row((s.i < p.steps.length ? b('next', 'Étape suivante ▶', '', 'ok') : ok('Problème résolu.')) + b('reset', '↺ Recommencer', '', 'alt'));
    },
    act: function (s, a, v, p) { if (a === 'next') s.i = Math.min(p.steps.length, s.i + 1); if (a === 'reset') s.i = 0; }
  });

  /* ======================================================================= frac: fraction bars, comparison, equivalence, fraction of a quantity */
  function fracBars(num, den, color, label, ofv) {
    var nb = Math.max(1, Math.ceil(num / den)), W = 600, h = '', y = 6;
    for (var k = 0; k < nb; k++) {
      var g = '';
      for (var i = 0; i < den; i++) { var idx = k * den + i, w = (W - 20) / den; g += '<rect x="' + (10 + i * w) + '" y="4" width="' + w + '" height="40" fill="' + (idx < num ? color : 'transparent') + '" fill-opacity=".8" stroke="currentColor" stroke-width="1.5"/>' + (ofv !== undefined ? '<text x="' + (10 + i * w + w / 2) + '" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">' + nf(ofv / den) + '</text>' : ''); }
      h += svg(W, 48, g, label + (nb > 1 ? ', unité ' + (k + 1) : ''));
      y += 48;
    }
    return '<div class="vz-fb"><small>' + label + '</small>' + h + '</div>';
  }
  var fdec = function (n, d) { var x = n / d, t = d; while (t % 2 === 0) t /= 2; while (t % 5 === 0) t /= 5; return t === 1 ? nf(x) : '≈ ' + nf(Math.round(x * 100) / 100); };
  def('frac', {
    init: function (p) { return { n: p.num, d: p.den, n2: p.compare ? p.compare.num : 0, d2: p.compare ? p.compare.den : 0, k: 2 }; },
    view: function (s, p) {
      var h = fracBars(s.n, s.d, '#2563eb', s.n + '/' + s.d, p.of);
      h += row(step('n', 'numérateur', s.n, 'le numérateur') + step('d', 'dénominateur', s.d, 'le dénominateur') + b('say', '🔊', '', 'sm', 'Écouter'));
      h += '<p class="vz-big"><span class="vz-fr"><span>' + s.n + '</span><span>' + s.d + '</span></span> ' + (s.n > s.d && s.n % s.d ? '= ' + Math.floor(s.n / s.d) + ' + ' + (s.n % s.d) + '/' + s.d + ' ' : s.n % s.d === 0 ? '= ' + s.n / s.d + ' ' : '') + '= ' + fdec(s.n, s.d) + '</p>';
      h += say('On partage l’unité en <b>' + s.d + '</b> parts égales et on en prend <b>' + s.n + '</b> : ' + esc(fracWords(s.n, s.d)) + '.');
      if (p.of !== undefined) h += say('Chaque part vaut ' + nf(p.of) + ' ÷ ' + s.d + ' = <b>' + nf(p.of / s.d) + '</b>. ' + s.n + ' parts : ' + nf(p.of / s.d) + ' × ' + s.n + ' = <b>' + nf(p.of / s.d * s.n) + '</b>.');
      if (p.compare) {
        h += fracBars(s.n2, s.d2, '#dc2626', s.n2 + '/' + s.d2) + row(step('n2', 'numérateur', s.n2, 'le second numérateur') + step('d2', 'dénominateur', s.d2, 'le second dénominateur'));
        var x1 = s.n / s.d, x2 = s.n2 / s.d2, sign = Math.abs(x1 - x2) < 1e-9 ? '=' : x1 > x2 ? '>' : '<';
        h += '<p class="vz-big"><span style="color:#2563eb">' + s.n + '/' + s.d + '</span> ' + sign + ' <span style="color:#dc2626">' + s.n2 + '/' + s.d2 + '</span></p>' + info('Compare la longueur coloriée des deux bandes.');
      }
      if (p.equiv) {
        h += fracBars(s.n * s.k, s.d * s.k, '#16a34a', (s.n * s.k) + '/' + (s.d * s.k)) + row(step('k', 'je découpe chaque part en', s.k));
        h += '<p class="vz-big">' + s.n + '/' + s.d + ' = <span style="color:#16a34a">' + s.n * s.k + '/' + s.d * s.k + '</span></p>' + info('Même longueur coloriée : les fractions sont égales. On a multiplié le haut et le bas par ' + s.k + '.');
      }
      return h;
    },
    act: function (s, a, v, p) {
      var mx = p.max || 3;
      if (a === 'n') s.n = clamp(s.n + (+v), 0, s.d * mx); if (a === 'd') { s.d = clamp(s.d + (+v), 1, 12); s.n = Math.min(s.n, s.d * mx); }
      if (a === 'n2') s.n2 = clamp(s.n2 + (+v), 0, s.d2 * mx); if (a === 'd2') { s.d2 = clamp(s.d2 + (+v), 1, 12); s.n2 = Math.min(s.n2, s.d2 * mx); }
      if (a === 'k') s.k = clamp(s.k + (+v), 1, 6);
    },
    say: function (s) { return fracWords(s.n, s.d); }
  });

  /* ======================================================================= grid100: hundredths, percentages, decimal products */
  def('grid100', {
    init: function (p) { var on = []; for (var i = 0; i < 100; i++) on.push(i < (p.cells || 0)); return { on: on, a: p.a || 3, b: p.b || 4 }; },
    view: function (s, p) {
      var h = '<div class="vz-g100">';
      if (p.mode === 'mul') {
        for (var r = 0; r < 10; r++) for (var c = 0; c < 10; c++) { var inA = r < s.a, inB = c < s.b; h += '<i class="vz-q' + (inA && inB ? ' both' : inA ? ' ra' : inB ? ' cb' : '') + '"></i>'; }
        h += '</div>' + row(step('a', 'dixièmes (lignes)', '0,' + s.a) + step('b', 'dixièmes (colonnes)', '0,' + s.b));
        return h + '<p class="vz-big">0,' + s.a + ' × 0,' + s.b + ' = ' + (s.a * s.b) + ' carreaux sur 100 = ' + nf(s.a * s.b / 100) + '</p>' + info('Le carré entier vaut 1. Une ligne vaut 0,1. Le croisement violet est le produit.');
      }
      for (var i = 0; i < 100; i++) { var col = Math.floor(i / 10), rw = i % 10; h += '<button type="button" class="vz-q' + (s.on[col * 10 + rw] ? ' on' : '') + '" style="grid-column:' + (col + 1) + ';grid-row:' + (rw + 1) + '" data-vz="t" data-vz-v="' + (col * 10 + rw) + '" aria-label="carreau"></button>'; }
      var n = s.on.filter(Boolean).length;
      h += '</div>' + row(b('col', '+ 1 colonne (+ 0,1)', 1) + b('col', '− 1 colonne', -1, 'alt') + b('clr', 'Effacer', '', 'alt') + b('say', '🔊', '', 'sm', 'Écouter'));
      return h + '<p class="vz-big">' + n + '/100 = ' + nf(n / 100) + ' = ' + n + ' %</p>' + say(Math.floor(n / 10) + ' dixième' + (Math.floor(n / 10) > 1 ? 's' : '') + ' et ' + n % 10 + ' centième' + (n % 10 > 1 ? 's' : '') + ' (une colonne = un dixième = 10 centièmes).');
    },
    act: function (s, a, v) {
      if (a === 't') s.on[+v] = !s.on[+v];
      if (a === 'clr') s.on = s.on.map(function () { return false; });
      if (a === 'col') { var n = s.on.filter(Boolean).length, t = clamp(Math.round((n + 10 * (+v)) / 10) * 10, 0, 100); s.on = s.on.map(function (x, i) { return i < t; }); }
      if (a === 'a') s.a = clamp(s.a + (+v), 0, 10); if (a === 'b') s.b = clamp(s.b + (+v), 0, 10);
    },
    say: function (s) { var n = s.on.filter(Boolean).length; return words(n) + ' centièmes'; }
  });

  /* ======================================================================= area: rectangle (or right triangle) on a grid */
  def('area', {
    init: function (p) { return { L: p.L, l: p.l, show: 'aire' }; },
    view: function (s, p) {
      var cs = 34, W = s.L * cs + 60, H = s.l * cs + 60, g = '', x0 = 30, y0 = 30;
      for (var i = 0; i < s.l; i++) for (var j = 0; j < s.L; j++) { var inTri = !p.tri || j / s.L + i / s.l <= 1 - 1e-9 || (j + 1) / s.L + (i + 1) / s.l <= 1; g += '<rect x="' + (x0 + j * cs) + '" y="' + (y0 + i * cs) + '" width="' + cs + '" height="' + cs + '" fill="' + (s.show === 'aire' && !p.tri ? 'rgba(37,99,235,.35)' : 'none') + '" stroke="currentColor" stroke-opacity=".35"/>'; }
      if (p.tri) g += '<path d="M' + x0 + ' ' + y0 + ' H' + (x0 + s.L * cs) + ' L' + x0 + ' ' + (y0 + s.l * cs) + ' Z" fill="rgba(22,163,74,.45)" stroke="#16a34a" stroke-width="3"/>';
      if (s.show === 'per') g += '<rect x="' + x0 + '" y="' + y0 + '" width="' + s.L * cs + '" height="' + s.l * cs + '" fill="none" stroke="#dc2626" stroke-width="5"/>';
      g += '<text x="' + (x0 + s.L * cs / 2) + '" y="20" text-anchor="middle" font-size="14" fill="currentColor">' + s.L + ' cm</text><text x="12" y="' + (y0 + s.l * cs / 2) + '" font-size="14" fill="currentColor">' + s.l + '</text>';
      var h = svg(W, H, g, 'Rectangle de ' + s.L + ' sur ' + s.l) + row(step('L', 'longueur', s.L) + step('l', 'largeur', s.l));
      h += row(b('show', '🟦 Aire (je recouvre)', 'aire', s.show === 'aire' ? 'ok' : 'alt') + b('show', '🟥 Périmètre (je fais le tour)', 'per', s.show === 'per' ? 'ok' : 'alt'));
      if (p.tri) return h + '<p class="vz-big">Aire du triangle = ' + s.L + ' × ' + s.l + ' ÷ 2 = ' + nf(s.L * s.l / 2) + ' cm²</p>' + info('Le triangle vert est la moitié du rectangle.');
      return h + (s.show === 'aire' ? '<p class="vz-big">Aire = ' + s.L + ' × ' + s.l + ' = ' + s.L * s.l + ' cm²</p>' + say(s.l + ' rangées de ' + s.L + ' carreaux de 1 cm².') : '<p class="vz-big">Périmètre = ' + s.L + ' + ' + s.l + ' + ' + s.L + ' + ' + s.l + ' = ' + 2 * (s.L + s.l) + ' cm</p>' + say('Je fais le tour : 2 longueurs et 2 largeurs.'));
    },
    act: function (s, a, v) { if (a === 'L') s.L = clamp(s.L + (+v), 1, 14); if (a === 'l') s.l = clamp(s.l + (+v), 1, 9); if (a === 'show') s.show = v; }
  });

  /* ======================================================================= draw: build any grid figure, area and perimeter counted */
  def('draw', {
    init: function (p) { var on = {}; (p.cells || []).forEach(function (c) { on[c[0] + ',' + c[1]] = 1; }); return { on: on }; },
    view: function (s, p) {
      var w = p.w || 10, hh = p.h || 7, h = '<div class="vz-draw" style="grid-template-columns:repeat(' + w + ',1fr)">', area = 0, per = 0;
      for (var y = 0; y < hh; y++) for (var x = 0; x < w; x++) { var k = x + ',' + y, on = !!s.on[k]; if (on) { area++; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { if (!s.on[(x + d[0]) + ',' + (y + d[1])]) per++; }); } h += '<button type="button" class="vz-q' + (on ? ' on' : '') + '" data-vz="t" data-vz-v="' + k + '" aria-label="carreau ' + (x + 1) + ', ' + (y + 1) + '"></button>'; }
      h += '</div>' + row(b('clr', 'Effacer', '', 'alt') + b('ex', 'Exemple : salle en L', '', 'alt'));
      return h + '<p class="vz-big">Aire : ' + area + ' carreaux · Périmètre : ' + per + ' côtés de carreau</p>' + info('Touche les carreaux pour dessiner une figure. Deux figures peuvent avoir la même aire et des périmètres différents !');
    },
    act: function (s, a, v) {
      if (a === 't') { if (s.on[v]) delete s.on[v]; else s.on[v] = 1; }
      if (a === 'clr') s.on = {};
      if (a === 'ex') { s.on = {}; for (var x = 0; x < 8; x++) for (var y = 0; y < 6; y++) if (!(x >= 5 && y < 2)) s.on[x + ',' + y] = 1; }
    }
  });

  /* ======================================================================= units: conversion table */
  var UNITS = { length: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], mass: ['t', '(100 kg)', '(10 kg)', 'kg', 'hg', 'dag', 'g'], cap: ['hL', 'daL', 'L', 'dL', 'cL', 'mL'] };
  def('units', {
    init: function (p) { var u = UNITS[p.kind], i = u.indexOf(p.unit); return { N: Math.round(p.value * Math.pow(10, u.length - 1 - i)), t: i }; },
    view: function (s, p) {
      var u = UNITS[p.kind], n = u.length, h = '<div class="vz-tw"><table class="vz-pv"><thead><tr>' + u.map(function (x, i) { return '<th style="' + (i === s.t ? 'background:rgba(245,158,11,.3)' : '') + '">' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody><tr>';
      /* digits shown: from the highest digit (or the chosen unit, if further left) down to the chosen unit, or further right to the last non-zero digit */
      var hi = String(s.N).length - 1, tpos = n - 1 - s.t, lnz = 0;
      while (lnz < hi && Math.floor(s.N / Math.pow(10, lnz)) % 10 === 0) lnz++;
      var top = Math.max(hi, tpos), bottom = Math.min(tpos, lnz);
      for (var j = 0; j < n; j++) { var pos = n - 1 - j, d = Math.floor(s.N / Math.pow(10, pos)) % 10, show = pos <= top && pos >= bottom; h += '<td><span class="vz-dig" style="color:' + rankColor(pos - tpos) + '">' + (show ? d : '') + '</span>' + (j === s.t ? '<span class="vz-comma">,</span>' : '') + '</td>'; }
      h += '</tr></tbody></table></div>';
      var val = s.N / Math.pow(10, n - 1 - s.t);
      h += row(b('t', '◀ unité plus grande', -1, 'alt') + '<span class="vz-big">' + nf(val) + ' ' + esc(u[s.t].replace(/[()]/g, '')) + '</span>' + b('t', 'unité plus petite ▶', 1, 'alt'));
      return h + info('Le chiffre des unités se place dans la colonne de l’unité choisie (surlignée) ; la virgule se place juste après. On complète par des zéros si besoin.');
    },
    act: function (s, a, v, p) { var u = UNITS[p.kind]; if (a === 't') { var nt = clamp(s.t + (+v), 0, u.length - 1); if (u[nt].charAt(0) === '(') nt = clamp(nt + (+v), 0, u.length - 1); if (u[nt].charAt(0) === '(') nt = clamp(nt + (+v), 0, u.length - 1); s.t = nt; } }
  });

  /* ======================================================================= money: pay with rand notes and coins */
  var COINS = [20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 10];
  var cname = function (c) { return c >= 100 ? 'R' + c / 100 : c + ' c'; };
  /* p.cur === 'eur': euro notes and coins (CE1, CE2) instead of rands; notes from 5 €. */
  var ECOINS = [5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2, 1];
  var ename = function (c) { return c >= 100 ? c / 100 + ' €' : c + ' c'; };
  def('money', {
    init: function () { return { got: [] }; },
    view: function (s, p) {
      var eur = p.cur === 'eur', CS = eur ? ECOINS : COINS, nm = eur ? ename : cname, U = eur ? ' €' : ' R', note = function (c) { return c >= (eur ? 500 : 1000); };
      var target = Math.round((p.pay ? p.pay - p.price : p.price) * 100), tot = s.got.reduce(function (a, x) { return a + x; }, 0);
      var h = '<p class="vz-big">' + (p.pay ? 'Rends la monnaie : ' + nf(p.price) + U + ' payés avec ' + nf(p.pay) + U : 'Paie exactement ' + nf(p.price) + U) + '</p>';
      h += '<div class="vz-coins">' + CS.map(function (c) { return b('add', nm(c), c, note(c) ? 'note' : 'coin', 'Ajouter ' + nm(c)); }).join('') + '</div>';
      h += '<div class="vz-purse">' + (s.got.length ? s.got.map(function (c) { return '<span class="vz-m ' + (note(c) ? 'note' : 'coin') + '">' + nm(c) + '</span>'; }).join('') : '<small>Touche les billets et les pièces.</small>') + '</div>';
      h += row(b('undo', '↩ Retirer la dernière', '', 'alt') + b('clr', 'Vider', '', 'alt'));
      var diff = target - tot;
      return h + '<p class="vz-big">Total : ' + nf(tot / 100) + U + '</p>' + (diff === 0 ? ok('Exactement ' + nf(target / 100) + U + ' ! Bravo.') : diff > 0 ? info('Il manque encore ' + nf(diff / 100) + U + '.') : info('Trop : ' + nf(-diff / 100) + U + ' de plus que nécessaire.'));
    },
    act: function (s, a, v) { if (a === 'add' && s.got.length < 30) s.got.push(+v); if (a === 'undo') s.got.pop(); if (a === 'clr') s.got = []; }
  });

  /* ======================================================================= prop: proportionality (price per item, scale) */
  def('prop', {
    init: function (p) { return { n: p.n }; },
    view: function (s, p) {
      var k = p.k, cols = [1, 2, 3, 5, 10].filter(function (x) { return x !== s.n; }).concat([s.n]).sort(function (a, c) { return a - c; });
      var h = '<div class="vz-tw"><table class="vz-pv"><tbody><tr><th>' + esc(p.a) + '</th>' + cols.map(function (x) { return '<td' + (x === s.n ? ' class="hl"' : '') + '>' + nf(x) + '</td>'; }).join('') + '</tr><tr><th>' + esc(p.b) + '</th>' + cols.map(function (x) { return '<td' + (x === s.n ? ' class="hl"' : '') + '>' + nf(x * k) + '</td>'; }).join('') + '</tr></tbody></table></div>';
      var bars = ''; for (var i = 0; i < Math.min(s.n, 20); i++) bars += '<span class="vz-unit">' + nf(k) + '</span>';
      h += '<div class="vz-units">' + bars + '</div>' + row(step('n', p.a, s.n));
      return h + '<p class="vz-big">' + nf(s.n) + ' × ' + nf(k) + ' = ' + nf(s.n * k) + ' ' + esc(p.unit || '') + '</p>' + say('Pour 1 : ' + nf(k) + ' ' + esc(p.unit || '') + '. On multiplie toujours par le même nombre (' + nf(k) + ') : c’est le coefficient de proportionnalité.');
    },
    act: function (s, a, v) { if (a === 'n') s.n = clamp(s.n + (+v), 0, 30); }
  });

  /* ======================================================================= pct: percentages on a 100-square */
  def('pct', {
    init: function (p) { return { pc: p.pct }; },
    view: function (s, p) {
      var h = '<div class="vz-g100 small">'; for (var i = 0; i < 100; i++) h += '<i class="vz-q' + (i < s.pc ? ' on' : '') + '"></i>'; h += '</div>';
      h += row([10, 25, 50, 75].map(function (x) { return b('set', x + ' %', x, x === s.pc ? 'ok' : 'alt'); }).join('') + step('pc', '%', s.pc, 'le pourcentage'));
      var val = p.total * s.pc / 100;
      h += '<p class="vz-big">' + s.pc + ' % de ' + nf(p.total) + ' = ' + nf(val) + '</p>' + say(s.pc + ' carreaux sur 100. ' + (s.pc === 50 ? 'C’est la moitié.' : s.pc === 25 ? 'C’est le quart.' : s.pc === 10 ? 'C’est le dixième : on divise par 10.' : s.pc === 75 ? 'Ce sont les trois quarts.' : ''));
      if (p.discount) h += info('Prix soldé : ' + nf(p.total) + ' − ' + nf(val) + ' = <b>' + nf(p.total - val) + ' R</b>.');
      return h;
    },
    act: function (s, a, v) { if (a === 'set') s.pc = +v; if (a === 'pc') s.pc = clamp(s.pc + 5 * (+v), 0, 100); }
  });

  /* ======================================================================= recipe: scale a recipe */
  def('recipe', {
    init: function (p) { return { n: p.base }; },
    view: function (s, p) {
      var h = '<div class="vz-tw"><table class="vz-pv"><thead><tr><th>Ingrédient</th><th>Pour ' + p.base + '</th><th>Pour 1</th><th class="hl">Pour ' + s.n + '</th></tr></thead><tbody>';
      p.items.forEach(function (it) { h += '<tr><td>' + esc(it[0]) + '</td><td>' + nf(it[1]) + '</td><td>' + nf(round6(it[1] / p.base)) + '</td><td class="hl"><b>' + nf(round6(it[1] / p.base * s.n)) + '</b></td></tr>'; });
      h += '</tbody></table></div>' + row(step('n', 'personnes', s.n));
      var faces = ''; for (var i = 0; i < s.n; i++) faces += '🙂'; h += '<p class="vz-big">' + faces + '</p>';
      return h + say('Pour ' + s.n + ' personnes, on multiplie les quantités pour 1 personne par ' + s.n + '.');
    },
    act: function (s, a, v) { if (a === 'n') s.n = clamp(s.n + (+v), 1, 12); }
  });

  /* ======================================================================= sym: axial symmetry on a grid */
  def('sym', {
    init: function (p) { var L = {}; (p.cells || []).forEach(function (c) { L[c] = 1; }); return { L: L, R: {}, mode: 'voir', checked: false }; },
    view: function (s, p) {
      var rows = p.rows || 6, half = p.half || 5, h = '<div class="vz-sym" style="grid-template-columns:repeat(' + half + ',1fr) 6px repeat(' + half + ',1fr)">';
      for (var y = 0; y < rows; y++) {
        for (var x = 0; x < half; x++) h += '<button type="button" class="vz-q' + (s.L[x + ',' + y] ? ' on' : '') + '" data-vz="l" data-vz-v="' + x + ',' + y + '" aria-label="carreau gauche"></button>';
        h += '<i class="vz-axis"></i>';
        for (x = 0; x < half; x++) {
          var mirror = (half - 1 - x) + ',' + y, should = !!s.L[mirror], mine = !!s.R[x + ',' + y], cls = s.mode === 'voir' ? (should ? ' ghost' : '') : (mine ? ' on' : '') + (s.checked ? (mine === should ? '' : ' err') : '');
          h += '<button type="button" class="vz-q' + cls + '" data-vz="r" data-vz-v="' + x + ',' + y + '" aria-label="carreau droit"></button>';
        }
      }
      h += '</div>' + row(b('mode', '👀 Voir le symétrique', 'voir', s.mode === 'voir' ? 'ok' : 'alt') + b('mode', '✏️ À toi de le construire', 'toi', s.mode === 'toi' ? 'ok' : 'alt') + (s.mode === 'toi' ? b('check', 'Vérifier', '', 'warn') : ''));
      if (s.mode === 'toi' && s.checked) { var errs = 0; for (y = 0; y < rows; y++) for (x = 0; x < half; x++) if (!!s.R[x + ',' + y] !== !!s.L[(half - 1 - x) + ',' + y]) errs++; h += errs ? info(errs + ' carreau(x) à corriger (en rouge). Compte les carreaux jusqu’à l’axe : même distance de chaque côté.') : ok('Parfait : ta figure est bien symétrique !'); }
      return h + info('Dessine à gauche. Le symétrique est à la même distance de l’axe, de l’autre côté, comme dans un miroir.');
    },
    act: function (s, a, v) { if (a === 'l') { if (s.L[v]) delete s.L[v]; else s.L[v] = 1; s.checked = false; } if (a === 'r' && s.mode === 'toi') { if (s.R[v]) delete s.R[v]; else s.R[v] = 1; s.checked = false; } if (a === 'mode') { s.mode = v; s.checked = false; } if (a === 'check') s.checked = true; }
  });

  /* ======================================================================= net: is it a net of a cube? */
  var NETS = [
    { c: [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], ok: true, why: 'La croix : 4 faces font le tour, une en haut, une en bas.' },
    { c: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1]], ok: false, why: '6 carrés en ligne : en pliant, deux faces se superposent et il manque le dessus et le dessous.' },
    { c: [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], ok: true, why: 'Une bande de 4 faces, une face en haut à gauche et une en bas à droite.' },
    { c: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], ok: false, why: 'Un rectangle de 2 × 3 : les faces se chevauchent, on ne peut pas fermer la boîte.' },
    { c: [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]], ok: true, why: 'L’escalier 3-3 : c’est l’un des 11 patrons du cube.' },
    { c: [[0, 1], [1, 1], [2, 1], [3, 1], [3, 0], [3, 2]], ok: false, why: 'Les deux faces du bout se retrouvent du même côté : l’une recouvre l’autre.' }
  ];
  def('net', {
    init: function () { return { i: 0, ans: null }; },
    view: function (s) {
      var N = NETS[s.i], g = '';
      N.c.forEach(function (c, j) { g += '<rect x="' + (10 + c[0] * 44) + '" y="' + (10 + c[1] * 44) + '" width="42" height="42" rx="3" fill="' + ['#2563eb', '#dc2626', '#16a34a', '#f59e0b', '#7c3aed', '#0891b2'][j] + '" opacity=".8"/>'; });
      var h = svg(300, 150, g, 'Assemblage numéro ' + (s.i + 1)) + '<p class="vz-big">Assemblage ' + (s.i + 1) + ' sur ' + NETS.length + ' : est-ce un patron de cube ?</p>';
      h += row(b('ans', '✅ Oui', 1, 'ok') + b('ans', '❌ Non', 0, 'bad'));
      if (s.ans !== null) h += (s.ans === (N.ok ? 1 : 0) ? ok('Bonne réponse. ') : info('Pas tout à fait. ')) + say(N.why) + row(b('next', 'Assemblage suivant ▶'));
      return h + info('Astuce : imagine que la face bleue est le fond de la boîte, puis replie les autres une par une.');
    },
    act: function (s, a, v) { if (a === 'ans') s.ans = +v; if (a === 'next') { s.i = (s.i + 1) % NETS.length; s.ans = null; } }
  });

  /* ======================================================================= coord: robot on a grid */
  def('coord', {
    init: function (p) { return { x: p.x || 0, y: p.y || 0, log: [] }; },
    view: function (s, p) {
      var w = p.w || 8, hh = p.h || 6, cs = 46, g = '', T = p.target || [5, 4];
      for (var i = 0; i <= w; i++) g += '<line x1="' + (30 + i * cs) + '" y1="10" x2="' + (30 + i * cs) + '" y2="' + (10 + hh * cs) + '" stroke="currentColor" stroke-opacity=".3"/><text x="' + (30 + i * cs) + '" y="' + (28 + hh * cs) + '" text-anchor="middle" font-size="12" fill="currentColor">' + i + '</text>';
      for (i = 0; i <= hh; i++) g += '<line x1="30" y1="' + (10 + i * cs) + '" x2="' + (30 + w * cs) + '" y2="' + (10 + i * cs) + '" stroke="currentColor" stroke-opacity=".3"/><text x="18" y="' + (14 + (hh - i) * cs) + '" text-anchor="middle" font-size="12" fill="currentColor">' + i + '</text>';
      var X = function (x) { return 30 + x * cs; }, Y = function (y) { return 10 + (hh - y) * cs; };
      g += '<text x="' + X(T[0]) + '" y="' + (Y(T[1]) + 8) + '" text-anchor="middle" font-size="24">⭐</text><text x="' + X(s.x) + '" y="' + (Y(s.y) + 9) + '" text-anchor="middle" font-size="26">🤖</text>';
      var h = svg(w * cs + 50, hh * cs + 40, g, 'Robot en ' + s.x + ' ; ' + s.y);
      h += row(b('mv', '⬅️', '-1,0', '', 'Gauche') + b('mv', '⬆️', '0,1', '', 'Haut') + b('mv', '⬇️', '0,-1', '', 'Bas') + b('mv', '➡️', '1,0', '', 'Droite') + b('reset', '↺', '', 'alt', 'Recommencer'));
      h += '<p class="vz-big">Robot en (' + s.x + ' ; ' + s.y + ')</p>' + (s.x === T[0] && s.y === T[1] ? ok('Étoile atteinte en ' + s.log.length + ' déplacements !') : info('Amène le robot sur l’étoile (' + T[0] + ' ; ' + T[1] + '). Le premier nombre se lit en bas (abscisse), le second sur le côté (ordonnée).'));
      return h + (s.log.length ? say('Programme : ' + s.log.join(', ')) : '');
    },
    act: function (s, a, v, p) { if (a === 'mv') { var d = v.split(',').map(Number), nx = clamp(s.x + d[0], 0, p.w || 8), ny = clamp(s.y + d[1], 0, p.h || 6); if (nx !== s.x || ny !== s.y) s.log.push(d[0] ? (d[0] > 0 ? 'droite' : 'gauche') : (d[1] > 0 ? 'haut' : 'bas')); s.x = nx; s.y = ny; } if (a === 'reset') { s.x = p.x || 0; s.y = p.y || 0; s.log = []; } }
  });

  /* ======================================================================= axes: lines of symmetry of usual shapes */
  var SHAPES = {
    'carré': { d: 'M50 50 H150 V150 H50 Z', ax: [[100, 30, 100, 170], [30, 100, 170, 100], [35, 35, 165, 165], [165, 35, 35, 165]] },
    'rectangle': { d: 'M30 65 H170 V135 H30 Z', ax: [[100, 45, 100, 155], [15, 100, 185, 100]] },
    'losange': { d: 'M100 30 L160 100 L100 170 L40 100 Z', ax: [[100, 20, 100, 180], [25, 100, 175, 100]] },
    'triangle équilatéral': { d: 'M100 35 L165 148 L35 148 Z', ax: [[100, 25, 100, 160], [32, 150, 145, 88], [168, 150, 55, 88]] },
    'cercle': { d: 'M100 40 A60 60 0 1 1 99.9 40 Z', ax: [[100, 25, 100, 175], [25, 100, 175, 100], [47, 47, 153, 153], [153, 47, 47, 153]] },
    'lettre H': { d: 'M60 40 H80 V90 H120 V40 H140 V160 H120 V110 H80 V160 H60 Z', ax: [[100, 25, 100, 175], [40, 100, 160, 100]] },
    'lettre A': { d: 'M100 40 L145 160 H125 L114 128 H86 L75 160 H55 Z', ax: [[100, 25, 100, 175]] }
  };
  def('axes', {
    init: function () { return { sh: 'carré', n: 0 }; },
    view: function (s) {
      var S = SHAPES[s.sh], g = '<path d="' + S.d + '" fill="rgba(37,99,235,.25)" stroke="#2563eb" stroke-width="3"/>';
      S.ax.slice(0, s.n).forEach(function (l) { g += '<line x1="' + l[0] + '" y1="' + l[1] + '" x2="' + l[2] + '" y2="' + l[3] + '" stroke="#dc2626" stroke-width="3" stroke-dasharray="7 5"/>'; });
      var h = row(Object.keys(SHAPES).map(function (k) { return b('sh', k, k, k === s.sh ? 'ok' : 'alt'); }).join('')) + svg(200, 200, g, s.sh);
      var total = s.sh === 'cercle' ? 'une infinité' : S.ax.length;
      h += row((s.n < S.ax.length ? b('more', 'Montrer un axe de plus', '', 'ok') : '') + b('reset', '↺', '', 'alt', 'Cacher les axes'));
      return h + '<p class="vz-big">' + s.n + ' axe' + (s.n > 1 ? 's' : '') + ' montré' + (s.n > 1 ? 's' : '') + (s.n >= S.ax.length ? ' · total : ' + total : '') + '</p>' + info('Un axe de symétrie coupe la figure en deux moitiés qui se superposent si on plie.');
    },
    act: function (s, a, v) { if (a === 'sh') { s.sh = v; s.n = 0; } if (a === 'more') s.n++; if (a === 'reset') s.n = 0; }
  });

  /* ======================================================================= volume: stacked cubes */
  def('volume', {
    init: function (p) { return { L: p.L, l: p.l, h: p.h }; },
    view: function (s, p) {
      var u = 22, g = '', ox = 40 + s.l * u * 0.6, oy = 30 + s.h * u + s.l * u * 0.4, LAY = ['#2563eb', '#dc2626', '#16a34a', '#f59e0b', '#7c3aed', '#0891b2'];
      for (var z = 0; z < s.h; z++) for (var y = s.l - 1; y >= 0; y--) for (var x = 0; x < s.L; x++) {
        var X = ox + x * u - y * u * 0.6, Y = oy - z * u - y * u * 0.4, c = LAY[z % 6];
        g += '<path d="M' + X + ' ' + Y + ' h' + u + ' v' + (-u) + ' h' + (-u) + ' z" fill="' + c + '" fill-opacity=".85" stroke="#fff"/>' +
          '<path d="M' + X + ' ' + (Y - u) + ' l' + (u * 0.6) + ' ' + (-u * 0.4) + ' h' + u + ' l' + (-u * 0.6) + ' ' + (u * 0.4) + ' z" fill="' + c + '" fill-opacity=".55" stroke="#fff"/>' +
          '<path d="M' + (X + u) + ' ' + Y + ' l' + (u * 0.6) + ' ' + (-u * 0.4) + ' v' + (-u) + ' l' + (-u * 0.6) + ' ' + (u * 0.4) + ' z" fill="' + c + '" fill-opacity=".7" stroke="#fff"/>';
      }
      var W = ox + s.L * u + s.l * u * 0.6 + 20, H = oy + 20;
      var h = svg(W, H, g, 'Pavé de ' + s.L + ' sur ' + s.l + ' sur ' + s.h) + row(step('L', 'longueur', s.L) + step('l', 'largeur', s.l) + step('h', 'hauteur (étages)', s.h));
      var V = s.L * s.l * s.h, un = p.unit || 'cm';
      h += '<p class="vz-big">' + s.L + ' × ' + s.l + ' × ' + s.h + ' = ' + V + ' ' + un + '³</p>' + say('Un étage contient ' + s.L + ' × ' + s.l + ' = ' + s.L * s.l + ' cubes. Il y a ' + s.h + ' étage' + (s.h > 1 ? 's' : '') + ' (une couleur par étage).');
      if (p.liters) h += info(V + ' dm³ = <b>' + V + ' L</b> : un cube de 1 dm de côté contient exactement 1 litre.');
      return h;
    },
    act: function (s, a, v) { if (a === 'L' || a === 'l' || a === 'h') s[a] = clamp(s[a] + (+v), 1, 6); }
  });

  /* ======================================================================= chart: bar chart and mean */
  def('chart', {
    init: function (p) { return { v: p.cats.map(function (c) { return c[1]; }) }; },
    view: function (s, p) {
      var n = s.v.length, mx = Math.max.apply(null, s.v.concat([p.max || 10])), W = 620, H = 220, bw = (W - 60) / n, g = '', tot = s.v.reduce(function (a, x) { return a + x; }, 0), mean = tot / n;
      var Y = function (v) { return 190 - v / mx * 160; };
      s.v.forEach(function (v, i) { g += '<rect x="' + (40 + i * bw + 6) + '" y="' + Y(v) + '" width="' + (bw - 12) + '" height="' + (190 - Y(v)) + '" fill="#2563eb" opacity=".8"/><text x="' + (40 + i * bw + bw / 2) + '" y="' + (Y(v) - 6) + '" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">' + v + '</text><text x="' + (40 + i * bw + bw / 2) + '" y="210" text-anchor="middle" font-size="12" fill="currentColor">' + esc(p.cats[i][0]) + '</text>'; });
      if (p.mean) g += '<line x1="36" x2="' + (W - 14) + '" y1="' + Y(mean) + '" y2="' + Y(mean) + '" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="7 5"/><text x="' + (W - 16) + '" y="' + (Y(mean) - 6) + '" text-anchor="end" font-size="12" fill="#dc2626">moyenne ' + nf(Math.round(mean * 100) / 100) + '</text>';
      g += '<line x1="36" y1="190" x2="' + (W - 14) + '" y2="190" stroke="currentColor"/>';
      var h = svg(W, H, g, p.title || 'Diagramme en bâtons') + '<div class="vz-row">' + s.v.map(function (v, i) { return step('c' + i, p.cats[i][0], v); }).join('') + '</div>';
      h += '<p class="vz-big">Total : ' + tot + ' · Moyenne : ' + tot + ' ÷ ' + n + ' = ' + nf(Math.round(mean * 100) / 100) + '</p>';
      if (p.target) h += info('Pour une moyenne de ' + p.target + ' sur ' + n + ' valeurs, il faut un total de ' + p.target + ' × ' + n + ' = ' + p.target * n + '. ' + (tot === p.target * n ? '✅ C’est le cas !' : 'Il manque ' + (p.target * n - tot) + '.'));
      return h + say('La ligne rouge est la moyenne : si on « égalisait » toutes les barres, elles arriveraient à cette hauteur.');
    },
    act: function (s, a, v) { if (a.charAt(0) === 'c') { var i = +a.slice(1); s.v[i] = clamp(s.v[i] + (+v), 0, 40); } }
  });

  /* ======================================================================= proba: random draws */
  def('proba', {
    init: function (p) { var items = p.dice ? [1, 2, 3, 4, 5, 6].map(function (x) { return ['' + x, 1]; }) : p.bag; return { items: items, cnt: items.map(function () { return 0; }), last: null }; },
    view: function (s, p) {
      var tot = s.items.reduce(function (a, x) { return a + x[1]; }, 0), n = s.cnt.reduce(function (a, x) { return a + x; }, 0), COL = { rouge: '#dc2626', bleu: '#2563eb', vert: '#16a34a', jaune: '#eab308' };
      var bag = p.dice ? '🎲' : s.items.map(function (it) { var o = ''; for (var i = 0; i < it[1]; i++) o += '<i class="vz-dot" style="background:' + (COL[it[0]] || '#64748b') + '"></i>'; return o; }).join('');
      var h = '<div class="vz-bag">' + bag + '</div>' + row(b('draw', p.dice ? 'Lancer 1 fois' : 'Tirer 1 boule', 1, 'ok') + b('draw', '× 10', 10) + b('draw', '× 100', 100) + b('reset', '↺', '', 'alt', 'Recommencer'));
      if (s.last !== null) h += '<p class="vz-big">Dernier résultat : ' + esc(s.items[s.last][0]) + '</p>';
      h += '<div class="vz-tw"><table class="vz-pv"><thead><tr><th>Issue</th><th>Chances prévues</th><th>Obtenu</th><th>Fréquence</th></tr></thead><tbody>' + s.items.map(function (it, i) { return '<tr><td>' + esc(it[0]) + '</td><td>' + it[1] + ' sur ' + tot + '</td><td>' + s.cnt[i] + '</td><td>' + (n ? nf(Math.round(s.cnt[i] / n * 100)) + ' %' : '–') + '</td></tr>'; }).join('') + '</tbody></table></div>';
      return h + info('Avec peu de tirages, le hasard joue des tours. Avec beaucoup de tirages, les fréquences se rapprochent des chances prévues.');
    },
    act: function (s, a, v) {
      if (a === 'reset') { s.cnt = s.cnt.map(function () { return 0; }); s.last = null; }
      if (a === 'draw') { var tot = s.items.reduce(function (x, it) { return x + it[1]; }, 0); for (var k = 0; k < +v; k++) { var r = Math.floor(Math.random() * tot), i = 0; while (r >= s.items[i][1]) { r -= s.items[i][1]; i++; } s.cnt[i]++; s.last = i; } }
    }
  });

  /* ======================================================================= speed: distance = speed × time */
  def('speed', {
    init: function (p) { return { v: p.v, t: p.t }; },
    view: function (s) {
      var d = s.v * s.t, W = 620, mx = 600, sx = function (x) { return 20 + Math.min(x, mx) / mx * (W - 40); }, g = '<line x1="20" y1="60" x2="' + (W - 20) + '" y2="60" stroke="currentColor" stroke-width="4"/>';
      for (var k = 0; k <= mx; k += 100) g += '<line x1="' + sx(k) + '" y1="52" x2="' + sx(k) + '" y2="68" stroke="currentColor"/><text x="' + sx(k) + '" y="88" text-anchor="middle" font-size="12" fill="currentColor">' + k + ' km</text>';
      for (var hh = 1; hh <= s.t; hh++) g += '<circle cx="' + sx(s.v * hh) + '" cy="60" r="5" fill="#16a34a"/>';
      g += '<text x="' + sx(d) + '" y="46" text-anchor="middle" font-size="26">🚗</text>';
      var h = svg(W, 100, g, 'Trajet de ' + nf(d) + ' km') + row(step('v', 'vitesse (km/h)', s.v) + step('t', 'durée (h)', nf(s.t)));
      return h + '<p class="vz-big">d = v × t = ' + s.v + ' × ' + nf(s.t) + ' = ' + nf(d) + ' km</p>' + say('Chaque point vert marque une heure de route : à ' + s.v + ' km/h, la voiture avance de ' + s.v + ' km chaque heure.');
    },
    act: function (s, a, v) { if (a === 'v') s.v = clamp(s.v + 10 * (+v), 10, 130); if (a === 't') s.t = clamp(round6(s.t + 0.5 * (+v)), 0.5, 6); }
  });

  /* ======================================================================= angle: measure and classify; triangle sum */
  def('angle', {
    init: function (p) { return { a: p.deg || 50, b: p.b || 60 }; },
    view: function (s, p) {
      var g = '', R = 120, cx = 160, cy = 150, rad = function (d) { return d * Math.PI / 180; };
      if (p.triangle) {
        var A = [40, 170], Bp = [280, 170], c = 180 - s.a - s.b, ta = Math.tan(rad(s.a)), tb = Math.tan(rad(s.b)), base = Bp[0] - A[0], xh = base * tb / (ta + tb), hgt = xh * ta, C = [A[0] + xh, A[1] - hgt];
        if (c > 0 && hgt < 400) g += '<path d="M' + A + ' L' + Bp + ' L' + C + ' Z" fill="rgba(37,99,235,.2)" stroke="#2563eb" stroke-width="3"/><text x="' + (A[0] + 26) + '" y="' + (A[1] - 8) + '" font-size="14" fill="#dc2626">' + s.a + '°</text><text x="' + (Bp[0] - 44) + '" y="' + (Bp[1] - 8) + '" font-size="14" fill="#16a34a">' + s.b + '°</text><text x="' + (C[0] - 14) + '" y="' + (C[1] + 30) + '" font-size="14" fill="#7c3aed">' + c + '°</text>';
        var h = svg(320, 190, g, 'Triangle') + row(step('a', 'angle rouge', s.a + '°') + step('b', 'angle vert', s.b + '°'));
        return h + (c > 0 ? '<p class="vz-big">' + s.a + '° + ' + s.b + '° + <span style="color:#7c3aed">' + c + '°</span> = 180°</p>' : info('Impossible : la somme des deux angles atteint déjà 180°.')) + say('Dans tous les triangles, les trois angles font 180° en tout.');
      }
      for (var d = 0; d <= 180; d += 10) { var x1 = cx + Math.cos(rad(d)) * R, y1 = cy - Math.sin(rad(d)) * R, x2 = cx + Math.cos(rad(d)) * (R - (d % 30 ? 8 : 14)), y2 = cy - Math.sin(rad(d)) * (R - (d % 30 ? 8 : 14)); g += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="currentColor"/>' + (d % 30 ? '' : '<text x="' + (cx + Math.cos(rad(d)) * (R + 14)) + '" y="' + (cy - Math.sin(rad(d)) * (R + 14) + 4) + '" text-anchor="middle" font-size="11" fill="currentColor">' + d + '</text>'); }
      g += '<path d="M' + (cx - R) + ' ' + cy + ' A' + R + ' ' + R + ' 0 0 1 ' + (cx + R) + ' ' + cy + '" fill="none" stroke="currentColor" stroke-opacity=".4"/>';
      var ex = cx + Math.cos(rad(s.a)) * (R - 20), ey = cy - Math.sin(rad(s.a)) * (R - 20), large = 0;
      g += '<path d="M' + cx + ' ' + cy + ' L' + (cx + 40) + ' ' + cy + ' A40 40 0 ' + large + ' 0 ' + (cx + Math.cos(rad(s.a)) * 40) + ' ' + (cy - Math.sin(rad(s.a)) * 40) + ' Z" fill="rgba(245,158,11,.5)"/>';
      g += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + R - 10) + '" y2="' + cy + '" stroke="#2563eb" stroke-width="4"/><line x1="' + cx + '" y1="' + cy + '" x2="' + ex + '" y2="' + ey + '" stroke="#dc2626" stroke-width="4"/>';
      var type = s.a < 90 ? 'aigu (plus petit qu’un angle droit)' : s.a === 90 ? 'droit (comme le coin d’une feuille)' : s.a < 180 ? 'obtus (plus grand qu’un angle droit)' : 'plat';
      return svg(320, 170, g, 'Angle de ' + s.a + ' degrés') + row(b('d', '−10°', -10) + b('d', '−1°', -1) + '<span class="vz-big">' + s.a + '°</span>' + b('d', '+1°', 1) + b('d', '+10°', 10) + b('set', 'Angle droit', 90, 'alt')) + say('Cet angle est <b>' + type + '</b>. Lis la graduation en partant du 0 qui est sur le côté bleu.');
    },
    act: function (s, a, v) { if (a === 'd') s.a = clamp(s.a + (+v), 0, 180); if (a === 'set') s.a = +v; if (a === 'a') s.a = clamp(s.a + 5 * (+v), 5, 170); if (a === 'b') s.b = clamp(s.b + 5 * (+v), 5, 170); }
  });

  /* ======================================================================= poly: Scratch-like polygon drawing */
  def('poly', {
    init: function (p) { return { n: p.n || 4, i: 0 }; },
    view: function (s) {
      var n = s.n, ang = 360 / n, side = Math.min(110, 340 / n * 1.6), x = 120, y = 230, dir = 0, pts = [[x, y]], g = '';
      for (var k = 0; k < Math.min(s.i, n); k++) { x += Math.cos(dir * Math.PI / 180) * side; y -= Math.sin(dir * Math.PI / 180) * side; pts.push([x, y]); dir += ang; }
      if (pts.length > 1) g += '<polyline points="' + pts.map(function (q) { return q.join(','); }).join(' ') + '" fill="' + (s.i >= n ? 'rgba(37,99,235,.2)' : 'none') + '" stroke="#2563eb" stroke-width="4" stroke-linejoin="round"/>';
      var last = pts[pts.length - 1]; g += '<text x="' + last[0] + '" y="' + (last[1] + 9) + '" text-anchor="middle" font-size="24">🐱</text>';
      var h = svg(360, 260, g, 'Polygone à ' + n + ' côtés') + row(step('n', 'côtés', n) + (s.i < n ? b('next', '▶ Avancer puis tourner', '', 'ok') + b('all', '⏩ Tout tracer', '', 'alt') : ok('Polygone fermé !')) + b('reset', '↺', '', 'alt', 'Recommencer'));
      return h + '<pre class="vz-code">répéter ' + n + ' fois\n  avancer de 100\n  tourner de ' + nf(Math.round(ang * 10) / 10) + ' degrés</pre>' + say('Le lutin fait un tour complet (360°) en ' + n + ' fois : il tourne donc de 360 ÷ ' + n + ' = ' + nf(Math.round(ang * 10) / 10) + '° à chaque coin. Côtés tracés : ' + Math.min(s.i, n) + ' sur ' + n + '.');
    },
    act: function (s, a, v) { if (a === 'n') { s.n = clamp(s.n + (+v), 3, 10); s.i = 0; } if (a === 'next') s.i++; if (a === 'all') s.i = s.n; if (a === 'reset') s.i = 0; }
  });

  /* ======================================================================= balance: find the mystery number */
  def('balance', {
    init: function (p) { return { x: p.x0 || 0 }; },
    view: function (s, p) {
      var L = p.a * s.x + p.b, Rv = p.c, tilt = clamp((Rv - L) * 2, -18, 18), g = '<path d="M160 160 l-20 30 h40 z" fill="currentColor" opacity=".5"/>';
      g += '<g transform="rotate(' + tilt + ' 160 100)"><line x1="40" y1="100" x2="280" y2="100" stroke="currentColor" stroke-width="5"/><rect x="25" y="70" width="70" height="30" rx="6" fill="#2563eb"/><text x="60" y="91" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">' + L + '</text><rect x="225" y="70" width="70" height="30" rx="6" fill="#16a34a"/><text x="260" y="91" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">' + Rv + '</text></g><line x1="160" y1="100" x2="160" y2="162" stroke="currentColor" stroke-width="4"/>';
      var h = '<p class="vz-big">' + p.a + ' × <span class="vz-mys">?</span> + ' + p.b + ' = ' + p.c + '</p>' + svg(320, 200, g, 'Balance') + row(step('x', 'nombre mystère', s.x));
      return h + (L === Rv ? ok('Équilibre ! Le nombre mystère est ' + s.x + ' : ' + p.a + ' × ' + s.x + ' + ' + p.b + ' = ' + p.c + '.') : info(p.a + ' × ' + s.x + ' + ' + p.b + ' = ' + L + (L < Rv ? ' : trop léger, augmente.' : ' : trop lourd, diminue.'))) + say('Astuce : on peut aussi raisonner à l’envers : ' + p.c + ' − ' + p.b + ' = ' + (p.c - p.b) + ', puis ' + (p.c - p.b) + ' ÷ ' + p.a + '.');
    },
    act: function (s, a, v) { if (a === 'x') s.x = clamp(s.x + (+v), 0, 50); }
  });

  /* ======================================================================= clock: times and durations */
  def('clock', {
    init: function (p) { return { t: p.h * 60 + p.m, t0: p.h * 60 + p.m }; },
    view: function (s, p) {
      var h = Math.floor(s.t / 60) % 24, m = s.t % 60, g = '<circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" stroke-width="4"/>';
      for (var i = 1; i <= 12; i++) { var a = i * 30 * Math.PI / 180; g += '<text x="' + (100 + Math.sin(a) * 70) + '" y="' + (106 - Math.cos(a) * 70) + '" text-anchor="middle" font-size="15" fill="currentColor">' + i + '</text>'; }
      var ah = ((h % 12) * 30 + m * 0.5) * Math.PI / 180, am = m * 6 * Math.PI / 180;
      g += '<line x1="100" y1="100" x2="' + (100 + Math.sin(ah) * 45) + '" y2="' + (100 - Math.cos(ah) * 45) + '" stroke="#dc2626" stroke-width="7" stroke-linecap="round"/><line x1="100" y1="100" x2="' + (100 + Math.sin(am) * 68) + '" y2="' + (100 - Math.cos(am) * 68) + '" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="100" r="5" fill="currentColor"/>';
      var el = s.t - s.t0, out = svg(200, 200, g, 'Horloge : ' + h + ' h ' + m);
      out += '<p class="vz-big">' + h + ' h ' + String(m).padStart(2, '0') + '</p>' + row(b('add', '+ 1 h', 60) + b('add', '+ 10 min', 10) + b('add', '+ 5 min', 5) + b('add', '+ 1 min', 1) + b('add', '− 5 min', -5, 'alt') + b('reset', '↺', '', 'alt', 'Revenir au départ'));
      out += say('Durée écoulée depuis ' + Math.floor(s.t0 / 60) + ' h ' + String(s.t0 % 60).padStart(2, '0') + ' : <b>' + Math.floor(el / 60) + ' h ' + (el % 60) + ' min</b>' + (el >= 60 ? ' (soit ' + el + ' minutes)' : '') + '.');
      return out + info((p.hint ? esc(p.hint) + ' ' : '') + 'Petite aiguille rouge : les heures. Grande aiguille bleue : les minutes. 60 minutes = 1 heure.');
    },
    act: function (s, a, v) { if (a === 'add') s.t = Math.max(s.t0, s.t + (+v)); if (a === 'reset') s.t = s.t0; }
  });

  /* ======================================================================= cond: if ... then ... else */
  def('cond', {
    init: function (p) { return { n: p.n || 7, th: p.th || 10 }; },
    view: function (s, p) {
      var yes = s.n > s.th, lab = p.labels || ['« Grand nombre ! »', '« Petit nombre. »'];
      var g = '<rect x="110" y="10" width="140" height="44" rx="8" fill="#f59e0b"/><text x="180" y="38" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">' + s.n + ' > ' + s.th + ' ?</text>' +
        '<line x1="150" y1="54" x2="80" y2="100" stroke="' + (yes ? '#16a34a' : '#94a3b8') + '" stroke-width="' + (yes ? 5 : 2) + '"/><line x1="210" y1="54" x2="280" y2="100" stroke="' + (!yes ? '#dc2626' : '#94a3b8') + '" stroke-width="' + (!yes ? 5 : 2) + '"/>' +
        '<rect x="10" y="100" width="150" height="44" rx="8" fill="' + (yes ? '#16a34a' : '#cbd5e1') + '"/><text x="85" y="127" text-anchor="middle" font-size="13" fill="#fff">alors : ' + esc(lab[0]) + '</text>' +
        '<rect x="200" y="100" width="150" height="44" rx="8" fill="' + (!yes ? '#dc2626' : '#cbd5e1') + '"/><text x="275" y="127" text-anchor="middle" font-size="13" fill="#fff">sinon : ' + esc(lab[1]) + '</text>';
      return svg(360, 150, g, 'Condition') + row(step('n', 'nombre testé', s.n) + step('th', 'seuil', s.th)) + '<pre class="vz-code">si nombre > ' + s.th + ' alors\n  dire ' + lab[0] + '\nsinon\n  dire ' + lab[1] + '</pre>' + say('Le programme suit <b>un seul</b> chemin : celui où le test donne la bonne réponse (vrai ou faux).');
    },
    act: function (s, a, v) { if (a === 'n') s.n = clamp(s.n + (+v), 0, 30); if (a === 'th') s.th = clamp(s.th + (+v), 0, 30); }
  });

  /* ======================================================================= public API */
  function html(block) {
    var d = DEF[block.k]; if (!d) return '';
    var id = block.id || (block.k + '-' + Math.random().toString(36).slice(2, 8));
    if (!ST[id]) { PAR[id] = block.p || {}; ST[id] = { k: block.k, s: d.init(PAR[id]) }; }
    return '<div class="cb viz"><div class="cbt vz-head"><span>' + (block.icon || '🧮') + ' Manipuler' + (block.title ? ' : ' + esc(block.title) : '') + '</span>' +
      '<button type="button" class="vz-b sm vz-fs" data-vz-fs="1" aria-label="Ouvrir en plein écran" title="Plein écran">⛶ <span>Plein écran</span></button></div>' +
      '<div class="vz" data-vz-id="' + esc(id) + '">' + d.view(ST[id].s, PAR[id]) + '</div>' +
      (block.help ? '<p class="vz-help">♿ <b>' + esc(block.helpLabel || 'Repère dyscalculie') + ' :</b> ' + esc(block.help) + '</p>' : '') + '</div>';
  }
  function speak(t) {
    try { if (!root.speechSynthesis || !t) return; root.speechSynthesis.cancel(); var u = new root.SpeechSynthesisUtterance(String(t).replace(/<[^>]+>/g, '')); u.lang = 'fr-FR'; u.rate = 0.85; root.speechSynthesis.speak(u); } catch (e) { /* no speech */ }
  }
  function handle(btn) {
    var host = btn.closest('.vz[data-vz-id]'); if (!host) return false;
    var id = host.getAttribute('data-vz-id'), st = ST[id]; if (!st) return false;
    var d = DEF[st.k], a = btn.getAttribute('data-vz'), v = btn.getAttribute('data-vz-v');
    if (a === 'say') { speak(d.say ? d.say(st.s, PAR[id]) : host.textContent); return true; }
    d.act(st.s, a, v, PAR[id]);
    host.innerHTML = d.view(st.s, PAR[id]);
    return true;
  }
  /* Full screen: the browser Fullscreen API when available, otherwise a fixed overlay (for example on iPhone). Escape closes both. */
  function isFull(box) { var doc = root.document; return box.classList.contains('vz-full') || (doc.fullscreenElement || doc.webkitFullscreenElement) === box; }
  function setFsButton(box, on) { var bt = box.querySelector('[data-vz-fs]'); if (bt) { bt.innerHTML = on ? '✕ <span>Quitter le plein écran</span>' : '⛶ <span>Plein écran</span>'; bt.setAttribute('aria-label', on ? 'Quitter le plein écran' : 'Ouvrir en plein écran'); } }
  function toggleFull(box) {
    var doc = root.document;
    if (isFull(box)) {
      if (box.classList.contains('vz-full')) { box.classList.remove('vz-full'); doc.body.classList.remove('vz-lock'); setFsButton(box, false); }
      else (doc.exitFullscreen || doc.webkitExitFullscreen).call(doc);
      return;
    }
    var req = box.requestFullscreen || box.webkitRequestFullscreen;
    var overlay = function () { box.classList.add('vz-full'); doc.body.classList.add('vz-lock'); setFsButton(box, true); };
    if (req) { try { var pr = req.call(box); if (pr && pr.catch) pr.catch(overlay); } catch (e) { overlay(); } } else overlay();
  }
  if (root.document && root.document.addEventListener) {
    root.document.addEventListener('click', function (e) {
      if (!e.target || !e.target.closest) return;
      var fs = e.target.closest('[data-vz-fs]');
      if (fs) { var box = fs.closest('.cb.viz'); if (box) { e.preventDefault(); toggleFull(box); } return; }
      var t = e.target.closest('[data-vz]'); if (t && handle(t)) e.preventDefault();
    });
    var onFsChange = function () { var cur = root.document.fullscreenElement || root.document.webkitFullscreenElement; [].forEach.call(root.document.querySelectorAll('.cb.viz'), function (bx) { setFsButton(bx, bx === cur || bx.classList.contains('vz-full')); }); };
    root.document.addEventListener('fullscreenchange', onFsChange);
    root.document.addEventListener('webkitfullscreenchange', onFsChange);
    root.document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; var o = root.document.querySelector('.cb.viz.vz-full'); if (o) toggleFull(o); });
  }
  root.KNViz = { html: html, kinds: function () { return Object.keys(DEF); }, words: words, fracWords: fracWords, nf: nf, def: def,
    /* building blocks for widget packs in other files (viz-sc.js) */
    kit: { b: b, step: step, row: row, say: say, svg: svg, ok: ok, info: info, esc: esc, nf: nf, clamp: clamp, round6: round6 },
    /* test hook: run an action on a widget id without a DOM */
    _act: function (id, a, v) { var st = ST[id]; DEF[st.k].act(st.s, a, v, PAR[id]); return DEF[st.k].view(st.s, PAR[id]); }, _state: ST };
})(typeof window !== 'undefined' ? window : globalThis);
