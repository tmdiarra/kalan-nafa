(function(){
'use strict';

/* Level configuration. CM2 is the default; another level (CM1) sets window.KN_APP before this script. Each level needs its own
   storage keys because all levels share one origin. cahier: whether the 14-day holiday workbook (content/cm2) is part of the page. */
const APP = Object.assign({ level: 'cm2', label: 'CM2', cahier: true, ls: 'cahier-cm2-t1-v1', lsRole: 'cahier-cm2-role',
  doc: 'docs/CURRICULUM_CM2.md', tagline: 'Cycle 3 de consolidation', cycle: 3, problems: true }, window.KN_APP || {});
/* cycle: shown on chips and in the progression; problems: the CM1/CM2 problem workshop (Atelier des problèmes). */

/* ==========================================================================
   CAP CM1 / CM2 — Application Core & State
   ========================================================================== */

const SUBJ = {
  m: { name: 'Mathématiques', short: 'Maths', data: MATHS, ev: 'maths' },
  f: { name: 'Français', short: 'Français', data: FR, ev: 'fr' }
};
const SK = ['m', 'f'];
const NDAYS = 14, EVALS = [7, 14];

const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fx = s => String(s == null ? '' : s).replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>').replace(/_\{([^}]*)\}/g, '<sub>$1</sub>');
const rich = s => fx(s).replace(/\[\[(\w+):([^\]]*)\]\]/g, (_, k, a) => visual(k, a));
const pad2 = n => String(n).padStart(2, '0');
const dayKey = d => 'd' + pad2(d);
const isEval = d => EVALS.indexOf(d) >= 0;

/* Inline formatting: **bold**, *italic*, `code` */
function renderInline(text) {
  return esc(text)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\n/g, '<br>');
}

/* ---------- State & Local Persistence (LS key MUST be 'cahier-cm2-t1-v1') ---------- */
const LS = APP.ls, LSR = APP.lsRole;
let S = {
  cfg: {},
  days: {},
  parent: {},
  xp: 0,
  srs: {},
  notions: {},
  comp: {},
  read: {},
  cq: {},
  ex: {},
  cards: [],
  eval: {},
  bookmarks: [],
  lastCourse: null
};

try {
  const raw = localStorage.getItem(LS);
  if (raw) {
    const o = JSON.parse(raw);
    S = {
      cfg: o.cfg || {},
      days: o.days || {},
      parent: o.parent || {},
      xp: o.xp || 0,
      srs: o.srs || {},
      notions: o.notions || {},
      comp: o.comp || {},
      read: o.read || {},
      cq: o.cq || {},
      ex: o.ex || {},
      cards: o.cards || [],
      eval: o.eval || {},
      bookmarks: o.bookmarks || [],
      lastCourse: o.lastCourse || null
    };
  }
} catch (e) {}

let role = 'eleve';
try { role = localStorage.getItem(LSR) || 'eleve'; } catch (e) {}

let db = null, syncState = 'local', syncMsg = '';
const dirty = {}, writeQ = {};
const persistLocal = () => { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} };
const docOf = p => { const a = p.split('/'); return a[0] === 'config' ? S.cfg : a[0] === 'days' ? S.days[a[1]] : S.parent[a[1]]; };

function touch(path) {
  persistLocal();
  dirty[path] = true;
  if (!db) return;
  const w = writeQ[path] || (writeQ[path] = { t: null, busy: false, again: false });
  clearTimeout(w.t);
  w.t = setTimeout(() => runWrite(path, w), 600);
}

async function runWrite(path, w) {
  if (w.busy) { w.again = true; return; }
  w.busy = true;
  try {
    await db.doc(path).set(JSON.parse(JSON.stringify(docOf(path) || {})));
    setSync('shared');
    if (!w.again && !w.t) dirty[path] = false;
  } catch (e) {
    setSync('error', e && e.code);
  }
  w.busy = false;
  if (w.again) { w.again = false; clearTimeout(w.t); w.t = setTimeout(() => runWrite(path, w), 300); }
}

function setSync(st, code) {
  syncState = st;
  syncMsg = code === 'invalid_argument' ? 'Lecture seule : il faut le rôle Contributeur pour enregistrer.' : code ? 'Enregistrement impossible pour le moment.' : '';
  const el = document.getElementById('sync');
  if (el) el.innerHTML = syncHtml();
}

function syncHtml() {
  if (syncState === 'shared') return '<span class="dot on"></span>Suivi partagé actif';
  if (syncState === 'error') return '<span class="dot err"></span>' + esc(syncMsg || 'Erreur de synchronisation');
  return '<span class="dot"></span>Mode local : données sur cet appareil';
}

const clone = v => JSON.parse(JSON.stringify(v));
function applySnap(coll, snap) {
  let changed = false;
  snap.docs.forEach(doc => {
    const path = coll + '/' + doc.id;
    if (dirty[path]) return;
    const v = clone(doc.data() || {});
    const cur = coll === 'days' ? S.days[doc.id] : S.parent[doc.id];
    if (JSON.stringify(cur) !== JSON.stringify(v)) {
      if (coll === 'days') S.days[doc.id] = v; else S.parent[doc.id] = v;
      changed = true;
    }
  });
  if (changed) { persistLocal(); softRender(); }
}

async function initDb() {
  try { if (!(window.claude && window.claude.use)) return; db = await window.claude.use('db'); } catch (e) { db = null; }
  if (!db) { setSync('local'); return; }
  setSync('shared');
  try {
    db.collection('days').onSnapshot(s => applySnap('days', s), e => setSync('error', e && e.code));
    db.collection('parent').onSnapshot(s => applySnap('parent', s), e => setSync('error', e && e.code));
    db.doc('config/main').onSnapshot(s => {
      if (s.exists) {
        if (!dirty['config/main']) {
          const v = clone(s.data());
          if (JSON.stringify(v) !== JSON.stringify(S.cfg)) { S.cfg = v; persistLocal(); softRender(); }
        }
      } else if (!S.cfg.start) {
        S.cfg.start = todayStr();
        touch('config/main');
      }
    }, e => setSync('error', e && e.code));
  } catch (e) { setSync('error', e && e.code); }
}

/* ---------- Dates & Helpers ---------- */
function todayStr() { const n = new Date(); return n.getFullYear() + '-' + pad2(n.getMonth() + 1) + '-' + pad2(n.getDate()); }
function parseD(s) { const a = s.split('-').map(Number); return new Date(a[0], a[1] - 1, a[2]); }
function addDays(dStr, n) {
  const d = parseD(dStr);
  d.setDate(d.getDate() + n);
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
}
function startDate() { return parseD(S.cfg.start || todayStr()); }
function dateOf(d) { const x = startDate(); x.setDate(x.getDate() + d - 1); return x; }
const fmtLong = dt => dt.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const fmtShort = dt => dt.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' }).replace('.', '');
function todayIdx() { return Math.round((parseD(todayStr()) - startDate()) / 86400000) + 1; }
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';

function addXP(n) {
  S.xp = (S.xp || 0) + n;
  persistLocal();
  if (n > 0) toast('+' + n + ' XP ! (Total : ' + S.xp + ' XP)');
}

/* Ring & Progress bar helpers */
function ringHtml(pct, color) {
  pct = Math.max(0, Math.min(100, Math.round(pct || 0)));
  return '<div class="ring" style="--p:' + pct + ';--sc:' + (color || 'var(--ok)') + '"><b>' + pct + '%</b></div>';
}

/* ---------- Calcul mental (14 jours) ---------- */
function genMental(d) {
  let seed = d * 9301 + 49297;
  const r = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
  const q = [];
  const P = (t, a, e) => q.push({ q: t, n: [String(a)], e });
  let a = 3 + r(7), b = 3 + r(7); P(a + ' × ' + b + ' = ?', a * b, 'Table de ' + a + ' : ' + a + ' × ' + b + ' = ' + a * b + '.');
  a = 12 + r(88); b = [10, 100, 1000][r(3)]; P(a + ' × ' + b + ' = ?', a * b, 'On décale les chiffres : ' + a + ' × ' + b + ' = ' + a * b + '.');
  if (d < 4) { a = 11 + r(79); P('Complète pour aller à 100 : ' + a + ' + ? = 100', 100 - a, '100 − ' + a + ' = ' + (100 - a) + '.'); }
  else { a = (21 + r(79)) * 5; P('Complète pour aller à 1 000 : ' + a + ' + ? = 1 000', 1000 - a, '1 000 − ' + a + ' = ' + (1000 - a) + '.'); }
  if (r(2)) { a = 21 + r(78); P('Quel est le double de ' + a + ' ?', 2 * a, 'Le double de ' + a + ' est ' + (2 * a) + '.'); }
  else { a = (11 + r(40)) * 2; P('Quelle est la moitié de ' + a + ' ?', a / 2, 'La moitié de ' + a + ' est ' + (a / 2) + '.'); }
  b = 2 + r(8); const c = 3 + r(10); P((b * c) + ' ÷ ' + b + ' = ?', c, b + ' × ' + c + ' = ' + (b * c) + ', donc ' + (b * c) + ' ÷ ' + b + ' = ' + c + '.');
  if (d < 8) { a = 5; b = 12 + r(40); P('5 × ' + b + ' = ?', 5 * b, '× 5, c\'est × 10 puis ÷ 2 : ' + (10 * b) + ' ÷ 2 = ' + (5 * b) + '.'); }
  else { const den = [2, 3, 4, 5][r(4)]; const k = 3 + r(8); const num = den === 2 ? 1 : 1 + r(2); P(num + '/' + den + ' de ' + (den * k) + ' = ?', num * k, 'On divise ' + (den * k) + ' par ' + den + ' (' + k + '), puis on multiplie par ' + num + ' : ' + (num * k) + '.'); }
  if (d >= 6) { const pc = [10, 25, 50][r(3)]; const base = [40, 60, 80, 100, 120, 200][r(6)]; P(pc + ' % de ' + base + ' = ?', base * pc / 100, pc + ' % de ' + base + ' = ' + (base * pc / 100) + '.'); }
  else { a = 24 + r(60); b = 18 + r(40); P(a + ' + ' + b + ' = ?', a + b, a + ' + ' + b + ' = ' + (a + b) + '.'); }
  const u = r(3);
  if (u === 0) { a = 2 + r(8); P(a + ' m = ? cm', a * 100, '1 m = 100 cm, donc ' + a + ' m = ' + (a * 100) + ' cm.'); }
  else if (u === 1) { a = 2 + r(8); P(a + ' km = ? m', a * 1000, '1 km = 1 000 m, donc ' + a + ' km = ' + (a * 1000) + ' m.'); }
  else { a = 1 + r(4); P(a + ' h 30 min = ? minutes', a * 60 + 30, a + ' h = ' + (a * 60) + ' min, plus 30 min = ' + (a * 60 + 30) + ' min.'); }
  return q;
}

/* ---------- 14 Days Planner ---------- */
function D(d) {
  const k = dayKey(d);
  if (!S.days[k]) S.days[k] = { t: {}, q: {}, x: {} };
  const o = S.days[k]; o.t = o.t || {}; o.q = o.q || {}; o.x = o.x || {};
  return o;
}
const peekD = d => S.days[dayKey(d)];
const saveD = d => touch('days/' + dayKey(d));
const evalLessonDays = d => d === 7 ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13];

function tasksFor(d) {
  const T = []; const add = (id, time, min, type, s, title, sub) => T.push({ id, time, min, type, s, title, sub });
  add('flash', '09:00', 10, 'flash', 'g', d === 1 ? 'Test de départ : calcul mental' : 'Calcul mental', '8 questions rapides, sans calculatrice');
  if (isEval(d)) {
    const ev = EVAL[d];
    add('m-rev', '09:10', 25, 'rev', 'm', 'Maths · Relire les fiches', 'Cours des jours ' + (d === 7 ? '1 à 6' : '1 à 13'));
    add('m-eval', '09:35', 40, 'eval', 'm', 'Maths · Épreuve d’évaluation', ev.maths.length + ' questions sur tout le programme');
    add('corr-1', '10:25', 15, 'corr', 'm', 'Maths · Corriger ses erreurs', 'Revoir les questions manquées');
    add('f-rev', '14:00', 25, 'rev', 'f', 'Français · Relire les fiches', 'Cours des jours ' + (d === 7 ? '1 à 6' : '1 à 13'));
    add('f-eval', '14:25', 40, 'eval', 'f', 'Français · Épreuve d’évaluation', ev.fr.length + ' questions de grammaire et conjugaison');
    add('f-redac', '15:15', 30, 'redac', 'f', 'Français · Rédaction', ev.redac.titre);
    add('lecture', '16:00', 20, 'lecture', 'g', 'Lecture autonome', 'Dans le livre de ton choix');
    add('bilan', '16:30', 10, 'bilan', 'g', 'Bilan de fin de semaine', 'Note ce que tu as appris');
  } else {
    add('m-cours', '09:10', 20, 'cours', 'm', 'Maths · ' + MATHS[d].titre, 'Lire et comprendre la fiche');
    add('m-exos', '09:30', 25, 'exos', 'm', 'Maths · 3 exercices d’application', 'À chercher sur papier puis vérifier');
    add('m-quiz', '10:05', 15, 'quiz', 'm', 'Maths · Mini-test du jour', MATHS[d].quiz.length + ' questions courtes');
    add('f-cours', '14:00', 20, 'cours', 'f', 'Français · ' + FR[d].titre, 'Lire et comprendre la fiche');
    add('f-exos', '14:20', 25, 'exos', 'f', 'Français · 3 exercices d’application', 'À chercher sur papier puis vérifier');
    add('f-quiz', '14:55', 15, 'quiz', 'f', 'Français · Mini-test du jour', FR[d].quiz.length + ' questions courtes');
    add('dictee', '15:20', 20, 'dictee', 'f', 'Dictée quotidienne', DICTEE[d].titre + ' (' + DICTEE[d].phrases.length + ' phrases)');
    add('lecture', '16:00', 20, 'lecture', 'g', 'Lecture autonome', 'Dans le livre de ton choix');
    add('bilan', '16:30', 10, 'bilan', 'g', 'Bilan de la journée', 'Météo du jour et ressenti');
  }
  return T;
}

function themeOf(d) {
  if (isEval(d)) return [EVAL[d].titre];
  return SK.map(s => SUBJ[s].short + ' : ' + SUBJ[s].data[d].titre);
}
const taskDone = (d, id) => !!(peekD(d) && peekD(d).t && peekD(d).t[id]);
function setDone(d, id, v) {
  const o = D(d);
  if (v === false) delete o.t[id];
  else if (!o.t[id]) {
    o.t[id] = Date.now();
    addXP(5);
    const tk = tasksFor(d).find(x => x.id === id);
    if (tk && window.KNcm2) KNcm2.time(tk.min);
  }
  saveD(d);
}

function progress(d) {
  const T = tasksFor(d);
  const n = T.filter(t => taskDone(d, t.id)).length;
  return { n, total: T.length, pct: Math.round(100 * n / T.length) };
}
const minsOf = d => tasksFor(d).reduce((a, t) => a + t.min, 0);
const hm = m => Math.floor(m / 60) + ' h ' + (m % 60 ? pad2(m % 60) : '00');
const name = () => S.cfg.name ? S.cfg.name.trim() : '';
const submitted = d => !!(peekD(d) && peekD(d).sub);

function getQuiz(d, key) {
  if (key === 'flash') return { titre: 'Calcul mental', qs: genMental(d), mode: 'instant' };
  if (key === 'm-quiz') return { titre: MATHS[d].titre, qs: MATHS[d].quiz, mode: 'instant' };
  if (key === 'f-quiz') return { titre: FR[d].titre, qs: FR[d].quiz, mode: 'instant' };
  if (key === 'm-eval') return { titre: EVAL[d].titre + ' · Maths', qs: EVAL[d].maths, mode: 'exam' };
  if (key === 'f-eval') return { titre: EVAL[d].titre + ' · Français', qs: EVAL[d].fr, mode: 'exam' };
  return { titre: '', qs: [], mode: 'instant' };
}

function checkAns(q, v) {
  if (v === undefined || v === null || v === '') return false;
  if (q.o) return +v === q.a;
  if (!q.n) return false;
  const clean = s => String(s).trim().toLowerCase().replace(/\s+/g, '').replace(',', '.');
  const user = clean(v);
  return q.n.some(cand => clean(cand) === user);
}

function qState(d, key) {
  const o = D(d);
  if (!o.q[key]) o.q[key] = { a: {}, ok: {} };
  const s = o.q[key]; s.a = s.a || {}; s.ok = s.ok || {};
  return s;
}

function quizScore(d, key) {
  const o = peekD(d);
  if (!o || !o.q[key] || !o.q[key].done) return null;
  const st = o.q[key];
  const qz = getQuiz(d, key);
  let n = 0;
  qz.qs.forEach((q, i) => { if (st.ok && st.ok[i] === 1) n++; });
  return { n, total: qz.qs.length };
}

function starsOf(d) {
  const o = peekD(d);
  if (!o) return 0;
  let n = Object.keys(o.t || {}).length;
  ['flash', 'm-quiz', 'f-quiz', 'm-eval', 'f-eval'].forEach(k => {
    const r = quizScore(d, k);
    if (r && r.n === r.total) n++;
  });
  const dc = o.dic;
  if (dc && dc.done && dc.err === 0) n++;
  return n;
}
const starsTotal = () => { let s = 0; for (let d = 1; d <= NDAYS; d++) s += starsOf(d); return s; };

/* ---------- Visual diagram representations ---------- */
function visual(k, a) {
  if (k === 'angle') {
    const ang = a === 'droit' ? 90 : a === 'aigu' ? 45 : 130;
    const rad = ang * Math.PI / 180;
    const x2 = Math.round(50 + 40 * Math.cos(rad)), y2 = Math.round(50 - 40 * Math.sin(rad));
    return '<svg viewBox="0 0 100 65" class="vis"><path d="M 10 50 L 50 50 L ' + x2 + ' ' + y2 + '" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="50" y="62" text-anchor="middle" font-size="9" fill="currentColor">Angle ' + a + '</text></svg>';
  }
  if (k === 'triangle') {
    return '<svg viewBox="0 0 100 65" class="vis"><polygon points="20,50 80,50 50,15" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="50" y="62" text-anchor="middle" font-size="9" fill="currentColor">Triangle ' + a + '</text></svg>';
  }
  if (k === 'quad') {
    return '<svg viewBox="0 0 100 65" class="vis"><polygon points="20,15 80,15 80,50 20,50" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="50" y="62" text-anchor="middle" font-size="9" fill="currentColor">' + a + '</text></svg>';
  }
  return '';
}

