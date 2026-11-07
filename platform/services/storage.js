/* Storage service: one small async interface, so levels never touch localStorage or the cloud directly.
   Store: { get(key), set(key, value), remove(key), keys(prefix) }  (values are JSON-serialisable)
   Keys follow  kn:v1:<kind>:<id>  e.g. rec:c9x2k1ab (learner record), acct (parent account). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.KN = root.KN || {}; root.KN.storage = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  var PREFIX = 'kn:v1:';
  function createMemoryStore() {
    var m = {};
    return {
      get: async function (k) { return k in m ? JSON.parse(m[k]) : null; },
      set: async function (k, v) { m[k] = JSON.stringify(v); },
      remove: async function (k) { delete m[k]; },
      keys: async function (p) { return Object.keys(m).filter(function (k) { return k.indexOf(p || '') === 0; }); }
    };
  }
  /* localStorage with an in-memory fallback when it is blocked (private mode, sandboxed frames). */
  function createLocalStore(ls) {
    var mem = createMemoryStore(), ok = true;
    try { ls = ls || localStorage; ls.setItem(PREFIX + 'probe', '1'); ls.removeItem(PREFIX + 'probe'); } catch (e) { ok = false; }
    if (!ok) return mem;
    return {
      get: async function (k) { try { var r = ls.getItem(PREFIX + k); return r ? JSON.parse(r) : null; } catch (e) { return null; } },
      set: async function (k, v) { try { ls.setItem(PREFIX + k, JSON.stringify(v)); } catch (e) { /* quota: caller keeps going */ } },
      remove: async function (k) { try { ls.removeItem(PREFIX + k); } catch (e) {} },
      keys: async function (p) {
        var out = []; try { for (var i = 0; i < ls.length; i++) { var k = ls.key(i); if (k.indexOf(PREFIX + (p || '')) === 0) out.push(k.slice(PREFIX.length)); } } catch (e) {}
        return out;
      }
    };
  }
  return { PREFIX: PREFIX, createMemoryStore: createMemoryStore, createLocalStore: createLocalStore };
});
