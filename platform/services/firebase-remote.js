/* Cloud remote for KN.sync, written against a minimal Firestore-like handle so it can be tested without the SDK:
     db.doc(path) -> { get() -> { exists, data() }, set(obj), delete() }
   In the browser, wrap the Firebase compat SDK:  KN.firebaseRemote.create({ db: firebase.firestore(), uid: user.uid })
   Layout (matches firestore.rules.draft): accounts/{uid}/children/{childId} holds { rec }. Only the parent's own uid can touch it.
   Sync runs only after the parent's consent (see sync.js); this file never decides that. Use an EU region for the project. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.KN = root.KN || {}; root.KN.firebaseRemote = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  function create(o) {
    if (!o || !o.db || !o.uid) throw new Error('firebaseRemote needs { db, uid }');
    var path = function (id) { return 'accounts/' + o.uid + '/children/' + id; };
    return {
      pull: async function (id) { var s = await o.db.doc(path(id)).get(); return s.exists ? (s.data().rec || null) : null; },
      push: async function (id, rec) { await o.db.doc(path(id)).set({ rec: rec }); },
      remove: async function (id) { await o.db.doc(path(id)).delete(); },
      /* Publishes the parent's consent flag; the rules refuse child records unless it is true. */
      setConsent: async function (sync, ts) { await o.db.doc('accounts/' + o.uid).set({ consent: { sync: !!sync, ts: ts || Date.now() } }); }
    };
  }
  return { create: create };
});
