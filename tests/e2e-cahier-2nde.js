// Test navigateur du cahier de vacances 2nde (Playwright ; après `python3 build.py cahier-2nde`) : node tests/e2e-cahier-2nde.js
// Ouvre le calendrier, répond juste aux 10 exercices d'un jour, vérifie le score, l'enregistrement, la correction et l'impression.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1000, height: 1000 } }), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/font|net::|ERR_/.test(m.text())) errs.push(m.text()); });
  await p.goto('file://' + path.resolve(__dirname, '../dist/cahier-2nde/index.html')); await p.waitForTimeout(300);
  assert.strictEqual(await p.$$eval('a.day', e => e.length), 20, 'semestre 1 : 20 jours');
  await p.click('[data-act=sem][data-v=S2]'); assert.strictEqual(await p.$$eval('a.day', e => e.length), 20, 'semestre 2 : 20 jours');
  await p.click('[data-act=sem][data-v=S1]');
  for (const id of ['S1-03', 'S1-08', 'S2-05']) {
    await p.goto('file://' + path.resolve(__dirname, '../dist/cahier-2nde/index.html') + '#/jour/' + id); await p.waitForTimeout(150);
    assert.strictEqual(await p.$$eval('article.ex', e => e.length), 10, id + ' : 10 exercices');
    const refs = await p.evaluate(id => C2.day(id).exercises.map(ex => ({ k: ex.kind, a: ex.kind === 'choice' ? ex.ans : ex.kind === 'num' ? String(ex.ans) : ex.kind === 'frac' ? ex.ans.n + '/' + ex.ans.d : ex.kind === 'nums' ? ex.ans.join(';') : ex.kind === 'set' ? (ex.ans.length ? ex.ans.join(';') : '∅') : ex.kind === 'interval' ? C2.ivStr(ex.ans) : ex.kind === 'expr' ? ex.ans : ex.kind === 'text' ? ex.ans[0] : '' })), id);
    for (let i = 0; i < 10; i++) {
      const r = refs[i], n = i + 1;
      if (r.k === 'choice') await p.check(`input[name=o${n}][value="${r.a}"]`); else if (r.k !== 'open') await p.fill('#in' + n, r.a);
      if (r.k !== 'open') await p.click(`[data-act=check][data-n="${n}"]`);
    }
    const sc = await p.innerText('#sc');
    assert.ok(/10 \/ 10/.test(sc), id + ' : score final ' + sc);
    if (id === 'S1-03') await p.screenshot({ path: process.env.SHOT || '/tmp/cahier-s1-03.png', fullPage: false });
  }
  /* une mauvaise réponse puis la correction */
  await p.goto('file://' + path.resolve(__dirname, '../dist/cahier-2nde/index.html') + '#/jour/S1-09'); await p.waitForTimeout(150);
  await p.fill('#in1', '12345'); await p.click('[data-act=check][data-n="1"]');
  assert.ok(/✘/.test(await p.innerText('#fb1')), 'mauvaise réponse refusée');
  await p.click('[data-act=reveal][data-n="1"]'); assert.ok((await p.innerText('#e1 .sol')).includes('Réponse'), 'correction affichée');
  const st = await p.evaluate(() => JSON.parse(localStorage.getItem('cap-2nde-vacances-v1')));
  assert.strictEqual(st.days['S1-09'].r[1].pts, 0, 'correction vue avant réussite = 0 point');
  assert.strictEqual(st.days['S1-03'].r[10].pts !== null, true, 'progression enregistrée');
  /* accueil : scores affichés, impression */
  await p.goto('file://' + path.resolve(__dirname, '../dist/cahier-2nde/index.html') + '#/'); await p.waitForTimeout(150);
  assert.ok((await p.$$eval('a.day.done', e => e.length)) >= 2, 'jours terminés marqués');
  await p.goto('file://' + path.resolve(__dirname, '../dist/cahier-2nde/index.html') + '#/imprimer');
  await p.evaluate(() => { window.print = () => {}; }); await p.click('[data-act=printsem][data-v=S1][data-c="1"]'); await p.waitForTimeout(200);
  assert.strictEqual(await p.$$eval('#printzone .pd', e => e.length), 21, 'impression : 20 fiches + corrigé');
  assert.deepStrictEqual(errs, [], 'aucune erreur console');
  console.log('ok   cahier-2nde e2e : calendrier, 3 jours à 10/10, correction, progression, impression');
  await b.close();
})().catch(e => { console.error('FAIL cahier-2nde e2e:', e.message); process.exit(1); });
