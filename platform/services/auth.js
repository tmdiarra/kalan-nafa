/* Client for the account server (server/, /api/v1). The session lives in an HttpOnly cookie that scripts cannot read;
   this file only calls the API with the CSRF header. When no server answers (GitHub Pages, file://, offline) every
   page keeps working in local mode, exactly as before accounts existed.
   Binding: when a pupil signs in, the local account's active profile becomes { id: <pupil pid> } and the server copy of
   the learner record is merged into the local one, so every level page (which writes the active profile's record
   through KN.record) works for that pupil; pushProgress() sends the local record back. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.KN = root.KN || {}; root.KN.auth = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  var BASE = (typeof window !== 'undefined' && window.KN_API_BASE) || '/api/v1';
  var LS = 'kn:v1:';

  function ApiError(status, body) {
    this.name = 'ApiError'; this.status = status; this.code = body && body.error || 'network';
    this.message = body && body.message || (status ? 'Erreur ' + status : 'Serveur de comptes injoignable.');
    this.body = body || {};
  }
  ApiError.prototype = Object.create(Error.prototype);

  async function call(method, path, body, opts) {
    var h = { 'Accept': 'application/json' };
    if (method !== 'GET') h['X-KN-CSRF'] = '1';
    if (body !== undefined) h['Content-Type'] = 'application/json';
    var res;
    try {
      res = await fetch(BASE + path, { method: method, headers: h, credentials: 'same-origin', body: body === undefined ? undefined : JSON.stringify(body),
                                       keepalive: !!(opts && opts.keepalive), signal: opts && opts.signal });
    } catch (e) { throw new ApiError(0, null); }
    var text = await res.text(), data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) { data = null; }
    if (!res.ok) throw new ApiError(res.status, data);
    return data;
  }

  var availability = null;
  /* true when an account server answers on this origin (cached for the page). */
  function available() {
    if (availability) return availability;
    var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, 2500) : null;
    availability = call('GET', '/health', undefined, { signal: ctl && ctl.signal }).then(function (r) { clearTimeout(timer); return !!(r && r.ok); }, function () { clearTimeout(timer); return false; });
    return availability;
  }

  /* ---- local binding (pupils) */
  function lsGet(k) { try { var v = localStorage.getItem(LS + k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(LS + k, JSON.stringify(v)); } catch (e) {} }
  function remember(user) {
    try { if (user) localStorage.setItem('kn:auth', JSON.stringify({ pid: user.pid, role: user.role, name: user.displayName, ts: Date.now() })); else localStorage.removeItem('kn:auth'); } catch (e) {}
  }
  function current() { try { return JSON.parse(localStorage.getItem('kn:auth') || 'null'); } catch (e) { return null; } }

  async function bindPupil(user, learner) {
    var acct = lsGet('acct') || { v: 1, id: 'p-local', role: 'parent', name: '', pin: null, children: [], active: null, consent: { sync: false, ts: 0 }, fails: 0, lockUntil: 0 };
    if (!acct.children.some(function (c) { return c.id === user.pid; })) acct.children.push({ id: user.pid, nick: user.displayName, level: user.level || null, account: true });
    acct.active = user.pid; lsSet('acct', acct);
    var local = lsGet('rec:' + user.pid);
    var server = null; try { server = (await call('GET', '/progress')).record; } catch (e) {}
    var merged = local && server && learner ? learner.merge(local, server) : (server || local);
    if (merged) { merged.id = user.pid; lsSet('rec:' + user.pid, merged); }
    if (local) await pushProgress(user.pid).catch(function () {});
    return merged;
  }
  async function pushProgress(pid, keepalive) {
    var who = pid || (current() || {}).pid;
    if (!who) return null;
    var rec = lsGet('rec:' + who);
    if (!rec) return null;
    var r = await call('PUT', '/progress', { record: rec }, { keepalive: !!keepalive });
    return r && r.record;
  }

  return {
    ApiError: ApiError, call: call, available: available, current: current, remember: remember, bindPupil: bindPupil, pushProgress: pushProgress,
    me: function () { return call('GET', '/me'); },
    policy: function () { return call('GET', '/auth/policy'); },
    signup: function (o) { return call('POST', '/auth/signup', o); },
    login: function (username, password) { return call('POST', '/auth/login', { username: username, password: password }); },
    logout: function () { remember(null); return call('POST', '/auth/logout', {}); },
    recover: function (username, code, newPassword) { return call('POST', '/auth/recover', { username: username, code: code, newPassword: newPassword }); }
  };
});
