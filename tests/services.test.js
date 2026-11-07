const assert = require('assert'), { t, run } = require('./harness'), Sv = require('../platform/services'), L = require('../platform/engine/learner.js');
const { storage, sync, accounts, audio, record } = Sv;
const rec = (n, id = 'c1abc') => { let r = L.create({ id, name: 'Awa', level: '5e', now: 0 }); for (let i = 0; i < n; i++) r = L.recordAttempt(r, 'k.a.b', 1, { now: 86400000 * (i + 1) }); return r; };

t('store: memory and local-with-fallback behave the same', async () => {
  for (const s of [storage.createMemoryStore(), storage.createLocalStore({ setItem() { throw new Error('blocked'); } })]) {
    await s.set('rec:x', { a: 1 }); await s.set('acct', { b: 2 });
    assert.deepStrictEqual(await s.get('rec:x'), { a: 1 }); assert.deepStrictEqual(await s.keys('rec:'), ['rec:x']);
    await s.remove('rec:x'); assert.strictEqual(await s.get('rec:x'), null);
  }
});
t('sync: without consent nothing leaves the device', async () => {
  const store = storage.createMemoryStore(), remote = sync.createMemoryRemote(), s = sync.createSync({ store, remote, consent: () => false, debounceMs: 0 });
  await s.save(rec(1)); assert.deepStrictEqual(remote._db, {}); assert.strictEqual(s.status(), 'local'); assert.ok(await store.get('rec:c1abc'));
});
t('sync: with consent it pushes, then merges cloud and device on load', async () => {
  const store = storage.createMemoryStore(), remote = sync.createMemoryRemote(); let ok = true;
  const s = sync.createSync({ store, remote, consent: () => ok, debounceMs: 0 });
  await s.save(rec(1)); assert.ok(remote._db.c1abc); assert.strictEqual(s.status(), 'synced');
  await remote.push('c1abc', rec(3));
  const merged = await s.load('c1abc'); assert.strictEqual(merged.rev, 3); assert.strictEqual((await store.get('rec:c1abc')).rev, 3);
  ok = false; assert.strictEqual((await s.load('c1abc')).rev, 3); assert.strictEqual(s.status(), 'local');
});
t('sync: a failing remote keeps the local copy and reports error', async () => {
  const store = storage.createMemoryStore(), bad = { pull: async () => { throw new Error('x'); }, push: async () => { throw new Error('x'); } };
  const s = sync.createSync({ store, remote: bad, consent: () => true, debounceMs: 0 });
  await s.save(rec(2)); assert.strictEqual(s.status(), 'error'); assert.strictEqual((await s.load('c1abc')).rev, 2);
});
t('accounts: children, PIN hashing, lock-out, consent', async () => {
  let now = 1000; const store = storage.createMemoryStore(), A = accounts.createAccounts(store, () => now);
  await A.create('Parent'); const c = await A.addChild('Awa', '5e'); assert.ok(/^c/.test(c.id));
  await A.setPin('1234'); const a = await A.load(); assert.ok(a.pin.hash && !JSON.stringify(a).includes('1234'));
  assert.ok((await A.verifyPin('1234')).ok);
  for (let i = 0; i < 4; i++) assert.ok(!(await A.verifyPin('0000')).ok);
  assert.ok((await A.verifyPin('0000')).locked); assert.ok((await A.verifyPin('1234')).locked);
  now += 61000; assert.ok((await A.verifyPin('1234')).ok);
  await assert.rejects(() => A.setPin('12'));
  assert.ok(!(await A.hasConsent())); await A.setConsent(true); assert.ok(await A.hasConsent());
});
t('accounts: removing a child deletes their record (erasure)', async () => {
  const store = storage.createMemoryStore(), A = accounts.createAccounts(store); await A.create('P'); const c = await A.addChild('Awa', '5e');
  await store.set('rec:' + c.id, rec(1, c.id)); const c2 = await A.addChild('Bo', 'cm2');
  const a = await A.removeChild(c.id); assert.strictEqual(await store.get('rec:' + c.id), null); assert.strictEqual(a.active, c2.id);
  await assert.rejects(() => A.switchChild('nope'));
});
t('audio: clip first, device voice as fallback, none when unavailable', async () => {
  let played = 0; const a1 = audio.createAudio({ clipFor: async () => ({ play: async () => { played++; } }) });
  assert.strictEqual(await a1.speak('Bonjour'), 'clip'); assert.strictEqual(played, 1);
  class U { constructor(t) { this.t = t; } } const spoken = [];
  const a2 = audio.createAudio({ speech: { speak(u) { spoken.push(u.t); u.onend(); }, cancel() {} }, Utterance: U });
  assert.strictEqual(await a2.speak('Salut'), 'device'); assert.deepStrictEqual(spoken, ['Salut']);
  assert.strictEqual(await audio.createAudio({ speech: null, Utterance: null }).speak('x'), 'none');
});
t('record: init creates account, child and record; attempts and time persist; a second init reloads them', async () => {
  const store = storage.createMemoryStore(), R = record.create({ level: 'cm2', nick: 'Awa', store });
  R.attempt('cm2.ma.x1', 1); assert.strictEqual(R.record(), null, 'before init nothing happens');
  assert.ok(await R.init()); R.attempt('cm2.ma.fractions', 1, { difficulty: 1 }); R.attempt('cm2.ma.fractions', 0); R.time(10);
  await new Promise(r => setTimeout(r, 20));
  const R2 = record.create({ level: 'cm2', store }); await R2.init();
  assert.strictEqual(R2.record().rev, 3); assert.strictEqual(R2.record().skills['cm2.ma.fractions'].attempts, 2);
  assert.strictEqual((await accounts.createAccounts(store).load()).children.length, 1);
  const R3 = record.create({ level: '5e', store }); await R3.init(); assert.strictEqual((await accounts.createAccounts(store).load()).children.length, 1, 'one child plays every level');
  assert.strictEqual(R3.record().skills['cm2.ma.fractions'].attempts, 2, 'same record from another level');
});

