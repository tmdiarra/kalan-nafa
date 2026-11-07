/* Connects Cap Lycée to the shared learner record (KN.record) and shared marking. The screens keep their own state
   (CAP_LYCEE_V1) until the account and consent screens arrive (migration step 7). Local only; nothing is sent to a server. */
window.KNlycee = (function () {
  var R = KN.record.create({ level: 'lycee', nick: 'Lycéen' });
  return {
    init: R.init, record: R.record, time: R.time,
    /** mark a chapter-quiz answer with the shared engine and record it against the chapter's skill; returns true if correct */
    quiz: function (blockId, chapId, q, picked, itemId) {
      var ok = KN.marking.mark({ type: 'choice', options: q.o, answer: q.a }, picked).correct;
      R.attempt(window.LYCEE.skillOf(blockId, chapId), ok ? 1 : 0, { difficulty: 2, itemId: itemId });
      return ok;
    }
  };
})();
