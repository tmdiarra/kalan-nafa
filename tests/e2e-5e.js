// Browser test for the migrated Cap 5e (needs Playwright; run after `python3 build.py`): node tests/e2e-5e.js
// Answers day-1 French exercises (right, wrong, right...), plays the quiz, writes the dictation, adds minutes,
// then checks the app state, the shared learner record and the console.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1000, height: 900 } }), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/font|net::|ERR_/.test(m.text())) errs.push(m.text()); });
  await p.goto('file://' + path.resolve(__dirname, '../dist/5e/revisions/index.html')); await p.waitForTimeout(600);
  const ids = await p.$$eval('[data-act=check]', els => els.map(e => e.dataset.id)); assert.ok(ids.length >= 3, 'exercises render');
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i];
    await p.click(`[data-act=sol][data-id="${id}"]`);
    const ans = (await p.innerText(`#ex_${id} .sol`)).replace(/^\s*Réponse attendue :\s*/, '').split('\n')[0].trim();
    await p.click(`[data-act=sol][data-id="${id}"]`);
    await p.fill(`#in_${id}`, i % 2 === 0 ? ans : 'zzz'); await p.click(`[data-act=check][data-id="${id}"]`);
  }
  await p.click('[data-act=quiz-start]');
  for (let q = 0, n = await p.$$eval('.mcq', e => e.length); q < n; q++) await p.click(`[data-act=pick][data-q="${q}"][data-c="0"]`);
  await p.fill('textarea[data-draft$="_dict"]', 'Le chat dort'); await p.click('[data-act=dict-check]');
  await p.click('[data-act=addmin][data-m="5"]'); await p.waitForTimeout(400);
  const st = await p.evaluate(() => JSON.parse(localStorage.getItem('cap5e_state_v2')));
  const rec = await p.evaluate(() => { const k = Object.keys(localStorage).find(k => k.startsWith('kn:v1:rec:')); return k && JSON.parse(localStorage[k]); });
  assert.strictEqual(Object.values(st.exerciseProgress).filter(x => x.status === 'correct').length, Math.ceil(ids.length / 2), 'right answers marked correct, wrong ones not');
  assert.ok(st.points > 0 && st.quizScores['1_FR'] && st.writings['1_dict'] && st.timeLogs[1].FR === 5, 'legacy state updated');
  assert.ok(rec && rec.level === '5e' && rec.rev >= ids.length + 1, 'shared learner record updated');
  assert.ok(Object.keys(rec.skills).every(k => k.startsWith('5e.')) && rec.time[Object.keys(rec.time)[0]] === 5, 'record keyed by skill id, minutes stored');
  assert.deepStrictEqual(errs, [], 'no console errors');
  console.log('ok   5e e2e: ' + ids.length + ' exercises, quiz, dictation, timer; record rev ' + rec.rev + ', ' + Object.keys(rec.skills).length + ' skills');
  await b.close();
})().catch(e => { console.error('FAIL 5e e2e:', e.message); process.exit(1); });
