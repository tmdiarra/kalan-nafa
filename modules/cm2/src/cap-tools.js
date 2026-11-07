/* Global namespace and registries.
   Every module attaches itself to window.CAP. No build step is needed,
   so the app also runs when index.html is opened from disk (file://). */
(function (root) {
  'use strict';
  var CAP = root.CAP = root.CAP || {};

  CAP.version = '2.0.0';
  CAP.widgets = {};          // name -> function(host, params)
  CAP.figures = {};          // name -> function(params) -> SVG string
  CAP.ui = {};               // views
  CAP.content = {
    subjects: [],            // see content/subjects.js
    chapters: [],            // registered by content/<subject>/*.js
    problems: [],            // weekly problem bank
    socle: [],
    reperes: [],
    artMusic: [],
    readingList: [],
    badges: []
  };

  /** Register one chapter (see docs/CONTENT_GUIDE.md for the schema). */
  CAP.content.addChapter = function (chapter) {
    CAP.content.chapters.push(chapter);
  };
  CAP.content.addChapters = function (list) {
    list.forEach(CAP.content.addChapter);
  };
  CAP.content.addProblems = function (list) {
    list.forEach(function (p) { CAP.content.problems.push(p); });
  };

  /** Register an interactive widget: fn(hostElement, params, api). */
  CAP.registerWidget = function (name, fn) { CAP.widgets[name] = fn; };
  /** Register an SVG figure generator: fn(params) -> string. */
  CAP.registerFigure = function (name, fn) { CAP.figures[name] = fn; };

  CAP.getChapter = function (id) {
    return CAP.content.chapters.find(function (c) { return c.id === id; });
  };
  CAP.getSubject = function (id) {
    return CAP.content.subjects.find(function (s) { return s.id === id; });
  };

  /** Stable key for a question inside a chapter: "<chapterId>|<kind>|<id>" */
  CAP.qKey = function (chapterId, kind, id) { return chapterId + '|' + kind + '|' + id; };

  /** Find a question from its key (used by the revision engine). */
  CAP.findQuestion = function (key) {
    var p = key.split('|');
    var ch = CAP.getChapter(p[0]);
    if (!ch) return null;
    var list = p[1] === 'ex' ? ch.exercises : p[1] === 'quiz' ? ch.quiz : ch.evaluation;
    if (!list) return null;
    for (var i = 0; i < list.length; i++) {
      if (String(CAP.questionId(ch, p[1], list[i], i)) === p[2]) return { chapter: ch, q: list[i], kind: p[1] };
    }
    return null;
  };

  /** Question id: explicit q.id or position-based fallback. */
  CAP.questionId = function (chapter, kind, q, index) {
    return q.id || (kind + (index + 1));
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = CAP;
})(typeof window !== 'undefined' ? window : globalThis);

/* Small, dependency-free helpers. Pure functions are unit-tested in tests/. */
(function (root) {
  'use strict';
  var CAP = root.CAP = root.CAP || {};
  var U = CAP.utils = {};

  /** Escape user-entered text before inserting it into HTML. */
  U.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };

  /** Fraction markup: U.frac(3,4) -> stacked fraction. */
  U.frac = function (n, d) {
    return '<span class="frac" role="math" aria-label="' + n + ' sur ' + d + '"><span>' + n + '</span><span>' + d + '</span></span>';
  };

  /**
   * Mini-markup for authored (trusted) content.
   *   **bold**   *italic*   [[3/4]] fraction   {u:12} place-value colour
   *   newline -> <br>.  Raw HTML is allowed in authored strings.
   */
  U.rich = function (s) {
    if (s == null) return '';
    return String(s)
      .replace(/\[\[\s*([^\]\/]+?)\s*\/\s*([^\]]+?)\s*\]\]/g, function (_, n, d) { return U.frac(n, d); })
      .replace(/\{(u|d|c|m|t|h|th):([^}]+)\}/g, '<span class="pv-$1">$2</span>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g, '$1<em>$2</em>')
      .replace(/\n/g, '<br>');
  };

  /** Strip markup so text can be read aloud or compared. */
  U.plain = function (s) {
    return String(s == null ? '' : s)
      .replace(/\[\[\s*([^\]\/]+?)\s*\/\s*([^\]]+?)\s*\]\]/g, '$1 sur $2')
      .replace(/\{(?:u|d|c|m|t|h|th):([^}]+)\}/g, '$1')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\*\*?/g, '')
      .replace(/\s+/g, ' ').trim();
  };

  /** Create a DOM element: h('div', {class:'x', onclick:fn}, child, child...) */
  U.h = function (tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v == null || v === false) return;
        if (k === 'class') el.className = v;
        else if (k === 'html') el.innerHTML = v;
        else if (k === 'text') el.textContent = v;
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
        else el.setAttribute(k, v === true ? '' : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) U.append(el, arguments[i]);
    return el;
  };
  U.append = function (el, child) {
    if (child == null || child === false) return;
    if (Array.isArray(child)) { child.forEach(function (c) { U.append(el, c); }); return; }
    el.appendChild(typeof child === 'object' ? child : document.createTextNode(String(child)));
  };
  U.clear = function (el) { while (el.firstChild) el.removeChild(el.firstChild); return el; };

  U.uid = function (prefix) {
    return (prefix || 'id') + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  };

  /** Deterministic PRNG (mulberry32) so tests and "daily" picks are repeatable. */
  U.rng = function (seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  };
  U.shuffle = function (arr, rnd) {
    rnd = rnd || Math.random;
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };
  U.range = function (a, b, step) {
    var out = [], s = step || 1;
    for (var x = a; s > 0 ? x <= b : x >= b; x += s) out.push(x);
    return out;
  };
  U.clamp = function (v, lo, hi) { return Math.min(hi, Math.max(lo, v)); };

  /* ---------- Numbers (French conventions) ---------- */

  /** Parse "12 345,6" / "12345.6" / "1 000" -> Number, or NaN. */
  U.parseNumber = function (s) {
    if (typeof s === 'number') return s;
    var t = String(s == null ? '' : s).trim()
      .replace(/[\s  ]/g, '')
      .replace(',', '.');
    if (!/^-?\d*\.?\d+$/.test(t) && !/^-?\d+\.$/.test(t)) return NaN;
    return parseFloat(t);
  };

  /** Format 1234567.5 -> "1 234 567,5" with narrow no-break spaces. */
  U.fmtNum = function (n, maxDecimals) {
    if (n == null || isNaN(n)) return '';
    var d = maxDecimals == null ? 6 : maxDecimals;
    var s = (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toString();
    var parts = s.split('.');
    var intPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return parts[1] ? intPart + ',' + parts[1] : intPart;
  };

  /** French number to words (0 to 999 999 999 999). Traditional spelling, hyphens for 17–99. */
  var SMALL = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
  var TENS = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante'];
  function below20(n) { return n < 17 ? SMALL[n] : 'dix-' + SMALL[n - 10]; }
  function below100(n, fin) {
    if (n < 20) return below20(n);
    if (n < 70) {
      var d = Math.floor(n / 10), u = n % 10;
      return u === 0 ? TENS[d] : (u === 1 ? TENS[d] + ' et un' : TENS[d] + '-' + SMALL[u]);
    }
    if (n < 80) return n === 71 ? 'soixante et onze' : 'soixante-' + below20(n - 60);
    if (n === 80) return fin ? 'quatre-vingts' : 'quatre-vingt';
    return 'quatre-vingt-' + below20(n - 80);
  }
  function below1000(n, fin) {
    var c = Math.floor(n / 100), r = n % 100, s = '';
    if (c > 0) { s = c === 1 ? 'cent' : SMALL[c] + ' cent'; if (r === 0 && c > 1 && fin) s += 's'; }
    if (r > 0) s += (s ? ' ' : '') + below100(r, fin);
    return s;
  }
  U.numberToWords = function (n) {
    n = Math.floor(Math.abs(n));
    if (n === 0) return 'zéro';
    var parts = [], bil = Math.floor(n / 1e9), mil = Math.floor((n % 1e9) / 1e6), th = Math.floor((n % 1e6) / 1000), r = n % 1000;
    if (bil) parts.push(bil === 1 ? 'un milliard' : below1000(bil, true) + ' milliards');
    if (mil) parts.push(mil === 1 ? 'un million' : below1000(mil, true) + ' millions');
    if (th) parts.push(th === 1 ? 'mille' : below1000(th, false) + ' mille');
    if (r) parts.push(below1000(r, true));
    return parts.join(' ');
  };
  /** Decimal reading, e.g. 3.45 -> "trois virgule quarante-cinq" */
  U.decimalToWords = function (x) {
    var s = String(x).replace(',', '.'), p = s.split('.');
    if (!p[1]) return U.numberToWords(parseInt(p[0], 10));
    var zeros = (p[1].match(/^0*/)[0] || '').split('').map(function () { return 'zéro'; }).join(' ');
    var rest = p[1].replace(/^0+/, '');
    return U.numberToWords(parseInt(p[0], 10)) + ' virgule ' + (zeros ? zeros + ' ' : '') + (rest ? U.numberToWords(parseInt(rest, 10)) : '');
  };

  /** Normalise a text answer: case, spaces, apostrophes, optionally accents. */
  U.normText = function (s, stripAccents) {
    var t = String(s == null ? '' : s).trim().toLowerCase()
      .replace(/[’‘`´]/g, "'")
      .replace(/ | /g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/[«»"]/g, '')
      .replace(/\s*([.,;:!?])\s*$/, '');
    if (stripAccents) t = t.normalize('NFD').replace(/[̀-ͯ]/g, '');
    return t.replace(/œ/g, 'oe').replace(/æ/g, 'ae');
  };

  /* ---------- Dates ---------- */
  U.today = function (d) {
    d = d || new Date();
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  };
  U.addDays = function (iso, n) {
    var d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return U.today(d);
  };
  U.daysBetween = function (a, b) {
    return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000);
  };
  U.fmtDate = function (iso) {
    var p = String(iso).split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : iso;
  };
  /** ISO week key like "2026-W43" used to reset the weekly problem challenge. */
  U.weekKey = function (d) {
    d = d || new Date();
    var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    var day = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - day);
    var y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    var wk = Math.ceil(((t - y0) / 86400000 + 1) / 7);
    return t.getUTCFullYear() + '-W' + (wk < 10 ? '0' : '') + wk;
  };

  U.pct = function (a, b) { return b ? Math.round(a / b * 100) : 0; };

  if (typeof module !== 'undefined' && module.exports) module.exports = U;
})(typeof window !== 'undefined' ? window : globalThis);

/* Pure answer-checking functions. No DOM here, so they can be unit-tested.
   Each returns { ok: boolean, msg?: string }.                           */
(function (root) {
  'use strict';
  var CAP = root.CAP = root.CAP || {};
  var U = CAP.utils;
  var C = CAP.check = {};

  function list(q) { return q.answers || (q.answer !== undefined ? [q.answer] : []); }

  /** Numeric answer. Accepts "35,78", "35.78", "12 000". Optional tolerance. */
  C.num = function (q, raw) {
    var v = U.parseNumber(raw);
    if (isNaN(v)) return { ok: false, msg: 'Écris un nombre (par exemple 12 ou 3,5).' };
    var tol = q.tolerance == null ? 1e-9 : q.tolerance;
    var ok = list(q).some(function (a) { return Math.abs(U.parseNumber(a) - v) <= tol; });
    if (ok) return { ok: true };
    var mis = (q.misconceptions || []).find(function (m) { return Math.abs(U.parseNumber(m.value) - v) <= tol; });
    return { ok: false, msg: mis ? mis.msg : '' };
  };

  /** Text answer. Case and spaces ignored. Accents matter unless q.looseAccents. */
  C.text = function (q, raw) {
    var strict = !q.looseAccents;
    var got = U.normText(raw, !strict);
    if (!got) return { ok: false, msg: 'Écris ta réponse.' };
    var answers = list(q);
    if (answers.some(function (a) { return U.normText(a, !strict) === got; })) return { ok: true };
    if (strict && answers.some(function (a) { return U.normText(a, true) === U.normText(raw, true); })) {
      return { ok: false, msg: 'Presque ! Vérifie les accents.' };
    }
    return { ok: false, msg: '' };
  };

  C.mcq = function (q, picked) {
    if (picked == null) return { ok: false, msg: 'Choisis une réponse.' };
    var correct = Array.isArray(q.correct) ? q.correct : [q.correct];
    return { ok: correct.indexOf(picked) !== -1 };
  };

  C.tf = function (q, picked) {
    if (picked == null) return { ok: false, msg: 'Choisis Vrai ou Faux.' };
    return { ok: picked === q.answer };
  };

  /** order: `picked` is the array of items in the student's order. */
  C.order = function (q, picked) {
    if (!picked || picked.length !== q.items.length) return { ok: false, msg: 'Place tous les éléments.' };
    var ok = picked.every(function (x, i) { return String(x) === String(q.items[i]); });
    return { ok: ok };
  };

  /** classify / match: `picked` maps item index -> chosen category (string). */
  C.classify = function (q, picked) {
    var done = q.items.every(function (_, i) { return picked && picked[i]; });
    if (!done) return { ok: false, msg: 'Réponds pour chaque ligne.' };
    var wrong = [];
    q.items.forEach(function (it, i) { if (picked[i] !== it.cat) wrong.push(i); });
    return { ok: wrong.length === 0, wrong: wrong };
  };

  /** gaps: `vals` is an array of strings, one per {{gap}} in q.text. */
  C.gaps = function (q, vals) {
    var gaps = C.parseGaps(q.text);
    var wrong = [];
    gaps.forEach(function (g, i) {
      var v = vals[i];
      var ok = g.answers.some(function (a) {
        if (g.numeric) return Math.abs(U.parseNumber(a) - U.parseNumber(v)) < 1e-9;
        return U.normText(a, !!q.looseAccents) === U.normText(v, !!q.looseAccents);
      });
      if (!ok) wrong.push(i);
    });
    var empty = vals.some(function (v) { return !String(v || '').trim(); });
    if (empty) return { ok: false, msg: 'Remplis toutes les cases.', wrong: wrong };
    return { ok: wrong.length === 0, wrong: wrong };
  };

  /** Parse "Les élèves {{écoutent}} la {{leçon|lecon}}" into gap descriptors. */
  C.parseGaps = function (text) {
    var out = [], re = /\{\{([^}]+)\}\}/g, m;
    while ((m = re.exec(text))) {
      var answers = m[1].split('|');
      out.push({ answers: answers, numeric: answers.every(function (a) { return !isNaN(U.parseNumber(a)); }) });
    }
    return out;
  };

  C.line = function (q, value) {
    if (value == null || isNaN(value)) return { ok: false, msg: 'Clique sur la droite graduée.' };
    var tol = q.tolerance == null ? (q.max - q.min) / 100 : q.tolerance;
    return { ok: Math.abs(value - q.target) <= tol + 1e-9 };
  };

  /** blocks: counts = {m,c,d,u,t,h} -> value must equal q.target. */
  C.blocksValue = function (counts) {
    return (counts.m || 0) * 1000 + (counts.c || 0) * 100 + (counts.d || 0) * 10 + (counts.u || 0) +
      (counts.t || 0) / 10 + (counts.h || 0) / 100 + (counts.th || 0) / 1000;
  };
  C.blocks = function (q, counts) {
    var v = Math.round(C.blocksValue(counts) * 1000) / 1000;
    return { ok: Math.abs(v - q.target) < 1e-9, value: v };
  };

  /** shade: `n` parts shaded out of q.den. */
  C.shade = function (q, n) {
    return { ok: n === q.num, msg: n === 0 ? 'Colorie des parts.' : '' };
  };

  /** clock: picked = {h, m} */
  C.clock = function (q, picked) {
    return { ok: picked.h % 12 === q.h % 12 && picked.m === q.m };
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);

/* Read-aloud (Web Speech API) and simple tones (Web Audio). Both degrade silently. */
(function (root) {
  'use strict';
  var CAP = root.CAP = root.CAP || {};
  var U = CAP.utils;

  var Speech = CAP.speech = {
    supported: function () { return !!(root.speechSynthesis && root.SpeechSynthesisUtterance); },

    /** Read `text` aloud. lang: 'fr-FR' (default) or 'en-GB'. */
    say: function (text, lang) {
      if (!Speech.supported()) return false;
      root.speechSynthesis.cancel();
      var u = new root.SpeechSynthesisUtterance(U.plain(text).replace(/×/g, ' fois ').replace(/÷/g, ' divisé par ').replace(/−/g, ' moins ').replace(/=/g, ' égale '));
      u.lang = lang || 'fr-FR';
      var stu = CAP.store && CAP.store.state ? CAP.store.student() : null;
      u.rate = stu && stu.prefs ? stu.prefs.voiceRate : 0.9;
      var voices = root.speechSynthesis.getVoices() || [];
      var v = voices.find(function (x) { return x.lang && x.lang.replace('_', '-').toLowerCase() === u.lang.toLowerCase(); }) ||
              voices.find(function (x) { return x.lang && x.lang.slice(0, 2) === u.lang.slice(0, 2); });
      if (v) u.voice = v;
      root.speechSynthesis.speak(u);
      return true;
    },
    stop: function () { if (Speech.supported()) root.speechSynthesis.cancel(); },

    /** Small 🔊 button element. */
    button: function (text, lang, label) {
      var b = U.h('button', { class: 'speak-btn', type: 'button', 'aria-label': label || 'Écouter', title: 'Écouter' }, '🔊');
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); Speech.say(text, lang); });
      return b;
    }
  };

  var ctx = null;
  CAP.audio = {
    /** Play a note: freq in Hz, duration in seconds. */
    tone: function (freq, dur, type) {
      try {
        var AC = root.AudioContext || root.webkitAudioContext;
        if (!AC) return;
        ctx = ctx || new AC();
        if (ctx.state === 'suspended') ctx.resume();
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type || 'triangle';
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.35, ctx.currentTime + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + (dur || 0.5));
        o.connect(g); g.connect(ctx.destination);
        o.start(); o.stop(ctx.currentTime + (dur || 0.5) + 0.05);
      } catch (e) { /* audio not available */ }
    },
    success: function () { var a = CAP.audio; a.tone(523, 0.15); setTimeout(function () { a.tone(659, 0.15); }, 120); setTimeout(function () { a.tone(784, 0.3); }, 240); },
    soft: function () { CAP.audio.tone(330, 0.25, 'sine'); }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Speech;
})(typeof window !== 'undefined' ? window : globalThis);

/* Static SVG figures used in lessons, exercises and problems.
   Each generator returns an SVG string. Colours match the place-value
   convention in tokens.css (unité = blue, dizaine = green, centaine = red…). */
(function (root) {
  'use strict';
  var CAP = root.CAP = root.CAP || {};
  var U = CAP.utils;

  var PV = { m: '#7c3aed', c: '#dc2626', d: '#059669', u: '#2563eb', t: '#d97706', h: '#db2777', th: '#0891b2' };
  CAP.PV = PV;
  var INK = '#1e293b';

  function svg(w, h, inner, label) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + U.esc(label || 'Illustration') + '" width="' + w + '">' + inner + '</svg>';
  }
  CAP.svg = svg;

  function txt(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.anchor || 'middle') + '" font-size="' + (o.size || 14) + '" font-weight="' + (o.weight || 600) +
      '" fill="' + (o.fill || INK) + '"' + (o.rotate ? ' transform="rotate(' + o.rotate + ' ' + x + ' ' + y + ')"' : '') + '>' + s + '</text>';
  }
  CAP.svgText = txt;

  /* ---------- Fractions ---------- */
  CAP.registerFigure('fractionBar', function (p) {
    var den = p.den, num = p.num, w = p.width || 360, h = 46, cw = w / den, col = p.color || '#4f46e5', out = '';
    for (var i = 0; i < den; i++) {
      out += '<rect x="' + (i * cw + 2) + '" y="2" width="' + cw + '" height="' + h + '" fill="' + (i < num ? col : '#fff') + '" stroke="' + INK + '" stroke-width="2"/>';
    }
    if (p.label !== false) out += txt(w / 2 + 2, h + 24, num + '/' + den, { size: 16 });
    return svg(w + 4, h + 34, out, 'Barre divisée en ' + den + ' parts égales, ' + num + ' colorées');
  });

  CAP.registerFigure('fractionCircle', function (p) {
    var den = p.den, num = p.num, r = 60, cx = 70, cy = 70, out = '', col = p.color || '#4f46e5';
    for (var i = 0; i < den; i++) {
      var a0 = i / den * 2 * Math.PI - Math.PI / 2, a1 = (i + 1) / den * 2 * Math.PI - Math.PI / 2;
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var d = den === 1 ? 'M' + (cx - r) + ',' + cy + ' a' + r + ',' + r + ' 0 1,0 ' + (2 * r) + ',0 a' + r + ',' + r + ' 0 1,0 ' + (-2 * r) + ',0'
        : 'M' + cx + ',' + cy + ' L' + x0.toFixed(1) + ',' + y0.toFixed(1) + ' A' + r + ',' + r + ' 0 ' + (1 / den > 0.5 ? 1 : 0) + ',1 ' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' Z';
      out += '<path d="' + d + '" fill="' + (i < num ? col : '#fff') + '" stroke="' + INK + '" stroke-width="2"/>';
    }
    return svg(140, 140, out, 'Disque divisé en ' + den + ' parts, ' + num + ' colorées');
  });

  /* ---------- Number line ---------- */
  /** p: {min,max,step,labelEvery,marks:[{v,label,color}],decimals,width} */
  CAP.registerFigure('numberLine', function (p) {
    var w = p.width || 640, pad = 28, y = 56, min = p.min, max = p.max, step = p.step || 1, le = p.labelEvery || 1;
    var span = max - min, X = function (v) { return pad + (v - min) / span * (w - 2 * pad); };
    var dec = p.decimals == null ? (String(step).split('.')[1] || '').length : p.decimals;
    var out = '<line x1="' + pad + '" y1="' + y + '" x2="' + (w - pad) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/>';
    out += '<polygon points="' + (w - pad + 10) + ',' + y + ' ' + (w - pad) + ',' + (y - 6) + ' ' + (w - pad) + ',' + (y + 6) + '" fill="' + INK + '"/>';
    var n = Math.round(span / step);
    for (var i = 0; i <= n; i++) {
      var v = min + i * step, big = i % le === 0, x = X(v);
      out += '<line x1="' + x + '" y1="' + (y - (big ? 12 : 7)) + '" x2="' + x + '" y2="' + (y + (big ? 12 : 7)) + '" stroke="' + INK + '" stroke-width="' + (big ? 3 : 2) + '"/>';
      if (big) out += txt(x, y + 32, U.fmtNum(v, dec), { size: 14 });
    }
    (p.marks || []).forEach(function (m) {
      var x = X(m.v), c = m.color || '#dc2626';
      out += '<circle cx="' + x + '" cy="' + y + '" r="7" fill="' + c + '"/>' +
        '<line x1="' + x + '" y1="' + (y - 8) + '" x2="' + x + '" y2="' + (y - 26) + '" stroke="' + c + '" stroke-width="2"/>' +
        txt(x, y - 32, m.label || U.fmtNum(m.v, 4), { fill: c, size: 15, weight: 800 });
    });
    return svg(w, 100, out, 'Droite graduée de ' + min + ' à ' + max);
  });

  /* ---------- Bar model (schéma en barres) for word problems ---------- */
  /**
   * kind 'part'   : parts [a, b] and total      -> {kind:'part', parts:['14','?'], total:'45'}
   * kind 'unit'   : n equal cells of value v    -> {kind:'unit', n:6, v:'14 €', total:'?'}
   * kind 'compare': two bars + difference       -> {kind:'compare', a:{label,val}, b:{label,val}, diff:'?'}
   */
  CAP.registerFigure('barModel', function (p) {
    var w = 520, out = '', col = ['#93c5fd', '#fcd34d', '#86efac', '#f9a8d4'];
    if (p.kind === 'unit') {
      var n = p.n, cw = Math.min(70, 440 / n), x0 = 40;
      for (var i = 0; i < n; i++) {
        out += '<rect x="' + (x0 + i * cw) + '" y="40" width="' + cw + '" height="46" fill="#93c5fd" stroke="' + INK + '" stroke-width="2"/>' + txt(x0 + i * cw + cw / 2, 69, p.v, { size: n > 7 ? 11 : 14 });
      }
      var xe = x0 + n * cw;
      out += '<path d="M' + x0 + ',32 v-8 h' + (n * cw) + ' v8" fill="none" stroke="' + INK + '" stroke-width="2"/>' + txt((x0 + xe) / 2, 18, p.total || '?', { size: 18, fill: '#dc2626', weight: 800 });
      return svg(w, 100, out, 'Schéma en barres : ' + n + ' parts égales');
    }
    if (p.kind === 'compare') {
      var A = p.a, B = p.b, mx = Math.max(A.val, B.val), s = 380 / mx;
      out += '<text x="8" y="40" font-size="14" font-weight="700" fill="' + INK + '">' + A.label + '</text>' +
        '<rect x="110" y="22" width="' + A.val * s + '" height="30" fill="#93c5fd" stroke="' + INK + '" stroke-width="2"/>' + txt(110 + A.val * s / 2, 43, A.text || A.val, { size: 14 });
      out += '<text x="8" y="86" font-size="14" font-weight="700" fill="' + INK + '">' + B.label + '</text>' +
        '<rect x="110" y="68" width="' + B.val * s + '" height="30" fill="#fcd34d" stroke="' + INK + '" stroke-width="2"/>' + txt(110 + B.val * s / 2, 89, B.text || B.val, { size: 14 });
      var lo = Math.min(A.val, B.val), x1 = 110 + lo * s, x2 = 110 + mx * s;
      out += '<rect x="' + x1 + '" y="' + (A.val > B.val ? 22 : 68) + '" width="' + (x2 - x1) + '" height="30" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 4"/>' +
        txt((x1 + x2) / 2, 118, 'écart : ' + (p.diff || '?'), { fill: '#dc2626', size: 15, weight: 800 });
      return svg(w, 130, out, 'Schéma en barres de comparaison');
    }
    // part-whole
    var parts = p.parts, tot = 440, x = 40, sum = parts.reduce(function (a, v, i) { return a + (p.weights ? p.weights[i] : 1); }, 0);
    parts.forEach(function (lab, i) {
      var wi = tot * (p.weights ? p.weights[i] : 1) / sum;
      out += '<rect x="' + x + '" y="40" width="' + wi + '" height="46" fill="' + col[i % 4] + '" stroke="' + INK + '" stroke-width="2"/>' +
        txt(x + wi / 2, 69, lab, { size: 16, fill: String(lab) === '?' ? '#dc2626' : INK, weight: 800 });
      x += wi;
    });
    out += '<path d="M40,32 v-8 h' + tot + ' v8" fill="none" stroke="' + INK + '" stroke-width="2"/>' + txt(40 + tot / 2, 18, p.total || '?', { size: 18, fill: String(p.total || '?') === '?' ? '#dc2626' : INK, weight: 800 });
    return svg(w, 100, out, 'Schéma en barres : parties et total');
  });

  /* ---------- Rectangle on a grid (aire et périmètre) ---------- */
  CAP.registerFigure('rectGrid', function (p) {
    var L = p.w, H = p.h, c = Math.min(34, 420 / L, 220 / H), x0 = 40, y0 = 20, out = '';
    out += '<rect x="' + x0 + '" y="' + y0 + '" width="' + L * c + '" height="' + H * c + '" fill="#dbeafe" stroke="' + INK + '" stroke-width="3"/>';
    for (var i = 1; i < L; i++) out += '<line x1="' + (x0 + i * c) + '" y1="' + y0 + '" x2="' + (x0 + i * c) + '" y2="' + (y0 + H * c) + '" stroke="#60a5fa"/>';
    for (var j = 1; j < H; j++) out += '<line x1="' + x0 + '" y1="' + (y0 + j * c) + '" x2="' + (x0 + L * c) + '" y2="' + (y0 + j * c) + '" stroke="#60a5fa"/>';
    out += txt(x0 + L * c / 2, y0 + H * c + 24, (p.unitL || L) + (p.unit ? ' ' + p.unit : ''), { size: 15 });
    out += txt(x0 - 10, y0 + H * c / 2 + 5, (p.unitH || H) + (p.unit ? ' ' + p.unit : ''), { size: 15, anchor: 'end' });
    return svg(x0 + L * c + 70, y0 + H * c + 36, out, 'Rectangle de ' + L + ' sur ' + H + ' carreaux');
  });

  /* ---------- Base-ten blocks ---------- */
  /** p: {m,c,d,u} counts. Thousands = big cube, hundreds = flat, tens = rod, units = cube. */
  CAP.registerFigure('baseTen', function (p) {
    var out = '', x = 10, y0 = 10;
    function cube(x, y, s, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.5" rx="2"/>'; }
    for (var m = 0; m < (p.m || 0); m++) {
      out += '<g><rect x="' + x + '" y="' + (y0 + 8) + '" width="56" height="56" fill="#ddd6fe" stroke="' + INK + '" stroke-width="2" rx="3"/>' +
        '<polygon points="' + x + ',' + (y0 + 8) + ' ' + (x + 12) + ',' + y0 + ' ' + (x + 68) + ',' + y0 + ' ' + (x + 56) + ',' + (y0 + 8) + '" fill="#c4b5fd" stroke="' + INK + '" stroke-width="1.5"/>' +
        '<polygon points="' + (x + 56) + ',' + (y0 + 8) + ' ' + (x + 68) + ',' + y0 + ' ' + (x + 68) + ',' + (y0 + 56) + ' ' + (x + 56) + ',' + (y0 + 64) + '" fill="#a78bfa" stroke="' + INK + '" stroke-width="1.5"/>' + '</g>';
      x += 82;
    }
    for (var c = 0; c < (p.c || 0); c++) {
      out += '<rect x="' + x + '" y="' + (y0 + 8) + '" width="54" height="54" fill="#fecaca" stroke="' + INK + '" stroke-width="2"/>';
      for (var k = 1; k < 10; k++) { out += '<line x1="' + (x + k * 5.4) + '" y1="' + (y0 + 8) + '" x2="' + (x + k * 5.4) + '" y2="' + (y0 + 62) + '" stroke="#f87171" stroke-width=".7"/><line x1="' + x + '" y1="' + (y0 + 8 + k * 5.4) + '" x2="' + (x + 54) + '" y2="' + (y0 + 8 + k * 5.4) + '" stroke="#f87171" stroke-width=".7"/>'; }
      x += 66;
    }
    for (var d = 0; d < (p.d || 0); d++) {
      out += '<rect x="' + x + '" y="' + (y0 + 8) + '" width="12" height="54" fill="#a7f3d0" stroke="' + INK + '" stroke-width="2"/>';
      for (var q = 1; q < 10; q++) out += '<line x1="' + x + '" y1="' + (y0 + 8 + q * 5.4) + '" x2="' + (x + 12) + '" y2="' + (y0 + 8 + q * 5.4) + '" stroke="#34d399" stroke-width=".7"/>';
      x += 18;
    }
    x += 8;
    for (var u = 0; u < (p.u || 0); u++) { out += cube(x, y0 + 50, 12, '#93c5fd'); x += 16; }
    return svg(Math.max(x + 10, 140), 86, out, 'Blocs : ' + (p.m || 0) + ' milliers, ' + (p.c || 0) + ' centaines, ' + (p.d || 0) + ' dizaines, ' + (p.u || 0) + ' unités');
  });

  /* ---------- Clock ---------- */
  CAP.registerFigure('clock', function (p) {
    var h = p.h % 12, m = p.m, cx = 80, cy = 80, r = 70, out = '';
    out += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
    for (var i = 1; i <= 12; i++) {
      var a = i / 12 * 2 * Math.PI - Math.PI / 2;
      out += txt(cx + 54 * Math.cos(a), cy + 54 * Math.sin(a) + 5, i, { size: 14, weight: 800 });
    }
    for (var t = 0; t < 60; t++) {
      var b = t / 60 * 2 * Math.PI - Math.PI / 2, l = t % 5 === 0 ? 7 : 3;
      out += '<line x1="' + (cx + (r - 2) * Math.cos(b)) + '" y1="' + (cy + (r - 2) * Math.sin(b)) + '" x2="' + (cx + (r - 2 - l) * Math.cos(b)) + '" y2="' + (cy + (r - 2 - l) * Math.sin(b)) + '" stroke="' + INK + '" stroke-width="1.5"/>';
    }
    var ha = (h + m / 60) / 12 * 2 * Math.PI - Math.PI / 2, ma = m / 60 * 2 * Math.PI - Math.PI / 2;
    out += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + 36 * Math.cos(ha)) + '" y2="' + (cy + 36 * Math.sin(ha)) + '" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>';
    out += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + 56 * Math.cos(ma)) + '" y2="' + (cy + 56 * Math.sin(ma)) + '" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>';
    out += '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + INK + '"/>';
    return svg(160, 160, out, 'Horloge indiquant ' + p.h + ' heures ' + m);
  });

  /* ---------- Angle ---------- */
  CAP.registerFigure('angle', function (p) {
    var deg = p.deg, cx = 40, cy = 130, L = 180, rad = deg * Math.PI / 180, out = '';
    var ex = cx + L * Math.cos(rad), ey = cy - L * Math.sin(rad);
    var arc = 'M' + (cx + 40) + ',' + cy + ' A40,40 0 ' + (deg > 180 ? 1 : 0) + ',0 ' + (cx + 40 * Math.cos(rad)) + ',' + (cy - 40 * Math.sin(rad));
    out += '<path d="' + arc + ' L' + cx + ',' + cy + ' Z" fill="#fde68a" opacity=".8"/>';
    out += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + L) + '" y2="' + cy + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
    out += '<line x1="' + cx + '" y1="' + cy + '" x2="' + ex + '" y2="' + ey + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
    if (deg === 90) out += '<path d="M' + (cx + 22) + ',' + cy + ' v-22 h-22" fill="none" stroke="#dc2626" stroke-width="3" transform="translate(0,0)"/>';
    out += txt(cx + 64 * Math.cos(rad / 2), cy - 64 * Math.sin(rad / 2) + 5, deg + '°', { size: 16, weight: 800, fill: '#b45309' });
    return svg(250, 150, out, 'Angle de ' + deg + ' degrés');
  });

  /* ---------- Basic shapes with names ---------- */
  CAP.registerFigure('shapes', function (p) {
    var f = '#c7d2fe', s = INK, items = {
      carre: '<rect x="12" y="12" width="70" height="70" fill="' + f + '" stroke="' + s + '" stroke-width="3"/><path d="M12,24 h12 v-12 M70,12 v12 h12 M82,70 h-12 v12 M24,82 v-12 h-12" fill="none" stroke="#dc2626" stroke-width="2"/>',
      rectangle: '<rect x="8" y="22" width="90" height="52" fill="' + f + '" stroke="' + s + '" stroke-width="3"/>',
      triangle: '<polygon points="50,10 92,82 8,82" fill="' + f + '" stroke="' + s + '" stroke-width="3"/>',
      rectangleTri: '<polygon points="12,10 12,82 92,82" fill="' + f + '" stroke="' + s + '" stroke-width="3"/><path d="M12,70 h12 v12" fill="none" stroke="#dc2626" stroke-width="2"/>',
      losange: '<polygon points="50,8 92,46 50,84 8,46" fill="' + f + '" stroke="' + s + '" stroke-width="3"/>',
      cercle: '<circle cx="50" cy="46" r="38" fill="' + f + '" stroke="' + s + '" stroke-width="3"/><line x1="50" y1="46" x2="88" y2="46" stroke="#dc2626" stroke-width="3"/><circle cx="50" cy="46" r="3" fill="' + s + '"/>',
      parallelogramme: '<polygon points="26,18 96,18 74,76 4,76" fill="' + f + '" stroke="' + s + '" stroke-width="3"/>'
    };
    var names = p.names || Object.keys(items), out = '', x = 0;
    names.forEach(function (n) {
      out += '<g transform="translate(' + x + ',0)">' + items[n] + txt(50, 108, n === 'rectangleTri' ? 'triangle rectangle' : n, { size: 13 }) + '</g>';
      x += 112;
    });
    return svg(x, 120, out, 'Formes géométriques');
  });

  /* ---------- Perpendicular and parallel lines ---------- */
  CAP.registerFigure('lines', function () {
    var out = '<line x1="20" y1="30" x2="200" y2="30" stroke="#2563eb" stroke-width="4"/><line x1="20" y1="70" x2="200" y2="70" stroke="#2563eb" stroke-width="4"/>' +
      txt(110, 105, 'parallèles', { size: 14 }) +
      '<line x1="250" y1="85" x2="400" y2="85" stroke="#dc2626" stroke-width="4"/><line x1="325" y1="10" x2="325" y2="95" stroke="#dc2626" stroke-width="4"/>' +
      '<path d="M325,73 h12 v12" fill="none" stroke="#111" stroke-width="2" transform="translate(-12,0)"/>' + txt(325, 118, 'perpendiculaires', { size: 14 });
    return svg(440, 126, out, 'Droites parallèles et perpendiculaires');
  });

  /* ---------- Circle vocabulary ---------- */
  CAP.registerFigure('circleVocab', function () {
    var out = '<circle cx="110" cy="90" r="70" fill="#e0f2fe" stroke="' + INK + '" stroke-width="3"/>' +
      '<line x1="110" y1="90" x2="180" y2="90" stroke="#dc2626" stroke-width="3"/>' + txt(146, 82, 'rayon', { fill: '#dc2626' }) +
      '<line x1="40" y1="90" x2="180" y2="90" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 4" transform="translate(0,22)"/>' +
      '<line x1="60" y1="140.4" x2="160" y2="39.6" stroke="#059669" stroke-width="3"/>' + txt(70, 60, 'diamètre', { fill: '#059669', size: 13, anchor: 'start' }) +
      '<circle cx="110" cy="90" r="4" fill="' + INK + '"/>' + txt(110, 112, 'centre', { size: 13 });
    return svg(250, 180, out, 'Cercle : centre, rayon, diamètre');
  });

  /* ---------- Static timeline ---------- */
  /** p: {events:[{y:'800', label:'Charlemagne', emoji:'👑'}]} evenly spaced (not to scale) */
  CAP.registerFigure('timeline', function (p) {
    var ev = p.events, w = Math.max(640, ev.length * 120), out = '<line x1="20" y1="80" x2="' + (w - 20) + '" y2="80" stroke="' + INK + '" stroke-width="4"/>';
    ev.forEach(function (e, i) {
      var x = 60 + i * (w - 120) / Math.max(1, ev.length - 1), up = i % 2 === 0;
      out += '<circle cx="' + x + '" cy="80" r="9" fill="' + (e.color || '#7c3aed') + '" stroke="#fff" stroke-width="3"/>' +
        '<line x1="' + x + '" y1="80" x2="' + x + '" y2="' + (up ? 52 : 108) + '" stroke="' + INK + '" stroke-width="2"/>' +
        txt(x, up ? 40 : 128, (e.emoji || '') + ' ' + e.y, { size: 14, weight: 800 }) +
        txt(x, up ? 22 : 148, e.label, { size: 12, weight: 600 });
    });
    return svg(w, 160, out, 'Frise chronologique');
  });

  CAP.fig = function (name, params) {
    var f = CAP.figures[name];
    return f ? f(params || {}) : '<em>[figure ' + U.esc(name) + ' introuvable]</em>';
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = CAP.figures;
})(typeof window !== 'undefined' ? window : globalThis);

/* Shared helpers for widgets. */
(function (root) {
  'use strict';
  var CAP = root.CAP = root.CAP || {};
  var U = CAP.utils, h = U.h;
  var W = CAP.W = {};

  /** Labelled slider. Returns { el, get, set }. */
  W.slider = function (label, min, max, step, value, onInput, fmt) {
    var out = h('span', { class: 'out' }, fmt ? fmt(value) : String(value));
    var input = h('input', { type: 'range', min: min, max: max, step: step, value: value, 'aria-label': label });
    input.addEventListener('input', function () {
      var v = parseFloat(input.value);
      out.textContent = fmt ? fmt(v) : String(v);
      onInput(v);
    });
    return {
      el: h('label', null, label, input, out),
      get: function () { return parseFloat(input.value); },
      set: function (v) { input.value = v; out.textContent = fmt ? fmt(v) : String(v); }
    };
  };

  /** Button with handler. */
  W.btn = function (text, fn, cls) {
    var b = h('button', { type: 'button', class: 'btn ' + (cls || 'secondary small') }, text);
    b.addEventListener('click', fn);
    return b;
  };

  /** Digit string coloured by place-value rank. ranks: array of keys from left to right. */
  W.coloredDigits = function (str, ranks) {
    return str.split('').map(function (ch, i) {
      return '<span style="color:' + (CAP.PV[ranks[i]] || '#1e293b') + ';font-weight:800">' + ch + '</span>';
    }).join('');
  };

  /** Read-only output box that can be refreshed. */
  W.box = function (cls) { return h('div', { class: cls || '' }); };

  if (typeof module !== 'undefined' && module.exports) module.exports = W;
})(typeof window !== 'undefined' ? window : globalThis);

/* Number-sense widgets: place value, base-ten blocks, hundred chart,
   multiplication grid, arrays, sharing, column calculations.            */
(function (root) {
  'use strict';
  var CAP = root.CAP = root.CAP || {};
  var U = CAP.utils, h = U.h, W = CAP.W, R = CAP.registerWidget;

  /* ---------------------------------------------------------------
     placeValue: type a number, see the place-value table, words, blocks
     params: { value: 345678, decimals: false }
     --------------------------------------------------------------- */
  R('placeValue', function (host, p) {
    var value = p.value != null ? String(p.value) : '345678';
    var input = h('input', { type: 'text', inputmode: 'decimal', value: value.replace('.', ','), class: 'input', 'aria-label': 'Un nombre', style: { maxWidth: '220px' } });
    var out = h('div', { class: 'table-wrap' }), words = h('div', { class: 'callout key' }), blocks = h('div', { class: 'figure' });
    function draw() {
      var raw = input.value.replace(/[\s ]/g, '').replace(',', '.');
      if (!/^\d{1,9}(\.\d{1,3})?$/.test(raw)) { out.innerHTML = '<p class="feedback info">Écris un nombre (jusqu\'à 9 chiffres, et 3 chiffres après la virgule).</p>'; words.classList.add('hidden'); blocks.classList.add('hidden'); return; }
      words.classList.remove('hidden');
      var parts = raw.split('.'), ip = parts[0], dp = parts[1] || '';
      var padded = ip.padStart(9, '0');
      var groups = [['millions', padded.slice(0, 3), ['c', 'd', 'u']], ['milliers', padded.slice(3, 6), ['c', 'd', 'u']], ['unités', padded.slice(6), ['c', 'd', 'u']]];
      var rankNames = { c: 'C', d: 'D', u: 'U' };
      var html = '<table class="tbl" style="text-align:center"><thead><tr>';
      var showMil = ip.length > 6, showTh = ip.length > 3;
      groups.forEach(function (g, gi) {
        if (gi === 0 && !showMil) return; if (gi === 1 && !showTh) return;
        html += '<th colspan="3" style="text-align:center">' + g[0] + '</th>';
      });
      if (dp) html += '<th colspan="' + dp.length + '" style="text-align:center">après la virgule</th>';
      html += '</tr><tr>';
      var colorFor = function (gi, k) { return gi === 0 ? ['#7c3aed', '#7c3aed', '#7c3aed'][k] : gi === 1 ? '#7c3aed' : ['#dc2626', '#059669', '#2563eb'][k]; };
      groups.forEach(function (g, gi) {
        if (gi === 0 && !showMil) return; if (gi === 1 && !showTh) return;
        g[2].forEach(function (r) { html += '<th style="text-align:center">' + rankNames[r] + '</th>'; });
      });
      var dnames = ['dixièmes', 'centièmes', 'millièmes'], dkeys = ['t', 'h', 'th'];
      for (var i = 0; i < dp.length; i++) html += '<th style="text-align:center;background:' + CAP.PV[dkeys[i]] + '">' + dnames[i].slice(0, 3) + '.</th>';
      html += '</tr></thead><tbody><tr>';
      var started = false;
      groups.forEach(function (g, gi) {
        if (gi === 0 && !showMil) return; if (gi === 1 && !showTh) return;
        g[1].split('').forEach(function (d, k) {
          var visible = started || d !== '0' || (gi === 2 && k === 2);
          if (visible) started = true;
          var col = gi === 2 ? ['#dc2626', '#059669', '#2563eb'][k] : '#7c3aed';
          html += '<td style="font-size:1.5rem;font-weight:800;color:' + col + '">' + (visible ? d : '') + '</td>';
        });
      });
      dp.split('').forEach(function (d, k) { html += '<td style="font-size:1.5rem;font-weight:800;color:' + CAP.PV[dkeys[k]] + '">' + d + '</td>'; });
      html += '</tr></tbody></table>';
      out.innerHTML = html;
      var n = parseInt(ip, 10);
      var w = U.numberToWords(n) + (dp ? ' virgule ' : '');
      if (dp) w = U.decimalToWords(raw);
      words.innerHTML = '<strong>' + U.fmtNum(parseFloat(raw), 3) + '</strong> se lit : « ' + w + ' » ';
      words.appendChild(CAP.speech.button(w));
      if (dp) {
        var dn = dp.length === 1 ? 'dixièmes' : dp.length === 2 ? 'centièmes' : 'millièmes';
        words.insertAdjacentHTML('beforeend', '<br>Autre lecture : ' + U.numberToWords(n) + ' unité(s) et ' + U.numberToWords(parseInt(dp, 10)) + ' ' + dn + '.');
      }
      if (ip.length <= 4 && !dp) {
        blocks.classList.remove('hidden');
        blocks.innerHTML = CAP.fig('baseTen', { m: +ip.padStart(4, '0')[0], c: +ip.padStart(4, '0')[1], d: +ip.padStart(4, '0')[2], u: +ip.padStart(4, '0')[3] }) +
          '<figcaption>1 cube = 1 000 · 1 plaque = 100 · 1 barre = 10 · 1 petit cube = 1</figcaption>';
      } else blocks.classList.add('hidden');
    }
    input.addEventListener('input', draw);
    host.appendChild(h('div', { class: 'controls' }, h('label', null, 'Écris un nombre : ', input), W.btn('Nombre au hasard', function () { input.value = String(Math.floor(Math.random() * (p.decimals ? 99999 : 999999))).replace(/^(\d+?)(\d{0,2})$/, p.decimals ? '$1,$2' : '$1$2'); draw(); })));
    host.appendChild(out); host.appendChild(words); host.appendChild(blocks);
    draw();
  });

  /* ---------------------------------------------------------------
     baseTen: add / remove blocks and exchange 10 for 1
     params: { start: {c:1,d:2,u:3}, thousands: true }
     --------------------------------------------------------------- */
  R('baseTen', function (host, p) {
    var c = Object.assign({ m: 0, c: 0, d: 0, u: 0 }, p.start || {});
    var NAMES = { m: 'millier', c: 'centaine', d: 'dizaine', u: 'unité' };
    var fig = h('div', { class: 'figure', style: { minHeight: '100px', overflowX: 'auto' } }), val = h('div', { class: 'out center' }), msg = h('div', { class: 'feedback info hidden' });
    var cols = p.thousands === false ? ['c', 'd', 'u'] : ['m', 'c', 'd', 'u'];
    var wrap = h('div', { class: 'grid c4' });
    function value() { return c.m * 1000 + c.c * 100 + c.d * 10 + c.u; }
    function draw() {
      fig.innerHTML = CAP.fig('baseTen', c);
      val.innerHTML = '<span style="font-size:1.8rem">' + U.fmtNum(value()) + '</span> <span class="muted small">(' + U.numberToWords(value()) + ')</span>';
      cols.forEach(function (k) { counters[k].textContent = c[k]; });
      var bad = cols.filter(function (k, i) { return k !== 'm' && c[k] >= 10; });
      if (bad.length) { msg.classList.remove('hidden'); msg.textContent = '💡 Tu as 10 ' + NAMES[bad[0]] + 's ou plus : tu peux les échanger contre 1 ' + NAMES[cols[cols.indexOf(bad[0]) - 1]] + ' !'; }
      else msg.classList.add('hidden');
    }
    var counters = {};
    cols.forEach(function (k, i) {
      counters[k] = h('b', { style: { fontSize: '1.6rem', color: CAP.PV[k] } }, '0');
      var next = cols[i - 1];
      var box = h('div', { class: 'card flat center', style: { borderTop: '6px solid ' + CAP.PV[k] } },
        h('div', { style: { fontWeight: 800, color: CAP.PV[k] } }, NAMES[k] + 's'), counters[k],
        h('div', { class: 'row', style: { justifyContent: 'center', marginTop: '.4rem' } },
          W.btn('－', function () { if (c[k] > 0) { c[k]--; draw(); } }), W.btn('＋', function () { if (c[k] < 30) { c[k]++; draw(); } })),
        next ? h('div', { style: { marginTop: '.4rem' } }, W.btn('10 → 1', function () { if (c[k] >= 10) { c[k] -= 10; c[next]++; draw(); } }, 'ok small')) : null,
        i < cols.length - 1 ? h('div', { style: { marginTop: '.3rem' } }, W.btn('1 → 10', function () { var nk = cols[i + 1]; if (c[k] > 0 && c[nk] + 10 <= 30) { c[k]--; c[nk] += 10; draw(); } }, 'warn small')) : null);
      wrap.appendChild(box);
    });
    host.appendChild(wrap); host.appendChild(msg); host.appendChild(fig); host.appendChild(val);
    host.appendChild(h('div', { class: 'row', style: { justifyContent: 'center', marginTop: '.4rem' } }, W.btn('Tout effacer', function () { c.m = c.c = c.d = c.u = 0; draw(); })));
    draw();
  });

  /* ---------------------------------------------------------------
     hundredChart: multiples and divisibility
     params: { n: 2 }
     --------------------------------------------------------------- */
  R('hundredChart', function (host, p) {
    var n = p.n || 2, grid = h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: '3px', maxWidth: '480px' } });
    var rule = h('div', { class: 'callout key' });
    var RULES = {
      2: 'Un nombre est divisible par 2 s\'il se termine par 0, 2, 4, 6 ou 8 (nombre pair).',
      3: 'Un nombre est divisible par 3 si la somme de ses chiffres est dans la table de 3. Exemple : 134 → 1+3+4 = 8, non. 135 → 1+3+5 = 9, oui.',
      4: 'Un nombre est divisible par 4 si le nombre formé par ses deux derniers chiffres est dans la table de 4. Exemple : 316 → 16 = 4 × 4, oui.',
      5: 'Un nombre est divisible par 5 s\'il se termine par 0 ou 5.',
      9: 'Un nombre est divisible par 9 si la somme de ses chiffres est dans la table de 9. Exemple : 729 → 7+2+9 = 18, oui.',
      10: 'Un nombre est divisible par 10 s\'il se termine par 0.'
    };
    function draw() {
      U.clear(grid);
      for (var i = 1; i <= 100; i++) {
        var on = i % n === 0;
        grid.appendChild(h('div', { style: { padding: '.35rem 0', textAlign: 'center', borderRadius: '8px', fontWeight: 800, background: on ? '#4f46e5' : '#fff', color: on ? '#fff' : '#334155', border: '1px solid #cbd5e1' } }, i));
      }
      rule.innerHTML = '<strong>Multiples de ' + n + '</strong> : ' + U.range(1, 10).map(function (k) { return k * n; }).join(' ; ') + (RULES[n] ? '<br>' + RULES[n] : '');
    }
    var btns = h('div', { class: 'chips' });
    [2, 3, 4, 5, 6, 7, 8, 9, 10].forEach(function (k) { btns.appendChild(W.btn('× ' + k, function () { n = k; draw(); }, 'secondary')); });
    host.appendChild(btns); host.appendChild(grid); host.appendChild(rule);
    draw();
  });

  /* ---------------------------------------------------------------
     multTable: 10 × 10 grid; click a cell to see the array behind it
     --------------------------------------------------------------- */
  R('multTable', function (host, p) {
    var sel = null, mode = 'plain';
    var grid = h('div', { class: 'table-wrap' }), detail = h('div', { class: 'callout key' }, 'Clique sur une case du tableau.');
    function draw() {
      var html = '<table class="tbl" style="text-align:center;min-width:420px"><tr><th>×</th>' + U.range(1, 10).map(function (i) { return '<th style="text-align:center">' + i + '</th>'; }).join('') + '</tr>';
      for (var r = 1; r <= 10; r++) {
        html += '<tr><th style="text-align:center">' + r + '</th>';
        for (var c = 1; c <= 10; c++) {
          var v = r * c, bg = '#fff', col = '#1e293b';
          if (mode === 'squares' && r === c) { bg = '#fde68a'; }
          if (mode === 'doubles' && (r === 2 || c === 2)) { bg = '#bfdbfe'; }
          if (mode === 'nine' && (r === 9 || c === 9)) { bg = '#bbf7d0'; }
          if (mode === 'five' && (r === 5 || c === 5)) { bg = '#fecaca'; }
          if (mode === 'ten' && (r === 10 || c === 10)) { bg = '#ddd6fe'; }
          if (sel && (sel.r === r && sel.c === c)) { bg = '#4f46e5'; col = '#fff'; }
          else if (sel && (sel.r === c && sel.c === r)) { bg = '#a5b4fc'; }
          html += '<td data-r="' + r + '" data-c="' + c + '" style="cursor:pointer;font-weight:700;background:' + bg + ';color:' + col + '">' + v + '</td>';
        }
        html += '</tr>';
      }
      grid.innerHTML = html + '</table>';
      grid.querySelectorAll('td').forEach(function (td) {
        td.addEventListener('click', function () { sel = { r: +td.dataset.r, c: +td.dataset.c }; draw(); showDetail(); });
      });
    }
    function showDetail() {
      var a = sel.r, b = sel.c, dots = '';
      for (var i = 0; i < a; i++) { dots += '<div style="display:flex;gap:3px;margin-bottom:3px">'; for (var j = 0; j < b; j++) dots += '<i style="width:16px;height:16px;border-radius:50%;background:' + (i % 2 ? '#2563eb' : '#60a5fa') + '"></i>'; dots += '</div>'; }
      detail.innerHTML = '<div class="bigmath">' + a + ' × ' + b + ' = ' + a * b + '</div><div class="center">et aussi ' + b + ' × ' + a + ' = ' + a * b + '</div>' +
        '<div style="display:flex;justify-content:center;margin:.6rem 0">' + dots + '</div>' +
        '<div class="center small">' + a + ' lignes de ' + b + ' points. Division : ' + a * b + ' ÷ ' + a + ' = ' + b + ' et ' + a * b + ' ÷ ' + b + ' = ' + a + '.</div>';
    }
    var tips = h('div', { class: 'chips' });
    [['plain', 'Normal'], ['doubles', 'Table de 2 (doubles)'], ['five', 'Table de 5'], ['ten', 'Table de 10'], ['nine', 'Table de 9'], ['squares', 'Les carrés']].forEach(function (m) {
      tips.appendChild(W.btn(m[1], function () { mode = m[0]; draw(); }));
    });
    var tipsText = h('div', { class: 'muted small' }, '🧠 Astuce : comme 3 × 7 = 7 × 3, tu n\'as que 55 produits différents à retenir, pas 100 !');
    host.appendChild(tips); host.appendChild(grid); host.appendChild(detail); host.appendChild(tipsText);
    draw();
  });

  /* ---------------------------------------------------------------
     arrayModel: a × b as an array, split into two easier products
     params: { a: 7, b: 8, split: 5 }
     --------------------------------------------------------------- */
  R('arrayModel', function (host, p) {
    var a = p.a || 7, b = p.b || 8, s = p.split || 5;
    var fig = h('div', { class: 'center' }), txt = h('div', { class: 'bigmath' });
    function draw() {
      s = U.clamp(s, 0, b);
      var cell = 22, w = b * cell + 20, hh = a * cell + 20, out = '';
      for (var i = 0; i < a; i++) for (var j = 0; j < b; j++) {
        out += '<circle cx="' + (14 + j * cell) + '" cy="' + (14 + i * cell) + '" r="8" fill="' + (j < s ? '#2563eb' : '#f59e0b') + '"/>';
      }
      if (s > 0 && s < b) out += '<line x1="' + (14 + (s - 1) * cell + cell / 2) + '" y1="2" x2="' + (14 + (s - 1) * cell + cell / 2) + '" y2="' + (hh - 4) + '" stroke="#dc2626" stroke-width="3" stroke-dasharray="5 4"/>';
      fig.innerHTML = CAP.svg(w, hh, out, a + ' fois ' + b);
      txt.innerHTML = a + ' × ' + b + ' = <span style="color:#2563eb">' + a + ' × ' + s + '</span> + <span style="color:#d97706">' + a + ' × ' + (b - s) + '</span> = ' +
        '<span style="color:#2563eb">' + a * s + '</span> + <span style="color:#d97706">' + a * (b - s) + '</span> = ' + a * b;
    }
    host.appendChild(h('div', { class: 'controls' },
      W.slider('Lignes', 2, 12, 1, a, function (v) { a = v; draw(); }).el,
      W.slider('Colonnes', 2, 12, 1, b, function (v) { b = v; draw(); }).el,
      W.slider('Couper après la colonne', 0, 12, 1, s, function (v) { s = v; draw(); }).el));
    host.appendChild(fig); host.appendChild(txt);
    host.appendChild(h('p', { class: 'muted small' }, '🧠 On découpe un produit difficile en deux produits faciles (tables de 2, 5 ou 10). C\'est la distributivité.'));
    draw();
  });

  /* ---------------------------------------------------------------
     divisionShare: share n objects into k groups
     params: { n: 23, k: 4 }
     --------------------------------------------------------------- */
  R('divisionShare', function (host, p) {
    var n = p.n || 23, k = p.k || 4;
    var fig = h('div', { class: 'figure' }), txt = h('div', { class: 'bigmath' });
    function draw() {
      var q = Math.floor(n / k), r = n % k, html = '<div style="display:flex;flex-wrap:wrap;gap:.6rem;justify-content:center">';
      for (var g = 0; g < k; g++) {
        html += '<div style="border:3px solid #4f46e5;border-radius:12px;padding:.4rem;min-width:70px;min-height:50px;background:#eef2ff"><div class="small muted">Part ' + (g + 1) + '</div><div>' + '🔵'.repeat(q) + '</div></div>';
      }
      html += '</div>';
      if (r) html += '<div style="margin-top:.6rem">Reste : ' + '🟠'.repeat(r) + ' <span class="muted small">(il y a moins d\'objets que de parts, on ne peut plus partager)</span></div>';
      fig.innerHTML = html;
      txt.innerHTML = n + ' = ' + k + ' × ' + q + (r ? ' + ' + r : '') + '<div class="small muted">' + n + ' ÷ ' + k + ' : quotient ' + q + ', reste ' + r + (r === 0 ? ' (division exacte)' : '') + '</div>';
    }
    host.appendChild(h('div', { class: 'controls' },
      W.slider('Objets à partager', 1, 60, 1, n, function (v) { n = v; draw(); }).el,
      W.slider('Nombre de parts', 2, 10, 1, k, function (v) { k = v; draw(); }).el));
    host.appendChild(fig); host.appendChild(txt);
    draw();
  });

  /* ---------------------------------------------------------------
     columnCalc: step-by-step written operations
     params: { op: '+'|'-'|'×'|'÷', a: 4567, b: 2895 }
     --------------------------------------------------------------- */
  function digits(n) { return String(n).split('').map(Number); }

  function stepsAdd(a, b) {
    var A = digits(a).reverse(), B = digits(b).reverse(), len = Math.max(A.length, B.length), carry = 0, steps = [], res = [], names = ['unités', 'dizaines', 'centaines', 'milliers', 'dizaines de mille', 'centaines de mille', 'millions'];
    for (var i = 0; i < len; i++) {
      var x = A[i] || 0, y = B[i] || 0, s = x + y + carry, d = s % 10, nc = Math.floor(s / 10);
      steps.push({ col: i, text: 'Colonne des ' + names[i] + ' : ' + x + ' + ' + y + (carry ? ' + ' + carry + ' (retenue)' : '') + ' = ' + s + (nc ? ' → j\'écris ' + d + ' et je retiens ' + nc : ' → j\'écris ' + d), digit: d, carryOut: nc });
      res.push(d); carry = nc;
    }
    if (carry) { steps.push({ col: len, text: 'Il reste une retenue de ' + carry + ' : je l\'écris à gauche.', digit: carry, carryOut: 0 }); res.push(carry); }
    return { steps: steps, result: parseInt(res.slice().reverse().join(''), 10), A: A, B: B };
  }

  function stepsSub(a, b) {
    var A = digits(a).reverse(), B = digits(b).reverse(), borrow = 0, steps = [], res = [], names = ['unités', 'dizaines', 'centaines', 'milliers', 'dizaines de mille', 'centaines de mille', 'millions'];
    for (var i = 0; i < A.length; i++) {
      var x = A[i], y = (B[i] || 0) + borrow, nb = 0, txt;
      if (x < y) { txt = 'Colonne des ' + names[i] + ' : ' + x + ' − ' + y + ' est impossible. J\'ajoute 10 : ' + (x + 10) + ' − ' + y + ' = ' + (x + 10 - y) + ' et je retiens 1 pour la colonne suivante.'; x += 10; nb = 1; }
      else txt = 'Colonne des ' + names[i] + ' : ' + x + ' − ' + y + ' = ' + (x - y) + (borrow ? ' (' + (B[i] || 0) + ' + 1 de retenue)' : '') + '.';
      steps.push({ col: i, text: txt, digit: x - y, carryOut: nb });
      res.push(x - y); borrow = nb;
    }
    return { steps: steps, result: parseInt(res.slice().reverse().join(''), 10), A: A, B: B };
  }

  function stepsMul(a, b) {
    var B = digits(b).reverse(), steps = [], partials = [], total = 0, places = ['unités', 'dizaines', 'centaines', 'milliers'];
    B.forEach(function (d, i) {
      var pr = a * d * Math.pow(10, i);
      steps.push({ text: 'Je multiplie ' + U.fmtNum(a) + ' par ' + d + ' (' + places[i] + ' de ' + b + (i ? ', donc ' + d * Math.pow(10, i) : '') + ') : ' + U.fmtNum(a) + ' × ' + d * Math.pow(10, i) + ' = ' + U.fmtNum(pr) + '.', partial: pr });
      partials.push(pr); total += pr;
    });
    if (partials.length > 1) steps.push({ text: 'J\'additionne les produits partiels : ' + partials.map(function (v) { return U.fmtNum(v); }).join(' + ') + ' = ' + U.fmtNum(total) + '.', partial: null });
    return { steps: steps, result: total, partials: partials };
  }

  function stepsDiv(a, d) {
    var s = String(a), cur = 0, q = '', steps = [], started = false;
    for (var i = 0; i < s.length; i++) {
      cur = cur * 10 + parseInt(s[i], 10);
      var times = Math.floor(cur / d), prod = times * d, rest = cur - prod;
      if (!started && times === 0) {
        steps.push({ text: 'Je prends ' + cur + ' : c\'est plus petit que ' + d + ', je ne peux pas encore partager. J\'ajoute le chiffre suivant.', q: '' });
        continue;
      }
      started = true;
      q += times;
      steps.push({ text: 'Dans ' + cur + ', combien de fois ' + d + ' ? ' + times + ' fois, car ' + times + ' × ' + d + ' = ' + prod + '. Reste : ' + cur + ' − ' + prod + ' = ' + rest + '.' + (i < s.length - 1 ? ' Je descends le ' + s[i + 1] + '.' : ''), q: q });
      cur = rest;
    }
    var quotient = Math.floor(a / d);
    steps.push({ text: 'Fin : quotient = ' + quotient + ', reste = ' + (a % d) + '. Vérification : ' + d + ' × ' + quotient + ' + ' + (a % d) + ' = ' + (d * quotient + a % d) + '.', q: String(quotient) });
    return { steps: steps, result: quotient, rest: a % d };
  }

  CAP.calcSteps = { add: stepsAdd, sub: stepsSub, mul: stepsMul, div: stepsDiv };

  R('columnCalc', function (host, p) {
    var op = p.op || '+', a = p.a || 4567, b = p.b || 2895, idx = 0, data;
    var inA = h('input', { type: 'text', inputmode: 'numeric', class: 'input', value: a, style: { width: '120px' }, 'aria-label': 'Premier nombre' });
    var inB = h('input', { type: 'text', inputmode: 'numeric', class: 'input', value: b, style: { width: '120px' }, 'aria-label': 'Deuxième nombre' });
    var opSel = h('select', { class: 'input', 'aria-label': 'Opération' }, ['+', '−', '×', '÷'].map(function (o) { return h('option', { value: o, selected: o === (op === '-' ? '−' : op) }, o); }));
    var view = h('div'), log = h('div', { class: 'callout info' }), ctl = h('div', { class: 'row' });
    function compute() {
      a = parseInt(inA.value.replace(/\D/g, ''), 10) || 0; b = parseInt(inB.value.replace(/\D/g, ''), 10) || 0; op = opSel.value; idx = 0;
      if (op === '−' && b > a) { var t = a; a = b; b = t; inA.value = a; inB.value = b; }
      if (op === '÷' && b < 2) { b = 2; inB.value = 2; }
      data = op === '+' ? stepsAdd(a, b) : op === '−' ? stepsSub(a, b) : op === '×' ? stepsMul(a, b) : stepsDiv(a, b);
      draw();
    }
    function draw() {
      var shown = data.steps.slice(0, idx), html = '';
      if (op === '+' || op === '−') {
        var len = Math.max(String(a).length, String(b).length) + 1, A = String(a).padStart(len, ' '), B = String(b).padStart(len, ' ');
        var res = shown.map(function (s) { return s.digit; }).reverse();
        var resStr = res.join('').padStart(len, ' '), carries = '';
        var names = ['u', 'd', 'c', 'm', 'm', 'm', 'm', 'm'];
        var cells = function (str, extra) { return str.split('').map(function (ch, i) { var k = len - 1 - i; var rank = ['u', 'd', 'c', 'm', 'd', 'c', 'm'][k]; return '<td style="width:2.2ch;text-align:center;font-size:1.8rem;font-family:monospace;font-weight:800;color:' + (['#2563eb', '#059669', '#dc2626', '#7c3aed', '#059669', '#dc2626', '#7c3aed'][k]) + '">' + (ch === ' ' ? '&nbsp;' : ch) + '</td>'; }).join(''); };
        var carryRow = '';
        for (var c = len - 1; c >= 0; c--) { var st = data.steps[len - 1 - c]; carryRow += '<td style="text-align:center;color:#dc2626;font-weight:800;font-size:1rem">' + (st && idx > len - 1 - c - 0 && st.carryOut && c > 0 && (len - 1 - c) < idx ? st.carryOut : '') + '</td>'; }
        var carryCells = '';
        for (var cc = 0; cc < len; cc++) { var colFromRight = len - 1 - cc, s2 = data.steps[colFromRight - 1]; carryCells += '<td style="text-align:center;color:#dc2626;font-weight:800">' + (s2 && colFromRight - 1 < idx && s2.carryOut ? s2.carryOut : '') + '</td>'; }
        html = '<table style="margin:auto;border-collapse:collapse"><tr><td></td>' + carryCells + '</tr><tr><td></td>' + cells(A) + '</tr><tr><td style="font-size:1.8rem;font-weight:800">' + op + '</td>' + cells(B) + '</tr>' +
          '<tr><td colspan="' + (len + 1) + '"><hr style="border:2px solid #1e293b;margin:2px 0"></td></tr><tr><td></td>' + cells(resStr) + '</tr></table>';
      } else if (op === '×') {
        html = '<div class="center" style="font-size:1.5rem;font-weight:800;font-family:monospace">' + U.fmtNum(a) + ' × ' + U.fmtNum(b) + '</div>' +
          '<table style="margin:.6rem auto;border-collapse:collapse;font-family:monospace;font-size:1.3rem">' +
          shown.filter(function (s) { return s.partial != null; }).map(function (s, i) { return '<tr><td class="muted" style="padding-right:1rem;font-size:.9rem">produit partiel ' + (i + 1) + '</td><td style="text-align:right;font-weight:800;color:' + ['#2563eb', '#059669', '#dc2626', '#7c3aed'][i] + '">' + U.fmtNum(s.partial) + '</td></tr>'; }).join('') +
          (idx >= data.steps.length ? '<tr><td colspan="2"><hr style="border:2px solid #1e293b"></td></tr><tr><td>total</td><td style="text-align:right;font-weight:800">' + U.fmtNum(data.result) + '</td></tr>' : '') + '</table>';
      } else {
        var qs = shown.length ? shown[shown.length - 1].q : '';
        html = '<div class="center" style="font-size:1.6rem;font-weight:800;font-family:monospace">' + a + ' ÷ ' + b + '</div><div class="center" style="font-size:1.4rem;margin-top:.4rem">Quotient écrit jusqu\'ici : <b style="color:#059669">' + (qs || '…') + '</b>' + (idx >= data.steps.length ? ' &nbsp; reste <b style="color:#dc2626">' + data.rest + '</b>' : '') + '</div>';
      }
      view.innerHTML = html;
      log.innerHTML = shown.length ? shown.map(function (s, i) { return '<div style="' + (i === shown.length - 1 ? 'font-weight:800' : 'opacity:.75') + ';margin-bottom:.3rem">' + (i + 1) + '. ' + U.esc(s.text) + '</div>'; }).join('') : 'Appuie sur « Étape suivante » pour commencer.';
      if (idx >= data.steps.length) log.insertAdjacentHTML('beforeend', '<div class="feedback ok">✔ Résultat : ' + U.fmtNum(data.result) + (op === '÷' ? ' reste ' + data.rest : '') + '</div>');
      next.disabled = idx >= data.steps.length;
    }
    var next = W.btn('Étape suivante ▶', function () { if (idx < data.steps.length) { idx++; draw(); } }, 'btn');
    ctl.appendChild(next);
    ctl.appendChild(W.btn('↺ Recommencer', function () { idx = 0; draw(); }));
    ctl.appendChild(W.btn('Tout voir', function () { idx = data.steps.length; draw(); }));
    ctl.appendChild(W.btn('🔊 Lire la dernière étape', function () { if (idx) CAP.speech.say(data.steps[idx - 1].text); }));
    host.appendChild(h('div', { class: 'controls' }, inA, opSel, inB, W.btn('Calculer', compute, 'btn')));
    host.appendChild(view); host.appendChild(ctl); host.appendChild(log);
    compute();
  });

  /* ---------------------------------------------------------------
     drill: calm practice, no timer. Shows an array on request.
     params: { op: '×', tables: [2,3,4], max: 10 }
     --------------------------------------------------------------- */
  R('drill', function (host, p) {
    var tables = p.tables || [2, 3, 4, 5], op = p.op || '×', cur, streak = 0, good = 0, tot = 0;
    var qEl = h('div', { class: 'bigmath', style: { fontSize: '2.2rem' } }), input = h('input', { type: 'text', inputmode: 'numeric', class: 'input', 'aria-label': 'Ta réponse', style: { maxWidth: '140px', fontSize: '1.4rem' } });
    var fb = h('div', { class: 'feedback info' }, 'Prends ton temps. Ici, pas de chronomètre.'), hintBox = h('div', { class: 'figure hidden' }), stat = h('div', { class: 'small muted' });
    function pick() {
      var t = tables[Math.floor(Math.random() * tables.length)], m = 1 + Math.floor(Math.random() * 10);
      cur = op === '×' ? { a: t, b: m, ans: t * m, txt: t + ' × ' + m } : { a: t * m, b: t, ans: m, txt: (t * m) + ' ÷ ' + t };
      qEl.textContent = cur.txt + ' = ?'; input.value = ''; hintBox.classList.add('hidden'); input.focus();
    }
    function check() {
      if (!input.value.trim()) return;
      tot++;
      if (parseInt(input.value, 10) === cur.ans) { good++; streak++; fb.className = 'feedback ok'; fb.textContent = '✔ ' + cur.txt + ' = ' + cur.ans + (streak >= 3 ? ' · ' + streak + ' d\'affilée !' : ''); CAP.audio.success(); setTimeout(pick, 700); }
      else { streak = 0; fb.className = 'feedback bad'; fb.textContent = '✖ Regarde le tableau de points, puis réessaie.'; showHint(); }
      stat.textContent = good + ' réussite(s) sur ' + tot + ' essai(s)';
    }
    function showHint() {
      var a = op === '×' ? cur.a : cur.b, b = op === '×' ? cur.b : cur.ans, d = '';
      for (var i = 0; i < a; i++) { d += '<div style="display:flex;gap:3px;justify-content:center;margin-bottom:3px">'; for (var j = 0; j < b; j++) d += '<i style="width:14px;height:14px;border-radius:50%;background:' + (i % 2 ? '#2563eb' : '#60a5fa') + '"></i>'; d += '</div>'; }
      hintBox.innerHTML = d + '<div class="small muted">' + a + ' lignes de ' + b + ' points</div>'; hintBox.classList.remove('hidden');
    }
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
    host.appendChild(h('div', { class: 'center' }, qEl, h('div', { class: 'row', style: { justifyContent: 'center' } }, input, W.btn('Vérifier', check, 'btn'), W.btn('💡 Voir les points', function () { showHint(); }), W.btn('Autre calcul', pick))));
    host.appendChild(fb); host.appendChild(hintBox); host.appendChild(stat);
    pick();
  });

  /* ---------------------------------------------------------------
     numberLineExplore: move a marker along a graduated line
     params: { min, max, step, labelEvery, start }
     --------------------------------------------------------------- */
  R('numberLineExplore', function (host, p) {
    var min = p.min, max = p.max, step = p.step || 1, v = p.start != null ? p.start : min;
    var fig = h('div', { class: 'figure' }), info = h('div', { class: 'out center' });
    function draw() {
      fig.innerHTML = CAP.fig('numberLine', { min: min, max: max, step: step, labelEvery: p.labelEvery || 1, marks: [{ v: v, label: U.fmtNum(v, 4) }] });
      info.textContent = U.fmtNum(v, 4);
    }
    host.appendChild(h('div', { class: 'controls' }, W.slider('Déplace le point', min, max, step, v, function (x) { v = Math.round(x * 1e6) / 1e6; draw(); }, function (x) { return U.fmtNum(x, 4); }).el));
    host.appendChild(fig);
    draw();
  });

  /* ---------------------------------------------------------------
     decimalZoom: zoom x10 into a graduated line (0-1 -> 0-0.1 -> ...)
     --------------------------------------------------------------- */
  R('decimalZoom', function (host, p) {
    var lo = p.min || 0, size = p.size || 1, depth = 0, fig = h('div', { class: 'figure' }), msg = h('div', { class: 'callout key' });
    var NAMES = ['unités', 'dixièmes', 'centièmes', 'millièmes'];
    function draw() {
      var step = size / 10, dec = Math.max(0, Math.round(-Math.log10(step)));
      fig.innerHTML = CAP.fig('numberLine', { min: lo, max: lo + size, step: step, labelEvery: 1, decimals: dec, width: 680 });
      msg.innerHTML = 'Chaque graduation vaut <b>' + U.fmtNum(step, 4) + '</b>. L\'intervalle va de ' + U.fmtNum(lo, 4) + ' à ' + U.fmtNum(lo + size, 4) + '. Choisis un petit segment pour zoomer ×10 :';
      var chips = h('div', { class: 'chips', style: { marginTop: '.5rem' } });
      if (depth < 3) for (var i = 0; i < 10; i++) (function (i) {
        chips.appendChild(W.btn('de ' + U.fmtNum(lo + i * step, 4) + ' à ' + U.fmtNum(lo + (i + 1) * step, 4), function () { lo = Math.round((lo + i * step) * 1e6) / 1e6; size = step; depth++; draw(); }));
      })(i);
      else msg.insertAdjacentHTML('beforeend', '<br><b>Tu es au niveau des millièmes : on ne peut plus zoomer !</b>');
      msg.appendChild(chips);
      back.disabled = depth === 0;
    }
    var back = W.btn('◀ Dézoomer', function () { if (depth > 0) { size *= 10; lo = Math.floor(lo / size) * size; lo = Math.round(lo * 1e6) / 1e6; depth--; draw(); } }, 'secondary');
    host.appendChild(fig); host.appendChild(h('div', { class: 'row' }, back, W.btn('↺ Début', function () { lo = p.min || 0; size = p.size || 1; depth = 0; draw(); })));
    host.appendChild(msg); draw();
  });

  if (typeof module !== 'undefined' && module.exports) module.exports = CAP.calcSteps;
})(typeof window !== 'undefined' ? window : globalThis);

/* Fractions, decimals, percentages, proportionality, money. */
(function (root) {
  'use strict';
  var CAP = root.CAP = root.CAP || {};
  var U = CAP.utils, h = U.h, W = CAP.W, R = CAP.registerWidget;

  function gcd(a, b) { return b ? gcd(b, a % b) : a; }

  /* fractionExplorer: bar / disc / number line views of n/d */
  R('fractionExplorer', function (host, p) {
    var den = p.den || 4, num = p.num != null ? p.num : 3, view = 'bar';
    var fig = h('div', { class: 'figure' }), txt = h('div', { class: 'callout key' });
    function draw() {
      num = Math.min(num, den * 2);
      var f = view === 'bar' ? CAP.fig('fractionBar', { den: Math.max(den, 1), num: Math.min(num, den), width: 420 })
        : view === 'disc' ? CAP.fig('fractionCircle', { den: den, num: Math.min(num, den) })
        : CAP.fig('numberLine', { min: 0, max: 2, step: 1 / den, labelEvery: den, decimals: 2, marks: [{ v: num / den, label: num + '/' + den }], width: 640 });
      fig.innerHTML = f;
      var dec = num / den, d = gcd(num, den);
      txt.innerHTML = 'On partage l\'unité en <b>' + den + '</b> parts égales (<b>dénominateur</b> = ' + den + ') et on en prend <b>' + num + '</b> (<b>numérateur</b> = ' + num + '). ' +
        '<div class="bigmath">' + U.frac(num, den) + ' ≈ ' + U.fmtNum(dec, 3) + '</div>' +
        (num > den ? 'Cette fraction est <b>supérieure à 1</b> : numérateur plus grand que le dénominateur. ' : num === den ? 'Cette fraction est égale à <b>1 entier</b>. ' : '') +
        (d > 1 && num > 0 ? 'On peut simplifier : ' + U.frac(num, den) + ' = ' + U.frac(num / d, den / d) + '.' : '');
    }
    var views = h('div', { class: 'chips' }, [['bar', 'Barre'], ['disc', 'Disque'], ['line', 'Droite graduée']].map(function (v) { return W.btn(v[1], function () { view = v[0]; draw(); }); }));
    host.appendChild(views);
    host.appendChild(h('div', { class: 'controls' },
      W.slider('Parts (dénominateur)', 1, 12, 1, den, function (v) { den = v; draw(); }).el,
      W.slider('Parts prises (numérateur)', 0, 24, 1, num, function (v) { num = v; draw(); }).el));
    host.appendChild(fig); host.appendChild(txt); draw();
  });

  /* fractionWall: equivalent fractions at a glance */
  R('fractionWall', function (host, p) {
    var dens = p.dens || [1, 2, 3, 4, 5, 6, 8, 10, 12], sel = null, wrap = h('div'), info = h('div', { class: 'callout key' }, 'Clique sur une part du mur pour voir les parts de même taille.');
    var colors = ['#c7d2fe', '#fde68a', '#bbf7d0', '#fecaca', '#bae6fd', '#e9d5ff', '#fed7aa', '#d9f99d', '#fbcfe8'];
    function draw() {
      U.clear(wrap);
      dens.forEach(function (d, ri) {
        var row = h('div', { style: { display: 'flex', marginBottom: '3px' } });
        for (var i = 0; i < d; i++) (function (i) {
          var same = sel && Math.abs(sel.n / sel.d - (i + 1) / d) < 1e-9;
          var b = h('button', { type: 'button', style: { flex: 1, border: '2px solid #1e293b', background: same ? '#4f46e5' : colors[ri % colors.length], color: same ? '#fff' : '#1e293b', fontWeight: 800, minHeight: '40px', padding: 0, marginRight: '-2px', fontSize: d > 8 ? '.7rem' : '.9rem' }, 'aria-label': (i + 1) + ' sur ' + d }, (i + 1) + '/' + d);
          b.addEventListener('click', function () { sel = { n: i + 1, d: d }; draw(); });
          row.appendChild(b);
        })(i);
        wrap.appendChild(row);
      });
      if (sel) {
        var eq = [];
        dens.forEach(function (d) { var n = sel.n / sel.d * d; if (Math.abs(n - Math.round(n)) < 1e-9 && n > 0) eq.push(Math.round(n) + '/' + d); });
        info.innerHTML = '<b>' + sel.n + '/' + sel.d + '</b> = ' + eq.join(' = ') + '. Ces fractions sont <b>équivalentes</b> : elles représentent la même quantité.';
      }
    }
    host.appendChild(wrap); host.appendChild(info); draw();
  });

  /* fractionCompare: two fractions side by side */
  R('fractionCompare', function (host, p) {
    var A = { n: p.a ? p.a[0] : 3, d: p.a ? p.a[1] : 4 }, B = { n: p.b ? p.b[0] : 2, d: p.b ? p.b[1] : 3 };
    var fig = h('div', { class: 'figure' }), res = h('div', { class: 'bigmath' });
    function draw() {
      A.n = Math.min(A.n, A.d); B.n = Math.min(B.n, B.d);
      fig.innerHTML = CAP.fig('fractionBar', { den: A.d, num: A.n, width: 420, color: '#2563eb' }) + CAP.fig('fractionBar', { den: B.d, num: B.n, width: 420, color: '#d97706' });
      var a = A.n / A.d, b = B.n / B.d, sym = Math.abs(a - b) < 1e-9 ? '=' : a > b ? '>' : '<';
      res.innerHTML = '<span style="color:#2563eb">' + U.frac(A.n, A.d) + '</span> &nbsp;' + sym + '&nbsp; <span style="color:#d97706">' + U.frac(B.n, B.d) + '</span>';
    }
    host.appendChild(h('div', { class: 'controls' },
      W.slider('Bleu : parts', 1, 12, 1, A.d, function (v) { A.d = v; draw(); }).el, W.slider('Bleu : prises', 0, 12, 1, A.n, function (v) { A.n = v; draw(); }).el));
    host.appendChild(h('div', { class: 'controls' },
      W.slider('Orange : parts', 1, 12, 1, B.d, function (v) { B.d = v; draw(); }).el, W.slider('Orange : prises', 0, 12, 1, B.n, function (v) { B.n = v; draw(); }).el));
    host.appendChild(fig); host.appendChild(res); draw();
  });

  /* percentGrid: 100 squares */
  R('percentGrid', function (host, p) {
    var k = p.k != null ? p.k : 25, grid = h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: '2px', maxWidth: '300px', margin: '0 auto' } }), txt = h('div', { class: 'callout key center' });
    function draw() {
      U.clear(grid);
      for (var i = 0; i < 100; i++) grid.appendChild(h('div', { style: { aspectRatio: '1', background: i < k ? '#4f46e5' : '#fff', border: '1px solid #94a3b8', borderRadius: '2px' } }));
      var g = gcd(k, 100);
      txt.innerHTML = '<b>' + k + ' carreaux sur 100</b> = ' + U.frac(k, 100) + ' = <b>' + k + ' %</b> = <b>' + U.fmtNum(k / 100, 2) + '</b>' + (k > 0 && g > 1 ? '<br>Simplifiée : ' + U.frac(k / g, 100 / g) : '');
    }
    var quick = h('div', { class: 'chips' }, [10, 25, 50, 75, 100].map(function (v) { return W.btn(v + ' %', function () { k = v; s.set(v); draw(); }); }));
    var s = W.slider('Pourcentage', 0, 100, 1, k, function (v) { k = v; draw(); }, function (v) { return v + ' %'; });
    host.appendChild(quick); host.appendChild(h('div', { class: 'controls' }, s.el)); host.appendChild(grid); host.appendChild(txt); draw();
  });

  /* ratioTable: scale a recipe */
  R('ratioTable', function (host, p) {
    var rows = p.rows || [['Personnes', 4], ['Farine (g)', 200], ['Œufs', 3], ['Lait (mL)', 250]], k = p.k || 1, base = p.base || 1;
    var tbl = h('div', { class: 'table-wrap' }), note = h('div', { class: 'callout key' });
    function draw() {
      var html = '<table class="tbl" style="text-align:center"><tr><th>Recette de base</th>' + rows.map(function (r) { return '<th style="text-align:center">' + r[0] + '</th>'; }).join('') + '</tr>' +
        '<tr><td>Quantités</td>' + rows.map(function (r) { return '<td>' + U.fmtNum(r[1]) + '</td>'; }).join('') + '</tr>' +
        '<tr><td style="background:#eef2ff"><b>× ' + U.fmtNum(k) + '</b></td>' + rows.map(function (r) { return '<td style="background:#eef2ff;font-weight:800;color:#4f46e5">' + U.fmtNum(Math.round(r[1] * k * 100) / 100) + '</td>'; }).join('') + '</tr></table>';
      tbl.innerHTML = html;
      note.innerHTML = 'On multiplie <b>toutes</b> les quantités par le même nombre (<b>coefficient de proportionnalité</b> = ' + U.fmtNum(k) + '). Si le nombre de personnes est multiplié par ' + U.fmtNum(k) + ', la farine, les œufs et le lait le sont aussi.';
    }
    host.appendChild(h('div', { class: 'controls' }, W.slider('Coefficient', 0.5, 6, 0.5, k, function (v) { k = v; draw(); }, function (v) { return '× ' + U.fmtNum(v); }).el));
    host.appendChild(tbl); host.appendChild(note); draw();
  });

  /* euros: build an amount with coins and notes (decimals in context) */
  R('euros', function (host, p) {
    var items = [[50, '50 €', '#86efac'], [20, '20 €', '#93c5fd'], [10, '10 €', '#fca5a5'], [5, '5 €', '#d1d5db'], [2, '2 €', '#fcd34d'], [1, '1 €', '#fde68a'], [0.5, '0,50 €', '#fdba74'], [0.2, '0,20 €', '#fdba74'], [0.1, '0,10 €', '#fdba74'], [0.05, '0,05 €', '#fb923c'], [0.01, '0,01 €', '#b45309']];
    var total = 0, out = h('div', { class: 'bigmath' }), pile = h('div', { class: 'chips' }), goal = p.goal, msg = h('div', { class: 'feedback info' });
    function draw() {
      total = Math.round(total * 100) / 100;
      out.innerHTML = 'Total : ' + U.fmtNum(total, 2) + ' €';
      if (goal != null) { msg.textContent = total === goal ? '✔ Bravo, tu as exactement ' + U.fmtNum(goal, 2) + ' €' : 'Objectif : ' + U.fmtNum(goal, 2) + ' €' + (total > goal ? ' (tu dépasses de ' + U.fmtNum(total - goal, 2) + ' €)' : ' (il manque ' + U.fmtNum(goal - total, 2) + ' €)'); }
    }
    var btns = h('div', { class: 'chips' });
    items.forEach(function (it) {
      var b = h('button', { type: 'button', class: 'chip', style: { background: it[2], fontWeight: 800 } }, it[1]);
      b.addEventListener('click', function () { total += it[0]; pile.appendChild(h('span', { class: 'chip', style: { background: it[2] } }, it[1])); draw(); });
      btns.appendChild(b);
    });
    host.appendChild(btns); host.appendChild(pile); host.appendChild(out); if (goal != null) host.appendChild(msg);
    host.appendChild(W.btn('Vider la caisse', function () { total = 0; U.clear(pile); draw(); }));
    draw();
  });

  /* probBag: bag of coloured balls, repeated draws */
  R('probBag', function (host, p) {
    var counts = { rouge: p.rouge != null ? p.rouge : 3, bleu: p.bleu != null ? p.bleu : 2, vert: p.vert != null ? p.vert : 1 };
    var COL = { rouge: '#ef4444', bleu: '#3b82f6', vert: '#22c55e' };
    var tally = { rouge: 0, bleu: 0, vert: 0 }, n = 0, bag = h('div', { class: 'figure' }), res = h('div', { class: 'callout key' }), last = h('div', { class: 'out center' });
    function total() { return counts.rouge + counts.bleu + counts.vert; }
    function draw() {
      var html = '<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">';
      Object.keys(counts).forEach(function (c) { for (var i = 0; i < counts[c]; i++) html += '<i style="width:30px;height:30px;border-radius:50%;background:' + COL[c] + ';display:inline-block"></i>'; });
      bag.innerHTML = html + '</div>';
      var t = total(), rows = Object.keys(counts).map(function (c) {
        return '<tr><td style="color:' + COL[c] + ';font-weight:800">' + c + '</td><td>' + counts[c] + ' chance(s) sur ' + t + '</td><td>' + U.fmtNum(t ? counts[c] / t * 100 : 0, 1) + ' %</td><td>' + tally[c] + ' / ' + n + (n ? ' (' + U.fmtNum(tally[c] / n * 100, 1) + ' %)' : '') + '</td></tr>';
      }).join('');
      res.innerHTML = '<table class="tbl"><tr><th>Couleur</th><th>Probabilité</th><th>En %</th><th>Tirages réels</th></tr>' + rows + '</table><p class="small muted">Plus tu tires de fois, plus les tirages réels se rapprochent de la probabilité.</p>';
    }
    function draw1(k) {
      for (var i = 0; i < k; i++) {
        var r = Math.random() * total(), acc = 0, pick;
        for (var c in counts) { acc += counts[c]; if (r < acc) { pick = c; break; } }
        if (!pick) return; tally[pick]++; n++;
        if (k === 1) last.innerHTML = 'Tu as tiré : <span style="color:' + COL[pick] + '">● ' + pick + '</span>';
      }
      if (k > 1) last.textContent = k + ' tirages effectués.';
      draw();
    }
    ['rouge', 'bleu', 'vert'].forEach(function (c) {
      host.appendChild(h('div', { class: 'controls' }, W.slider('Billes ' + c + 's', 0, 10, 1, counts[c], function (v) { counts[c] = v; tally = { rouge: 0, bleu: 0, vert: 0 }; n = 0; draw(); }).el));
    });
    host.appendChild(bag);
    host.appendChild(h('div', { class: 'row' }, W.btn('🎲 Tirer 1 bille', function () { draw1(1); }, 'btn'), W.btn('× 10', function () { draw1(10); }), W.btn('× 100', function () { draw1(100); }), W.btn('Remettre à zéro', function () { tally = { rouge: 0, bleu: 0, vert: 0 }; n = 0; last.textContent = ''; draw(); })));
    host.appendChild(last); host.appendChild(res); draw();
  });

  /* barChart: read a bar chart, click a bar to read its value */
  R('barChart', function (host, p) {
    var labels = p.labels, values = p.values, max = Math.max.apply(null, values), unit = p.unit || '', fig = h('div', { class: 'figure' }), info = h('div', { class: 'callout key' }, 'Clique sur une barre pour lire sa valeur.');
    var step = p.step || Math.ceil(max / 5);
    var top = Math.ceil(max / step) * step, W_ = 560, H = 260, left = 50, bw = (W_ - left - 20) / values.length;
    var out = '';
    for (var g = 0; g <= top; g += step) { var y = H - 30 - g / top * (H - 60); out += '<line x1="' + left + '" y1="' + y + '" x2="' + (W_ - 10) + '" y2="' + y + '" stroke="#cbd5e1"/>' + CAP.svgText(left - 6, y + 4, g, { anchor: 'end', size: 12 }); }
    values.forEach(function (v, i) {
      var bh = v / top * (H - 60), x = left + i * bw + bw * 0.15;
      out += '<rect data-i="' + i + '" x="' + x + '" y="' + (H - 30 - bh) + '" width="' + bw * 0.7 + '" height="' + bh + '" fill="' + ['#6366f1', '#f59e0b', '#10b981', '#ec4899', '#06b6d4', '#8b5cf6'][i % 6] + '" style="cursor:pointer"/>' + CAP.svgText(x + bw * 0.35, H - 12, labels[i], { size: 12 });
    });
    out += '<line x1="' + left + '" y1="' + (H - 30) + '" x2="' + (W_ - 10) + '" y2="' + (H - 30) + '" stroke="#1e293b" stroke-width="2"/><line x1="' + left + '" y1="20" x2="' + left + '" y2="' + (H - 30) + '" stroke="#1e293b" stroke-width="2"/>';
    fig.innerHTML = (p.title ? '<div style="font-weight:800">' + U.esc(p.title) + '</div>' : '') + CAP.svg(W_, H, out, p.title || 'Diagramme en barres');
    fig.querySelectorAll('rect[data-i]').forEach(function (r) { r.addEventListener('click', function () { var i = +r.dataset.i; info.innerHTML = '<b>' + U.esc(labels[i]) + '</b> : ' + values[i] + ' ' + unit; }); });
    host.appendChild(fig); host.appendChild(info);
  });

  if (typeof module !== 'undefined' && module.exports) module.exports = {};
})(typeof window !== 'undefined' ? window : globalThis);

/* Measures and geometry: clock, units, area and perimeter, angles, symmetry. */
(function (root) {
  'use strict';
  var CAP = root.CAP = root.CAP || {};
  var U = CAP.utils, h = U.h, W = CAP.W, R = CAP.registerWidget;

  /* clockWidget: analogue + digital + words; optional duration calculator */
  function timeWords(hh, mm) {
    var H = hh % 24, h12 = H % 12 === 0 ? 12 : H % 12, nxt = (H + 1) % 12 === 0 ? 12 : (H + 1) % 12;
    var hn = function (n) { return n === 12 && H === 0 ? 'minuit' : n === 12 && H === 12 ? 'midi' : n + (n === 1 ? ' heure' : ' heures'); };
    var base = H === 0 && mm === 0 ? 'minuit' : H === 12 && mm === 0 ? 'midi' : null;
    if (base) return 'Il est ' + base + '.';
    if (mm === 0) return 'Il est ' + hn(h12) + '.';
    if (mm === 15) return 'Il est ' + hn(h12) + ' et quart.';
    if (mm === 30) return 'Il est ' + hn(h12) + ' et demie.';
    if (mm === 45) return 'Il est ' + (nxt === 12 ? (H + 1 === 12 ? 'midi' : 'minuit') : nxt + ' heure' + (nxt > 1 ? 's' : '')) + ' moins le quart.';
    if (mm < 30) return 'Il est ' + hn(h12) + ' ' + mm + '.';
    return 'Il est ' + (nxt === 12 ? (H + 1 === 12 ? 'midi' : 'minuit') : nxt + ' heure' + (nxt > 1 ? 's' : '')) + ' moins ' + (60 - mm) + '.';
  }
  CAP.timeWords = timeWords;

  R('clockWidget', function (host, p) {
    var hh = p.h != null ? p.h : 3, mm = p.m != null ? p.m : 15, fig = h('div', { class: 'center' }), dig = h('div', { class: 'bigmath' }), words = h('div', { class: 'callout key center' });
    function draw() {
      fig.innerHTML = CAP.fig('clock', { h: hh, m: mm });
      var pad = function (n) { return (n < 10 ? '0' : '') + n; };
      dig.innerHTML = '<span style="color:#dc2626">' + hh + '</span> h <span style="color:#2563eb">' + pad(mm) + '</span> &nbsp;·&nbsp; ' + pad(hh % 24) + ':' + pad(mm);
      words.innerHTML = '<b>' + timeWords(hh, mm) + '</b> ';
      words.appendChild(CAP.speech.button(timeWords(hh, mm)));
      if (hh >= 1 && hh <= 12) words.insertAdjacentHTML('beforeend', '<br><span class="small">Le matin : ' + hh + ' h ' + pad(mm) + ' · l\'après-midi : ' + (hh + 12) + ' h ' + pad(mm) + '</span>');
    }
    host.appendChild(h('div', { class: 'controls' },
      W.slider('Heures', 0, 23, 1, hh, function (v) { hh = v; draw(); }).el,
      W.slider('Minutes', 0, 59, 1, mm, function (v) { mm = v; draw(); }).el));
    host.appendChild(h('div', { class: 'chips' }, [['Pile', 0], ['et quart', 15], ['et demie', 30], ['moins le quart', 45]].map(function (q) { return W.btn(q[0], function () { mm = q[1]; draw(); }); })));
    host.appendChild(fig); host.appendChild(dig); host.appendChild(words); draw();
  });

  /* duration: from start to end */
  R('durationCalc', function (host, p) {
    var s = { h: p.sh != null ? p.sh : 8, m: p.sm != null ? p.sm : 45 }, e = { h: p.eh != null ? p.eh : 11, m: p.em != null ? p.em : 20 };
    var out = h('div', { class: 'callout key' }), fig = h('div', { class: 'figure' });
    function draw() {
      var a = s.h * 60 + s.m, b = e.h * 60 + e.m; if (b < a) b += 24 * 60;
      var d = b - a, steps = [];
      var mid = Math.ceil(a / 60) * 60;
      if (a % 60 !== 0 && mid < b) { steps.push('de ' + s.h + ' h ' + (s.m < 10 ? '0' : '') + s.m + ' à ' + (Math.floor(mid / 60) % 24) + ' h : ' + (mid - a) + ' min'); steps.push('de ' + (Math.floor(mid / 60) % 24) + ' h à ' + (Math.floor(b / 60) % 24) + ' h : ' + (Math.floor(b / 60) - Math.floor(mid / 60)) + ' h'); if (b % 60) steps.push('de ' + (Math.floor(b / 60) % 24) + ' h à ' + (Math.floor(b / 60) % 24) + ' h ' + (e.m < 10 ? '0' : '') + e.m + ' : ' + (b % 60) + ' min'); }
      out.innerHTML = '<b>Durée : ' + Math.floor(d / 60) + ' h ' + d % 60 + ' min</b> (' + d + ' minutes)<br><span class="small">Méthode « par étapes » : ' + (steps.length ? steps.join(' + ') + ' = ' + Math.floor(d / 60) + ' h ' + d % 60 + ' min' : 'compte les heures puis les minutes') + '</span>';
      fig.innerHTML = '<div style="display:flex;justify-content:center;gap:2rem;flex-wrap:wrap">' + CAP.fig('clock', s) + '<div style="align-self:center;font-size:2rem">➜</div>' + CAP.fig('clock', e) + '</div>';
    }
    host.appendChild(h('div', { class: 'controls' }, W.slider('Début : heure', 0, 23, 1, s.h, function (v) { s.h = v; draw(); }).el, W.slider('minutes', 0, 55, 5, s.m, function (v) { s.m = v; draw(); }).el));
    host.appendChild(h('div', { class: 'controls' }, W.slider('Fin : heure', 0, 23, 1, e.h, function (v) { e.h = v; draw(); }).el, W.slider('minutes', 0, 55, 5, e.m, function (v) { e.m = v; draw(); }).el));
    host.appendChild(fig); host.appendChild(out); draw();
  });

  /* areaPerimeter: rectangle with sliders */
  R('areaPerimeter', function (host, p) {
    var L = p.w || 6, H = p.h || 4, unit = p.unit || 'cm', fig = h('div', { class: 'figure' }), txt = h('div', { class: 'callout key' });
    function draw() {
      fig.innerHTML = CAP.fig('rectGrid', { w: L, h: H, unit: unit });
      txt.innerHTML = '<b>Périmètre</b> (le tour) = ' + L + ' + ' + H + ' + ' + L + ' + ' + H + ' = <b>' + 2 * (L + H) + ' ' + unit + '</b><br>' +
        '<b>Aire</b> (la surface : combien de carreaux ?) = ' + L + ' × ' + H + ' = <b>' + L * H + ' ' + unit + '²</b> <span class="small muted">(' + H + ' lignes de ' + L + ' carreaux)</span>';
    }
    host.appendChild(h('div', { class: 'controls' },
      W.slider('Longueur', 1, 12, 1, L, function (v) { L = v; draw(); }).el,
      W.slider('Largeur', 1, 8, 1, H, function (v) { H = v; draw(); }).el));
    host.appendChild(fig); host.appendChild(txt); draw();
  });

  /* unitTable: put a measure into the conversion table */
  var UNITS = {
    longueur: { cols: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], w: 1, title: 'Longueurs' },
    masse: { cols: ['t', 'q', 'kg', 'hg', 'dag', 'g'], w: 1, title: 'Masses' },
    capacite: { cols: ['hL', 'daL', 'L', 'dL', 'cL', 'mL'], w: 1, title: 'Contenances' },
    aire: { cols: ['km²', 'hm²', 'dam²', 'm²', 'dm²', 'cm²', 'mm²'], w: 2, title: 'Aires' }
  };
  R('unitTable', function (host, p) {
    var kind = p.kind || 'longueur', val = p.value != null ? String(p.value) : '3,45', unit = p.unit || 'm', to = p.to || 'cm';
    var kindSel = h('select', { class: 'input' }, Object.keys(UNITS).map(function (k) { return h('option', { value: k, selected: k === kind }, UNITS[k].title); }));
    var input = h('input', { type: 'text', class: 'input', value: val, inputmode: 'decimal', style: { width: '110px' }, 'aria-label': 'Nombre' });
    var unitSel = h('select', { class: 'input' }), toSel = h('select', { class: 'input' }), tbl = h('div', { class: 'table-wrap' }), res = h('div', { class: 'callout key' });
    function fillUnits() {
      var cols = UNITS[kind].cols;
      [unitSel, toSel].forEach(function (s, i) { U.clear(s); cols.forEach(function (c) { s.appendChild(h('option', { value: c, selected: c === (i ? to : unit) }, c)); }); });
      if (cols.indexOf(unit) === -1) { unit = cols[Math.min(3, cols.length - 1)]; unitSel.value = unit; }
      if (cols.indexOf(to) === -1) { to = cols[cols.length - 1]; toSel.value = to; }
    }
    function draw() {
      kind = kindSel.value; var cols = UNITS[kind].cols, w = UNITS[kind].w; unit = unitSel.value || unit; to = toSel.value || to;
      var raw = input.value.replace(/\s/g, '').replace(',', '.');
      if (!/^\d+(\.\d+)?$/.test(raw)) { res.textContent = 'Écris un nombre positif (exemple : 3,45).'; return; }
      var parts = raw.split('.'), ip = parts[0], dp = parts[1] || '';
      var ui = cols.indexOf(unit), cells = {}; // cells[col] = array of w digits (left to right)
      cols.forEach(function (c) { cells[c] = new Array(w).fill(''); });
      // integer part: right-aligned at the unit column
      var ipd = ip.split('').reverse();
      ipd.forEach(function (d, k) { var ci = ui - Math.floor(k / w), pos = w - 1 - (k % w); if (ci >= 0) cells[cols[ci]][pos] = d; else cells.overflow = true; });
      dp.split('').forEach(function (d, k) { var ci = ui + Math.floor(k / w), pos = k % w; if (ci < cols.length) cells[cols[ci]][pos] = d; });
      var html = '<table class="tbl" style="text-align:center;min-width:420px"><tr>' + cols.map(function (c) { return '<th colspan="' + w + '" style="text-align:center;' + (c === unit ? 'background:#4f46e5' : c === to ? 'background:#d97706' : '') + '">' + c + '</th>'; }).join('') + '</tr><tr>' +
        cols.map(function (c) { return cells[c].map(function (d, k) { var isLastInt = c === unit && k === w - 1; return '<td style="font-size:1.5rem;font-weight:800;' + (isLastInt ? 'border-right:4px solid #dc2626;' : '') + (c === unit ? 'background:#eef2ff' : '') + '">' + d + '</td>'; }).join(''); }).join('') + '</tr></table>';
      tbl.innerHTML = html;
      var ti = cols.indexOf(to), shift = (ti - ui) * w, num = parseFloat(raw) * Math.pow(10, shift);
      res.innerHTML = '<b>' + U.fmtNum(parseFloat(raw), 6) + ' ' + unit + ' = ' + U.fmtNum(Math.round(num * 1e9) / 1e9, 9) + ' ' + to + '</b><br><span class="small">La virgule (trait rouge) se place après le chiffre des <b>' + unit + '</b>. Pour passer en ' + to + ', ' + (shift === 0 ? 'rien ne change.' : 'on décale de ' + Math.abs(shift) + ' rang' + (Math.abs(shift) > 1 ? 's' : '') + ' vers la ' + (shift > 0 ? 'droite' : 'gauche') + ' (le nombre ' + (shift > 0 ? 'grandit' : 'diminue') + ').') + '</span>';
    }
    kindSel.addEventListener('change', function () { kind = kindSel.value; fillUnits(); draw(); });
    [input, unitSel, toSel].forEach(function (e) { e.addEventListener('input', draw); e.addEventListener('change', draw); });
    fillUnits();
    host.appendChild(h('div', { class: 'controls' }, kindSel, input, unitSel, h('span', null, '→'), toSel));
    host.appendChild(tbl); host.appendChild(res); draw();
  });

  /* angleWidget */
  R('angleWidget', function (host, p) {
    var deg = p.deg != null ? p.deg : 90, fig = h('div', { class: 'figure' }), txt = h('div', { class: 'callout key center' });
    function draw() {
      fig.innerHTML = CAP.fig('angle', { deg: deg });
      var name = deg === 0 ? 'nul' : deg < 90 ? 'aigu (plus petit qu\'un angle droit)' : deg === 90 ? 'droit (comme le coin d\'une feuille ou d\'une équerre)' : deg < 180 ? 'obtus (plus grand qu\'un angle droit)' : 'plat (une ligne droite)';
      txt.innerHTML = 'Angle de <b>' + deg + '°</b> : c\'est un angle <b>' + name + '</b>.';
    }
    host.appendChild(h('div', { class: 'controls' }, W.slider('Ouverture de l\'angle', 0, 180, 5, deg, function (v) { deg = v; draw(); }, function (v) { return v + '°'; }).el));
    host.appendChild(h('div', { class: 'chips' }, [[45, '45°'], [90, '90° droit'], [120, '120°'], [180, '180° plat']].map(function (a) { return W.btn(a[1], function () { deg = a[0]; draw(); }); })));
    host.appendChild(fig); host.appendChild(txt); draw();
  });

  /* symmetry: draw on the left, see the mirror on the right */
  R('symmetry', function (host, p) {
    var n = p.n || 8, half = n / 2, on = {}, wrap = h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(' + n + ', 1fr)', gap: '2px', maxWidth: '420px', margin: '0 auto', position: 'relative' } });
    var axis = h('div', { class: 'small muted center' }, 'La ligne rouge est l\'axe de symétrie. Colorie à gauche : le miroir colorie à droite !');
    function draw() {
      U.clear(wrap);
      for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) (function (r, c) {
        var left = c < half, key = r + ',' + (left ? c : n - 1 - c), isOn = !!on[key];
        var b = h('button', { type: 'button', 'aria-label': 'case', style: { aspectRatio: '1', border: '1px solid #94a3b8', background: isOn ? (left ? '#4f46e5' : '#f59e0b') : '#fff', padding: 0, borderRight: c === half - 1 ? '4px solid #dc2626' : '', cursor: left ? 'pointer' : 'default' } });
        if (left) b.addEventListener('click', function () { on[key] = !on[key]; draw(); });
        wrap.appendChild(b);
      })(r, c);
    }
    host.appendChild(wrap); host.appendChild(axis); host.appendChild(W.btn('Effacer', function () { on = {}; draw(); })); draw();
  });

  if (typeof module !== 'undefined' && module.exports) module.exports = {};
})(typeof window !== 'undefined' ? window : globalThis);

/* Conjugation engine for the verbs of the cycle 3 programme.
   Tenses: présent, imparfait, futur, passé composé, passé simple (3rd persons). */
(function (root) {
  'use strict';
  var CAP = root.CAP = root.CAP || {};

  var PRON = ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'];
  var IMP_END = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];
  var FUT_END = ['ai', 'as', 'a', 'ons', 'ez', 'ont'];
  var PRES_ER = ['e', 'es', 'e', 'ons', 'ez', 'ent'];
  var PRES_IR = ['is', 'is', 'it', 'issons', 'issez', 'issent'];
  var AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'];
  var ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];

  var V = {
    'être': { g: 3, aux: 'avoir', pp: 'été', pres: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], imp: 'ét', fut: 'ser', ps3: ['fut', 'furent'] },
    'avoir': { g: 3, aux: 'avoir', pp: 'eu', pres: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], imp: 'av', fut: 'aur', ps3: ['eut', 'eurent'] },
    'aller': { g: 3, aux: 'être', pp: 'allé', pres: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], imp: 'all', fut: 'ir', ps3: ['alla', 'allèrent'] },
    'faire': { g: 3, aux: 'avoir', pp: 'fait', pres: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], imp: 'fais', fut: 'fer', ps3: ['fit', 'firent'] },
    'dire': { g: 3, aux: 'avoir', pp: 'dit', pres: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], imp: 'dis', fut: 'dir', ps3: ['dit', 'dirent'] },
    'venir': { g: 3, aux: 'être', pp: 'venu', pres: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], imp: 'ven', fut: 'viendr', ps3: ['vint', 'vinrent'] },
    'pouvoir': { g: 3, aux: 'avoir', pp: 'pu', pres: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], imp: 'pouv', fut: 'pourr', ps3: ['put', 'purent'] },
    'voir': { g: 3, aux: 'avoir', pp: 'vu', pres: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], imp: 'voy', fut: 'verr', ps3: ['vit', 'virent'] },
    'vouloir': { g: 3, aux: 'avoir', pp: 'voulu', pres: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], imp: 'voul', fut: 'voudr', ps3: ['voulut', 'voulurent'] },
    'prendre': { g: 3, aux: 'avoir', pp: 'pris', pres: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], imp: 'pren', fut: 'prendr', ps3: ['prit', 'prirent'] },
    'devoir': { g: 3, aux: 'avoir', pp: 'dû', pres: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], imp: 'dev', fut: 'devr', ps3: ['dut', 'durent'] },
    'savoir': { g: 3, aux: 'avoir', pp: 'su', pres: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], imp: 'sav', fut: 'saur', ps3: ['sut', 'surent'] },
    'mettre': { g: 3, aux: 'avoir', pp: 'mis', pres: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'], imp: 'mett', fut: 'mettr', ps3: ['mit', 'mirent'] },
    'chanter': { g: 1, aux: 'avoir', pp: 'chanté', rad: 'chant', imp: 'chant', fut: 'chanter', ps3: ['chanta', 'chantèrent'] },
    'jouer': { g: 1, aux: 'avoir', pp: 'joué', rad: 'jou', imp: 'jou', fut: 'jouer', ps3: ['joua', 'jouèrent'] },
    'manger': { g: 1, aux: 'avoir', pp: 'mangé', pres: ['mange', 'manges', 'mange', 'mangeons', 'mangez', 'mangent'], imp: ['mange', 'mange', 'mange', 'mang', 'mang', 'mange'], fut: 'manger', ps3: ['mangea', 'mangèrent'] },
    'commencer': { g: 1, aux: 'avoir', pp: 'commencé', pres: ['commence', 'commences', 'commence', 'commençons', 'commencez', 'commencent'], imp: ['commenç', 'commenç', 'commenç', 'commenc', 'commenc', 'commenç'], fut: 'commencer', ps3: ['commença', 'commencèrent'] },
    'arriver': { g: 1, aux: 'être', pp: 'arrivé', rad: 'arriv', imp: 'arriv', fut: 'arriver', ps3: ['arriva', 'arrivèrent'] },
    'finir': { g: 2, aux: 'avoir', pp: 'fini', rad: 'fin', imp: 'finiss', fut: 'finir', ps3: ['finit', 'finirent'] },
    'choisir': { g: 2, aux: 'avoir', pp: 'choisi', rad: 'chois', imp: 'choisiss', fut: 'choisir', ps3: ['choisit', 'choisirent'] }
  };

  function elide(pron, form) {
    if (pron === 'je' && /^[aeiouyhéèêâîôû]/i.test(form)) return "j'";
    return pron + ' ';
  }

  /** Returns six forms: [{pron, stem, end}] where stem+end is the written form. */
  function forms(verb, tense) {
    var v = V[verb]; if (!v) return null;
    var out = [], i;
    if (tense === 'present') {
      if (v.pres) { for (i = 0; i < 6; i++) out.push({ stem: v.pres[i], end: '' }); }
      else {
        var ends = v.g === 1 ? PRES_ER : PRES_IR;
        for (i = 0; i < 6; i++) out.push({ stem: v.rad, end: ends[i] });
      }
    } else if (tense === 'imparfait') {
      for (i = 0; i < 6; i++) out.push({ stem: Array.isArray(v.imp) ? v.imp[i] : v.imp, end: IMP_END[i] });
    } else if (tense === 'futur') {
      for (i = 0; i < 6; i++) out.push({ stem: v.fut, end: FUT_END[i] });
    } else if (tense === 'passe-compose') {
      var aux = v.aux === 'être' ? ETRE : AVOIR;
      var pp = v.pp;
      for (i = 0; i < 6; i++) {
        var plural = i === 3 || i === 4 || i === 5;
        var agree = v.aux === 'être' ? (i === 3 || i === 5 ? '(e)s' : i === 4 ? '(e)(s)' : '(e)') : '';
        out.push({ stem: aux[i] + ' ' + pp, end: agree, aux: aux[i] });
      }
    } else if (tense === 'passe-simple') {
      out = [null, null, { stem: v.ps3[0], end: '' }, null, null, { stem: v.ps3[1], end: '' }];
    }
    return out;
  }

  function text(verb, tense, i) {
    var f = forms(verb, tense)[i]; if (!f) return '';
    var s = f.stem + f.end.replace(/[()]/g, '');
    return s;
  }

  /** Full written form including pronoun, e.g. "j'ai chanté" */
  function full(verb, tense, i) {
    var f = forms(verb, tense)[i]; if (!f) return '';
    var form = f.stem + (tense === 'passe-compose' ? '' : f.end);
    return elide(PRON[i].split(' / ')[0], form).replace(/ $/, ' ') + form;
  }

  CAP.conj = {
    PRON: PRON, verbs: V, forms: forms, text: text, full: full, elide: elide,
    TENSES: [['present', 'Présent'], ['imparfait', 'Imparfait'], ['futur', 'Futur'], ['passe-compose', 'Passé composé'], ['passe-simple', 'Passé simple (3e pers.)']],
    list: function () { return Object.keys(V); },
    /** Bare form without pronoun for checking answers, e.g. "chantons". */
    bare: function (verb, tense, i) {
      var f = forms(verb, tense)[i]; if (!f) return '';
      return tense === 'passe-compose' ? f.stem : f.stem + f.end;
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = CAP.conj;
})(typeof window !== 'undefined' ? window : globalThis);

/* French and English language widgets. */
(function (root) {
  'use strict';
  var CAP = root.CAP = root.CAP || {};
  var U = CAP.utils, h = U.h, W = CAP.W, R = CAP.registerWidget;

  var MARK = function (s) { return s.replace(/_(.+?)_/g, '<span style="color:#dc2626;font-weight:800;text-decoration:underline">$1</span>'); };

  /* conjugator */
  R('conjugator', function (host, p) {
    var verb = p.verb || 'faire', tense = p.tense || 'present';
    var vsel = h('select', { class: 'input', 'aria-label': 'Verbe' }, CAP.conj.list().map(function (v) { return h('option', { value: v, selected: v === verb }, v + ' (' + CAP.conj.verbs[v].g + 'e groupe)'); }));
    var tbl = h('div'), tenses = h('div', { class: 'chips' }), note = h('div', { class: 'callout key' });
    function draw() {
      verb = vsel.value;
      var f = CAP.conj.forms(verb, tense), html = '<table class="tbl"><tbody>';
      f.forEach(function (x, i) {
        if (!x) return;
        var el = i === 0 && CAP.conj.elide('je', x.stem) === "j'";
        var pron = el ? "j'" : CAP.conj.PRON[i];
        html += '<tr><td class="muted" style="width:40%;text-align:right">' + U.esc(pron) + '</td><td style="font-size:1.2rem"><b>' + U.esc(x.stem) + '</b><span style="color:#dc2626;font-weight:800">' + U.esc(x.end) + '</span></td></tr>';
      });
      tbl.innerHTML = html + '</tbody></table>';
      var v = CAP.conj.verbs[verb];
      note.innerHTML = tense === 'present' ? (v.g === 1 ? 'Verbes du <b>1er groupe</b> : terminaisons <b>-e, -es, -e, -ons, -ez, -ent</b>.' : v.g === 2 ? 'Verbes du <b>2e groupe</b> : <b>-is, -is, -it, -issons, -issez, -issent</b>.' : 'Verbe du <b>3e groupe</b> : à apprendre par cœur. Repère : avec <i>je</i> et <i>tu</i>, la terminaison est souvent <b>-s</b> ou <b>-x</b>, avec <i>il</i> souvent <b>-t</b>.')
        : tense === 'imparfait' ? 'Imparfait : radical de <i>nous</i> au présent + <b>-ais, -ais, -ait, -ions, -iez, -aient</b>. Il décrit un état ou une habitude dans le passé.'
        : tense === 'futur' ? 'Futur : radical du futur (souvent l\'infinitif) + <b>-ai, -as, -a, -ons, -ez, -ont</b>. Attention aux radicaux spéciaux (ir-, fer-, verr-, pourr-…).'
        : tense === 'passe-compose' ? 'Passé composé : <b>auxiliaire (avoir ou être) au présent + participe passé</b>. ' + (v.aux === 'être' ? 'Avec <b>être</b>, le participe passé s\'accorde avec le sujet.' : 'Avec <b>avoir</b>, le participe passé ne s\'accorde pas avec le sujet.')
        : 'Passé simple : on le rencontre surtout dans les récits, aux 3es personnes (il / elle, ils / elles).';
      Array.prototype.forEach.call(tenses.children, function (b) { b.classList.toggle('btn', b.dataset.t === tense); b.classList.toggle('secondary', b.dataset.t !== tense); });
    }
    CAP.conj.TENSES.forEach(function (t) { var b = W.btn(t[1], function () { tense = t[0]; draw(); }); b.dataset.t = t[0]; tenses.appendChild(b); });
    vsel.addEventListener('change', draw);
    host.appendChild(h('div', { class: 'controls' }, h('label', null, 'Verbe : ', vsel)));
    host.appendChild(tenses); host.appendChild(tbl); host.appendChild(note); draw();
  });

  /* conjDrill: endless calm practice */
  R('conjDrill', function (host, p) {
    var verbs = p.verbs || ['être', 'avoir', 'aller', 'faire'], tenses = p.tenses || ['present'], cur, good = 0, tot = 0;
    var qEl = h('div', { class: 'bigmath' }), input = h('input', { type: 'text', class: 'input', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Forme conjuguée', style: { fontSize: '1.2rem' } });
    var fb = h('div', { class: 'feedback info' }, 'Écris seulement le verbe conjugué, sans le pronom.'), stat = h('div', { class: 'small muted' });
    function pick() {
      var v = verbs[Math.floor(Math.random() * verbs.length)], t = tenses[Math.floor(Math.random() * tenses.length)];
      var idxs = t === 'passe-simple' ? [2, 5] : [0, 1, 2, 3, 4, 5], i = idxs[Math.floor(Math.random() * idxs.length)];
      var tn = CAP.conj.TENSES.filter(function (x) { return x[0] === t; })[0][1];
      cur = { v: v, t: t, i: i, ans: CAP.conj.bare(v, t, i) };
      qEl.innerHTML = '<span class="muted small">' + tn + '</span><br>' + U.esc(CAP.conj.PRON[i].split(' / ')[0] === 'je' ? 'je / j\'' : CAP.conj.PRON[i]) + ' … (<b>' + v + '</b>)';
      input.value = ''; input.focus();
    }
    function norm(s) { return U.normText(s).replace(/\(e\)\(s\)|\(e\)s|\(e\)/g, ''); }
    function check() {
      if (!input.value.trim()) return; tot++;
      var ok = norm(input.value) === norm(cur.ans) || (cur.t === 'passe-compose' && norm(input.value).replace(/e?s?$/, '') === norm(cur.ans).replace(/e?s?$/, '') && CAP.conj.verbs[cur.v].aux === 'être');
      if (ok) { good++; fb.className = 'feedback ok'; fb.textContent = '✔ ' + CAP.conj.full(cur.v, cur.t, cur.i); CAP.audio.success(); setTimeout(pick, 800); }
      else { fb.className = 'feedback bad'; fb.textContent = '✖ Réessaie. Regarde le tableau de conjugaison au-dessus si besoin.'; }
      stat.textContent = good + ' bonne(s) réponse(s) sur ' + tot;
    }
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
    host.appendChild(h('div', { class: 'center' }, qEl, h('div', { class: 'row', style: { justifyContent: 'center' } }, input, W.btn('Vérifier', check, 'btn'), W.btn('Voir la réponse', function () { fb.className = 'feedback info'; fb.textContent = 'Réponse : ' + CAP.conj.full(cur.v, cur.t, cur.i); }), W.btn('Autre verbe', pick))));
    host.appendChild(fb); host.appendChild(stat); pick();
  });

  /* gnAccord: toggle gender and number and watch the endings change */
  var GN_SETS = [
    ['le petit_ chat noir_', 'la petit_e_ chatte noir_e_', 'les petit_s_ chat_s_ noir_s_', 'les petit_es_ chatte_s_ noir_es_'],
    ['un grand_ cheval blanc_', 'une grand_e_ jument blanch_e_', 'des grand_s_ chev_aux_ blanc_s_', 'des grand_es_ jument_s_ blanch_es_'],
    ['un élève attentif_', 'une élève attenti_ve_', 'des élève_s_ attentif_s_', 'des élève_s_ attenti_ves_'],
    ['le nouveau_ voisin curieux_', 'la nouvel_le_ voisin_e_ curieu_se_', 'les nouveau_x_ voisin_s_ curieux_', 'les nouvel_les_ voisin_es_ curieu_ses_']
  ];
  R('gnAccord', function (host, p) {
    var set = 0, g = 0, n = 0, out = h('div', { class: 'bigmath', style: { fontSize: '1.7rem' } }), info = h('div', { class: 'callout key' });
    function draw() {
      var idx = g === 0 ? (n === 0 ? 0 : 2) : (n === 0 ? 1 : 3);
      out.innerHTML = MARK(GN_SETS[set][idx]);
      info.innerHTML = 'Le <b>nom</b> donne le genre et le nombre. Le <b>déterminant</b> et l\'<b>adjectif</b> s\'accordent avec lui : ils prennent <span style="color:#dc2626;font-weight:800">-e</span> au féminin et <span style="color:#dc2626;font-weight:800">-s</span> (ou -x) au pluriel. ' +
        '<br><span class="small">Genre : <b>' + (g ? 'féminin' : 'masculin') + '</b> · Nombre : <b>' + (n ? 'pluriel' : 'singulier') + '</b></span>';
    }
    host.appendChild(h('div', { class: 'chips' },
      W.btn('♂ Masculin', function () { g = 0; draw(); }), W.btn('♀ Féminin', function () { g = 1; draw(); }),
      W.btn('1 Singulier', function () { n = 0; draw(); }), W.btn('2+ Pluriel', function () { n = 1; draw(); }),
      W.btn('Autre groupe nominal', function () { set = (set + 1) % GN_SETS.length; draw(); }, 'warn small')));
    host.appendChild(out); host.appendChild(info); draw();
  });

  /* wordClass: click words to reveal their class */
  var CLASS_INFO = {
    N: ['nom', '#2563eb'], D: ['déterminant', '#d97706'], A: ['adjectif', '#059669'], V: ['verbe', '#dc2626'],
    P: ['pronom', '#7c3aed'], ADV: ['adverbe', '#0891b2'], PREP: ['préposition', '#db2777'], CONJ: ['conjonction', '#65a30d']
  };
  CAP.CLASS_INFO = CLASS_INFO;
  R('wordClass', function (host, p) {
    var sentences = p.sentences || [
      [['Les', 'D'], ['petits', 'A'], ['oiseaux', 'N'], ['chantent', 'V'], ['joyeusement', 'ADV'], ['dans', 'PREP'], ['le', 'D'], ['jardin', 'N']],
      [['Elle', 'P'], ['lit', 'V'], ['un', 'D'], ['livre', 'N'], ['et', 'CONJ'], ['il', 'P'], ['dessine', 'V'], ['lentement', 'ADV']]
    ], si = 0;
    var line = h('div', { class: 'chips', style: { fontSize: '1.3rem', lineHeight: 2 } }), info = h('div', { class: 'callout key' }, 'Clique sur un mot pour connaître sa classe grammaticale.');
    function draw() {
      U.clear(line);
      sentences[si].forEach(function (t) {
        var b = h('button', { type: 'button', class: 'chip', style: { fontSize: '1.2rem' } }, t[0]);
        b.addEventListener('click', function () { var c = CLASS_INFO[t[1]]; b.style.borderColor = c[1]; b.style.background = c[1] + '22'; info.innerHTML = '<b>' + U.esc(t[0]) + '</b> est un(e) <b style="color:' + c[1] + '">' + c[0] + '</b>.'; });
        line.appendChild(b);
      });
    }
    var legend = h('div', { class: 'chips' }, Object.keys(CLASS_INFO).map(function (k) { return h('span', { class: 'badge', style: { background: CLASS_INFO[k][1] + '22', color: CLASS_INFO[k][1] } }, CLASS_INFO[k][0]); }));
    host.appendChild(legend); host.appendChild(line); host.appendChild(info);
    host.appendChild(W.btn('Autre phrase', function () { si = (si + 1) % sentences.length; draw(); })); draw();
  });

  /* flashcards: flip cards, optional read-aloud */
  R('flashcards', function (host, p) {
    var cards = p.cards.slice(), i = 0, flipped = false, known = {}, lang = p.lang || 'fr-FR';
    var card = h('button', { type: 'button', class: 'card center', style: { minHeight: '150px', width: '100%', fontSize: '1.5rem', fontWeight: 800, cursor: 'pointer' }, 'aria-live': 'polite' });
    var pos = h('div', { class: 'muted small center' }), score = h('div', { class: 'small center muted' });
    function draw() {
      var c = cards[i]; card.innerHTML = '';
      card.style.background = flipped ? '#ecfdf5' : '#fff';
      card.appendChild(h('div', { class: 'muted small' }, flipped ? 'Réponse' : (p.frontLabel || 'Question')));
      card.appendChild(h('div', { html: U.rich(flipped ? c.back : c.front) }));
      pos.textContent = (i + 1) + ' / ' + cards.length;
      score.textContent = Object.keys(known).filter(function (k) { return known[k]; }).length + ' carte(s) sues';
    }
    card.addEventListener('click', function () { flipped = !flipped; if (flipped === false || p.speakFront !== false) { /* no-op */ } draw(); if (c_().speak && !flipped) CAP.speech.say(c_().speak, c_().lang || lang); });
    function c_() { return cards[i]; }
    host.appendChild(card); host.appendChild(pos);
    host.appendChild(h('div', { class: 'row', style: { justifyContent: 'center', marginTop: '.5rem' } },
      W.btn('◀', function () { i = (i + cards.length - 1) % cards.length; flipped = false; draw(); }),
      W.btn('🔊', function () { var c = cards[i]; CAP.speech.say(c.speak || U.plain(flipped ? c.back : c.front), c.lang || lang); }),
      W.btn('✔ Je savais', function () { known[i] = true; i = (i + 1) % cards.length; flipped = false; draw(); }, 'ok small'),
      W.btn('✖ À revoir', function () { known[i] = false; i = (i + 1) % cards.length; flipped = false; draw(); }, 'warn small'),
      W.btn('▶', function () { i = (i + 1) % cards.length; flipped = false; draw(); }),
      W.btn('🔀', function () { cards = U.shuffle(cards); i = 0; flipped = false; draw(); })));
    host.appendChild(score); draw();
  });

  /* listenPick: hear an English word, pick the picture */
  R('listenPick', function (host, p) {
    var words = p.words, cur, good = 0, tot = 0, grid = h('div', { class: 'grid c4' }), fb = h('div', { class: 'feedback info' }, 'Écoute puis clique sur le bon dessin.'), stat = h('div', { class: 'small muted' });
    function pick() {
      cur = words[Math.floor(Math.random() * words.length)];
      var opts = U.shuffle([cur].concat(U.shuffle(words.filter(function (w) { return w !== cur; })).slice(0, 3)));
      U.clear(grid);
      opts.forEach(function (w) {
        var b = h('button', { type: 'button', class: 'card flat center', style: { fontSize: '3rem', cursor: 'pointer' }, 'aria-label': w.en }, w.emoji);
        b.addEventListener('click', function () {
          tot++;
          if (w === cur) { good++; fb.className = 'feedback ok'; fb.textContent = '✔ Yes! ' + cur.en; CAP.audio.success(); setTimeout(pick, 900); } else { fb.className = 'feedback bad'; fb.textContent = '✖ Listen again!'; CAP.speech.say(cur.en, 'en-GB'); }
          stat.textContent = good + ' / ' + tot;
        });
        grid.appendChild(b);
      });
      CAP.speech.say(cur.en, 'en-GB');
    }
    host.appendChild(h('div', { class: 'row' }, W.btn('🔊 Listen', function () { CAP.speech.say(cur.en, 'en-GB'); }, 'btn warn'), W.btn('Show the word', function () { fb.className = 'feedback info'; fb.textContent = cur.en; })));
    host.appendChild(grid); host.appendChild(fb); host.appendChild(stat); pick();
  });

  /* englishClock: say the time in English */
  R('englishTime', function (host, p) {
    var hh = 3, mm = 30, fig = h('div', { class: 'center' }), say = h('div', { class: 'callout key center' });
    var NUM = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'];
    function words() {
      var h12 = hh % 12, nx = (hh + 1) % 12;
      if (mm === 0) return "It's " + NUM[h12] + " o'clock.";
      if (mm === 15) return "It's quarter past " + NUM[h12] + '.';
      if (mm === 30) return "It's half past " + NUM[h12] + '.';
      if (mm === 45) return "It's quarter to " + NUM[nx] + '.';
      if (mm < 30) return "It's " + mm + ' past ' + NUM[h12] + '.';
      return "It's " + (60 - mm) + ' to ' + NUM[nx] + '.';
    }
    function draw() { fig.innerHTML = CAP.fig('clock', { h: hh, m: mm }); say.innerHTML = '<b>' + words() + '</b> '; say.appendChild(CAP.speech.button(words(), 'en-GB')); }
    host.appendChild(h('div', { class: 'controls' }, W.slider('Hour', 1, 12, 1, hh, function (v) { hh = v; draw(); }).el, W.slider('Minutes', 0, 55, 5, mm, function (v) { mm = v; draw(); }).el));
    host.appendChild(fig); host.appendChild(say); draw();
  });

  if (typeof module !== 'undefined' && module.exports) module.exports = {};
})(typeof window !== 'undefined' ? window : globalThis);

/* Science and technology widgets and figures. */
(function (root) {
  'use strict';
  var CAP = root.CAP = root.CAP || {};
  var U = CAP.utils, h = U.h, W = CAP.W, R = CAP.registerWidget;
  var INK = '#1e293b', T = CAP.svgText;

  /* ---------- generic figures: cycle and chain ---------- */
  CAP.registerFigure('cycle', function (p) {
    var items = p.items, n = items.length, cx = 200, cy = 150, r = 110, out = '';
    for (var i = 0; i < n; i++) {
      var a0 = i / n * 2 * Math.PI - Math.PI / 2, a1 = (i + 1) / n * 2 * Math.PI - Math.PI / 2, m = (a0 + a1) / 2;
      var ax = cx + r * Math.cos(m), ay = cy + r * Math.sin(m);
      out += '<path d="M' + (cx + r * Math.cos(a0 + 0.35)) + ',' + (cy + r * Math.sin(a0 + 0.35)) + ' A' + r + ',' + r + ' 0 0,1 ' + (cx + r * Math.cos(a1 - 0.35)) + ',' + (cy + r * Math.sin(a1 - 0.35)) + '" fill="none" stroke="#6366f1" stroke-width="3" marker-end="url(#arr)"/>';
    }
    items.forEach(function (it, i) {
      var a = i / n * 2 * Math.PI - Math.PI / 2, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      out += '<circle cx="' + x + '" cy="' + y + '" r="30" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + T(x, y + 9, it.emoji, { size: 28 }) + T(x, y + (y > cy ? 52 : -40), it.label, { size: 13 });
    });
    if (p.center) out += T(cx, cy + 5, p.center, { size: 15, weight: 800 });
    var defs = '<defs><marker id="arr" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#6366f1"/></marker></defs>';
    return CAP.svg(400, 300, defs + out, p.title || 'Cycle');
  });

  CAP.registerFigure('chain', function (p) {
    var items = p.items, bw = 120, gap = 40, w = items.length * (bw + gap), out = '';
    items.forEach(function (it, i) {
      var x = 10 + i * (bw + gap);
      out += '<rect x="' + x + '" y="30" width="' + bw + '" height="64" rx="12" fill="' + (it.color || '#e0e7ff') + '" stroke="' + INK + '" stroke-width="2"/>' +
        T(x + bw / 2, 56, (it.emoji || '') + ' ' + it.label, { size: 14 }) + (it.sub ? T(x + bw / 2, 78, it.sub, { size: 11, weight: 500, fill: '#475569' }) : '');
      if (i < items.length - 1) out += '<line x1="' + (x + bw) + '" y1="62" x2="' + (x + bw + gap - 8) + '" y2="62" stroke="' + INK + '" stroke-width="3"/><polygon points="' + (x + bw + gap) + ',62 ' + (x + bw + gap - 10) + ',55 ' + (x + bw + gap - 10) + ',69" fill="' + INK + '"/>' +
        (p.arrowLabels && p.arrowLabels[i] ? T(x + bw + gap / 2, 22, p.arrowLabels[i], { size: 10, weight: 500 }) : '');
    });
    return CAP.svg(w, 120, out, p.title || 'Chaîne');
  });

  /* ---------- moon phases ---------- */
  function moonPath(p, cx, cy, r) {
    var ang = 2 * Math.PI * p, rx = Math.abs(Math.cos(ang)) * r, waxing = p < 0.5;
    var crescent = p < 0.25 || p > 0.75;
    var outer = waxing ? 1 : 0;
    var term = waxing ? (crescent ? 0 : 1) : (crescent ? 1 : 0);
    return 'M' + cx + ',' + (cy - r) + ' A' + r + ',' + r + ' 0 0,' + outer + ' ' + cx + ',' + (cy + r) + ' A' + rx.toFixed(2) + ',' + r + ' 0 0,' + term + ' ' + cx + ',' + (cy - r) + ' Z';
  }
  CAP.moonPath = moonPath;
  var MOON_NAMES = ['Nouvelle Lune', 'Premier croissant', 'Premier quartier', 'Lune gibbeuse croissante', 'Pleine Lune', 'Lune gibbeuse décroissante', 'Dernier quartier', 'Dernier croissant'];
  CAP.moonName = function (p) { return MOON_NAMES[Math.round(p * 8) % 8]; };

  R('moonPhases', function (host, p) {
    var day = p.day != null ? p.day : 0, fig = h('div', { class: 'figure' }), txt = h('div', { class: 'callout key center' });
    function draw() {
      var ph = day / 29.53, a = 2 * Math.PI * ph, ex = 200, ey = 130, R_ = 90;
      var mx = ex - R_ * Math.cos(a), my = ey + R_ * Math.sin(a);
      var out = '<defs><radialGradient id="sg"><stop offset="0" stop-color="#fde047"/><stop offset="1" stop-color="#f59e0b"/></radialGradient></defs>' +
        '<circle cx="24" cy="130" r="22" fill="url(#sg)"/>' + T(24, 175, 'Soleil', { size: 13 }) +
        '<circle cx="' + ex + '" cy="' + ey + '" r="28" fill="#60a5fa" stroke="' + INK + '" stroke-width="2"/>' + T(ex, ey + 5, 'Terre', { size: 12 }) +
        '<circle cx="' + ex + '" cy="' + ey + '" r="' + R_ + '" fill="none" stroke="#94a3b8" stroke-dasharray="5 5"/>' +
        '<g stroke="#f59e0b" stroke-width="2">' + [-30, 0, 30].map(function (d) { return '<line x1="60" y1="' + (130 + d) + '" x2="110" y2="' + (130 + d) + '"/>'; }).join('') + '</g>' +
        '<circle cx="' + mx + '" cy="' + my + '" r="13" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2"/>' +
        '<path d="M' + mx + ',' + (my - 13) + ' A13,13 0 0,0 ' + mx + ',' + (my + 13) + ' Z" fill="#fde68a"/>';
      var vx = 380, vy = 100;
      out += '<circle cx="' + vx + '" cy="' + vy + '" r="42" fill="#1e293b"/>' + '<path d="' + moonPath(ph, vx, vy, 42) + '" fill="#fef9c3"/>' + T(vx, vy + 70, 'Vue depuis la Terre', { size: 12 });
      fig.innerHTML = CAP.svg(480, 190, out, 'Phases de la Lune');
      txt.innerHTML = 'Jour <b>' + Math.round(day) + '</b> du cycle · <b>' + MOON_NAMES[Math.round(ph * 8) % 8] + '</b><br><span class="small">La Lune est toujours à moitié éclairée par le Soleil. Selon sa position, nous voyons plus ou moins la partie éclairée. Le cycle dure environ 29,5 jours.</span>';
    }
    host.appendChild(h('div', { class: 'controls' }, W.slider('Jour du cycle', 0, 29, 1, day, function (v) { day = v; draw(); }, function (v) { return 'jour ' + v; }).el));
    host.appendChild(h('div', { class: 'chips' }, [[0, 'Nouvelle'], [7, '1er quartier'], [15, 'Pleine'], [22, 'Dernier quartier']].map(function (q) { return W.btn(q[1], function () { day = q[0]; host.querySelector('input[type=range]').value = day; host.querySelector('input[type=range]').dispatchEvent(new Event('input')); }); })));
    host.appendChild(fig); host.appendChild(txt); draw();
  });

  /* ---------- shadow and lamp ---------- */
  R('shadowLamp', function (host, p) {
    var lampX = 60, objX = 200, scrX = 400, fig = h('div', { class: 'figure' }), txt = h('div', { class: 'callout key' });
    function draw() {
      var oh = 60, cy = 140, top = cy - oh / 2, bot = cy + oh / 2, ly = cy - 25;
      var k = (scrX - lampX) / (objX - lampX), sTop = ly + (top - ly) * k, sBot = ly + (bot - ly) * k;
      var out = '<rect x="' + scrX + '" y="10" width="10" height="230" fill="#e2e8f0" stroke="' + INK + '"/>' +
        '<polygon points="' + objX + ',' + top + ' ' + scrX + ',' + sTop + ' ' + scrX + ',' + sBot + ' ' + objX + ',' + bot + '" fill="#cbd5e1" opacity=".6"/>' +
        '<line x1="' + lampX + '" y1="' + ly + '" x2="' + scrX + '" y2="' + sTop + '" stroke="#f59e0b" stroke-dasharray="4 4"/><line x1="' + lampX + '" y1="' + ly + '" x2="' + scrX + '" y2="' + sBot + '" stroke="#f59e0b" stroke-dasharray="4 4"/>' +
        '<rect x="' + (objX - 6) + '" y="' + top + '" width="12" height="' + oh + '" fill="#6366f1" stroke="' + INK + '" stroke-width="2"/>' +
        '<rect x="' + (scrX + 10) + '" y="' + Math.max(10, sTop) + '" width="8" height="' + (Math.min(240, sBot) - Math.max(10, sTop)) + '" fill="#1e293b"/>' +
        '<circle cx="' + lampX + '" cy="' + ly + '" r="14" fill="#fde047" stroke="#d97706" stroke-width="3"/>' + T(lampX, ly - 22, 'lampe', { size: 12 }) + T(objX, bot + 20, 'objet opaque', { size: 12 }) + T(scrX + 5, 255, 'écran', { size: 12 });
      fig.innerHTML = CAP.svg(480, 262, out, 'Ombre portée sur un écran');
      txt.innerHTML = 'Hauteur de l\'ombre : <b>' + Math.round(sBot - sTop) + '</b> (l\'objet mesure ' + oh + '). ' + (sBot - sTop > oh * 1.05 ? 'L\'ombre est <b>plus grande</b> que l\'objet : la lampe est proche de l\'objet.' : 'L\'ombre est <b>presque de la même taille</b> que l\'objet : la lampe est loin.') + '<br><span class="small">La lumière se propage en ligne droite. L\'objet opaque l\'arrête : derrière lui, il y a de l\'ombre.</span>';
    }
    host.appendChild(h('div', { class: 'controls' }, W.slider('Position de la lampe', 20, 160, 5, lampX, function (v) { lampX = v; draw(); }, function (v) { return v <= 60 ? 'loin de l\'objet' : v >= 140 ? 'tout près' : 'distance moyenne'; }).el));
    host.appendChild(fig); host.appendChild(txt); draw();
  });

  /* ---------- states of water ---------- */
  R('waterStates', function (host, p) {
    var temp = p.temp != null ? p.temp : 20, fig = h('div', { class: 'figure' }), txt = h('div', { class: 'callout key' });
    function molecules(state) {
      var rnd = U.rng(state === 'solide' ? 1 : state === 'liquide' ? 2 : 3), out = '', i, j;
      if (state === 'solide') { for (i = 0; i < 5; i++) for (j = 0; j < 5; j++) out += '<circle cx="' + (30 + j * 26) + '" cy="' + (30 + i * 26) + '" r="10" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>'; }
      else if (state === 'liquide') { for (i = 0; i < 20; i++) out += '<circle cx="' + (24 + rnd() * 112) + '" cy="' + (60 + rnd() * 80) + '" r="10" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>'; }
      else { for (i = 0; i < 9; i++) out += '<circle cx="' + (18 + rnd() * 124) + '" cy="' + (18 + rnd() * 124) + '" r="10" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>'; }
      return CAP.svg(160, 160, out, 'molécules');
    }
    function draw() {
      var state = temp <= 0 ? 'solide' : temp < 100 ? 'liquide' : 'gaz', emoji = state === 'solide' ? '🧊' : state === 'liquide' ? '💧' : '☁️';
      var col = temp < 0 ? '#3b82f6' : temp < 100 ? '#f59e0b' : '#dc2626', pct = U.clamp((temp + 20) / 140, 0, 1);
      fig.innerHTML = '<div style="display:flex;gap:1.5rem;flex-wrap:wrap;justify-content:center;align-items:center"><div style="font-size:4rem">' + emoji + '</div>' + molecules(state) +
        '<div style="width:34px;height:160px;border:3px solid #1e293b;border-radius:17px;position:relative;background:#fff;overflow:hidden"><div style="position:absolute;bottom:0;left:0;right:0;height:' + pct * 100 + '%;background:' + col + '"></div></div>' +
        '<div class="out">' + temp + ' °C</div></div>';
      var names = { solide: 'état <b>solide</b> (glace) : les molécules sont serrées et rangées, la glace garde sa forme', liquide: 'état <b>liquide</b> : les molécules sont proches mais glissent les unes sur les autres, l\'eau prend la forme du récipient', gaz: 'état <b>gazeux</b> (vapeur d\'eau) : les molécules sont très éloignées et bougent vite, la vapeur occupe tout l\'espace' };
      txt.innerHTML = 'À ' + temp + ' °C, l\'eau est à l\'' + names[state] + '.<br><span class="small">Fusion : 0 °C (solide → liquide) · Vaporisation (ébullition) : 100 °C (liquide → gaz) · Solidification : liquide → solide · Liquéfaction : gaz → liquide. <b>La masse ne change pas</b> quand l\'eau change d\'état.</span>';
    }
    host.appendChild(h('div', { class: 'controls' }, W.slider('Température', -20, 120, 5, temp, function (v) { temp = v; draw(); }, function (v) { return v + ' °C'; }).el));
    host.appendChild(fig); host.appendChild(txt); draw();
  });

  /* ---------- electric circuit ---------- */
  R('circuit', function (host, p) {
    var closed = false, mat = 'fil de cuivre', MATS = [['fil de cuivre', true, '🔌'], ['clé en métal', true, '🔑'], ['pièce de monnaie', true, '🪙'], ['trombone', true, '📎'], ['crayon (bois)', false, '✏️'], ['gomme', false, '🧽'], ['verre', false, '🥛'], ['plastique', false, '🧴'], ['papier', false, '📄']];
    var fig = h('div', { class: 'figure' }), txt = h('div', { class: 'callout key' });
    function draw() {
      var cond = MATS.filter(function (m) { return m[0] === mat; })[0][1], on = closed && cond;
      var out = '<rect x="30" y="30" width="360" height="150" fill="none" stroke="' + INK + '" stroke-width="4" rx="10"/>' +
        '<rect x="14" y="85" width="32" height="40" fill="#fff" stroke="' + INK + '" stroke-width="3"/><line x1="14" y1="100" x2="46" y2="100" stroke="' + INK + '" stroke-width="3"/>' + T(30, 150, 'pile', { size: 12 }) +
        '<circle cx="360" cy="30" r="22" fill="' + (on ? '#fde047' : '#f1f5f9') + '" stroke="' + INK + '" stroke-width="3"/>' + (on ? '<g stroke="#f59e0b" stroke-width="3"><line x1="360" y1="-2" x2="360" y2="-12"/><line x1="336" y1="8" x2="328" y2="0"/><line x1="384" y1="8" x2="392" y2="0"/></g>' : '') + T(360, 70, 'lampe', { size: 12 }) +
        '<rect x="170" y="14" width="80" height="32" fill="#f8fafc" stroke="#1e293b" stroke-dasharray="4 3"/>' + T(210, 8, mat, { size: 12 }) +
        (closed ? '<line x1="140" y1="180" x2="230" y2="180" stroke="' + INK + '" stroke-width="5"/>' : '<line x1="140" y1="180" x2="215" y2="140" stroke="' + INK + '" stroke-width="5"/>') + '<circle cx="140" cy="180" r="5" fill="' + INK + '"/><circle cx="230" cy="180" r="5" fill="' + INK + '"/>' + T(185, 205, closed ? 'interrupteur fermé' : 'interrupteur ouvert', { size: 12 });
      fig.innerHTML = CAP.svg(420, 215, '<g transform="translate(0,12)">' + out + '</g>', 'Circuit électrique simple');
      txt.innerHTML = on ? '💡 La lampe brille : le circuit est <b>fermé</b> (une seule boucle) et ' + mat + ' est <b>conducteur</b>.' : (!closed ? 'L\'interrupteur est <b>ouvert</b> : le courant ne passe pas, la lampe est éteinte.' : '<b>' + mat + '</b> est un matériau <b>isolant</b> : il ne laisse pas passer le courant.');
    }
    host.appendChild(h('div', { class: 'row' }, W.btn('🔘 Ouvrir / fermer l\'interrupteur', function () { closed = !closed; draw(); }, 'btn')));
    host.appendChild(h('div', { class: 'chips', style: { marginTop: '.5rem' } }, MATS.map(function (m) { return W.btn(m[2] + ' ' + m[0], function () { mat = m[0]; draw(); }); })));
    host.appendChild(fig); host.appendChild(txt); draw();
  });

  /* ---------- dissolving and saturation ---------- */
  R('dissolve', function (host, p) {
    var spoons = 0, SAT = 6, GRAMS = 6, fig = h('div', { class: 'figure' }), txt = h('div', { class: 'callout key' });
    function draw() {
      var diss = Math.min(spoons, SAT), left = Math.max(0, spoons - SAT), mass = 100 + spoons * GRAMS;
      var out = '<path d="M60,40 L60,190 Q60,205 75,205 L185,205 Q200,205 200,190 L200,40" fill="none" stroke="' + INK + '" stroke-width="4"/>' +
        '<path d="M62,80 L62,190 Q62,203 75,203 L185,203 Q198,203 198,190 L198,80 Z" fill="' + (left ? '#bfdbfe' : 'rgba(96,165,250,' + (0.45 + diss * 0.02) + ')') + '"/>';
      for (var i = 0; i < left * 6; i++) out += '<circle cx="' + (80 + (i * 17) % 100) + '" cy="' + (196 - Math.floor(i / 6) * 4) + '" r="3.5" fill="#fff" stroke="#94a3b8"/>';
      out += T(130, 235, '100 mL d\'eau + ' + spoons + ' cuillère(s) de sel', { size: 13 }) +
        '<rect x="250" y="70" width="140" height="90" rx="10" fill="#f1f5f9" stroke="' + INK + '" stroke-width="3"/>' + T(320, 100, 'Balance', { size: 13 }) + T(320, 140, mass + ' g', { size: 28, weight: 800, fill: '#4f46e5' });
      fig.innerHTML = CAP.svg(420, 250, out, 'Dissolution du sel dans l\'eau');
      txt.innerHTML = left > 0 ? '🧂 Le sel ne se dissout plus et tombe au fond : l\'eau est <b>saturée</b>. Il y a ' + left + ' cuillère(s) de sel non dissoute(s).' : (spoons === 0 ? 'Ajoute du sel dans l\'eau avec le bouton.' : 'Le sel disparaît : il est <b>dissous</b> (l\'eau salée est un mélange homogène).');
      txt.innerHTML += '<br><span class="small">Regarde la balance : la masse totale est toujours égale à la masse de l\'eau plus la masse du sel ajouté. <b>La masse se conserve.</b></span>';
    }
    host.appendChild(h('div', { class: 'row' }, W.btn('+ 1 cuillère de sel (6 g)', function () { if (spoons < 12) { spoons++; draw(); } }, 'btn'), W.btn('Recommencer', function () { spoons = 0; draw(); })));
    host.appendChild(fig); host.appendChild(txt); draw();
  });

  /* ---------- mixtures and separation techniques ---------- */
  R('separation', function (host, p) {
    var MIX = [['du sable et des cailloux', ['tamisage']], ['de l\'eau et du sable', ['décantation', 'filtration']], ['de l\'eau et de l\'huile', ['décantation']], ['de l\'eau et du café moulu', ['filtration']], ['de l\'eau salée', ['évaporation']], ['du riz et des petits cailloux', ['tamisage']]];
    var TECH = { 'tamisage': 'On passe le mélange dans un tamis : les petits grains passent, les gros restent.', 'filtration': 'On verse dans un filtre : le liquide passe, les particules solides restent dans le filtre.', 'décantation': 'On laisse reposer : les corps les plus lourds tombent au fond, ou les liquides se superposent. On sépare ensuite en versant doucement.', 'évaporation': 'On chauffe : l\'eau s\'évapore, le sel reste dans le récipient.' };
    var mi = 0, msel = h('select', { class: 'input' }, MIX.map(function (m, i) { return h('option', { value: i }, m[0]); })), out = h('div', { class: 'callout key' }, 'Choisis un mélange puis une technique.');
    var chips = h('div', { class: 'chips', style: { marginTop: '.5rem' } });
    Object.keys(TECH).forEach(function (t) {
      chips.appendChild(W.btn(t, function () {
        var ok = MIX[+msel.value][1].indexOf(t) !== -1;
        out.className = 'callout ' + (ok ? 'tip' : 'warn');
        out.innerHTML = ok ? '✔ <b>' + t + '</b> convient pour séparer ' + MIX[+msel.value][0] + '. ' + TECH[t] : '✖ <b>' + t + '</b> ne convient pas pour ' + MIX[+msel.value][0] + '. Réfléchis : que veux-tu séparer ? ' + TECH[t];
      }));
    });
    host.appendChild(h('label', null, 'Mon mélange : ', msel)); host.appendChild(chips); host.appendChild(out);
  });

  /* ---------- seasons: Earth around the Sun ---------- */
  R('seasons', function (host, p) {
    var m = p.month != null ? p.month : 5.7, fig = h('div', { class: 'figure' }), txt = h('div', { class: 'callout key' });
    var MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    function draw() {
      var cx = 200, cy = 140, R_ = 100, phi = (m - 5.7) * Math.PI / 6;
      var ex = cx - R_ * Math.cos(phi), ey = cy + R_ * Math.sin(phi), tilt = 23.5 * Math.PI / 180;
      var ax = Math.sin(tilt) * 40, ay = Math.cos(tilt) * 40;
      var out = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R_ + '" fill="none" stroke="#94a3b8" stroke-dasharray="6 5"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="26" fill="#fde047" stroke="#f59e0b" stroke-width="3"/>' + T(cx, cy + 5, 'Soleil', { size: 12 }) +
        '<circle cx="' + ex + '" cy="' + ey + '" r="20" fill="#60a5fa" stroke="' + INK + '" stroke-width="2"/>' +
        '<line x1="' + (ex - ax) + '" y1="' + (ey + ay) + '" x2="' + (ex + ax) + '" y2="' + (ey - ay) + '" stroke="' + INK + '" stroke-width="3"/><circle cx="' + (ex + ax) + '" cy="' + (ey - ay) + '" r="4" fill="#dc2626"/>' + T(ex + ax + 14, ey - ay - 4, 'N', { size: 12, fill: '#dc2626' }) +
        T(cx - R_ - 4, cy - 8, 'juin', { size: 12, anchor: 'end' }) + T(cx + R_ + 4, cy - 8, 'décembre', { size: 12, anchor: 'start' }) + T(cx, cy + R_ + 28, 'septembre', { size: 12 }) + T(cx, cy - R_ - 14, 'mars', { size: 12 });
      fig.innerHTML = CAP.svg(440, 290, out, 'La Terre autour du Soleil, axe incliné');
      var d = Math.cos(phi); // +1 = June (north summer), -1 = Dec
      var s = d > 0.7 ? 'L\'hémisphère <b>nord</b> est incliné vers le Soleil : <b>été</b> au nord (jours longs), <b>hiver</b> au sud.' : d < -0.7 ? 'L\'hémisphère <b>nord</b> est incliné à l\'opposé du Soleil : <b>hiver</b> au nord (jours courts), <b>été</b> au sud.' : 'Les deux hémisphères reçoivent à peu près autant de lumière : c\'est le <b>printemps</b> ou l\'<b>automne</b> au nord (équinoxes : jour et nuit de même durée).';
      txt.innerHTML = 'Mois : <b>' + MONTHS[Math.floor(m) % 12] + '</b><br>' + s + '<br><span class="small">Les saisons viennent de l\'<b>inclinaison</b> de l\'axe de la Terre (23,5°) pendant sa <b>révolution</b> autour du Soleil (1 an). Ce n\'est pas la distance au Soleil.</span>';
    }
    host.appendChild(h('div', { class: 'controls' }, W.slider('Mois de l\'année', 0, 11.9, 0.1, m, function (v) { m = v; draw(); }, function (v) { return MONTHS[Math.floor(v) % 12]; }).el));
    host.appendChild(fig); host.appendChild(txt); draw();
  });

  /* ---------- day and night ---------- */
  R('dayNight', function (host, p) {
    var hr = 12, fig = h('div', { class: 'figure' }), txt = h('div', { class: 'callout key' });
    function draw() {
      var cx = 200, cy = 110, r = 80, th = (hr - 12) * 15 * Math.PI / 180; // 12 h = facing the Sun (right)
      var px = cx + r * Math.cos(th), py = cy - r * Math.sin(th);
      var lit = px > cx + 0.5;
      var out = '<circle cx="380" cy="110" r="26" fill="#fde047" stroke="#f59e0b" stroke-width="3"/>' + T(380, 160, 'Soleil', { size: 12 }) +
        '<g stroke="#f59e0b" stroke-width="2"><line x1="340" y1="90" x2="300" y2="90"/><line x1="340" y1="110" x2="300" y2="110"/><line x1="340" y1="130" x2="300" y2="130"/></g>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#1e3a8a"/><path d="M' + cx + ',' + (cy - r) + ' A' + r + ',' + r + ' 0 0,1 ' + cx + ',' + (cy + r) + ' Z" fill="#60a5fa"/>' + T(cx - 30, cy + 5, 'NUIT', { fill: '#fff', size: 14 }) + T(cx + 36, cy + 5, 'JOUR', { size: 14 }) +
        '<circle cx="' + px + '" cy="' + py + '" r="9" fill="#dc2626" stroke="#fff" stroke-width="3"/>';
      fig.innerHTML = CAP.svg(440, 220, out, 'Alternance du jour et de la nuit');
      txt.innerHTML = 'Il est <b>' + hr + ' h</b> pour la personne (point rouge) : elle est du côté ' + (lit ? '<b>éclairé</b> : c\'est le <b>jour</b>.' : '<b>sombre</b> : c\'est la <b>nuit</b>.') + '<br><span class="small">La Terre <b>tourne sur elle-même</b> en 24 heures (rotation). Le Soleil n\'éclaire que la moitié de la Terre à la fois.</span>';
    }
    host.appendChild(h('div', { class: 'controls' }, W.slider('Heure', 0, 24, 1, hr, function (v) { hr = v; draw(); }, function (v) { return v + ' h'; }).el));
    host.appendChild(fig); host.appendChild(txt); draw();
  });

  /* ---------- digestive system (clickable) ---------- */
  R('digestive', function (host, p) {
    var PARTS = {
      bouche: ['La bouche', 'Les dents broient les aliments, la salive les humidifie. Début de la digestion.', 30, 28],
      oesophage: ['L\'œsophage', 'Un tube qui fait descendre les aliments vers l\'estomac (en quelques secondes).', 150, 70],
      estomac: ['L\'estomac', 'Il brasse les aliments avec des sucs digestifs. Ils y restent environ 2 à 4 heures.', 110, 130],
      intestin_grele: ['L\'intestin grêle', 'Environ 6 mètres de long ! Les nutriments passent dans le sang à travers sa paroi.', 150, 200],
      gros_intestin: ['Le gros intestin', 'Il récupère l\'eau. Les déchets (non digérés) forment les selles évacuées.', 150, 260]
    };
    var info = h('div', { class: 'callout key' }, 'Clique sur une partie de l\'appareil digestif.'), fig = h('div', { class: 'figure' });
    function draw(sel) {
      var col = function (k) { return sel === k ? '#f59e0b' : '#fca5a5'; };
      var out = '<ellipse cx="60" cy="30" rx="34" ry="20" fill="' + col('bouche') + '" stroke="' + INK + '" stroke-width="2" data-k="bouche" style="cursor:pointer"/>' + T(60, 35, 'bouche', { size: 12 }) +
        '<path d="M90,36 C130,40 150,50 150,100" fill="none" stroke="' + col('oesophage') + '" stroke-width="16" stroke-linecap="round" data-k="oesophage" style="cursor:pointer"/>' + T(190, 80, 'œsophage', { size: 12, anchor: 'start' }) +
        '<path d="M150,100 C90,100 80,150 120,175 C160,190 180,150 160,115 Z" fill="' + col('estomac') + '" stroke="' + INK + '" stroke-width="2" data-k="estomac" style="cursor:pointer"/>' + T(125, 148, 'estomac', { size: 12 }) +
        '<path d="M140,180 C100,195 190,200 100,215 C190,225 100,235 170,245" fill="none" stroke="' + col('intestin_grele') + '" stroke-width="16" stroke-linecap="round" data-k="intestin_grele" style="cursor:pointer"/>' + T(230, 215, 'intestin grêle', { size: 12, anchor: 'start' }) +
        '<path d="M200,250 L200,190 L90,190 M200,250 L70,250" fill="none" stroke="' + col('gros_intestin') + '" stroke-width="12" stroke-linecap="round" opacity=".0"/>' +
        '<rect x="60" y="255" width="200" height="22" rx="11" fill="' + col('gros_intestin') + '" stroke="' + INK + '" stroke-width="2" data-k="gros_intestin" style="cursor:pointer"/>' + T(160, 271, 'gros intestin', { size: 12 });
      fig.innerHTML = CAP.svg(380, 290, out, 'Appareil digestif schématique');
      fig.querySelectorAll('[data-k]').forEach(function (e) { e.addEventListener('click', function () { var k = e.dataset.k; draw(k); info.innerHTML = '<b>' + PARTS[k][0] + '</b> : ' + PARTS[k][1]; }); });
    }
    host.appendChild(fig); host.appendChild(info); draw();
  });

  /* ---------- robot grid: code with sequences, loops ---------- */
  R('robotGrid', function (host, p) {
    var N = p.size || 6, goal = p.goal || { x: 4, y: 1 }, start = p.start || { x: 0, y: 5, d: 1 }, walls = p.walls || [], DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    var prog = [], cur = null, robot = null, trace = [], running = false, msg = h('div', { class: 'feedback info' }, p.task || 'Programme le robot pour atteindre l\'étoile.');
    var fig = h('div', { class: 'figure' }), progEl = h('div', { class: 'callout info', style: { minHeight: '56px' } });
    var repN = h('select', { class: 'input', 'aria-label': 'Nombre de répétitions', style: { minWidth: '70px' } }, [2, 3, 4, 5, 6, 8, 10].map(function (n) { return h('option', { value: n, selected: n === 4 }, n); }));
    function reset() { robot = { x: start.x, y: start.y, d: start.d }; trace = [{ x: robot.x, y: robot.y }]; draw(); }
    function drawGrid() {
      var c = 44, out = '';
      for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) out += '<rect x="' + (x * c + 4) + '" y="' + (y * c + 4) + '" width="' + c + '" height="' + c + '" fill="#fff" stroke="#94a3b8"/>';
      walls.forEach(function (w) { out += '<rect x="' + (w.x * c + 4) + '" y="' + (w.y * c + 4) + '" width="' + c + '" height="' + c + '" fill="#64748b"/>'; });
      if (p.goal !== false) out += T(goal.x * c + 4 + c / 2, goal.y * c + 4 + c / 2 + 9, '⭐', { size: 26 });
      if (trace.length > 1) out += '<polyline points="' + trace.map(function (t) { return (t.x * c + 4 + c / 2) + ',' + (t.y * c + 4 + c / 2); }).join(' ') + '" fill="none" stroke="#6366f1" stroke-width="4" stroke-linecap="round"/>';
      var rx = robot.x * c + 4 + c / 2, ry = robot.y * c + 4 + c / 2;
      out += '<g transform="translate(' + rx + ',' + ry + ') rotate(' + robot.d * 90 + ')"><circle r="16" fill="#f59e0b" stroke="' + INK + '" stroke-width="2"/><polygon points="0,-14 8,2 -8,2" fill="' + INK + '"/></g>';
      fig.innerHTML = CAP.svg(N * c + 8, N * c + 8, out, 'Grille du robot');
    }
    function renderProg() {
      var html = '';
      prog.forEach(function (it, i) {
        if (it.t === 'R') html += '<div class="callout key" style="padding:.3rem .6rem;margin:.2rem 0">🔁 Répéter ' + it.n + ' fois : ' + it.body.map(function (b) { return CAPI[b]; }).join(' ') + (cur === it ? ' <b>◀ en cours</b>' : '') + '</div>';
        else html += '<span class="chip" style="margin:.1rem">' + CAPI[it.t] + '</span>';
      });
      progEl.innerHTML = html || '<span class="muted">Ton programme est vide. Ajoute des blocs !</span>';
    }
    var CAPI = { F: '⬆ avancer', L: '↰ gauche', Rr: '↱ droite' };
    function draw() { drawGrid(); renderProg(); }
    function add(t) { if (running) return; if (cur) cur.body.push(t); else prog.push({ t: t }); renderProg(); }
    function flatten() { var out = []; prog.forEach(function (it) { if (it.t === 'R') for (var k = 0; k < it.n; k++) it.body.forEach(function (b) { out.push(b); }); else out.push(it.t); }); return out; }
    function run() {
      if (running) return; reset(); var seq = flatten(), i = 0; running = true; msg.className = 'feedback info'; msg.textContent = 'Le robot exécute le programme…';
      var iv = setInterval(function () {
        if (i >= seq.length) {
          clearInterval(iv); running = false;
          var win = p.goal === false ? true : robot.x === goal.x && robot.y === goal.y;
          msg.className = 'feedback ' + (win ? 'ok' : 'bad');
          msg.textContent = p.goal === false ? '✔ Programme terminé. Regarde le dessin : est-ce le bon ?' : win ? '✔ Bravo ! Le robot a atteint l\'étoile avec ' + prog.reduce(function (a, it) { return a + (it.t === 'R' ? 1 + it.body.length : 1); }, 0) + ' bloc(s).' : '✖ Le robot n\'est pas sur l\'étoile. Modifie ton programme et réessaie.';
          return;
        }
        var s = seq[i++];
        if (s === 'F') { var nx = robot.x + DIRS[robot.d][0], ny = robot.y + DIRS[robot.d][1]; if (nx >= 0 && ny >= 0 && nx < N && ny < N && !walls.some(function (w) { return w.x === nx && w.y === ny; })) { robot.x = nx; robot.y = ny; trace.push({ x: nx, y: ny }); } }
        else if (s === 'L') robot.d = (robot.d + 3) % 4; else robot.d = (robot.d + 1) % 4;
        draw();
      }, 350);
    }
    host.appendChild(msg);
    host.appendChild(h('div', { class: 'chips' },
      W.btn('⬆ Avancer', function () { add('F'); }), W.btn('↰ Tourner à gauche', function () { add('L'); }), W.btn('↱ Tourner à droite', function () { add('Rr'); }),
      p.loops === false ? null : h('span', { class: 'row' },
        W.btn('🔁 Répéter', function () { if (cur || running) return; var it = { t: 'R', n: parseInt(repN.value, 10) || 4, body: [] }; prog.push(it); cur = it; renderProg(); }, 'warn small'),
        repN, h('span', null, 'fois'),
        W.btn('Fin du répéter', function () { cur = null; renderProg(); }))));
    host.appendChild(progEl); host.appendChild(fig);
    host.appendChild(h('div', { class: 'row' }, W.btn('▶ Lancer', run, 'btn ok'), W.btn('⌫ Effacer le dernier bloc', function () { if (cur) { if (cur.body.length) cur.body.pop(); else { prog.pop(); cur = null; } } else prog.pop(); renderProg(); }), W.btn('↺ Tout recommencer', function () { prog = []; cur = null; reset(); })));
    reset();
  });

  if (typeof module !== 'undefined' && module.exports) module.exports = {};
})(typeof window !== 'undefined' ? window : globalThis);

/* History, geography, music, art and PE widgets. */
(function (root) {
  'use strict';
  var CAP = root.CAP = root.CAP || {};
  var U = CAP.utils, h = U.h, W = CAP.W, R = CAP.registerWidget;
  var INK = '#1e293b', T = CAP.svgText;

  /* ======================= Geography: map of France ======================= */
  var OUTLINE = [[2.55, 51.09], [1.85, 50.96], [1.58, 50.73], [1.55, 50.4], [1.55, 50.2], [1.37, 50.06], [1.08, 49.93], [0.37, 49.76], [0.1, 49.49], [0.23, 49.42], [-0.11, 49.29], [-0.62, 49.34], [-1.25, 49.38], [-1.26, 49.69], [-1.95, 49.72], [-1.6, 48.84], [-1.51, 48.64], [-2.02, 48.65], [-2.32, 48.69], [-3.44, 48.82], [-3.98, 48.73], [-4.78, 48.45], [-4.73, 48.04], [-4.37, 47.8], [-3.37, 47.73], [-3.12, 47.48], [-2.2, 47.27], [-2.2, 46.95], [-1.78, 46.49], [-1.17, 46.15], [-1.05, 45.62], [-1.12, 45.5], [-1.25, 44.65], [-1.25, 44.4], [-1.43, 43.65], [-1.56, 43.48], [-1.78, 43.37], [-1.45, 43.05], [-0.75, 42.95], [0.2, 42.78], [0.7, 42.85], [1.45, 42.6], [1.7, 42.5], [2.0, 42.35], [3.17, 42.43], [3.04, 42.7], [3.0, 43.1], [3.7, 43.4], [4.2, 43.5], [4.6, 43.4], [4.9, 43.4], [5.37, 43.28], [5.5, 43.2], [5.93, 43.1], [6.65, 43.27], [6.75, 43.42], [7.0, 43.55], [7.27, 43.7], [7.52, 43.78], [7.3, 44.15], [6.9, 44.4], [6.7, 44.9], [6.9, 45.2], [7.1, 45.45], [6.87, 45.83], [6.8, 46.0], [6.12, 46.2], [6.1, 46.3], [6.8, 46.45], [6.95, 47.0], [7.0, 47.4], [7.55, 47.6], [7.53, 47.9], [7.8, 48.5], [8.2, 49.0], [7.0, 49.15], [6.37, 49.46], [5.8, 49.55], [5.4, 49.55], [4.85, 50.0], [4.2, 49.95], [3.6, 50.4], [3.1, 50.78]];
  var CORSE = [[9.35, 43.0], [9.5, 42.5], [9.55, 41.95], [9.4, 41.4], [9.15, 41.37], [8.7, 41.65], [8.6, 42.0], [8.65, 42.4], [9.0, 42.65]];
  var CITIES = { 'Paris': [2.35, 48.86, 'capitale, sur la Seine'], 'Lyon': [4.84, 45.76, 'au confluent du Rhône et de la Saône'], 'Marseille': [5.37, 43.3, 'grand port de la Méditerranée'], 'Toulouse': [1.44, 43.6, 'sur la Garonne, capitale de l\'aéronautique'], 'Bordeaux': [-0.58, 44.84, 'port sur la Garonne, région viticole'], 'Nantes': [-1.55, 47.22, 'sur la Loire, près de l\'Atlantique'], 'Lille': [3.06, 50.63, 'grande ville du Nord'], 'Strasbourg': [7.75, 48.58, 'près du Rhin, siège du Parlement européen'], 'Nice': [7.27, 43.7, 'sur la Côte d\'Azur'], 'Rennes': [-1.68, 48.11, 'capitale de la Bretagne'], 'Brest': [-4.49, 48.39, 'port à l\'extrémité de la Bretagne'], 'Montpellier': [3.88, 43.61, 'en Occitanie, près de la Méditerranée'], 'Dijon': [5.04, 47.32, 'en Bourgogne'], 'Rouen': [1.1, 49.44, 'sur la Seine, en Normandie'], 'Ajaccio': [8.74, 41.92, 'préfecture de la Corse'] };
  var RIVERS = { 'La Seine': [[4.7, 47.5], [4.08, 48.3], [2.35, 48.86], [1.1, 49.44], [0.1, 49.45]], 'La Loire': [[4.2, 44.85], [4.07, 46.04], [3.16, 46.99], [1.9, 47.9], [0.69, 47.39], [-0.55, 47.47], [-1.55, 47.2], [-2.2, 47.27]], 'La Garonne': [[0.7, 42.8], [1.44, 43.6], [0.62, 44.2], [-0.58, 44.84], [-1.1, 45.5]], 'Le Rhône': [[6.1, 46.2], [4.84, 45.76], [4.89, 44.93], [4.8, 43.95], [4.6, 43.4]] };
  var MOUNTS = { 'Les Alpes (Mont Blanc, 4 805 m)': [6.9, 45.4], 'Les Pyrénées': [0.5, 42.75], 'Le Massif central': [2.9, 45.2], 'Les Vosges': [7.0, 48.1], 'Le Jura': [5.9, 46.6] };
  var SEAS = { 'Mer du Nord': [2.6, 51.2], 'La Manche': [-0.5, 50.2], 'Océan Atlantique': [-3.8, 46.2], 'Mer Méditerranée': [5.0, 42.1] };
  var NEIGH = { 'Belgique': [4.4, 50.3], 'Luxembourg': [6.1, 49.7], 'Allemagne': [8.3, 49.3], 'Suisse': [7.4, 46.8], 'Italie': [8.2, 44.7], 'Espagne': [-0.5, 42.3] };

  function proj(lon, lat) { return [(lon + 5.4) * 0.69 * 52 + 20, (51.5 - lat) * 52 + 20]; }
  CAP.mapData = { CITIES: CITIES, RIVERS: RIVERS, MOUNTS: MOUNTS, SEAS: SEAS, NEIGH: NEIGH };

  /** Build the SVG for the map. opts.layers = list. returns {svg, items:[{name,x,y,kind}]} */
  function franceSvg(layers, highlight) {
    var pts = OUTLINE.map(function (p) { return proj(p[0], p[1]).join(','); }).join(' ');
    var out = '<rect width="620" height="600" fill="#e0f2fe"/><polygon points="' + pts + '" fill="#fef9c3" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<polygon points="' + CORSE.map(function (p) { return proj(p[0], p[1]).join(','); }).join(' ') + '" fill="#fef9c3" stroke="' + INK + '" stroke-width="2.5"/>';
    var items = [];
    if (layers.indexOf('mountains') !== -1) Object.keys(MOUNTS).forEach(function (k) {
      var p = proj(MOUNTS[k][0], MOUNTS[k][1]);
      out += '<g><polygon points="' + (p[0] - 14) + ',' + (p[1] + 8) + ' ' + p[0] + ',' + (p[1] - 12) + ' ' + (p[0] + 14) + ',' + (p[1] + 8) + '" fill="#92400e" stroke="' + INK + '"/><polygon points="' + (p[0] - 5) + ',' + (p[1] - 4) + ' ' + p[0] + ',' + (p[1] - 12) + ' ' + (p[0] + 5) + ',' + (p[1] - 4) + '" fill="#fff"/></g>';
      items.push({ name: k, x: p[0], y: p[1], kind: 'mountain' });
    });
    if (layers.indexOf('rivers') !== -1) Object.keys(RIVERS).forEach(function (k) {
      var pts2 = RIVERS[k].map(function (q) { return proj(q[0], q[1]).join(','); }).join(' ');
      out += '<polyline points="' + pts2 + '" fill="none" stroke="#2563eb" stroke-width="' + (highlight === k ? 6 : 3.5) + '" stroke-linecap="round" stroke-linejoin="round"/>';
      var mid = proj(RIVERS[k][1][0], RIVERS[k][1][1]);
      items.push({ name: k, x: mid[0], y: mid[1], kind: 'river' });
    });
    if (layers.indexOf('cities') !== -1) Object.keys(CITIES).forEach(function (k) {
      var p = proj(CITIES[k][0], CITIES[k][1]);
      out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (highlight === k ? 9 : 5.5) + '" fill="' + (k === 'Paris' ? '#dc2626' : '#4f46e5') + '" stroke="#fff" stroke-width="2"/>';
      items.push({ name: k, x: p[0], y: p[1], kind: 'city' });
    });
    return { svg: out, items: items, labels: function (L) {
      var o = '';
      if (L.cities) Object.keys(CITIES).forEach(function (k) { var p = proj(CITIES[k][0], CITIES[k][1]); o += T(p[0] + 8, p[1] - 6, k, { size: 12, anchor: 'start', weight: 700 }); });
      if (L.seas) Object.keys(SEAS).forEach(function (k) { var p = proj(SEAS[k][0], SEAS[k][1]); o += T(p[0], p[1], k, { size: 13, fill: '#1d4ed8', weight: 800 }); });
      if (L.neigh) Object.keys(NEIGH).forEach(function (k) { var p = proj(NEIGH[k][0], NEIGH[k][1]); o += T(p[0], p[1], k, { size: 13, fill: '#64748b', weight: 800 }); });
      if (L.rivers) Object.keys(RIVERS).forEach(function (k) { var q = RIVERS[k][Math.floor(RIVERS[k].length / 2)], p = proj(q[0], q[1]); o += T(p[0] - 8, p[1] - 4, k, { size: 11, fill: '#1d4ed8', anchor: 'end', weight: 700 }); });
      if (L.mountains) Object.keys(MOUNTS).forEach(function (k) { var p = proj(MOUNTS[k][0], MOUNTS[k][1]); o += T(p[0], p[1] + 24, k.replace(/ \(.*\)/, ''), { size: 11, fill: '#92400e', weight: 700 }); });
      return o;
    } };
  }

  R('franceMap', function (host, p) {
    var layers = p.layers || ['cities', 'rivers', 'mountains'], labelsOn = { cities: true, seas: true, neigh: true, rivers: true, mountains: true }, quiz = null, good = 0, tot = 0;
    var fig = h('div', { class: 'figure' }), info = h('div', { class: 'callout key' }, 'Clique sur la carte pour découvrir un lieu.');
    var qBox = h('div', { class: 'feedback info hidden' });
    function draw(hl) {
      var m = franceSvg(layers, hl), lab = Object.assign({}, labelsOn);
      if (quiz) { lab.cities = false; lab.rivers = false; lab.mountains = false; }
      fig.innerHTML = CAP.svg(620, 600, m.svg + m.labels(lab), 'Carte de France');
      var svgEl = fig.firstChild; svgEl.style.maxWidth = '620px'; svgEl.style.width = '100%';
      svgEl.addEventListener('click', function (ev) {
        var r = svgEl.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * 620, y = (ev.clientY - r.top) / r.height * 600;
        var best = null, bd = 1e9;
        m.items.forEach(function (it) { var d = Math.hypot(it.x - x, it.y - y); if (d < bd) { bd = d; best = it; } });
        if (!best || bd > 34) return;
        if (quiz) { tot++; if (best.name === quiz.name) { good++; qBox.className = 'feedback ok'; qBox.textContent = '✔ Bravo ! C\'est bien ' + quiz.name + '. (' + good + '/' + tot + ')'; CAP.audio.success(); setTimeout(nextQ, 900); } else { qBox.className = 'feedback bad'; qBox.textContent = '✖ Tu as cliqué sur ' + best.name + '. Cherche encore ' + quiz.name + '. (' + good + '/' + tot + ')'; } return; }
        var d = best.kind === 'city' ? CITIES[best.name][2] : best.kind === 'river' ? 'un fleuve de France' : 'un relief de France';
        info.innerHTML = '<b>' + best.name + '</b> : ' + d + '.'; draw(best.name);
      });
    }
    function nextQ() {
      var m = franceSvg(layers), its = m.items.filter(function (i) { return i.kind === 'city' || i.kind === 'river'; });
      quiz = its[Math.floor(Math.random() * its.length)]; qBox.classList.remove('hidden'); qBox.className = 'feedback info'; qBox.textContent = 'Où se trouve : ' + quiz.name + ' ?'; draw();
    }
    host.appendChild(h('div', { class: 'row' }, W.btn('Explorer', function () { quiz = null; qBox.classList.add('hidden'); draw(); }), W.btn('🎯 Jeu : trouve le lieu', nextQ, 'btn warn')));
    host.appendChild(qBox); host.appendChild(fig); host.appendChild(info); draw();
  });

  /* ======================= History: interactive timeline ======================= */
  R('timelineBoard', function (host, p) {
    var ev = p.events, board = h('div', { style: { display: 'flex', overflowX: 'auto', gap: '0', padding: '.5rem 0', borderBottom: '6px solid #7c3aed' } }), detail = h('div', { class: 'callout key' }, 'Clique sur un événement pour en savoir plus.');
    ev.forEach(function (e, i) {
      var b = h('button', { type: 'button', class: 'card flat center', style: { minWidth: '130px', marginRight: '10px', cursor: 'pointer', borderTop: '6px solid ' + (e.color || '#7c3aed') } },
        h('div', { style: { fontSize: '2rem' } }, e.emoji || '📌'), h('b', null, e.y), h('div', { class: 'small' }, e.label));
      b.addEventListener('click', function () { detail.innerHTML = '<h4>' + (e.emoji || '') + ' ' + U.esc(e.y) + ' — ' + U.esc(e.label) + '</h4><p>' + U.rich(e.detail || '') + '</p>'; detail.appendChild(CAP.speech.button(e.label + '. ' + (e.detail || ''))); });
      board.appendChild(b);
    });
    host.appendChild(board); host.appendChild(detail);
    host.appendChild(h('p', { class: 'muted small' }, '↔ Fais défiler vers la droite : le temps avance. Les écarts entre les dates ne sont pas à l\'échelle.'));
  });

  /* ======================= Music: staff, notes, rhythm ======================= */
  var NOTES = [['do', 'C', 261.63, 90], ['ré', 'D', 293.66, 85], ['mi', 'E', 329.63, 80], ['fa', 'F', 349.23, 75], ['sol', 'G', 392, 70], ['la', 'A', 440, 65], ['si', 'B', 493.88, 60], ['do', 'C', 523.25, 55], ['ré', 'D', 587.33, 50], ['mi', 'E', 659.25, 45], ['fa', 'F', 698.46, 40], ['sol', 'G', 783.99, 35]];
  CAP.NOTES = NOTES;

  CAP.registerFigure('staff', function (p) {
    var notes = p.notes || [], out = '', i;
    for (i = 0; i < 5; i++) out += '<line x1="10" y1="' + (40 + i * 10) + '" x2="' + (60 + notes.length * 44 + 20) + '" y2="' + (40 + i * 10) + '" stroke="' + INK + '" stroke-width="1.6"/>';
    out += T(32, 82, '𝄞', { size: 56, weight: 400 });
    notes.forEach(function (n, k) {
      var info = NOTES[n], x = 78 + k * 44, y = info[3];
      if (y >= 90) out += '<line x1="' + (x - 14) + '" y1="90" x2="' + (x + 14) + '" y2="90" stroke="' + INK + '" stroke-width="1.6"/>';
      out += '<ellipse cx="' + x + '" cy="' + y + '" rx="8" ry="6" fill="' + (p.hl === k ? '#dc2626' : INK) + '" transform="rotate(-18 ' + x + ' ' + y + ')"/><line x1="' + (x + 7) + '" y1="' + y + '" x2="' + (x + 7) + '" y2="' + (y - 30) + '" stroke="' + (p.hl === k ? '#dc2626' : INK) + '" stroke-width="2"/>';
      if (p.names) out += T(x, 118, info[0], { size: 12 });
    });
    return CAP.svg(60 + notes.length * 44 + 30, 128, out, 'Portée de musique');
  });

  R('staffPlayer', function (host, p) {
    var fig = h('div', { class: 'figure' }), info = h('div', { class: 'callout key center' }, 'Clique sur une note pour l\'entendre.'), btns = h('div', { class: 'chips' });
    var all = U.range(0, 11);
    function drawStaff(hl) { fig.innerHTML = CAP.fig('staff', { notes: all, hl: hl, names: true }); }
    NOTES.forEach(function (n, i) {
      var b = W.btn(n[0] + ' (' + n[1] + ')', function () { CAP.audio.tone(n[2], 0.6); drawStaff(i); info.innerHTML = 'Cette note s\'appelle <b>' + n[0] + '</b> en français et <b>' + n[1] + '</b> en anglais/allemand.'; });
      btns.appendChild(b);
    });
    host.appendChild(fig); host.appendChild(info); host.appendChild(btns);
    host.appendChild(h('p', { class: 'muted small' }, 'Plus la note est placée haut sur la portée, plus le son est aigu.')); drawStaff(-1);
  });

  var MELODIES = {
    'Frère Jacques': [0, 1, 2, 0, 0, 1, 2, 0, 2, 3, 4, 4, 2, 3, 4, 4, 4, 5, 4, 3, 2, 0, 4, 5, 4, 3, 2, 0, 0, 4, 0, 0, 4, 0],
    'Au clair de la lune': [0, 0, 0, 1, 2, 2, 1, 1, 0, 2, 1, 1, 0],
    'Ode à la joie': [2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 1, 2, 2, 1, 1]
  };
  R('melodyPlayer', function (host, p) {
    var names = Object.keys(MELODIES), cur = names[0], fig = h('div', { class: 'figure', style: { overflowX: 'auto' } }), timer = null;
    var sel = h('select', { class: 'input' }, names.map(function (n) { return h('option', { value: n }, n); }));
    function draw(hl) { fig.innerHTML = CAP.fig('staff', { notes: MELODIES[cur].slice(0, 16), hl: hl, names: true }); }
    function play() {
      clearInterval(timer); var seq = MELODIES[cur].slice(0, 16), i = 0;
      timer = setInterval(function () { if (i >= seq.length) { clearInterval(timer); draw(-1); return; } CAP.audio.tone(NOTES[seq[i]][2], 0.4); draw(i); i++; }, 480);
    }
    sel.addEventListener('change', function () { cur = sel.value; draw(-1); });
    host.appendChild(h('div', { class: 'row' }, sel, W.btn('▶ Écouter', play, 'btn'), W.btn('■ Stop', function () { clearInterval(timer); draw(-1); })));
    host.appendChild(fig); draw(-1);
  });

  R('rhythmBuilder', function (host, p) {
    var VALUES = [['ronde', 4, '𝅝'], ['blanche', 2, '𝅗𝅥'], ['noire', 1, '♩'], ['croche', 0.5, '♪']], bar = [], total = 0, tempo = 90, timer = null;
    var out = h('div', { style: { display: 'flex', border: '3px solid ' + INK, borderRadius: '10px', minHeight: '64px', overflow: 'hidden', background: '#fff' } }), info = h('div', { class: 'callout key' });
    function sum() { return bar.reduce(function (a, b) { return a + b[1]; }, 0); }
    function draw() {
      U.clear(out);
      bar.forEach(function (v, i) { out.appendChild(h('div', { style: { width: v[1] / 4 * 100 + '%', background: ['#c7d2fe', '#fde68a', '#bbf7d0', '#fecaca'][i % 4], borderRight: '2px solid ' + INK, display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: '1.4rem' }, title: v[0] }, v[2] + ' ')); });
      info.innerHTML = 'Mesure à 4 temps : <b>' + sum() + '</b> temps sur 4. ' + (sum() === 4 ? '✔ La mesure est complète !' : sum() > 4 ? '✖ Trop long : retire une note.' : 'Il reste ' + (4 - sum()) + ' temps.');
    }
    var btns = h('div', { class: 'chips' });
    VALUES.forEach(function (v) { btns.appendChild(W.btn(v[2] + ' ' + v[0] + ' (' + v[1] + ' temps)', function () { bar.push(v); draw(); })); });
    function play() {
      clearInterval(timer); var t = 0, ev = [];
      bar.forEach(function (v) { ev.push(t); t += v[1]; });
      var beat = 60000 / tempo, start = Date.now();
      ev.forEach(function (b) { setTimeout(function () { CAP.audio.tone(b === 0 ? 880 : 660, 0.12, 'square'); }, b * beat); });
    }
    host.appendChild(btns); host.appendChild(out); host.appendChild(info);
    host.appendChild(h('div', { class: 'row' }, W.btn('▶ Jouer le rythme', play, 'btn'), W.btn('↩ Retirer la dernière', function () { bar.pop(); draw(); }), W.btn('Effacer', function () { bar = []; draw(); }),
      W.slider('Tempo', 50, 140, 10, tempo, function (v) { tempo = v; }, function (v) { return v + ' battements/min'; }).el));
    draw();
  });

  /* ======================= Art: colour mixing ======================= */
  R('colorMixer', function (host, p) {
    var PR = { 'jaune': '#facc15', 'magenta': '#d946ef', 'cyan': '#06b6d4' };
    var MIX = { 'jaune+magenta': ['rouge-orangé', '#f97316'], 'cyan+jaune': ['vert', '#22c55e'], 'cyan+magenta': ['violet-bleu', '#6366f1'] };
    var a = null, b = null, res = h('div', { class: 'callout key center' }, 'Choisis deux couleurs primaires à mélanger.'), sw = h('div', { style: { display: 'flex', justifyContent: 'center', gap: '10px', alignItems: 'center', margin: '.5rem' } });
    var tint = 0;
    function mixHex(hex, t) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, bl = n & 255, w = t > 0 ? 255 : 0, k = Math.abs(t) / 100; return 'rgb(' + Math.round(r + (w - r) * k) + ',' + Math.round(g + (w - g) * k) + ',' + Math.round(bl + (w - bl) * k) + ')'; }
    function draw() {
      U.clear(sw);
      var dot = function (c) { return h('div', { style: { width: '64px', height: '64px', borderRadius: '50%', background: c, border: '3px solid ' + INK } }); };
      if (a) sw.appendChild(dot(mixHex(PR[a], tint))); if (b) { sw.appendChild(h('b', null, '+')); sw.appendChild(dot(mixHex(PR[b], tint))); }
      if (a && b) {
        var key = [a, b].sort().join('+'), m = a === b ? [a, PR[a]] : MIX[key];
        sw.appendChild(h('b', null, '=')); sw.appendChild(dot(mixHex(m[1], tint)));
        res.innerHTML = a === b ? 'Même couleur : rien ne change.' : '<b>' + a + ' + ' + b + ' = ' + m[0] + '</b> (couleur secondaire).' + (tint > 0 ? ' Avec du blanc, la couleur est plus <b>claire</b>.' : tint < 0 ? ' Avec du noir, la couleur est plus <b>foncée</b>.' : '');
      }
    }
    var btns = h('div', { class: 'chips' });
    Object.keys(PR).forEach(function (k) { btns.appendChild(W.btn('Couleur 1 : ' + k, function () { a = k; draw(); })); });
    var btns2 = h('div', { class: 'chips' });
    Object.keys(PR).forEach(function (k) { btns2.appendChild(W.btn('Couleur 2 : ' + k, function () { b = k; draw(); })); });
    host.appendChild(btns); host.appendChild(btns2); host.appendChild(sw); host.appendChild(res);
    host.appendChild(h('div', { class: 'controls' }, W.slider('Noir ◀ ▶ Blanc', -60, 60, 10, 0, function (v) { tint = v; draw(); }, function (v) { return v === 0 ? 'pur' : v > 0 ? 'blanc +' + v + '%' : 'noir +' + (-v) + '%'; }).el));
    draw();
  });

  /* ======================= PE: weekly activity planner ======================= */
  R('activityPlanner', function (host, p) {
    var acts = p.acts || [['Marcher / vélo vers l\'école', '🚲'], ['Récréation active', '🏃'], ['Sport en club', '⚽'], ['Jeux dehors', '🪁'], ['Natation', '🏊']], mins = acts.map(function () { return 0; });
    var bar = h('div'), msg = h('div', { class: 'callout key' });
    function draw() {
      var tot = mins.reduce(function (a, b) { return a + b; }, 0), pct = Math.min(100, tot / 60 * 100);
      bar.innerHTML = '<div class="progress" style="height:22px"><i style="width:' + pct + '%;background:' + (tot >= 60 ? '#059669' : '#f59e0b') + '"></i></div><div class="center out">' + tot + ' min / 60 min</div>';
      msg.innerHTML = tot >= 60 ? '✔ Objectif atteint ! Les experts de la santé conseillent <b>au moins 60 minutes</b> d\'activité physique par jour pour les enfants.' : 'Il manque ' + (60 - tot) + ' minutes pour atteindre l\'objectif d\'une journée active.';
    }
    acts.forEach(function (a, i) { host.appendChild(h('div', { class: 'controls' }, W.slider(a[1] + ' ' + a[0], 0, 60, 5, 0, function (v) { mins[i] = v; draw(); }, function (v) { return v + ' min'; }).el)); });
    host.appendChild(bar); host.appendChild(msg); draw();
  });

  if (typeof module !== 'undefined' && module.exports) module.exports = {};
})(typeof window !== 'undefined' ? window : globalThis);

/* Toolbox drawer: always-available helpers (very useful with dyscalculia). */
(function (root) {
  'use strict';
  var CAP = root.CAP = root.CAP || {};
  var U = CAP.utils, h = U.h;
  var Tools = CAP.ui.tools = {};

  var TOOLS = [
    ['placeValue', '🔢 Numération', { name: 'placeValue', params: { value: 345678 } }],
    ['mult', '✖ Tables', { name: 'multTable', params: {} }],
    ['line', '📏 Droite graduée', { name: 'decimalZoom', params: {} }],
    ['hundred', '💯 Grille de 100', { name: 'hundredChart', params: { n: 5 } }],
    ['fractions', '🍕 Fractions', { name: 'fractionWall', params: {} }],
    ['units', '📐 Unités', { name: 'unitTable', params: {} }],
    ['clock', '🕒 Horloge', { name: 'clockWidget', params: {} }],
    ['column', '🧮 Opérations posées', { name: 'columnCalc', params: {} }]
  ];

  Tools.init = function () {
    var fab = document.getElementById('toolsFab'), drawer = document.getElementById('drawer'), backdrop = document.getElementById('drawerBackdrop');
    if (fab) fab.addEventListener('click', function () { Tools.toggle(); });
    if (backdrop) backdrop.addEventListener('click', function () { Tools.toggle(false); });
    if (drawer) drawer.addEventListener('keydown', function (e) { if (e.key === 'Escape') Tools.toggle(false); });
  };

  Tools.toggle = function (force) {
    var drawer = document.getElementById('drawer'), backdrop = document.getElementById('drawerBackdrop');
    if (!drawer) return;
    var open = force != null ? force : !drawer.classList.contains('open');
    drawer.classList.toggle('open', open);
    if (backdrop) backdrop.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) Tools.show(Tools._cur || 'placeValue');
  };

  Tools.show = function (key) {
    Tools._cur = key;
    var drawer = document.getElementById('drawer'); U.clear(drawer);
    drawer.appendChild(h('header', null, h('b', null, '🧰 Ma boîte à outils'), h('button', { type: 'button', class: 'icon-btn', style: { color: '#fff' }, 'aria-label': 'Fermer', onclick: function () { Tools.toggle(false); } }, '✕')));
    var body = h('div', { class: 'body' });
    body.appendChild(h('div', { class: 'chips', style: { marginBottom: '.8rem' } }, TOOLS.map(function (t) { return h('button', { type: 'button', class: 'chip' + (t[0] === key ? ' sel' : ''), onclick: function () { Tools.show(t[0]); } }, t[1]); })));
    var t = TOOLS.filter(function (x) { return x[0] === key; })[0] || TOOLS[0], host = h('div', { class: 'widget' });
    body.appendChild(host);
    try { CAP.widgets[t[2].name](host, t[2].params); } catch (e) { host.textContent = 'Outil indisponible : ' + e.message; }
    drawer.appendChild(body);
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Tools;
})(typeof window !== 'undefined' ? window : globalThis);