// Course aux nombres (platform/can): original questions for every level, answer checking, and the index of official papers.
const fs = require('fs'), path = require('path'), assert = require('assert'), cp = require('child_process');
require('../platform/can/gen.js');
const C = globalThis.CAN;
let bad = 0;
const t = (name, f) => { try { f(); console.log('ok   ' + name); } catch (e) { bad++; console.log('FAIL ' + name + '\n     ' + e.message); } };

t('can: every level from CP to Terminale has a bank of questions', () => {
  assert.deepStrictEqual(Object.keys(C.levels), ['cp', 'ce1', 'ce2', 'cm1', 'cm2', '6e', '5e', '4e', '3e', '2nde', '1ere', 'tle']);
  Object.keys(C.levels).forEach(lv => assert.ok(C.banks[lv].length >= 12, lv + ': at least 12 kinds of questions'));
});
t('can: 30 well-formed questions per sheet; the expected answer is accepted and a wrong one refused (200 sheets per level)', () => {
  Object.keys(C.levels).forEach(lv => { for (let s = 1; s <= 200; s++) {
    const qs = C.make(lv, s); assert.strictEqual(qs.length, 30);
    assert.deepStrictEqual(C.make(lv, s).map(q => q.q), qs.map(q => q.q), lv + ': same seed, same sheet');
    qs.forEach(q => {
      assert.ok(!/undefined|NaN|Infinity/.test(JSON.stringify(q)), lv + ': ' + q.q);
      assert.ok(C.check(q, q.kind === 'qcm' ? q.a : q.sol), lv + ': answer key accepted for « ' + q.q + ' »');
      if (q.kind === 'num') assert.ok(!C.check(q, String(q.a + 1)), lv + ': wrong answer refused');
      if (q.kind === 'qcm') assert.ok(q.opts.includes(q.a));
    });
  } });
});
t('can: answers typed the French way are accepted (comma, fraction, duration)', () => {
  assert.ok(C.check({ kind: 'num', a: 2.5 }, '2,5') && C.check({ kind: 'num', a: 0.75 }, '3/4') && C.check({ kind: 'num', a: 1000 }, '1 000'));
  assert.ok(C.check({ kind: 'txt', a: ['9h55'] }, '9 h 55') && !C.check({ kind: 'num', a: 3 }, ''));
});
t('can: the official papers of « course aux nombres » are all indexed by level', () => {
  const dir = path.join(__dirname, '../course aux nombres');
  if (!fs.existsSync(dir)) return;
  const n = fs.readdirSync(dir).filter(f => f.endsWith('.pdf')).length;
  const out = cp.execFileSync('python3', ['-c', 'import build,json; print(json.dumps(build.can_index()))'], { cwd: path.join(__dirname, '..'), encoding: 'utf8' });
  const idx = JSON.parse(out.trim().split('\n').pop());
  assert.strictEqual(idx.length, n, idx.length + ' of ' + n + ' papers classified');
  assert.ok(idx.every(s => C.levels[s.level] && s.year >= 2020 && /\.pdf$/.test(s.file)), 'level, year and file name for each paper');
  assert.strictEqual(new Set(idx.map(s => s.file)).size, idx.length, 'unique file names');
});
console.log(bad ? bad + ' failed' : 'can: all checks passed');
process.exit(bad ? 1 : 0);
