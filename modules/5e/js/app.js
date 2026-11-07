/* ===================== APPLICATION CAP 5e ===================== */
const CORE = ['FR', 'MA', 'PH', 'CH'];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const $ = id => document.getElementById(id);
const LS = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};

function normalizeAnswer(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

function countWords(str) {
  const trimmed = String(str || '').trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

/* ---------- shared state (synced) ---------- */
const blank = () => ({
  rev: 0,
  points: 0,
  badges: [],
  timeLogs: {},
  exerciseProgress: {},
  quizScores: {},
  journals: {},
  writings: {},
  parentData: {},
  spacedQueue: [],
  pinHash: null,
  darkMode: false,
  fontSize: 16
});
let S = blank();
const KEY = 'cap5e_state_v2';
try {
  const raw = LS.get(KEY);
  if (raw) S = Object.assign(blank(), JSON.parse(raw));
} catch (e) {}

/* ---------- per-device UI state ---------- */
const UI = {
  tab: 'seance',
  day: 1,
  subj: 'FR',
  coursSubj: 'FR',
  report: 'all',
  unlocked: false,
  drafts: {},
  open: {},
  quiz: {},
  dict: {},
  pinErr: '',
  pinMode: '',
  toast: '',
  bankSubj: 'ALL',
  bankDiff: 'ALL',
  bankQuery: ''
};
try {
  const u = JSON.parse(LS.get('cap5e_ui') || '{}');
  if (u.day) UI.day = u.day;
  if (u.subj) UI.subj = u.subj;
  if (u.tab && u.tab !== 'parent') UI.tab = u.tab;
} catch (e) {}
const saveUI = () => LS.set('cap5e_ui', JSON.stringify({ day: UI.day, subj: UI.subj, tab: UI.tab }));

/* ---------- persistence & cloud sync ---------- */
let dbDoc = null, userCap = null, syncState = 'local', writing = false, dirty = false, flushTimer = null, deferred = false;
function setSync(s) {
  syncState = s;
  const el = $('sync');
  if (el) {
    el.className = 'sync ' + (s === 'ok' ? 'ok' : 'local');
    el.textContent = ({ ok: 'Synchronisé', saving: 'Enregistrement…', local: 'Cet appareil seulement' })[s];
  }
}
function save() {
  S.rev = (S.rev || 0) + 1;
  LS.set(KEY, JSON.stringify(S));
  if (!dbDoc) return;
  dirty = true;
  setSync('saving');
  clearTimeout(flushTimer);
  flushTimer = setTimeout(flush, 700);
}
async function flush() {
  if (!dbDoc || writing || !dirty) return;
  writing = true; dirty = false;
  try {
    await dbDoc.set({ s: S });
    setSync(dirty ? 'saving' : 'ok');
  } catch (e) {
    setSync('local');
  }
  writing = false;
  if (dirty) flush();
}
function mergeRemote(remote) {
  if (!remote || (remote.rev || 0) <= (S.rev || 0)) return;
  S = Object.assign(blank(), remote);
  LS.set(KEY, JSON.stringify(S));
  const a = document.activeElement;
  if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName)) { deferred = true; return; }
  render();
}
document.addEventListener('focusout', () => { if (deferred) { deferred = false; setTimeout(render, 50); } });

async function initCloud() {
  try {
    if (!window.claude?.use) return;
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    userCap = user;
    if (!db) return;
    dbDoc = db.doc('progress/main');
    setSync('ok');
    dbDoc.onSnapshot(snap => {
      if (snap.exists) {
        const d = snap.data();
        if (d && d.s) mergeRemote(d.s);
        setSync('ok');
      } else if (S.rev > 0) { dirty = true; flush(); }
      else setSync('ok');
    }, () => { dbDoc = null; setSync('local'); });
  } catch (e) { dbDoc = null; setSync('local'); }
}

/* ---------- helpers & gamification ---------- */
const plan = d => DAYS_PLAN[d - 1];
const target = (d, s) => plan(d).isWeekend ? SUBJECTS[s].weekendMin : SUBJECTS[s].targetMin;
const dayLog = d => (S.timeLogs[d] = S.timeLogs[d] || {});
const exs = (s, d) => RAW_EXERCISES.filter(e => e.subj === s && (d == null || e.day === d));

function award(pts, badge) {
  S.points += pts;
  const add = b => { if (!S.badges.includes(b)) { S.badges.push(b); toast('Nouveau badge : ' + b); } };
  if (badge) add(badge);
  if (S.points >= 100) add('Explorateur du Gauteng');
  if (S.points >= 300) add('Maître des 4 matières');
  if (S.points >= 600) add('Champion Cap 5e');
  updateGamification();
}

function updateGamification() {
  const hp = $('hdr-pts');
  if (hp) hp.textContent = S.points;
  const hb = $('hdr-badges');
  if (hb) hb.textContent = `${S.badges.length} badge${S.badges.length > 1 ? 's' : ''}`;
  const gbar = $('gamification-bar');
  if (gbar) gbar.innerHTML = `⭐ <strong>${S.points}</strong> pts | 🏅 <span>${S.badges.length} badge${S.badges.length > 1 ? 's' : ''}</span>`;
}

let toastTimer;
function toast(msg) {
  UI.toast = msg;
  const el = $('toast');
  if (el) { el.textContent = msg; el.hidden = false; }
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { const t = $('toast'); if (t) t.hidden = true; }, 2800);
}

function compStatus(id) {
  const list = RAW_EXERCISES.filter(e => e.comp === id);
  let att = 0, ok = 0;
  list.forEach(e => { const p = S.exerciseProgress[e.id]; if (p) { att++; if (p.status === 'correct') ok++; } });
  if (!att) return { code: 'NT', label: 'Pas encore testé', pct: 0, att, total: list.length };
  const pct = Math.round(ok / att * 100);
  if (pct >= 90 && att >= 2) return { code: 'MA', label: 'Maîtrisé', pct, att, total: list.length };
  if (pct >= 70) return { code: 'AC', label: 'Acquis', pct, att, total: list.length };
  if (pct >= 40) return { code: 'EC', label: 'En cours', pct, att, total: list.length };
  return { code: 'NA', label: 'Non acquis', pct, att, total: list.length };
}

/* Note /20 : 60 % exercices pondérés par niveau + 40 % quiz */
function grade(subj, d1 = 1, d2 = 14) {
  let tw = 0, ew = 0, att = 0;
  exs(subj).filter(e => e.day >= d1 && e.day <= d2).forEach(e => {
    const p = S.exerciseProgress[e.id];
    if (p) { att++; tw += e.level; if (p.status === 'correct') ew += e.level; }
  });
  let qe = 0, qt = 0;
  Object.entries(S.quizScores).forEach(([k, v]) => {
    const [d, s] = k.split('_');
    if (s === subj && +d >= d1 && +d <= d2) { qe += v.score; qt += v.total; }
  });
  if (!att && !qt) return null;
  const er = att ? ew / tw : 0, qr = qt ? qe / qt : er;
  const r = att && qt ? er * .6 + qr * .4 : (att ? er : qr);
  return Math.round(r * 200) / 10;
}

function average(d1 = 1, d2 = 14) {
  let sum = 0, w = 0;
  CORE.forEach(s => {
    const g = grade(s, d1, d2);
    if (g != null) { sum += g * SUBJECTS[s].coeff; w += SUBJECTS[s].coeff; }
  });
  return w ? Math.round(sum / w * 10) / 10 : null;
}
const fmt = g => g == null ? '–' : String(g).replace('.', ',');
function dayDone(d) {
  const l = RAW_EXERCISES.filter(e => e.day === d);
  return l.filter(e => S.exerciseProgress[e.id]?.status === 'correct').length >= Math.ceil(l.length * .75);
}
const minutes = (s, d1 = 1, d2 = 14) => {
  let m = 0;
  for (let d = d1; d <= d2; d++) m += (S.timeLogs[d]?.[s] || 0);
  return m;
};

/* ---------- timers & pause ---------- */
let tInt = null, tSec = 0, tSubj = null, tDay = null;
function timerToggle() {
  if (tInt) { stopTimer(); return; }
  tSubj = UI.subj; tDay = UI.day; tSec = 0;
  tInt = setInterval(() => {
    tSec++;
    const c = $('clock');
    if (c) c.textContent = clock(tSec);
  }, 1000);
  render();
}
function stopTimer() {
  if (!tInt) return;
  clearInterval(tInt); tInt = null;
  const m = Math.round(tSec / 60);
  if (m > 0) {
    dayLog(tDay)[tSubj] = (dayLog(tDay)[tSubj] || 0) + m;
    save();
    if (window.KN5e) KN5e.time(m);
    toast(m + ' min ajoutées');
  }
  tSec = 0; render();
}
function addManualMinutes(m) {
  dayLog(UI.day)[UI.subj] = (dayLog(UI.day)[UI.subj] || 0) + m;
  save();
  if (window.KN5e) KN5e.time(m);
  toast(`+${m} min sur cahier ajoutées à ${SUBJECTS[UI.subj].name}`);
  render();
}
const clock = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');

let breakInterval = null, breakSeconds = 0;
function startBreakTimer() {
  if (breakInterval) clearInterval(breakInterval);
  breakSeconds = 15 * 60;
  const updateStatus = () => {
    const statusEl = $('break-status');
    const m = Math.floor(breakSeconds / 60);
    const s = String(breakSeconds % 60).padStart(2, '0');
    if (statusEl) statusEl.textContent = `☕ Pause active : ${m}m ${s}s restantes`;
    if (breakSeconds <= 0) {
      clearInterval(breakInterval);
      breakInterval = null;
      if (statusEl) statusEl.textContent = `✅ Pause de 15 min terminée ! Prêt pour la suite.`;
      toast('☕ Pause terminée !');
    }
  };
  updateStatus();
  breakInterval = setInterval(() => {
    breakSeconds--;
    updateStatus();
  }, 1000);
}

