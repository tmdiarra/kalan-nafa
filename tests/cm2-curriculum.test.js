// CM2 curriculum (modules/cm2/src/curriculum): every sequence and séance of docs/CURRICULUM_CM2.md is present and complete.
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const dir = path.join(__dirname, '../modules/cm2/src/curriculum');
const order = fs.readFileSync(path.join(__dirname, '../build.py'), 'utf8').match(/CM2_CURRICULUM = \(([^)]*)\)/)[1].match(/'([^']+)'/g).map(x => x.slice(1, -1));
let bad = 0;
const t = (name, f) => { try { f(); console.log('ok   ' + name); } catch (e) { bad++; console.log('FAIL ' + name + '\n     ' + e.message); } };

const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname, '../platform/curriculum/core.js'), 'utf8'), ctx, { filename: 'core.js' });
order.forEach(f => vm.runInContext(fs.readFileSync(path.join(dir, f + '.js'), 'utf8'), ctx, { filename: f + '.js' }));
const C = ctx.CM2_CURRICULUM;

t('cm2 curriculum: build.py loads every file in the folder', () => {
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)).sort();
  assert.deepStrictEqual(files, order.slice().sort());
});

t('cm2 curriculum: sequences and séance counts match the official progression table', () => {
  const doc = fs.readFileSync(path.join(__dirname, '../docs/CURRICULUM_CM2.md'), 'utf8').split('## 3. Français')[0];
  const rows = [...doc.matchAll(/^\| ([A-Z]\d) \| [^|]+\| [^|]+\| [^|]+\| (\d+) \|$/gm)].map(m => [m[1], +m[2]]);
  assert.ok(rows.length >= 39, 'progression table parsed (' + rows.length + ' rows)');
  const got = Object.fromEntries(C.sequences.map(s => [s.id, s.chapters.length]));
  rows.forEach(([id, n]) => assert.strictEqual(got[id], n, id + ': ' + got[id] + ' séances, expected ' + n));
  assert.strictEqual(C.sequences.length, rows.length, 'no extra sequence');
});

t('cm2 curriculum: every séance has a pupil lesson and a complete teacher fiche', () => {
  C.sequences.forEach(s => s.chapters.forEach(c => {
    const f = c.fiche, where = c.code;
    assert.ok(c.title && c.min > 0 && c.sum, where + ': title, duration, summary');
    assert.ok(c.blocks.length && c.quiz.length, where + ': lesson blocks and quiz');
    assert.ok(f.obj.length && f.pre && f.mat && f.ev && f.tr && f.voc, where + ': fiche fields');
    assert.ok(f.diff.aide && f.diff.defi, where + ': differentiation');
    assert.strictEqual(f.dev.reduce((a, p) => a + p.min, 0), c.min, where + ': timed phases add up to the séance length');
    c.quiz.forEach((q, i) => assert.ok(Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length && q.e, where + ' quiz ' + i));
  }));
});

t('cm2 curriculum: exercises, flashcards and evaluations are well formed', () => {
  C.sequences.forEach(s => {
    assert.ok(s.exercices.length >= 3 && s.cards.length >= 5 && s.competences.length && s.notions.length, s.id + ': practice material');
    s.exercices.forEach(e => assert.ok(e.q && e.a && (e.type !== 'choice' || e.options.includes(e.a)), e.id));
    if (s.examen) {
      assert.strictEqual(s.examen.parts.reduce((a, p) => a + p.points, 0), 20, s.id + ': exam parts total 20');
      assert.strictEqual(s.examen.rubric.reduce((a, r) => a + r.max, 0), 20, s.id + ': rubric totals 20');
    } else assert.ok(s.evaluation, s.id + ': says how it is assessed');
  });
});

t('cm2 curriculum: every evaluation part has a task and an answer key or success criteria (printable corrigé)', () => {
  C.sequences.filter(s => s.examen).forEach(s => s.examen.parts.forEach(p => assert.ok(p.task && p.corr, s.id + ' ' + p.part + ': corrigé')));
});

t('cm2 maths and sciences: every séance has an interactive illustration and two playful examples', () => {
  C.sequences.filter(s => s.disc === 'ma' || s.disc === 'sc').forEach(s => s.chapters.forEach(c => {
    const viz = c.blocks.filter(b => b.t === 'viz'), jeux = c.blocks.filter(b => b.t === 'jeu');
    assert.strictEqual(viz.length, 1, c.code + ': one illustration');
    assert.ok(viz[0].help && viz[0].title && viz[0].id === 'viz-' + c.code, c.code + ': illustration title, help and id');
    assert.ok(jeux.length >= 2 && jeux.every(j => j.title && j.x && j.s), c.code + ': two playful examples with answers');
    assert.ok(c.fiche.viz, c.code + ': the fiche mentions the illustration');
  }));
});

t('cm2 maths and sciences: every illustration renders, and every one of its buttons works (pressed several times)', () => {
  const vctx = vm.createContext({});
  ['viz.js', 'viz-sc.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(__dirname, '../modules/cm2/src', f), 'utf8'), vctx, { filename: f }));
  const V = vctx.KNViz, kinds = V.kinds();
  const bad = h => /NaN|undefined|Infinity|\[object/.test(h.replace(/data-[a-z-]+="[^"]*"/g, ''));
  let presses = 0;
  C.sequences.filter(s => s.disc === 'ma' || s.disc === 'sc').forEach(s => s.chapters.forEach(c => {
    const blk = c.blocks.find(b => b.t === 'viz');
    assert.ok(kinds.includes(blk.k), c.code + ': unknown widget ' + blk.k);
    let h = V.html(blk);
    assert.ok(h.includes('data-vz-id="viz-' + c.code + '"') && !bad(h), c.code + ': first render');
    assert.ok(h.includes('data-vz-fs'), c.code + ': full-screen button');
    for (let round = 0; round < 3; round++) {
      const acts = [...h.matchAll(/data-vz="([^"]+)"(?: data-vz-v="([^"]*)")?/g)].map(m => [m[1], m[2]]).filter(a => a[0] !== 'say');
      acts.forEach(([a, v]) => { h = V._act('viz-' + c.code, a, v === undefined ? null : v); presses++; assert.ok(!bad(h), c.code + ': after ' + a + ' ' + v + ' → ' + (h.match(/.{30}(NaN|undefined|Infinity).{30}/) || [''])[0]); });
    }
  }));
  assert.ok(presses > 800, presses + ' button presses');
});

t('cm2 maths: number words follow French spelling rules', () => {
  const vctx = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../modules/cm2/src/viz.js'), 'utf8'), vctx);
  const w = vctx.KNViz.words;
  [[71, 'soixante et onze'], [80, 'quatre-vingts'], [81, 'quatre-vingt-un'], [200, 'deux cents'], [201, 'deux cent un'], [80000, 'quatre-vingt mille'], [200000000, 'deux cents millions'],
   [470925316, 'quatre cent soixante-dix millions neuf cent vingt-cinq mille trois cent seize']].forEach(([n, s]) => assert.strictEqual(w(n), s, String(n)));
});

t('cm2 curriculum: no "</script" in the data (it is inlined in the page)', () => {
  order.forEach(f => assert.ok(!/<\/script/i.test(fs.readFileSync(path.join(dir, f + '.js'), 'utf8')), f));
});

console.log(bad ? bad + ' failed' : 'cm2 curriculum: ' + C.sequences.length + ' sequences, ' + C.sequences.reduce((a, s) => a + s.chapters.length, 0) + ' séances');
process.exit(bad ? 1 : 0);