/* ---------- Dictation text checking & TTS ---------- */
function tokenize(s) {
  return (String(s).replace(/’/g, "'").replace(/\s+/g, ' ').trim().match(/[\p{L}\p{N}]+(?:['\-][\p{L}\p{N}]+)*|[^\s\p{L}\p{N}]/gu)) || [];
}
function diffTokens(model, child) {
  const norm = s => s.toLowerCase().replace(/[.,!?;:«»"()]/g, '');
  const M = tokenize(model), C = tokenize(child);
  let i = 0, j = 0, err = 0;
  const out = [];
  while (i < M.length || j < C.length) {
    if (i < M.length && j < C.length && norm(M[i]) === norm(C[j])) {
      out.push({ t: C[j], ok: true }); i++; j++;
    } else {
      err++;
      if (j < C.length) { out.push({ t: C[j], ok: false }); j++; }
      if (i < M.length) i++;
    }
  }
  return { err, out, n: M.length };
}
function dicteeCheck(d, text) {
  const m = DICTEE[d].phrases.join(' ');
  return diffTokens(m, text);
}

function speak(text, rate) {
  if (!('speechSynthesis' in window)) { toast('Synthèse vocale indisponible'); return false; }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'fr-FR';
  u.rate = rate || 0.85;
  window.speechSynthesis.speak(u);
  return true;
}

/* ---------- Navigation & Router ---------- */
let V = { s: 'home' };
const UI = { hint: {}, corr: {}, pendingRender: false };
const app = () => document.getElementById('app');

function go(v) {
  V = Object.assign({}, v);
  render();
  window.scrollTo(0, 0);
}

function softRender() {
  const a = document.activeElement;
  if (a && app().contains(a) && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA')) {
    UI.pendingRender = true;
    return;
  }
  render();
}

function toast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast.h);
  toast.h = setTimeout(() => { t.hidden = true; }, 2600);
}

/* ==========================================================================
   Curriculum Data & Course Calculations (Cap Lycée Integration)
   ========================================================================== */

function getCurriculum() {
  return window.KN_CURRICULUM || window.CM2_CURRICULUM || { disciplines: [], sequences: [] };
}

function getSequence(id) {
  const C = getCurriculum();
  return C.sequences.find(s => s.id === id);
}

function getDiscipline(id) {
  const C = getCurriculum();
  return C.disciplines.find(d => d.id === id);
}

function dueCardsCount() {
  const today = todayStr();
  let count = 0;
  for (const k in S.srs) {
    if (S.srs[k] && S.srs[k].due <= today) count++;
  }
  return count;
}

function courseMastery(cid) {
  const seq = getSequence(cid);
  if (!seq) return 0;
  let pts = 0, tot = 0;

  // 1. Chapters read (weight 35)
  if (seq.chapters && seq.chapters.length) {
    const chs = seq.chapters;
    const readCount = chs.filter(c => S.read && S.read[c.id]).length;
    pts += (readCount / chs.length) * 35;
    tot += 35;
  }

  // 2. Notions mastery (weight 30)
  if (seq.notions && seq.notions.length) {
    const nots = S.notions[cid] || {};
    let nPts = 0;
    seq.notions.forEach((_, idx) => {
      const m = nots[idx] || 0;
      nPts += m / 3;
    });
    pts += (nPts / seq.notions.length) * 30;
    tot += 30;
  }

  // 3. Competencies (weight 15)
  if (seq.competences && seq.competences.length) {
    const comps = S.comp[cid] || {};
    const checked = seq.competences.filter((_, idx) => comps[idx]).length;
    pts += (checked / seq.competences.length) * 15;
    tot += 15;
  }

  // 4. Exercises rated (weight 20)
  if (seq.exercices && seq.exercices.length) {
    const exRec = S.ex[cid] || {};
    let ePts = 0;
    seq.exercices.forEach((e, idx) => {
      const r = exRec[idx] && exRec[idx].r;
      if (r === 'ok') ePts += 1;
      else if (r === 'part') ePts += 0.5;
    });
    pts += (ePts / seq.exercices.length) * 20;
    tot += 20;
  }

  return tot ? Math.round((pts / tot) * 100) : 0;
}

function disciplineMastery(discId) {
  const C = getCurriculum();
  const seqs = C.sequences.filter(s => s.disc === discId);
  if (!seqs.length) return 0;
  const sum = seqs.reduce((a, s) => a + courseMastery(s.id), 0);
  return Math.round(sum / seqs.length);
}

/* Shared learner record (hub and family dashboard) for levels without the workbook. Each sequence lists its skill ids. */
const KNREC = !APP.cahier && window.KN && KN.record ? KN.record.create({ level: APP.level, nick: 'Élève' }) : null;
function recordSeq(cid, score) {
  const seq = getSequence(cid);
  if (!KNREC || !seq) return;
  (seq.skills || []).forEach(sk => KNREC.attempt(APP.level + '.' + sk, score));
}

/* ==========================================================================
   Header & Navigation
   ========================================================================== */

function headerHtml() {
  const due = dueCardsCount();
  const st = starsTotal();
  const xp = S.xp || 0;
  const currentTab = V.s || 'home';

  let h = '<div class="top">';
  h += '<div class="brand"><span style="color:var(--accent);font-size:1.3rem">Cap ' + APP.label + '</span><small>Kalan Nafa · ' + esc(APP.tagline) + '</small></div>';
  h += '<div class="row" style="gap:10px">';
  if (APP.cahier) h += '<div class="seg" role="group" aria-label="Choisir l\'espace">';
  if (APP.cahier) {
    h += '<button data-act="role" data-r="eleve" aria-pressed="' + (role === 'eleve') + '">Élève</button>';
    h += '<button data-act="role" data-r="parent" aria-pressed="' + (role === 'parent') + '">Parent</button>';
    h += '</div>';
  }
  h += '</div></div>';

  if (role === 'eleve') {
    h += '<nav class="nav-bar" aria-label="Navigation principale">';
    h += '<button class="nav-btn' + (currentTab === 'home' ? ' on' : '') + '" data-act="nav-home">🏠 Accueil</button>';
    h += '<button class="nav-btn' + (currentTab === 'matieres' || currentTab === 'matiere' ? ' on' : '') + '" data-act="nav-matieres">📚 Matières</button>';
    h += '<button class="nav-btn' + (currentTab === 'cours' ? ' on' : '') + '" data-act="nav-cours">📖 Cours</button>';
    h += '<button class="nav-btn' + (currentTab === 'exercer' ? ' on' : '') + '" data-act="nav-exercer">✍️ S\'exercer</button>';
    if (APP.problems) h += '<button class="nav-btn' + (currentTab === 'problemes' ? ' on' : '') + '" data-act="nav-problemes">🧮 Problèmes</button>';
    h += '<button class="nav-btn' + (currentTab === 'reviser' ? ' on' : '') + '" data-act="nav-reviser">🧠 Réviser' + (due > 0 ? ' <span class="badge warn" style="padding:1px 6px">' + due + '</span>' : '') + '</button>';
    h += '<button class="nav-btn' + (currentTab === 'progression' ? ' on' : '') + '" data-act="nav-progression">🗓️ Progression</button>';
    if (APP.cahier) h += '<button class="nav-btn' + (currentTab === 'cahier' || currentTab === 'day' || currentTab === 'task' ? ' on' : '') + '" data-act="nav-cahier">📅 Mon Cahier 14j</button>';
    h += '<button class="nav-btn' + (currentTab === 'recherche' ? ' on' : '') + '" data-act="nav-recherche">🔎 Recherche</button>';
    h += '</nav>';
  }

  h += '<div class="row between" style="margin:2px 0 12px;font-size:.85rem">';
  h += '<div class="sync" id="sync">' + syncHtml() + '</div>';
  if (role === 'eleve') {
    h += '<div class="row" style="gap:12px">';
    if (APP.cahier) h += '<span style="color:var(--warn);font-weight:700">★ ' + st + ' étoiles</span>';
    h += '<span class="chip" style="font-weight:700;color:var(--accent)">⚡ ' + xp + ' XP</span>';
    if (due > 0) h += '<button class="btn sm warn" data-act="nav-reviser" style="padding:2px 8px;font-size:.78rem">⏰ ' + due + ' carte' + (due > 1 ? 's dues' : ' due') + '</button>';
    h += '</div>';
  }
  h += '</div>';
  return h;
}

/* ==========================================================================
   Home Views (Reformed Cap CM1 / CM2 Shell)
   ========================================================================== */

function dayTile(d, parent) {
  const ti = todayIdx(), dt = dateOf(d), p = progress(d), sub = submitted(d), future = d > ti, cls = ['day'];
  if (d === ti) cls.push('today');
  if (sub) cls.push('done');
  if (future && !parent) cls.push('lock');
  if (isEval(d)) cls.push('eval');
  return '<button class="' + cls.join(' ') + '" data-act="' + (parent ? 'pday' : 'day') + '" data-d="' + d + '" aria-label="Jour ' + d + ', ' + fmtLong(dt) + ', ' + p.pct + ' pour cent">' +
    '<span>' + esc(fmtShort(dt)) + '</span><b>' + d + '</b>' +
    (sub ? '<span>Envoyé</span>' : '<div class="mini"><i style="width:' + p.pct + '%"></i></div>') +
    '</button>';
}

function rewardCard() {
  const goal = +S.cfg.goal || 100, st = starsTotal(), pct = Math.min(100, Math.round(100 * st / goal));
  let h = '<div class="card star"><div class="row"><div class="bigstar" aria-hidden="true">★</div><div class="grow"><div class="kicker">Mes étoiles</div><div class="score">' + st + ' <span class="muted small">sur ' + goal + '</span></div></div></div><div class="bar" style="margin-top:6px"><i style="width:' + pct + '%"></i></div>';
  if (S.cfg.reward) h += '<p style="margin-bottom:0">' + (st >= goal ? '<b>Bravo ! Ta récompense est débloquée :</b> ' : 'À ' + goal + ' étoiles, ta récompense : ') + '<b>' + esc(S.cfg.reward) + '</b></p>';
  else h += '<p class="muted small" style="margin-bottom:0">Une étoile pour chaque étape terminée, et une de plus pour chaque quiz sans faute.</p>';
  return h + '</div>';
}

function homeStudent() {
  const ti = todayIdx();
  const C = getCurriculum();
  const due = dueCardsCount();
  const lastCid = S.lastCourse || (C.sequences[0] ? C.sequences[0].id : null);
  const lastSeq = lastCid ? getSequence(lastCid) : null;
  const lastDisc = lastSeq ? getDiscipline(lastSeq.disc) : null;

  let h = '<div class="hero">';

  // 1. Greeting Banner
  h += '<div class="card stack" style="background:linear-gradient(135deg,rgba(47,143,131,0.12),rgba(58,123,191,0.12));border:1px solid var(--accent)">';
  h += '<div class="row between"><div>';
  h += '<div class="kicker">Cap ' + APP.label + ' · Programmes officiels ' + esc(getCurriculum().version || '') + '</div>';
  h += '<h2 style="margin:4px 0">' + (name() ? 'Bonjour ' + esc(name()) + ' ! ' : 'Bonjour ! ') + esc(cap(fmtLong(new Date()))) + '</h2>';
  const nSeq = C.sequences.length, nCh = C.sequences.reduce((a, s) => a + (s.chapters || []).length, 0);
  h += '<p class="muted small" style="margin:0">' + esc(APP.tagline) + ' : ' + C.disciplines.length + ' disciplines, ' + nSeq + ' séquences et ' + nCh + ' séances (leçons, fiches de séance, exercices, cartes mémoire, évaluations)' + (APP.cahier ? ', et le cahier 14 jours' : '') + '.</p>';
  h += '</div>';
  h += '<div class="row" style="gap:10px">';
  h += '<button class="btn" data-act="nav-matieres">Explorer les matières ➔</button>';
  h += '<button class="btn ghost" data-act="nav-progression">Progression annuelle</button>';
  h += '</div></div></div>';

  // 2. Three Quick-Action Cards (Cap Lycée Workflow)
  h += '<div class="grid3" style="margin-top:14px">';

  // Action 1: Cahier 14j (levels without the workbook show the annual progression instead)
  if (!APP.cahier) {
    h += '<div class="card accent" style="--sc:var(--accent)"><div class="kicker">🗓️ Progression annuelle</div>';
    h += '<h3 style="margin:4px 0">' + C.sequences.length + ' séquences sur l’année</h3><p class="muted small">Toutes les séquences par trimestre, avec leçons et fiches de séance.</p>';
    h += '<button class="btn sm" data-act="nav-progression">Voir la progression</button></div>';
  } else {
  const p = ti >= 1 && ti <= NDAYS ? progress(ti) : { n: 0, total: 10, pct: 0 };
  h += '<div class="card accent" style="--sc:var(--accent)">';
  h += '<div class="kicker">📅 Mon Cahier de vacances</div>';
  h += '<h3 style="margin:4px 0">' + (ti >= 1 && ti <= NDAYS ? 'Jour ' + ti + ' sur ' + NDAYS : 'Programme 14 jours') + '</h3>';
  h += '<p class="muted small">Calcul mental, fiches, dictée et bilans quotidiens.</p>';
  h += '<div class="row" style="margin:8px 0"><div class="grow"><div class="bar"><i style="width:' + p.pct + '%"></i></div></div><b>' + p.pct + '%</b></div>';
  h += '<button class="btn sm" data-act="' + (ti >= 1 && ti <= NDAYS ? 'day' : 'nav-cahier') + '" data-d="' + Math.min(NDAYS, Math.max(1, ti)) + '">Ouvrir mon cahier</button>';
  h += '</div>';
  }

  // Action 2: Resume last course
  h += '<div class="card accent" style="--sc:' + (lastDisc ? lastDisc.color : '#3a7bbf') + '">';
  h += '<div class="kicker">📖 Reprendre le cours</div>';
  h += '<h3 style="margin:4px 0">' + (lastSeq ? esc(lastSeq.title) : 'Découvrir les cours') + '</h3>';
  h += '<p class="muted small">' + (lastDisc ? esc(lastDisc.name) + ' · ' + esc(lastSeq.period) : 'Toutes les matières du ' + APP.label + '') + '</p>';
  h += '<div class="row" style="margin:8px 0">' + ringHtml(lastSeq ? courseMastery(lastSeq.id) : 0, lastDisc ? lastDisc.color : '#3a7bbf') + '<span class="small muted">Maîtrise du cours</span></div>';
  h += '<button class="btn sm" data-act="view-cours" data-cid="' + (lastSeq ? lastSeq.id : 'F1') + '">Continuer la leçon</button>';
  h += '</div>';

  // Action 3: Leitner Flashcards due today
  h += '<div class="card accent" style="--sc:' + (due > 0 ? 'var(--warn)' : 'var(--ok)') + '">';
  h += '<div class="kicker">🧠 Boîtes de Leitner (SRS)</div>';
  h += '<h3 style="margin:4px 0">' + (due > 0 ? due + ' carte' + (due > 1 ? 's dues' : ' due') : 'Révisions à jour') + '</h3>';
  h += '<p class="muted small">Répétition espacée à 1, 3, 7, 14 et 30 jours.</p>';
  h += '<div class="row" style="margin:8px 0"><span class="score" style="font-size:1.6rem;color:' + (due > 0 ? 'var(--warn)' : 'var(--ok)') + '">' + (due > 0 ? due : '✅') + '</span><span class="small muted">' + (due > 0 ? 'à mémoriser aujourd’hui' : 'Toutes vos cartes sont à jour') + '</span></div>';
  h += '<button class="btn sm ' + (due > 0 ? 'warn' : 'alt') + '" data-act="nav-reviser">' + (due > 0 ? 'Lancer ma séance' : 'Parcourir les cartes') + '</button>';
  h += '</div>';

  h += '</div>'; // end grid3

  // Atelier des 10 problèmes & Boîte à outils card row
  const weeklyPb = S.weeklyProblems ? S.weeklyProblems.count : 0;
  h += '<div class="row wrap" style="gap:14px;margin-top:14px">';
  if (APP.problems) h += '<div class="card grow" style="background:linear-gradient(135deg,#065f46,#0f766e);color:#fff;border-radius:var(--radius);flex:1;min-width:280px">';
  if (APP.problems) h += '<div class="row between"><div><span class="badge warn">Démarche officielle</span><h3 style="margin:4px 0">🧮 Défi des 10 Problèmes</h3><p class="small" style="margin:0;opacity:.9">Méthode en 4 phases : Comprendre, Modéliser avec schéma, Calculer et Répondre.</p></div>';
  if (APP.problems) h += '<div style="text-align:center"><div style="font-size:1.8rem;font-weight:800;color:#fde68a">' + weeklyPb + ' / 10</div><button class="btn sm alt" data-act="nav-problemes" style="margin-top:4px">Résoudre ➔</button></div>';
  if (APP.problems) h += '</div></div>';

  h += '<div class="card grow" style="background:linear-gradient(135deg,#1e293b,#334155);color:#fff;border-radius:var(--radius);flex:1;min-width:280px">';
  h += '<div class="row between"><div><span class="badge" style="background:#f59e0b;color:#1e293b">Dyscalculie & Manipulation</span><h3 style="margin:4px 0">🧰 Boîte à Outils Complète</h3><p class="small" style="margin:0;opacity:.9">Tables, numération de position, droite graduée, fractions, unités et calcul posé.</p></div>';
  h += '<div style="text-align:center"><button class="btn sm warn" onclick="if(window.CAP&&CAP.ui&&CAP.ui.tools)CAP.ui.tools.toggle(true)" style="margin-top:10px">Ouvrir 🧰</button></div>';
  h += '</div></div>';
  h += '</div>';

  // 3. Disciplines Grid (9 disciplines with progress rings)
  h += '<div class="card" style="margin-top:16px">';
  h += '<div class="row between"><div><h2 style="margin:0 0 4px">📚 Les Matières du ' + APP.label + '</h2><p class="muted small" style="margin:0">Accédez aux programmes officiels, aux leçons et aux exercices interactifs.</p></div>';
  h += '<button class="btn ghost sm" data-act="nav-matieres">Voir toutes les matières ➔</button></div>';
  h += '<div class="grid3" style="margin-top:14px">';
  C.disciplines.forEach(d => {
    const seqs = C.sequences.filter(s => s.disc === d.id);
    const m = disciplineMastery(d.id);
    h += '<a href="javascript:void(0)" class="stile" style="--sc:' + esc(d.color) + '" data-act="view-disc" data-disc="' + esc(d.id) + '">';
    h += '<div class="row between"><span class="ico">' + d.icon + '</span>' + ringHtml(m, d.color) + '</div>';
    h += '<h3 style="margin:6px 0 2px">' + esc(d.name) + '</h3>';
    h += '<div class="muted small">' + seqs.length + ' séquence' + (seqs.length > 1 ? 's' : '') + ' · ' + esc(d.weekly) + '</div>';
    h += '</a>';
  });
  h += '</div></div>';

  // 4. 14 Days Planner Ribbon
  if (APP.cahier) {
  h += '<div class="card" style="margin-top:16px">';
  h += '<div class="row between"><div><h2 style="margin:0 0 4px">📅 Mon Cahier 14 jours</h2><p class="muted small" style="margin:0">Chaque jour se débloque à sa date. Les jours 7 et 14 sont des évaluations.</p></div>';
  h += '<button class="btn ghost sm" data-act="nav-cahier">Ouvrir le planning ➔</button></div>';
  h += '<div class="strip" style="margin-top:12px">' + [...Array(NDAYS)].map((_, i) => dayTile(i + 1, false)).join('') + '</div>';
  h += '</div>';

  // 5. Stars Reward card
  h += '<div style="margin-top:16px">' + rewardCard() + '</div>';
  }

  h += '</div>'; // end hero
  return h;
}

/* ==========================================================================
   Disciplines & Sequences Browsing
   ========================================================================== */

function matieresView() {
  const C = getCurriculum();
  let h = '<button class="back" data-act="nav-home">‹ Retour à l’accueil</button>';
  h += '<div class="card stack" style="margin-top:10px">';
  h += '<div class="kicker">' + APP.label + ' · ' + esc(APP.tagline) + '</div>';
  h += '<h2 style="margin:2px 0">📚 Les Matières du Programme Officiel</h2>';
  h += '<p class="muted small" style="margin:0">Consultez les séquences, lisez les cours structurés, entraînez-vous sur les exercices et révisez avec les flashcards.</p>';
  h += '</div>';

  h += '<div class="grid3" style="margin-top:14px">';
  C.disciplines.forEach(d => {
    const seqs = C.sequences.filter(s => s.disc === d.id);
    const m = disciplineMastery(d.id);
    h += '<div class="card accent" style="--sc:' + esc(d.color) + ';cursor:pointer" data-act="view-disc" data-disc="' + esc(d.id) + '">';
    h += '<div class="row between"><span style="font-size:2rem">' + d.icon + '</span>' + ringHtml(m, d.color) + '</div>';
    h += '<h3 style="margin:8px 0 4px">' + esc(d.name) + '</h3>';
    h += '<p class="muted small" style="margin:0 0 10px">' + seqs.length + ' séquence' + (seqs.length > 1 ? 's' : '') + ' · ' + esc(d.weekly) + '</p>';
    h += '<button class="btn sm" data-act="view-disc" data-disc="' + esc(d.id) + '" style="width:100%">Ouvrir la matière ➔</button>';
    h += '</div>';
  });
  h += '</div>';
  return h;
}

function disciplineView(discId) {
  const C = getCurriculum();
  const d = getDiscipline(discId);
  if (!d) return matieresView();
  const seqs = C.sequences.filter(s => s.disc === discId);

  let h = '<button class="back" data-act="nav-matieres">‹ Toutes les matières</button>';
  h += '<div class="card stack" style="margin-top:10px;border-left:5px solid ' + esc(d.color) + '">';
  h += '<div class="row between"><div>';
  h += '<div class="kicker">Matière ' + APP.label + ' · ' + esc(d.weekly) + '</div>';
  h += '<h2 style="margin:2px 0">' + d.icon + ' ' + esc(d.name) + '</h2>';
  h += '</div>' + ringHtml(disciplineMastery(d.id), d.color) + '</div>';
  h += '</div>';

  h += '<div class="stack" style="margin-top:14px">';
  seqs.forEach(s => {
    const m = courseMastery(s.id);
    const chCount = s.chapters ? s.chapters.length : 0;
    const exCount = s.exercices ? s.exercices.length : 0;
    const cardCount = s.cards ? s.cards.length : 0;

    h += '<div class="card">';
    h += '<div class="row between">';
    h += '<span class="tag" style="background:' + esc(d.color) + ';color:#fff">' + esc(s.id) + ' · ' + esc(s.period) + '</span>';
    h += ringHtml(m, d.color);
    h += '</div>';
    h += '<h3 style="margin:8px 0 4px">' + esc(s.title) + '</h3>';
    h += '<p class="muted small" style="margin:0 0 12px">' + esc(s.desc) + '</p>';
    h += '<div class="row wrap" style="gap:8px;margin-bottom:12px">';
    h += '<span class="chip">📖 ' + chCount + ' séance' + (chCount > 1 ? 's' : '') + '</span>';
    h += '<span class="chip">✍️ ' + exCount + ' exercice' + (exCount > 1 ? 's' : '') + '</span>';
    h += '<span class="chip">🧠 ' + cardCount + ' flashcard' + (cardCount > 1 ? 's' : '') + '</span>';
    if (s.examen) h += '<span class="chip">⏱ Évaluation ' + s.examen.mins + ' min</span>';
    h += '</div>';
    h += '<div class="row">';
    h += '<button class="btn sm" data-act="view-cours" data-cid="' + esc(s.id) + '">Ouvrir la séquence ➔</button>';
    h += '<button class="btn sm ghost" data-act="fiche-open" data-cid="' + esc(s.id) + '">Fiches de séance</button>';
    h += '<button class="btn sm ghost" data-act="cours-tab" data-cid="' + esc(s.id) + '" data-tab="exercer">Faire les exercices</button>';
    h += '</div>';
    h += '</div>';
  });
  h += '</div>';
  return h;
}

/* ==========================================================================
   5-Step Course Experience (Cap Lycée Pattern)
   Tabs: 1. Programme · 2. Cours · 3. S'exercer · 4. Réviser · 5. Évaluer
   ========================================================================== */

function renderBlock(x) {
  if (!x) return '';
  switch (x.t) {
    case 'def':
      return '<div class="cb def"><div class="cbt">📖 Définition' + (x.title ? ' — ' + esc(x.title) : '') + '</div><p>' + renderInline(x.x) + '</p></div>';
    case 'form':
      return '<div class="cb form"><div class="cbt">📐 Règle / Formule' + (x.title ? ' — ' + esc(x.title) : '') + '</div>' +
        (Array.isArray(x.x) ? x.x.map(l => '<div class="form-line">' + renderInline(l) + '</div>').join('') : '<div class="form-line">' + renderInline(x.x) + '</div>') +
        (x.n ? '<p class="muted small">' + renderInline(x.n) + '</p>' : '') + '</div>';
    case 'key':
      return '<div class="cb key"><div class="cbt">⭐ À retenir</div>' +
        (Array.isArray(x.x) ? '<ul>' + x.x.map(l => '<li>' + renderInline(l) + '</li>').join('') + '</ul>' : '<p>' + renderInline(x.x) + '</p>') + '</div>';
    case 'warn':
      return '<div class="cb warn"><div class="cbt">⚠️ Piège à éviter</div><p>' + renderInline(x.x) + '</p></div>';
    case 'tip':
      return '<div class="cb tip"><div class="cbt">💡 Méthode' + (x.title ? ' — ' + esc(x.title) : '') + '</div>' +
        (Array.isArray(x.x) ? '<ol class="steps">' + x.x.map(l => '<li>' + renderInline(l) + '</li>').join('') + '</ol>' : '<p>' + renderInline(x.x) + '</p>') + '</div>';
    case 'ex':
      return '<div class="cb ex"><div class="cbt">📝 Exemple résolu' + (x.title ? ' — ' + esc(x.title) : '') + '</div><p><b>' + renderInline(x.q) + '</b></p>' +
        '<details class="reveal"><summary>Voir la solution détaillée</summary><div style="margin-top:8px">' +
        (Array.isArray(x.s) ? x.s.map(l => '<p>' + renderInline(l) + '</p>').join('') : '<p>' + renderInline(x.s) + '</p>') +
        '</div></details></div>';
    case 'p':
      return '<p>' + renderInline(x.x) + '</p>';
    case 'list':
      return '<ul>' + (x.x || []).map(l => '<li>' + renderInline(l) + '</li>').join('') + '</ul>';
    case 'steps':
      return '<ol class="steps">' + (x.x || []).map(l => '<li>' + renderInline(l) + '</li>').join('') + '</ol>';
    case 'viz':
      return window.KNViz ? KNViz.html(x) : '';
    case 'fig':
      return (window.CAP && CAP.fig) ? '<figure class="figure"><div>' + CAP.fig(x.name, x.params) + '</div>' + (x.caption ? '<figcaption>' + renderInline(x.caption) + '</figcaption>' : '') + '</figure>' : '';
    case 'widget':
      return '<div class="widget kn-cap-widget" data-widget="' + esc(x.name) + '" data-params="' + esc(JSON.stringify(x.params || {})) + '">' +
        (x.title ? '<div class="wtitle">🎮 ' + esc(x.title) + '</div>' : '') +
        '<div class="kn-widget-mount"></div>' +
        (x.help ? '<p class="muted small" style="margin-top:.5rem">👉 ' + renderInline(x.help) + '</p>' : '') +
        '</div>';
    case 'callout':
      return '<div class="callout ' + esc(x.kind || 'info') + '">' +
        (x.title ? '<h4>' + esc(x.title) + '</h4>' : '') +
        (x.text ? '<p>' + renderInline(x.text) + '</p>' : '') +
        (x.items ? '<ul>' + x.items.map(it => '<li>' + renderInline(it) + '</li>').join('') + '</ul>' : '') +
        '</div>';
    case 'speak':
      return '<div class="row" style="margin:.5rem 0"><button type="button" class="btn warn small" onclick="window.CAP&&CAP.speech&&CAP.speech.say(\'' + esc(x.text).replace(/'/g, "\\'") + '\',\'' + esc(x.lang || 'fr-FR') + '\')">🔊 ' + esc(x.label || 'Écouter') + '</button>' +
        (x.show ? '<span>' + renderInline(x.show) + '</span>' : '') + '</div>';
    case 'jeu':
      return '<div class="cb jeu"><div class="cbt">🎲 Défi ludique' + (x.title ? ' : ' + esc(x.title) : '') + '</div><p>' + renderInline(x.x) + '</p>' +
        '<details class="reveal"><summary>Voir la réponse</summary><p style="margin-top:6px">' + renderInline(x.s) + '</p></details></div>';
    case 'table':
      return '<div class="cb tab">' + (x.title ? '<div class="cbt">📊 ' + esc(x.title) + '</div>' : '') +
        '<div class="table-wrap"><table class="tbl"><thead><tr>' + (x.head || []).map(c => '<th>' + renderInline(c) + '</th>').join('') + '</tr></thead>' +
        '<tbody>' + (x.rows || []).map(r => '<tr>' + r.map(c => '<td>' + renderInline(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div></div>';
    default:
      return '<p>' + renderInline(x.x || '') + '</p>';
  }
}

function mountWidgets(root) {
  if (!root || typeof document === 'undefined' || !window.CAP || !CAP.widgets) return;
  var nodes = root.querySelectorAll ? root.querySelectorAll('.kn-cap-widget:not([data-mounted])') : [];
  for (var i = 0; i < nodes.length; i++) {
    var n = nodes[i];
    n.setAttribute('data-mounted', '1');
    var name = n.getAttribute('data-widget');
    var raw = n.getAttribute('data-params');
    var params = {};
    try { params = JSON.parse(raw); } catch (e) {}
    var mount = n.querySelector('.kn-widget-mount');
    var fn = CAP.widgets[name];
    if (fn && mount) {
      try { fn(mount, params); } catch (err) { mount.textContent = 'Widget "' + name + '" : ' + err.message; }
    } else if (mount) {
      mount.textContent = 'Widget indisponible : ' + name;
    }
  }
}

function courseView(cid, tab, chId) {
  const seq = getSequence(cid);
  if (!seq) {
    return '<div class="card"><p>Cours introuvable.</p><button class="btn" data-act="nav-matieres">Voir les matières</button></div>';
  }
  const d = getDiscipline(seq.disc);
  tab = tab || 'programme';
  S.lastCourse = cid;
  persistLocal();

  const isFav = S.bookmarks && S.bookmarks.indexOf(cid) >= 0;
  const m = courseMastery(cid);

  let h = '<button class="back" data-act="view-disc" data-disc="' + esc(d.id) + '">‹ Retour à ' + esc(d.name) + '</button>';

  // Course Hero Banner
  h += '<div class="card stack" style="margin-top:10px;border-top:5px solid ' + esc(d.color) + '">';
  h += '<div class="row between"><div>';
  h += '<div class="small muted">' + d.icon + ' ' + esc(d.name) + ' › ' + APP.label + ' (' + esc(seq.period) + ')</div>';
  h += '<h2 style="margin:4px 0">' + esc(seq.title) + '</h2>';
  h += '<div class="row" style="margin-top:6px;gap:8px">';
  h += '<button class="chip" data-act="toggle-fav" data-cid="' + esc(cid) + '" style="cursor:pointer;border:none">' + (isFav ? '★ Favori' : '☆ Ajouter aux favoris') + '</button>';
  h += '<span class="chip">Cycle ' + APP.cycle + '</span>';
  h += '<span class="chip">' + (seq.chapters || []).length + ' séances</span>';
  h += '</div></div>';
  h += ringHtml(m, d.color);
  h += '</div></div>';

  // 5 Tabs Navigation (Cap Lycée)
  const TABS = [
    { id: 'programme', label: '1 · Programme' },
    { id: 'cours', label: '2 · Leçons' },
    { id: 'fiches', label: '3 · Fiches de séance' },
    { id: 'exercer', label: '4 · S’exercer' },
    { id: 'reviser', label: '5 · Réviser' },
    { id: 'evaluer', label: '6 · Évaluer' }
  ];

  h += '<div class="ctabs" style="--sc:' + esc(d.color) + '">';
  TABS.forEach(t => {
    h += '<button class="ctab' + (tab === t.id ? ' on' : '') + '" data-act="cours-tab" data-cid="' + esc(cid) + '" data-tab="' + t.id + '">' + esc(t.label) + '</button>';
  });
  h += '</div>';

  h += printBar(seq, tab, chId);

  // Tab Content Host
  h += '<div id="tab-host">';
  if (tab === 'programme') h += courseProgrammeTab(seq, d);
  else if (tab === 'cours') h += courseCoursTab(seq, d, chId);
  else if (tab === 'fiches') h += courseFichesTab(seq, d, chId);
  else if (tab === 'exercer') h += courseExercerTab(seq, d);
  else if (tab === 'reviser') h += courseReviserTab(seq, d);
  else if (tab === 'evaluer') h += courseEvaluerTab(seq, d);
  h += '</div>';

  return h;
}

/* Tab 1: Programme */
function courseProgrammeTab(seq, d) {
  const cid = seq.id;
  const comps = S.comp[cid] || {};
  const nots = S.notions[cid] || {};

  const MICON = ['○', '🔴', '🟠', '🟢'];
  const MLABEL = ['Pas encore vu', 'À revoir', 'En cours', 'Maîtrisée'];

  let h = '<div class="stack">';

  // 1. Cadre du programme
  h += '<div class="card accent" style="--sc:' + esc(d.color) + '">';
  h += '<div class="row between"><h3 style="margin:0">Cadre du programme officiel</h3>';
  h += '<button class="btn ghost sm" data-act="listen-text" data-txt="' + esc(seq.exigences) + '">🔊 Écouter</button></div>';
  h += '<p style="margin-top:8px">' + esc(seq.exigences) + '</p>';
  if (seq.enjeu) h += '<p style="margin:8px 0 0"><b>Enjeu :</b> ' + esc(seq.enjeu) + '</p>';
  if (seq.evaluation) h += '<p style="margin:6px 0 0"><b>Évaluation :</b> ' + esc(seq.evaluation) + '</p>';
  h += '</div>';

  // 1 bis. Séances de la séquence
  const chs = seq.chapters || [];
  if (chs.length) {
    const totMin = chs.reduce((a, c) => a + (c.min || 0), 0);
    h += '<div class="card">';
    h += '<div class="row between"><h3 style="margin:0">Les ' + chs.length + ' séances</h3><span class="chip">⏱ ' + hm(totMin) + ' au total</span></div>';
    h += '<div class="table-wrap" style="margin-top:10px"><table class="tbl"><thead><tr><th>Séance</th><th>Titre</th><th>Durée</th><th></th></tr></thead><tbody>';
    chs.forEach(c => {
      const rd = S.read && S.read[c.id];
      h += '<tr><td><b>' + esc(c.code) + '</b></td><td>' + (rd ? '✅ ' : '') + esc(c.title) + '</td><td>' + esc(c.duration) + '</td>' +
        '<td style="white-space:nowrap"><button class="btn sm ghost" data-act="cours-chap" data-cid="' + esc(cid) + '" data-chid="' + esc(c.id) + '">Leçon</button> ' +
        '<button class="btn sm ghost" data-act="fiche-open" data-cid="' + esc(cid) + '" data-chid="' + esc(c.id) + '">Fiche</button></td></tr>';
    });
    h += '</tbody></table></div></div>';
  }

  // 2. Compétences visées (checkable)
  h += '<div class="card">';
  h += '<h3 style="margin:0 0 6px">Compétences visées</h3>';
  h += '<p class="muted small" style="margin:0 0 12px">Cochez les compétences que vous savez déjà mettre en œuvre (+2 XP chacune).</p>';
  h += '<ul class="stack" style="list-style:none;padding:0;margin:0">';
  (seq.competences || []).forEach((c, idx) => {
    const isDone = !!comps[idx];
    h += '<li style="padding:6px 0;border-bottom:1px solid var(--line)">';
    h += '<label class="row" style="align-items:flex-start;gap:10px;cursor:pointer">';
    h += '<input type="checkbox" data-act="comp-toggle" data-cid="' + esc(cid) + '" data-idx="' + idx + '" ' + (isDone ? 'checked' : '') + ' style="width:18px;height:18px;margin-top:2px">';
    h += '<div><b>' + esc(c.name) + '</b>' + (c.def ? ' : ' + esc(c.def) : '') + '</div>';
    h += '</label></li>';
  });
  h += '</ul></div>';

  // 3. Notions clés et niveau de maîtrise
  h += '<div class="card">';
  h += '<h3 style="margin:0 0 6px">Contenus et notions du programme</h3>';
  h += '<p class="muted small" style="margin:0 0 12px">Touchez le bouton pour ajuster votre niveau : ○ Pas encore vu → 🔴 À revoir → 🟠 En cours → 🟢 Maîtrisée.</p>';
  (seq.notions || []).forEach((n, idx) => {
    const level = nots[idx] || 0;
    h += '<div class="notion-row">';
    h += '<button type="button" class="m-btn" data-act="notion-cycle" data-cid="' + esc(cid) + '" data-idx="' + idx + '" title="' + MLABEL[level] + '">' + MICON[level] + '</button>';
    h += '<div class="grow" style="font-weight:600">' + esc(n) + '</div>';
    h += '<span class="small muted">' + MLABEL[level] + '</span>';
    h += '</div>';
  });
  h += '</div>';

  h += '</div>';
  return h;
}

/* Tab 2: Cours (Lecteur de chapitres) */
function courseCoursTab(seq, d, chId) {
  const cid = seq.id;
  const chapters = seq.chapters || [];
  if (!chapters.length) {
    return '<div class="card"><p>Aucun chapitre rédigé pour le moment.</p></div>';
  }

  let curIdx = 0;
  if (chId) {
    const found = chapters.findIndex(c => c.id === chId);
    if (found >= 0) curIdx = found;
  }
  const curCh = chapters[curIdx];
  const isRead = !!(S.read && S.read[curCh.id]);
  const cqScore = S.cq && S.cq[curCh.id];

  let h = '<div class="grid2" style="align-items:flex-start;gap:16px">';

  // TOC (Table of Contents)
  h += '<div class="card stack" style="position:sticky;top:10px">';
  h += '<h3 style="margin:0">Sommaire</h3>';
  const readCount = chapters.filter(c => S.read && S.read[c.id]).length;
  h += '<div class="small muted">' + readCount + ' / ' + chapters.length + ' leçon' + (chapters.length > 1 ? 's lues' : ' lue') + '</div>';
  h += '<div class="bar"><i style="width:' + Math.round(100 * readCount / chapters.length) + '%"></i></div>';
  h += '<div class="toc-list" style="margin-top:8px">';
  chapters.forEach((c, idx) => {
    const on = idx === curIdx;
    const rd = S.read && S.read[c.id];
    h += '<button class="toc-item' + (on ? ' on' : '') + '" data-act="cours-chap" data-cid="' + esc(cid) + '" data-chid="' + esc(c.id) + '">';
    h += '<span>' + (rd ? '✅' : (idx + 1) + '.') + '</span>';
    h += '<span class="grow" style="text-align:left"><span class="small muted">' + esc(c.code || '') + '</span> ' + esc(c.title) + '</span>';
    h += '</button>';
  });
  h += '</div></div>';

  // Chapter Body
  h += '<div class="stack">';

  // Header Card
  h += '<div class="card accent" style="--sc:' + esc(d.color) + '">';
  h += '<div class="row between">';
  h += '<h3 style="margin:0">' + (curIdx + 1) + '. ' + esc(curCh.title) + '</h3>';
  h += '<button class="btn ghost sm" data-act="listen-text" data-txt="' + esc(curCh.sum + ' ' + (curCh.blocks ? curCh.blocks.filter(x => x.t === 'p' || x.t === 'def').map(x => x.x).join(' ') : '')) + '">🔊 Écouter</button>';
  h += '</div>';
  if (curCh.sum) h += '<p class="muted" style="margin:6px 0 0">' + esc(curCh.sum) + '</p>';
  h += '<div class="row wrap" style="margin-top:8px;gap:8px"><span class="chip">Séance ' + esc(curCh.code || '') + '</span>' + (curCh.duration ? '<span class="chip">⏱ ' + esc(curCh.duration) + ' en classe</span>' : '') +
    '<button class="btn sm ghost" data-act="fiche-open" data-cid="' + esc(cid) + '" data-chid="' + esc(curCh.id) + '">📋 Fiche de séance</button></div>';
  h += '</div>';

  // Blocks Card
  h += '<div class="card stack">';
  (curCh.blocks || []).forEach(b => {
    h += renderBlock(b);
  });
  h += '</div>';

  // Glossaire (Vocabulaire clé)
  if (curCh.gloss && curCh.gloss.length) {
    h += '<div class="card">';
    h += '<h3 style="margin:0 0 6px">📖 Vocabulaire clé du chapitre</h3>';
    h += '<p class="muted small" style="margin:0 0 10px">Ces termes alimentent vos révisions et fiches mémoire.</p>';
    h += '<dl style="margin:0">';
    curCh.gloss.forEach(g => {
      h += '<dt style="font-weight:700;color:var(--accent);margin-top:8px">' + esc(g[0]) + '</dt>';
      h += '<dd style="margin-left:14px">' + esc(g[1]) + '</dd>';
    });
    h += '</dl></div>';
  }

  // Chapter Quiz (Interactive)
  if (curCh.quiz && curCh.quiz.length) {
    h += '<div class="card">';
    h += '<div class="row between"><h3 style="margin:0">Testez-vous : Quiz du chapitre</h3>';
    if (cqScore !== undefined) h += '<span class="badge ok">Meilleur score : ' + Math.round(cqScore * 100) + '%</span>';
    h += '</div>';
    h += '<p class="muted small" style="margin:4px 0 12px">' + curCh.quiz.length + ' questions avec explications immédiates.</p>';

    const qzState = UI['cq_' + curCh.id] || { idx: 0, score: 0, done: false, sel: null };
    if (!qzState.done) {
      const q = curCh.quiz[qzState.idx];
      h += '<div style="margin-bottom:8px" class="small muted">Question ' + (qzState.idx + 1) + ' sur ' + curCh.quiz.length + '</div>';
      h += '<h4 style="margin:4px 0 12px;font-size:1.1rem">' + renderInline(q.q) + '</h4>';
      h += '<div class="opts">';
      q.o.forEach((opt, oIdx) => {
        let cls = 'opt';
        if (qzState.sel !== null) {
          if (oIdx === q.a) cls += ' right';
          else if (oIdx === qzState.sel) cls += ' wrong';
        }
        h += '<button class="' + cls + '" data-act="chap-quiz-ans" data-chid="' + esc(curCh.id) + '" data-oidx="' + oIdx + '" ' + (qzState.sel !== null ? 'disabled' : '') + '>' + renderInline(opt) + '</button>';
      });
      h += '</div>';

      if (qzState.sel !== null) {
        const isOk = qzState.sel === q.a;
        h += '<div class="callout ' + (isOk ? 'ok' : 'warn') + '" style="margin-top:10px">';
        h += '<b>' + (isOk ? 'Bravo ! Bonne réponse.' : 'Pas tout à fait.') + ' </b>' + renderInline(q.e || '');
        h += '</div>';
        h += '<button class="btn sm" data-act="chap-quiz-next" data-chid="' + esc(curCh.id) + '" style="margin-top:10px">' + (qzState.idx + 1 < curCh.quiz.length ? 'Question suivante ➔' : 'Terminer le quiz') + '</button>';
      }
    } else {
      h += '<div class="callout ok"><b>Quiz terminé !</b> Score : ' + qzState.score + ' / ' + curCh.quiz.length + ' (' + Math.round(100 * qzState.score / curCh.quiz.length) + '%)</div>';
      h += '<button class="btn sm alt" data-act="chap-quiz-restart" data-chid="' + esc(curCh.id) + '" style="margin-top:8px">Recommencer le quiz</button>';
    }
    h += '</div>';
  }

  // Read toggle & Next/Prev navigation
  h += '<div class="row between" style="margin-top:10px">';
  if (curIdx > 0) {
    h += '<button class="btn sm alt" data-act="cours-chap" data-cid="' + esc(cid) + '" data-chid="' + esc(chapters[curIdx - 1].id) + '">← ' + esc(chapters[curIdx - 1].title) + '</button>';
  } else {
    h += '<span></span>';
  }

  h += '<button class="btn sm ' + (isRead ? 'ok' : 'ghost') + '" data-act="mark-read" data-chid="' + esc(curCh.id) + '">' + (isRead ? '✓ Leçon validée' : 'Marquer comme lue (+5 XP)') + '</button>';

  if (curIdx < chapters.length - 1) {
    h += '<button class="btn sm" data-act="cours-chap" data-cid="' + esc(cid) + '" data-chid="' + esc(chapters[curIdx + 1].id) + '">' + esc(chapters[curIdx + 1].title) + ' →</button>';
  } else {
    h += '<button class="btn sm ok" data-act="cours-tab" data-cid="' + esc(cid) + '" data-tab="exercer">Passer aux exercices ➔</button>';
  }
  h += '</div>';

  h += '</div>'; // end stack
  h += '</div>'; // end grid2
  return h;
}

/* Tab: Fiches de séance (teacher view: objectives, timed plan, differentiation, assessment, written record) */
function ficheHtml(seq, c, d) {
  const f = c.fiche || {};
  let h = '<article class="card fiche print-area" style="border-top:5px solid ' + esc(d.color) + '">';
  h += '<div class="row between"><div><div class="kicker">' + d.icon + ' ' + esc(d.name) + ' · ' + esc(seq.id) + ' · ' + esc(seq.period) + '</div>';
  h += '<h3 style="margin:4px 0">Séance ' + esc(c.code) + ' – ' + esc(c.title) + '</h3></div>';
  h += '<span class="chip">⏱ ' + esc(c.duration) + '</span></div>';
  h += '<p class="small muted" style="margin:4px 0 10px"><b>Domaine / compétence :</b> ' + esc(seq.exigences) + '</p>';
  const row = (lab, val) => val ? '<div class="frow"><div class="flab">' + lab + '</div><div>' + val + '</div></div>' : '';
  h += row('Objectif(s)', f.obj && f.obj.length ? '<ul>' + f.obj.map(o => '<li>' + renderInline(o) + '</li>').join('') + '</ul>' : '');
  h += row('Prérequis', renderInline(f.pre));
  h += row('Matériel', renderInline(f.mat));
  if (f.dev && f.dev.length) {
    let t = 0;
    const lines = f.dev.map(p => { const from = t; t += p.min; return '<tr><td style="white-space:nowrap"><b>' + esc(p.phase) + '</b><br><span class="small muted">' + from + '–' + t + ' min</span></td><td>' + renderInline(p.txt) + '</td></tr>'; });
    h += row('Déroulement', '<div class="table-wrap"><table class="tbl"><tbody>' + lines.join('') + '</tbody></table></div>');
  }
  const df = f.diff || {};
  h += row('Manipulation interactive', f.viz ? renderInline(f.viz) + ' <span class="small muted">(dans la leçon élève)</span>' : '');
  h += row('Différenciation', '<ul>' + (df.aide ? '<li><b>Aide :</b> ' + renderInline(df.aide) + '</li>' : '') + (df.defi ? '<li><b>Défi :</b> ' + renderInline(df.defi) + '</li>' : '') + (df.allo ? '<li><b>Élèves allophones :</b> ' + renderInline(df.allo) + '</li>' : '') + '</ul>');
  h += row('Évaluation', renderInline(f.ev));
  h += row('Trace écrite', renderInline(f.tr));
  h += row('Vocabulaire', renderInline(f.voc));
  h += '</article>';
  return h;
}

/* ==========================================================================
   Printable documents, for teaching away from the screen (class, home, no device).
   Every sequence can be printed as: pupil lessons, teacher fiches, exercise sheet, evaluation (pupil copy), flashcards to cut,
   and their answer keys (corrigé, marking grid). openPrint() renders a clean static document in an overlay (#kn-print) with a
   preview; the print stylesheet then prints only that document. Interactive illustrations are replaced by a short note.
   ========================================================================== */
const PRINT_KINDS = {
  menu: 'Documents à imprimer',
  lesson: 'Leçon élève', lessons: 'Toutes les leçons', fiche: 'Fiche de séance', fiches: 'Toutes les fiches de séance',
  exercises: 'Feuille d’exercices', exam: 'Évaluation', cards: 'Cartes mémoire à découper', pack: 'Livret complet de la séquence',
  programme: 'Programme de la séquence', progression: 'Progression annuelle'
};
const pLines = n => '<div class="pd-lines">' + '<div></div>'.repeat(n) + '</div>';
const pBox = '<span class="pd-box"></span>';
function pHead(seq, d, title, pupil) {
  let h = '<header class="pd-head"><div class="pd-kick">' + esc('Cap ' + APP.label) + (d ? ' · ' + esc(d.name) : '') + (seq ? ' · ' + esc(seq.id) + ' · ' + esc(seq.period) : '') + '</div>';
  h += '<h1>' + esc(title) + '</h1>' + (seq ? '<div class="pd-sub">' + esc(seq.title) + '</div>' : '');
  if (pupil) h += '<div class="pd-ident"><span>Nom : ……………………………</span><span>Prénom : ……………………</span><span>Classe : ' + esc(APP.label) + '</span><span>Date : ……/……/……</span></div>';
  return h + '</header>';
}
/* Static version of a lesson block (no accordion, no widget) */
function pBlock(x) {
  if (!x) return '';
  if (x.t === 'viz') return '<div class="pd-note">🖐️ <b>Manipulation interactive :</b> ' + esc(x.title || '') + ' — à faire sur l’écran, ou avec du matériel (' + esc(x.help || '') + ')</div>';
  if (x.t === 'ex') return '<div class="cb ex"><div class="cbt">📝 Exemple résolu' + (x.title ? ' — ' + esc(x.title) : '') + '</div><p><b>' + renderInline(x.q) + '</b></p>' + (Array.isArray(x.s) ? x.s.map(l => '<p>' + renderInline(l) + '</p>').join('') : '<p>' + renderInline(x.s) + '</p>') + '</div>';
  if (x.t === 'jeu') return '';
  if (x.t === 'widget' || x.t === 'speak') return '';
  return renderBlock(x);
}
function pLesson(seq, d, c, key) {
  let h = '<section class="pd-sec">';
  h += '<h2>Séance ' + esc(c.code) + ' – ' + esc(c.title) + ' <small>(' + esc(c.duration) + ')</small></h2>';
  if (c.sum) h += '<div class="pd-sum"><b>L’essentiel :</b> ' + renderInline(c.sum) + '</div>';
  h += (c.blocks || []).map(pBlock).join('');
  if (c.gloss && c.gloss.length) h += '<h3>Vocabulaire</h3><table class="tbl pd-tbl"><tbody>' + c.gloss.map(g => '<tr><td><b>' + renderInline(g[0]) + '</b></td><td>' + renderInline(g[1]) + '</td></tr>').join('') + '</tbody></table>';
  const jeux = (c.blocks || []).filter(b => b.t === 'jeu');
  if (jeux.length) h += '<h3>Défis</h3><ol class="pd-q">' + jeux.map(j => '<li><b>' + esc(j.title || '') + ' :</b> ' + renderInline(j.x) + pLines(2) + '</li>').join('') + '</ol>';
  if (c.quiz && c.quiz.length) h += '<h3>Je vérifie</h3><ol class="pd-q">' + c.quiz.map(q => '<li>' + renderInline(q.q) + '<div class="pd-opts">' + q.o.map(o => '<span>' + pBox + ' ' + renderInline(o) + '</span>').join('') + '</div></li>').join('') + '</ol>';
  if (key && ((c.quiz || []).length || jeux.length)) {
    h += '<div class="pd-key"><h3>Corrigé de la séance ' + esc(c.code) + '</h3><ol>';
    (c.quiz || []).forEach(q => { h += '<li><b>' + renderInline(q.o[q.a]) + '</b>' + (q.e ? ' — ' + renderInline(q.e) : '') + '</li>'; });
    h += '</ol>' + (jeux.length ? '<p><b>Défis :</b></p><ol>' + jeux.map(j => '<li>' + renderInline(j.s) + '</li>').join('') + '</ol>' : '') + '</div>';
  }
  return h + '</section>';
}
function pFiche(seq, d, c) { return '<section class="pd-sec">' + ficheHtml(seq, c, d).replace('class="card fiche print-area"', 'class="fiche pd-fiche"') + '</section>'; }
function pExercises(seq, key) {
  const ex = seq.exercices || [];
  let h = '<section class="pd-sec"><h2>Exercices</h2><ol class="pd-q">';
  ex.forEach(e => {
    h += '<li>' + renderInline(e.q);
    if (e.type === 'choice') h += '<div class="pd-opts">' + e.options.map(o => '<span>' + pBox + ' ' + renderInline(o) + '</span>').join('') + '</div>';
    else h += pLines(3);
    h += '</li>';
  });
  h += '</ol></section>';
  if (key) h += '<div class="pd-break"></div><section class="pd-sec pd-key"><h2>Corrigé des exercices</h2><ol>' + ex.map(e => '<li><b>' + renderInline(e.a) + '</b>' + (e.sol && e.sol !== e.a ? ' — ' + renderInline(e.sol) : '') + (e.hint ? ' <i>(Indice : ' + renderInline(e.hint) + ')</i>' : '') + '</li>').join('') + '</ol></section>';
  return h;
}
function pExam(seq, key) {
  const x = seq.examen;
  if (!x) {
    /* No marked test (arts, EPS, EVAR…): the pupil sheet is a self-assessment, the teacher sheet an observation grid. */
    const sc = getCurriculum().scale, comps = seq.competences.length ? seq.competences : [{ name: seq.short || seq.title, def: seq.evaluation || '' }];
    let o = '<section class="pd-sec"><h2>Évaluation</h2><p>' + esc(seq.evaluation || 'Évaluation par observation et auto-positionnement.') + '</p>';
    o += '<h3>Je me positionne</h3><table class="tbl pd-tbl"><thead><tr><th>Ce que je sais faire</th><th>Je réussis</th><th>Je progresse</th><th>Je découvre</th></tr></thead><tbody>' + comps.map(c => '<tr><td><b>' + esc(c.name) + '</b> ' + renderInline(c.def) + '</td><td>' + pBox + '</td><td>' + pBox + '</td><td>' + pBox + '</td></tr>').join('') + '</tbody></table></section>';
    if (key) {
      o += '<div class="pd-break"></div><section class="pd-sec pd-key"><h2>Grille d’observation (enseignant)</h2><p class="pd-meta">Une ligne par élève ; noter dans chaque case le niveau observé : 1 = ' + esc(sc[0]) + ', 2 = ' + esc(sc[1]) + ', 3 = ' + esc(sc[2]) + ', 4 = ' + esc(sc[3]) + '.</p>';
      o += '<table class="tbl pd-tbl"><thead><tr><th>Élève</th>' + comps.map(c => '<th>' + esc(c.name) + '</th>').join('') + '</tr></thead><tbody>' + '<tr><td style="height:8mm"></td>' + comps.map(() => '<td></td>').join('') + '</tr>'.repeat(1) + Array(11).join('<tr><td style="height:8mm"></td>' + comps.map(() => '<td></td>').join('') + '</tr>') + '</tbody></table></section>';
    }
    return o;
  }
  let h = '<section class="pd-sec"><h2>' + esc(x.title) + '</h2><p class="pd-meta">Durée : ' + x.mins + ' min · Noté sur 20 · Note : ……… / 20</p>';
  x.parts.forEach(p => { h += '<div class="pd-part"><div class="pd-ph"><b>' + esc(p.part) + '</b> <span>' + esc(p.skill) + '</span><span class="pd-pts">/ ' + p.points + ' pts</span></div><p>' + renderInline(p.task) + '</p>' + pLines(Math.max(4, Math.min(10, p.points + 2))) + '</div>'; });
  h += '</section>';
  if (key) {
    h += '<div class="pd-break"></div><section class="pd-sec pd-key"><h2>Corrigé et barème</h2><table class="tbl pd-tbl"><thead><tr><th>Partie</th><th>Compétence</th><th>Points</th><th>Éléments de corrigé</th></tr></thead><tbody>';
    x.parts.forEach(p => { h += '<tr><td>' + esc(p.part) + '</td><td>' + esc(p.skill) + '</td><td>' + p.points + '</td><td>' + (p.corr ? renderInline(p.corr) : '<i>Critère : ' + renderInline(p.task) + '</i>') + '</td></tr>'; });
    h += '</tbody></table><h3>Grille d’évaluation critériée</h3><table class="tbl pd-tbl"><thead><tr><th>Critère</th><th>Points</th>' + getCurriculum().scale.map(s => '<th>' + esc(s) + '</th>').join('') + '</tr></thead><tbody>';
    (x.rubric || []).forEach(r => { h += '<tr><td>' + esc(r.name) + '</td><td>/ ' + r.max + '</td>' + getCurriculum().scale.map(() => '<td>' + pBox + '</td>').join('') + '</tr>'; });
    h += '</tbody></table><p class="pd-meta">Total : ……… / 20 · Niveau de maîtrise : ' + getCurriculum().scale.join(' · ') + '</p></section>';
  }
  return h;
}
function pCards(seq) {
  const cards = seq.cards || [];
  return '<section class="pd-sec"><h2>Cartes mémoire</h2><p class="pd-meta">Découper selon les pointillés, puis plier au milieu : la question d’un côté, la réponse de l’autre.</p><div class="pd-cards">' +
    cards.map(c => '<div class="pd-card"><div>' + renderInline(c.q) + '</div><div>' + renderInline(c.a) + '</div></div>').join('') + '</div></section>';
}
function pProgramme(seq) {
  let h = '<section class="pd-sec"><h2>Programme de la séquence</h2>';
  h += '<p><b>Enjeu :</b> ' + renderInline(seq.enjeu || '') + '</p><p><b>Compétences :</b> ' + renderInline(seq.exigences || '') + '</p><p><b>Évaluation :</b> ' + renderInline(seq.evaluation || '') + '</p>';
  if (seq.competences.length) h += '<h3>Ce que je dois savoir faire</h3><table class="tbl pd-tbl"><thead><tr><th>Compétence</th><th>Description</th><th>Je sais faire</th></tr></thead><tbody>' + seq.competences.map(c => '<tr><td><b>' + esc(c.name) + '</b></td><td>' + renderInline(c.def) + '</td><td>' + pBox + ' oui ' + pBox + ' presque ' + pBox + ' pas encore</td></tr>').join('') + '</tbody></table>';
  if (seq.notions.length) h += '<p><b>Notions :</b> ' + seq.notions.map(esc).join(' ; ') + '</p>';
  h += '<h3>Les séances</h3><table class="tbl pd-tbl"><thead><tr><th>Séance</th><th>Titre</th><th>Durée</th></tr></thead><tbody>' + (seq.chapters || []).map(c => '<tr><td>' + esc(c.code) + '</td><td>' + esc(c.title) + '</td><td>' + esc(c.duration) + '</td></tr>').join('') + '</tbody></table>';
  return h + '</section>';
}
function pProgression() {
  const C = getCurriculum();
  let h = '<section class="pd-sec">';
  [1, 2, 3].forEach(t => {
    h += '<h2>Trimestre ' + t + '</h2><table class="tbl pd-tbl"><thead><tr><th>Discipline</th><th>Séquence</th><th>Durée</th><th>Séances</th></tr></thead><tbody>';
    C.disciplines.forEach(d => C.sequences.filter(s => s.disc === d.id && (s.tri || []).indexOf(t) >= 0).forEach(s => { h += '<tr><td>' + esc(d.name) + '</td><td><b>' + esc(s.id) + '</b> ' + esc(s.short || s.title) + '</td><td>' + esc(s.weeks || '') + '</td><td>' + (s.chapters || []).length + '</td></tr>'; }));
    h += '</tbody></table>';
  });
  return h + '<h3>Textes de référence</h3><ul>' + (C.sources || []).map(r => '<li><b>' + esc(r[0]) + ' :</b> ' + esc(r[1]) + '</li>').join('') + '</ul></section>';
}
/* The document for one print request. v: 'eleve' (no answers) or 'prof' (with answer keys). */
function printDocHtml(kind, cid, chid, v) {
  if (kind === 'progression') return pHead(null, null, 'Progression annuelle · ' + APP.label, false) + pProgression();
  const seq = getSequence(cid); if (!seq) return '<p>Séquence introuvable.</p>';
  const d = getDiscipline(seq.disc), chs = seq.chapters || [], c = chs.find(x => x.id === chid) || chs[0], key = v === 'prof', pb = '<div class="pd-break"></div>';
  switch (kind) {
    case 'lesson': return pHead(seq, d, 'Leçon ' + c.code, true) + pLesson(seq, d, c, key);
    case 'lessons': return pHead(seq, d, 'Leçons', true) + chs.map(x => pLesson(seq, d, x, key)).join(pb);
    case 'fiche': return pHead(seq, d, 'Fiche de séance ' + c.code, false) + pFiche(seq, d, c);
    case 'fiches': return pHead(seq, d, 'Fiches de séance', false) + chs.map(x => pFiche(seq, d, x)).join(pb);
    case 'exercises': return pHead(seq, d, key ? 'Exercices et corrigé' : 'Exercices', !key) + pExercises(seq, key);
    case 'exam': return pHead(seq, d, key ? 'Évaluation : corrigé et grille' : 'Évaluation', !key) + pExam(seq, key);
    case 'cards': return pHead(seq, d, 'Cartes mémoire', false) + pCards(seq);
    case 'programme': return pHead(seq, d, 'Programme', true) + pProgramme(seq);
    case 'pack': return pHead(seq, d, 'Livret de la séquence', true) + pProgramme(seq) + pb + chs.map(x => pLesson(seq, d, x, false)).join(pb) + pb + pExercises(seq, false) + pb + pExam(seq, false) + pb + pCards(seq) +
      (key ? pb + '<h1 class="pd-keytitle">Partie enseignant</h1>' + chs.map(x => pFiche(seq, d, x)).join(pb) + pb + '<section class="pd-sec pd-key"><h2>Corrigés des leçons</h2>' + chs.map(x => pLesson(seq, d, x, true).replace(/^[\s\S]*?(<div class="pd-key">)/, '$1').replace(/<\/section>$/, '')).filter(t => t.indexOf('pd-key') >= 0).join('') + '</section>' + pExercises(seq, true).replace(/^[\s\S]*?(<section class="pd-sec pd-key">)/, '$1') + pExam(seq, true).replace(/^[\s\S]*?(<section class="pd-sec pd-key">)/, '$1') : '');
    default: return printMenuHtml(seq);
  }
}
/* Buttons that open a document. Used in the sequence tabs and in the overlay menu. */
function printBtn(kind, cid, chid, v, label, cls) {
  return '<button type="button" class="btn sm ' + (cls || 'ghost') + '" data-act="print-doc" data-kind="' + kind + '"' + (cid ? ' data-cid="' + esc(cid) + '"' : '') + (chid ? ' data-chid="' + esc(chid) + '"' : '') + ' data-v="' + (v || 'eleve') + '">' + label + '</button>';
}
function printMenuHtml(seq) {
  const cid = seq.id, rows = [
    ['📘 Leçons élève (toutes les séances)', printBtn('lessons', cid, '', 'eleve', 'Élève') + printBtn('lessons', cid, '', 'prof', 'Avec corrigé')],
    ['🧑‍🏫 Fiches de séance enseignant', printBtn('fiches', cid, '', 'prof', 'Imprimer')],
    ['✍️ Feuille d’exercices', printBtn('exercises', cid, '', 'eleve', 'Élève') + printBtn('exercises', cid, '', 'prof', 'Avec corrigé')],
    ['📝 Évaluation', printBtn('exam', cid, '', 'eleve', 'Sujet élève') + printBtn('exam', cid, '', 'prof', 'Corrigé et grille')],
    ['🧠 Cartes mémoire à découper', printBtn('cards', cid, '', 'eleve', 'Imprimer')],
    ['📄 Programme et auto-positionnement', printBtn('programme', cid, '', 'eleve', 'Imprimer')],
    ['📚 Livret complet (tout ce qui précède)', printBtn('pack', cid, '', 'eleve', 'Élève') + printBtn('pack', cid, '', 'prof', 'Élève + partie enseignant')]
  ];
  return '<div class="pd-menu"><h2>🖨️ Imprimer : ' + esc(seq.title) + '</h2><p class="muted">Pour faire la classe sans écran : chaque document s’ouvre en aperçu, puis s’imprime (ou s’enregistre en PDF depuis la fenêtre d’impression).</p>' +
    rows.map(r => '<div class="pd-mrow"><span>' + r[0] + '</span><span class="row" style="gap:6px">' + r[1] + '</span></div>').join('') + '</div>';
}
let PRINT_STATE = null;
function openPrint(kind, cid, chid, v) {
  PRINT_STATE = { kind, cid, chid, v: v || 'eleve' };
  let box = document.getElementById('kn-print');
  if (!box) { box = document.createElement('div'); box.id = 'kn-print'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); document.body.appendChild(box); }
  const seq = cid ? getSequence(cid) : null, hasKey = ['lesson', 'lessons', 'exercises', 'exam', 'pack'].indexOf(kind) >= 0;
  let bar = '<div class="pd-bar no-print"><b>' + esc(PRINT_KINDS[kind] || 'Imprimer') + '</b><span class="row" style="gap:6px;flex-wrap:wrap">';
  if (hasKey) bar += printBtn(kind, cid, chid, 'eleve', 'Version élève', PRINT_STATE.v === 'eleve' ? '' : 'alt') + printBtn(kind, cid, chid, 'prof', kind === 'exam' ? 'Corrigé et grille' : 'Avec corrigé', PRINT_STATE.v === 'prof' ? '' : 'alt');
  if (seq && kind !== 'menu') bar += printBtn('menu', cid, '', 'eleve', 'Autres documents', 'alt');
  if (kind !== 'menu') bar += '<button type="button" class="btn sm ok" data-act="print-go">🖨️ Imprimer</button>';
  bar += '<button type="button" class="btn sm ghost" data-act="print-close" aria-label="Fermer l’aperçu">✕ Fermer</button></span></div>';
  box.innerHTML = bar + '<div class="pd-doc">' + printDocHtml(kind, cid, chid, PRINT_STATE.v) + '</div>';
  document.body.classList.add('kn-printing');
  box.scrollTop = 0;
}
function closePrint() {
  const box = document.getElementById('kn-print');
  if (box) box.innerHTML = '';
  document.body.classList.remove('kn-printing');
  PRINT_STATE = null;
}
/* Print buttons shown above each tab of a sequence */
function printBar(seq, tab, chId) {
  const cid = seq.id, chs = seq.chapters || [], c = chs.find(x => x.id === chId) || chs[0];
  let b = '';
  if (tab === 'programme') b = printBtn('programme', cid, '', 'eleve', '🖨️ Programme') + printBtn('pack', cid, '', 'eleve', '🖨️ Livret complet');
  else if (tab === 'cours' && c) b = printBtn('lesson', cid, c.id, 'eleve', '🖨️ Cette leçon (' + c.code + ')') + printBtn('lessons', cid, '', 'eleve', '🖨️ Toutes les leçons');
  else if (tab === 'fiches' && c) b = printBtn('fiche', cid, c.id, 'prof', '🖨️ Cette fiche (' + c.code + ')') + printBtn('fiches', cid, '', 'prof', '🖨️ Toutes les fiches');
  else if (tab === 'exercer') b = printBtn('exercises', cid, '', 'eleve', '🖨️ Feuille d’exercices') + printBtn('exercises', cid, '', 'prof', '🖨️ Corrigé');
  else if (tab === 'reviser') b = printBtn('cards', cid, '', 'eleve', '🖨️ Cartes à découper');
  else if (tab === 'evaluer') b = printBtn('exam', cid, '', 'eleve', '🖨️ Sujet élève') + printBtn('exam', cid, '', 'prof', '🖨️ Corrigé et grille');
  return '<div class="row wrap no-print pd-tabbar" style="gap:6px;margin:10px 0">' + b + printBtn('menu', cid, '', 'eleve', '🖨️ Tous les documents', 'alt') + '</div>';
}

function courseFichesTab(seq, d, chId) {
  const chs = seq.chapters || [];
  if (!chs.length) return '<div class="card"><p>Aucune fiche de séance pour cette séquence.</p></div>';
  const cur = chs.find(c => c.id === chId) || chs[0];
  const idx = chs.indexOf(cur);
  let h = '<div class="stack">';
  h += '<div class="callout no-print"><p><b>Pour l’enseignant ou le parent :</b> chaque fiche suit la trame officielle (objectifs, prérequis, matériel, déroulement minuté, différenciation, évaluation, trace écrite, vocabulaire). Les durées sont des repères.</p></div>';
  h += '<div class="row wrap no-print" style="gap:6px">';
  chs.forEach(c => {
    h += '<button class="btn sm ' + (c.id === cur.id ? '' : 'alt') + '" data-act="fiche-open" data-cid="' + esc(seq.id) + '" data-chid="' + esc(c.id) + '">' + esc(c.code) + '</button>';
  });
  h += '</div>';
  h += ficheHtml(seq, cur, d);
  h += '<div class="row between no-print">';
  h += idx > 0 ? '<button class="btn sm alt" data-act="fiche-open" data-cid="' + esc(seq.id) + '" data-chid="' + esc(chs[idx - 1].id) + '">← ' + esc(chs[idx - 1].code) + '</button>' : '<span></span>';
  h += '<span class="row" style="gap:6px"><button class="btn sm ghost" data-act="cours-chap" data-cid="' + esc(seq.id) + '" data-chid="' + esc(cur.id) + '">Voir la leçon élève</button><button class="btn sm" data-act="print-doc" data-kind="fiche" data-cid="' + esc(seq.id) + '" data-chid="' + esc(cur.id) + '" data-v="prof">🖨️ Imprimer la fiche</button></span>';
  h += idx < chs.length - 1 ? '<button class="btn sm alt" data-act="fiche-open" data-cid="' + esc(seq.id) + '" data-chid="' + esc(chs[idx + 1].id) + '">' + esc(chs[idx + 1].code) + ' →</button>' : '<span></span>';
  h += '</div></div>';
  return h;
}

/* Annual progression: every sequence of every discipline, by term (section 2 of docs/CURRICULUM_CM2.md) */
function progressionView() {
  const C = getCurriculum();
  const allCh = C.sequences.reduce((a, s) => a + (s.chapters || []).length, 0);
  let h = '<button class="back" data-act="nav-home">‹ Retour à l’accueil</button>';
  h += '<div class="card stack" style="margin-top:10px">';
  h += '<div class="kicker">' + APP.label + ' · Programmes de cycle ' + APP.cycle + ' en vigueur en ' + esc(C.version || '') + '</div>';
  h += '<h2 style="margin:2px 0">🗓️ Progression annuelle</h2>';
  h += '<div class="row no-print" style="margin:6px 0">' + printBtn('progression', '', '', 'eleve', '🖨️ Imprimer la progression') + '</div>';
  h += '<p class="muted small" style="margin:0">' + C.disciplines.length + ' disciplines, ' + C.sequences.length + ' séquences, ' + allCh + ' séances avec leçon élève et fiche enseignant. Calendrier austral : les trimestres se calent sur le calendrier de l’établissement.</p>';
  h += '</div>';
  [1, 2, 3].forEach(t => {
    h += '<div class="card" style="margin-top:14px"><h3 style="margin:0 0 8px">Trimestre ' + t + '</h3>';
    h += '<div class="table-wrap"><table class="tbl"><thead><tr><th>Discipline</th><th>Séquence</th><th>Durée</th><th>Séances</th><th>Maîtrise</th></tr></thead><tbody>';
    C.disciplines.forEach(d => {
      C.sequences.filter(s => s.disc === d.id && (s.tri || []).indexOf(t) >= 0).forEach(s => {
        h += '<tr><td>' + d.icon + ' ' + esc(d.name) + '</td><td><a href="javascript:void(0)" data-act="view-cours" data-cid="' + esc(s.id) + '"><b>' + esc(s.id) + '</b> ' + esc(s.short || s.title) + '</a>' + ((s.tri || []).length > 1 ? ' <span class="small muted">(T' + s.tri.join('-T') + ')</span>' : '') + '</td><td>' + esc(s.weeks || '') + '</td><td>' + (s.chapters || []).length + '</td><td>' + courseMastery(s.id) + ' %</td></tr>';
      });
    });
    h += '</tbody></table></div></div>';
  });
  h += '<div class="card" style="margin-top:14px"><h3 style="margin:0 0 8px">Textes de référence</h3><ul>' + (C.sources || []).map(r => '<li><b>' + esc(r[0]) + ' :</b> ' + esc(r[1]) + '</li>').join('') + '</ul>';
  h += '<p class="small muted" style="margin:0">Vérifier les programmes et horaires auprès du Bulletin officiel avant de s’y fier. Source détaillée : ' + esc(APP.doc) + '.</p></div>';
  return h;
}

/* Tab 3: S'exercer */
function courseExercerTab(seq, d) {
  const cid = seq.id;
  const exercices = seq.exercices || [];
  const exRec = S.ex[cid] || {};

  let h = '<div class="stack">';
  h += '<div class="callout"><p><b>Comment s’exercer efficacement :</b> cherchez d’abord sur papier ou dans la zone de texte, cliquez sur <i>Voir le corrigé</i>, puis notez-vous honnêtement. Les exercices signalés <i>À revoir</i> rejoignent automatiquement vos cartes de révision quotidiennes.</p></div>';

  if (!exercices.length) {
    h += '<div class="card"><p>Aucun exercice disponible pour cette séquence.</p></div>';
  } else {
    exercices.forEach((e, idx) => {
      const rec = exRec[idx] || {};
      const showHint = UI['hint_' + cid + '_' + idx];
      const showSol = UI['sol_' + cid + '_' + idx] || !!rec.r;

      h += '<div class="card">';
      h += '<div class="row between">';
      h += '<h3 style="margin:0">Exercice ' + (idx + 1) + '</h3>';
      if (rec.r) {
        h += '<span class="chip ' + (rec.r === 'ok' ? 'ok' : rec.r === 'part' ? 'warn' : 'bad') + '">' +
          (rec.r === 'ok' ? '✅ Réussi' : rec.r === 'part' ? '🟡 En partie' : '❌ À revoir') + '</span>';
      }
      h += '</div>';

      h += '<p style="margin:8px 0;font-size:1.05rem"><b>' + renderInline(e.q) + '</b></p>';

      if (e.type === 'choice' && e.options) {
        h += '<div class="opts" style="margin:8px 0">';
        e.options.forEach(opt => {
          const cls = rec.a === undefined ? 'opt' : opt === e.a ? 'opt right' : opt === rec.a ? 'opt wrong' : 'opt';
          h += '<button class="' + cls + '" data-act="ex-pick" data-cid="' + esc(cid) + '" data-idx="' + idx + '" data-v="' + esc(opt) + '"' + (rec.a !== undefined ? ' disabled' : '') + '>' + renderInline(opt) + '</button>';
        });
        h += '</div>';
      } else {
        h += '<textarea class="ex-ans" placeholder="Rédigez votre réponse ou votre calcul ici..." data-in="exans" data-cid="' + esc(cid) + '" data-idx="' + idx + '" style="min-height:80px">' + esc(rec.a || '') + '</textarea>';
      }

      h += '<div class="row" style="gap:8px;margin-top:10px">';
      if (e.hint && !showHint) {
        h += '<button class="btn sm ghost" data-act="ex-hint" data-cid="' + esc(cid) + '" data-idx="' + idx + '">💡 Besoin d’un indice ?</button>';
      }
      if (!showSol) {
        h += '<button class="btn sm" data-act="ex-show-sol" data-cid="' + esc(cid) + '" data-idx="' + idx + '">Afficher la solution</button>';
      }
      h += '</div>';

      if (showHint) {
        h += '<div class="callout" style="margin-top:8px"><b>Indice :</b> ' + renderInline(e.hint) + '</div>';
      }

      if (showSol) {
        h += '<div class="reveal" style="display:block;margin-top:10px">';
        h += '<b>Solution :</b> ' + renderInline(e.sol || e.a);
        h += '<div style="margin-top:10px;font-weight:700">Comment avez-vous réussi ?</div>';
        h += '<div class="rate">';
        h += '<button class="btn sm ' + (rec.r === 'ok' ? 'ok' : 'alt') + '" data-act="ex-rate" data-cid="' + esc(cid) + '" data-idx="' + idx + '" data-v="ok">✅ Réussi (+5 XP)</button>';
        h += '<button class="btn sm ' + (rec.r === 'part' ? 'warn' : 'alt') + '" data-act="ex-rate" data-cid="' + esc(cid) + '" data-idx="' + idx + '" data-v="part">🟡 En partie (+3 XP)</button>';
        h += '<button class="btn sm ' + (rec.r === 'ko' ? 'bad' : 'alt') + '" data-act="ex-rate" data-cid="' + esc(cid) + '" data-idx="' + idx + '" data-v="ko">❌ À revoir (Ajouter aux révisions)</button>';
        h += '</div>';
        h += '</div>';
      }

      h += '</div>';
    });
  }

  h += '</div>';
  return h;
}

/* Tab 4: Réviser (Flashcards SRS Leitner) */
function courseReviserTab(seq, d) {
  const cid = seq.id;
  const cards = seq.cards || [];
  const customCards = (S.cards || []).filter(c => c.cid === cid);
  const allCards = cards.concat(customCards);

  const today = todayStr();
  const dueKeys = allCards.filter((c, idx) => {
    const k = 'c:' + cid + ':' + idx;
    return S.srs[k] && S.srs[k].due <= today;
  });

  // Active Session View
  if (UI.flashSession && UI.flashSession.cid === cid) {
    const sess = UI.flashSession;
    const curCard = sess.queue[sess.idx];
    if (!curCard) {
      return '<div class="card center stack">' +
        '<h2>🎉 Séance de révision terminée !</h2>' +
        '<p class="muted">Toutes les cartes programmées ont été revues.</p>' +
        '<button class="btn ok" data-act="flash-session-end">Retour au cours</button>' +
        '</div>';
    }

    let fh = '<div class="card stack">';
    fh += '<div class="row between"><span class="small muted">Carte ' + (sess.idx + 1) + ' sur ' + sess.queue.length + '</span>';
    fh += '<button class="btn sm alt" data-act="flash-session-end">Quitter la séance</button></div>';
    fh += '<div class="flash-wrap">';
    fh += '<div class="flash-face ' + (sess.flipped ? 'back' : '') + '" data-act="flash-flip">';
    fh += '<div class="tag">' + (sess.flipped ? 'Réponse' : 'Question') + ' · ' + esc(curCard.cat || '' + APP.label + '') + '</div>';
    fh += '<div style="font-size:1.3rem;font-weight:700">' + renderInline(sess.flipped ? curCard.a : curCard.q) + '</div>';
    fh += '<div class="flash-hint muted">' + (sess.flipped ? 'Touchez pour retourner' : 'Touchez la carte pour voir la réponse') + '</div>';
    fh += '</div></div>';

    if (sess.flipped) {
      fh += '<div class="row center" style="gap:10px;margin-top:14px;justify-content:center">';
      fh += '<button class="btn sm bad" data-act="flash-rate" data-v="1">❌ À revoir (Demain)</button>';
      fh += '<button class="btn sm warn" data-act="flash-rate" data-v="2">🟡 Difficile (Dans 3 jours)</button>';
      fh += '<button class="btn sm ok" data-act="flash-rate" data-v="3">✅ Facile (+7 jours)</button>';
      fh += '</div>';
    }
    fh += '</div>';
    return fh;
  }

  // Regular Reviser Dashboard
  let h = '<div class="stack">';

  // Stats Counters
  h += '<div class="grid3">';
  h += '<div class="card center"><div class="score">' + allCards.length + '</div><div class="small muted">Cartes pour ce cours</div></div>';
  h += '<div class="card center"><div class="score">' + Object.keys(S.srs).filter(k => k.startsWith('c:' + cid + ':')).length + '</div><div class="small muted">En cours d’apprentissage</div></div>';
  h += '<div class="card center"><div class="score" style="color:' + (dueKeys.length ? 'var(--warn)' : 'var(--ok)') + '">' + dueKeys.length + '</div><div class="small muted">À revoir aujourd’hui</div></div>';
  h += '</div>';

  // Session Launcher
  h += '<div class="card">';
  h += '<h3 style="margin:0 0 6px">Séance de cartes mémoire (Boîtes de Leitner)</h3>';
  h += '<p class="muted small" style="margin:0 0 12px">Répétition espacée : 1, 3, 7, 14 et 30 jours. Plus vous réussissez une carte, plus elle revient espacée dans le temps.</p>';
  h += '<div class="row wrap" style="gap:10px">';
  h += '<button class="btn ' + (dueKeys.length ? 'warn' : 'alt') + '" data-act="flash-session-start" data-mode="due" data-cid="' + esc(cid) + '" ' + (dueKeys.length ? '' : 'disabled') + '>⏰ Réviser les cartes dues (' + dueKeys.length + ')</button>';
  h += '<button class="btn" data-act="flash-session-start" data-mode="all" data-cid="' + esc(cid) + '">🔀 Tout parcourir (' + allCards.length + ')</button>';
  h += '</div></div>';

  // Printable Memo Sheet
  h += '<div class="card">';
  h += '<div class="row between"><h3 style="margin:0">Fiche de synthèse imprimable</h3>';
  h += '<button class="btn sm ghost" onclick="window.print()">🖨️ Imprimer la fiche</button></div>';
  h += '<p class="muted small" style="margin:4px 0 12px">Synthèse condensée des notions et définitions clés de la séquence.</p>';
  h += '<h4>Cadre officiel</h4><p>' + esc(seq.exigences) + '</p>';
  h += '<h4>Notions fondamentales</h4><ul>' + (seq.notions || []).map(n => '<li>' + esc(n) + '</li>').join('') + '</ul>';
  h += '</div>';

  // Add Custom Card
  h += '<div class="card stack">';
  h += '<h3 style="margin:0">Créer ma propre carte mémoire</h3>';
  h += '<div><label class="l">Question (Recto)</label><input type="text" id="fc-q" placeholder="Ex. Quelle est la règle pour accorder..."></div>';
  h += '<div><label class="l">Réponse (Verso)</label><textarea id="fc-a" placeholder="Ex. Le verbe s’accorde toujours en genre et en nombre avec son sujet..."></textarea></div>';
  h += '<button class="btn sm" data-act="flash-add-card" data-cid="' + esc(cid) + '">Ajouter la carte</button>';
  if (customCards.length) {
    h += '<h4 style="margin:10px 0 4px">Mes cartes personnalisées (' + customCards.length + ')</h4>';
    h += '<ul class="stack" style="list-style:none;padding:0;margin:0">';
    customCards.forEach(cc => {
      h += '<li class="row between" style="padding:4px 0;border-bottom:1px solid var(--line)">';
      h += '<span><b>' + esc(cc.q) + '</b> ➔ ' + esc(cc.a) + '</span>';
      h += '<button class="btn ghost sm" data-act="flash-del-card" data-id="' + esc(cc.id) + '">🗑 Supprimer</button>';
      h += '</li>';
    });
    h += '</ul>';
  }
  h += '</div>';

  h += '</div>';
  return h;
}

/* Tab 5: Évaluer (Exam & Criteria Rubric) */
function courseEvaluerTab(seq, d) {
  const cid = seq.id;
  const exam = seq.examen;
  if (!exam) {
    return '<div class="card stack"><h3 style="margin:0">Pas d’épreuve notée pour cette séquence</h3>' +
      '<p>' + esc(seq.evaluation || 'Évaluation par observation et auto-positionnement.') + '</p>' +
      '<p class="muted small" style="margin:0">Utilise l’onglet « Programme » pour te positionner sur chaque notion, et les fiches de séance pour les critères observés en classe.</p></div>';
  }

  const evalRec = S.eval[cid] || {};
  let h = '<div class="stack">';

  // 1. Exam Subject Card
  h += '<div class="card accent" style="--sc:var(--accent)">';
  h += '<div class="row between"><h3 style="margin:0">' + esc(exam.title) + '</h3>';
  h += '<span class="chip">Durée : ' + exam.mins + ' min</span></div>';
  h += '<div class="table-wrap" style="margin-top:12px">';
  h += '<table class="tbl"><thead><tr>' + (exam.rows[0] || []).map(r => '<th>' + esc(r) + '</th>').join('') + '</tr></thead>';
  h += '<tbody>' + (exam.rows || []).slice(1).map(r => '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
  h += '</div>';

  if (evalRec.score !== undefined) {
    h += '<div class="callout ok" style="margin-top:10px"><b>Dernière évaluation enregistrée :</b> Note : ' + evalRec.score + ' / 20 (le ' + fmtShort(new Date(evalRec.date)) + ')</div>';
  }

  h += '<div class="row" style="margin-top:12px">';
  h += '<button class="btn warn" data-act="exam-start" data-cid="' + esc(cid) + '">⏱️ Passer l’épreuve en conditions réelles (' + exam.mins + ' min)</button>';
  h += '</div></div>';

  // Active Exam Mode
  if (UI['exam_' + cid]) {
    h += '<div class="card" style="border:2px solid var(--warn)">';
    h += '<div class="row between"><h3 style="margin:0;color:var(--warn)">Épreuve en cours...</h3>';
    h += '<button class="btn sm bad" data-act="exam-stop" data-cid="' + esc(cid) + '">Terminer l’épreuve</button></div>';
    (exam.parts || []).forEach((p, idx) => {
      h += '<div style="margin-top:12px">';
      h += '<h4>' + esc(p.part) + ' (' + p.points + ' pts)' + (p.skill ? ' · <span class="muted small">' + esc(p.skill) + '</span>' : '') + '</h4>';
      h += '<p>' + renderInline(p.task) + '</p>';
      h += '<textarea placeholder="Rédigez ici votre réponse..." style="min-height:90px"></textarea>';
      if (p.corr) h += '<details class="reveal" style="margin-top:6px"><summary>Éléments de corrigé (après l’épreuve)</summary><p>' + renderInline(p.corr) + '</p></details>';
      h += '</div>';
    });
    h += '<button class="btn ok" data-act="exam-stop" data-cid="' + esc(cid) + '" style="margin-top:12px">Rendre ma copie</button>';
    h += '</div>';
  }

  // Criteria Rubric Card
  h += '<div class="card">';
  h += '<h3 style="margin:0 0 6px">Fiche d’évaluation critériée du cycle ' + APP.cycle + '</h3>';
  h += '<p class="muted small" style="margin:0 0 12px">Cochez le niveau de maîtrise pour chaque critère officiel pour calculer la note sur 20.</p>';

  const RUBRIC = exam.rubric && exam.rubric.length ? exam.rubric : [
    { name: 'Compréhension et respect des consignes', max: 5 },
    { name: 'Exactitude des démarches et calculs', max: 6 },
    { name: 'Précision du vocabulaire et syntaxe', max: 5 },
    { name: 'Soin et clarté de la présentation', max: 4 }
  ];

  let totalScore = 0;
  RUBRIC.forEach((r, idx) => {
    const curVal = evalRec.scores && evalRec.scores[idx] !== undefined ? evalRec.scores[idx] : Math.round(r.max * 0.7);
    totalScore += +curVal;
    h += '<div style="padding:10px 0;border-bottom:1px solid var(--line)">';
    h += '<div class="row between"><b>' + esc(r.name) + '</b><span><input type="number" min="0" max="' + r.max + '" step="0.5" value="' + curVal + '" data-in="evalscore" data-cid="' + esc(cid) + '" data-idx="' + idx + '" style="width:70px;display:inline-block"> / ' + r.max + '</span></div>';
    h += '</div>';
  });

  const lvl = (getCurriculum().scale || [])[totalScore < 8 ? 0 : totalScore < 12 ? 1 : totalScore < 16 ? 2 : 3];
  h += '<div class="row between" style="margin-top:14px"><h3 style="margin:0">Total estimé : ' + totalScore + ' / 20' + (lvl ? ' <span class="chip">' + esc(lvl) + '</span>' : '') + '</h3>';
  h += '<button class="btn ok" data-act="eval-save" data-cid="' + esc(cid) + '" data-tot="' + totalScore + '">💾 Enregistrer l’évaluation</button>';
  h += '</div></div>';

  h += '</div>';
  return h;
}

/* ==========================================================================
   Global Interactive Exercises Catalog & Leitner SRS Deck
   ========================================================================== */

function exercerView() {
  const C = getCurriculum();
  const filterDisc = V.disc || 'all';

  let h = '<button class="back" data-act="nav-home">‹ Retour à l’accueil</button>';
  h += '<div class="card stack" style="margin-top:10px">';
  h += '<div class="kicker">' + APP.label + ' · Banque d’exercices interactifs</div>';
  h += '<h2 style="margin:2px 0">✍️ Tous les Exercices du Programme</h2>';
  h += '<p class="muted small" style="margin:0">Sélectionnez une discipline pour vous entraîner avec vérification immédiate et solutions détaillées.</p>';
  h += '</div>';

  // Filter Buttons
  h += '<div class="row wrap" style="gap:6px;margin:12px 0">';
  h += '<button class="btn sm ' + (filterDisc === 'all' ? '' : 'alt') + '" data-act="filter-ex-disc" data-d="all">Toutes les matières</button>';
  C.disciplines.forEach(d => {
    h += '<button class="btn sm ' + (filterDisc === d.id ? '' : 'alt') + '" data-act="filter-ex-disc" data-d="' + esc(d.id) + '">' + d.icon + ' ' + esc(d.name) + '</button>';
  });
  h += '</div>';

  const seqs = C.sequences.filter(s => filterDisc === 'all' || s.disc === filterDisc);
  let totalEx = 0;
  seqs.forEach(s => { totalEx += (s.exercices ? s.exercices.length : 0); });

  h += '<div class="stack">';
  if (!totalEx) {
    h += '<div class="card"><p>Aucun exercice disponible pour cette sélection.</p></div>';
  } else {
    seqs.forEach(s => {
      if (!s.exercices || !s.exercices.length) return;
      const d = getDiscipline(s.disc);
      h += '<div class="card" style="border-left:4px solid ' + esc(d ? d.color : '#333') + '">';
      h += '<div class="row between"><div>';
      h += '<span class="tag" style="background:' + esc(d ? d.color : '#333') + ';color:#fff">' + (d ? d.icon + ' ' + esc(d.name) : '') + '</span>';
      h += '<h3 style="margin:6px 0 2px">' + esc(s.title) + '</h3>';
      h += '<div class="muted small">' + s.exercices.length + ' exercice' + (s.exercices.length > 1 ? 's' : '') + '</div>';
      h += '</div>';
      h += '<button class="btn sm" data-act="cours-tab" data-cid="' + esc(s.id) + '" data-tab="exercer">Faire les exercices ➔</button>';
      h += '</div></div>';
    });
  }
  h += '</div>';
  return h;
}

function reviserView() {
  const C = getCurriculum();
  const due = dueCardsCount();
  const allCards = [];

  C.sequences.forEach(s => {
    (s.cards || []).forEach((c, idx) => {
      allCards.push(Object.assign({}, c, { cid: s.id, k: 'c:' + s.id + ':' + idx, title: s.title }));
    });
  });
  (S.cards || []).forEach((c, idx) => {
    allCards.push(Object.assign({}, c, { k: 'cu:' + (c.id || idx), title: 'Carte personnalisée' }));
  });

  const today = todayStr();
  const dueList = allCards.filter(c => S.srs[c.k] && S.srs[c.k].due <= today);

  // Active Global Flashcard Session
  if (UI.globalFlash) {
    const sess = UI.globalFlash;
    const cur = sess.queue[sess.idx];
    if (!cur) {
      return '<div class="card center stack">' +
        '<h2>🎉 Séance de révision globale terminée !</h2>' +
        '<p class="muted">Toutes vos cartes ont été revues avec succès.</p>' +
        '<button class="btn ok" data-act="global-flash-end">Retour au tableau de bord</button>' +
        '</div>';
    }

    let fh = '<div class="card stack">';
    fh += '<div class="row between"><span class="small muted">Carte ' + (sess.idx + 1) + ' sur ' + sess.queue.length + ' (' + esc(cur.title) + ')</span>';
    fh += '<button class="btn sm alt" data-act="global-flash-end">Quitter la séance</button></div>';
    fh += '<div class="flash-wrap">';
    fh += '<div class="flash-face ' + (sess.flipped ? 'back' : '') + '" data-act="global-flash-flip">';
    fh += '<div class="tag">' + (sess.flipped ? 'Réponse' : 'Question') + ' · ' + esc(cur.cat || '' + APP.label + '') + '</div>';
    fh += '<div style="font-size:1.35rem;font-weight:700">' + renderInline(sess.flipped ? cur.a : cur.q) + '</div>';
    fh += '<div class="flash-hint muted">' + (sess.flipped ? 'Touchez pour retourner' : 'Touchez pour voir la réponse') + '</div>';
    fh += '</div></div>';

    if (sess.flipped) {
      fh += '<div class="row center" style="gap:10px;margin-top:14px;justify-content:center">';
      fh += '<button class="btn sm bad" data-act="global-flash-rate" data-v="1">❌ À revoir (Demain)</button>';
      fh += '<button class="btn sm warn" data-act="global-flash-rate" data-v="2">🟡 Difficile (Dans 3 jours)</button>';
      fh += '<button class="btn sm ok" data-act="global-flash-rate" data-v="3">✅ Facile (+7 jours)</button>';
      fh += '</div>';
    }
    fh += '</div>';
    return fh;
  }

  let h = '<button class="back" data-act="nav-home">‹ Retour à l’accueil</button>';
  h += '<div class="card stack" style="margin-top:10px">';
  h += '<div class="kicker">' + APP.label + ' · Système de Répétition Espacée (SRS)</div>';
  h += '<h2 style="margin:2px 0">🧠 Mémoire à Long Terme (Boîtes de Leitner)</h2>';
  h += '<p class="muted small" style="margin:0">Mémorisez durablement les définitions, formules et dates clés du ' + APP.label + '. Les cartes réussies reviennent espacées (1j, 3j, 7j, 14j, 30j).</p>';
  h += '</div>';

  h += '<div class="grid3" style="margin-top:14px">';
  h += '<div class="card center"><div class="score">' + allCards.length + '</div><div class="small muted">Total des cartes ' + APP.label + '</div></div>';
  h += '<div class="card center"><div class="score">' + Object.keys(S.srs).length + '</div><div class="small muted">Cartes activées</div></div>';
  h += '<div class="card center"><div class="score" style="color:' + (dueList.length ? 'var(--warn)' : 'var(--ok)') + '">' + dueList.length + '</div><div class="small muted">Dues aujourd’hui</div></div>';
  h += '</div>';

  h += '<div class="card" style="margin-top:14px">';
  h += '<h3 style="margin:0 0 6px">Lancer une séance de cartes mémoire</h3>';
  h += '<div class="row wrap" style="gap:10px;margin-top:10px">';
  h += '<button class="btn ' + (dueList.length ? 'warn' : 'alt') + '" data-act="global-flash-start" data-mode="due" ' + (dueList.length ? '' : 'disabled') + '>⏰ Réviser les ' + dueList.length + ' cartes dues</button>';
  h += '<button class="btn" data-act="global-flash-start" data-mode="all">🔀 Révision générale (20 cartes au hasard)</button>';
  h += '</div></div>';

  return h;
}

/* ==========================================================================
   Recherche (Full-text live search across the level curriculum)
   ========================================================================== */

function rechercheView() {
  const query = (V.q || '').trim().toLowerCase();
  const C = getCurriculum();

  let h = '<button class="back" data-act="nav-home">‹ Retour à l’accueil</button>';
  h += '<div class="card stack" style="margin-top:10px">';
  h += '<div class="kicker">' + APP.label + ' · Moteur de recherche du programme</div>';
  h += '<h2 style="margin:2px 0">🔎 Recherche dans tout le Programme</h2>';
  h += '<input type="text" class="search-input" placeholder="Chercher une notion, un mot clé (ex. fraction, imparfait, ferry, division)..." value="' + esc(V.q || '') + '" data-in="search-q" autofocus>';
  h += '</div>';

  if (!query) {
    h += '<div class="card" style="margin-top:14px"><p class="muted">Tapez un mot-clé ci-dessus pour chercher dans l’ensemble des cours, définitions, règles et vocabulaire du ' + APP.label + '.</p></div>';
    return h;
  }

  const results = [];
  C.sequences.forEach(s => {
    const d = getDiscipline(s.disc);
    let matchReason = '';
    if (s.title.toLowerCase().includes(query)) matchReason = 'Titre de la séquence';
    else if (s.desc.toLowerCase().includes(query)) matchReason = 'Description';
    else if ((s.notions || []).some(n => n.toLowerCase().includes(query))) matchReason = 'Notion clé';
    let hit = null;
    if (!matchReason && s.chapters) {
      hit = s.chapters.find(c => c.title.toLowerCase().includes(query) || (c.sum && c.sum.toLowerCase().includes(query)) ||
        (c.fiche && ((c.fiche.obj || []).join(' ') + ' ' + (c.fiche.voc || '')).toLowerCase().includes(query)));
      if (hit) matchReason = 'Séance ' + hit.code;
    }

    if (matchReason) {
      results.push({ seq: s, disc: d, reason: matchReason, ch: hit });
    }
  });

  h += '<div class="stack" style="margin-top:14px">';
  if (!results.length) {
    h += '<div class="card"><p class="muted">Aucun résultat trouvé pour « ' + esc(query) + ' ».</p></div>';
  } else {
    h += '<div class="small muted">' + results.length + ' résultat' + (results.length > 1 ? 's' : '') + ' pour « ' + esc(query) + ' » :</div>';
    results.forEach(r => {
      h += '<div class="card" style="border-left:4px solid ' + esc(r.disc ? r.disc.color : '#333') + '">';
      h += '<div class="row between"><span class="tag" style="background:' + esc(r.disc ? r.disc.color : '#333') + ';color:#fff">' + (r.disc ? r.disc.icon + ' ' + esc(r.disc.name) : '') + '</span>';
      h += '<span class="badge">' + esc(r.reason) + '</span></div>';
      h += '<h3 style="margin:6px 0 2px">' + esc(r.seq.title) + '</h3>';
      h += '<p class="muted small" style="margin:0 0 10px">' + esc(r.seq.desc) + '</p>';
      if (r.ch) h += '<p class="small" style="margin:0 0 8px"><b>' + esc(r.ch.code) + '</b> ' + esc(r.ch.title) + '</p>';
      h += '<div class="row" style="gap:6px"><button class="btn sm" data-act="' + (r.ch ? 'cours-chap' : 'view-cours') + '" data-cid="' + esc(r.seq.id) + '"' + (r.ch ? ' data-chid="' + esc(r.ch.id) + '"' : '') + '>Ouvrir ' + (r.ch ? 'la leçon' : 'la séquence') + ' ➔</button>' +
        (r.ch ? '<button class="btn sm ghost" data-act="fiche-open" data-cid="' + esc(r.seq.id) + '" data-chid="' + esc(r.ch.id) + '">Fiche de séance</button>' : '') + '</div>';
      h += '</div>';
    });
  }
  h += '</div>';
  return h;
}

/* ==========================================================================
   Mon Cahier 14 Jours (Day & Task Screens)
   ========================================================================== */

function cahierView() {
  const ti = todayIdx();
  let h = '<button class="back" data-act="nav-home">‹ Retour à l’accueil</button>';
  h += '<div class="card stack" style="margin-top:10px">';
  h += '<div class="kicker">' + APP.label + ' · Trimestre 1</div>';
  h += '<h2 style="margin:2px 0">📅 Mon Cahier de vacances (14 jours)</h2>';
  h += '<p class="muted small" style="margin:0">Parcours quotidien structuré : calcul mental le matin, cours et exercices l’après-midi, dictée audio et bilans.</p>';
  h += '</div>';

  h += '<div class="card" style="margin-top:14px">';
  h += '<h3>Choisissez une journée</h3>';
  h += '<div class="strip" style="margin-top:10px">' + [...Array(NDAYS)].map((_, i) => dayTile(i + 1, false)).join('') + '</div>';
  h += '</div>';

  if (ti >= 1 && ti <= NDAYS) {
    const p = progress(ti);
    h += '<div class="card" style="margin-top:14px">';
    h += '<div class="kicker">Aujourd’hui · Jour ' + ti + ' sur ' + NDAYS + '</div>';
    h += '<h3 style="margin:4px 0">' + esc(cap(fmtLong(dateOf(ti)))) + '</h3>';
    h += '<div class="row" style="margin:8px 0"><div class="grow"><div class="bar"><i style="width:' + p.pct + '%"></i></div></div><b>' + p.n + ' / ' + p.total + '</b></div>';
    h += '<button class="btn" data-act="day" data-d="' + ti + '">Reprendre ma journée de travail</button>';
    h += '</div>';
  }

  return h;
}

function dayScreen(d) {
  const dt = dateOf(d), ti = todayIdx(), T = tasksFor(d), p = progress(d), pen = S.parent[dayKey(d)];
  if (d > ti && role === 'eleve') {
    return '<button class="back" data-act="nav-cahier">‹ Mes 14 jours</button><div class="card stack"><h2>Jour ' + d + ' : pas encore disponible !</h2><p>Cette journée sera disponible le ' + esc(fmtLong(dt)) + '.</p></div>';
  }
  let h = '<button class="back" data-act="nav-cahier">‹ Mes 14 jours</button><div class="card stack"><div><div class="kicker">Jour ' + d + ' sur ' + NDAYS + (isEval(d) ? ' · Évaluation' : '') + '</div><h2>' + esc(cap(fmtLong(dt))) + '</h2></div><div class="muted small">' + themeOf(d).map(esc).join('<br>') + '</div><div class="row"><div class="grow"><div class="bar"><i style="width:' + p.pct + '%"></i></div></div><b>' + p.n + ' / ' + p.total + '</b></div></div>';
  if (pen && pen.comment) h += '<div class="card" style="margin-top:14px"><div class="kicker">Le mot de tes parents</div><div class="pen">' + esc(pen.comment) + '</div></div>';
  h += '<div class="sched" style="margin-top:16px">';
  T.forEach(t => {
    if (t.id === 'f-cours' || t.id === 'f-rev') h += '<div class="pause">Pause déjeuner et détente</div>';
    if (t.id === 'lecture') h += '<div class="pause">Pause goûter</div>';
    const dn = taskDone(d, t.id);
    h += '<button class="task ' + t.s + (dn ? ' done' : '') + '" data-act="task" data-d="' + d + '" data-t="' + t.id + '"><span class="t">' + t.time + ' · ' + t.min + ' min</span><span><span class="nm">' + esc(t.title) + '</span><br><span class="sub">' + rich(esc(t.sub)) + '</span></span><span class="chk" aria-hidden="true">✓</span></button>';
  });
  return h + '</div>';
}

const TYPELAB = { flash: 'Calcul mental', cours: 'Cours', exos: 'Exercices', quiz: 'Quiz', eval: 'Épreuve', rev: 'Fiches', redac: 'Écriture', lecture: 'Lecture', corr: 'Correction', bilan: 'Bilan', dictee: 'Dictée' };

function taskScreen(d, id) {
  const t = tasksFor(d).find(x => x.id === id);
  if (!t) return dayScreen(d);
  let h = '<button class="back" data-act="day" data-d="' + d + '">‹ Jour ' + d + '</button><div class="row" style="margin:6px 0 12px"><span class="tag ' + t.s + '">' + TYPELAB[t.type] + '</span><h2 class="grow">' + esc(t.title) + '</h2></div>';
  const s = t.s;
  if (t.type === 'flash') return h + quizView(d, 'flash', t);
  if (t.type === 'cours') return h + coursView(d, s, id);
  if (t.type === 'exos') return h + exosView(d, s, id);
  if (t.type === 'quiz') return h + quizView(d, s + '-quiz', t);
  if (t.type === 'eval') return h + quizView(d, s + '-eval', t);
  if (t.type === 'rev') return h + revView(d, s, id);
  if (t.type === 'dictee') return h + dicteeView(d, id);
  if (t.type === 'redac') return h + redacView(d, id);
  if (t.type === 'corr') return h + corrView(d, id);
  if (t.type === 'lecture') return h + lectureView(d, id);
  if (t.type === 'bilan') return h + bilanView(d);
  return h + '<p>Activité non reconnue.</p>';
}

function coursView(d, s, id) {
  const X = SUBJ[s].data[d], dn = taskDone(d, id);
  let h = '<div class="card stack"><div><div class="kicker">À retenir</div><h3 style="margin:4px 0 0">' + esc(X.titre) + '</h3></div><div class="sum">' + X.cours.map(c => '<p>' + rich(c) + '</p>').join('') + '</div>';
  if (X.exemple) h += '<div class="card" style="background:var(--surface-2)"><div class="kicker">Exemple</div><p style="margin:4px 0 0">' + rich(X.exemple) + '</p></div>';
  if (X.piege) h += '<div class="help"><b>Piège à éviter :</b> ' + rich(X.piege) + '</div>';
  if (X.astuce) h += '<div class="help" style="border-color:var(--accent)"><b>Astuce :</b> ' + rich(X.astuce) + '</div>';
  h += '<div class="row" style="margin-top:14px">' + (dn ? '<span class="badge ok">Étape terminée</span>' : '<button class="btn ok" data-act="cours-done" data-d="' + d + '" data-t="' + id + '">J\'ai bien compris la leçon</button>') + '</div></div>';
  return h;
}

function exosView(d, s, id) {
  const X = SUBJ[s].data[d], o = D(d), dn = taskDone(d, id);
  let h = '<div class="help">Cherche chaque exercice sur ton cahier de brouillon avant d\'afficher le corrigé. Sois honnête avec toi-même : c\'est comme ça qu\'on progresse !</div><div class="stack" style="margin-top:14px">';
  X.exos.forEach((x, i) => {
    const k = s + '-' + i, xk = d + ':' + k, done = o.x[xk], showCorr = UI.corr[d + k];
    h += '<div class="card"><div><div class="kicker">Exercice ' + (i + 1) + '</div><div style="font-size:1.05rem;margin-top:4px">' + rich(x.e) + '</div></div>';
    if (x.a && !UI.hint[d + k]) h += '<div style="margin-top:8px"><button class="btn ghost small" data-act="hint" data-k="' + d + k + '">💡 Voir un indice</button></div>';
    if (UI.hint[d + k]) h += '<div class="help" style="margin-top:10px"><b>Indice :</b> ' + rich(x.a) + '</div>';
    if (!showCorr) h += '<div style="margin-top:10px"><button class="btn alt" data-act="corr" data-k="' + d + k + '">Voir le corrigé</button></div>';
    else {
      h += '<div class="reveal" style="display:block"><b>Corrigé :</b> ' + rich(x.c) + (x.r ? '<p class="muted small" style="margin:4px 0 0">' + rich(x.r) + '</p>' : '') + '</div>';
      h += '<div class="rate"><button class="rate-btn' + (done === 'ok' ? ' ok' : '') + '" data-act="rate" data-d="' + d + '" data-k="' + k + '" data-v="ok" aria-pressed="' + (done === 'ok') + '">Réussi tout seul</button><button class="rate-btn' + (done === 'part' ? ' part' : '') + '" data-act="rate" data-d="' + d + '" data-k="' + k + '" data-v="part" aria-pressed="' + (done === 'part') + '">Avec de l\'aide</button><button class="rate-btn' + (done === 'redo' ? ' redo' : '') + '" data-act="rate" data-d="' + d + '" data-k="' + k + '" data-v="redo" aria-pressed="' + (done === 'redo') + '">À refaire</button></div>';
    }
    h += '</div>';
  });
  h += '</div><div class="row" style="margin-top:14px">' + (dn ? '<span class="badge ok">Tous les exercices sont notés</span>' : '<span class="muted small">Note tes 3 exercices pour valider cette étape.</span>') + '</div>';
  return h;
}

function quizView(d, key, t) {
  const qz = getQuiz(d, key), st = qState(d, key), dn = taskDone(d, key), isExam = qz.mode === 'exam';
  let nOk = 0;
  qz.qs.forEach((q, i) => { if (st.ok[i] === 1) nOk++; });
  let h = '';
  if (st.done) {
    const all = nOk === qz.qs.length;
    h += '<div class="card ' + (all ? 'star' : 'accent') + '"><div class="row"><div class="grow"><div class="kicker">' + (all ? 'Score parfait !' : 'Test terminé') + '</div><div class="score">' + nOk + ' / ' + qz.qs.length + '</div></div></div></div>';
  }
  h += '<div class="stack" style="margin-top:14px">';
  qz.qs.forEach((q, i) => {
    const a = st.a[i], ok = st.ok[i], answered = a !== undefined;
    h += '<div class="card"><div><div class="kicker">Question ' + (i + 1) + ' sur ' + qz.qs.length + '</div><div style="font-size:1.05rem;margin-top:4px">' + rich(q.q) + '</div></div>';
    if (q.o) {
      h += '<div class="opts" style="margin-top:10px">';
      q.o.forEach((opt, idx) => {
        let cls = 'opt';
        if (isExam) { if (a === idx) cls += ' sel'; }
        else if (answered) { if (idx === q.a) cls += ' right'; else if (a === idx) cls += ' wrong'; }
        h += '<button class="' + cls + '" data-act="pick" data-d="' + d + '" data-k="' + key + '" data-i="' + i + '" data-v="' + idx + '" ' + (!isExam && answered ? 'disabled' : '') + '>' + rich(opt) + '</button>';
      });
      h += '</div>';
    } else {
      h += '<div class="row" style="margin-top:10px;gap:8px"><input type="text" id="qa-' + key + '-' + i + '" data-in="qa" data-d="' + d + '" data-k="' + key + '" data-i="' + i + '" value="' + esc(a || '') + '" placeholder="Écris ta réponse..." ' + (!isExam && answered ? 'readonly' : '') + ' style="max-width:240px"><button class="btn sm" data-act="num-check" data-d="' + d + '" data-k="' + key + '" data-i="' + i + '" ' + (!isExam && answered ? 'disabled' : '') + '>Valider</button></div>';
    }
    if (!isExam && answered) {
      h += '<div class="callout ' + (ok ? 'ok' : 'warn') + '" style="margin-top:8px"><b>' + (ok ? 'Bonne réponse !' : 'Ce n\'est pas tout à fait ça.') + ' </b>' + rich(q.e || '') + '</div>';
    }
    h += '</div>';
  });
  h += '</div>';
  if (isExam && !st.done) {
    h += '<div class="row" style="margin-top:14px"><button class="btn ok big" data-act="exam-submit" data-d="' + d + '" data-k="' + key + '">Valider et rendre ma copie</button></div>';
  }
  return h;
}

function revView(d, s, id) {
  const days = evalLessonDays(d), dn = taskDone(d, id);
  let h = '<div class="help">Relis attentivement les fiches ci-dessous. Prends 20 minutes pour bien réviser avant de commencer l\'évaluation.</div><div class="stack" style="margin-top:14px">';
  days.forEach(x => {
    const X = SUBJ[s].data[x];
    h += '<div class="card"><div class="kicker">Jour ' + x + ' · ' + SUBJ[s].name + '</div><h3 style="margin:4px 0 6px">' + esc(X.titre) + '</h3><div class="sum">' + X.cours.map(c => '<p>' + rich(c) + '</p>').join('') + '</div></div>';
  });
  h += '</div><div class="row" style="margin-top:14px">' + (dn ? '<span class="badge ok">Révisions terminées</span>' : '<button class="btn ok" data-act="rev-done" data-d="' + d + '" data-t="' + id + '">J\'ai relu toutes les fiches</button>') + '</div>';
  return h;
}

function dicteeView(d, id) {
  const dic = DICTEE[d], o = D(d), dt = o.dic || {}, dn = taskDone(d, id);
  let h = '<div class="card stack"><div><div class="kicker">Dictée quotidienne</div><h3 style="margin:4px 0">' + esc(dic.titre) + '</h3><div class="muted small">' + dic.phrases.length + ' phrases</div></div>';
  h += '<div class="callout"><p>Écoute chaque phrase avec le bouton <b>Écouter</b>, puis écris-la ci-dessous.</p></div>';
  h += '<div class="row wrap" style="gap:8px">';
  dic.phrases.forEach((p, idx) => {
    h += '<button class="btn sm alt" data-act="listen" data-d="' + d + '" data-i="' + idx + '" data-r="0.85">🔊 Phrase ' + (idx + 1) + '</button>';
  });
  h += '</div>';
  h += '<textarea id="dic" data-in="dic" data-d="' + d + '" placeholder="Écris ta dictée ici..." style="min-height:120px" ' + (dt.done ? 'readonly' : '') + '>' + esc(dt.text || '') + '</textarea>';
  if (!dt.done) {
    h += '<div class="row"><button class="btn ok" data-act="dic-check" data-d="' + d + '">Vérifier ma dictée</button></div>';
  } else {
    h += '<div class="callout ' + (dt.err === 0 ? 'ok' : dt.err <= 3 ? 'warn' : 'bad') + '"><b>Résultat :</b> ' + dt.err + ' erreur(s) sur ' + dt.n + ' mots.</div>';
    h += '<button class="btn sm ghost" data-act="dic-reopen" data-d="' + d + '">Corriger à nouveau</button>';
  }
  h += '</div>';
  return h;
}

function redacView(d, id) {
  const ev = EVAL[d].redac, o = D(d), dn = taskDone(d, id);
  let h = '<div class="card stack"><div><div class="kicker">Rédaction</div><h3 style="margin:4px 0">' + esc(ev.titre) + '</h3></div>';
  h += '<div class="callout"><p><b>Consigne :</b> ' + rich(ev.consigne) + '</p></div>';
  h += '<textarea id="redac" data-in="redac" data-d="' + d + '" placeholder="Rédige ton texte ici..." style="min-height:160px" ' + (dn ? 'readonly' : '') + '>' + esc(o.redac || '') + '</textarea>';
  h += '<div class="row">' + (dn ? '<span class="badge ok">Texte rendu</span><button class="btn ghost sm" data-act="redac-reopen" data-d="' + d + '">Modifier</button>' : '<button class="btn ok" data-act="redac-done" data-d="' + d + '">Rendre mon texte</button>') + '</div>';
  h += '</div>';
  return h;
}

function missedList(d) {
  const out = [];
  SK.forEach(s => {
    const k = s + '-eval', st = peekD(d) && peekD(d).q[k];
    if (!st || !st.done) return;
    getQuiz(d, k).qs.forEach((q, i) => {
      if (st.ok[i] !== 1) out.push({ s, q, a: st.a[i] });
    });
  });
  return out;
}

function corrView(d, id) {
  const missed = missedList(d), dn = taskDone(d, id);
  let h = '<div class="card stack"><h3>Correction des erreurs de l\'évaluation</h3>';
  if (!missed.length) {
    h += '<div class="callout ok"><b>Bravo !</b> Tu n\'as fait aucune erreur à l\'évaluation.</div>';
  } else {
    h += '<div class="callout warn">Prends le temps de relire les questions manquées :</div>';
    missed.forEach((m, idx) => {
      h += '<div class="card" style="margin-top:8px"><b>Question ' + (idx + 1) + ' :</b> ' + rich(m.q.q) + '<div class="callout ok" style="margin-top:6px"><b>Explication :</b> ' + rich(m.q.e || '') + '</div></div>';
    });
  }
  h += '<div class="row" style="margin-top:14px">' + (dn ? '<span class="badge ok">Correction terminée</span>' : '<button class="btn ok" data-act="corr-done" data-d="' + d + '" data-t="' + id + '">J\'ai compris mes erreurs</button>') + '</div>';
  h += '</div>';
  return h;
}

function lectureView(d, id) {
  const o = D(d), dn = taskDone(d, id);
  let h = '<div class="card stack"><div><div class="kicker">Lecture autonome</div><h3>20 minutes de lecture plaisir</h3></div>';
  h += '<p class="muted">Lis un livre de ton choix pendant au moins 20 minutes.</p>';
  h += '<div><label class="l">Titre du livre lu aujourd\'hui</label><input type="text" data-in="book" data-d="' + d + '" value="' + esc(o.book || '') + '" placeholder="Ex. Harry Potter, Le Petit Prince..."></div>';
  h += '<div><label class="l">Nombre de pages lues</label><input type="number" data-in="pages" data-d="' + d + '" value="' + esc(o.pages || '') + '" style="max-width:140px"></div>';
  h += '<div class="row" style="margin-top:12px">' + (dn ? '<span class="badge ok">Lecture validée</span>' : '<button class="btn ok" data-act="lecture-done" data-d="' + d + '">Enregistrer ma lecture</button>') + '</div>';
  h += '</div>';
  return h;
}

function bilanView(d) {
  const o = D(d), dn = taskDone(d, 'bilan');
  const MOODS = ['😴 Fatigué', '😐 Moyen', '🙂 Bien', '😃 Très en forme !'];
  let h = '<div class="card stack"><div><div class="kicker">Bilan de fin de journée</div><h3>Comment s\'est passée ta journée ?</h3></div>';
  h += '<div><label class="l">Ressenti général</label><div class="row wrap" style="gap:8px">';
  MOODS.forEach((m, idx) => {
    h += '<button class="btn sm ' + (o.mood === idx + 1 ? 'ok' : 'alt') + '" data-act="mood" data-d="' + d + '" data-v="' + (idx + 1) + '">' + m + '</button>';
  });
  h += '</div></div>';
  h += '<div><label class="l">Ce que j\'ai appris de nouveau aujourd\'hui</label><input type="text" data-in="learned" data-d="' + d + '" value="' + esc(o.learned || '') + '" placeholder="Ex. La division à 2 chiffres, le passé simple..."></div>';
  h += '<div><label class="l">Ce qui m\'a semblé le plus difficile</label><input type="text" data-in="hard" data-d="' + d + '" value="' + esc(o.hard || '') + '" placeholder="Ex. Les accords du participe passé..."></div>';
  h += '<div class="row" style="margin-top:14px">' + (dn ? '<span class="badge ok">Bilan envoyé aux parents</span>' : '<button class="btn ok" data-act="bilan-send" data-d="' + d + '">Envoyer mon bilan</button>') + '</div>';
  h += '</div>';
  return h;
}

/* ==========================================================================
   Parent Space & Settings
   ========================================================================== */

function parentHome() {
  let h = '<div class="card stack"><h2>Espace Parents · Suivi du travail</h2>';
  h += '<p class="muted">Consultez les résultats de votre enfant, validez ses journées et suivez sa progression.</p>';
  h += '<div class="row"><button class="btn sm alt" data-act="psettings">⚙️ Réglages & Objectifs</button></div>';
  h += '</div>';
  h += '<div class="card" style="margin-top:14px"><h3>Journées du trimestre</h3>';
  h += '<div class="strip" style="margin-top:10px">' + [...Array(NDAYS)].map((_, i) => dayTile(i + 1, true)).join('') + '</div>';
  h += '</div>';
  return h;
}

function parentDay(d) {
  const o = peekD(d) || {}, P = S.parent[dayKey(d)] || {}, dt = dateOf(d);
  let h = '<button class="back" data-act="phome">‹ Retour au suivi</button>';
  h += '<div class="card stack" style="margin-top:10px">';
  h += '<div><div class="kicker">Suivi de la journée</div><h2>Jour ' + d + ' · ' + esc(cap(fmtLong(dt))) + '</h2></div>';
  h += '<div class="row">' + (P.valid ? '<span class="badge ok">Journée validée</span>' : '<button class="btn ok" data-act="p-valid" data-d="' + d + '">Valider cette journée</button>') + '</div>';
  h += '</div>';
  return h;
}

function settingsView() {
  return '<button class="back" data-act="phome">‹ Suivi</button><div class="card stack"><h2>Réglages</h2>' +
    '<div><label class="l" for="sname">Prénom de l\'enfant</label><input type="text" id="sname" data-in="sname" value="' + esc(S.cfg.name || '') + '" style="max-width:320px"></div>' +
    '<div><label class="l" for="sstart">Date du jour 1</label><input type="date" id="sstart" data-in="sstart" value="' + esc(S.cfg.start || todayStr()) + '" style="max-width:220px"></div>' +
    '<div><label class="l" for="sreward">Récompense à gagner</label><input type="text" id="sreward" data-in="sreward" value="' + esc(S.cfg.reward || '') + '" placeholder="Une sortie au parc, une glace..."></div>' +
    '<div><label class="l" for="sgoal">Nombre d\'étoiles à atteindre</label><input type="number" id="sgoal" min="10" max="400" data-in="sgoal" value="' + esc(S.cfg.goal || 100) + '" style="max-width:160px"></div>' +
    '</div>';
}

function summaryText(d) {
  const o = peekD(d) || {};
  return 'Jour ' + d + ' (' + fmtShort(dateOf(d)) + ') : ' + progress(d).n + ' tâches faites sur ' + progress(d).total;
}
function allText() {
  const t = [];
  for (let d = 1; d <= NDAYS; d++) t.push(summaryText(d));
  return t.join('\n\n———\n\n');
}

/* ==========================================================================
   Problem-Solving Workshop (Méthode en 4 phases : Comprendre, Modéliser, Calculer, Répondre)
   ========================================================================== */

function problemWorkshopView() {
  let h = '<button class="back" data-act="nav-home">‹ Retour à l’accueil</button>';
  h += '<div id="problemsHost" style="margin-top:10px"></div>';
  return h;
}

function mountProblemWorkshop(host) {
  if (!host || typeof document === 'undefined') return;
  host.innerHTML = '';
  const U = window.CAP ? CAP.utils : null;
  const h = U ? U.h : null;
  if (!U || !h || !window.CAP || !CAP.content || !CAP.content.problems) {
    host.innerHTML = '<div class="card"><p>Banque de problèmes indisponible.</p></div>';
    return;
  }

  S.solvedProblems = S.solvedProblems || [];
  const currentWeek = U.weekKey();
  S.weeklyProblems = S.weeklyProblems || { week: currentWeek, count: 0, list: [] };
  if (S.weeklyProblems.week !== currentWeek) {
    S.weeklyProblems = { week: currentWeek, count: 0, list: [] };
  }

  // Header Banner
  const weeklyCount = S.weeklyProblems.count;
  const headerCard = h('div', { class: 'card', style: { background: 'linear-gradient(135deg,#065f46,#0f766e)', color: '#fff', borderRadius: 'var(--radius)' } },
    h('div', { class: 'row between' },
      h('div', null,
        h('span', { class: 'badge warn' }, 'Méthode officielle de résolution de problèmes'),
        h('h2', { style: { margin: '.4rem 0 .2rem' } }, 'Le défi des 10 problèmes de la semaine'),
        h('p', { style: { maxWidth: '640px', margin: 0, fontSize: '.95rem' }, html: '<b>1. Comprendre</b> → <b>2. Modéliser</b> (choix d’opération et schéma en barres) → <b>3. Calculer</b> → <b>4. Répondre</b> par une phrase et vérifier la cohérence.' })
      ),
      h('div', { style: { textAlign: 'center', minWidth: '130px' } },
        h('div', { style: { color: '#a7f3d0', fontSize: '.8rem', textTransform: 'uppercase', fontWeight: 700 } }, 'Cette semaine'),
        h('div', { style: { fontSize: '2.4rem', fontWeight: 800, color: '#fde68a' }, id: 'weeklyBig' }, weeklyCount + ' / 10'),
        h('button', { type: 'button', class: 'btn sm alt', onclick: function () {
          S.weeklyProblems = { week: currentWeek, count: 0, list: [] };
          persistLocal();
          mountProblemWorkshop(host);
        } }, 'Nouvelle semaine')
      )
    )
  );
  host.appendChild(headerCard);

  // Filter chips
  var curFilter = APP.level === 'cm1' ? 'CM1' : 'ALL';   // CM1 opens on its own problems
  var allProblems = CAP.content.problems;
  var countTotal = allProblems.length;
  var countCM2 = allProblems.filter(function (p) { return p.level === 'CM2'; }).length;
  var countCM1 = allProblems.filter(function (p) { return p.level === 'CM1'; }).length;
  var countSolved = allProblems.filter(function (p) { return S.solvedProblems.indexOf(p.id) !== -1; }).length;

  var filterRow = h('div', { class: 'chips', style: { margin: '1rem 0' } });
  var filterBtns = [
    { id: 'ALL', label: 'Tous les problèmes (' + countTotal + ')' },
    { id: 'CM2', label: 'CM2 (' + countCM2 + ')' },
    { id: 'CM1', label: 'CM1 (' + countCM1 + ')' },
    { id: 'SOLVED', label: '✔ Résolus (' + countSolved + ')' },
    { id: 'TODO', label: 'À faire (' + (countTotal - countSolved) + ')' }
  ];

  var grid = h('div', { class: 'problem-grid' });

  function renderList() {
    grid.innerHTML = '';
    var filtered = allProblems.filter(function (p) {
      var isSolved = S.solvedProblems.indexOf(p.id) !== -1;
      if (curFilter === 'CM2') return p.level === 'CM2';
      if (curFilter === 'CM1') return p.level === 'CM1';
      if (curFilter === 'SOLVED') return isSolved;
      if (curFilter === 'TODO') return !isSolved;
      return true;
    });

    if (!filtered.length) {
      grid.appendChild(h('div', { class: 'card', style: { gridColumn: '1/-1' } }, 'Aucun problème pour ce filtre.'));
      return;
    }

    filtered.forEach(function (p) {
      grid.appendChild(createProblemCard(p));
    });
  }

  filterBtns.forEach(function (fb) {
    var chip = h('button', { type: 'button', class: 'chip' + (curFilter === fb.id ? ' sel' : ''), onclick: function () {
      curFilter = fb.id;
      filterRow.querySelectorAll('.chip').forEach(function (c, i) {
        c.className = 'chip' + (filterBtns[i].id === curFilter ? ' sel' : '');
      });
      renderList();
    } }, fb.label);
    filterRow.appendChild(chip);
  });

  host.appendChild(filterRow);
  host.appendChild(grid);
  renderList();

  function createProblemCard(p) {
    var solved = S.solvedProblems.indexOf(p.id) !== -1;
    var phase = 1;
    var opsOK = false;

    var card = h('div', { class: 'problem-card' + (solved ? ' solved' : '') });

    // Header row
    var hdr = h('div', { class: 'row between' },
      h('div', { class: 'row', style: { gap: '.4rem' } },
        h('span', { class: 'badge ' + p.level.toLowerCase() }, p.level),
        h('span', { class: 'muted small', style: { fontWeight: 700 } }, p.type)
      ),
      solved ? h('span', { class: 'badge ok' }, '✔ Réussi') : null
    );
    card.appendChild(hdr);

    // Problem Statement + Speak Button
    var stmtRow = h('div', { class: 'row between', style: { alignItems: 'flex-start' } },
      h('p', { style: { fontWeight: 700, margin: 0, flex: 1, fontSize: '1.02rem' } }, p.statement),
      h('button', {
        type: 'button',
        class: 'btn sm alt',
        title: 'Écouter l’énoncé',
        style: { padding: '4px 8px', fontSize: '.85rem' },
        onclick: function (e) {
          e.preventDefault();
          if (window.CAP && CAP.speech) CAP.speech.say(p.statement);
        }
      }, '🔊')
    );
    card.appendChild(stmtRow);

    // Phase bar
    var phaseBar = h('div', { class: 'phase-bar' });
    var area = h('div', { class: 'stack', style: { marginTop: '.4rem' } });
    card.appendChild(phaseBar);
    card.appendChild(area);

    function updatePhaseBar() {
      phaseBar.innerHTML = '';
      var phases = ['1 · Comprendre', '2 · Modéliser', '3 · Calculer', '4 · Répondre'];
      phases.forEach(function (lbl, idx) {
        var pill = h('span', {
          class: 'phase-pill' + (idx + 1 === phase ? ' current' : idx + 1 < phase ? ' done' : '')
        }, lbl);
        phaseBar.appendChild(pill);
      });
    }

    function renderPhase() {
      updatePhaseBar();
      area.innerHTML = '';

      if (phase === 1) {
        // Phase 1: Comprendre
        var knowBox = h('div', { class: 'callout info hidden' },
          h('b', null, 'Ce que je sais :'),
          h('ul', { style: { margin: '.3rem 0 0 1.2rem', padding: 0 } },
            p.given.map(function (g) { return h('li', { html: U.rich(g) }); })
          )
        );
        var askBox = h('div', { class: 'callout key hidden' },
          h('b', null, 'Ce que je cherche : '),
          h('span', { html: U.rich(p.ask) })
        );

        var btnKnow = h('button', {
          type: 'button',
          class: 'btn sm alt',
          onclick: function () { knowBox.classList.toggle('hidden'); }
        }, '🔎 Ce que je sais');

        var btnAsk = h('button', {
          type: 'button',
          class: 'btn sm alt',
          onclick: function () { askBox.classList.toggle('hidden'); }
        }, '🎯 Ce que je cherche');

        var nextBtn = h('button', {
          type: 'button',
          class: 'btn',
          style: { alignSelf: 'flex-start', marginTop: '.4rem' },
          onclick: function () { phase = 2; renderPhase(); }
        }, 'J’ai compris → Modéliser ➔');

        area.appendChild(h('div', { class: 'row', style: { gap: '.4rem' } }, btnKnow, btnAsk));
        area.appendChild(knowBox);
        area.appendChild(askBox);
        area.appendChild(nextBtn);

      } else if (phase === 2) {
        // Phase 2: Modéliser (Opération + Schéma)
        var fb = h('div', { class: 'feedback info' }, 'Quelle opération te permet de commencer ?');
        var opsDiv = h('div', { class: 'chips' });

        var schemaBox = h('div', { class: 'figure hidden', style: { margin: '.6rem 0' } });
        if (p.fig && window.CAP && CAP.fig) {
          schemaBox.innerHTML = CAP.fig(p.fig.name, p.fig.params);
        }
        var hintBox = h('div', { class: 'callout tip hidden', html: '<b>💡 Coup de pouce :</b> ' + U.rich(p.hint) });
        var nextBtn2 = h('button', {
          type: 'button',
          class: 'btn' + (opsOK ? '' : ' hidden'),
          style: { alignSelf: 'flex-start', marginTop: '.4rem' },
          onclick: function () { phase = 3; renderPhase(); }
        }, 'Calculer ➔');

        ['+', '−', '×', '÷'].forEach(function (op) {
          var chip = h('button', {
            type: 'button',
            class: 'chip',
            style: { fontSize: '1.3rem', minWidth: '50px', textAlign: 'center' },
            onclick: function () {
              if (op === p.ops[0]) {
                fb.className = 'feedback ok';
                fb.innerHTML = '✔ Oui, on commence par <b>' + op + '</b>.' + (p.ops.length > 1 ? ' Démarche : <b>' + p.ops.join(' puis ') + '</b>.' : '');
                opsOK = true;
                nextBtn2.classList.remove('hidden');
              } else {
                fb.className = 'feedback bad';
                fb.textContent = '✖ Pas tout à fait. Relis la question ou regarde le schéma.';
              }
            }
          }, op);
          opsDiv.appendChild(chip);
        });

        var btnHelp = h('button', {
          type: 'button',
          class: 'btn sm warn',
          style: { alignSelf: 'flex-start' },
          onclick: function () {
            schemaBox.classList.remove('hidden');
            hintBox.classList.toggle('hidden');
          }
        }, '💡 Schéma en barres & Indice');

        area.appendChild(opsDiv);
        area.appendChild(fb);
        area.appendChild(btnHelp);
        area.appendChild(schemaBox);
        area.appendChild(hintBox);
        area.appendChild(nextBtn2);

      } else if (phase === 3) {
        // Phase 3: Calculer
        var callout = h('div', { class: 'callout info', style: { fontSize: '.9rem' } },
          'Calcule à ta façon (de tête, sur papier, ou avec la boîte à outils 🧰). Écris le résultat numérique ci-dessous :'
        );
        var input = h('input', {
          type: 'text',
          inputmode: 'decimal',
          placeholder: 'Ton résultat',
          style: { maxWidth: '160px', padding: '.45rem .65rem', borderRadius: '8px', border: '1.5px solid var(--line)', font: 'inherit' }
        });
        var unitLabel = h('span', { class: 'muted', style: { fontWeight: 700 } }, p.unit);
        var fb3 = h('div', { class: 'feedback hidden' });

        function validateAnswer() {
          var r = CAP.check.num({ answer: p.answer, tolerance: p.tolerance }, input.value);
          fb3.classList.remove('hidden');
          if (r.ok) {
            var first = S.solvedProblems.indexOf(p.id) === -1;
            if (first) {
              S.solvedProblems.push(p.id);
              addXP(20);
            }
            if (S.weeklyProblems.list.indexOf(p.id) === -1) {
              S.weeklyProblems.list.push(p.id);
              S.weeklyProblems.count = S.weeklyProblems.list.length;
            }
            persistLocal();
            if (window.KNREC) {
              try { KNREC.attempt(APP.level + '.ma.problemes', 1); } catch (e) {}
            }
            fb3.className = 'feedback ok';
            fb3.textContent = '✔ Bravo ! ' + U.fmtNum(p.answer) + ' ' + p.unit + (first ? ' (+20 XP)' : '');
            if (window.CAP && CAP.audio) CAP.audio.success();

            var w = document.getElementById('weeklyBig');
            if (w) w.textContent = S.weeklyProblems.count + ' / 10';

            setTimeout(function () {
              phase = 4;
              card.classList.add('solved');
              hdr.appendChild(h('span', { class: 'badge ok' }, '✔ Réussi'));
              renderPhase();
            }, 800);
          } else {
            fb3.className = 'feedback bad';
            fb3.textContent = r.msg || '✖ Ce n’est pas le résultat attendu. Vérifie ton calcul ou consulte le schéma.';
          }
        }

        input.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') validateAnswer();
        });

        var btnVal = h('button', {
          type: 'button',
          class: 'btn ok sm',
          onclick: validateAnswer
        }, 'Valider');

        var btnBack = h('button', {
          type: 'button',
          class: 'btn sm ghost',
          style: { alignSelf: 'flex-start' },
          onclick: function () { phase = 2; renderPhase(); }
        }, '‹ Revoir le schéma');

        area.appendChild(callout);
        area.appendChild(h('div', { class: 'answer-row' }, input, unitLabel, btnVal));
        area.appendChild(fb3);
        area.appendChild(btnBack);

      } else {
        // Phase 4: Répondre
        var tipBox = h('div', { class: 'callout tip' },
          h('h4', { style: { margin: '0 0 .3rem' } }, '✍️ Phase 4 : Phrase-réponse & Cohérence'),
          h('p', { style: { margin: 0, fontSize: '.9rem' } }, 'Écris une phrase complète qui reprend les mots de la question avec l’unité.'),
          h('textarea', {
            rows: 2,
            placeholder: 'Exemple : En tout, ils ont ' + U.fmtNum(p.answer) + ' ' + p.unit + '...',
            style: { width: '100%', marginTop: '.4rem', padding: '.45rem .65rem', borderRadius: '8px', border: '1.5px solid var(--line)', font: 'inherit' }
          })
        );

        var modelBox = h('div', {
          class: 'callout key hidden',
          html: '<b>Phrase modèle :</b> ' + U.rich((p.sentence || 'La réponse est {r}.').replace('{r}', U.fmtNum(p.answer) + ' ' + p.unit)) +
                (p.plausible ? '<br><br><b>💡 Est-ce possible (plausibilité) ?</b> ' + U.rich(p.plausible) : '')
        });

        var btnReveal = h('button', {
          type: 'button',
          class: 'btn sm alt',
          style: { alignSelf: 'flex-start' },
          onclick: function () { modelBox.classList.toggle('hidden'); }
        }, '👁️ Voir la phrase modèle et vérifier la plausibilité');

        area.appendChild(tipBox);
        area.appendChild(btnReveal);
        area.appendChild(modelBox);
      }
    }

    renderPhase();
    return card;
  }
}

/* ==========================================================================
   Main Render Function
   ========================================================================== */

function render() {
  let h = '';
  /* Levels without the workbook (CM1, 5e) have no day, task or parent screens, and no problem workshop unless enabled. */
  if ((!APP.cahier && ['cahier', 'day', 'task'].indexOf(V.s) >= 0) || (!APP.problems && V.s === 'problemes')) V = { s: 'home' };
  const s = V.s || 'home';

  if (role === 'eleve') {
    switch (s) {
      case 'home': h = homeStudent(); break;
      case 'matieres': h = matieresView(); break;
      case 'matiere': h = disciplineView(V.disc); break;
      case 'cours': h = courseView(V.cid || 'F1', V.tab || 'programme', V.ch); break;
      case 'exercer': h = exercerView(); break;
      case 'problemes': h = problemWorkshopView(); break;
      case 'reviser': h = reviserView(); break;
      case 'cahier': h = cahierView(); break;
      case 'recherche': h = rechercheView(); break;
      case 'progression': h = progressionView(); break;
      case 'curriculum': h = matieresView(); break;
      case 'day': h = dayScreen(V.d); break;
      case 'task': h = taskScreen(V.d, V.t); break;
      default: h = homeStudent();
    }
  } else {
    switch (s) {
      case 'phome': h = parentHome(); break;
      case 'pday': h = parentDay(V.d); break;
      case 'psettings': h = settingsView(); break;
      default: h = parentHome();
    }
  }

  const hdr = document.getElementById('hdr');
  if (hdr) hdr.innerHTML = headerHtml();
  const main = app();
  if (main) {
    main.innerHTML = h;
    if (s === 'problemes') {
      const ph = document.getElementById('problemsHost');
      if (ph) mountProblemWorkshop(ph);
    }
    mountWidgets(main);
    if (window.CAP && CAP.ui && CAP.ui.tools && !CAP.ui.tools._initialized) {
      CAP.ui.tools.init();
      CAP.ui.tools._initialized = true;
    }
  }
}

function setRole(r) {
  role = r;
  try { localStorage.setItem(LSR, r); } catch (e) {}
  V = { s: r === 'parent' ? 'phome' : 'home' };
  render();
  window.scrollTo(0, 0);
}

function afterQuiz(d, key) {
  const st = qState(d, key), qz = getQuiz(d, key);
  if (qz.qs.every((q, i) => st.ok[i] !== undefined)) {
    st.done = st.done || Date.now();
    setDone(d, key, true);
  }
  saveD(d);
}

/* ==========================================================================
   Event Listeners (Handling both Cap Lycée and 14 Days workflow)
   ========================================================================== */

document.addEventListener('keydown', e => { if (e.key === 'Escape' && PRINT_STATE) closePrint(); });
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  const d = +el.dataset.d;
  const cid = el.dataset.cid;
  const tab = el.dataset.tab;
  const chid = el.dataset.chid;
  const idx = +el.dataset.idx;

  switch (act) {
    // Top Navigation
    case 'nav-home': go({ s: 'home' }); break;
    case 'nav-matieres': go({ s: 'matieres' }); break;
    case 'nav-cours': go({ s: 'cours', cid: S.lastCourse || 'F1', tab: 'programme' }); break;
    case 'nav-exercer': go({ s: 'exercer' }); break;
    case 'nav-problemes': go({ s: 'problemes' }); break;
    case 'nav-reviser': go({ s: 'reviser' }); break;
    case 'nav-cahier': go({ s: 'cahier' }); break;
    case 'nav-recherche': go({ s: 'recherche' }); break;
    case 'nav-parent': setRole('parent'); break;

    // Discipline & Course Navigation
    case 'view-disc': go({ s: 'matiere', disc: el.dataset.disc }); break;
    case 'view-cours': go({ s: 'cours', cid: cid, tab: tab || 'programme' }); break;
    case 'cours-tab': go({ s: 'cours', cid: cid, tab: tab }); break;
    case 'cours-chap': go({ s: 'cours', cid: cid, tab: 'cours', ch: chid }); break;
    case 'filter-ex-disc': V.disc = el.dataset.d; render(); break;

    // Course Features
    case 'toggle-fav': {
      S.bookmarks = S.bookmarks || [];
      const i = S.bookmarks.indexOf(cid);
      if (i >= 0) S.bookmarks.splice(i, 1);
      else S.bookmarks.push(cid);
      persistLocal();
      render();
      break;
    }
    case 'comp-toggle': {
      S.comp[cid] = S.comp[cid] || {};
      const chk = el.checked;
      S.comp[cid][idx] = chk ? 1 : 0;
      if (chk) addXP(2);
      persistLocal();
      render();
      break;
    }
    case 'notion-cycle': {
      S.notions[cid] = S.notions[cid] || {};
      const cur = S.notions[cid][idx] || 0;
      const nxt = (cur + 1) % 4;
      S.notions[cid][idx] = nxt;
      if (nxt >= 2) addXP(1);
      persistLocal();
      render();
      break;
    }
    case 'listen-text': {
      speak(el.dataset.txt || '');
      break;
    }
    case 'mark-read': {
      S.read = S.read || {};
      if (S.read[chid]) delete S.read[chid];
      else { S.read[chid] = 1; addXP(5); }
      persistLocal();
      render();
      break;
    }

    // Chapter Quiz
    case 'chap-quiz-ans': {
      const qz = UI['cq_' + chid] || (UI['cq_' + chid] = { idx: 0, score: 0, done: false, sel: null });
      const seq = getSequence(V.cid);
      const ch = seq && seq.chapters ? seq.chapters.find(c => c.id === chid) : null;
      if (!ch || qz.sel !== null) break;
      const oidx = +el.dataset.oidx;
      qz.sel = oidx;
      const q = ch.quiz[qz.idx];
      if (oidx === q.a) { qz.score++; addXP(2); }
      render();
      break;
    }
    case 'chap-quiz-next': {
      const qz = UI['cq_' + chid];
      const seq = getSequence(V.cid);
      const ch = seq && seq.chapters ? seq.chapters.find(c => c.id === chid) : null;
      if (!ch || !qz) break;
      qz.sel = null;
      qz.idx++;
      if (qz.idx >= ch.quiz.length) {
        qz.done = true;
        S.cq = S.cq || {};
        S.cq[chid] = Math.max(S.cq[chid] || 0, qz.score / ch.quiz.length);
        recordSeq(V.cid, qz.score / ch.quiz.length);
        persistLocal();
      }
      render();
      break;
    }
    case 'chap-quiz-restart': {
      delete UI['cq_' + chid];
      render();
      break;
    }

    // Course Exercises
    case 'ex-pick': {
      const seq = getSequence(cid), ex = seq && seq.exercices[idx];
      if (!ex) break;
      S.ex[cid] = S.ex[cid] || {};
      if (S.ex[cid][idx] && S.ex[cid][idx].a !== undefined) break;
      const ok = el.dataset.v === ex.a;
      S.ex[cid][idx] = { r: ok ? 'ok' : 'ko', a: el.dataset.v, t: todayStr() };
      addXP(ok ? 5 : 1);
      recordSeq(cid, ok ? 1 : 0);
      UI['sol_' + cid + '_' + idx] = true;
      const srsKey = 'ex:' + cid + ':' + idx;
      S.srs[srsKey] = ok ? { box: 2, due: addDays(todayStr(), 3), seen: 1 } : { box: 1, due: todayStr(), seen: 1 };
      persistLocal();
      toast(ok ? 'Bonne réponse !' : 'Pas tout à fait : ajouté à tes révisions');
      render();
      break;
    }
    case 'fiche-open': go({ s: 'cours', cid: cid, tab: 'fiches', ch: chid }); break;
    case 'print': window.print(); break;
    case 'print-doc': openPrint(el.dataset.kind, cid, chid, el.dataset.v); break;
    case 'print-go': window.print(); break;
    case 'print-close': closePrint(); break;
    case 'nav-progression': go({ s: 'progression' }); break;
    case 'ex-hint': {
      UI['hint_' + cid + '_' + idx] = true;
      render();
      break;
    }
    case 'ex-show-sol': {
      UI['sol_' + cid + '_' + idx] = true;
      render();
      break;
    }
    case 'ex-rate': {
      const v = el.dataset.v;
      S.ex[cid] = S.ex[cid] || {};
      const first = !S.ex[cid][idx];
      S.ex[cid][idx] = { r: v, t: todayStr() };
      if (first) { addXP(v === 'ok' ? 5 : v === 'part' ? 3 : 1); recordSeq(cid, v === 'ok' ? 1 : v === 'part' ? 0.5 : 0); }

      // If marked 'ko' or 'part', schedule in Leitner SRS!
      const srsKey = 'ex:' + cid + ':' + idx;
      if (!S.srs[srsKey]) {
        S.srs[srsKey] = { box: v === 'ok' ? 2 : 1, due: v === 'ok' ? addDays(todayStr(), 3) : todayStr(), seen: 1 };
      } else if (v !== 'ok') {
        S.srs[srsKey].box = 1;
        S.srs[srsKey].due = todayStr();
      }
      persistLocal();
      toast(v === 'ok' ? 'Bravo !' : 'Ajouté à vos révisions du jour');
      render();
      break;
    }

    // Flashcards SRS Sessions (Course)
    case 'flash-session-start': {
      const seq = getSequence(cid);
      const allCards = (seq.cards || []).concat((S.cards || []).filter(c => c.cid === cid));
      const mode = el.dataset.mode;
      const today = todayStr();
      let q = allCards;
      if (mode === 'due') {
        q = allCards.filter((_, i) => S.srs['c:' + cid + ':' + i] && S.srs['c:' + cid + ':' + i].due <= today);
      }
      if (!q.length) { toast('Aucune carte due dans ce mode.'); break; }
      UI.flashSession = { cid: cid, queue: q, idx: 0, flipped: false };
      render();
      break;
    }
    case 'flash-flip': {
      if (UI.flashSession) {
        UI.flashSession.flipped = !UI.flashSession.flipped;
        render();
      }
      break;
    }
    case 'flash-rate': {
      if (!UI.flashSession) break;
      const sess = UI.flashSession;
      const rateVal = +el.dataset.v;
      const curCard = sess.queue[sess.idx];
      const seq = getSequence(sess.cid);
      const rawIdx = (seq.cards || []).indexOf(curCard);
      const k = 'c:' + sess.cid + ':' + (rawIdx >= 0 ? rawIdx : 0);

      const daysToAdd = rateVal === 3 ? 7 : rateVal === 2 ? 3 : 1;
      S.srs[k] = { box: rateVal, due: addDays(todayStr(), daysToAdd), seen: (S.srs[k] ? S.srs[k].seen || 0 : 0) + 1 };
      addXP(rateVal >= 2 ? 3 : 1);
      persistLocal();

      sess.idx++;
      sess.flipped = false;
      render();
      break;
    }
    case 'flash-session-end': {
      delete UI.flashSession;
      render();
      break;
    }

    // Global Flashcards Sessions
    case 'global-flash-start': {
      const mode = el.dataset.mode;
      const C = getCurriculum();
      const allCards = [];
      C.sequences.forEach(s => {
        (s.cards || []).forEach((c, i) => allCards.push(Object.assign({}, c, { k: 'c:' + s.id + ':' + i, title: s.title })));
      });
      (S.cards || []).forEach((c, i) => allCards.push(Object.assign({}, c, { k: 'cu:' + (c.id || i), title: 'Carte perso' })));
      const today = todayStr();
      let q = allCards;
      if (mode === 'due') {
        q = allCards.filter(c => S.srs[c.k] && S.srs[c.k].due <= today);
      } else {
        q = allCards.slice(0, 20);
      }
      if (!q.length) { toast('Aucune carte due.'); break; }
      UI.globalFlash = { queue: q, idx: 0, flipped: false };
      render();
      break;
    }
    case 'global-flash-flip': {
      if (UI.globalFlash) {
        UI.globalFlash.flipped = !UI.globalFlash.flipped;
        render();
      }
      break;
    }
    case 'global-flash-rate': {
      if (!UI.globalFlash) break;
      const sess = UI.globalFlash;
      const rateVal = +el.dataset.v;
      const cur = sess.queue[sess.idx];
      const daysToAdd = rateVal === 3 ? 7 : rateVal === 2 ? 3 : 1;
      S.srs[cur.k] = { box: rateVal, due: addDays(todayStr(), daysToAdd), seen: (S.srs[cur.k] ? S.srs[cur.k].seen || 0 : 0) + 1 };
      addXP(rateVal >= 2 ? 3 : 1);
      persistLocal();

      sess.idx++;
      sess.flipped = false;
      render();
      break;
    }
    case 'global-flash-end': {
      delete UI.globalFlash;
      render();
      break;
    }

    // Custom Cards
    case 'flash-add-card': {
      const qInput = document.getElementById('fc-q');
      const aInput = document.getElementById('fc-a');
      const qVal = qInput ? qInput.value.trim() : '';
      const aVal = aInput ? aInput.value.trim() : '';
      if (!qVal || !aVal) { toast('Remplissez le recto et le verso.'); break; }
      S.cards = S.cards || [];
      const newCard = { id: 'cu_' + Date.now(), cid: cid, q: qVal, a: aVal };
      S.cards.push(newCard);
      S.srs['cu:' + newCard.id] = { box: 1, due: todayStr(), seen: 0 };
      persistLocal();
      toast('Carte ajoutée à vos révisions !');
      render();
      break;
    }
    case 'flash-del-card': {
      const cardId = el.dataset.id;
      S.cards = (S.cards || []).filter(c => c.id !== cardId);
      delete S.srs['cu:' + cardId];
      persistLocal();
      render();
      break;
    }

    // Exam & Evaluation
    case 'exam-start': {
      UI['exam_' + cid] = true;
      render();
      break;
    }
    case 'exam-stop': {
      delete UI['exam_' + cid];
      addXP(10);
      toast('Épreuve terminée. Complétez la grille ci-dessous.');
      render();
      break;
    }
    case 'eval-save': {
      const tot = +el.dataset.tot || 14;
      S.eval[cid] = { score: tot, max: 20, date: todayStr() };
      addXP(15);
      persistLocal();
      toast('Évaluation enregistrée : ' + tot + ' / 20 !');
      render();
      break;
    }

    // 14 Days Planner & Legacy Actions
    case 'role': setRole(el.dataset.r); break;
    case 'home': go({ s: 'home' }); break;
    case 'phome': go({ s: 'phome' }); break;
    case 'psettings': go({ s: 'psettings' }); break;
    case 'day': go({ s: 'day', d: d }); break;
    case 'pday': go({ s: 'pday', d: d }); break;
    case 'task': go({ s: 'task', d: d, t: el.dataset.t }); break;
    case 'cours-done': case 'rev-done': case 'corr-done':
      setDone(d, el.dataset.t, true);
      toast('Étape terminée : une étoile !');
      go({ s: 'day', d: d });
      break;
    case 'hint': UI.hint[el.dataset.k] = 1; render(); break;
    case 'corr': UI.corr[el.dataset.k] = 1; render(); break;
    case 'rate': {
      const o = D(d), xk = d + ':' + el.dataset.k, had = o.x[xk];
      o.x[xk] = el.dataset.v;
      const s = el.dataset.k[0];
      if (!had && window.KNcm2) KNcm2.exo(d, s, el.dataset.v);
      if (SUBJ[s].data[d].exos.every((x, i) => o.x[d + ':' + s + '-' + i])) setDone(d, s + '-exos', true);
      saveD(d);
      render();
      break;
    }
    case 'pick': {
      const key = el.dataset.k, i = +el.dataset.i, v = +el.dataset.v, st = qState(d, key), qz = getQuiz(d, key);
      if (qz.mode === 'exam') { st.a[i] = v; saveD(d); render(); }
      else {
        if (st.ok[i] !== undefined) break;
        st.a[i] = v;
        st.ok[i] = checkAns(qz.qs[i], v) ? 1 : 0;
        if (window.KNcm2) KNcm2.quiz(d, key, st.ok[i]);
        afterQuiz(d, key);
        render();
      }
      break;
    }
    case 'num-check': {
      const key = el.dataset.k, i = +el.dataset.i, st = qState(d, key), qz = getQuiz(d, key);
      const inp = document.getElementById('qa-' + key + '-' + i);
      const v = inp ? inp.value.trim() : '';
      if (!v) { toast('Écris une réponse'); break; }
      st.a[i] = v;
      st.ok[i] = checkAns(qz.qs[i], v) ? 1 : 0;
      if (window.KNcm2) KNcm2.quiz(d, key, st.ok[i]);
      afterQuiz(d, key);
      render();
      break;
    }
    case 'exam-submit': {
      const key = el.dataset.k, st = qState(d, key), qz = getQuiz(d, key);
      qz.qs.forEach((q, i) => {
        st.ok[i] = checkAns(q, st.a[i]) ? 1 : 0;
        if (window.KNcm2) KNcm2.quiz(d, key, st.ok[i]);
      });
      st.done = Date.now();
      setDone(d, key, true);
      saveD(d);
      render();
      break;
    }
    case 'listen': speak(DICTEE[d].phrases[+el.dataset.i], +el.dataset.r); break;
    case 'dic-check': {
      const o = D(d);
      const ta = document.getElementById('dic');
      const txt = (ta ? ta.value : (o.dic && o.dic.text)) || '';
      if (!txt.trim()) { toast('Écris d’abord ta dictée'); break; }
      const r = dicteeCheck(d, txt);
      if (window.KNcm2) KNcm2.dictee(r.err, r.n);
      o.dic = Object.assign(o.dic || {}, { text: txt, done: Date.now(), err: r.err, n: r.n });
      setDone(d, 'dictee', true);
      saveD(d);
      render();
      break;
    }
    case 'dic-reopen': {
      const o = D(d);
      if (o.dic) o.dic.done = 0;
      setDone(d, 'dictee', false);
      saveD(d);
      render();
      break;
    }
    case 'redac-done': setDone(d, 'f-redac', true); toast('Texte rendu'); go({ s: 'day', d: d }); break;
    case 'redac-reopen': setDone(d, 'f-redac', false); render(); break;
    case 'lecture-done': setDone(d, 'lecture', true); toast('Lecture enregistrée'); go({ s: 'day', d: d }); break;
    case 'mood': { D(d).mood = +el.dataset.v; saveD(d); render(); break; }
    case 'bilan-send': {
      const o = D(d);
      o.sub = Date.now();
      setDone(d, 'bilan', true);
      saveD(d);
      toast('Bilan envoyé à tes parents');
      go({ s: 'day', d: d });
      break;
    }
    case 'p-valid': case 'p-unvalid': {
      const k = dayKey(d);
      S.parent[k] = S.parent[k] || {};
      S.parent[k].valid = act === 'p-valid' ? Date.now() : 0;
      touch('parent/' + k);
      render();
      break;
    }
  }
});

/* Input event listener */
document.addEventListener('input', e => {
  const el = e.target;
  const k = el.dataset && el.dataset.in;
  if (!k) return;
  const d = +el.dataset.d, v = el.value;

  if (k === 'search-q') { V.q = v; render(); return; }
  if (k === 'exans') {
    const cid = el.dataset.cid, idx = +el.dataset.idx;
    S.ex[cid] = S.ex[cid] || {};
    S.ex[cid][idx] = S.ex[cid][idx] || {};
    S.ex[cid][idx].a = v;
    persistLocal();
    return;
  }
  if (k === 'evalscore') {
    const cid = el.dataset.cid, idx = +el.dataset.idx;
    S.eval[cid] = S.eval[cid] || { scores: [] };
    S.eval[cid].scores = S.eval[cid].scores || [];
    S.eval[cid].scores[idx] = parseFloat(v) || 0;
    persistLocal();
    return;
  }

  // 14 Days Planner Inputs
  if (k === 'qa') { qState(d, el.dataset.k).a[+el.dataset.i] = v; saveD(d); return; }
  if (k === 'dic') { const o = D(d); o.dic = o.dic || {}; o.dic.text = v; saveD(d); return; }
  if (k === 'redac' || k === 'book' || k === 'learned' || k === 'hard') { D(d)[k] = v; saveD(d); return; }
  if (k === 'pages') { D(d).pages = v === '' ? '' : +v; saveD(d); return; }
  if (k === 'pcomment' || k === 'pgrade') {
    const key = dayKey(d);
    S.parent[key] = S.parent[key] || {};
    if (k === 'pcomment') S.parent[key].comment = v;
    else S.parent[key].grade = v === '' ? null : +v;
    touch('parent/' + key);
    return;
  }
  if (k === 'sname') { S.cfg.name = v; touch('config/main'); return; }
  if (k === 'sstart') { if (v) { S.cfg.start = v; touch('config/main'); } return; }
  if (k === 'sreward') { S.cfg.reward = v; touch('config/main'); return; }
  if (k === 'sgoal') { S.cfg.goal = v === '' ? 100 : +v; touch('config/main'); return; }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.dataset && e.target.dataset.in === 'qa') {
    const b = e.target.parentElement.querySelector('[data-act="num-check"]');
    if (b) b.click();
  }
});

document.addEventListener('focusout', () => {
  setTimeout(() => {
    if (UI.pendingRender) {
      const a = document.activeElement;
      if (!(a && app().contains(a) && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA'))) {
        UI.pendingRender = false;
        render();
      }
    }
  }, 50);
});

/* Initialize & Compatibility Expose */
if (!S.cfg.start) { S.cfg.start = todayStr(); persistLocal(); }
if (!APP.cahier) role = 'eleve';
V = { s: role === 'parent' ? 'phome' : 'home' };
render();
initDb();
if (window.KNcm2) KNcm2.init();
if (KNREC) KNREC.init();

window.__cahier = {
  rec: () => KNREC ? KNREC.record() : window.KNcm2 ? KNcm2.record() : null,
  APP,
  S,
  tasksFor,
  getQuiz,
  checkAns,
  EVAL,
  SUBJ,
  render,
  go,
  setRole,
  todayIdx,
  progress,
  genMental,
  dicteeCheck,
  DICTEE
};

})();
