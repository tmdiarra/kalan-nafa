'use strict';
/* Tokens, sessions, rate limiting and audit log.
   Sessions: 256-bit random token in an HttpOnly, SameSite=Strict cookie (__Host- prefixed and Secure over HTTPS).
   Only the SHA-256 of the token is stored, so a database leak does not leak live sessions. Each role has an idle
   timeout and an absolute lifetime (administrators: short). Sessions are listed and revocable by their owner. */
const crypto = require('node:crypto');

const sha256 = (s) => crypto.createHash('sha256').update(String(s)).digest('hex');
const token = (bytes = 32) => crypto.randomBytes(bytes).toString('base64url');
const pid = (prefix) => prefix + '_' + crypto.randomBytes(9).toString('base64url');
/* Human codes without ambiguous characters (no 0/O, 1/I/L). */
const ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const code = (n) => Array.from({ length: n }, () => ALPHA[crypto.randomInt(ALPHA.length)]).join('');
const normCode = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

const MIN = 60 * 1000, HOUR = 60 * MIN, DAY = 24 * HOUR;
const LIFETIME = {
  admin: { idle: 30 * MIN, absolute: 12 * HOUR },
  teacher: { idle: 7 * DAY, absolute: 30 * DAY },
  parent: { idle: 14 * DAY, absolute: 60 * DAY },
  student: { idle: 14 * DAY, absolute: 60 * DAY }
};

function createSessions(db, now = Date.now) {
  const ins = db.prepare('INSERT INTO sessions (id_hash, pid, user_id, created_at, last_seen_at, expires_at, user_agent) VALUES (?, ?, ?, ?, ?, ?, ?)');
  const byHash = db.prepare('SELECT s.*, u.role FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.id_hash = ?');
  const touch = db.prepare('UPDATE sessions SET last_seen_at = ? WHERE id_hash = ?');
  const del = db.prepare('DELETE FROM sessions WHERE id_hash = ?');
  return {
    create(user, userAgent) {
      const t = token(), at = now(), life = LIFETIME[user.role];
      ins.run(sha256(t), pid('s'), user.id, at, at, at + life.absolute, String(userAgent || '').slice(0, 160));
      return { token: t, maxAge: Math.floor(life.absolute / 1000) };
    },
    /* Returns the session row (with role) or null; expired sessions are deleted. Sliding idle window, written at most
       once a minute to keep writes low. */
    resolve(t) {
      if (!t || t.length > 100) return null;
      const h = sha256(t), s = byHash.get(h), at = now();
      if (!s) return null;
      const life = LIFETIME[s.role] || LIFETIME.student;
      if (at > s.expires_at || at - s.last_seen_at > life.idle) { del.run(h); return null; }
      if (at - s.last_seen_at > MIN) touch.run(at, h);
      return { ...s, id_hash: h };
    },
    destroy(t) { if (t) del.run(sha256(t)); },
    list(userId) { return db.prepare('SELECT pid, created_at, last_seen_at, user_agent, id_hash FROM sessions WHERE user_id = ? ORDER BY last_seen_at DESC').all(userId); },
    revoke(userId, sessionPid) { return db.prepare('DELETE FROM sessions WHERE user_id = ? AND pid = ?').run(userId, sessionPid).changes; },
    revokeAll(userId, exceptHash) { return db.prepare('DELETE FROM sessions WHERE user_id = ? AND id_hash != ?').run(userId, exceptHash || '').changes; },
    sweep() { db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(now()); }
  };
}

/* Fixed-window counters in memory, keyed by (bucket, key). Enough for one server process; put a shared store in
   front if the API is ever scaled horizontally. */
function createLimiter(now = Date.now) {
  const hits = new Map();
  return {
    /* returns { ok, retryAfter (s) } */
    take(bucket, key, limit, windowMs) {
      const k = bucket + '|' + key, t = now(); let e = hits.get(k);
      if (!e || t >= e.reset) { e = { n: 0, reset: t + windowMs }; hits.set(k, e); }
      e.n++;
      if (hits.size > 50000) for (const [kk, v] of hits) if (t >= v.reset) hits.delete(kk);
      return e.n <= limit ? { ok: true } : { ok: false, retryAfter: Math.ceil((e.reset - t) / 1000) };
    }
  };
}

/* Account lockout after repeated failures: 5 free attempts, then 1, 2, 4… minutes (max 15). The response stays the
   same generic message, so lockout does not reveal whether the username exists. */
function lockDelay(failures) { return failures < 5 ? 0 : Math.min(15, 2 ** (failures - 5)) * MIN; }

function createAudit(db, now = Date.now) {
  const ins = db.prepare('INSERT INTO audit (ts, actor_id, action, target_id, ip, detail) VALUES (?, ?, ?, ?, ?, ?)');
  return {
    log(action, o = {}) {
      ins.run(now(), o.actor || null, action, o.target || null, o.ip ? sha256(o.ip).slice(0, 16) : null, o.detail ? JSON.stringify(o.detail).slice(0, 500) : null);
    },
    /* Keep one year of audit entries (GDPR storage limitation). */
    sweep() { db.prepare('DELETE FROM audit WHERE ts < ?').run(now() - 365 * DAY); }
  };
}

module.exports = { sha256, token, pid, code, normCode, createSessions, createLimiter, createAudit, lockDelay, LIFETIME, MIN, HOUR, DAY };