t('record: follows the active child; switching child switches the record', async () => {
  const store = storage.createMemoryStore(), A = accounts.createAccounts(store); await A.create('P');
  const a = await A.addChild('Awa', 'cp'), b = await A.addChild('Bo', '5e');
  const R = record.create({ level: '5e', store }); await R.init(); R.attempt('5e.fr.x', 1); await new Promise(r => setTimeout(r, 20));
  assert.strictEqual(R.record().id, a.id, 'first child is active by default');
  await A.switchChild(b.id); const R2 = record.create({ level: '5e', store }); await R2.init();
  assert.strictEqual(R2.record().id, b.id); assert.deepStrictEqual(Object.keys(R2.record().skills), [], 'Bo starts clean');
});
t('record: syncs to the remote only after the parent consents', async () => {
  const store = storage.createMemoryStore(), remote = sync.createMemoryRemote(), A = accounts.createAccounts(store); await A.create('P'); await A.addChild('Awa', 'cp');
  let R = record.create({ level: 'cp', store, remote }); await R.init(); R.attempt('cp.fr.a', 1); await new Promise(r => setTimeout(r, 1000));
  assert.deepStrictEqual(Object.keys(remote._db), [], 'no consent: nothing leaves the device');
  await A.setConsent(true); R = record.create({ level: 'cp', store, remote }); await R.init(); R.attempt('cp.fr.a', 1); await new Promise(r => setTimeout(r, 1000));
  assert.strictEqual(Object.keys(remote._db).length, 1, 'consent given: record pushed');
});
t('accounts: a failed cloud erasure is queued and retried', async () => {
  const store = storage.createMemoryStore(); let down = true; const gone = [];
  const remote = { remove: async id => { if (down) throw new Error('offline'); gone.push(id); } }, A = accounts.createAccounts(store, null, remote);
  await A.create('P'); const c = await A.addChild('Awa', 'cp'); await A.addChild('Bo', '5e');
  let a = await A.removeChild(c.id); assert.deepStrictEqual(a.erase, [c.id], 'queued while offline'); assert.strictEqual(await store.get('rec:' + c.id), null, 'local copy gone at once');
  down = false; a = await A.flushErasures(); assert.deepStrictEqual(gone, [c.id]); assert.deepStrictEqual(a.erase, []);
});
t('firebase remote: reads, writes and deletes accounts/{uid}/children/{id} through a Firestore-like handle', async () => {
  const data = {}, db = { doc: p => ({ get: async () => ({ exists: p in data, data: () => data[p] }), set: async d => { data[p] = d; }, delete: async () => { delete data[p]; } }) };
  assert.throws(() => Sv.firebaseRemote.create({ db })); const r = Sv.firebaseRemote.create({ db, uid: 'u1' });
  assert.strictEqual(await r.pull('c1'), null); await r.push('c1', rec(1, 'c1')); assert.deepStrictEqual(Object.keys(data), ['accounts/u1/children/c1']);
  assert.strictEqual((await r.pull('c1')).id, 'c1'); await r.remove('c1'); assert.deepStrictEqual(Object.keys(data), []);
  await r.setConsent(true, 5); assert.deepStrictEqual(data['accounts/u1'], { consent: { sync: true, ts: 5 } });
});
run('services');
