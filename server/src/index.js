'use strict';
/* Kalan Nafa account server. Zero dependencies: node:http, node:sqlite, node:crypto (Node ≥ 24.7).
   Configuration (environment):
     KN_DB             SQLite file (default ./data/kalan-nafa.db; ':memory:' for tests)
     KN_PORT           port (default 8787), KN_HOST (default 127.0.0.1; 0.0.0.0 in Docker)
     KN_PEPPER         optional secret mixed into every password hash (keep it out of the database and backups)
     KN_TRUST_PROXY    1 when behind nginx: use X-Forwarded-For / X-Forwarded-Proto
     KN_COOKIE_SECURE  1 to force Secure cookies, 0 to disable (default: auto from X-Forwarded-Proto)
     KN_ADMIN_USERNAME, KN_ADMIN_PASSWORD   create the first administrator at start-up if none exists
     KN_ALLOWED_ORIGINS  comma-separated public addresses of the site when it is served by another host that proxies
                       /api/ here (e.g. https://kalan-nafa.netlify.app,https://www.example.org)
     PORT              used when KN_PORT is not set (Render, Fly.io, Railway…)
   Run: node server/src/index.js */
const http = require('node:http');
const path = require('node:path');
const { open } = require('./db.js');
const { createHasher, checkPolicy } = require('./passwords.js');
const { createRouter, HttpError } = require('./http.js');
const { createSessions, createLimiter, createAudit, pid } = require('./security.js');
const { createPolicy } = require('./policy.js');
const api = require('./api.js');
const learner = require(path.join(__dirname, '../../platform/engine/learner.js'));

const ALLOW_WHEN_MUST_CHANGE = new Set(['/api/v1/me', '/api/v1/me/password', '/api/v1/auth/logout']);

function createApp(o = {}) {
  const config = {
    trustProxy: o.trustProxy != null ? o.trustProxy : process.env.KN_TRUST_PROXY === '1',
    cookieSecure: o.cookieSecure != null ? o.cookieSecure : (process.env.KN_COOKIE_SECURE === '1' ? true : process.env.KN_COOKIE_SECURE === '0' ? false : 'auto'),
    allowedOrigins: o.allowedOrigins || String(process.env.KN_ALLOWED_ORIGINS || '').split(',').map((x) => x.trim().replace(/\/+$/, '')).filter(Boolean)
  };
  const now = o.now || Date.now;
  const db = open(o.db || process.env.KN_DB || path.join(__dirname, '../data/kalan-nafa.db'));
  const hasher = createHasher(o.pepper != null ? o.pepper : process.env.KN_PEPPER);
  const sessions = createSessions(db, now), limiter = createLimiter(now), audit = createAudit(db, now), policy = createPolicy(db);
  const userById = db.prepare('SELECT * FROM users WHERE id = ?');

  const router = createRouter({
    config,
    onError: o.onError || ((e) => console.error('[kn-accounts]', e && e.stack || e)),
    /* Resolves the session before every route. A disabled user is signed out; a user who must change the password can
       only reach the password routes. */
    before: async (c) => {
      c.user = null; c.session = null;
      const s = c.sessionToken ? sessions.resolve(c.sessionToken) : null;
      if (!s) return;
      const u = userById.get(s.user_id);
      if (!u || u.status === 'disabled') { sessions.destroy(c.sessionToken); c.clearSession(); return; }
      c.user = u; c.session = s;
      const p = new URL(c.req.url, 'http://x').pathname.replace(/\/+$/, '');
      if (u.must_change && !ALLOW_WHEN_MUST_CHANGE.has(p)) throw new HttpError(403, 'must_change', 'Choisis un nouveau mot de passe pour continuer.');
    }
  });
  api.install(router, { db, hasher, sessions, limiter, audit, policy, learner, now });

  async function ensureAdmin(username, password) {
    const n = db.prepare("SELECT COUNT(*) AS n FROM users WHERE role = 'admin'").get().n;
    if (n || !username || !password) return false;
    const err = checkPolicy(password, { username, role: 'admin' });
    if (err) throw new Error('KN_ADMIN_PASSWORD refused: ' + err);
    const at = now();
    db.prepare(`INSERT INTO users (pid, username, display_name, role, status, password_hash, must_change, password_changed_at, created_at)
                VALUES (?, ?, ?, 'admin', 'active', ?, 0, ?, ?)`).run(pid('u'), api.normUsername(username), 'Administrateur', await hasher.hash(password), at, at);
    audit.log('admin.bootstrap', { detail: { username } });
    return true;
  }
  function sweep() { sessions.sweep(); audit.sweep(); db.prepare('DELETE FROM link_codes WHERE expires_at < ?').run(now()); }

  const server = http.createServer((req, res) => {
    if (!req.url.startsWith('/api/')) { res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('Not found'); return; }
    router.handle(req, res);
  });
  server.headersTimeout = 15000; server.requestTimeout = 20000;
  return { server, db, ensureAdmin, sweep, hasher, close: () => new Promise((r) => server.close(() => { db.close(); r(); })) };
}

if (require.main === module) {
  (async () => {
    const fs = require('node:fs');
    const file = process.env.KN_DB || path.join(__dirname, '../data/kalan-nafa.db');
    if (file !== ':memory:') fs.mkdirSync(path.dirname(file), { recursive: true });
    const app = createApp({ db: file });
    if (await app.ensureAdmin(process.env.KN_ADMIN_USERNAME, process.env.KN_ADMIN_PASSWORD)) console.log('[kn-accounts] administrator created:', process.env.KN_ADMIN_USERNAME);
    app.sweep(); setInterval(app.sweep, 60 * 60 * 1000).unref();
    const port = +(process.env.KN_PORT || process.env.PORT || 8787), host = process.env.KN_HOST || '127.0.0.1';
    app.server.listen(port, host, () => console.log(`[kn-accounts] listening on http://${host}:${port}`));
    const stop = () => app.close().then(() => process.exit(0));
    process.on('SIGTERM', stop); process.on('SIGINT', stop);
  })().catch((e) => { console.error(e); process.exit(1); });
}

module.exports = { createApp };
