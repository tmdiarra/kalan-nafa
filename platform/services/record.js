/* Level-side access to the shared learner record. One call to init() loads (or creates) the local account, the child for this
   level and the record; attempt() and time() then update and save it. Local only: no remote is configured, so nothing leaves
   the device. Every call is safe if initialisation failed or has not finished (it does nothing).
   The record belongs to the ACTIVE child of the parent account (chosen on the Family page), whatever the level being played;
   skill ids carry the level, so one record holds work from several levels. If no child exists yet, one is created for this level. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('../engine/learner.js'), require('./storage.js'), require('./sync.js'), require('./accounts.js'));
  else { root.KN = root.KN || {}; root.KN.record = factory(root.KN.learner, root.KN.storage, root.KN.sync, root.KN.accounts); }
})(typeof self !== 'undefined' ? self : this, function (learner, storage, sync, accounts) {
  /* o: { level: '5e', nick: 'Élève', store?: Store, remote?: Remote } */
  function create(o) {
    var rec = null, syncer = null, store = o.store;
    async function init() {
      try {
        store = store || storage.createLocalStore();
        var A = accounts.createAccounts(store), acct = (await A.load()) || (await A.create(''));
        var child = acct.children.find(function (c) { return c.id === acct.active; }) || acct.children[0] || (await A.addChild(o.nick || 'Élève', o.level));
        if (!acct.active) await A.switchChild(child.id);
        var consented = !!(acct.consent && acct.consent.sync);
        syncer = sync.createSync({ store: store, remote: o.remote || null, consent: function () { return consented; } });
        rec = (await syncer.load(child.id)) || learner.create({ id: child.id, name: child.nick, level: child.level || o.level, now: Date.now() });
      } catch (e) { rec = null; }
      return !!rec;
    }
    function attempt(skillId, result, opts) { if (!rec || !skillId) return; rec = learner.recordAttempt(rec, skillId, result, opts); syncer.save(rec); }
    function time(minutes) { if (!rec || !minutes) return; rec = learner.addTime(rec, minutes); syncer.save(rec); }
    return { init: init, attempt: attempt, time: time, record: function () { return rec; } };
  }
  return { create: create };
});
