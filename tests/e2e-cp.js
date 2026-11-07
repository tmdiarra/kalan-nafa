// Browser test for the migrated Safari CP (needs Playwright). Run after `python3 build.py`:  node tests/e2e-cp.js
// Starts a quest, answers its items through the app's own completion path, and checks that the engine's state and the
// shared learner record both hold the attempts, with no page errors.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 390, height: 844 } }), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/font|net::|ERR_|Fetch API|voice/.test(m.text())) errs.push(m.text()); });
  await p.addInitScript(() => { try { if (!localStorage.getItem('safari-cp-v2')) localStorage.setItem('safari-cp-v2', JSON.stringify({ cfg: { name: 'Amadou', species: 'lion', placed: 1, pin: { s: 'x', h: 'y' }, sound: false, cap: 20, ts: 5 }, nodes: {}, game: { stars: 0 }, days: {}, ts: 5 })); } catch (e) {} });
  await p.goto('file://' + path.resolve(__dirname, '../dist/cp/index.html')); await p.waitForTimeout(1500);
  const r = await p.evaluate(async () => {
    S.cfg.startDay = TODAY(); startQuest('warm'); const n = Q.items.length;
    for (let i = 0; i < n; i++) { itemDone(i % 3 === 2 ? 'miss' : 'first'); Q.lock = false; }
    await new Promise(r => setTimeout(r, 300));
    const rec = KNcp.record(), sk = rec ? Object.keys(rec.skills) : [];
    return { n, engine: Object.keys(S.nodes).length, skills: sk, attempts: sk.reduce((a, k) => a + rec.skills[k].attempts, 0) };
  });
  assert.ok(r.n >= 3, 'quest has items'); assert.ok(r.engine >= 1, 'engine state updated');
  assert.ok(r.skills.length >= 1 && r.skills.every(s => /^cp\.[a-z]+\./.test(s)), 'record holds cp skills: ' + r.skills);
  assert.ok(r.attempts >= 1, 'attempts recorded'); assert.deepStrictEqual(errs, [], 'no page errors');
  await b.close(); console.log('ok   cp e2e: quest answers reach the engine and the shared record (' + r.attempts + ' attempts, ' + r.skills.length + ' skills)');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
