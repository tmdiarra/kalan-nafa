/* Connects Cap 5e to the shared learner record (KN.record). The screens keep their own presentation state (points, badges,
   journals, parent data) until the account and consent screens arrive (migration step 7); skill mastery also goes to the shared
   record, stored locally. Nothing is sent to a server. */
const KN5e = (function () {
  const R = KN.record.create({ level: '5e', nick: 'Élève' });
  return { init: R.init, time: R.time, record: R.record, attempt: (comp, result, opts) => R.attempt(KN_SKILL_OF[comp], result, opts) };
})();
