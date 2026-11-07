/* Connects the Cahier CM2 to the shared learner record (KN.record). The screens keep their own state (S) for now; skill mastery
   and study time also go to the shared record, stored locally. Nothing is sent to a server. */
const KNcm2 = (function () {
  const R = KN.record.create({ level: 'cm2', nick: 'Élève' });
  /* quiz keys are 'flash', 'm-quiz', 'f-quiz', 'm-eval', 'f-eval'; ratings 'ok' / 'part' / 'redo' */
  const skillFor = (d, key) => key === 'flash' ? 'cm2.ma.calcul-mental' : key.endsWith('-eval') ? 'cm2.' + (key[0] === 'm' ? 'ma' : 'fr') + '.evaluation' : KN_SKILL_LESSON[key[0] + d];
  const RATING = { ok: 1, part: 0.5, redo: 0 };
  return {
    init: R.init, time: R.time, record: R.record,
    quiz: (d, key, ok) => R.attempt(skillFor(d, key), ok ? 1 : 0),
    exo: (d, s, rating) => R.attempt(KN_SKILL_LESSON[s + d], RATING[rating] == null ? 0 : RATING[rating]),
    dictee: (err, n) => R.attempt('cm2.fr.dictee', Math.max(0, 1 - err / Math.max(1, n)))
  };
})();
