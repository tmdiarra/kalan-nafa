#!/usr/bin/env node
/* Converter: modules/cm2/legacy/c_*.js -> content/cm2/*.json and bundle.js (Kalan Nafa schema v1).
   Run:  node tools/convert-cm2.js     The output is generated; edit this script or the source data, not the JSON. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..'), out = path.join(root, 'content/cm2'), src = path.join(root, 'modules/cm2/legacy');
const ctx = { window: {}, console }; vm.createContext(ctx);
vm.runInContext(['c_maths.js', 'c_fr.js', 'c_eval.js'].map(f => fs.readFileSync(path.join(src, f), 'utf8')).join('\n') + '\n;this.out={MATHS,FR,EVAL,DICTEE}', ctx);
const { MATHS, FR, EVAL, DICTEE } = ctx.out;

/* Stable skill ids, in lesson order (days 1-6, 8-13). Never rename one after progress exists. */
const SLUG = {
  ma: ['grands-nombres', 'comparer-et-arrondir', 'addition-soustraction', 'multiplication', 'division-euclidienne', 'multiples-et-diviseurs',
       'fractions-sens', 'fractions-droite-graduee', 'fractions-decimales', 'perimetres-et-longueurs', 'aires', 'resolution-de-problemes'],
  fr: ['conte-et-recit', 'present-futur-imperatif', 'imparfait-passe-simple', 'passe-compose-et-accord', 'phrase-et-ponctuation', 'fonctions',
       'accords', 'homophones', 'lexique', 'lire-pour-comprendre', 'ecrire-un-recit', 'conditionnel-et-oral']
};
const SUBJ = { m: 'ma', f: 'fr' }, DATA = { m: MATHS, f: FR };
const pad = n => String(n).padStart(2, '0'), id = (...p) => 'cm2.' + p.join('');
const NOTE = 'Label taken from the legacy Cahier de vacances CM2. A teacher must map it to the programme domain and end-of-year expectation.';
const official = { cycle: 3, status: 'unmapped', note: NOTE };
const skills = [], lessons = [], activities = [], days = [];
const lessonDays = Object.keys(MATHS).map(Number).sort((a, b) => a - b);
if (lessonDays.length !== 12) throw new Error('expected 12 lesson days');
const skillOf = {};   /* `${subject}${day}` -> skill id */
for (const s of ['m', 'f']) lessonDays.forEach((d, i) => {
  const sid = `cm2.${SUBJ[s]}.${SLUG[SUBJ[s]][i]}`; skillOf[s + d] = sid;
  skills.push({ id: sid, level: 'cm2', subject: SUBJ[s], title: DATA[s][d].titre, official, legacy: { subject: s, day: d } });
});
const extra = [['cm2.ma.calcul-mental', 'ma', 'Calcul mental', { generated: true }], ['cm2.fr.dictee', 'fr', 'Dictée', {}], ['cm2.fr.production-ecrit', 'fr', "Production d'écrit", {}],
  ['cm2.ma.evaluation', 'ma', 'Évaluation de mathématiques', { note: 'Covers several lessons; questions are not yet mapped to lesson skills.' }],
  ['cm2.fr.evaluation', 'fr', 'Évaluation de français', { note: 'Covers several lessons; questions are not yet mapped to lesson skills.' }]];
extra.forEach(([sid, subject, title, legacy]) => skills.push({ id: sid, level: 'cm2', subject, title, official, legacy }));

const quizAct = (base, q) => q.o
  ? { ...base, type: 'choice', prompt: q.q, options: q.o, answer: q.a, solution: q.e }
  : { ...base, type: 'typed', kind: 'number', prompt: q.q, answer: q.n[0], accept: q.n.slice(), solution: q.e };

