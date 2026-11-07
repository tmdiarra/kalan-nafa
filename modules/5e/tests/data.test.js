// Vérifie la cohérence des données pédagogiques, reconstruites depuis content/5e (node tests/data.test.js)
const fs = require('fs'), vm = require('vm'), path = require('path');
const content = JSON.parse(fs.readFileSync(path.join(__dirname, '../../../content/5e/bundle.js'), 'utf8').replace(/^[\s\S]*?window\.KN_CONTENT = /, '').replace(/;\s*$/, ''));
const ctx = { window: { KN_CONTENT: content } }; ctx.KN = {}; vm.createContext(ctx);
const load = f => fs.readFileSync(path.join(__dirname, '../js', f), 'utf8');
vm.runInContext(load('legacy-from-content.js'), ctx);
vm.runInContext(load('legacy-globals.js') + '\n' + load('quiz.js') +
  '\n;this.__out = { SUBJECTS, COMPETENCIES_REF, DAYS_PLAN, RAW_EXERCISES, getMiniQuizForDayAndSubj, getTransversalQuizForDay };', ctx);
const { SUBJECTS, COMPETENCIES_REF, DAYS_PLAN, RAW_EXERCISES, getMiniQuizForDayAndSubj, getTransversalQuizForDay } = ctx.__out;
let fails = 0;
const ok = (c, m) => { if (!c) { fails++; console.error('ÉCHEC :', m); } };
ok(DAYS_PLAN.length === 14, '14 jours attendus');
ok(RAW_EXERCISES.length === 240, '240 exercices attendus, trouvés ' + RAW_EXERCISES.length);
const ids = new Set(RAW_EXERCISES.map(e => e.id)); ok(ids.size === RAW_EXERCISES.length, 'identifiants uniques');
const comps = new Set(Object.values(COMPETENCIES_REF).flat().map(c => c.id));
RAW_EXERCISES.forEach(e => { ok(comps.has(e.comp), e.id + ' : compétence inconnue ' + e.comp); ok(e.answer && e.prompt && e.solution, e.id + ' : champ manquant'); ok([1, 2, 3].includes(e.level), e.id + ' : niveau'); ok(e.day >= 1 && e.day <= 14, e.id + ' : jour'); });
['FR', 'MA', 'PH', 'CH'].forEach(s => {
  ok(RAW_EXERCISES.filter(e => e.subj === s).length === 60, s + ' : 60 exercices attendus');
  DAYS_PLAN.forEach(d => { ok(d[s] && d[s].course, `jour ${d.day} ${s} : cours manquant`); ok(getMiniQuizForDayAndSubj(d.day, s).length > 0, `jour ${d.day} ${s} : quiz vide`); });
});
DAYS_PLAN.forEach(d => ok(getTransversalQuizForDay(d.day).length > 0, `jour ${d.day} : quiz transversal vide`));
console.log(fails ? fails + ' échec(s)' : 'Toutes les vérifications ont réussi');
process.exit(fails ? 1 : 0);
