#!/usr/bin/env node
/* Pilot converter: modules/5e/legacy/data.js -> content/5e/*.json and bundle.js (Kalan Nafa schema v1).
   Run:  node tools/convert-5e.js     The output is generated; edit this script or the source data, not the JSON. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..'), out = path.join(root, 'content/5e');
const ctx = { window: {}, console }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'modules/5e/legacy/data.js'), 'utf8') +
  ';this.out={SUBJECTS,COMPETENCIES_REF,DAYS_PLAN,RAW_EXERCISES}', ctx);
const { SUBJECTS, COMPETENCIES_REF, DAYS_PLAN, RAW_EXERCISES } = ctx.out;

/* Stable skill ids, chosen by hand. Never rename one after progress exists: add a new id and retire the old. */
const SLUG = {
  FR_C1: 'classes-grammaticales', FR_C2: 'fonctions-grammaticales', FR_C3: 'temps-du-recit', FR_C4: 'lecture-litteraire', FR_C5: 'ecriture-et-oral',
  MA_C1: 'priorites-operatoires', MA_C2: 'nombres-relatifs', MA_C3: 'fractions', MA_C4: 'symetrie-centrale', MA_C5: 'triangles',
  CH_C1: 'etats-de-la-matiere', CH_C2: 'modele-particulaire', CH_C3: 'melanges-et-separation', CH_C4: 'dissolution', CH_C5: 'air-et-gaz',
  PH_C1: 'securite-laboratoire', PH_C2: 'mesure-des-volumes', PH_C3: 'mesure-des-masses', PH_C4: 'conversions-unites', PH_C5: 'demarche-scientifique'
};
const sub = s => s.toLowerCase();
const skillId = comp => `5e.${sub(comp.split('_')[0])}.${SLUG[comp]}`;
const w = (f, d) => fs.writeFileSync(path.join(out, f), JSON.stringify(d, null, 1) + '\n');
fs.mkdirSync(out, { recursive: true });

const skills = [];
for (const [subj, list] of Object.entries(COMPETENCIES_REF)) for (const c of list) {
  if (!SLUG[c.id]) throw new Error('no slug for ' + c.id);
  skills.push({ id: skillId(c.id), level: '5e', subject: sub(subj), title: c.label,
    official: { cycle: 4, status: 'unmapped', note: 'Label taken from the legacy Cap 5e Révisions reference. A teacher must map it to the programme domain and end-of-year expectation.' },
    legacy: { id: c.id } });
}

const activities = RAW_EXERCISES.map(e => {
  const a = { id: '5e.' + e.id.toLowerCase().replace('_', '-'), skill: skillId(e.comp), type: 'typed', difficulty: e.level, minutes: e.time,
    prompt: e.prompt, answer: e.answer, solution: e.solution, trap: e.trap, tags: [e.type], legacy: { id: e.id, day: e.day, type: e.type, comp: e.comp } };
  if (e.accept && e.accept.length) a.accept = e.accept.slice();   /* kept exactly, even when it omits the answer */
  return a;
});
const lessons = [], plan = { id: '5e.t1', level: '5e', title: 'Trimestre 1 : plan de 14 jours', days: [] };
const KIND = { DIAG: 'diagnostic', REV: 'revision', WE: 'weekend', EVAL1: 'evaluation', EVAL2: 'evaluation' };
for (const d of DAYS_PLAN) {
  if (!KIND[d.type]) throw new Error('unmapped day type ' + d.type);
  const pad = String(d.day).padStart(2, '0'), day = { day: d.day, code: d.type, kind: KIND[d.type], theme: d.theme, weekend: !!d.isWeekend, tasks: [] };
  for (const S of d.order.filter(s => d[s])) {
    const p = d[S], lid = `5e.d${pad}-${sub(S)}`, blocks = [];
    if (p.course) blocks.push({ kind: 'html', title: 'Rappel de cours', text: p.course });
    if (p.schema) blocks.push({ kind: 'schema', text: p.schema });
    if (p.memo) blocks.push({ kind: 'memo', text: p.memo });
    if (p.experiment) blocks.push({ kind: 'experiment', text: p.experiment });
    if (!blocks.length) blocks.push({ kind: 'text', text: p.topic });
    lessons.push({ id: lid, skill: skillId(p.comp), title: p.topic, blocks, legacy: { day: d.day, subject: S } });
    const task = { subject: sub(S), skill: skillId(p.comp), topic: p.topic, lesson: lid,
      activities: activities.filter(a => a.type === 'typed' && a.legacy.id.startsWith(S + '_') && a.legacy.day === d.day).map(a => a.id) };
    if (p.dictation) {
      const did = `5e.dict-d${pad}`;
      activities.push({ id: did, skill: skillId(p.comp), type: 'dictation', difficulty: 2, minutes: 10, prompt: `Dictée du jour ${d.day}`, text: p.dictation, rates: [0.65, 0.45], legacy: { day: d.day } });
      task.dictation = did;
    }
    day.tasks.push(task);
  }
  plan.days.push(day);
}
const lvlSubj = s => ({ id: sub(s.code), name: s.name, color: s.color, light: s.light, icon: s.icon, coeff: s.coeff, targetMin: s.targetMin, weekendMin: s.weekendMin });
const level = { id: '5e', label: '5e', cycle: 4, ages: '12–13 ans', mode: 'plan', theme: 'ado', locale: 'fr', audio: true,
  subjects: Object.values(SUBJECTS).filter(s => s.code !== 'QZ').map(lvlSubj), transversal: lvlSubj(SUBJECTS.QZ),
  activities: ['typed', 'choice', 'dictation', 'open'], tools: ['journal', 'dictation'],
  scoring: { scale: 20, exerciseWeight: 0.6, quizWeight: 0.4, levelWeights: [1, 2, 3] },
  parent: { view: 'pin-report', pin: true }, engine: { lapseDays: 2 }, status: 'review' };
/* bundle.js lets the pages load all content synchronously (no fetch, works from file://) */
const bundle = { level, skills, lessons, activities, plan };
fs.writeFileSync(path.join(out, 'bundle.js'), '/* generated by tools/convert-5e.js; do not edit */\nwindow.KN_CONTENT = ' + JSON.stringify(bundle) + ';\n');
w('level.json', level); w('skills.json', skills); w('lessons.json', lessons); w('activities.json', activities); w('plan.json', plan);
console.log(`5e: ${skills.length} skills, ${lessons.length} lessons, ${activities.length} activities, ${plan.days.length} plan days`);