for (const d of Object.keys(DICTEE).map(Number)) {
  const D = DICTEE[d];
  activities.push({ id: id('dict-d', pad(d)), skill: 'cm2.fr.dictee', type: 'dictation', title: D.titre, prompt: 'Dictée du jour ' + d, text: D.phrases.join(' '), segments: D.phrases.slice(), legacy: { day: d } });
}
for (let d = 1; d <= 14; d++) {
  const day = { day: d, kind: EVAL[d] ? 'evaluation' : 'lesson', weekend: false, tasks: [] };
  if (EVAL[d]) {
    const E = EVAL[d], pre = `e${pad(d)}`; day.theme = E.titre;
    for (const s of ['m', 'f']) {
      const sub = SUBJ[s], sk = `cm2.${sub}.evaluation`;
      const ids = E[s === 'm' ? 'maths' : 'fr'].map((q, i) => {
        const a = quizAct({ id: id(pre, '-', sub, '-q', pad(i + 1)), skill: sk, legacy: { day: d, subject: s, kind: 'eval', idx: i } }, q); activities.push(a); return a.id;
      });
      const task = { subject: sub, skill: sk, activities: [], quiz: ids };
      if (s === 'f') {
        const R = E.redac, rid = id(pre, '-redac');
        activities.push({ id: rid, skill: 'cm2.fr.production-ecrit', type: 'open', title: R.titre, prompt: R.consigne, criteria: R.grille.slice(), minutes: parseInt(R.duree, 10), legacy: { day: d, kind: 'redac' } });
        task.activities = [rid]; task.dictation = id('dict-d', pad(d));
      }
      day.tasks.push(task);
    }
  } else {
    for (const s of ['m', 'f']) {
      const sub = SUBJ[s], X = DATA[s][d], sk = skillOf[s + d], lid = id('d', pad(d), '-', sub);
      lessons.push({ id: lid, skill: sk, title: X.titre, blocks: [{ kind: 'html', title: 'Cours', text: X.cours }], legacy: { day: d, subject: s } });
      const ex = X.exos.map((e, i) => {
        const a = { id: id('d', pad(d), '-', sub, '-x', i + 1), skill: sk, type: 'open', title: e.t, prompt: e.en, solution: e.corr, hint: e.ind, legacy: { day: d, subject: s, kind: 'exo', idx: i } };
        if (a.hint === undefined) delete a.hint; activities.push(a); return a.id;
      });
      const qz = X.quiz.map((q, i) => { const a = quizAct({ id: id('d', pad(d), '-', sub, '-q', i + 1), skill: sk, legacy: { day: d, subject: s, kind: 'quiz', idx: i } }, q); activities.push(a); return a.id; });
      const task = { subject: sub, skill: sk, topic: X.titre, lesson: lid, activities: ex, quiz: qz };
      if (s === 'f') task.dictation = id('dict-d', pad(d));
      day.tasks.push(task);
    }
  }
  days.push(day);
}
const level = { id: 'cm2', label: 'CM2', cycle: 3, ages: '10–11 ans', mode: 'plan', theme: 'junior', locale: 'fr', audio: true,
  subjects: [{ id: 'ma', name: 'Mathématiques' }, { id: 'fr', name: 'Français' }],
  activities: ['choice', 'typed', 'open', 'dictation'], tools: ['dictation', 'journal'],
  scoring: { scale: 'stars' }, parent: { view: 'dashboard', pin: false }, status: 'review' };
const plan = { id: 'cm2.t1', level: 'cm2', title: 'Cahier de vacances : plan de 14 jours', days };
fs.mkdirSync(out, { recursive: true });
const w = (f, d) => fs.writeFileSync(path.join(out, f), JSON.stringify(d, null, 1) + '\n');
fs.writeFileSync(path.join(out, 'bundle.js'), '/* generated by tools/convert-cm2.js; do not edit */\nwindow.KN_CONTENT = ' + JSON.stringify({ level, skills, lessons, activities, plan }) + ';\n');
w('level.json', level); w('skills.json', skills); w('lessons.json', lessons); w('activities.json', activities); w('plan.json', plan);
console.log(`cm2: ${skills.length} skills, ${lessons.length} lessons, ${activities.length} activities, ${days.length} plan days`);
