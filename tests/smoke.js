// Browser smoke test (needs Playwright). Run after `python3 build.py`, from the repo root: node tests/smoke.js
// Loads the hub and each level at phone width; fails on page errors or horizontal overflow.
// Voice-pack fetch errors are expected over file:// (serve dist/ over HTTP to avoid them).
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const b = await chromium.launch(); let fail = 0;
  for (const id of ['', 'cp/', 'cm2/', '5e/', '5e/revisions/', 'lycee/']) {
    const p = await b.newPage({ viewport: { width: 390, height: 800 } }), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    p.on('console', m => { if (m.type() === 'error' && !/font|net::|ERR_|Fetch API|voice\//.test(m.text())) errs.push(m.text()); });
    await p.goto('file://' + path.resolve(__dirname, '../dist', id, 'index.html')); await p.waitForTimeout(1200);
    const over = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 2);
    const home = id ? await p.locator('#kn-home').count() : 1;
    const bad = errs.length || over || !home; if (bad) fail++;
    console.log((bad ? 'FAIL ' : 'ok   ') + (id || 'hub'), errs.join('; '), over ? 'overflow' : '', home ? '' : 'no home link');
    await p.close();
  }
  await b.close(); process.exit(fail ? 1 : 0);
})();
