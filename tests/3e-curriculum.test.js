// 3e curriculum (modules/3e/src/curriculum): every sequence and séance of docs/CURRICULUM_3E.md is present and complete,
// and every maths and science séance has a working interactive illustration. The page reuses the CM2 shell and widgets.
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const dir = path.join(__dirname, '../modules/3e/src/curriculum');
const order = fs.readFileSync(path.join(__dirname, '../build.py'), 'utf8').match(/C3_CURRICULUM = \(([^)]*)\)/)[1].match(/'([^']+)'/g).map(x => x.slice(1, -1));
let bad = 0;
const t = (name, f) => { try { f(); console.log('ok   ' + name); } catch (e) { bad++; console.log('FAIL ' + name + '\n     ' + e.message); } };

const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname, '../platform/curriculum/core.js'), 'utf8'), ctx, { filename: 'core.js' });
order.forEach(f => vm.runInContext(fs.readFileSync(path.join(dir, f + '.js'), 'utf8'), ctx, { filename: f + '.js' }));
const C = ctx.C3_CURRICULUM;

t('3e curriculum: build.py loads every file in the folder', () => {
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)).sort();
  assert.deepStrictEqual(files, order.slice().sort());
});

t('3e curriculum: sequences and séance counts match the official progression table', () => {
  const doc = fs.readFileSync(path.join(__dirname, '../docs/CURRICULUM_3E.md'), 'utf8').split('## 3. ')[0];
  const rows = [...doc.matchAll(/^\| ([A-Z]\d+) \| [^|]+\| [^|]+\| [^|]+\| (\d+) \|$/gm)].map(m => [m[1], +m[2]]);
  assert.ok(rows.length >= 45, 'progression table parsed (' + rows.length + ' rows); run node tools/curriculum-doc.js 3e');
  const got = Object.fromEntries(C.sequences.map(s => [s.id, s.chapters.length]));
  rows.forEach(([id, n]) => assert.strictEqual(got[id], n, id + ': ' + got[id] + ' séances, expected ' + n + ' (regenerate the doc: node tools/curriculum-doc.js 3e)'));
  assert.strictEqual(C.sequences.length, rows.length, 'no extra sequence');
});

t('3e curriculum: every séance has a pupil lesson and a complete teacher fiche', () => {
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

t('3e curriculum: exercises, flashcards and evaluations are well formed', () => {
  C.sequences.forEach(s => {
    assert.ok(s.exercices.length >= 3 && s.cards.length >= 5 && s.competences.length && s.notions.length, s.id + ': practice material');
    s.exercices.forEach(e => assert.ok(e.q && e.a && (e.type !== 'choice' || e.options.includes(e.a)), e.id));
    if (s.examen) {
      assert.strictEqual(s.examen.parts.reduce((a, p) => a + p.points, 0), 20, s.id + ': exam parts total 20');
      assert.strictEqual(s.examen.rubric.reduce((a, r) => a + r.max, 0), 20, s.id + ': rubric totals 20');
    } else assert.ok(s.evaluation, s.id + ': says how it is assessed');
  });
});

t('3e curriculum: every evaluation part has a real task and an answer key (printable sujet and corrigé)', () => {
  C.sequences.filter(s => s.examen).forEach(s => s.examen.parts.forEach(p => assert.ok(p.task.length > 25 && p.corr, s.id + ' ' + p.part + ': task and corrigé')));
});

t('3e maths and sciences: every séance has an interactive illustration and two playful examples', () => {
  C.sequences.filter(s => ['ma', 'pc', 'svt', 'tec'].includes(s.disc)).forEach(s => s.chapters.forEach(c => {
    const viz = c.blocks.filter(b => b.t === 'viz'), jeux = c.blocks.filter(b => b.t === 'jeu');
    assert.strictEqual(viz.length, 1, c.code + ': one illustration');
    assert.ok(viz[0].help && viz[0].title && viz[0].id === 'viz-' + c.code, c.code + ': illustration title, help and id');
    assert.ok(jeux.length >= 2 && jeux.every(j => j.title && j.x && j.s), c.code + ': two playful examples with answers');
    assert.ok(c.fiche.viz, c.code + ': the fiche mentions the illustration');
  }));
});

t('3e maths and sciences: every illustration renders, and every one of its buttons works (pressed several times)', () => {
  const vctx = vm.createContext({});
  ['cm2/src/viz.js', 'cm2/src/viz-sc.js', '5e/src/viz-5e.js', '4e/src/viz-c4.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(__dirname, '../modules', f), 'utf8'), vctx, { filename: f }));
  const V = vctx.KNViz, kinds = V.kinds();
  const bad = h => /NaN|undefined|Infinity|\[object/.test(h.replace(/data-[a-z-]+="[^"]*"/g, ''));
  let presses = 0;
  C.sequences.filter(s => ['ma', 'pc', 'svt', 'tec'].includes(s.disc)).forEach(s => s.chapters.forEach(c => {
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
  assert.ok(presses > 1000, presses + ' button presses');
});

t('3e curriculum: no "</script" in the data (it is inlined in the page)', () => {
  order.forEach(f => assert.ok(!/<\/script/i.test(fs.readFileSync(path.join(dir, f + '.js'), 'utf8')), f));
});

console.log(bad ? bad + ' failed' : '3e curriculum: ' + C.sequences.length + ' sequences, ' + C.sequences.reduce((a, s) => a + s.chapters.length, 0) + ' séances');
process.exit(bad ? 1 : 0);
