// Browser test for the Family page and the shared child profile (needs Playwright). Run after `python3 build.py`:  node tests/e2e-family.js
// Journey: create the parent space, add two children, work in 5e as the first, switch child, check progress and consent, erase.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert');
const url = f => 'file://' + path.resolve(__dirname, '../dist', f);
(async () => {
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 420, height: 900 } }), p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept());
  p.on('console', m => { if (m.type() === 'error' && !/font|net::|ERR_|Fetch API/.test(m.text())) errs.push(m.text()); });
  const acct = () => p.evaluate(() => JSON.parse(localStorage.getItem('kn:v1:acct') || 'null'));
  await p.goto(url('famille/index.html'));
  await p.fill('#pn', 'Mariam'); await p.click('#mk'); await p.waitForSelector('#nk');
  await p.fill('#nk', 'Awa'); await p.selectOption('#lv', '5e'); await p.click('#add'); await p.waitForSelector('text=Awa est ajouté');
  await p.fill('#nk', 'Bo'); await p.selectOption('#lv', 'cm2'); await p.click('#add'); await p.waitForSelector('text=Bo est ajouté');
  let a = await acct(); assert.strictEqual(a.children.length, 2); assert.strictEqual(a.children[0].id, a.active, 'first child is active');
  await p.fill('#np', '4321'); await p.click('#sp'); await p.waitForSelector('text=Code enregistré');
  assert.ok(!JSON.stringify(await acct()).includes('4321'), 'PIN is stored hashed');
  // Awa works in 5e: the shared record belongs to her
  await p.goto(url('5e/revisions/index.html')); await p.waitForTimeout(800);
  await p.evaluate(() => { KN5e.attempt(Object.keys(KN_SKILL_OF)[0], 1, { difficulty: 1 }); }); await p.waitForTimeout(300);
  const awa = await p.evaluate(id => JSON.parse(localStorage.getItem('kn:v1:rec:' + id)), a.active);
  assert.ok(awa && Object.keys(awa.skills).length === 1, 'the 5e attempt landed on Awa\'s record');
  // hub shows the active child
  await p.goto(url('index.html')); await p.waitForSelector('text=Profil actif'); assert.ok((await p.textContent('.resume')).includes('Awa'));
  // parent area is locked, wrong PIN refused, right PIN opens progress
  await p.goto(url('famille/index.html')); await p.waitForSelector('#pin');
  await p.fill('#pin', '0000'); await p.click('#unl'); await p.waitForSelector('text=Code incorrect');
  await p.fill('#pin', '4321'); await p.click('#unl'); await p.waitForSelector('text=Progrès');
  // consent is recorded and can be withdrawn
  await p.check('#cs'); await p.waitForSelector('text=Accord enregistré'); assert.ok((await acct()).consent.sync);
  await p.uncheck('#cs'); await p.waitForSelector('text=Accord retiré'); assert.ok(!(await acct()).consent.sync);
  // switching child, then erasing the first child removes the record
  await p.click('[data-act=use]'); await p.waitForSelector('text=Profil changé'); a = await acct(); assert.strictEqual(a.children[1].id, a.active);
  const first = a.children[0].id; await p.click('[data-act=del][data-id="' + first + '"]'); await p.waitForSelector('text=Profil supprimé');
  assert.strictEqual(await p.evaluate(id => localStorage.getItem('kn:v1:rec:' + id), first), null, 'erased record is gone');
  assert.strictEqual((await acct()).children.length, 1);
  assert.deepStrictEqual(errs, [], 'no page errors'); await b.close(); console.log('ok   family e2e: account, children, PIN, shared profile, consent and erasure');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
