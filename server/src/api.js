'use strict';
/* Kalan Nafa account API (/api/v1). Roles: student, parent, teacher, admin.
   - Anyone may sign up as a student, a parent or a teacher; teachers stay "pending" until an administrator approves
     them (until then they cannot create classes or pupils). Administrators are never self-registered.
   - Parents and teachers create managed pupil accounts (username + easy passphrase, shown once, printable) or link an
     existing pupil with the pupil's own short-lived link code. Pupils join a class with the class code.
   - Self-registered users receive one-time recovery codes (no e-mail needed); managed pupils are reset by their adult.
   - All authorisation decisions go through policy.can(); all security events go to the audit log. */
const { HttpError } = require('./http.js');
const { checkPolicy, strength, passphrase } = require('./passwords.js');
const S = require('./security.js');

const ROLES_SELF = ['student', 'parent', 'teacher'];
const RESERVED = new Set(['admin', 'administrateur', 'root', 'system', 'support', 'kalan', 'kalannafa', 'moderateur', 'api', 'null', 'undefined']);
const LEVELS = new Set(['cp', 'ce1', 'ce2', 'cm1', 'cm2', '6e', '5e', '4e', '3e', '2nde', '1re', 'tle']);
const MSG_LOGIN = 'Identifiant ou mot de passe incorrect.';

function normUsername(u) { return String(u || '').normalize('NFKC').trim().toLowerCase(); }
function checkUsername(u) {
  if (!/^[a-z0-9][a-z0-9._-]{2,31}$/.test(u)) return 'L’identifiant doit faire 3 à 32 caractères : lettres sans accent, chiffres, point, tiret ou tiret bas.';
  if (RESERVED.has(u)) return 'Cet identifiant est réservé.';
  return null;
}
function cleanName(n, fallback) {
  const s = String(n || '').normalize('NFKC').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 60);
  return s || fallback || '';
}
function slug(s) {
  return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.+|\.+$/g, '').slice(0, 20) || 'eleve';
}

function publicUser(u) {
  return { pid: u.pid, username: u.username, displayName: u.display_name, role: u.role, status: u.status, level: u.level || null,
           mustChange: !!u.must_change, managed: !!u.created_by, createdAt: u.created_at, lastLoginAt: u.last_login_at || null };
}

/* Progress summary shown to parents and teachers (the full record stays available to authorised readers). */
function summarize(rec) {
  if (!rec) return { skills: 0, mastered: 0, struggling: 0, minutes: 0, minutes7: 0, points: 0, lastActive: null, byLevel: {} };
  const skills = rec.skills || {}, ids = Object.keys(skills), today = new Date().toISOString().slice(0, 10);
  const week = new Date(Date.now() - 6 * 864e5).toISOString().slice(0, 10);
  let mastered = 0, struggling = 0, last = '';
  const byLevel = {};
  ids.forEach((k) => {
    const s = skills[k] || {}, lv = k.split('.')[0];
    byLevel[lv] = byLevel[lv] || { skills: 0, mastered: 0 };
    byLevel[lv].skills++;
    if (s.score >= 80 && (s.reviewDays || []).length >= 2) { mastered++; byLevel[lv].mastered++; }
    else if (s.attempts >= 3 && s.score < 50) struggling++;
    if ((s.last || '') > last) last = s.last;
  });
  const time = rec.time || {};
  const minutes = Object.values(time).reduce((a, b) => a + (+b || 0), 0);
  const minutes7 = Object.keys(time).filter((d) => d >= week && d <= today).reduce((a, d) => a + (+time[d] || 0), 0);
  const weak = ids.filter((k) => skills[k].attempts >= 3 && skills[k].score < 50).sort((a, b) => skills[a].score - skills[b].score).slice(0, 5)
    .map((k) => ({ skill: k, score: skills[k].score }));
  return { skills: ids.length, mastered, struggling, minutes: Math.round(minutes), minutes7: Math.round(minutes7), points: rec.points || 0, lastActive: last || null, byLevel, weak };
}

function validRecord(r) {
  return r && typeof r === 'object' && !Array.isArray(r) && r.skills && typeof r.skills === 'object' && !Array.isArray(r.skills)
    && Object.keys(r.skills).length <= 5000 && (r.time === undefined || typeof r.time === 'object');
}

