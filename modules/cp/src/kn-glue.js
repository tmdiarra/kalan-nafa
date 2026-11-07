/* Connects Safari CP to the shared learner record (KN.record). The engine keeps its own state (safari-cp-v2: facets, days,
   game, children and PIN) until the account and consent screens (step 7). One local record serves the level for now, so
   siblings share it until then. Local only; nothing is sent to a server. */
const KNcp = (function () {
  const R = KN.record.create({ level: 'cp', nick: 'Explorateur' });
  return { init: R.init, record: R.record, time: R.time,
    attempt: (nodeId, ok, tier) => R.attempt(KN_SKILL_OF[nodeId], ok ? 1 : 0, { difficulty: tier === 'independent' ? 2 : 1 }) };
})();
