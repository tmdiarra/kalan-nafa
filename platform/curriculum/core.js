/* Kalan Nafa curriculum core, shared by the levels that publish a full curriculum (CM1, CM2).
   KNCUR.init(cfg) creates window.KN_CURRICULUM ({ version, disciplines, sources, scale, sequences }) and returns the helpers that
   level files use to add sequences. Every séance becomes a pupil lesson (summary, blocks, glossary, quiz) and a teacher fiche de
   séance (objectifs, prérequis, matériel, déroulement minuté, différenciation, évaluation, trace écrite, vocabulaire).
   Works in the browser (window) and in Node tests (globalThis). Blocks hold plain text with **bold**, *italic* and `code`. */
(function (root) {
  'use strict';
  root.KNCUR = { init: function (cfg) {
  var C = root.KN_CURRICULUM = {
    level: cfg.level, label: cfg.label, version: cfg.version,
    disciplines: cfg.disciplines, sources: cfg.sources || [],
    scale: ['Maîtrise insuffisante', 'Maîtrise fragile', 'Maîtrise satisfaisante', 'Très bonne maîtrise'],
    sequences: []
  };
  var DISC = {};
  C.disciplines.forEach(function (d) { DISC[d.id] = d; });

  /* Default evaluation grid out of 20 when a sequence gives none. */
  var RUBRIC = [
    ['Compréhension et respect des consignes', 5],
    ['Exactitude des démarches et des réponses', 6],
    ['Précision du vocabulaire et de la syntaxe', 5],
    ['Soin et clarté de la présentation', 4]
  ];

  var arr = function (v) { return v == null ? [] : Array.isArray(v) ? v : [v]; };
  var triLabel = function (t) { return t.length > 1 ? 'Trimestres ' + t.join(' et ') : 'Trimestre ' + t[0]; };

  function seance(seq, s) {
    var code = seq.id + '.' + s.n;
    var diff = arr(s.diff);
    return {
      id: code, code: code, n: s.n,
      title: s.t, min: s.min, duration: s.min + ' min',
      sum: s.sum || '',
      blocks: s.b || [],
      gloss: s.g || [],
      quiz: s.q || [],
      fiche: {
        obj: arr(s.obj),
        pre: s.pre || seq.pre || '',
        mat: s.mat || seq.mat || '',
        dev: (s.dev || []).map(function (p) { return { phase: p[0], min: p[1], txt: p[2] }; }),
        diff: { aide: diff[0] || '', defi: diff[1] || '', allo: diff[2] || seq.allo || '' },
        ev: s.ev || '',
        tr: s.tr || '',
        voc: s.voc || seq.voc || ''
      }
    };
  }

  var B = {
    /* Lesson blocks */
    D: function (x, title) { return { t: 'def', x: x, title: title }; },
    R: function (title, x, n) { return { t: 'form', title: title, x: x, n: n }; },
    K: function (x) { return { t: 'key', x: x }; },
    W: function (x) { return { t: 'warn', x: x }; },
    M: function (title, x) { return { t: 'tip', title: title, x: x }; },
    E: function (q, s, title) { return { t: 'ex', q: q, s: s, title: title }; },
    P: function (x) { return { t: 'p', x: x }; },
    L: function (x) { return { t: 'list', x: x }; },
    T: function (head, rows, title) { return { t: 'table', head: head, rows: rows, title: title }; },
    /* Quiz question: text, options, index of the right option, explanation */
    Q: function (q, o, a, e) { return { q: q, o: o, a: a, e: e }; },
    /* Exercise: open (self-rated) or, with options, multiple choice (auto-checked) */
    X: function (q, a, hint, sol, options) {
      var e = { q: q, a: a, hint: hint || '', sol: sol || a };
      if (options) { e.type = 'choice'; e.options = options; }
      return e;
    },

    add: function (s) {
      var d = DISC[s.disc];
      if (!d) throw new Error('CM2 curriculum: unknown discipline ' + s.disc + ' in ' + s.id);
      var tri = arr(s.tri);
      var seq = {
        id: s.id, disc: s.disc,
        title: s.id + '. ' + s.title, short: s.title,
        tri: tri, weeks: s.weeks,
        period: triLabel(tri) + ' · ' + s.weeks,
        desc: s.enjeu,
        enjeu: s.enjeu,
        exigences: s.comp,
        evaluation: s.eval,
        competences: (s.competences || []).map(function (c) { return { name: c[0], def: c[1] }; }),
        notions: s.notions || [],
        chapters: [],
        exercices: (s.ex || []).map(function (e, i) { e.id = s.id + '-ex' + (i + 1); return e; }),
        cards: (s.cards || []).map(function (c) { return { q: c[0], a: c[1], cat: d.name + ' · ' + s.id }; }),
        skills: s.skills || [],
        examen: null
      };
      seq.chapters = (s.seances || []).map(function (x) { return seance(s, x); });
      if (s.exam) {
        seq.examen = {
          title: s.exam.title, mins: s.exam.mins,
          rows: [['Partie', 'Compétence évaluée', 'Points']].concat(s.exam.parts.map(function (p) { return [p[0], p[1], p[2] + ' pts']; })),
          parts: s.exam.parts.map(function (p) { return { part: p[0], skill: p[1], points: p[2], task: p[3], corr: p[4] || '' }; }),
          rubric: (s.exam.rubric || RUBRIC).map(function (r) { return { name: r[0], max: r[1] }; })
        };
      }
      C.sequences.push(seq);
      return seq;
    },
    /* Positional séance, for compact files: number, title, minutes, objectives, material, timed phases, [help, challenge],
       assessment, written record, pupil summary, blocks, quiz, glossary, prerequisites, vocabulary */
    z: function (n, t, min, obj, mat, dev, diff, ev, tr, sum, b, q, g, pre, voc) {
      return { n: n, t: t, min: min, obj: obj, mat: mat, dev: dev, diff: diff, ev: ev, tr: tr, sum: sum, b: b, q: q, g: g, pre: pre, voc: voc };
    }
  };
  return B;
  } };
})(typeof window !== 'undefined' ? window : globalThis);
