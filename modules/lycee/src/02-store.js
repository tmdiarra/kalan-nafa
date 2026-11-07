/* ===== Cap Lycée — learner state, persistence, progress rules, spaced repetition ===== */
(function (root) {
  'use strict';
  var L = root.LYCEE, U = L.U;
  var KEY = 'CAP_LYCEE_V1', DATA_VERSION = 1;
  var mem = null, listeners = [];

  function lsGet(k) { try { return root.localStorage.getItem(k); } catch (e) { return k === KEY ? mem : null; } }
  function lsSet(k, v) { try { root.localStorage.setItem(k, v); } catch (e) { if (k === KEY) mem = v; } }
  L.ls = { get: lsGet, set: lsSet, del: function (k) { try { root.localStorage.removeItem(k); } catch (e) { /* ignore */ } } };

  function fresh() {
    return {
      v: DATA_VERSION, updatedAt: 0, onboarded: false,
      profile: { name: '', level: '2nde', role: 'student', goal: '' },
      prefs: { size: 'normal', dys: false, contrast: false, theme: 'auto', calm: false },
      prog: {}, srs: {}, xp: 0, days: [], bookmarks: [], recent: [],
      plan: null, suivi: {}, badges: [], cards: [], notes: [], deleted: {}, searches: [],
      oral: { sheets: [], selfEval: {} }, parentLinks: [], classCodes: [], parentCode: null, reviewLog: {}
    };
  }
  var LEVEL_TITLES = ['Nouvel arrivant', 'Curieux', 'Studieux', 'Appliqué', 'Rigoureux', 'Expert', 'Maître', 'Érudit', 'Lumière'];
  var XP_PER_LEVEL = 200;
  var INTERVALS = [0, 0, 1, 3, 7, 14, 30]; // days by Leitner box (index = box)

  var S = L.store = {
    state: null, LEVEL_TITLES: LEVEL_TITLES, XP_PER_LEVEL: XP_PER_LEVEL, INTERVALS: INTERVALS,
    load: function () {
      var raw = lsGet(KEY), st = null;
      if (raw) { try { st = JSON.parse(raw); } catch (e) { st = null; } }
      S.state = st ? S.migrate(st) : fresh();
      return S.state;
    },
    migrate: function (st) {
      var f = fresh();
      Object.keys(f).forEach(function (k) { if (st[k] === undefined) st[k] = f[k]; });
      Object.keys(f.prefs).forEach(function (k) { if (st.prefs[k] === undefined) st.prefs[k] = f.prefs[k]; });
      Object.keys(f.profile).forEach(function (k) { if (st.profile[k] === undefined) st.profile[k] = f.profile[k]; });
      return st;
    },
    /** Persist, notify listeners and queue a cloud push. */
    save: function (opts) {
      var st = S.state; st.updatedAt = Date.now();
      lsSet(KEY, JSON.stringify(st));
      if (!(opts && opts.silent)) listeners.forEach(function (fn) { try { fn(st); } catch (e) { /* ignore */ } });
      if (L.cloud && L.cloud.queuePush && !(opts && opts.noCloud)) L.cloud.queuePush();
    },
    onChange: function (fn) { listeners.push(fn); },
    replace: function (st, opts) { S.state = S.migrate(st); lsSet(KEY, JSON.stringify(S.state)); listeners.forEach(function (fn) { fn(S.state); }); if (!(opts && opts.noCloud) && L.cloud) L.cloud.queuePush(); },
    reset: function () { L.ls.del(KEY); S.state = fresh(); mem = null; },
    exportJSON: function () { return JSON.stringify(S.state, null, 1); },
    importJSON: function (text) {
      var st = JSON.parse(text);
      if (!st || typeof st !== 'object' || !st.profile || !st.prog) throw new Error('Format de sauvegarde inconnu.');
      S.replace(st);
    },

    /* ----- per-block progress ----- */
    bp: function (bid) { var p = S.state.prog; return p[bid] || (p[bid] = { comp: {}, notion: {}, ex: {}, exam: null, eval: null, seen: {}, explain: '' }); },
    touch: function (bid) {
      var st = S.state, bp = S.bp(bid); bp.last = Date.now();
      st.recent = [bid].concat(st.recent.filter(function (x) { return x !== bid; })).slice(0, 8);
    },
    markDay: function () { var st = S.state, t = U.today(); if (st.days.indexOf(t) === -1) { st.days.push(t); if (st.days.length > 400) st.days = st.days.slice(-400); } },
    addXP: function (n) { var st = S.state, before = S.levelInfo().level; st.xp += n; S.markDay(); var after = S.levelInfo().level; if (after > before && L.ui.toast) L.ui.toast('🎉 Niveau ' + after + ' : ' + S.levelInfo().title); S.checkBadges(); },
    levelInfo: function () {
      var xp = S.state.xp, lv = Math.floor(xp / XP_PER_LEVEL) + 1;
      return { level: lv, title: LEVEL_TITLES[Math.min(LEVEL_TITLES.length - 1, lv - 1)], into: xp % XP_PER_LEVEL, size: XP_PER_LEVEL };
    },
    streak: function () {
      var days = S.state.days, t = U.today(), n = 0, d = days.indexOf(t) !== -1 ? t : U.addDays(t, -1);
      while (days.indexOf(d) !== -1) { n++; d = U.addDays(d, -1); }
      return n;
    },

    /* ----- mastery ----- */
    /** Returns a 0–100 mastery for a block plus its components. */
    mastery: function (bid) {
      var b = L.byId[bid], bp = S.state.prog[bid] || { comp: {}, notion: {}, ex: {} }, parts = [], w = [];
      var nn = L.notionCount(b);
      if (nn) { var s = 0; for (var i = 0; i < nn; i++) { var m = bp.notion[i] || 0; s += m === 3 ? 1 : m === 2 ? .5 : 0; } parts.push(s / nn); w.push(30); }
      var nc = b.competences.length;
      if (nc) { parts.push(Object.keys(bp.comp).filter(function (k) { return bp.comp[k]; }).length / nc); w.push(15); }
      var ne = b.exercices.length;
      if (ne) { var e = 0; Object.keys(bp.ex).forEach(function (k) { var r = bp.ex[k] && bp.ex[k].r; e += r === 'ok' ? 1 : r === 'part' ? .5 : 0; }); parts.push(Math.min(1, e / ne)); w.push(25); }
      var cards = L.cardsFor(b);
      if (cards.length) { var good = cards.filter(function (c) { var r = S.state.srs[c.key]; return r && r.box >= 3; }).length; parts.push(good / cards.length); w.push(20); }
      var cr = L.course(bid); if (cr) { var nch = cr.chapters.length, rd = 0; cr.chapters.forEach(function (ch) { var q = (bp.cq || {})[ch.id]; if ((bp.read || {})[ch.id]) rd += q != null ? 0.5 + 0.5 * q : 0.5; }); parts.push(Math.min(1, rd / nch)); w.push(20); }
      var ev = (bp.eval ? bp.eval.score / (bp.eval.max || 20) : 0), ex = bp.exam ? 0.5 : 0;
      parts.push(Math.min(1, ev + ex)); w.push(10);
      var tot = 0, ws = 0; parts.forEach(function (p, i) { tot += p * w[i]; ws += w[i]; });
      return Math.round(100 * tot / ws);
    },
    subjectMastery: function (sid) {
      var bl = L.subject(sid).blocks; if (!bl.length) return 0;
      return Math.round(bl.reduce(function (a, b) { return a + S.mastery(b.id); }, 0) / bl.length);
    },
    started: function (bid) { var bp = S.state.prog[bid]; return !!(bp && (bp.last || Object.keys(bp.ex).length)); },
    stats: function () {
      var st = S.state, ex = 0, exOk = 0, notions = 0, mastered = 0, comps = 0;
      Object.keys(st.prog).forEach(function (bid) {
        var bp = st.prog[bid];
        Object.keys(bp.ex).forEach(function (k) { ex++; if (bp.ex[k].r === 'ok') exOk++; });
        Object.keys(bp.notion).forEach(function (k) { notions++; if (bp.notion[k] === 3) mastered++; });
        comps += Object.keys(bp.comp).filter(function (k) { return bp.comp[k]; }).length;
      });
      return { ex: ex, exOk: exOk, notionsRated: notions, notionsMastered: mastered, comps: comps, cardsSeen: Object.keys(st.srs).length, notes: st.notes.length };
    },

    /* ----- spaced repetition (Leitner) ----- */
    srsRecord: function (key) { return S.state.srs[key]; },
    dueKeys: function (filter) {
      var t = U.today(), st = S.state;
      return Object.keys(st.srs).filter(function (k) {
        var r = st.srs[k]; if (r.due > t) return false;
        if (!filter) return true;
        var c = L.cardByKey(k, st); if (!c) return false;
        if (filter.bid && c.bid !== filter.bid) return false;
        var b = c.bid && L.byId[c.bid];
        if (filter.subject && (!b || b.subject !== filter.subject)) return false;
        if (filter.level && (!b || b.level !== filter.level)) return false;
        return true;
      });
    },
    /** grade: 0 again · 1 hard · 2 good · 3 easy */
    review: function (key, grade) {
      var st = S.state, r = st.srs[key] || { box: 1, due: U.today(), seen: 0 }, t = U.today();
      r.seen++;
      if (grade === 0) r.box = 1; else if (grade === 1) r.box = Math.max(1, r.box); else if (grade === 2) r.box = Math.min(6, r.box + 1); else r.box = Math.min(6, r.box + 2);
      r.due = grade === 0 ? t : U.addDays(t, INTERVALS[r.box] || 1);
      r.ok = grade >= 2; st.srs[key] = r;
      st.reviewLog[t] = (st.reviewLog[t] || 0) + 1;
      S.addXP(grade >= 2 ? 3 : 1);
      S.save({ silent: true });
      return r;
    },
    /** Register a card as 'to learn' (box 1, due today) */
    addToSrs: function (key, due) { var st = S.state; if (!st.srs[key]) { st.srs[key] = { box: 1, due: due || U.today(), seen: 0 }; } },
    /** Cards not yet in the Leitner system for a scope */
    newKeys: function (blocks) {
      var out = []; blocks.forEach(function (b) { L.cardsFor(b).forEach(function (c) { if (!S.state.srs[c.key]) out.push(c.key); }); });
      return out;
    },

    /* ----- badges ----- */
    BADGES: [
      { id: 'start', icon: '🚀', name: 'Premier pas', desc: 'Évaluer une notion ou un exercice.', check: function (st, s) { return s.notionsRated + s.ex > 0; } },
      { id: 'streak3', icon: '🔥', name: 'Régularité', desc: 'Travailler 3 jours de suite.', check: function () { return S.streak() >= 3; } },
      { id: 'streak7', icon: '🏔️', name: 'Semaine complète', desc: 'Travailler 7 jours de suite.', check: function () { return S.streak() >= 7; } },
      { id: 'cards50', icon: '🗂️', name: 'Mémoire active', desc: 'Réviser 50 cartes.', check: function (st) { return Object.keys(st.reviewLog).reduce(function (a, d) { return a + st.reviewLog[d]; }, 0) >= 50; } },
      { id: 'ex10', icon: '✏️', name: 'Appliqué', desc: 'Corriger 10 exercices.', check: function (st, s) { return s.ex >= 10; } },
      { id: 'notes3', icon: '📓', name: 'Chercheur', desc: 'Écrire 3 fiches dans le carnet.', check: function (st) { return st.notes.length >= 3; } },
      { id: 'src5', icon: '🔗', name: 'Sourcier', desc: 'Citer 5 sources dans le carnet.', check: function (st) { return st.notes.reduce(function (a, n) { return a + (n.sources ? n.sources.length : 0); }, 0) >= 5; } },
      { id: 'exam', icon: '⏱️', name: 'Épreuve passée', desc: 'Terminer un examen blanc.', check: function (st) { return Object.keys(st.prog).some(function (k) { return st.prog[k].exam; }); } },
      { id: 'master', icon: '🏅', name: 'Maîtrise', desc: 'Atteindre 80 % dans un cours.', check: function (st) { return L.blocks.some(function (b) { return S.mastery(b.id) >= 80; }); } }
    ],
    checkBadges: function () {
      var st = S.state, stats = S.stats();
      S.BADGES.forEach(function (b) {
        if (st.badges.indexOf(b.id) === -1) { var ok = false; try { ok = b.check(st, stats); } catch (e) { ok = false; } if (ok) { st.badges.push(b.id); if (L.ui.toast) L.ui.toast(b.icon + ' Badge : ' + b.name); } }
      });
    },

    /** Compact public summary used by the teacher and parent views */
    summary: function () {
      var st = S.state, blocks = {}, stats = S.stats();
      L.blocks.forEach(function (b) {
        var bp = st.prog[b.id]; if (!bp) return;
        var ex = Object.keys(bp.ex).length, ok = Object.keys(bp.ex).filter(function (k) { return bp.ex[k].r === 'ok'; }).length;
        blocks[b.id] = { m: S.mastery(b.id), ex: ex, ok: ok, ev: bp.eval ? Math.round(bp.eval.score * 10) / 10 : null, evMax: bp.eval ? bp.eval.max : null, last: bp.last || 0 };
      });
      return {
        name: st.profile.name || 'Élève', level: st.profile.level, xp: st.xp, streak: S.streak(), lastActive: st.days.length ? st.days[st.days.length - 1] : null,
        due: S.dueKeys().length, notionsMastered: stats.notionsMastered, ex: stats.ex, exOk: stats.exOk, notes: stats.notes,
        blocks: JSON.stringify(blocks), updatedAt: Date.now()
      };
    },

    applyPrefs: function () {
      var p = S.state.prefs, el = document.documentElement;
      el.classList.toggle('pref-large', p.size === 'large'); el.classList.toggle('pref-xlarge', p.size === 'xlarge');
      el.classList.toggle('pref-dys', !!p.dys); el.classList.toggle('pref-contrast', !!p.contrast); el.classList.toggle('pref-calm', !!p.calm);
      var dark = p.theme === 'dark' || (p.theme === 'auto' && root.matchMedia && root.matchMedia('(prefers-color-scheme: dark)').matches);
      if (p.theme === 'auto') el.removeAttribute('data-theme'); else el.setAttribute('data-theme', p.theme);
      el.classList.toggle('is-dark', dark);
      var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', dark ? '#0f172a' : '#1e1b4b');
    }
  };
})(window);
