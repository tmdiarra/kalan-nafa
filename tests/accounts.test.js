// Account server (server/): sign-up for every role, sessions and cookies, CSRF, lockout, parents and teachers managing
// pupils, link and class codes, authorisation boundaries, forced password change, recovery codes, sessions, GDPR export
// and deletion, administration. Runs the real HTTP server on a random port with an in-memory database.
process.removeAllListeners('warning');
const assert = require('assert');
const { createApp } = require('../server/src/index.js');

let bad = 0, n = 0;
const t = async (name, f) => { n++; try { await f(); console.log('ok   ' + name); } catch (e) { bad++; console.log('FAIL ' + name + '\n     ' + (e && e.stack || e)); } };

(async () => {
  let clock = Date.now();
  const app = createApp({ db: ':memory:', pepper: 'test-pepper', now: () => clock, onError: (e) => console.log('SERVER ERROR', e) });
  await app.ensureAdmin('direction', 'Une phrase de passe très longue 2026');
  await new Promise((r) => app.server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + app.server.address().port;

  /* a tiny client with its own cookie jar */
  function client() {
    let cookie = '';
    async function call(method, path, body, headers = {}) {
      const h = { ...headers };
      if (method !== 'GET') { h['X-KN-CSRF'] = h['X-KN-CSRF'] === undefined ? '1' : h['X-KN-CSRF']; if (h['X-KN-CSRF'] === null) delete h['X-KN-CSRF']; }
      if (body !== undefined) h['Content-Type'] = 'application/json';
      if (cookie) h.Cookie = cookie;
      const r = await fetch(base + path, { method, headers: h, body: body === undefined ? undefined : JSON.stringify(body) });
      const sc = r.headers.get('set-cookie');
      if (sc) { const v = sc.split(';')[0]; cookie = /=$/.test(v) ? '' : v; call.lastSetCookie = sc; }
      const text = await r.text();
      return { status: r.status, body: text ? JSON.parse(text) : null, headers: r.headers };
    }
    call.cookie = () => cookie;
    return call;
  }

  const kid = client(), mum = client(), dad = client(), prof = client(), admin = client(), stranger = client();
  let kidCodes, mumChild;

  await t('health and policy are public', async () => {
    const h = await stranger('GET', '/api/v1/health'); assert.strictEqual(h.status, 200); assert.ok(h.body.ok);
    const p = await stranger('GET', '/api/v1/auth/policy'); assert.deepStrictEqual(p.body.roles, ['student', 'parent', 'teacher']);
    assert.strictEqual(h.headers.get('cache-control'), 'no-store'); assert.strictEqual(h.headers.get('x-content-type-options'), 'nosniff');
  });

  await t('sign-up: student, parent, teacher (pending); recovery codes; HttpOnly SameSite cookie', async () => {
    const r = await kid('POST', '/api/v1/auth/signup', { role: 'student', username: 'Lea.Martin', password: 'la girafe mange des fraises', displayName: 'Léa', level: 'ce2' });
    assert.strictEqual(r.status, 201, JSON.stringify(r.body));
    assert.strictEqual(r.body.user.username, 'lea.martin'); assert.strictEqual(r.body.user.role, 'student'); assert.strictEqual(r.body.recoveryCodes.length, 8);
    kidCodes = r.body.recoveryCodes;
    assert.match(kid.lastSetCookie, /HttpOnly/); assert.match(kid.lastSetCookie, /SameSite=Strict/);
    assert.strictEqual((await mum('POST', '/api/v1/auth/signup', { role: 'parent', username: 'maman.lea', password: 'confiture de prunes 1987', displayName: 'Maman' })).status, 201);
    assert.strictEqual((await dad('POST', '/api/v1/auth/signup', { role: 'parent', username: 'papa.lea', password: 'le vélo rouge du dimanche' })).status, 201);
    const p = await prof('POST', '/api/v1/auth/signup', { role: 'teacher', username: 'm.dupont', password: 'tableau noir et craie blanche', displayName: 'M. Dupont' });
    assert.strictEqual(p.body.user.status, 'pending');
  });

  await t('sign-up refuses admin role, weak or common passwords, bad and duplicate usernames', async () => {
    const s = client();
    assert.strictEqual((await s('POST', '/api/v1/auth/signup', { role: 'admin', username: 'hacker', password: 'une longue phrase sûre' })).body.error, 'bad_role');
    assert.strictEqual((await s('POST', '/api/v1/auth/signup', { role: 'student', username: 'tom', password: 'azerty' })).body.error, 'weak_password');
    assert.strictEqual((await s('POST', '/api/v1/auth/signup', { role: 'student', username: 'tom', password: 'motdepasse' })).body.error, 'weak_password');
    assert.strictEqual((await s('POST', '/api/v1/auth/signup', { role: 'student', username: 'tom', password: 'tom-est-le-meilleur' })).body.error, 'weak_password');
    assert.strictEqual((await s('POST', '/api/v1/auth/signup', { role: 'student', username: 'a b', password: 'une longue phrase sûre' })).body.error, 'bad_username');
    assert.strictEqual((await s('POST', '/api/v1/auth/signup', { role: 'student', username: 'admin', password: 'une longue phrase sûre' })).body.error, 'bad_username');
    assert.strictEqual((await s('POST', '/api/v1/auth/signup', { role: 'student', username: 'LEA.MARTIN', password: 'une longue phrase sûre' })).status, 409);
  });

  await t('CSRF: state-changing requests need the custom header and a same-site Origin', async () => {
    const s = client();
    assert.strictEqual((await s('POST', '/api/v1/auth/login', { username: 'lea.martin', password: 'x' }, { 'X-KN-CSRF': null })).body.error, 'csrf');
    assert.strictEqual((await s('POST', '/api/v1/auth/login', { username: 'lea.martin', password: 'x' }, { Origin: 'https://evil.example' })).body.error, 'origin');
    const r = await fetch(base + '/api/v1/auth/login', { method: 'POST', headers: { 'X-KN-CSRF': '1', 'Content-Type': 'text/plain' }, body: '{}' });
    assert.strictEqual(r.status, 415);
  });

  await t('login: same generic message for unknown user and wrong password; lockout after repeated failures', async () => {
    const s = client();
    const a = await s('POST', '/api/v1/auth/login', { username: 'nobody', password: 'whatever whatever' });
    const b = await s('POST', '/api/v1/auth/login', { username: 'papa.lea', password: 'wrong wrong wrong' });
    assert.strictEqual(a.status, 401); assert.strictEqual(a.body.message, b.body.message);
    for (let i = 0; i < 5; i++) await s('POST', '/api/v1/auth/login', { username: 'papa.lea', password: 'wrong wrong wrong' });
    const locked = await s('POST', '/api/v1/auth/login', { username: 'papa.lea', password: 'le vélo rouge du dimanche' });
    assert.strictEqual(locked.status, 401, 'locked even with the right password');
    clock += 20 * 60 * 1000;   /* lock expires */
    const ok = await s('POST', '/api/v1/auth/login', { username: 'papa.lea', password: 'le vélo rouge du dimanche' });
    assert.strictEqual(ok.status, 200);
  });

  await t('/me requires a session; logout destroys it', async () => {
    const s = client();
    assert.strictEqual((await s('GET', '/api/v1/me')).status, 401);
    await s('POST', '/api/v1/auth/login', { username: 'papa.lea', password: 'le vélo rouge du dimanche' });
    const stolen = s.cookie();
    assert.strictEqual((await s('GET', '/api/v1/me')).body.user.role, 'parent');
    await s('POST', '/api/v1/auth/logout', {});
    const replay = await fetch(base + '/api/v1/me', { headers: { Cookie: stolen } });
    assert.strictEqual(replay.status, 401, 'old cookie no longer works');
  });

  await t('parent creates a managed pupil with a passphrase; the pupil signs in and saves progress', async () => {
    const r = await mum('POST', '/api/v1/guardian/students', { displayName: 'Noah', level: 'ce1' });
    assert.strictEqual(r.status, 201, JSON.stringify(r.body));
    assert.match(r.body.credentials.password, /^[a-z]+-[a-z]+-[a-z]+\d{2}$/);
    mumChild = r.body;
    const child = client();
    const l = await child('POST', '/api/v1/auth/login', { username: r.body.credentials.username, password: r.body.credentials.password });
    assert.strictEqual(l.status, 200); assert.strictEqual(l.body.user.managed, true);
    const rec = { v: 1, id: 'local', skills: { 'ce1.ma.addition': { score: 90, attempts: 4, correct: 4, box: 3, due: '2099-01-01', reviewDays: ['2026-11-01', '2026-11-03'], last: '2026-11-03' } }, points: 40, badges: [], time: { '2026-11-03': 15 }, rev: 3, updatedAt: 1 };
    const p = await child('PUT', '/api/v1/progress', { record: rec });
    assert.strictEqual(p.status, 200); assert.strictEqual(p.body.record.id, l.body.user.pid);
    const list = await mum('GET', '/api/v1/guardian/students');
    const noah = list.body.students.find((s) => s.displayName === 'Noah');
    assert.strictEqual(noah.progress.mastered, 1); assert.strictEqual(noah.progress.minutes, 15);
  });

  await t('progress merge keeps both devices’ work', async () => {
    const child = client();
    await child('POST', '/api/v1/auth/login', mumChild.credentials);
    const other = { v: 1, skills: { 'ce1.fr.phrase': { score: 40, attempts: 3, correct: 1, box: 1, due: '2026-11-04', reviewDays: [], last: '2026-11-04' } }, points: 10, time: { '2026-11-04': 5 }, rev: 1, updatedAt: 2 };
    const p = await child('PUT', '/api/v1/progress', { record: other });
    assert.ok(p.body.record.skills['ce1.ma.addition'] && p.body.record.skills['ce1.fr.phrase']);
    assert.strictEqual(p.body.record.points, 40);
  });

  await t('another parent cannot see, reset or delete a pupil that is not theirs', async () => {
    const pid = mumChild.student.pid;
    assert.strictEqual((await dad('GET', '/api/v1/students/' + pid + '/progress')).status, 404);
    assert.strictEqual((await dad('POST', '/api/v1/students/' + pid + '/password', {})).status, 404);
    assert.strictEqual((await dad('DELETE', '/api/v1/guardian/students/' + pid + '?mode=delete', {})).status, 404);
    assert.strictEqual((await kid('GET', '/api/v1/students/' + pid + '/progress')).status, 404, 'a pupil cannot read another pupil');
  });

  await t('a self-registered pupil links a parent with a short-lived code (single use)', async () => {
    const c = await kid('POST', '/api/v1/me/link-code', {});
    assert.match(c.body.code, /^[A-Z2-9]{4}-[A-Z2-9]{4}$/);
    const l = await dad('POST', '/api/v1/guardian/link', { code: c.body.code.toLowerCase() });
    assert.strictEqual(l.status, 200, JSON.stringify(l.body)); assert.strictEqual(l.body.student.username, 'lea.martin');
    assert.strictEqual((await mum('POST', '/api/v1/guardian/link', { code: c.body.code })).status, 400, 'code used once');
    const me = await kid('GET', '/api/v1/me');
    assert.strictEqual(me.body.guardians.length, 1);
    const c2 = await kid('POST', '/api/v1/me/link-code', {});
    clock += 3 * 24 * 3600 * 1000;
    assert.strictEqual((await mum('POST', '/api/v1/guardian/link', { code: c2.body.code })).status, 400, 'expired');
  });

  await t('a pending teacher cannot create classes; an administrator approves', async () => {
    assert.strictEqual((await prof('POST', '/api/v1/classes', { name: 'CE2 A' })).status, 403);
    assert.strictEqual((await admin('POST', '/api/v1/auth/login', { username: 'direction', password: 'Une phrase de passe très longue 2026' })).status, 200);
    const users = await admin('GET', '/api/v1/admin/users?role=teacher&status=pending');
    const t1 = users.body.users.find((u) => u.username === 'm.dupont');
    assert.ok(t1);
    assert.strictEqual((await admin('PATCH', '/api/v1/admin/users/' + t1.pid, { status: 'active' })).body.user.status, 'active');
    assert.strictEqual((await mum('GET', '/api/v1/admin/users')).status, 403, 'parents are not administrators');
  });

  let klass, cards;
  await t('teacher creates a class, bulk-creates pupils (login cards), a self-registered pupil joins with the code', async () => {
    const c = await prof('POST', '/api/v1/classes', { name: 'CE2 A', level: 'ce2' });
    assert.strictEqual(c.status, 201, JSON.stringify(c.body)); klass = c.body.class;
    assert.match(klass.joinCode, /^[A-Z2-9]{6}$/);
    const b = await prof('POST', '/api/v1/classes/' + klass.pid + '/students', { names: ['Léa Martin', 'Hugo Bernard', 'Inès'] });
    assert.strictEqual(b.status, 201); cards = b.body.cards;
    assert.strictEqual(cards.length, 3); assert.notStrictEqual(cards[0].username, 'lea.martin', 'unique usernames');
    const j = await kid('POST', '/api/v1/classes/join', { code: klass.joinCode });
    assert.strictEqual(j.status, 200);
    const roster = await prof('GET', '/api/v1/classes/' + klass.pid);
    assert.strictEqual(roster.body.class.students.length, 4);
  });

  await t('teacher reads class progress; resets only the pupils they created', async () => {
    const leaPid = (await kid('GET', '/api/v1/me')).body.user.pid;
    assert.strictEqual((await prof('GET', '/api/v1/students/' + leaPid + '/progress')).status, 200);
    assert.strictEqual((await prof('POST', '/api/v1/students/' + leaPid + '/password', {})).status, 404, 'no takeover of a self-registered pupil');
    const r = await prof('POST', '/api/v1/students/' + cards[1].pid + '/password', {});
    assert.strictEqual(r.status, 200);
    assert.strictEqual((await prof('GET', '/api/v1/students/' + mumChild.student.pid + '/progress')).status, 404, 'not in the class');
  });

  await t('forced password change after an administrator reset', async () => {
    const r = await admin('POST', '/api/v1/admin/users/' + mumChild.student.pid + '/password', {});
    const child = client();
    await child('POST', '/api/v1/auth/login', r.body.credentials);
    assert.strictEqual((await child('GET', '/api/v1/progress')).body.error, 'must_change');
    assert.strictEqual((await child('GET', '/api/v1/me')).body.user.mustChange, true);
    assert.strictEqual((await child('POST', '/api/v1/me/password', { currentPassword: r.body.credentials.password, newPassword: 'mon dragon vert préféré' })).status, 200);
    assert.strictEqual((await child('GET', '/api/v1/progress')).status, 200);
    mumChild.credentials.password = 'mon dragon vert préféré';
  });

  await t('recovery codes work once and sign out other devices', async () => {
    const s = client();
    const r = await s('POST', '/api/v1/auth/recover', { username: 'lea.martin', code: kidCodes[0], newPassword: 'les étoiles brillent la nuit' });
    assert.strictEqual(r.status, 200, JSON.stringify(r.body)); assert.strictEqual(r.body.recoveryCodesLeft, 7);
    assert.strictEqual((await kid('GET', '/api/v1/me')).status, 401, 'old session revoked');
    assert.strictEqual((await client()('POST', '/api/v1/auth/recover', { username: 'lea.martin', code: kidCodes[0], newPassword: 'encore une autre phrase' })).status, 400);
    await kid('POST', '/api/v1/auth/login', { username: 'lea.martin', password: 'les étoiles brillent la nuit' });
  });

  await t('sessions: list, revoke one device, revoke others', async () => {
    const other = client();
    await other('POST', '/api/v1/auth/login', { username: 'maman.lea', password: 'confiture de prunes 1987' });
    const list = await mum('GET', '/api/v1/me/sessions');
    assert.strictEqual(list.body.sessions.length, 2);
    assert.strictEqual(list.body.sessions.filter((x) => x.current).length, 1);
    await mum('POST', '/api/v1/me/sessions/revoke-others', {});
    assert.strictEqual((await other('GET', '/api/v1/me')).status, 401);
    assert.strictEqual((await mum('GET', '/api/v1/me')).status, 200);
  });

  await t('administrators: cannot remove the last admin; disabling signs the user out', async () => {
    const me = await admin('GET', '/api/v1/me');
    assert.strictEqual((await admin('PATCH', '/api/v1/admin/users/' + me.body.user.pid, { role: 'teacher' })).status, 409);
    const dadPid = (await dad('GET', '/api/v1/me')).body.user.pid;
    await admin('PATCH', '/api/v1/admin/users/' + dadPid, { status: 'disabled' });
    assert.strictEqual((await dad('GET', '/api/v1/me')).status, 401);
    assert.strictEqual((await dad('POST', '/api/v1/auth/login', { username: 'papa.lea', password: 'le vélo rouge du dimanche' })).status, 403);
    const audit = await admin('GET', '/api/v1/admin/audit');
    assert.ok(audit.body.entries.some((e) => e.action === 'admin.update'));
    assert.ok(audit.body.entries.some((e) => e.action === 'login.fail'));
  });

  await t('a managed pupil cannot delete their own account; GDPR export contains progress', async () => {
    const child = client();
    await child('POST', '/api/v1/auth/login', mumChild.credentials);
    assert.strictEqual((await child('DELETE', '/api/v1/me', { password: mumChild.credentials.password })).status, 403);
    const ex = await child('GET', '/api/v1/me/export');
    assert.ok(ex.body.progress && ex.body.progress.skills['ce1.ma.addition']);
    assert.ok(!JSON.stringify(ex.body).includes('argon2'), 'no password hash in the export');
  });

  await t('deleting a parent account also deletes the managed pupils left without an adult', async () => {
    const prev = await mum('GET', '/api/v1/me/delete-preview');
    assert.strictEqual(prev.body.managedPupilsDeleted.length, 1);
    assert.strictEqual((await mum('DELETE', '/api/v1/me', { password: 'wrong' })).status, 400);
    const d = await mum('DELETE', '/api/v1/me', { password: 'confiture de prunes 1987' });
    assert.strictEqual(d.body.managedPupilsDeleted, 1);
    assert.strictEqual((await client()('POST', '/api/v1/auth/login', mumChild.credentials)).status, 401);
  });

  await t('passwords are stored as Argon2id with a pepper; sessions as hashes', async () => {
    const row = app.db.prepare("SELECT password_hash FROM users WHERE username = 'lea.martin'").get();
    assert.match(row.password_hash, /^\$argon2id\$v=19\$m=19456,t=2,p=1\$/);
    const s = app.db.prepare('SELECT id_hash FROM sessions LIMIT 1').get();
    assert.match(s.id_hash, /^[0-9a-f]{64}$/);
    assert.ok(!kid.cookie().includes(s.id_hash));
  });

  await t('behind a proxy (Netlify): the public site address is accepted as Origin, other sites are not', async () => {
    const app2 = createApp({ db: ':memory:', trustProxy: true, allowedOrigins: ['https://kalan-nafa.netlify.app'], onError: () => {} });
    await new Promise((r) => app2.server.listen(0, '127.0.0.1', r));
    const u = 'http://127.0.0.1:' + app2.server.address().port + '/api/v1/auth/login';
    const go = (origin, extra = {}) => fetch(u, { method: 'POST', headers: { 'X-KN-CSRF': '1', 'Content-Type': 'application/json', Origin: origin, ...extra }, body: '{"username":"x","password":"y"}' }).then((r) => r.status);
    assert.strictEqual(await go('https://kalan-nafa.netlify.app'), 401, 'allowed origin reaches the login check');
    assert.strictEqual(await go('https://evil.example'), 403);
    assert.strictEqual(await go('https://site.example', { 'X-Forwarded-Host': 'site.example' }), 401, 'forwarded host accepted behind a trusted proxy');
    await app2.close();
  });

  await app.close();
  console.log(bad ? bad + ' failed' : `accounts: all ${n} checks passed`);
  process.exit(bad ? 1 : 0);
})();