/* ---------- daily balance pie chart ---------- */
function renderBalanceWidget() {
  const canvas = $('balance-pie-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const d = UI.day;
  const log = dayLog(d);
  const dayPlan = plan(d);
  const targetTotal = dayPlan.isWeekend ? 150 : 210;

  const subjs = ['FR', 'MA', 'PH', 'CH', 'QZ'];
  const totalSpent = subjs.reduce((sum, s) => sum + (log[s] || 0), 0);
  const totEl = $('total-day-time');
  if (totEl) totEl.textContent = `${totalSpent} / ${targetTotal} min`;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const cx = 110, cy = 110, r = 85;

  if (totalSpent === 0) {
    let startAngle = -Math.PI / 2;
    subjs.forEach(s => {
      const t = dayPlan.isWeekend ? SUBJECTS[s].weekendMin : SUBJECTS[s].targetMin;
      const slice = (t / targetTotal) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, startAngle, startAngle + slice);
      ctx.closePath();
      ctx.fillStyle = SUBJECTS[s].light || '#dbeafe';
      ctx.fill();
      ctx.strokeStyle = SUBJECTS[s].color || '#2563eb';
      ctx.lineWidth = 1;
      ctx.stroke();
      startAngle += slice;
    });
  } else {
    let startAngle = -Math.PI / 2;
    subjs.forEach(s => {
      const val = log[s] || 0;
      if (val <= 0) return;
      const slice = (val / totalSpent) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, startAngle, startAngle + slice);
      ctx.closePath();
      ctx.fillStyle = SUBJECTS[s].color || '#2563eb';
      ctx.fill();
      startAngle += slice;
    });
  }

  const legendEl = $('balance-legend');
  if (legendEl) {
    legendEl.innerHTML = subjs.map(s => {
      const t = dayPlan.isWeekend ? SUBJECTS[s].weekendMin : SUBJECTS[s].targetMin;
      const done = log[s] || 0;
      return `<div style="display:flex;justify-content:space-between;margin-bottom:2px">
        <span><strong style="color:${SUBJECTS[s].color}">■</strong> ${SUBJECTS[s].name}</span>
        <span><strong>${done}</strong> / ${t} min</span>
      </div>`;
    }).join('');
  }

  const alertEl = $('balance-alert');
  if (alertEl) {
    const neglected = [];
    CORE.forEach(s => {
      const doneToday = log[s] || 0;
      const targetToday = dayPlan.isWeekend ? SUBJECTS[s].weekendMin : SUBJECTS[s].targetMin;
      if (totalSpent >= 90 && doneToday < targetToday * 0.3) {
        neglected.push(SUBJECTS[s].name);
      }
    });
    if (neglected.length > 0) {
      alertEl.innerHTML = `<div class="memo" style="margin:0;padding:6px 8px;font-size:0.8rem;background:var(--warn-bg);color:var(--warn)">
        ⚠️ Pense à équilibrer ta journée : consacre du temps à <strong>${neglected.join(', ')}</strong> !
      </div>`;
    } else {
      alertEl.innerHTML = '';
    }
  }
}

/* ---------- offline JSON import / export ---------- */
function exportDataJSON() {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(S, null, 2));
  const a = document.createElement('a');
  a.setAttribute('href', dataStr);
  a.setAttribute('download', `sauvegarde_revision_5e_T1_jour${UI.day}.json`);
  document.body.appendChild(a);
  a.click();
  a.remove();
  toast('Sauvegarde JSON téléchargée');
}

function importDataJSON(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const imported = JSON.parse(e.target.result);
      S = Object.assign(blank(), imported);
      save();
      render();
      toast('✅ Progression importée avec succès !');
    } catch (err) {
      toast('❌ Fichier JSON invalide.');
    }
  };
  reader.readAsText(file);
}

function adjustFontSize(delta) {
  const cur = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const next = Math.max(12, Math.min(22, cur + delta * 2));
  document.documentElement.style.fontSize = next + 'px';
  S.fontSize = next;
  save();
}

function toggleDarkMode() {
  const r = document.documentElement;
  const dark = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
  r.dataset.theme = dark ? 'light' : 'dark';
  S.darkMode = !dark;
  save();
  LS.set('cap5e_theme', r.dataset.theme);
}

/* ==========================================================================
   ATELIERS ET SIMULATEURS INTERACTIFS (FR, MA, PH, CH)
   ========================================================================== */

/* 1. ATELIER FRANÇAIS : DICTÉE AUDIO, ÉCRITURE GUIDÉE, ENREGISTREUR VOCAL */
let speakToken = 0;
function frVoice() {
  try {
    const v = speechSynthesis.getVoices();
    return v.find(x => /^fr[-_]FR/i.test(x.lang)) || v.find(x => /^fr/i.test(x.lang)) || null;
  } catch (e) { return null; }
}
function stopSpeak() {
  speakToken++;
  try { speechSynthesis.cancel(); } catch (e) {}
}
function speakDictation(day, rate = 0.75) {
  if (!('speechSynthesis' in window)) { toast('Lecture audio indisponible ici'); return; }
  stopSpeak();
  const text = plan(day).FR.dictation;
  if (!text) return;
  const my = speakToken, voice = frVoice();
  const parts = text.split(/(?<=[.!?;:,])\s+/).filter(Boolean);
  const next = i => {
    if (my !== speakToken || i >= parts.length) return;
    const u = new SpeechSynthesisUtterance(parts[i]);
    u.lang = 'fr-FR'; if (voice) u.voice = voice; u.rate = rate; u.pitch = 1;
    u.onend = () => setTimeout(() => next(i + 1), rate < 0.6 ? 2200 : 1500);
    speechSynthesis.speak(u);
  };
  next(0);
}

function checkDictation(day) {
  const targetText = plan(day).FR.dictation;
  const key = `${day}_FR_dict`;
  const inp = $(`dict_${day}`) || $('fr-dict-input');
  const userText = (inp ? inp.value : (UI.drafts[key] || '')).trim();
  if (!userText) { toast('Écris d’abord la dictée avant de corriger'); return; }

  const ok = normalizeAnswer(userText) === normalizeAnswer(targetText);
  const pct = Math.round(KN.marking.mark({ type: 'dictation', text: targetText }, userText).score * 100);
  const first = !S.writings[key];
  S.writings[key] = { text: userText, pct, ok };
  UI.dict[key] = true;

  if (window.KN5e) KN5e.attempt(plan(day).FR.comp, pct / 100, { difficulty: 2 });
  if (first) award(ok ? 15 : (pct >= 80 ? 8 : 4), ok ? 'Zéro Faute en Dictée' : null);
  save();
  render();
}

function saveWriting(day) {
  const key = `${day}_FR_writ`;
  const inp = $('fr-writ-input');
  if (!inp) return;
  const text = inp.value;
  S.writings[key] = text;
  const wc = countWords(text);
  const wcEl = $('fr-word-count');
  if (wcEl) wcEl.textContent = `Nombre de mots : ${wc}`;
  save();
}

let mediaRecorder = null, audioChunks = [];
async function startAudioRecording() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);
    audioChunks = [];
    mediaRecorder.ondataavailable = e => audioChunks.push(e.data);
    mediaRecorder.onstop = () => {
      const blob = new Blob(audioChunks, { type: 'audio/webm' });
      const url = URL.createObjectURL(blob);
      const player = $('oral-audio-player');
      if (player) {
        player.src = url;
        player.style.display = 'inline-block';
      }
      award(10, 'Orateur Expressif');
      toast('🎙️ Enregistrement sauvegardé !');
    };
    mediaRecorder.start();
    const btnStart = $('btn-rec-start'); if (btnStart) btnStart.disabled = true;
    const btnStop = $('btn-rec-stop'); if (btnStop) btnStop.disabled = false;
  } catch (err) {
    toast('Microphone non disponible ou refusé');
  }
}
function stopAudioRecording() {
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop();
    const btnStart = $('btn-rec-start'); if (btnStart) btnStart.disabled = false;
    const btnStop = $('btn-rec-stop'); if (btnStop) btnStop.disabled = true;
  }
}

