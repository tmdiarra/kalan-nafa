// Firestore rules test. Needs the Firebase emulator: `npm run test:rules` (Java and firebase-tools required).
// Without the emulator this file reports "skipped" and exits 0; the rules stay a draft until it has passed once.
const fs = require('fs'), path = require('path');
if (!process.env.FIRESTORE_EMULATOR_HOST) { console.log('skip rules: no emulator (run `npm run test:rules`)'); process.exit(0); }
const { initializeTestEnvironment, assertFails, assertSucceeds } = require('@firebase/rules-unit-testing');
const rules = fs.readFileSync(path.resolve(__dirname, '../platform/services/firestore.rules.draft'), 'utf8');
const rec = id => ({ rec: { id, name: 'Awa', level: 'cp', skills: {} } });
let n = 0, bad = 0; const check = async (name, p) => { try { await p; console.log('ok   rules: ' + name); } catch (e) { bad++; console.log('FAIL rules: ' + name + ' ' + String(e.message).slice(0, 160)); } n++; };
(async () => {
  const env = await initializeTestEnvironment({ projectId: 'demo-kn', firestore: { rules, host: '127.0.0.1', port: +process.env.FIRESTORE_EMULATOR_HOST.split(':')[1] } });
  const alice = env.authenticatedContext('alice').firestore(), bob = env.authenticatedContext('bob').firestore(), anon = env.unauthenticatedContext().firestore();
  const teacher = env.authenticatedContext('tina', { role: 'teacher' }).firestore();
  await check('no consent: the owner cannot write a child record', assertFails(alice.doc('accounts/alice/children/c1').set(rec('c1'))));
  await check('the owner can publish consent', assertSucceeds(alice.doc('accounts/alice').set({ consent: { sync: true, ts: 1 } })));
  await check('with consent: the owner can write a child record', assertSucceeds(alice.doc('accounts/alice/children/c1').set(rec('c1'))));
  await check('the record id must match the document id', assertFails(alice.doc('accounts/alice/children/c2').set(rec('other'))));
  await check('another user cannot read the record', assertFails(bob.doc('accounts/alice/children/c1').get()));
  await check('another user cannot write under this account', assertFails(bob.doc('accounts/alice/children/c1').set(rec('c1'))));
  await check('a teacher cannot read a child record directly', assertFails(teacher.doc('accounts/alice/children/c1').get()));
  await check('signed-out users cannot read anything', assertFails(anon.doc('accounts/alice/children/c1').get()));
  await check('the owner can read the record', assertSucceeds(alice.doc('accounts/alice/children/c1').get()));
  await check('withdrawing consent keeps erasure possible', assertSucceeds(alice.doc('accounts/alice').set({ consent: { sync: false, ts: 2 } })));
  await check('without consent writes fail again', assertFails(alice.doc('accounts/alice/children/c1').set(rec('c1'))));
  await check('the owner can erase the record', assertSucceeds(alice.doc('accounts/alice/children/c1').delete()));
  await check('another user cannot erase it either', assertFails(bob.doc('accounts/alice/children/c9').delete()));
  await check('a student cannot create a class', assertFails(alice.doc('classes/k1').set({ teacherUid: 'alice', name: 'x', code: 'ABC' })));
  await check('a teacher can create their own class', assertSucceeds(teacher.doc('classes/k1').set({ teacherUid: 'tina', name: 'CM2', code: 'ABC' })));
  await check('a teacher cannot create a class for another teacher', assertFails(teacher.doc('classes/k2').set({ teacherUid: 'zed', name: 'x', code: 'ZZZ' })));
  await check('class codes cannot be listed', assertFails(alice.collection('classPublic').get()));
  await check('a signed-in user can look up one class code', assertSucceeds(alice.doc('classPublic/ABC').get()));
  await env.cleanup(); console.log(`${n - bad}/${n} rules checks passed`); process.exit(bad ? 1 : 0);
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
