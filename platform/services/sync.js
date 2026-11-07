/* Local-first sync. The device copy is always written first. The cloud is used only when the parent has consented
   (consent() returns true) and a remote is configured. Conflicts are resolved with learner.merge.
   Remote: { pull(id) -> Promise<record|null>, push(id, record) -> Promise<void> }
   Status: local | syncing | synced | error */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('../engine/learner.js'));
  else { root.KN = root.KN || {}; root.KN.sync = factory(root.KN.learner); }
})(typeof self !== 'undefined' ? self : this, function (learner) {
  function createMemoryRemote() {
    var db = {}; return {
      pull: async function (id) { return db[id] ? JSON.parse(db[id]) : null; },
      push: async function (id, rec) { db[id] = JSON.stringify(rec); }, _db: db
    };
  }
  function createSync(o) {
    var store = o.store, remote = o.remote || null, consent = o.consent || function () { return false; };
    var delay = o.debounceMs == null ? 800 : o.debounceMs, timer = null, pending = {}, status = 'local';
    var setStatus = function (s) { status = s; if (o.onStatus) o.onStatus(s); };
    var active = function () { return !!remote && !!consent(); };

    async function load(id) {
      var local = await store.get('rec:' + id);
      if (!active()) { setStatus('local'); return local; }
      try {
        setStatus('syncing');
        var cloud = await remote.pull(id), merged = local && cloud ? learner.merge(local, cloud) : (cloud || local);
        if (merged) await store.set('rec:' + id, merged);
        setStatus('synced'); return merged;
      } catch (e) { setStatus('error'); return local; }
    }
    async function flush() {
      clearTimeout(timer); timer = null;
      var ids = Object.keys(pending); pending = {};
      if (!active() || !ids.length) return;
      try { setStatus('syncing'); for (var i = 0; i < ids.length; i++) await remote.push(ids[i], await store.get('rec:' + ids[i])); setStatus('synced'); }
      catch (e) { ids.forEach(function (x) { pending[x] = true; }); setStatus('error'); }
    }
    async function save(rec) {
      await store.set('rec:' + rec.id, rec);
      if (!active()) { setStatus('local'); return; }
      pending[rec.id] = true; clearTimeout(timer);
      if (delay === 0) return flush();
      timer = setTimeout(flush, delay);
    }
    return { load: load, save: save, flush: flush, status: function () { return status; } };
  }
  return { createSync: createSync, createMemoryRemote: createMemoryRemote };
});