/* 2. ATELIER MATHÉMATIQUES : GÉOMÉTRIE DYNAMIQUE & SYMÉTRIE CENTRALE O(0,0) */
let mathPoints = [];
function initMathCanvas() {
  const canvas = $('math-geo-canvas');
  if (!canvas) return;
  drawMathGrid();
  canvas.onclick = e => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    const step = 20;
    const gx = Math.round((x - canvas.width / 2) / step);
    const gy = Math.round((canvas.height / 2 - y) / step);
    mathPoints.push({ gx, gy });
    drawMathGrid();
    const info = $('math-canvas-coords');
    if (info) {
      info.innerHTML = `Point placé : <strong>M(${gx} ; ${gy})</strong> ➔ Symétrique par rapport à O(0;0) : <strong>M'(${-gx} ; ${-gy})</strong> (O est le milieu de [MM'])`;
    }
  };
}
function clearMathCanvas() {
  mathPoints = [];
  drawMathGrid();
  const info = $('math-canvas-coords');
  if (info) info.innerHTML = 'Clique sur la grille pour placer des sommets et construire un polygone symétrique.';
}
function drawMathGrid() {
  const canvas = $('math-geo-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height, step = 20;
  const ox = w / 2, oy = h / 2;
  ctx.clearRect(0, 0, w, h);

  // Quadrillage
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += step) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = 0; y <= h; y += step) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }

  // Axes
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(w, oy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(ox, 0); ctx.lineTo(ox, h); ctx.stroke();

  // Centre O
  ctx.fillStyle = '#dc2626';
  ctx.beginPath(); ctx.arc(ox, oy, 5, 0, Math.PI * 2); ctx.fill();
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('O (0;0)', ox + 6, oy - 6);

  // Points M et M'
  mathPoints.forEach((pt, idx) => {
    const mx = ox + pt.gx * step;
    const my = oy - pt.gy * step;
    const sx = ox - pt.gx * step;
    const sy = oy + pt.gy * step;

    // Segment [MM'] passant par O en pointillés
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#94a3b8';
    ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(sx, sy); ctx.stroke();
    ctx.setLineDash([]);

    // Point M (bleu)
    ctx.fillStyle = '#2563eb';
    ctx.beginPath(); ctx.arc(mx, my, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillText(`M${idx + 1}`, mx + 6, my - 5);

    // Point M' (vert)
    ctx.fillStyle = '#059669';
    ctx.beginPath(); ctx.arc(sx, sy, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillText(`M'${idx + 1}`, sx + 6, sy - 5);
  });

  // Polygone
  if (mathPoints.length >= 2) {
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 2;
    ctx.beginPath();
    mathPoints.forEach((pt, i) => {
      const x = ox + pt.gx * step, y = oy - pt.gy * step;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath(); ctx.stroke();

    ctx.strokeStyle = '#059669';
    ctx.beginPath();
    mathPoints.forEach((pt, i) => {
      const x = ox - pt.gx * step, y = oy + pt.gy * step;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath(); ctx.stroke();
  }
}

/* 3. ATELIER PHYSIQUE : ÉPROUVETTE GRADUÉE & BALANCE ÉLECTRONIQUE (TARE) */
let phHasSolid = false;
let balState = { hasBeaker: false, tareOffset: 0, waterMass: 0 };
function initPhysicsSimulator() {
  phHasSolid = false;
  balState = { hasBeaker: false, tareOffset: 0, waterMass: 0 };
  updatePhysicsSimulator();
}
function toggleSolidInCylinder() {
  phHasSolid = !phHasSolid;
  const btn = $('btn-ph-solid');
  if (btn) btn.textContent = phHasSolid ? '🪨 Retirer le caillou (-18 cm³)' : '🪨 Plonger le caillou (+18 cm³)';
  updatePhysicsSimulator();
}
function updatePhysicsSimulator() {
  const slider = $('ph-v1-slider');
  const canvas = $('ph-cyl-canvas');
  if (!slider || !canvas) return;
  const v1 = parseInt(slider.value, 10);
  const v1Val = $('ph-v1-val');
  if (v1Val) v1Val.textContent = v1;
  const totalV = phHasSolid ? v1 + 18 : v1;

  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const cx = 75, topY = 20, botY = 195, w = 70;
  const heightPerMl = (botY - topY) / 100;
  const waterTopY = botY - totalV * heightPerMl;

  // Eau + ménisque
  ctx.fillStyle = '#93c5fd';
  ctx.fillRect(cx, waterTopY, w, botY - waterTopY);
  ctx.beginPath();
  ctx.moveTo(cx, waterTopY - 4);
  ctx.quadraticCurveTo(cx + w / 2, waterTopY + 4, cx + w, waterTopY - 4);
  ctx.lineTo(cx + w, waterTopY + 5);
  ctx.lineTo(cx, waterTopY + 5);
  ctx.closePath();
  ctx.fill();

  // Caillou au fond
  if (phHasSolid) {
    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.ellipse(cx + w / 2, botY - 12, 18, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Éprouvette & graduations
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, topY); ctx.lineTo(cx, botY); ctx.lineTo(cx + w, botY); ctx.lineTo(cx + w, topY);
  ctx.stroke();

  ctx.font = '11px sans-serif';
  ctx.fillStyle = '#1e293b';
  for (let v = 10; v <= 100; v += 10) {
    const y = botY - v * heightPerMl;
    ctx.beginPath(); ctx.moveTo(cx, y); ctx.lineTo(cx + 12, y); ctx.stroke();
    ctx.fillText(`${v}`, cx - 24, y + 4);
  }

  // Visée au bas du ménisque
  ctx.setLineDash([4, 3]);
  ctx.strokeStyle = '#dc2626';
  ctx.beginPath(); ctx.moveTo(cx, waterTopY); ctx.lineTo(cx + w + 65, waterTopY); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#dc2626';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText(`👁️ ${totalV} mL`, cx + w + 10, waterTopY - 4);
}
function simBalanceAction(action) {
  if (action === 'beaker') balState.hasBeaker = true;
  if (action === 'tare') balState.tareOffset = (balState.hasBeaker ? 80 : 0) + balState.waterMass;
  if (action === 'water') {
    if (!balState.hasBeaker) {
      toast('⚠️ Sécurité labo : pose d’abord le bécher sur la balance avant de verser l’eau !');
      return;
    }
    balState.waterMass = 120;
  }
  if (action === 'reset') balState = { hasBeaker: false, tareOffset: 0, waterMass: 0 };

  const rawMass = (balState.hasBeaker ? 80 : 0) + balState.waterMass;
  const displayed = rawMass - balState.tareOffset;
  const screen = $('ph-balance-screen');
  if (screen) screen.textContent = `${displayed.toFixed(1)} g`;
}

/* 4. ATELIER CHIMIE : MODÉLISATEUR PARTICULAIRE DE L'EAU (16 PARTICULES) */
function drawParticleModel(mode) {
  const canvas = $('ch-particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const caption = $('ch-particle-caption');

  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.strokeRect(140, 20, 200, 160);

  let coords = [];
  if (mode === 'SOLID') {
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        coords.push({ x: 205 + c * 22, y: 105 + r * 22 });
      }
    }
    if (caption) caption.textContent = 'État SOLIDE : 16 particules très proches (compact) et alignées régulièrement (ordonné). Forme propre.';
  } else if (mode === 'LIQUID') {
    const offsets = [
      [155, 168], [178, 166], [201, 169], [224, 167], [247, 168], [270, 166], [295, 168], [320, 167],
      [165, 146], [190, 148], [215, 145], [240, 147], [265, 146], [290, 148], [312, 146], [230, 128]
    ];
    coords = offsets.map(p => ({ x: p[0], y: p[1] }));
    if (caption) caption.textContent = 'État LIQUIDE : 16 particules proches (compact) mais désordonnées. Surface libre plane et horizontale.';
  } else {
    const gasPos = [
      [158, 42], [210, 35], [285, 48], [322, 38],
      [175, 82], [240, 75], [305, 88], [155, 125],
      [200, 118], [265, 115], [320, 130], [168, 162],
      [222, 155], [275, 165], [315, 160], [245, 42]
    ];
    coords = gasPos.map(p => ({ x: p[0], y: p[1] }));
    if (caption) caption.textContent = 'État GAZEUX : 16 particules très éloignées (dispersé) et agitées en tous sens (désordonné). Occupent tout le volume.';
  }

  coords.forEach(p => {
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });
}

/* ==========================================================================
   EXERCICES, QUIZ ET DICTÉES
   ========================================================================== */

function checkExercise(id) {
  const ex = RAW_EXERCISES.find(e => e.id === id);
  if (!ex) return;
  const inp = $(`in_${id}`) || $(`input_${id}`);
  const val = inp ? inp.value : (UI.drafts[id] || '');
  if (!KN.marking.normalise(val)) return;

  const act = KN_ACT[id];
  const ok = act ? KN.marking.mark(act, val).correct : (normalizeAnswer(val) === normalizeAnswer(ex.answer));
  const prev = S.exerciseProgress[id];
  const first = !prev || prev.status !== 'correct';
  S.exerciseProgress[id] = { status: ok ? 'correct' : 'wrong', attempts: (prev?.attempts || 0) + 1, userAns: val, lastDay: UI.day };

  if (ok) {
    if (first) award(ex.level * 2);
    S.spacedQueue = S.spacedQueue.filter(q => q.exId !== id);
  } else if (!S.spacedQueue.some(q => q.exId === id)) {
    S.spacedQueue.push({ exId: id, dueDay: Math.min(14, UI.day + 2) });
  }
  save();
  if (act && window.KN5e) KN5e.attempt(ex.comp, ok ? 1 : 0, { difficulty: ex.level, itemId: act.id });

  const card = $(`ex_${id}`) || $(`card_${id}`);
  if (card) card.outerHTML = exerciseCard(ex);
  updateGamification();
  const nextInp = $(`in_${id}`) || $(`input_${id}`);
  if (nextInp && !ok) nextInp.focus();
}

function exerciseCard(ex, review) {
  const p = S.exerciseProgress[ex.id];
  const stars = ['', '★ Découverte', '★★ Entraînement', '★★★ Défi'][ex.level];
  const starClass = ['', 'badge-star1', 'badge-star2', 'badge-star3'][ex.level];
  const open = UI.open[ex.id];
  const cls = p ? (p.status === 'correct' ? 'is-ok' : 'is-bad') : '';
  const statusBadge = p
    ? (p.status === 'correct'
      ? `<span class="badge badge-star1">✅ Réussi (${esc(p.userAns)})</span>`
      : `<span class="badge badge-star3">❌ À retravailler</span>`)
    : `<span class="tag">Non commencé</span>`;

  return `<article class="card ex ${cls}" id="ex_${ex.id}">
    <div class="exh">
      <span class="badge ${starClass}">${stars}</span>
      <span class="tag">⏱️ ~${ex.time} min</span>
      <span class="tag">${esc(ex.type)}</span>
      ${review ? '<span class="tag" style="background:var(--warn-bg);color:var(--warn)">🔁 Répétition espacée</span>' : ''}
      <div style="margin-left:auto">${statusBadge}</div>
    </div>
    <div class="q">${esc(ex.prompt)}</div>
    <div class="ans no-print">
      <input id="in_${ex.id}" data-draft="${ex.id}" autocomplete="off" autocapitalize="off" placeholder="Ta réponse..." value="${esc(UI.drafts[ex.id] ?? (p?.userAns || ''))}" aria-label="Réponse à ${esc(ex.id)}">
      <button class="btn sc" data-act="check" data-id="${ex.id}">✔️ Vérifier</button>
      <button class="btn alt" data-act="sol" data-id="${ex.id}">💡 ${open ? 'Masquer' : 'Corrigé pas à pas'}</button>
    </div>
    ${p ? `<div class="fb ${p.status === 'correct' ? 'ok' : 'bad'}" role="status">${p.status === 'correct' ? '🎉 Bonne réponse !' + (p.attempts > 1 ? ' (essai ' + p.attempts + ')' : '') : '❌ Pas tout à fait. Relis l’énoncé et réessaie, ou consulte la solution.'}</div>` : ''}
    ${open ? `<div class="sol"><strong>✅ Réponse attendue :</strong> <code>${esc(ex.answer)}</code><br><strong>📘 Explication :</strong> ${esc(ex.solution)}${ex.trap ? `<br><em>⚠️ Piège à éviter : ${esc(ex.trap)}</em>` : ''}</div>` : ''}
  </article>`;
}

/* ---------- quizzes ---------- */
function quizFor(day, subj) { return subj === 'QZ' ? getTransversalQuizForDay(day) : getMiniQuizForDayAndSubj(day, subj); }
function quizBlock(day, subj) {
  const key = day + '_' + subj, qs = quizFor(day, subj);
  const run = UI.quiz[key], saved = S.quizScores[key];
  if (!qs.length) return '';
  const title = subj === 'QZ' ? '🎯 Quiz transversal du jour (8 questions)' : '3️⃣ Mini-évaluation de fin de séance (10 min)';
  if (!run) {
    return `<section class="card edge"><h2>${title}</h2>
      ${saved ? `<p><span class="score">${saved.score}/${saved.total}</span> <span class="muted">dernier résultat enregistré</span></p>` : `<p class="muted">${qs.length} questions à choix multiple pour valider tes acquis.</p>`}
      <button class="btn sc" data-act="quiz-start" data-key="${key}">${saved ? 'Refaire le quiz' : 'Commencer le quiz'}</button></section>`;
  }
  const done = run.answers.filter(a => a != null).length === qs.length;
  const score = qs.reduce((n, q, i) => n + (run.answers[i] != null && q.choices[run.answers[i]] === q.correct ? 1 : 0), 0);
  return `<section class="card edge"><h2>${title}</h2>
    ${qs.map((q, i) => {
      const a = run.answers[i];
      return `<div class="ex" style="margin-bottom:14px"><div class="exh"><span>Question ${i + 1}/${qs.length}</span>${subj === 'QZ' ? `<span class="tag">${SUBJECTS[q.subj].name}</span>` : ''}</div>
        <div class="q">${esc(q.prompt)}</div>
        <div class="mcq">${q.choices.map((c, j) => `<button class="choice ${a != null ? (c === q.correct ? 'right' : (j === a ? 'wrong' : '')) : ''}" data-act="pick" data-key="${key}" data-q="${i}" data-c="${j}" ${a != null ? 'disabled' : ''}>${esc(c)}</button>`).join('')}</div>
        ${a != null ? `<div class="sol">${esc(q.explanation)}</div>` : ''}</div>`;
    }).join('')}
    ${done ? `<p><span class="score">${score}/${qs.length}</span> <span class="muted">résultat enregistré</span></p><button class="btn alt" data-act="quiz-start" data-key="${key}">Refaire</button>` : ''}
  </section>`;
}

/* ---------- journal ---------- */
function journalBlock(day, subj) {
  const key = day + '_' + subj, j = S.journals[key] || { understood: '', review: '', feeling: '' };
  const opts = ['🤩 Très confiant', '😊 Bien compris', '🤔 À consolider', '🆘 Besoin d’aide'];
  return `<section class="card"><h2>4️⃣ Auto-évaluation & Journal de séance</h2><div class="grid2">
    <label>Ce que j’ai bien compris aujourd'hui<textarea id="ju_${key}" data-jf="understood" data-key="${key}">${esc(j.understood)}</textarea></label>
    <label>Ce que je dois revoir / pièges repérés<textarea id="jr_${key}" data-jf="review" data-key="${key}">${esc(j.review)}</textarea></label></div>
    <div class="row" style="margin-top:10px"><label>Mon ressenti global
      <select id="jf_${key}" data-jf="feeling" data-key="${key}"><option value="">Choisir…</option>${opts.map(o => `<option ${j.feeling === o ? 'selected' : ''}>${o}</option>`).join('')}</select></label></div></section>`;
}

/* ==========================================================================
   VUES PRINCIPALES (SÉANCE, COURS, PROGRÈS, PARENT)
   ========================================================================== */

function viewSeance() {
  const d = UI.day, p = plan(d), s = UI.subj;
  const typeLabel = { DIAG: 'Diagnostic', REV: 'Révision', WE: 'Week-end', EVAL1: 'Évaluation 1', EVAL2: 'Évaluation finale' }[p.type];
  const days = DAYS_PLAN.map(x => `<button class="day ${dayDone(x.day) ? 'done' : ''} ${/EVAL|DIAG/.test(x.type) ? 'eval' : ''}" data-act="day" data-d="${x.day}" aria-pressed="${x.day === d}"><small>${x.type === 'WE' ? 'W-E' : x.type === 'DIAG' ? 'Diag' : x.type.startsWith('EVAL') ? 'Éval' : 'Jour'}</small><b>${x.day}</b></button>`).join('');
  const tabs = ['FR', 'MA', 'PH', 'CH', 'QZ'].map(c => {
    const t = target(d, c), sp = dayLog(d)[c] || 0;
    return `<button role="tab" data-act="subj" data-s="${c}" aria-selected="${c === s}" style="--sc:var(--${c.toLowerCase()});--sb:var(--${c.toLowerCase()}-bg)"><b>${SUBJECTS[c].name.replace('Quiz Transversal', 'Quiz')}</b><small>${sp}/${t} min</small></button>`;
  }).join('');
  const sp = dayLog(d)[s] || 0, t = target(d, s), running = tInt && tSubj === s && tDay === d;

  return `<div class="layout-grid">
    <!-- SIDEBAR GAUCHE -->
    <aside class="sidebar">
      <section class="card">
        <div class="row" style="justify-content:space-between;margin-bottom:8px">
          <strong>📅 14 Jours de Révision</strong>
          <span class="tag">Jour ${d}</span>
        </div>
        <div class="days" role="group" aria-label="Choix du jour" style="flex-wrap:wrap;gap:4px">${days}</div>
        <small class="muted" style="display:block;margin-top:6px;font-size:0.75rem">💡 <strong>J1</strong> Diag · <strong>J7 & J14</strong> Évals notées · <strong>J6 & J12</strong> Week-ends</small>
      </section>

      <section class="card">
        <div class="row" style="justify-content:space-between;margin-bottom:8px">
          <strong>⏱️ Chronomètre ${SUBJECTS[s].name}</strong>
          <span class="muted small">Cible : ${t} min</span>
        </div>
        <div class="timer">
          <span class="clock" id="clock">${running ? clock(tSec) : '00:00'}</span>
          <button class="btn sc" data-act="timer">${running ? 'Arrêter' : '▶ Démarrer'}</button>
          <button class="btn alt" data-act="addmin-5" title="Ajouter 5 min de travail sur cahier">+5 min cahier</button>
          <button class="btn alt" data-act="break-15" style="border-color:var(--qz);color:var(--qz)">☕ Pause 15 min</button>
        </div>
        <div class="meter" title="${sp} sur ${t} min" style="margin-top:8px"><i style="width:${Math.min(100, sp / t * 100)}%"></i></div>
        <div id="break-status" style="font-size:0.8rem;text-align:center;color:var(--qz);margin-top:4px"></div>
      </section>

      <section class="card">
        <div class="row" style="justify-content:space-between;margin-bottom:8px">
          <strong>⚖️ Équilibre du Jour</strong>
          <span id="total-day-time" class="muted small">0 / 210 min</span>
        </div>
        <canvas id="balance-pie-chart" width="220" height="220" style="display:block;margin:0 auto"></canvas>
        <div id="balance-legend" style="font-size:0.82rem;margin-top:8px"></div>
        <div id="balance-alert" style="margin-top:6px;font-size:0.8rem"></div>
      </section>

      <section class="card no-print">
        <div style="font-weight:700;margin-bottom:6px">💾 Sauvegarde Hors Ligne</div>
        <div class="row">
          <button class="btn alt sm" data-act="export-json" style="flex:1">⬇ Exporter JSON</button>
          <button class="btn alt sm" data-act="import-json-btn" style="flex:1">⬆ Importer JSON</button>
          <input type="file" id="import-file" accept=".json" style="display:none">
        </div>
      </section>
    </aside>

    <!-- MAIN SESSION -->
    <div class="main-session">
      <div class="banner">
        <div><span class="tag">${typeLabel}</span><h1>Jour ${d} · ${esc(p.theme)}</h1></div>
        <div class="order">Ordre conseillé : ${p.order.map((c, i) => `<span class="tag" style="color:var(--${c.toLowerCase()})">${i + 1}. ${c}</span>`).join('')}</div>
      </div>
      <div class="tabs" role="tablist" style="margin-top:12px">${tabs}</div>
      <div class="panel" style="--sc:var(--${s.toLowerCase()});--sb:var(--${s.toLowerCase()}-bg);margin-top:14px">
        ${s === 'QZ' ? panelQuiz(d) : panelSubject(d, s)}
      </div>
    </div>
  </div>`;
}

function panelQuiz(d) {
  return `<section class="card edge"><h2>🎯 Quiz transversal du jour</h2><p class="muted">Huit questions qui mélangent les quatre matières du Jour ${d}.</p></section>${quizBlock(d, 'QZ')}`;
}

function panelSubject(d, s) {
  const c = plan(d)[s];
  const mine = exs(s, d);
  const due = S.spacedQueue.filter(q => q.dueDay <= d).map(q => RAW_EXERCISES.find(e => e.id === q.exId)).filter(e => e && e.subj === s && e.day !== d);
  const done = mine.filter(e => S.exerciseProgress[e.id]?.status === 'correct').length;

  let interactiveBlock = '';
  if (s === 'FR') {
    const dictText = plan(d).FR.dictation;
    const key = `${d}_FR_dict`;
    const w = S.writings[key];
    const savedWrit = S.writings[`${d}_FR_writ`] || '';
    interactiveBlock = `
      <section class="card edge interactive-widget no-print" style="margin-top:14px">
        <h3>🎧 Atelier Interactif Français : Dictée Audio, Écriture & Oral</h3>
        <!-- Dictée -->
        <div style="margin-top:10px">
          <h4>✍️ 1. Dictée Flash du Jour ${d}</h4>
          <p class="muted">Écoute la dictée (posée et adaptée), écris-la puis vérifie tes accords.</p>
          <div class="row" style="margin-bottom:8px">
            <button class="btn alt" data-act="speak-dict" data-day="${d}" data-rate="0.75">🔊 Écouter la dictée</button>
            <button class="btn alt" data-act="speak-dict" data-day="${d}" data-rate="0.5">🐢 Très lent</button>
            <button class="btn alt" data-act="speak-stop">⏹️ Arrêter</button>
            <button class="btn sc" data-act="check-dict" data-day="${d}">✔️ Vérifier ma dictée</button>
          </div>
          <textarea id="fr-dict-input" data-draft="${key}" placeholder="Écris ici le texte de la dictée...">${esc(UI.drafts[key] ?? (w?.text || ''))}</textarea>
          ${w ? `<div class="fb ${w.ok ? 'ok' : 'bad'}" style="margin-top:8px">${w.ok ? '🎉 Parfait ! Zéro faute (+15 pts) !' : `Mots justes : <strong>${w.pct} %</strong>.<br><strong>Texte attendu :</strong> ${esc(dictText)}`}</div>` : ''}
        </div>

        <!-- Expression écrite -->
        <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--line)">
          <h4>📝 2. Paragraphe d’écriture narrative / descriptive (5 à 8 lignes)</h4>
          <p class="muted">Sujet du Jour ${d} : Rédige quelques phrases sur le thème <em>« ${esc(plan(d).theme)} »</em> en employant au moins un verbe à l’imparfait, un au passé simple et deux adjectifs accordés.</p>
          <textarea id="fr-writ-input" data-act-input="writing" data-day="${d}" rows="4" placeholder="Rédige ton paragraphe ici...">${esc(savedWrit)}</textarea>
          <div class="row" style="justify-content:space-between;margin-top:4px;font-size:0.85rem">
            <span id="fr-word-count">Nombre de mots : ${countWords(savedWrit)}</span>
            <span style="color:var(--ok)">💾 Sauvegardé automatiquement</span>
          </div>
        </div>

        <!-- Oral -->
        <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--line)">
          <h4>🎙️ 3. Mise en voix & Oral (Enregistreur vocal local)</h4>
          <p class="muted">Lis ton texte ou la dictée à voix haute avec expression. Enregistre-toi pour t'auto-évaluer !</p>
          <div class="row">
            <button id="btn-rec-start" class="btn alt" data-act="rec-start">🔴 Démarrer l'enregistrement</button>
            <button id="btn-rec-stop" class="btn alt" data-act="rec-stop" disabled>⏹️ Arrêter & Écouter</button>
            <audio id="oral-audio-player" controls style="height:36px;display:none;"></audio>
          </div>
        </div>
      </section>
    `;
  } else if (s === 'MA') {
    interactiveBlock = `
      <section class="card edge interactive-widget no-print" style="margin-top:14px">
        <h3>📐 Atelier Interactif Mathématiques : Grille de Symétrie Centrale (Demi-tour autour de O)</h3>
        <p class="muted">Clique sur un nœud du quadrillage pour placer un point <strong>M</strong> (bleu) : son symétrique <strong>M'</strong> (vert) par rapport au centre <strong>O(0;0)</strong> (rouge) est construit instantanément avec les coordonnées et les droites de rappel !</p>
        <canvas id="math-geo-canvas" class="geo-canvas" width="520" height="320"></canvas>
        <div class="row" style="justify-content:space-between;margin-top:6px">
          <span id="math-canvas-coords" style="font-weight:700;font-size:0.9rem">Clique sur la grille pour placer des sommets et construire un polygone symétrique.</span>
          <button class="btn alt sm" data-act="clear-math-canvas">🗑️ Effacer la figure</button>
        </div>
      </section>
    `;
  } else if (s === 'PH') {
    interactiveBlock = `
      <section class="card edge interactive-widget no-print" style="margin-top:14px">
        <h3>⚡ Laboratoire Virtuel de Physique : Éprouvette Graduée (Ménisque) & Balance (Tare)</h3>
        <div class="grid2" style="margin-top:10px">
          <div class="card" style="margin:0;background:var(--surface)">
            <h4>🧪 Simulateur d'Éprouvette & Déplacement d'eau</h4>
            <canvas id="ph-cyl-canvas" width="240" height="220" style="display:block;margin:0.5rem auto;background:var(--surface2);border-radius:8px;border:1px solid var(--line)"></canvas>
            <label style="font-size:0.88rem;display:block;margin-top:4px">Volume d'eau initial $V_1$ : <strong id="ph-v1-val">50</strong> mL</label>
            <input type="range" id="ph-v1-slider" min="20" max="70" step="2" value="50" data-act-input="ph-v1" style="width:100%">
            <div style="margin-top:8px">
              <button id="btn-ph-solid" class="btn alt" data-act="ph-toggle-solid" style="width:100%">🪨 Plonger le caillou (+18 cm³)</button>
            </div>
          </div>
          <div class="card" style="margin:0;background:var(--surface)">
            <h4>⚖️ Simulateur de Balance Électronique (Tare)</h4>
            <div id="ph-balance-screen">0.0 g</div>
            <p id="ph-balance-desc" class="muted" style="font-size:0.85rem">Plateau vide. Pose le bécher vide (80 g), appuie sur TARE, puis verse 120 mL d'eau !</p>
            <div class="row" style="gap:6px">
              <button class="btn alt" data-act="sim-bal" data-action="beaker">🥛 Poser bécher (80 g)</button>
              <button class="btn sc" data-act="sim-bal" data-action="tare">🔄 TARE (0.0 g)</button>
              <button class="btn alt" data-act="sim-bal" data-action="water">💧 Verser 120 mL d'eau</button>
              <button class="btn ghost" data-act="sim-bal" data-action="reset">🗑️ Vider</button>
            </div>
          </div>
        </div>
      </section>
    `;
  } else if (s === 'CH') {
    interactiveBlock = `
      <section class="card edge interactive-widget no-print" style="margin-top:14px">
        <h3>🧪 Modélisateur Particulaire Interactif de Chimie (Solide, Liquide, Gaz)</h3>
        <p class="muted">Clique sur un état pour observer comment les <strong>mêmes 16 particules d'eau</strong> s'organisent (conservation du nombre de particules et donc de la masse !).</p>
        <div class="row" style="margin-bottom:10px;gap:8px">
          <button class="btn alt" data-act="particle-mode" data-mode="SOLID">🧊 État Solide (Compact & Ordonné)</button>
          <button class="btn alt" data-act="particle-mode" data-mode="LIQUID">💧 État Liquide (Compact & Désordonné)</button>
          <button class="btn alt" data-act="particle-mode" data-mode="GAS">☁️ État Gazeux (Dispersé & Désordonné)</button>
        </div>
        <canvas id="ch-particle-canvas" width="480" height="200" style="display:block;margin:0 auto;background:var(--surface);border:1px solid var(--line);border-radius:10px"></canvas>
        <p id="ch-particle-caption" style="text-align:center;font-weight:600;font-size:0.9rem;margin-top:8px"></p>
      </section>
    `;
  }

  return `
    <section class="card edge">
      <div class="row" style="justify-content:space-between;margin-bottom:8px">
        <span class="tag" style="background:var(--${s.toLowerCase()}-bg);color:var(--${s.toLowerCase()})">${SUBJECTS[s].name} · Jour ${d}</span>
        <button class="btn ghost sm" data-act="jump-cours" data-s="${s}">📚 Voir toutes les leçons de ${SUBJECTS[s].name}</button>
      </div>
      <h2>${esc(c.topic)}</h2>
      <div class="course">${c.course}</div>
      ${c.schema ? `<pre class="schema">${esc(c.schema)}</pre>` : ''}
      ${c.memo ? `<div class="memo">${c.memo}</div>` : ''}
      ${c.experiment ? `<div class="exp">${c.experiment}</div>` : ''}
    </section>

    ${interactiveBlock}

    <div class="row" style="margin-top:14px"><h2 style="font-size:1.2rem">2️⃣ Exercices d'application du jour</h2><span class="muted">${done}/${mine.length} réussis</span></div>
    ${mine.map(e => exerciseCard(e)).join('')}
    ${due.length ? `<div class="rev"><strong>🔁 À revoir (répétition espacée)</strong><div style="display:grid;gap:12px;margin-top:10px">${due.map(e => exerciseCard(e, true)).join('')}</div></div>` : ''}
    ${quizBlock(d, s)}
    ${journalBlock(d, s)}
  `;
}

function viewCours() {
  const s = UI.coursSubj || 'FR';
  const tabs = CORE.map(c => {
    return `<button role="tab" data-act="cours-subj" data-s="${c}" aria-selected="${c === s}" style="--sc:var(--${c.toLowerCase()});--sb:var(--${c.toLowerCase()}-bg)"><b>${SUBJECTS[c].name}</b></button>`;
  }).join('');

  let lessonsHtml = '';
  DAYS_PLAN.forEach(p => {
    const task = p[s];
    if (!task || !task.topic) return;
    const cid = task.comp;
    const compLabel = (COMPETENCIES_REF[s].find(x => x.id === cid) || {}).label || cid;
    const exList = RAW_EXERCISES.filter(e => e.subj === s && e.day === p.day);

    lessonsHtml += `<article class="card" style="margin-top:16px;border-left:4px solid var(--${s.toLowerCase()})">
      <div class="row" style="justify-content:space-between">
        <span class="tag" style="background:var(--${s.toLowerCase()}-bg);color:var(--${s.toLowerCase()})">${SUBJECTS[s].name} · Jour ${p.day}</span>
        <span class="muted small">${compLabel}</span>
      </div>
      <h2 style="margin:8px 0 4px">${esc(task.topic)}</h2>
      ${task.course ? `<div class="course" style="margin-top:12px;padding:12px;background:var(--surface2);border-radius:8px;line-height:1.6">${task.course}</div>` : ''}
      ${task.schema ? `<div style="margin-top:12px"><pre class="schema">${esc(task.schema)}</pre></div>` : ''}
      ${task.memo ? `<div class="memo" style="margin-top:12px">${task.memo}</div>` : ''}
      ${task.experiment ? `<div class="exp" style="margin-top:12px">${task.experiment}</div>` : ''}
      ${exList.length ? `
        <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line)">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <h3 style="margin:0;font-size:1.05rem">Exercices d’application (${exList.length})</h3>
            <button class="btn sm" data-act="jump-seance" data-d="${p.day}" data-s="${s}">Faire la séance du Jour ${p.day} ➔</button>
          </div>
          <div style="display:grid;gap:12px">
            ${exList.map(e => exerciseCard(e)).join('')}
          </div>
        </div>
      ` : ''}
    </article>`;
  });

  return `<section class="card" style="background:linear-gradient(135deg,rgba(37,99,235,0.08),rgba(220,38,38,0.08))">
    <div class="kicker">Cap 5e · Programme de révision</div>
    <h2>📚 Toutes les fiches de cours et leçons du programme</h2>
    <p class="muted" style="margin:0">Consultez l’ensemble des rappels de cours, schémas synthétiques et astuces mémo du trimestre 1 par matière.</p>
  </section>
  <div class="tabs" role="tablist" style="margin-top:14px">${tabs}</div>
  <div class="lessons-wrap">${lessonsHtml}</div>`;
}

function viewProgress() {
  const avg = average();
  const gcards = CORE.map(s => {
    const g = grade(s), t = minutes(s), tt = DAYS_PLAN.reduce((n, p) => n + (p.isWeekend ? SUBJECTS[s].weekendMin : SUBJECTS[s].targetMin), 0);
    const att = exs(s).filter(e => S.exerciseProgress[e.id]).length, ok = exs(s).filter(e => S.exerciseProgress[e.id]?.status === 'correct').length;
    return `<div class="gcard" style="--sc:var(--${s.toLowerCase()})"><h3>${SUBJECTS[s].name}</h3>
      <div class="big">${fmt(g)}<small> /20</small></div>
      <p class="muted" style="margin:6px 0 0">${ok} réussis sur ${att} tentés (${exs(s).length} au total)<br>${t} min sur ${tt} prévues</p></div>`;
  }).join('');
  const comps = CORE.map(s => `<h3 style="margin:16px 0 4px;color:var(--${s.toLowerCase()})">${SUBJECTS[s].name}</h3>
    <div class="scroll"><table><tbody>${COMPETENCIES_REF[s].map(c => { const st = compStatus(c.id); return `<tr><td>${esc(c.label)}</td><td style="white-space:nowrap"><span class="st ${st.code}">${st.label}${st.att ? ' · ' + st.pct + ' %' : ''}</span></td><td class="muted" style="white-space:nowrap">${st.att}/${st.total}</td></tr>`; }).join('')}</tbody></table></div>`).join('');
  const maxM = Math.max(1, ...DAYS_PLAN.map(p => Object.values(S.timeLogs[p.day] || {}).reduce((a, b) => a + b, 0)));
  const dayBars = DAYS_PLAN.map(p => { const m = Object.values(S.timeLogs[p.day] || {}).reduce((a, b) => a + b, 0); return `<div class="bar-row"><span>Jour ${p.day}</span><div class="meter"><i style="width:${m / maxM * 100}%;background:var(--brand)"></i></div><span class="muted" style="text-align:right">${m} min</span></div>`; }).join('');

  return `<section class="card"><div class="row" style="justify-content:space-between"><div><h2>Moyenne générale pondérée</h2><p class="muted" style="margin:0">Coefficients : français 3, mathématiques 3, physique 1,5, chimie 1,5</p></div><div class="big">${fmt(avg)}<small> /20</small></div></div></section>
  <div class="grid2">${gcards}</div>
  <section class="card"><h2>Compétences du trimestre 1</h2>${comps}</section>
  <section class="card"><h2>Temps de travail par jour</h2><div class="bars">${dayBars}</div></section>
  <section class="card"><h2>Badges</h2><div class="badges">${S.badges.length ? S.badges.map(b => `<span class="badge">${esc(b)}</span>`).join('') : '<span class="muted">Aucun badge pour l’instant. Chaque bonne réponse rapporte des points.</span>'}</div></section>`;
}

/* ---------- parent space (view and modal) ---------- */
async function hash(pin) {
  const data = 'cap5e|' + pin;
  try {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(data));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  } catch (e) {
    let h = 5381;
    for (const c of data) h = ((h << 5) + h + c.charCodeAt(0)) | 0;
    return 'f' + h;
  }
}

function viewParent() {
  if (!UI.unlocked) {
    return `<section class="card pin"><h2>Espace parent</h2>
      <p class="muted">Entrez le code parent à 4 chiffres (Code par défaut : <strong>2026</strong>).</p>
      <input id="pin" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="Code parent" type="password" placeholder="Code (2026)">
      <div class="err" role="alert">${esc(UI.pinErr)}</div>
      <button class="btn" data-act="pin">Ouvrir l'Espace Parent</button>
    </section>`;
  }

  const d = UI.day, pd = S.parentData[d] || { validated: false, comment: '' };
  const range = UI.report === 'w1' ? [1, 7] : UI.report === 'w2' ? [8, 14] : [1, 14];
  const model = buildReport(range[0], range[1]);

  const oralQuestions = CORE.map(s => {
    const ex = RAW_EXERCISES.find(e => e.day === d && e.subj === s);
    return ex ? `<li><strong>${SUBJECTS[s].name} :</strong> « ${esc(ex.prompt)} » <br><em>(Réponse attendue : ${esc(ex.answer)})</em></li>` : '';
  }).join('');

  const dayLine = CORE.map(s => {
    const m = dayLog(d)[s] || 0, ok = exs(s, d).filter(e => S.exerciseProgress[e.id]?.status === 'correct').length, q = S.quizScores[d + '_' + s], j = S.journals[d + '_' + s];
    return `<tr><td style="color:var(--${s.toLowerCase()});font-weight:700">${SUBJECTS[s].name}</td><td>${m} min</td><td>${ok}/${exs(s, d).length}</td><td>${q ? q.score + '/' + q.total : '–'}</td><td>${j?.feeling ? esc(j.feeling) : '–'}${j?.review ? '<br><em class="muted">À revoir : ' + esc(j.review) + '</em>' : ''}</td></tr>`;
  }).join('');
  const daySel = `<div class="days">${DAYS_PLAN.map(x => `<button class="day ${dayDone(x.day) ? 'done' : ''}" data-act="day" data-d="${x.day}" aria-pressed="${x.day === d}"><small>Jour</small><b>${x.day}</b></button>`).join('')}</div>`;

  return `${daySel}
  <section class="card">
    <h2>📋 Bilan Quotidien Parent · Jour ${d} (${esc(plan(d).theme)})</h2>
    <p class="muted" style="margin-bottom:12px">Ce tableau de bord vous permet de faire le point en 10 à 15 minutes chaque soir avec votre enfant.</p>
    <div class="scroll"><table><thead><tr><th>Matière</th><th>Temps passé</th><th>Exercices réussis</th><th>Mini-évaluation</th><th>Ressenti de l’élève</th></tr></thead><tbody>${dayLine}</tbody></table></div>

    <div class="card" style="margin-top:14px;background:var(--surface2)">
      <h4>✍️ Productions écrites de Français (Jour ${d})</h4>
      <p style="font-size:0.88rem;margin-top:4px"><strong>Dictée saisie :</strong> ${esc(S.writings[`${d}_FR_dict`]?.text || S.writings[`${d}_FR_dict`] || 'Aucune dictée saisie aujourd’hui.')}</p>
      <p style="font-size:0.88rem;margin-top:4px"><strong>Paragraphe rédigé :</strong> ${esc(S.writings[`${d}_FR_writ`] || 'Aucun paragraphe rédigé aujourd’hui.')}</p>
    </div>

    <div class="card" style="margin-top:14px;background:var(--surface2)">
      <h4>🗣️ Questions Flash du Soir (à poser à l'oral en 5 minutes)</h4>
      <ul style="padding-left:1.2rem;margin-top:6px;font-size:0.9rem">${oralQuestions}</ul>
    </div>

    <div style="display:grid;gap:10px;margin-top:14px">
      <label class="chk"><input type="checkbox" id="pv" data-pd="validated" ${pd.validated ? 'checked' : ''}> Je valide la journée ${d} (cahier vérifié + échange oral du soir)</label>
      <label>Commentaire et encouragements du parent<textarea id="pc" data-pd="comment">${esc(pd.comment)}</textarea></label>
    </div>
    <div class="row no-print" style="margin-top:10px">
      <button class="btn sc" data-act="save-parent-val">💾 Enregistrer la validation</button>
      <button class="btn alt" onclick="window.print()">🖨️ Imprimer le Bilan (PDF)</button>
      <button class="btn alt" data-act="reset-day-progress" style="color:var(--bad)">🔄 Réinitialiser le Jour ${d}</button>
    </div>
  </section>

  <section class="card report"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Rapport de suivi</h2>
    <div class="row"><select id="rsel" data-act-change="report" aria-label="Période"><option value="w1" ${UI.report === 'w1' ? 'selected' : ''}>Semaine 1 (jours 1 à 7)</option><option value="w2" ${UI.report === 'w2' ? 'selected' : ''}>Semaine 2 (jours 8 à 14)</option><option value="all" ${UI.report === 'all' ? 'selected' : ''}>Trimestre 1 complet</option></select>
    <button class="btn alt" data-act="copy-report">Copier le texte</button><button class="btn" data-act="save-report">Enregistrer en HTML</button></div></div>
    ${reportHTML(model)}</section>
  <div class="row"><button class="ghost" data-act="lock">Verrouiller</button></div>`;
}

function buildReport(d1, d2) {
  const subjects = CORE.map(s => {
    const list = exs(s).filter(e => e.day >= d1 && e.day <= d2), att = list.filter(e => S.exerciseProgress[e.id]), ok = att.filter(e => S.exerciseProgress[e.id].status === 'correct');
    let qe = 0, qt = 0; Object.entries(S.quizScores).forEach(([k, v]) => { const [dd, ss] = k.split('_'); if (ss === s && +dd >= d1 && +dd <= d2) { qe += v.score; qt += v.total; } });
    const planned = DAYS_PLAN.filter(p => p.day >= d1 && p.day <= d2).reduce((n, p) => n + (p.isWeekend ? SUBJECTS[s].weekendMin : SUBJECTS[s].targetMin), 0);
    const comps = COMPETENCIES_REF[s].map(c => ({ ...c, st: compStatus(c.id) }));
    return { s, name: SUBJECTS[s].name, grade: grade(s, d1, d2), total: list.length, att: att.length, ok: ok.length, qe, qt, time: minutes(s, d1, d2), planned, comps };
  });
  const flags = [];
  for (let d = d1; d <= d2; d++) CORE.forEach(s => { const j = S.journals[d + '_' + s]; if (j && /🆘|🤔/.test(j.feeling || '')) flags.push(`Jour ${d}, ${SUBJECTS[s].name} : ${j.feeling}${j.review ? ' (à revoir : ' + j.review + ')' : ''}`); });
  const comments = []; for (let d = d1; d <= d2; d++) { const p = S.parentData[d]; if (p?.comment) comments.push(`Jour ${d} : ${p.comment}`); }
  const validated = []; for (let d = d1; d <= d2; d++) if (S.parentData[d]?.validated) validated.push(d);
  return { d1, d2, avg: average(d1, d2), subjects, flags, comments, validated, points: S.points };
}
function reportHTML(m) {
  const rows = m.subjects.map(r => `<tr><td style="color:var(--${r.s.toLowerCase()});font-weight:700">${r.name}</td><td><strong>${fmt(r.grade)}</strong></td><td>${r.ok}/${r.att} (sur ${r.total})</td><td>${r.qt ? r.qe + '/' + r.qt : '–'}</td><td>${r.time}/${r.planned} min</td></tr>`).join('');
  const weak = m.subjects.flatMap(r => r.comps.filter(c => c.st.code === 'NA' || c.st.code === 'EC').map(c => `<li>${r.name} : ${esc(c.label)} <span class="st ${c.st.code}">${c.st.label}</span></li>`));
  const strong = m.subjects.flatMap(r => r.comps.filter(c => c.st.code === 'MA' || c.st.code === 'AC').map(c => `<li>${r.name} : ${esc(c.label)}</li>`));
  return `<p><strong>Jours ${m.d1} à ${m.d2}</strong> · moyenne pondérée <strong>${fmt(m.avg)}/20</strong> · ${m.validated.length} journée(s) validée(s) · ${m.points} points</p>
  <div class="scroll"><table><thead><tr><th>Matière</th><th>Note /20</th><th>Exercices réussis</th><th>Quiz</th><th>Temps</th></tr></thead><tbody>${rows}</tbody></table></div>
  <h2>Points forts</h2>${strong.length ? `<ul>${strong.join('')}</ul>` : '<p class="muted">Pas encore de compétence acquise.</p>'}
  <h2>À travailler</h2>${weak.length ? `<ul>${weak.join('')}</ul>` : '<p class="muted">Rien à signaler pour l’instant.</p>'}
  ${m.flags.length ? `<h2>Signaux de l’élève</h2><ul>${m.flags.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
  ${m.comments.length ? `<h2>Commentaires du parent</h2><ul>${m.comments.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}`;
}
function reportText(m) {
  const L = [`BILAN CAP 5e · jours ${m.d1} à ${m.d2}`, `Moyenne pondérée : ${fmt(m.avg)}/20 · ${m.validated.length} journée(s) validée(s) · ${m.points} points`, ''];
  m.subjects.forEach(r => L.push(`${r.name} : ${fmt(r.grade)}/20 · exercices ${r.ok}/${r.att} · quiz ${r.qt ? r.qe + '/' + r.qt : '–'} · ${r.time}/${r.planned} min`));
  const weak = m.subjects.flatMap(r => r.comps.filter(c => ['NA', 'EC'].includes(c.st.code)).map(c => `- ${r.name} : ${c.label} (${c.st.label})`));
  if (weak.length) L.push('', 'À travailler :', ...weak);
  if (m.flags.length) L.push('', 'Signaux de l’élève :', ...m.flags.map(f => '- ' + f));
  if (m.comments.length) L.push('', 'Commentaires du parent :', ...m.comments.map(f => '- ' + f));
  return L.join('\n');
}
function reportFile(m) {
  const body = reportHTML(m).replace(/<span class="st \w+">/g, '<b>').replace(/<\/span>/g, '</b>').replace(/ style="[^"]*"/g, '');
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Bilan Cap 5e</title><style>
  body{font:16px/1.5 system-ui,sans-serif;max-width:780px;margin:24px auto;padding:0 16px;color:#14213d}
  table{border-collapse:collapse;width:100%}th,td{border-bottom:1px solid #ccd3e0;padding:6px 8px;text-align:left}
  h1{font-size:1.5rem}h2{font-size:1.1rem;margin:18px 0 6px}</style></head><body><h1>Bilan de révision, 5e, trimestre 1</h1>${body}</body></html>`;
}

/* ==========================================================================
   MODALES (BANQUE D'EXERCICES, COMPÉTENCES & NOTES, PARENT)
   ========================================================================== */

function openModal(id) {
  const el = $(id);
  if (el) el.classList.add('active');
}
function closeModal(id) {
  const el = $(id);
  if (el) el.classList.remove('active');
}

/* --- BANQUE D'EXERCICES (240) --- */
function openBankModal() {
  openModal('modal-bank');
  renderBankList();
}
function renderBankList() {
  const subjFilter = $('bank-filter-subj')?.value || 'ALL';
  const diffFilter = $('bank-filter-diff')?.value || 'ALL';
  const query = normalizeAnswer($('bank-search')?.value || '');

  const srBox = $('spaced-repetition-box');
  if (srBox) {
    srBox.innerHTML = `
      <div class="memo" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;background:var(--warn-bg)">
        <div><strong>🔁 File de Répétition Espacée :</strong> ${S.spacedQueue.length} exercice(s) programmé(s) suite à une erreur.</div>
        <button class="btn alt sm" data-act="filter-mistakes">🎯 Afficher uniquement les exercices à retravailler</button>
      </div>
    `;
  }

  const filtered = RAW_EXERCISES.filter(ex => {
    if (subjFilter !== 'ALL' && ex.subj !== subjFilter) return false;
    if (diffFilter !== 'ALL' && String(ex.level) !== diffFilter) return false;
    if (query && !normalizeAnswer(ex.prompt + ' ' + ex.type + ' ' + ex.comp + ' ' + ex.answer).includes(query)) return false;
    return true;
  });

  const container = $('bank-list-container');
  if (container) {
    container.innerHTML = filtered.map(ex => exerciseCard(ex, false)).join('');
  }
}

function filterOnlyMistakes() {
  const container = $('bank-list-container');
  const mistakes = RAW_EXERCISES.filter(ex => S.exerciseProgress[ex.id]?.status === 'wrong');
  if (container) {
    if (mistakes.length === 0) {
      container.innerHTML = `<p style="padding:1rem;color:var(--ok);font-weight:600">🎉 Aucun exercice en échec actuellement ! Tout est consolidé.</p>`;
    } else {
      container.innerHTML = mistakes.map(ex => exerciseCard(ex, true)).join('');
    }
  }
}

/* --- COMPÉTENCES & NOTES SUR 20 --- */
function openSkillsModal() {
  openModal('modal-skills');
  renderSkillsAndGrades();
}
function renderSkillsAndGrades() {
  let weightedSum = 0, totalCoeff = 0;
  const rowsGrades = CORE.map(s => {
    const gDiag = grade(s, 1, 1);
    const gMid = grade(s, 1, 7);
    const gFin = grade(s, 8, 14);
    const gAll = grade(s, 1, 14);
    if (gAll !== null) {
      weightedSum += gAll * SUBJECTS[s].coeff;
      totalCoeff += SUBJECTS[s].coeff;
    }
    return `
      <tr>
        <td><strong style="color:var(--${s.toLowerCase()})">${SUBJECTS[s].name}</strong> (Coeff. ${SUBJECTS[s].coeff})</td>
        <td>${gDiag !== null ? `<strong>${gDiag} / 20</strong>` : '—'}</td>
        <td>${gMid !== null ? `<strong>${gMid} / 20</strong>` : '—'}</td>
        <td>${gFin !== null ? `<strong>${gFin} / 20</strong>` : '—'}</td>
        <td>${gAll !== null ? `<span class="badge badge-star1">${gAll} / 20</span>` : 'Non noté'}</td>
      </tr>
    `;
  }).join('');

  const avgGlobal = totalCoeff > 0 ? (Math.round((weightedSum / totalCoeff) * 10) / 10) : null;
  const summaryBox = $('grades-summary-box');
  if (summaryBox) {
    summaryBox.innerHTML = `
      <h3>🏆 Relevé de Notes sur 20 & Moyenne Générale Pondérée T1</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Matière (Coefficient)</th>
            <th>Diagnostic (J1)</th>
            <th>Éval Mi-Parcours (J1-J7)</th>
            <th>Contrôle Final (J8-J14)</th>
            <th>Moyenne Continue (/20)</th>
          </tr>
        </thead>
        <tbody>
          ${rowsGrades}
          <tr style="background:var(--surface2);font-weight:800">
            <td colspan="4">🌟 MOYENNE GÉNÉRALE PONDÉRÉE (Français 3 • Maths 3 • Physique 1,5 • Chimie 1,5)</td>
            <td>${avgGlobal !== null ? `<span style="font-size:1.15rem;color:var(--brand)">${avgGlobal} / 20</span>` : 'En attente d’exercices'}</td>
          </tr>
        </tbody>
      </table>
    `;
  }

  const tablesHTML = CORE.map(s => {
    const comps = COMPETENCIES_REF[s];
    return `
      <div style="margin-top:1.25rem">
        <h4 style="color:var(--${s.toLowerCase()})">Compétences officielles T1 — ${SUBJECTS[s].name}</h4>
        <table class="data-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Compétence du programme de 5e (Cycle 4)</th>
              <th>Exercices testés</th>
              <th>Niveau de maîtrise</th>
            </tr>
          </thead>
          <tbody>
            ${comps.map(c => {
              const st = compStatus(c.id);
              const pillClass = st.code === 'MA' ? 'st-ma' : (st.code === 'AC' ? 'st-ac' : (st.code === 'EC' ? 'st-ec' : 'st-na'));
              return `
                <tr>
                  <td><strong>${c.id}</strong></td>
                  <td>${esc(c.label)}</td>
                  <td>${st.att} / ${st.total} testés</td>
                  <td><span class="status-pill ${pillClass}">${st.label}</span></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }).join('');

  const compsContainer = $('skills-tables-container');
  if (compsContainer) compsContainer.innerHTML = tablesHTML;
}

/* --- ESPACE PARENT (MODAL) --- */
function openParentModal() {
  openModal('modal-parent');
  if (UI.unlocked) {
    const authView = $('parent-auth-view'); if (authView) authView.style.display = 'none';
    const dashView = $('parent-dashboard-view'); if (dashView) { dashView.style.display = 'block'; renderParentModalDashboard(); }
  } else {
    const authView = $('parent-auth-view'); if (authView) authView.style.display = 'block';
    const dashView = $('parent-dashboard-view'); if (dashView) dashView.style.display = 'none';
  }
}

async function checkParentPinModal() {
  const pinInput = $('parent-pin-input');
  const val = (pinInput ? pinInput.value : '').trim();
  const h = await hash(val);
  if (val === '2026' || (S.pinHash && h === S.pinHash) || !S.pinHash) {
    UI.unlocked = true;
    const authView = $('parent-auth-view'); if (authView) authView.style.display = 'none';
    const dashView = $('parent-dashboard-view'); if (dashView) { dashView.style.display = 'block'; renderParentModalDashboard(); }
    toast('Espace parent déverrouillé');
  } else {
    toast('Code PIN incorrect (par défaut : 2026)');
  }
}

function renderParentModalDashboard() {
  const d = UI.day;
  const log = dayLog(d);
  const pInfo = S.parentData[d] || { validated: false, comment: '' };

  const oralQuestions = CORE.map(s => {
    const ex = RAW_EXERCISES.find(e => e.day === d && e.subj === s);
    return ex ? `<li><strong>${SUBJECTS[s].name} :</strong> « ${esc(ex.prompt)} » <br><em>(Réponse attendue : ${esc(ex.answer)})</em></li>` : '';
  }).join('');

  const rows = CORE.map(s => {
    const targetMin = plan(d).isWeekend ? SUBJECTS[s].weekendMin : SUBJECTS[s].targetMin;
    const spent = log[s] || 0;
    const dExs = RAW_EXERCISES.filter(e => e.day === d && e.subj === s);
    const okCount = dExs.filter(e => S.exerciseProgress[e.id]?.status === 'correct').length;
    const qz = S.quizScores[`${d}_${s}`];
    const j = S.journals[`${d}_${s}`];
    return `
      <tr>
        <td><strong style="color:var(--${s.toLowerCase()})">${SUBJECTS[s].name}</strong></td>
        <td>${spent} / ${targetMin} min</td>
        <td>${okCount} / ${dExs.length} réussis</td>
        <td>${qz ? `${qz.score} / ${qz.total}` : 'Non fait'}</td>
        <td>${j ? `${j.feeling || '–'}${j.review ? ' (à revoir : ' + j.review + ')' : ''}` : 'Non renseigné'}</td>
      </tr>
    `;
  }).join('');

  const dash = $('parent-dashboard-view');
  if (!dash) return;
  dash.innerHTML = `
    <div class="memo" style="margin-bottom:1.25rem">
      <h3>📋 Bilan Quotidien Parent — Jour ${d} (${esc(plan(d).theme)})</h3>
      <p style="font-size:0.9rem;margin-top:0.3rem">Point de 10 à 15 minutes chaque soir avec votre enfant.</p>
    </div>

    <table class="data-table" style="margin-bottom:1.25rem">
      <thead>
        <tr>
          <th>Matière</th>
          <th>Temps passé</th>
          <th>Exercices réussis</th>
          <th>Mini-évaluation</th>
          <th>Ressenti de l’élève</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>

    <div class="card" style="margin-bottom:1.25rem;background:var(--surface2)">
      <h4>✍️ Productions écrites de Français (Jour ${d})</h4>
      <p style="font-size:0.88rem;margin-top:0.35rem"><strong>Dictée saisie :</strong> ${esc(S.writings[`${d}_FR_dict`]?.text || S.writings[`${d}_FR_dict`] || 'Aucune dictée saisie aujourd’hui.')}</p>
      <p style="font-size:0.88rem;margin-top:0.35rem"><strong>Paragraphe rédigé :</strong> ${esc(S.writings[`${d}_FR_writ`] || 'Aucun paragraphe saisi aujourd’hui.')}</p>
    </div>

    <div class="card" style="margin-bottom:1.25rem;background:var(--surface2)">
      <h4>🗣️ Questions Flash du Soir (à poser à l'oral en 5 minutes)</h4>
      <ul style="padding-left:1.2rem;margin-top:0.5rem;font-size:0.9rem">${oralQuestions}</ul>
    </div>

    <div class="card" style="margin-bottom:1.25rem">
      <h4>✅ Validation Parentale de la Journée ${d}</h4>
      <div style="margin-top:0.6rem">
        <label class="chk" style="margin-bottom:0.6rem">
          <input type="checkbox" id="modal-parent-val" ${pInfo.validated ? 'checked' : ''}>
          <span>Je valide la réalisation de la journée ${d} (cahier vérifié + échange oral)</span>
        </label>
        <textarea id="modal-parent-comment" rows="2" placeholder="Encouragements ou remarques pour le Jour ${d}...">${esc(pInfo.comment || '')}</textarea>
      </div>
      <div class="row no-print" style="margin-top:0.75rem">
        <button class="btn sc" data-act="save-parent-modal-val">💾 Enregistrer la validation</button>
        <button class="btn alt" onclick="window.print()">🖨️ Imprimer le Bilan (PDF)</button>
        <button class="btn alt" data-act="reset-day-progress" style="color:var(--bad)">🔄 Réinitialiser le Jour ${d}</button>
      </div>
    </div>
  `;
}

function saveParentValidation(day) {
  const check = $('pv') || $('modal-parent-val');
  const commentInp = $('pc') || $('modal-parent-comment');
  const validated = check ? check.checked : false;
  const comment = commentInp ? commentInp.value : '';
  const first = !S.parentData[day]?.validated;

  S.parentData[day] = { validated, comment };
  if (validated && first) award(25, `Journée ${day} validée par les parents`);
  save();
  toast(`✅ Validation du Jour ${day} enregistrée !`);
  render();
  if ($('parent-dashboard-view')?.style.display === 'block') {
    renderParentModalDashboard();
  }
}

function resetCurrentDayProgress(day) {
  if (!confirm(`Voulez-vous vraiment réinitialiser les réponses aux exercices du Jour ${day} ?`)) return;
  RAW_EXERCISES.filter(e => e.day === day).forEach(e => {
    delete S.exerciseProgress[e.id];
  });
  delete S.timeLogs[day];
  save();
  toast(`Jour ${day} réinitialisé`);
  render();
  if ($('parent-dashboard-view')?.style.display === 'block') {
    renderParentModalDashboard();
  }
}

/* ==========================================================================
   RENDER & CYCLE DE VIE
   ========================================================================== */

function render() {
  const app = $('app');
  if (!app) return;
  const body = UI.tab === 'seance' ? viewSeance() : UI.tab === 'cours' ? viewCours() : UI.tab === 'progres' ? viewProgress() : viewParent();
  const scrollY = window.scrollY;
  app.innerHTML = body;
  window.scrollTo(0, scrollY);

  document.querySelectorAll('.nav button').forEach(b => b.setAttribute('aria-current', b.dataset.tab === UI.tab ? 'page' : 'false'));
  updateGamification();
  setSync(syncState);
  saveUI();

  // Initialisation des canevas selon la vue
  if (UI.tab === 'seance') {
    renderBalanceWidget();
    if (UI.subj === 'MA') initMathCanvas();
    else if (UI.subj === 'PH') initPhysicsSimulator();
    else if (UI.subj === 'CH') drawParticleModel('SOLID');
  }
}

/* ==========================================================================
   GESTIONNAIRE D'ÉVÉNEMENTS CENTRALISÉ
   ========================================================================== */

document.addEventListener('click', async ev => {
  const t = ev.target.closest('[data-act],[data-tab]');
  if (!t) {
    if (ev.target.classList.contains('modal-overlay')) {
      ev.target.classList.remove('active');
    }
    return;
  }

  if (t.dataset.tab) {
    UI.tab = t.dataset.tab;
    render();
    window.scrollTo(0, 0);
    return;
  }

  const a = t.dataset.act;
  if (a === 'cours-subj') { UI.coursSubj = t.dataset.s; render(); }
  else if (a === 'jump-cours') { UI.tab = 'cours'; UI.coursSubj = t.dataset.s; render(); window.scrollTo(0, 0); }
  else if (a === 'jump-seance') { UI.tab = 'seance'; UI.day = +t.dataset.d; UI.subj = t.dataset.s; render(); window.scrollTo(0, 0); }
  else if (a === 'day') { UI.day = +t.dataset.d; render(); }
  else if (a === 'subj') { UI.subj = t.dataset.s; render(); }
  else if (a === 'check') checkExercise(t.dataset.id);
  else if (a === 'sol') {
    UI.open[t.dataset.id] = !UI.open[t.dataset.id];
    const ex = RAW_EXERCISES.find(e => e.id === t.dataset.id);
    const card = $(`ex_${ex.id}`) || $(`card_${ex.id}`);
    if (card) card.outerHTML = exerciseCard(ex);
  }
  else if (a === 'timer') timerToggle();
  else if (a === 'addmin-5') addManualMinutes(5);
  else if (a === 'break-15') startBreakTimer();
  else if (a === 'quiz-start') {
    const key = t.dataset.key;
    const qs = quizFor(+key.split('_')[0], key.split('_')[1]);
    UI.quiz[key] = { answers: new Array(qs.length).fill(null) };
    render();
  }
  else if (a === 'pick') {
    const key = t.dataset.key, [day, subj] = key.split('_'), qs = quizFor(+day, subj), run = UI.quiz[key];
    run.answers[+t.dataset.q] = +t.dataset.c;
    const q = qs[+t.dataset.q];
    if (window.KN5e) KN5e.attempt(q.comp, q.choices[+t.dataset.c] === q.correct ? 1 : 0, { difficulty: 1 });
    if (run.answers.every(x => x != null)) {
      const score = qs.reduce((n, q, i) => n + (q.choices[run.answers[i]] === q.correct ? 1 : 0), 0);
      const first = !S.quizScores[key];
      S.quizScores[key] = { score, total: qs.length };
      if (first) award(score, score === qs.length ? 'Quiz parfait · jour ' + day : null);
      save();
    }
    render();
  }
  else if (a === 'speak-dict') speakDictation(+t.dataset.day, parseFloat(t.dataset.rate || '0.75'));
  else if (a === 'speak-stop') stopSpeak();
  else if (a === 'check-dict') checkDictation(+t.dataset.day);
  else if (a === 'rec-start') startAudioRecording();
  else if (a === 'rec-stop') stopAudioRecording();
  else if (a === 'clear-math-canvas') clearMathCanvas();
  else if (a === 'ph-toggle-solid') toggleSolidInCylinder();
  else if (a === 'sim-bal') simBalanceAction(t.dataset.action);
  else if (a === 'particle-mode') drawParticleModel(t.dataset.mode);
  else if (a === 'export-json') exportDataJSON();
  else if (a === 'import-json-btn') $('import-file')?.click();
  else if (a === 'open-bank') openBankModal();
  else if (a === 'close-bank') closeModal('modal-bank');
  else if (a === 'filter-mistakes') filterOnlyMistakes();
  else if (a === 'open-skills') openSkillsModal();
  else if (a === 'close-skills') closeModal('modal-skills');
  else if (a === 'open-parent') openParentModal();
  else if (a === 'close-parent') closeModal('modal-parent');
  else if (a === 'parent-pin-submit') checkParentPinModal();
  else if (a === 'save-parent-val' || a === 'save-parent-modal-val') saveParentValidation(UI.day);
  else if (a === 'reset-day-progress') resetCurrentDayProgress(UI.day);
  else if (a === 'font-plus') adjustFontSize(1);
  else if (a === 'font-minus') adjustFontSize(-1);
  else if (a === 'pin') {
    const v = ($('pin').value || '').trim();
    if (v === '2026' || (S.pinHash && (await hash(v)) === S.pinHash) || !S.pinHash) {
      UI.unlocked = true; UI.pinErr = '';
      save(); render();
      toast('Espace parent déverrouillé');
    } else {
      UI.pinErr = 'Code incorrect (Code par défaut : 2026).';
      render();
    }
  }
  else if (a === 'lock') { UI.unlocked = false; render(); }
  else if (a === 'copy-report') {
    const txt = reportText(buildReport(...(UI.report === 'w1' ? [1, 7] : UI.report === 'w2' ? [8, 14] : [1, 14])));
    try { await navigator.clipboard.writeText(txt); toast('Texte copié'); }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast('Texte copié'); } catch (_) { toast('Copie impossible'); }
      ta.remove();
    }
  }
  else if (a === 'save-report') {
    try {
      const r = UI.report === 'w1' ? [1, 7] : UI.report === 'w2' ? [8, 14] : [1, 14];
      const blob = new Blob([reportFile(buildReport(r[0], r[1]))], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob), a2 = document.createElement('a');
      a2.href = url; a2.download = `bilan-cap5e-jours-${r[0]}-${r[1]}.html`; document.body.appendChild(a2); a2.click(); a2.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      toast('Rapport enregistré');
    } catch (e) { toast('Enregistrement impossible'); }
  }
});

document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.dataset.draft) UI.drafts[t.dataset.draft] = t.value;
  if (t.dataset.actInput === 'writing') saveWriting(+t.dataset.day);
  if (t.dataset.actInput === 'ph-v1') updatePhysicsSimulator();
  if (t.id === 'bank-search') renderBankList();
});

document.addEventListener('change', ev => {
  const t = ev.target;
  if (t.id === 'import-file' && t.files?.length) {
    importDataJSON(t.files[0]);
  } else if (t.id === 'bank-filter-subj' || t.id === 'bank-filter-diff') {
    renderBankList();
  } else if (t.dataset.jf) {
    const j = S.journals[t.dataset.key] = Object.assign({ understood: '', review: '', feeling: '' }, S.journals[t.dataset.key]);
    const wasEmpty = !j.understood && !j.review && !j.feeling;
    j[t.dataset.jf] = t.value;
    if (wasEmpty) award(3);
    save();
    updateGamification();
  } else if (t.dataset.pd) {
    const p = S.parentData[UI.day] = Object.assign({ validated: false, comment: '' }, S.parentData[UI.day]);
    p[t.dataset.pd] = t.type === 'checkbox' ? t.checked : t.value;
    save();
    if (t.type === 'checkbox') render();
  } else if (t.dataset.actChange === 'report') {
    UI.report = t.value;
    render();
  }
});

document.addEventListener('keydown', ev => {
  if (ev.key === 'Enter' && ev.target.dataset?.draft && ev.target.tagName === 'INPUT') {
    ev.preventDefault();
    checkExercise(ev.target.dataset.draft);
  }
  if (ev.key === 'Enter' && ev.target.id === 'pin') $('pin')?.parentElement?.querySelector('[data-act="pin"]')?.click();
  if (ev.key === 'Enter' && ev.target.id === 'parent-pin-input') checkParentPinModal();
  if (ev.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
  }
});

$('theme')?.addEventListener('click', toggleDarkMode);
const th = LS.get('cap5e_theme'); if (th) document.documentElement.dataset.theme = th;
if (S.fontSize) document.documentElement.style.fontSize = S.fontSize + 'px';

render();
initCloud();
if (window.KN5e) KN5e.init();
