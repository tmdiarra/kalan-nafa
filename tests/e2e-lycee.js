// Browser test for the migrated Cap Lycée (needs Playwright). Run after `python3 build.py`:  node tests/e2e-lycee.js
// Opens a chapter, answers its quiz, and checks that the shared learner record holds the attempts without page errors.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 420, height: 900 } }), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/font|net::|ERR_/.test(m.text())) errs.push(m.text()); });
  await p.addInitScript(() => { try { if (!localStorage.getItem('CAP_LYCEE_V1')) localStorage.setItem('CAP_LYCEE_V1', JSON.stringify({ onboarded: true })); } catch (e) {} });
  await p.goto('file://' + path.resolve(__dirname, '../dist/lycee/index.html')); await p.waitForTimeout(600);
  await p.evaluate(() => { location.hash = '#/cours/maths-2nde/cours/nombres'; }); await p.waitForTimeout(500);
  const quiz = p.locator('button', { hasText: /quiz/i }).first(); assert.ok(await quiz.count(), 'quiz button'); await quiz.click();
  let n = 0;
  while (await p.locator('.opt:not([disabled])').count() && n < 40) {
    await p.locator('.opt:not([disabled])').first().click(); n++;
    const nx = p.locator('button.btn', { hasText: /suivant|terminer|résultat|question/i }).first(); if (await nx.count()) await nx.click(); await p.waitForTimeout(100);
  }
  const rec = await p.evaluate(() => window.KNlycee.record());
  assert.ok(n >= 3, 'answered ' + n); assert.ok(rec.skills['lycee.maths.2nde-nombres'].attempts >= 3, 'attempts recorded on the chapter skill');
  assert.ok(p.evaluate(() => localStorage.getItem('CAP_LYCEE_V1')), 'legacy state still saved');
  assert.deepStrictEqual(errs, [], 'no page errors'); await b.close(); console.log('ok   lycee e2e: quiz answers reach the shared record');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
