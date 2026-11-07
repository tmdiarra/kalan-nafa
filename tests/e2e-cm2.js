// Browser test for the migrated Cahier CM2 (needs Playwright). Run after `python3 build.py`:  node tests/e2e-cm2.js
// Parity mode: OLD=/path/to/old/page.html node tests/e2e-cm2.js  also runs the original app through the same scenario
// and fails if the saved state differs.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert'), fs = require('fs'), os = require('os');
const clean = o => JSON.parse(JSON.stringify(o), (k, v) => (typeof v === 'number' && v > 1e12) ? 1 : v);   /* timestamps differ between runs */

async function scenario(b, url) {
  const p = await b.newPage({ viewport: { width: 420, height: 900 } }), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/font|net::|ERR_/.test(m.text())) errs.push(m.text()); });
  await p.goto(url); await p.waitForTimeout(500);
  const go = v => p.evaluate(v => window.__cahier.go(v), v);
  const quiz = (d, k) => p.evaluate(([d, k]) => window.__cahier.getQuiz(d, k).qs, [d, k]);
  // 1. calcul mental: every third answer wrong
  await go({ s: 'task', d: 1, t: 'flash' }); let qs = await quiz(1, 'flash');
  for (let i = 0; i < qs.length; i++) { await p.fill(`#qa-flash-${i}`, i % 3 === 2 ? '999999' : String(qs[i].n[0]).replace('.', ',')); await p.click(`[data-act=num-check][data-i="${i}"]`); }
  // 2. maths quiz: wrong choice on odd questions, comma decimals on typed answers
  await go({ s: 'task', d: 1, t: 'm-quiz' }); qs = await quiz(1, 'm-quiz');
  for (let i = 0; i < qs.length; i++) {
    const q = qs[i];
    if (q.o) await p.click(`[data-act=pick][data-i="${i}"][data-v="${i % 2 ? (q.a + 1) % q.o.length : q.a}"]`);
    else { await p.fill(`#qa-m-quiz-${i}`, String(q.n[0]).replace('.', ',')); await p.click(`[data-act=num-check][data-i="${i}"]`); }
  }
  // 3. self-rated exercises
  await go({ s: 'task', d: 1, t: 'm-exos' });
  for (const k of ['m-0', 'm-1', 'm-2']) await p.click(`[data-act=corr][data-k="1${k}"]`);
  for (const [k, v] of [['m-0', 'ok'], ['m-1', 'part'], ['m-2', 'redo']]) await p.click(`[data-act=rate][data-k="${k}"][data-v="${v}"]`);
  // 4. dictation with one wrong word
  await go({ s: 'task', d: 1, t: 'dictee' });
  const model = await p.evaluate(() => window.__cahier.DICTEE[1].phrases.join(' '));
  await p.fill('#dic', model.replace('petit', 'petite')); await p.click('[data-act=dic-check]');
  // 5. evaluation day 7, maths: all right, handed in
  await go({ s: 'task', d: 7, t: 'm-eval' }); qs = await quiz(7, 'm-eval');
  for (let i = 0; i < qs.length; i++) { const q = qs[i]; if (q.o) await p.click(`[data-act=pick][data-i="${i}"][data-v="${q.a}"]`); else await p.fill(`#qa-m-eval-${i}`, String(q.n[0])); }
  await p.click('[data-act=exam-submit]'); await p.waitForTimeout(300);
  const key = await p.evaluate(() => 'cahier-cm2-t1-v1'), S = await p.evaluate(k => JSON.parse(localStorage.getItem(k)), key);
  const rec = await p.evaluate(() => window.__cahier.rec ? window.__cahier.rec() : null);
  await p.close(); return { S: clean(S), rec, errs };
}
(async () => {
  const b = await chromium.launch();
  const n = await scenario(b, 'file://' + path.resolve(__dirname, '../dist/cm2/index.html')), S = n.S, d1 = S.days.d01, d7 = S.days.d07;
  assert.deepStrictEqual(n.errs, [], 'no console errors');
  assert.ok(d1.q.flash.ok[0] === 1 && d1.q.flash.ok[2] === 0, 'flash marked right and wrong'); assert.strictEqual(d1.x['1:m-0'], 'ok');
  assert.ok(d1.dic && d1.dic.err >= 1, 'dictation corrected'); assert.ok(d7.q['m-eval'].done, 'evaluation handed in');
  assert.ok(Object.values(d7.q['m-eval'].ok).every(v => v === 1), 'evaluation answers all marked right');
  const r = n.rec; assert.ok(r && r.level === 'cm2', 'learner record exists');
  for (const id of ['cm2.ma.calcul-mental', 'cm2.ma.evaluation', 'cm2.fr.dictee', 'cm2.ma.grands-nombres']) assert.ok(r.skills[id] && r.skills[id].attempts > 0, 'record has ' + id);
  assert.ok(Object.values(r.time).some(m => m > 0), 'study time recorded');
  console.log(`ok   cm2 e2e: flash, quiz, rated exercises, dictation, evaluation; record rev ${r.rev}, ${Object.keys(r.skills).length} skills`);
  if (process.env.OLD) {
    const o = await scenario(b, 'file://' + path.resolve(process.env.OLD));
    assert.deepStrictEqual(o.errs, [], 'old app: no console errors'); assert.deepStrictEqual(S, o.S, 'saved state differs between old and new app');
    console.log('ok   cm2 parity: saved state identical between the original and the migrated app');
  }
  await b.close();
})().catch(e => { console.error('FAIL cm2 e2e:', e.message); process.exit(1); });
