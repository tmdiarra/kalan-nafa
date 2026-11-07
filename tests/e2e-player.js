// Browser test for the generic level player (needs Playwright). Run after `python3 build.py`:  node tests/e2e-player.js [level]
// Opens the level, checks the draft banner, opens a skill with a lesson, answers its exercises and checks the shared record.
const { chromium } = require('playwright'), path = require('path'), assert = require('assert');
const lid = process.argv[2] || '6e', skill = { '6e': 'ma.fractions', '3e': 'ma.pythagore', ce1: 'ma.addition', ce2: 'fr.imparfait-passe-compose', cm1: 'ma.decimaux', '4e': 'ma.pythagore' }[lid];
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 420, height: 900 } }), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/font|net::|ERR_/.test(m.text())) errs.push(m.text()); });
  await p.goto('file://' + path.resolve(__dirname, '../dist', lid, ['3e', '4e'].includes(lid) ? 'revisions' : '', 'index.html'));   // 3e and 4e: the player is at <lid>/revisions/ await p.waitForSelector('.sk');
  assert.ok(await p.locator('.banner').count(), 'draft banner is shown'); assert.ok((await p.locator('.sk').count()) >= 25, 'skill map listed');
  await p.goto(p.url().split('#')[0] + '#/skill/' + lid + '.' + skill); await p.waitForSelector('.callout');
  await p.click('text=S’exercer'); let n = 0;
  while (await p.locator('#q').count() && n < 8) {
    n++;
    if (await p.locator('.opt').count()) await p.locator('.opt').first().click();
    else if (await p.locator('#ans').count()) { await p.fill('#ans', '0'); await p.click('#ok'); }
    else if (await p.locator('.chipb[data-i]').count()) { while (await p.locator('.chipb[data-i]').count()) await p.locator('.chipb[data-i]').first().click(); await p.click('#ok'); }
    else if (await p.locator('select[data-l]').count()) await p.click('#ok');
    else if (await p.locator('input[data-b]').count()) await p.click('#ok');
    else break;
    await p.waitForSelector('#nx'); await p.click('#nx');
  }
  await p.waitForSelector('text=Séance terminée');
  const rec = await p.evaluate(() => { const a = JSON.parse(localStorage.getItem('kn:v1:acct')); return JSON.parse(localStorage.getItem('kn:v1:rec:' + a.active)); });
  const k = rec.skills[lid + '.' + skill]; assert.ok(k && k.attempts >= 1, 'attempts recorded on the skill');
  await p.goto(p.url().split('#')[0] + '#/'); await p.waitForSelector('.sk'); assert.ok(await p.locator('.sk.learning, .sk.due').count() >= 1, 'status updated on the map');
  assert.deepStrictEqual(errs, [], 'no page errors'); await b.close(); console.log('ok   player e2e (' + lid + '): lesson, practice, shared record, status');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