function install(router, ctx0) {
  const { db, hasher, sessions, limiter, audit, policy, learner } = ctx0;
  const now = ctx0.now || Date.now;
  const q = {
    byId: db.prepare('SELECT * FROM users WHERE id = ?'),
    byPid: db.prepare('SELECT * FROM users WHERE pid = ?'),
    byName: db.prepare('SELECT * FROM users WHERE username = ?'),
    insert: db.prepare(`INSERT INTO users (pid, username, display_name, role, status, password_hash, must_change, level, created_by, password_changed_at, created_at)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`),
    setPw: db.prepare('UPDATE users SET password_hash = ?, must_change = ?, password_changed_at = ?, failed_count = 0, locked_until = 0 WHERE id = ?'),
    fail: db.prepare('UPDATE users SET failed_count = failed_count + 1, locked_until = ? WHERE id = ?'),
    okLogin: db.prepare('UPDATE users SET failed_count = 0, locked_until = 0, last_login_at = ? WHERE id = ?'),
    getProgress: db.prepare('SELECT record, updated_at FROM progress WHERE student_id = ?'),
    putProgress: db.prepare('INSERT INTO progress (student_id, record, updated_at) VALUES (?, ?, ?) ON CONFLICT(student_id) DO UPDATE SET record = excluded.record, updated_at = excluded.updated_at'),
    link: db.prepare('INSERT OR IGNORE INTO guardians (guardian_id, student_id, created_at) VALUES (?, ?, ?)'),
    guardiansOf: db.prepare('SELECT u.pid, u.display_name, u.username FROM guardians g JOIN users u ON u.id = g.guardian_id WHERE g.student_id = ?'),
    childrenOf: db.prepare('SELECT u.* FROM guardians g JOIN users u ON u.id = g.student_id WHERE g.guardian_id = ? ORDER BY u.display_name'),
    classesOfStudent: db.prepare('SELECT c.pid, c.name, c.level, t.display_name AS teacher FROM class_members m JOIN classes c ON c.id = m.class_id JOIN users t ON t.id = c.teacher_id WHERE m.student_id = ?'),
    classByPid: db.prepare('SELECT * FROM classes WHERE pid = ?'),
    classByCode: db.prepare('SELECT * FROM classes WHERE join_code = ?'),
    adminCount: db.prepare("SELECT COUNT(*) AS n FROM users WHERE role = 'admin' AND status = 'active'")
  };

  /* ------------------------------------------------------------------ helpers */
  function limit(bucket, key, n, ms) {
    const r = limiter.take(bucket, key, n, ms);
    if (!r.ok) throw new HttpError(429, 'rate_limited', 'Trop de tentatives. Réessaie dans quelques minutes.', { retryAfter: r.retryAfter });
  }
  function need(c, ...roles) {
    if (!c.user) throw new HttpError(401, 'unauthenticated', 'Connecte-toi pour continuer.');
    if (roles.length && !roles.includes(c.user.role)) throw new HttpError(403, 'forbidden', 'Action non autorisée pour ce compte.');
    return c.user;
  }
  function allow(c, action, target) {
    if (!policy.can(c.user, action, target)) throw new HttpError(target === undefined ? 403 : 404, target === undefined ? 'forbidden' : 'not_found', target === undefined ? 'Action non autorisée.' : 'Introuvable.');
  }
  function userByPid(pidValue) { const u = q.byPid.get(pidValue); if (!u) throw new HttpError(404, 'not_found', 'Introuvable.'); return u; }
  function uniqueUsername(base) {
    const b = base.slice(0, 26);
    if (!q.byName.get(b) && !checkUsername(b)) return b;
    for (let i = 0; i < 50; i++) { const u = `${b}${require('node:crypto').randomInt(10, 1000)}`; if (!q.byName.get(u)) return u; }
    throw new HttpError(409, 'username_taken', 'Impossible de trouver un identifiant libre.');
  }
  async function createUser(o) {
    const at = now();
    const info = q.insert.run(S.pid('u'), o.username, o.displayName, o.role, o.status || 'active', await hasher.hash(o.password),
      o.mustChange ? 1 : 0, o.level || null, o.createdBy || null, at, at);
    return q.byId.get(Number(info.lastInsertRowid));
  }
  async function newRecoveryCodes(userId) {
    db.prepare('DELETE FROM recovery_codes WHERE user_id = ?').run(userId);
    const ins = db.prepare('INSERT INTO recovery_codes (user_id, code_hash) VALUES (?, ?)'), codes = [];
    for (let i = 0; i < 8; i++) { const c = S.code(8); codes.push(c.slice(0, 4) + '-' + c.slice(4)); ins.run(userId, S.sha256(c)); }
    return codes;
  }
  function startSession(c, user) {
    const s = sessions.create(user, c.req.headers['user-agent']);
    c.setSession(s.token, s.maxAge);
    q.okLogin.run(now(), user.id);
  }
  function validLevel(l) { if (l == null || l === '') return null; if (!LEVELS.has(String(l))) throw new HttpError(400, 'bad_level', 'Niveau inconnu.'); return String(l); }
  function studentCard(u, withProgress) {
    const out = { ...publicUser(u), guardians: q.guardiansOf.all(u.id).map((g) => ({ pid: g.pid, displayName: g.display_name })), classes: q.classesOfStudent.all(u.id) };
    if (withProgress) { const p = q.getProgress.get(u.id); out.progress = summarize(p ? JSON.parse(p.record) : null); out.progressUpdatedAt = p ? p.updated_at : null; }
    return out;
  }
  /* Managed pupils that would be left without any adult if `userId` disappeared. */
  function orphansOf(userId) {
    return db.prepare(`SELECT u.* FROM users u WHERE u.role = 'student' AND u.created_by = ?
                         AND NOT EXISTS (SELECT 1 FROM guardians g WHERE g.student_id = u.id AND g.guardian_id != ?)`).all(userId, userId);
  }

  /* ------------------------------------------------------------------ authentication */
  router.add('GET', '/api/v1/health', () => ({ ok: true, service: 'kalan-nafa-accounts', version: 1 }));
  router.add('GET', '/api/v1/auth/policy', () => ({
    username: { min: 3, max: 32, pattern: '^[a-z0-9][a-z0-9._-]{2,31}$' }, password: { min: 8, minAdmin: 12, max: 128 },
    roles: ROLES_SELF, teacherApproval: true, levels: [...LEVELS]
  }));

  router.add('POST', '/api/v1/auth/signup', async (c) => {
    limit('signup', c.ip, 60, S.HOUR);   /* a whole class can sign up from one school IP (NAT) */
    const role = String(c.body.role || '');
    if (!ROLES_SELF.includes(role)) throw new HttpError(400, 'bad_role', 'Choisis élève, parent ou enseignant.');
    const username = normUsername(c.body.username), bad = checkUsername(username);
    if (bad) throw new HttpError(400, 'bad_username', bad);
    const pwErr = checkPolicy(c.body.password, { username, role });
    if (pwErr) throw new HttpError(400, 'weak_password', pwErr);
    if (q.byName.get(username)) throw new HttpError(409, 'username_taken', 'Cet identifiant est déjà pris.');
    const user = await createUser({ username, displayName: cleanName(c.body.displayName, username), role, status: role === 'teacher' ? 'pending' : 'active',
      password: c.body.password, level: role === 'student' ? validLevel(c.body.level) : null });
    const recoveryCodes = await newRecoveryCodes(user.id);
    audit.log('signup', { actor: user.id, ip: c.ip, detail: { role } });
    startSession(c, user);
    return { status: 201, body: { user: publicUser(user), recoveryCodes } };
  });

  router.add('POST', '/api/v1/auth/login', async (c) => {
    limit('login-ip', c.ip, 300, 10 * S.MIN);   /* classroom-sized; guessing is stopped per account (limit + lockout) */
    const username = normUsername(c.body.username), password = String(c.body.password || '');
    limit('login-user', username, 20, 10 * S.MIN);
    const user = username ? q.byName.get(username) : null;
    if (!user) { await hasher.burn(password); audit.log('login.fail', { ip: c.ip, detail: { reason: 'unknown' } }); throw new HttpError(401, 'bad_credentials', MSG_LOGIN); }
    if (user.locked_until > now()) { await hasher.burn(password); audit.log('login.locked', { target: user.id, ip: c.ip }); throw new HttpError(401, 'bad_credentials', MSG_LOGIN); }
    const ok = await hasher.verify(user.password_hash, password);
    if (!ok) {
      q.fail.run(now() + S.lockDelay(user.failed_count + 1), user.id);
      audit.log('login.fail', { target: user.id, ip: c.ip });
      throw new HttpError(401, 'bad_credentials', MSG_LOGIN);
    }
    if (user.status === 'disabled') { audit.log('login.disabled', { target: user.id, ip: c.ip }); throw new HttpError(403, 'disabled', 'Ce compte est désactivé. Contacte un administrateur.'); }
    if (hasher.needsRehash(user.password_hash)) db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(await hasher.hash(password), user.id);
    startSession(c, user);
    audit.log('login.ok', { actor: user.id, ip: c.ip });
    return { user: publicUser(q.byId.get(user.id)) };
  });

  router.add('POST', '/api/v1/auth/logout', (c) => {
    if (c.sessionToken) sessions.destroy(c.sessionToken);
    c.clearSession();
    if (c.user) audit.log('logout', { actor: c.user.id, ip: c.ip });
    return { ok: true };
  });

  router.add('POST', '/api/v1/auth/recover', async (c) => {
    limit('recover-ip', c.ip, 30, S.HOUR);
    const username = normUsername(c.body.username), codeValue = S.normCode(c.body.code);
    limit('recover-user', username, 5, S.HOUR);
    const user = q.byName.get(username);
    const row = user && db.prepare('SELECT * FROM recovery_codes WHERE user_id = ? AND code_hash = ? AND used_at IS NULL').get(user.id, S.sha256(codeValue));
    if (!row || user.status === 'disabled') { audit.log('recover.fail', { target: user ? user.id : null, ip: c.ip }); throw new HttpError(400, 'bad_code', 'Identifiant ou code de secours incorrect.'); }
    const pwErr = checkPolicy(c.body.newPassword, { username, role: user.role });
    if (pwErr) throw new HttpError(400, 'weak_password', pwErr);
    db.tx(() => db.prepare('UPDATE recovery_codes SET used_at = ? WHERE user_id = ? AND code_hash = ?').run(now(), user.id, row.code_hash));
    q.setPw.run(await hasher.hash(c.body.newPassword), 0, now(), user.id);
    sessions.revokeAll(user.id);
    audit.log('recover.ok', { actor: user.id, ip: c.ip });
    const left = db.prepare('SELECT COUNT(*) AS n FROM recovery_codes WHERE user_id = ? AND used_at IS NULL').get(user.id).n;
    startSession(c, q.byId.get(user.id));
    return { user: publicUser(q.byId.get(user.id)), recoveryCodesLeft: left };
  });

  /* ------------------------------------------------------------------ my account */
  router.add('GET', '/api/v1/me', (c) => {
    const u = need(c);
    const out = { user: publicUser(u) };
    if (u.role === 'student') { out.guardians = q.guardiansOf.all(u.id).map((g) => ({ pid: g.pid, displayName: g.display_name })); out.classes = q.classesOfStudent.all(u.id); }
    if (u.role === 'parent') out.children = q.childrenOf.all(u.id).map((s) => publicUser(s));
    if (u.role === 'teacher') out.classes = db.prepare('SELECT pid, name, level, join_code AS joinCode FROM classes WHERE teacher_id = ? ORDER BY name').all(u.id);
    out.recoveryCodesLeft = db.prepare('SELECT COUNT(*) AS n FROM recovery_codes WHERE user_id = ? AND used_at IS NULL').get(u.id).n;
    return out;
  }, { allowMustChange: true });

  router.add('PATCH', '/api/v1/me', (c) => {
    const u = need(c);
    const name = cleanName(c.body.displayName, u.display_name), level = u.role === 'student' && 'level' in c.body ? validLevel(c.body.level) : u.level;
    db.prepare('UPDATE users SET display_name = ?, level = ? WHERE id = ?').run(name, level, u.id);
    return { user: publicUser(q.byId.get(u.id)) };
  });

  router.add('POST', '/api/v1/me/password', async (c) => {
    const u = need(c);
    limit('pw-change', String(u.id), 10, S.HOUR);
    if (!(await hasher.verify(u.password_hash, String(c.body.currentPassword || '')))) throw new HttpError(400, 'bad_password', 'Mot de passe actuel incorrect.');
    const pwErr = checkPolicy(c.body.newPassword, { username: u.username, role: u.role });
    if (pwErr) throw new HttpError(400, 'weak_password', pwErr);
    q.setPw.run(await hasher.hash(c.body.newPassword), 0, now(), u.id);
    sessions.revokeAll(u.id, c.session.id_hash);   /* sign out every other device */
    audit.log('password.change', { actor: u.id, ip: c.ip });
    return { ok: true };
  }, { allowMustChange: true });

  router.add('POST', '/api/v1/me/recovery-codes', async (c) => {
    const u = need(c);
    if (!(await hasher.verify(u.password_hash, String(c.body.password || '')))) throw new HttpError(400, 'bad_password', 'Mot de passe incorrect.');
    const codes = await newRecoveryCodes(u.id);
    audit.log('recovery.regenerate', { actor: u.id, ip: c.ip });
    return { recoveryCodes: codes };
  });

  router.add('GET', '/api/v1/me/sessions', (c) => {
    const u = need(c);
    return { sessions: sessions.list(u.id).map((s) => ({ pid: s.pid, createdAt: s.created_at, lastSeenAt: s.last_seen_at, userAgent: s.user_agent, current: s.id_hash === c.session.id_hash })) };
  });
  router.add('DELETE', '/api/v1/me/sessions/:pid', (c) => { const u = need(c); sessions.revoke(u.id, c.params.pid); audit.log('session.revoke', { actor: u.id, ip: c.ip }); return { ok: true }; });
  router.add('POST', '/api/v1/me/sessions/revoke-others', (c) => { const u = need(c); const n = sessions.revokeAll(u.id, c.session.id_hash); audit.log('session.revoke-all', { actor: u.id, ip: c.ip, detail: { n } }); return { revoked: n }; });

  /* GDPR: export (Art. 15 and 20) and erasure (Art. 17). */
  router.add('GET', '/api/v1/me/export', (c) => {
    const u = need(c);
    const p = q.getProgress.get(u.id);
    return {
      exportedAt: new Date(now()).toISOString(),
      account: publicUser(u),
      sessions: sessions.list(u.id).map((s) => ({ createdAt: s.created_at, lastSeenAt: s.last_seen_at, userAgent: s.user_agent })),
      guardians: q.guardiansOf.all(u.id).map((g) => ({ displayName: g.display_name, username: g.username })),
      children: q.childrenOf.all(u.id).map(publicUser),
      classes: u.role === 'teacher' ? db.prepare('SELECT name, level, created_at FROM classes WHERE teacher_id = ?').all(u.id) : q.classesOfStudent.all(u.id),
      progress: p ? JSON.parse(p.record) : null,
      securityLog: db.prepare('SELECT ts, action FROM audit WHERE actor_id = ? OR target_id = ? ORDER BY ts DESC LIMIT 500').all(u.id, u.id)
    };
  });
  router.add('GET', '/api/v1/me/delete-preview', (c) => { const u = need(c); return { managedPupilsDeleted: orphansOf(u.id).map(publicUser) }; });
  router.add('DELETE', '/api/v1/me', async (c) => {
    const u = need(c);
    allow(c, 'self:delete');
    if (!(await hasher.verify(u.password_hash, String(c.body.password || '')))) throw new HttpError(400, 'bad_password', 'Mot de passe incorrect.');
    if (u.role === 'admin' && q.adminCount.get().n <= 1) throw new HttpError(409, 'last_admin', 'Impossible de supprimer le dernier administrateur.');
    const orphans = orphansOf(u.id);
    db.tx(() => { orphans.forEach((o) => db.prepare('DELETE FROM users WHERE id = ?').run(o.id)); db.prepare('DELETE FROM users WHERE id = ?').run(u.id); });
    audit.log('account.delete', { target: u.id, ip: c.ip, detail: { role: u.role, managedDeleted: orphans.length } });
    c.clearSession();
    return { deleted: true, managedPupilsDeleted: orphans.length };
  });

  /* ------------------------------------------------------------------ progress (learner record) */
  router.add('GET', '/api/v1/progress', (c) => {
    const u = need(c, 'student');
    const p = q.getProgress.get(u.id);
    return { record: p ? JSON.parse(p.record) : null, updatedAt: p ? p.updated_at : null };
  });
  router.add('PUT', '/api/v1/progress', (c) => {
    const u = need(c, 'student');
    allow(c, 'progress:write', u);
    limit('progress', String(u.id), 120, S.HOUR);
    const incoming = c.body.record;
    if (!validRecord(incoming)) throw new HttpError(400, 'bad_record', 'Progression invalide.');
    const p = q.getProgress.get(u.id), stored = p ? JSON.parse(p.record) : null;
    const base = { v: 1, points: 0, badges: [], time: {}, journal: {}, rev: 0, updatedAt: 0 };
    let merged = stored ? learner.merge({ ...base, ...stored }, { ...base, ...incoming }) : { ...base, ...incoming };
    merged = { ...merged, id: u.pid, name: u.display_name };
    q.putProgress.run(u.id, JSON.stringify(merged), now());
    return { record: merged };
  }, { bodyLimit: 1024 * 1024 });
  router.add('GET', '/api/v1/students/:pid/progress', (c) => {
    need(c);
    const s = userByPid(c.params.pid);
    allow(c, 'progress:read', s);
    const p = q.getProgress.get(s.id), rec = p ? JSON.parse(p.record) : null;
    return { student: publicUser(s), summary: summarize(rec), record: rec, updatedAt: p ? p.updated_at : null };
  });

  /* ------------------------------------------------------------------ students linking to parents */
  router.add('POST', '/api/v1/me/link-code', (c) => {
    const u = need(c, 'student');
    limit('link-code', String(u.id), 10, S.HOUR);
    const raw = S.code(8);
    db.tx(() => {
      db.prepare('DELETE FROM link_codes WHERE student_id = ?').run(u.id);
      db.prepare('INSERT INTO link_codes (code_hash, student_id, expires_at) VALUES (?, ?, ?)').run(S.sha256(raw), u.id, now() + 2 * S.DAY);
    });
    audit.log('link-code.create', { actor: u.id, ip: c.ip });
    return { code: raw.slice(0, 4) + '-' + raw.slice(4), expiresAt: now() + 2 * S.DAY };
  });

  /* ------------------------------------------------------------------ parents */
  router.add('GET', '/api/v1/guardian/students', (c) => {
    const u = need(c, 'parent');
    return { students: q.childrenOf.all(u.id).map((s) => studentCard(s, true)) };
  });
  router.add('POST', '/api/v1/guardian/students', async (c) => {
    const u = need(c, 'parent');
    allow(c, 'student:create');
    limit('create-student', String(u.id), 30, S.DAY);
    if (q.childrenOf.all(u.id).length >= 12) throw new HttpError(409, 'too_many', 'Un compte parent peut suivre 12 élèves au plus.');
    const displayName = cleanName(c.body.displayName);
    if (!displayName) throw new HttpError(400, 'bad_name', 'Indique le prénom de l’enfant.');
    let username = normUsername(c.body.username);
    if (username) { const bad = checkUsername(username); if (bad) throw new HttpError(400, 'bad_username', bad); if (q.byName.get(username)) throw new HttpError(409, 'username_taken', 'Cet identifiant est déjà pris.'); }
    else username = uniqueUsername(slug(displayName));
    const password = c.body.password ? String(c.body.password) : passphrase();
    const pwErr = checkPolicy(password, { username, role: 'student' });
    if (pwErr) throw new HttpError(400, 'weak_password', pwErr);
    const s = await createUser({ username, displayName, role: 'student', password, level: validLevel(c.body.level), createdBy: u.id, mustChange: !!c.body.mustChange });
    q.link.run(u.id, s.id, now());
    audit.log('student.create', { actor: u.id, target: s.id, ip: c.ip });
    return { status: 201, body: { student: studentCard(s, false), credentials: { username, password } } };
  });
  router.add('POST', '/api/v1/guardian/link', (c) => {
    const u = need(c, 'parent');
    limit('link', String(u.id), 10, S.HOUR);
    const raw = S.normCode(c.body.code);
    const row = db.prepare('SELECT * FROM link_codes WHERE code_hash = ?').get(S.sha256(raw));
    if (!row || row.expires_at < now()) throw new HttpError(400, 'bad_code', 'Code invalide ou expiré : demande un nouveau code à l’élève.');
    const s = q.byId.get(row.student_id);
    if (q.guardiansOf.all(s.id).length >= 4) throw new HttpError(409, 'too_many', 'Cet élève est déjà relié à 4 adultes.');
    db.tx(() => { q.link.run(u.id, s.id, now()); db.prepare('DELETE FROM link_codes WHERE student_id = ?').run(s.id); });
    audit.log('student.link', { actor: u.id, target: s.id, ip: c.ip });
    return { student: studentCard(s, true) };
  });
  router.add('POST', '/api/v1/students/:pid/password', async (c) => {
    need(c);
    const s = userByPid(c.params.pid);
    allow(c, 'student:reset-password', s);
    const password = c.body.password ? String(c.body.password) : passphrase();
    const pwErr = checkPolicy(password, { username: s.username, role: 'student' });
    if (pwErr) throw new HttpError(400, 'weak_password', pwErr);
    q.setPw.run(await hasher.hash(password), c.body.mustChange ? 1 : 0, now(), s.id);
    sessions.revokeAll(s.id);
    audit.log('password.reset', { actor: c.user.id, target: s.id, ip: c.ip });
    return { credentials: { username: s.username, password } };
  });
  router.add('PATCH', '/api/v1/students/:pid', (c) => {
    need(c);
    const s = userByPid(c.params.pid);
    allow(c, 'student:update', s);
    db.prepare('UPDATE users SET display_name = ?, level = ? WHERE id = ?').run(cleanName(c.body.displayName, s.display_name), 'level' in c.body ? validLevel(c.body.level) : s.level, s.id);
    return { student: studentCard(q.byId.get(s.id), false) };
  });
  router.add('DELETE', '/api/v1/guardian/students/:pid', (c) => {
    need(c, 'parent');
    const s = userByPid(c.params.pid);
    allow(c, 'student:unlink', s);
    const mode = c.query.get('mode') === 'delete' ? 'delete' : 'unlink';
    if (mode === 'delete') {
      allow(c, 'student:delete', s);
      db.prepare('DELETE FROM users WHERE id = ?').run(s.id);
      audit.log('student.delete', { actor: c.user.id, target: s.id, ip: c.ip });
    } else {
      db.prepare('DELETE FROM guardians WHERE guardian_id = ? AND student_id = ?').run(c.user.id, s.id);
      audit.log('student.unlink', { actor: c.user.id, target: s.id, ip: c.ip });
    }
    return { ok: true, mode };
  });

  /* ------------------------------------------------------------------ teachers and classes */
  function classOut(cl, withRoster) {
    const out = { pid: cl.pid, name: cl.name, level: cl.level, joinCode: cl.join_code, createdAt: cl.created_at };
    if (withRoster) out.students = db.prepare('SELECT u.* FROM class_members m JOIN users u ON u.id = m.student_id WHERE m.class_id = ? ORDER BY u.display_name').all(cl.id).map((s) => ({ ...studentCard(s, true), createdByMe: s.created_by === cl.teacher_id }));
    return out;
  }
  function newJoinCode() { for (let i = 0; i < 20; i++) { const c = S.code(6); if (!q.classByCode.get(c)) return c; } throw new Error('join code space exhausted'); }
  router.add('GET', '/api/v1/classes', (c) => {
    const u = need(c, 'teacher', 'admin');
    const rows = u.role === 'admin' ? db.prepare('SELECT * FROM classes ORDER BY name').all() : db.prepare('SELECT * FROM classes WHERE teacher_id = ? ORDER BY name').all(u.id);
    return { classes: rows.map((cl) => ({ ...classOut(cl, false), size: db.prepare('SELECT COUNT(*) AS n FROM class_members WHERE class_id = ?').get(cl.id).n })) };
  });
  router.add('POST', '/api/v1/classes', (c) => {
    const u = need(c, 'teacher');
    if (u.status === 'pending') throw new HttpError(403, 'pending', 'Ton compte enseignant attend la validation d’un administrateur.');
    allow(c, 'class:create');
    if (db.prepare('SELECT COUNT(*) AS n FROM classes WHERE teacher_id = ?').get(u.id).n >= 30) throw new HttpError(409, 'too_many', '30 classes au plus par enseignant.');
    const name = cleanName(c.body.name);
    if (!name) throw new HttpError(400, 'bad_name', 'Donne un nom à la classe.');
    const info = db.prepare('INSERT INTO classes (pid, teacher_id, name, level, join_code, created_at) VALUES (?, ?, ?, ?, ?, ?)').run(S.pid('c'), u.id, name, validLevel(c.body.level), newJoinCode(), now());
    audit.log('class.create', { actor: u.id, ip: c.ip });
    return { status: 201, body: { class: classOut(db.prepare('SELECT * FROM classes WHERE id = ?').get(Number(info.lastInsertRowid)), true) } };
  });
  function myClass(c) { const cl = q.classByPid.get(c.params.pid); if (!cl) throw new HttpError(404, 'not_found', 'Classe introuvable.'); allow(c, 'class:manage', cl); return cl; }
  router.add('GET', '/api/v1/classes/:pid', (c) => { need(c); return { class: classOut(myClass(c), true) }; });
  router.add('PATCH', '/api/v1/classes/:pid', (c) => {
    need(c); const cl = myClass(c);
    db.prepare('UPDATE classes SET name = ?, level = ? WHERE id = ?').run(cleanName(c.body.name, cl.name), 'level' in c.body ? validLevel(c.body.level) : cl.level, cl.id);
    return { class: classOut(q.classByPid.get(cl.pid), false) };
  });
  router.add('POST', '/api/v1/classes/:pid/code', (c) => { need(c); const cl = myClass(c); db.prepare('UPDATE classes SET join_code = ? WHERE id = ?').run(newJoinCode(), cl.id); return { class: classOut(q.classByPid.get(cl.pid), false) }; });
  router.add('DELETE', '/api/v1/classes/:pid', (c) => {
    need(c); const cl = myClass(c);
    db.prepare('DELETE FROM classes WHERE id = ?').run(cl.id);
    audit.log('class.delete', { actor: c.user.id, ip: c.ip });
    return { ok: true };
  });
  /* Bulk creation of pupil accounts for a class: one line per pupil; returns printable login cards (shown once). */
  router.add('POST', '/api/v1/classes/:pid/students', async (c) => {
    const u = need(c, 'teacher', 'admin'); const cl = myClass(c);
    allow(c, 'student:create');
    const names = Array.isArray(c.body.names) ? c.body.names.map((n) => cleanName(n)).filter(Boolean) : [];
    if (!names.length || names.length > 40) throw new HttpError(400, 'bad_names', 'Indique de 1 à 40 élèves (un par ligne).');
    limit('create-student', String(u.id), 200, S.DAY);
    const cards = [];
    for (const name of names) {
      const parts = name.split(/\s+/), username = uniqueUsername(slug(parts[0]) + (parts[1] ? '.' + slug(parts[1]).slice(0, 1) : ''));
      const password = passphrase();
      const s = await createUser({ username, displayName: name, role: 'student', password, level: cl.level, createdBy: u.id, mustChange: !!c.body.mustChange });
      db.prepare('INSERT INTO class_members (class_id, student_id, joined_at) VALUES (?, ?, ?)').run(cl.id, s.id, now());
      cards.push({ pid: s.pid, displayName: name, username, password });
    }
    audit.log('student.bulk-create', { actor: u.id, ip: c.ip, detail: { n: cards.length } });
    return { status: 201, body: { cards, class: classOut(cl, false) } };
  }, { bodyLimit: 32 * 1024 });
  router.add('DELETE', '/api/v1/classes/:pid/students/:sid', (c) => {
    need(c); const cl = myClass(c); const s = userByPid(c.params.sid);
    db.prepare('DELETE FROM class_members WHERE class_id = ? AND student_id = ?').run(cl.id, s.id);
    audit.log('class.remove', { actor: c.user.id, target: s.id, ip: c.ip });
    return { ok: true };
  });
  router.add('POST', '/api/v1/classes/join', (c) => {
    const u = need(c, 'student');
    allow(c, 'class:join');
    limit('join', String(u.id), 10, S.HOUR);
    const cl = q.classByCode.get(S.normCode(c.body.code));
    if (!cl) throw new HttpError(400, 'bad_code', 'Code de classe inconnu.');
    db.prepare('INSERT OR IGNORE INTO class_members (class_id, student_id, joined_at) VALUES (?, ?, ?)').run(cl.id, u.id, now());
    audit.log('class.join', { actor: u.id, ip: c.ip });
    return { class: { pid: cl.pid, name: cl.name, level: cl.level } };
  });
  router.add('DELETE', '/api/v1/me/classes/:pid', (c) => {
    const u = need(c, 'student'); const cl = q.classByPid.get(c.params.pid);
    if (cl) db.prepare('DELETE FROM class_members WHERE class_id = ? AND student_id = ?').run(cl.id, u.id);
    return { ok: true };
  });

  /* ------------------------------------------------------------------ administration */
  router.add('GET', '/api/v1/admin/stats', (c) => {
    need(c, 'admin'); allow(c, 'admin:users');
    const by = db.prepare('SELECT role, status, COUNT(*) AS n FROM users GROUP BY role, status').all();
    return { users: by, classes: db.prepare('SELECT COUNT(*) AS n FROM classes').get().n, sessions: db.prepare('SELECT COUNT(*) AS n FROM sessions').get().n,
             pendingTeachers: db.prepare("SELECT COUNT(*) AS n FROM users WHERE role = 'teacher' AND status = 'pending'").get().n };
  });
  router.add('GET', '/api/v1/admin/users', (c) => {
    need(c, 'admin'); allow(c, 'admin:users');
    const role = c.query.get('role'), status = c.query.get('status'), text = (c.query.get('q') || '').slice(0, 40);
    const page = Math.max(0, parseInt(c.query.get('page') || '0', 10) || 0);
    const rows = db.prepare(`SELECT * FROM users WHERE (? IS NULL OR role = ?) AND (? IS NULL OR status = ?)
                             AND (? = '' OR username LIKE ? OR display_name LIKE ?) ORDER BY created_at DESC LIMIT 50 OFFSET ?`)
      .all(role, role, status, status, text, `%${text}%`, `%${text}%`, page * 50);
    return { users: rows.map(publicUser), page };
  });
  router.add('PATCH', '/api/v1/admin/users/:pid', (c) => {
    const a = need(c, 'admin'); allow(c, 'admin:users');
    const t = userByPid(c.params.pid);
    const role = c.body.role || t.role, status = c.body.status || t.status;
    if (!['student', 'parent', 'teacher', 'admin'].includes(role) || !['active', 'pending', 'disabled'].includes(status)) throw new HttpError(400, 'bad_value', 'Valeur invalide.');
    if (t.id === a.id && (role !== 'admin' || status !== 'active')) throw new HttpError(409, 'self', 'Un administrateur ne peut pas retirer ses propres droits.');
    if (t.role === 'admin' && (role !== 'admin' || status !== 'active') && q.adminCount.get().n <= 1) throw new HttpError(409, 'last_admin', 'Il faut garder au moins un administrateur.');
    db.prepare('UPDATE users SET role = ?, status = ? WHERE id = ?').run(role, status, t.id);
    if (status === 'disabled' || role !== t.role) sessions.revokeAll(t.id);
    audit.log('admin.update', { actor: a.id, target: t.id, ip: c.ip, detail: { role, status, from: { role: t.role, status: t.status } } });
    return { user: publicUser(q.byId.get(t.id)) };
  });
  router.add('POST', '/api/v1/admin/users/:pid/password', async (c) => {
    const a = need(c, 'admin'); allow(c, 'admin:users');
    const t = userByPid(c.params.pid);
    const password = passphrase() + '-' + S.code(4).toLowerCase();
    q.setPw.run(await hasher.hash(password), 1, now(), t.id);
    sessions.revokeAll(t.id);
    audit.log('admin.reset-password', { actor: a.id, target: t.id, ip: c.ip });
    return { credentials: { username: t.username, password, mustChange: true } };
  });
  router.add('GET', '/api/v1/admin/audit', (c) => {
    need(c, 'admin'); allow(c, 'admin:audit');
    const rows = db.prepare(`SELECT a.ts, a.action, a.detail, ua.username AS actor, ut.username AS target FROM audit a
                             LEFT JOIN users ua ON ua.id = a.actor_id LEFT JOIN users ut ON ut.id = a.target_id ORDER BY a.ts DESC LIMIT 200`).all();
    return { entries: rows.map((r) => ({ ...r, detail: r.detail ? JSON.parse(r.detail) : null })) };
  });

  return { publicUser, summarize, strength };
}

module.exports = { install, summarize, normUsername, checkUsername };
