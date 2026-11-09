/* ===== Cap Lycée — core: namespace, helpers, curriculum data and derived study aids ===== */
(function (root) {
  'use strict';
  var L = root.LYCEE = { version: '2.0.0', ui: {}, views: {} };
  var U = L.U = {};

  /* ---------- DOM helper: h('div', {class:'x', onclick:fn}, child, [children], 'text') ---------- */
  U.h = function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'style' && typeof v === 'object') Object.keys(v).forEach(function (s) { if (s.indexOf('--') === 0) el.style.setProperty(s, v[s]); else el.style[s] = v[s]; });
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'value') el.value = v;
      else if (k === 'checked' || k === 'selected' || k === 'disabled') { if (v) el[k] = true; }
      else el.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) U.append(el, arguments[i]);
    return el;
  };
  U.append = function (el, kid) {
    if (kid == null || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach(function (k) { U.append(el, k); }); return; }
    el.appendChild(kid.nodeType ? kid : document.createTextNode(String(kid)));
  };
  var h = U.h;
  U.clear = function (el) { while (el.firstChild) el.removeChild(el.firstChild); return el; };
  U.norm = function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/œ/g, 'oe').replace(/[’‘]/g, "'").toLowerCase(); };
  U.uid = function (p) { return (p || 'id') + '_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4); };
  U.pad = function (n) { return n < 10 ? '0' + n : '' + n; };
  U.dateStr = function (d) { return d.getFullYear() + '-' + U.pad(d.getMonth() + 1) + '-' + U.pad(d.getDate()); };
  U.today = function () { return U.dateStr(new Date()); };
  U.addDays = function (iso, n) { var d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return U.dateStr(d); };
  U.diffDays = function (a, b) { return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5); };
  U.fmtDate = function (iso) { if (!iso) return ''; var d = new Date(iso.length > 10 ? iso : iso + 'T12:00:00'); return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); };
  U.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  U.pick = function (a, n) { return U.shuffle(a).slice(0, n); };
  U.debounce = function (fn, ms) { var t; return function () { var a = arguments, c = this; clearTimeout(t); t = setTimeout(function () { fn.apply(c, a); }, ms); }; };
  U.pct = function (a, b) { return b ? Math.round(100 * a / b) : 0; };
  U.clamp = function (x, a, b) { return Math.max(a, Math.min(b, x)); };
  U.download = function (name, text, mime) {
    var blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };
  /** Split a string on a separator, ignoring separators inside brackets or guillemets. */
  U.splitTop = function (str, sep) {
    var out = [], depth = 0, cur = '';
    for (var i = 0; i < str.length; i++) {
      var c = str[i];
      if ('([«'.indexOf(c) !== -1) depth++;
      else if (')]»'.indexOf(c) !== -1) depth = Math.max(0, depth - 1);
      if (c === sep && depth === 0) { out.push(cur); cur = ''; } else cur += c;
    }
    out.push(cur);
    return out.map(function (s) { return s.trim(); }).filter(Boolean);
  };
  U.trimDot = function (s) { return s.replace(/[\s.]+$/, ''); };
  /** Highlight query tokens inside text. Returns a DocumentFragment. */
  U.highlight = function (text, tokens) {
    var frag = document.createDocumentFragment();
    if (!tokens || !tokens.length) { frag.appendChild(document.createTextNode(text)); return frag; }
    var n = U.norm(text), marks = new Array(text.length + 1).fill(0);
    tokens.forEach(function (t) { if (!t) return; var i = -1; while ((i = n.indexOf(t, i + 1)) !== -1) { for (var k = i; k < i + t.length; k++) marks[k] = 1; } });
    var i2 = 0;
    while (i2 < text.length) {
      var j = i2, m = marks[i2];
      while (j < text.length && marks[j] === m) j++;
      var seg = text.slice(i2, j);
      frag.appendChild(m ? h('mark', null, seg) : document.createTextNode(seg));
      i2 = j;
    }
    return frag;
  };

  /* ---------- Curriculum data ---------- */
  /* Data comes from the shared content bundle (see legacy-from-content.js); the JSON script tags remain a fallback. */
  var KNL = root.KN_LYCEE || null;
  var RAW = KNL ? KNL.data : JSON.parse(document.getElementById('lycee-data').textContent);
  L.blocks = RAW.blocks;
  var CRS = {}; if (KNL) CRS = KNL.course; else try { var ce = document.getElementById('lycee-course'); if (ce) CRS = JSON.parse(ce.textContent); } catch (e) { CRS = {}; }
  L.skillOf = function (bid, chap) { return KNL ? KNL.SKILL_OF[bid + '/' + chap] : null; };
  /** Detailed course (chapters, figures, quizzes, glossary) for a block, or null. */
  L.course = function (bid) { return CRS[bid] || null; };
  /** flatten a content block to plain text (for search) */
  L.cbText = function (x) { var r = cbText0(x); return r ? r.replace(/~([^~\s]{1,6})~/g, '$1') : r; };
  function cbText0(x) { if (!x) return ''; if (x.t === 'try') return (x.title || '') + ' ' + (x.q || '') + ' ' + (x.s || []).join(' '); if (x.t === 'lab' || x.t === 'drill') return [x.title, x.x].filter(Boolean).join(' — '); if (x.t === 'fig') return x.cap || ''; if (x.t === 'table') return (x.head || []).join(' ') + ' ' + (x.rows || []).map(function (r) { return r.join(' '); }).join(' '); if (x.t === 'list' || x.t === 'steps') return (x.x || []).join(' ; '); if (x.t === 'ex') return (x.q || '') + ' ' + (x.s || []).join(' '); return [x.h, x.title, x.x].filter(Boolean).map(function (v) { return Array.isArray(v) ? v.join(' ') : v; }).join(' '); }
  L.parts = RAW.parts;
  L.general = RAW.general;
  L.intro = RAW.intro || '';
  L.byId = {}; L.blocks.forEach(function (b) { L.byId[b.id] = b; });

  L.LEVELS = [
    { id: '2nde', name: 'Seconde', grade: '10th grade', short: '2nde' },
    { id: '1ere', name: 'Première', grade: '11th grade', short: '1re' },
    { id: 'Tle', name: 'Terminale', grade: '12th grade', short: 'Tle' }
  ];
  L.level = function (id) { return L.LEVELS.filter(function (l) { return l.id === id; })[0] || L.LEVELS[0]; };

  L.SUBJECTS = [
    { id: 'maths', name: 'Mathématiques', icon: '🧮', group: 'Sciences' },
    { id: 'physique', name: 'Physique', icon: '⚛️', group: 'Sciences' },
    { id: 'chimie', name: 'Chimie', icon: '🧪', group: 'Sciences' },
    { id: 'svt', name: 'SVT', icon: '🧬', group: 'Sciences' },
    { id: 'ensci', name: 'Enseignement scientifique', icon: '🔬', group: 'Sciences' },
    { id: 'francais', name: 'Français', icon: '📖', group: 'Lettres et langues' },
    { id: 'philo', name: 'Philosophie', icon: '🦉', group: 'Lettres et langues' },
    { id: 'anglais', name: 'Anglais', icon: '🇬🇧', group: 'Lettres et langues' },
    { id: 'espagnol', name: 'Espagnol', icon: '🇪🇸', group: 'Lettres et langues' },
    { id: 'histgeo', name: 'Histoire-géographie', icon: '🌍', group: 'Humanités et société' },
    { id: 'emc', name: 'EMC', icon: '⚖️', group: 'Humanités et société' },
    { id: 'ses', name: 'SES', icon: '📈', group: 'Humanités et société' },
    { id: 'snt', name: 'SNT', icon: '🌐', group: 'Numérique et sport' },
    { id: 'nsi', name: 'NSI', icon: '💻', group: 'Numérique et sport' },
    { id: 'eps', name: 'EPS', icon: '🏃', group: 'Numérique et sport' }
  ];
  L.SUBJECTS.forEach(function (s) {
    s.color = 'var(--s-' + s.id + ')';
    s.blocks = L.blocks.filter(function (b) { return b.subject === s.id; });
    s.levels = s.blocks.map(function (b) { return b.level; });
  });
  L.subject = function (id) { return L.SUBJECTS.filter(function (s) { return s.id === id; })[0]; };
  L.GROUPS = ['Sciences', 'Lettres et langues', 'Humanités et société', 'Numérique et sport'];
  L.blockOf = function (sid, lvl) { return L.byId[sid + '-' + lvl]; };
  L.blockLabel = function (b) { return L.subject(b.subject).name + ' · ' + L.level(b.level).name; };

  /* ---------- Derived: competences, notions, exam, grid ---------- */
  var cache = {};
  function memo(key, fn) { return cache[key] || (cache[key] = fn()); }

  L.competences = function (b) {
    return memo('cp' + b.id, function () {
      return b.competences.map(function (t, i) {
        var m = t.match(/^([^:]{2,80}?)\s*:\s*(.+)$/);
        return m ? { i: i, name: m[1].trim(), def: U.trimDot(m[2]), text: t } : { i: i, name: U.trimDot(t), def: '', text: t };
      });
    });
  };

  /** Contents → topics → notions. Each notion has a stable index inside the block. */
  L.topics = function (b) {
    return memo('tp' + b.id, function () {
      var n = 0;
      return b.contenus.map(function (t, bi) {
        var m = t.match(/^([^:]{2,70}?)\s*:\s+(.+)$/), topic = m ? m[1].trim() : '', rest = m ? m[2] : t, items;
        items = U.splitTop(rest, ';');
        if (items.length === 1) { var c = U.splitTop(rest, ','); if (c.length >= 3 && !m) items = c; }
        items = items.map(U.trimDot).filter(Boolean);
        return { bi: bi, topic: topic, raw: t, items: items.map(function (x) { return { idx: n++, text: x }; }) };
      });
    });
  };
  L.notionCount = function (b) { return L.topics(b).reduce(function (a, t) { return a + t.items.length; }, 0); };

  L.examMinutes = function (b) {
    var t = b.examen.title || '', m = t.match(/durée\s*:\s*(\d+)\s*h\s*(\d+)?/i);
    if (m) return parseInt(m[1], 10) * 60 + (m[2] ? parseInt(m[2], 10) : 0);
    m = t.match(/(\d+)\s*min/i); if (m) return parseInt(m[1], 10);
    return 60;
  };
  L.examParts = function (b) {
    var rows = b.examen.rows || [];
    return rows.slice(1).map(function (r) { return { part: r[0], points: parseFloat(String(r[1]).replace(',', '.')) || 0, task: r[2] || '' }; });
  };
  L.grid = function (b) {
    return memo('gr' + b.id, function () {
      var rows = b.evaluation.rows || [];
      return rows.slice(1).map(function (r) {
        var max = parseFloat(String(r[1]).replace('/', '').replace(',', '.')) || 0;
        var lv = r.slice(2, 6).map(function (cell) {
          var m = cell.match(/^([\d.,]+)\s*[–-]\s*([\d.,]+)\s*:\s*(.*)$/);
          return m ? { min: parseFloat(m[1].replace(',', '.')), max: parseFloat(m[2].replace(',', '.')), text: m[3] } : { min: 0, max: max, text: cell };
        });
        return { name: r[0], max: max, levels: lv };
      });
    });
  };
  L.GRID_LEVELS = ['Très insuffisant', 'Insuffisant', 'Satisfaisant', 'Très satisfaisant'];

  /* ---------- Generated study aids: flashcards ---------- */
  /* Every card is rebuilt deterministically from its key, so only the key is stored in the learner's data.
     Types: cp competence · nt topic recall · cl cloze · ex exercise · ig exigences */
  L.cardsFor = function (b) {
    return memo('cd' + b.id, function () {
      var cards = [], tag = L.blockLabel(b);
      L.competences(b).forEach(function (c) {
        if (c.def) cards.push({ key: 'cp:' + b.id + ':' + c.i, bid: b.id, type: 'cp', tag: tag + ' · compétence', front: 'Que recouvre la compétence « ' + c.name + ' » en ' + L.subject(b.subject).name + ' ?', back: c.def.charAt(0).toUpperCase() + c.def.slice(1) + '.' });
      });
      L.topics(b).forEach(function (t) {
        if (t.topic && t.items.length >= 2) cards.push({ key: 'nt:' + b.id + ':' + t.bi, bid: b.id, type: 'nt', tag: tag + ' · contenus', front: 'Au programme (' + L.level(b.level).name + '), que faut-il connaître sur « ' + t.topic + ' » ?', back: t.items.map(function (x) { return '• ' + x.text; }).join('\n') });
        if (t.items.length >= 3) {
          // one cloze per topic: hide the middle item
          var k = Math.floor(t.items.length / 2), it = t.items[k];
          cards.push({ key: 'cl:' + b.id + ':' + t.bi + ':' + k, bid: b.id, type: 'cl', tag: tag + ' · à compléter', front: (t.topic ? t.topic + ' : ' : '') + t.items.map(function (x, j) { return j === k ? '_____' : x.text; }).join(' ; '), back: it.text });
        }
      });
      b.exercices.forEach(function (e, i) {
        cards.push({ key: 'ex:' + b.id + ':' + i, bid: b.id, type: 'ex', tag: tag + ' · exercice ' + (i + 1), front: e.q, back: e.a || '(Pas de corrigé dans le programme : rédige ta solution.)' });
      });
      var crs = L.course(b.id);
      if (crs) crs.chapters.forEach(function (ch, ci) { (ch.gloss || []).forEach(function (g, gi) { cards.push({ key: 'gl:' + b.id + ':' + ci + ':' + gi, bid: b.id, type: 'gl', tag: tag + ' · vocabulaire', front: 'Définissez ou expliquez : ' + g[0], back: g[1] }); }); });
      if (b.exigences) cards.push({ key: 'ig:' + b.id, bid: b.id, type: 'ig', tag: tag + ' · cadre', front: 'Quel est le cadre du programme de ' + L.subject(b.subject).name + ' en ' + L.level(b.level).name + ' (horaire, épreuve, exigences) ?', back: b.exigences });
      return cards;
    });
  };
  L.cardByKey = function (key, state) {
    if (key.indexOf('cu:') === 0) {
      var id = key.slice(3), c = ((state && state.cards) || []).filter(function (x) { return x.id === id; })[0];
      return c ? { key: key, bid: c.bid || null, type: 'cu', tag: 'Ma carte', front: c.front, back: c.back } : null;
    }
    var bid = key.split(':')[1], b = L.byId[bid];
    if (!b) return null;
    return L.cardsFor(b).filter(function (c) { return c.key === key; })[0] || null;
  };
  L.allCards = function () { return L.blocks.reduce(function (a, b) { return a.concat(L.cardsFor(b)); }, []); };

  /* ---------- Generated study aids: multiple-choice quiz ---------- */
  function sameSubjectItems(b) {
    var out = [];
    L.subject(b.subject).blocks.forEach(function (o) { if (o.id !== b.id) L.topics(o).forEach(function (t) { t.items.forEach(function (x) { out.push(x.text); }); }); });
    return out;
  }
  function otherItems(b) {
    var out = [];
    L.blocks.forEach(function (o) { if (o.subject !== b.subject) L.topics(o).forEach(function (t) { t.items.forEach(function (x) { out.push(x.text); }); }); });
    return out;
  }
  function distractors(correct, pools, n) {
    var seen = {}, res = []; seen[U.norm(correct)] = 1;
    pools.forEach(function (p) {
      U.shuffle(p).forEach(function (x) { var k = U.norm(x); if (res.length < n && !seen[k] && x.length < 140) { seen[k] = 1; res.push(x); } });
    });
    return res;
  }
  /** Build up to n questions for a set of blocks. Each question keeps the key of its matching flashcard. */
  L.buildQuiz = function (blocks, n) {
    var pool = [];
    blocks.forEach(function (b) {
      var tag = L.blockLabel(b), same = sameSubjectItems(b), other = otherItems(b);
      // 1. cloze
      L.topics(b).forEach(function (t) {
        if (t.items.length >= 3) {
          var k = Math.floor(t.items.length / 2), correct = t.items[k].text;
          var own = []; L.topics(b).forEach(function (t2) { t2.items.forEach(function (x) { if (x.idx !== t.items[k].idx) own.push(x.text); }); });
          var d = distractors(correct, [own, same, other], 3);
          if (d.length === 3) pool.push({ key: 'cl:' + b.id + ':' + t.bi + ':' + k, bid: b.id, tag: tag, q: 'Complétez la liste du programme' + (t.topic ? ' « ' + t.topic + ' »' : '') + ' : ' + t.items.map(function (x, j) { return j === k ? '_____' : x.text; }).join(' ; '), options: U.shuffle([correct].concat(d)), answer: correct, why: 'Au programme de ' + tag + ' : ' + t.items.map(function (x) { return x.text; }).join(' ; ') + '.' });
        }
      });
      // 2. competence definition → name
      var comps = L.competences(b).filter(function (c) { return c.def; });
      comps.forEach(function (c) {
        var d = distractors(c.name, [comps.filter(function (o) { return o.i !== c.i; }).map(function (o) { return o.name; }), L.competences(L.blockOf(b.subject, b.level) || b).map(function (o) { return o.name; })], 3);
        if (d.length >= 2) pool.push({ key: 'cp:' + b.id + ':' + c.i, bid: b.id, tag: tag, q: 'Quelle compétence correspond à : « ' + c.def + ' » ?', options: U.shuffle([c.name].concat(d)), answer: c.name, why: c.text });
      });
      // 3. which level?
      var sub = L.subject(b.subject);
      if (sub.blocks.length > 1) {
        var lv = L.LEVELS.filter(function (l) { return sub.levels.indexOf(l.id) !== -1; });
        L.topics(b).forEach(function (t) {
          t.items.forEach(function (x) {
            var dup = sub.blocks.some(function (o) { return o.id !== b.id && L.topics(o).some(function (t2) { return t2.items.some(function (y) { return U.norm(y.text) === U.norm(x.text); }); }); });
            if (!dup && x.text.length > 12 && x.text.length < 110 && Math.random() < 0.35)
              pool.push({ key: 'cl:' + b.id + ':' + t.bi + ':' + Math.floor(t.items.length / 2), bid: b.id, tag: tag, q: 'En ' + sub.name + ', à quel niveau « ' + x.text + ' » figure-t-il au programme ?', options: lv.map(function (l) { return l.name; }), answer: L.level(b.level).name, why: 'Cette notion est dans « ' + t.raw.slice(0, 160) + ' » (' + tag + ').', ordered: true, noCard: true });
          });
        });
      }
    });
    blocks.forEach(function (b) { var cr = L.course(b.id); if (!cr) return; cr.chapters.forEach(function (ch, ci) { (ch.quiz || []).forEach(function (q, qi) { var correct = q.o[q.a]; pool.push({ key: 'cq:' + b.id + ':' + ci + ':' + qi, bid: b.id, tag: L.blockLabel(b) + ' · ' + ch.title, q: q.q, options: U.shuffle(q.o.slice()), answer: correct, why: q.e || '', noCard: true, weight: 2 }); }); }); });
    return U.pick(pool, n);
  };

  /* ---------- Related blocks (cross-disciplinary links) ---------- */
  var STOP = {};
  ('le la les un une des du de d l et ou en au aux a à dans sur pour par avec sans sous entre vers chez ce cet cette ces son sa ses leur leurs qui que quoi dont est sont etre avoir plus moins tres tout tous toute toutes comme ainsi aussi puis mais donc or ni car ne pas se si y on il elle ils elles nous vous je tu mon ma mes ton ta tes notre nos votre vos etude analyse notions programme niveau classe eleves eleve exemples exemple lien cours seconde premiere terminale').split(' ').forEach(function (w) { STOP[w] = 1; });
  L.tokens = function (text) {
    return U.norm(text).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 3 && !STOP[w]; });
  };
  L.blockText = function (b, noEx) {
    return [b.exigences, b.competences.join(' '), b.contenus.join(' '), b.illustration, b.approfondir].concat(noEx ? [] : b.exercices.map(function (e) { return e.q + ' ' + e.a; })).join(' ');
  };
  L.related = function (b, n) {
    return memo('rl' + b.id + ':' + n, function () {
      var mine = {}; L.tokens(L.blockText(b, true)).forEach(function (w) { mine[w] = 1; });
      var df = L.dfMap();
      return L.blocks.filter(function (o) { return o.subject !== b.subject; }).map(function (o) {
        var shared = {}, s = 0; L.tokens(L.blockText(o, true)).forEach(function (w) { if (mine[w] && !shared[w]) { shared[w] = 1; s += 1 / Math.log(2 + (df[w] || 1)); } });
        return { block: o, score: s, words: Object.keys(shared).sort(function (a, c) { return (df[a] || 0) - (df[c] || 0); }).slice(0, 5) };
      }).filter(function (r) { return r.score > 0.9 && r.words.length >= 2; }).sort(function (a, c) { return c.score - a.score; }).slice(0, n);
    });
  };
  L.dfMap = function () {
    return memo('df', function () {
      var df = {}; L.blocks.forEach(function (b) { var seen = {}; L.tokens(L.blockText(b, true)).forEach(function (w) { if (!seen[w]) { seen[w] = 1; df[w] = (df[w] || 0) + 1; } }); });
      return df;
    });
  };

  /* ---------- Official sources ---------- */
  L.SOURCES = [
    { label: 'Éduscol — programmes et ressources (voie générale et technologique)', url: 'https://eduscol.education.fr/' },
    { label: 'Ministère de l’Éducation nationale — Bulletin officiel (BOEN)', url: 'https://www.education.gouv.fr/bo' },
    { label: 'Ministère de l’Éducation nationale — le baccalauréat', url: 'https://www.education.gouv.fr/' },
    { label: 'Lumni — ressources audiovisuelles pour les lycéens', url: 'https://www.lumni.fr/' },
    { label: 'Gallica (BnF) — textes et documents numérisés', url: 'https://gallica.bnf.fr/' },
    { label: 'Onisep — orientation et formations', url: 'https://www.onisep.fr/' },
    { label: 'Parcoursup — orientation post-bac', url: 'https://www.parcoursup.gouv.fr/' },
    { label: 'INSEE — statistiques et données économiques et sociales', url: 'https://www.insee.fr/' },
    { label: 'GeoGebra — outils de mathématiques', url: 'https://www.geogebra.org/' }
  ];
  L.webSearch = function (q) { return 'https://duckduckgo.com/?q=' + encodeURIComponent(q); };
  L.eduscolSearch = function (q) { return 'https://duckduckgo.com/?q=' + encodeURIComponent(q + ' site:eduscol.education.fr'); };
  L.wikiSearch = function (q) { return 'https://fr.wikipedia.org/w/index.php?search=' + encodeURIComponent(q); };

  /* ---------- Full-text search index ---------- */
  var SECTION_LABELS = { cours: 'Cours détaillé', exigences: 'Exigences', competences: 'Compétences', contenus: 'Contenus', illustration: 'Illustration', approfondir: 'Pour aller plus loin', exercices: 'Exercices', corriges: 'Corrigés', examen: 'Examen blanc', evaluation: 'Évaluation' };
  L.SECTION_LABELS = SECTION_LABELS;
  var SECTION_TAB = { cours: 'cours', exigences: 'programme', competences: 'programme', contenus: 'programme', illustration: 'comprendre', approfondir: 'comprendre', exercices: 'exercer', corriges: 'exercer', examen: 'evaluer', evaluation: 'evaluer' };
  L.sectionTab = function (s) { return SECTION_TAB[s]; };
  L.searchIndex = function () {
    return memo('idx', function () {
      var idx = [];
      L.blocks.forEach(function (b) {
        function add(section, text, extra) { if (text) idx.push({ bid: b.id, section: section, text: text, n: U.norm(text), extra: extra || '' }); }
        add('exigences', b.exigences);
        b.competences.forEach(function (t) { add('competences', t); });
        b.contenus.forEach(function (t) { add('contenus', t); });
        add('illustration', b.illustration);
        add('approfondir', b.approfondir);
        b.exercices.forEach(function (e, i) { add('exercices', e.q, i); add('corriges', e.a, i); });
        add('examen', (b.examen.title || '') + ' — ' + (b.examen.rows || []).slice(1).map(function (r) { return r.join(' : '); }).join(' ; '));
        var cr = L.course(b.id); if (cr) cr.chapters.forEach(function (ch, ci) { add('cours', ch.title + ' — ' + (ch.sum || ''), ci); ch.blocks.forEach(function (x) { var tx = L.cbText(x); if (tx) add('cours', (x.h ? x.h + ' — ' : '') + tx, ci); }); (ch.gloss || []).forEach(function (g) { add('cours', g[0] + ' : ' + g[1], ci); }); });
        add('evaluation', (b.evaluation.rows || []).slice(1).map(function (r) { return r[0]; }).join(' ; '));
      });
      return idx;
    });
  };
  L.search = function (query, filt) {
    filt = filt || {};
    var toks = U.norm(query).split(/[^a-z0-9']+/).filter(function (w) { return w.length > 1; });
    if (!toks.length) return { tokens: [], hits: [] };
    var df = L.dfMap(), res = {};
    L.searchIndex().forEach(function (e) {
      var b = L.byId[e.bid];
      if (filt.subject && b.subject !== filt.subject) return;
      if (filt.level && b.level !== filt.level) return;
      if (filt.section && e.section !== filt.section) return;
      var score = 0, hit = 0;
      toks.forEach(function (t) {
        var c = 0, i = -1, exact = 0;
        while ((i = e.n.indexOf(t, i + 1)) !== -1) { if (i === 0 || /[^a-z0-9]/.test(e.n[i - 1])) { c++; var nx = e.n.slice(i + t.length, i + t.length + 2); if (/^([^a-z0-9]|$)/.test(nx) || /^(s|x|e)([^a-z0-9]|$)/.test(nx) || /^es/.test(nx) && !/^es[a-z]/.test(e.n.slice(i + t.length, i + t.length + 3))) exact++; } }
        if (c) { hit++; score += (1 + Math.log(c)) * (t.length > 4 ? 1.4 : 1) * (exact ? 2 : 1); }
      });
      if (hit < toks.length) return; // every token must match (AND)
      if (e.section === 'competences' || e.section === 'contenus') score *= 1.25;
      score *= 1 + 0.2 * Math.min(2, hit);
      var r = res[e.bid] || (res[e.bid] = { bid: e.bid, score: 0, entries: [] });
      r.entries.push({ section: e.section, text: e.text, score: score, extra: e.extra }); r.score += score;
    });
    var hits = Object.keys(res).map(function (k) { var r = res[k]; r.entries.sort(function (a, c) { return c.score - a.score; }); r.score = r.entries[0].score + 0.3 * (r.score - r.entries[0].score); return r; });
    hits.sort(function (a, c) { return c.score - a.score; });
    return { tokens: toks, hits: hits };
  };

  /** Speech (read aloud) — degrades silently */
  L.speak = function (text, rate) {
    try {
      if (!root.speechSynthesis) return false;
      root.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text); u.lang = 'fr-FR'; u.rate = rate || 0.95; root.speechSynthesis.speak(u); return true;
    } catch (e) { return false; }
  };
  L.stopSpeak = function () { try { root.speechSynthesis && root.speechSynthesis.cancel(); } catch (e) { /* ignore */ } };
})(window);
