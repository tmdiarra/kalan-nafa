/* Quiz generators (mini-quiz per subject and day, transversal quiz). They read RAW_EXERCISES, built from content/5e by legacy-globals.js. */
/* Générateur de QCM de fin de séance (5 questions par matière et par jour)
   et de Quiz Transversal Quotidien (8 questions mêlant les 4 matières) */
function getMiniQuizForDayAndSubj(day, subj) {
  const dayEx = RAW_EXERCISES.filter(e => e.subj === subj && e.day === day);
  const otherEx = RAW_EXERCISES.filter(e => e.subj === subj && e.day !== day);
  const pool = [...dayEx, ...otherEx.slice((day * 2) % otherEx.length, ((day * 2) % otherEx.length) + 5)].slice(0, 5);
  return pool.map((ex, idx) => buildMCQFromExercise(ex, idx));
}

function getTransversalQuizForDay(day) {
  const subjs = ['FR', 'MA', 'CH', 'PH'];
  const list = [];
  subjs.forEach(s => {
    const dayEx = RAW_EXERCISES.filter(e => e.subj === s && e.day === day);
    if (dayEx[0]) list.push(buildMCQFromExercise(dayEx[0], list.length));
    if (dayEx[1]) list.push(buildMCQFromExercise(dayEx[1], list.length));
  });
  return list.slice(0, 8);
}

function buildMCQFromExercise(ex, idx) {
  const distractorsMap = {
    FR: ['adjectif qualificatif', 'complément d\'objet direct', 'complément circonstanciel', 'imparfait', 'nom commun', 'conjonction', 'métaphore', 'substitut pronominal'],
    MA: ['0', '12', '-12', '1/2', '3/8', '90', '45', 'parallèles', 'milieu', 'impossible'],
    CH: ['solide', 'liquide', 'gaz', 'fusion', 'solidification', 'vaporisation', 'liquéfaction', 'mélange homogène', 'mélange hétérogène', 'filtrat', 'distillat', 'diazote', 'dioxygène'],
    PH: ['balance', 'éprouvette graduée', 'ménisque', 'tare', 'parallaxe', '100', '1000', '250', 'même masse', 'flotter', 'couler', 'volume']
  };
  const correct = ex.answer;
  const pool = (distractorsMap[ex.subj] || []).filter(d => d.toLowerCase() !== correct.toLowerCase());
  const choices = [correct];
  let seed = ex.id.charCodeAt(3) + ex.day + idx;
  while (choices.length < 4 && pool.length > 0) {
    const pick = pool[seed % pool.length];
    if (!choices.includes(pick)) choices.push(pick);
    seed += 3;
  }
  // Mélange déterministe
  choices.sort((a, b) => ((a.length + seed) % 3) - ((b.length + seed) % 3));
  return {
    qid: `Q_${ex.id}_D${ex.day}`,
    subj: ex.subj,
    comp: ex.comp,
    prompt: ex.prompt,
    choices,
    correct,
    explanation: ex.solution
  };
}
