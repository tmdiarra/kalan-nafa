// Static integrity checks: registry, build output, bridge injection, voice packs, then each module's own checks.
const fs = require('fs'), path = require('path'), cp = require('child_process');
const root = path.resolve(__dirname, '..');
let fail = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fail++; };

const reg = JSON.parse(fs.readFileSync(path.join(root, 'platform/levels.json'), 'utf8'));
const ids = reg.levels.map(l => l.id);
ok(new Set(ids).size === ids.length, 'level ids are unique');
ok(reg.levels.every(l => reg.cycles.some(c => c.id === l.cycle)), 'every level belongs to a declared cycle');
const keys = reg.levels.filter(l => l.storage && l.storage.key).map(l => l.storage.key);
ok(new Set(keys).size === keys.length, 'storage keys do not collide');

for (const l of reg.levels.filter(l => l.status === 'ready')) {
  const f = path.join(root, 'dist', l.path, 'index.html');
  ok(fs.existsSync(f), `${l.id}: dist/${l.path}index.html exists`);
  if (!fs.existsSync(f)) continue;
  const h = fs.readFileSync(f, 'utf8');
  ok(h.includes('id="kn-home"') || h.includes("'kn-home'"), `${l.id}: Kalan Nafa bridge injected`);
  ok(/^<!doctype html>/i.test(h.trim()), `${l.id}: full HTML document`);
  const dir = path.dirname(f);
  const extra = ['js', 'css'].flatMap(d => fs.existsSync(path.join(dir, d)) ? fs.readdirSync(path.join(dir, d)).map(x => fs.readFileSync(path.join(dir, d, x), 'utf8')) : []).join('');
  if (l.storage.key) ok((h + extra).includes(l.storage.key), `${l.id}: storage key "${l.storage.key}" present in built code`);
  else ok(h.includes('KN_CONTENT') && h.includes('KN.record') || h.includes('record.create'), `${l.id}: generic player uses the shared record`);
}
{
  const f5 = path.join(root, 'dist/5e/revisions/index.html');   // the 14-day revision workbook loads separate files
  if (fs.existsSync(f5)) {
    const refs = [...fs.readFileSync(f5, 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
    ok(refs.length > 5 && refs.every(r => fs.existsSync(path.resolve(path.dirname(f5), r))), `5e revisions: all ${refs.length} script references resolve in dist`);
  }
}
{
  const ff = path.join(root, 'dist/famille/index.html'), h = fs.existsSync(ff) ? fs.readFileSync(ff, 'utf8') : '';
  ok(h.length > 0, 'family page built');
  ok(!/\/\*(LIBS|SKILLS|LEVELS|SCRIPT|STYLE)\*\//.test(h), 'family page: no unfilled placeholders');
  ok(['cp', 'cm2', '5e', 'lycee'].every(l => h.includes('"' + l + '":{"label"')), 'family page: skills index covers every ready level');
}
const cpHtml = path.join(root, 'dist/cp/index.html');
if (fs.existsSync(cpHtml)) {
  const packs = [...fs.readFileSync(cpHtml, 'utf8').matchAll(/"f":\s*"(voice\/p\d+\.mp3)"/g)].map(m => m[1]);
  ok(packs.length > 0 && packs.every(p => fs.existsSync(path.join(root, 'dist/cp', p))), `cp: ${packs.length} voice packs present`);
}
ok(fs.existsSync(path.join(root, 'dist/index.html')), 'hub built');

for (const [name, cmd, cwd] of [
  ['5e data test', 'node tests/data.test.js', 'modules/5e']]) {
  const r = cp.spawnSync(cmd, { shell: true, cwd: path.join(root, cwd), encoding: 'utf8' });
  ok(r.status === 0, name + (r.status ? '\n' + (r.stdout + r.stderr).slice(0, 600) : ''));
}
process.exit(fail ? 1 : 0);
