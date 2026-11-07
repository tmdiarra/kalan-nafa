/* Accounts and roles, local part. The parent owns the account; children are PIN-opened profiles; teachers link to a
   class by code (server side, see firestore.rules.draft). The PIN is a deterrent on the device, not security:
   real access control for parent and teacher data is enforced by Firestore rules.
   Account: { v, id, role: 'parent', name, pin: {salt, hash}|null, children: [{id, nick, level}], active, consent: {sync, ts}, fails, lockUntil } */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.KN = root.KN || {}; root.KN.accounts = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  var rnd = function (n) {
    var a = new Uint8Array(n); (globalThis.crypto || root.crypto).getRandomValues(a);
    return Array.from(a, function (b) { return (b % 36).toString(36); }).join('');
  };
  async function hash(salt, pin) {
    var buf = await (globalThis.crypto || root.crypto).subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + pin));
    return Array.from(new Uint8Array(buf), function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }
  function createAccounts(store, clock, remote) {
    var now = clock || function () { return Date.now(); };
    var load = function () { return store.get('acct'); };
    var save = function (a) { return store.set('acct', a).then(function () { return a; }); };
    async function need() { var a = await load(); if (!a) throw new Error('no account'); return a; }
    /* Cloud deletions that failed (offline) stay queued in the account and are retried; nothing is forgotten. */
    async function flushErasures() {
      var a = await load(); if (!a || !a.erase || !a.erase.length) return a;
      if (remote && remote.remove) {
        var left = [];
        for (var i = 0; i < a.erase.length; i++) { try { await remote.remove(a.erase[i]); } catch (e) { left.push(a.erase[i]); } }
        a.erase = left;
      } else if (!remote) a.erase = [];
      return save(a);
    }
    return {
      flushErasures: flushErasures,
      load: load,
      create: async function (name) {
        return save({ v: 1, id: 'p' + rnd(10), role: 'parent', name: name || '', pin: null, children: [], active: null,
                      consent: { sync: false, ts: 0 }, fails: 0, lockUntil: 0 });
      },
      addChild: async function (nick, level) {
        var a = await need(), c = { id: 'c' + rnd(8), nick: nick, level: level };
        a.children.push(c); a.active = a.active || c.id; await save(a); return c;
      },
      removeChild: async function (id) {
        var a = await need(); a.children = a.children.filter(function (c) { return c.id !== id; });
        if (a.active === id) a.active = a.children[0] ? a.children[0].id : null;
        await store.remove('rec:' + id);   /* right to erasure: the learner record goes too, on the device and in the cloud */
        a.erase = (a.erase || []).concat(id); await save(a); return flushErasures();
      },
      switchChild: async function (id) { var a = await need(); if (!a.children.some(function (c) { return c.id === id; })) throw new Error('unknown child'); a.active = id; return save(a); },
      setLevel: async function (id, level) { var a = await need(); a.children.forEach(function (c) { if (c.id === id) c.level = level; }); return save(a); },
      setPin: async function (pin) {
        if (!/^\d{4}$/.test(pin)) throw new Error('PIN must be 4 digits');
        var a = await need(), salt = rnd(12); a.pin = { salt: salt, hash: await hash(salt, pin) }; a.fails = 0; a.lockUntil = 0; return save(a);
      },
      /* Returns { ok, locked, retryInMs }. Five misses lock the PIN for one minute. */
      verifyPin: async function (pin) {
        var a = await need(), t = now();
        if (a.lockUntil > t) return { ok: false, locked: true, retryInMs: a.lockUntil - t };
        if (!a.pin) return { ok: true, locked: false };
        if (await hash(a.pin.salt, pin) === a.pin.hash) { a.fails = 0; await save(a); return { ok: true, locked: false }; }
        a.fails = (a.fails || 0) + 1; if (a.fails >= 5) { a.lockUntil = t + 60000; a.fails = 0; } await save(a);
        return { ok: false, locked: a.lockUntil > t, retryInMs: Math.max(0, a.lockUntil - t) };
      },
      setConsent: async function (sync) { var a = await need(); a.consent = { sync: !!sync, ts: now() }; return save(a); },
      hasConsent: async function () { var a = await load(); return !!(a && a.consent && a.consent.sync); }
    };
  }
  return { createAccounts: createAccounts };
});
