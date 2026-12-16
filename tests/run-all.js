// Runs every suite in its own process so a crash in one cannot hide the others.
const cp = require('child_process'), path = require('path'); let bad = 0;
for (const f of ['validator', 'engine', 'services', 'content', 'ce1-curriculum', 'ce2-curriculum', 'cm1-curriculum', 'cm2-curriculum', '6e-curriculum', '5e-curriculum', '4e-curriculum', '3e-curriculum', 'can', 'accounts', 'lycee-vecteurs', 'cahier-2nde']) {
  const r = cp.spawnSync(process.execPath, [path.join(__dirname, f + '.test.js')], { encoding: 'utf8' });
  process.stdout.write(r.stdout + r.stderr); if (r.status) bad++;
}
console.log(bad ? `\n${bad} suite(s) failed` : '\nall suites passed'); process.exit(bad ? 1 : 0);
