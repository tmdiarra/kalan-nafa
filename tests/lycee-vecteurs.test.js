// Vector lessons (Seconde, Première, Terminale): generated drills give answers their own checker accepts, and every
// interactive block in the course points at something that exists.  Run: node tests/lycee-vecteurs.test.js
const assert = require('assert'), fs = require('fs'), path = require('path'), { t, run } = require('./harness');
const D = require('../modules/lycee/src/11a-vector-drills.js');
const course = JSON.parse(fs.readFileSync(path.join(__dirname, '../modules/lycee/legacy/content/maths.json'), 'utf8'));
const labSrc = fs.readFileSync(path.join(__dirname, '../modules/lycee/src/11b-vector-lab.js'), 'utf8');
const MODES = new Set([...labSrc.matchAll(/^\s{4}(\w+): \{ pts:/gm)].map(m => m[1]).concat(['space']));
function seeded(s) { return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; }
const asText = a => String(a).replace('.', ',');

t('answer parser reads French decimals, fractions and square roots', () => {
  assert.strictEqual(D.parse('−3'), -3); assert.strictEqual(D.parse('2,5'), 2.5); assert.strictEqual(D.parse('7/2'), 3.5);
  assert.ok(Math.abs(D.parse('√13') - Math.sqrt(13)) < 1e-12); assert.ok(Math.abs(D.parse('2√3') - 2 * Math.sqrt(3)) < 1e-12);
  assert.ok(Math.abs(D.parse('-racine(5)') + Math.sqrt(5)) < 1e-12); assert.ok(isNaN(D.parse('abc'))); assert.ok(isNaN(D.parse('')));
  assert.strictEqual(D.rad(12), '2√3'); assert.strictEqual(D.rad(16), '4'); assert.strictEqual(D.frac(6, -4), '−3/2');
});

t('every drill kind produces well-formed exercises whose expected answers are accepted', () => {
  for (const k of D.kinds) for (let s = 1; s <= 400; s++) {
    const d = D.make(k, seeded(s * 7919 + k.length));
    assert.ok(d.q && d.sol.length && d.fields.length, k + ' shape');
    d.fields.forEach(f => assert.ok(f.choices ? Number.isInteger(f.a) : Number.isFinite(f.a), k + ' finite answer ' + JSON.stringify(f)));
    assert.ok(!/NaN|undefined|Infinity/.test(d.q + d.sol.join(' ')), k + ' text: ' + d.q);
    const right = d.fields.map(f => f.choices ? String(f.a) : asText(f.a));
    assert.ok(D.check(d, right).every(Boolean), k + ' rejects its own answer: ' + d.q + ' ' + right);
    if (d.prop) assert.ok(D.check(d, d.fields.map(f => String(-2 * f.a))).every(Boolean), k + ' proportional answer refused');
    const wrong = d.fields.map((f, j) => f.choices ? String(1 - f.a) : String(d.prop && j < d.fields.length - 1 ? f.a : f.a + 1));
    assert.ok(!D.check(d, wrong).every(Boolean), k + ' accepts a wrong answer');
  }
});

t('drills compute the mathematics correctly (independent recomputation)', () => {
  for (let s = 1; s <= 200; s++) {
    let d = D.make('det', seeded(s)), nums = d.q.replace(/−/g, '-').match(/-?\d+(,\d+)?/g).map(x => +x.replace(',', '.'));
    assert.ok(d.fields[0].a === nums[0] * nums[3] - nums[1] * nums[2], d.q);
    d = D.make('dot', seeded(s)); nums = d.q.replace(/−/g, '-').match(/-?\d+/g).map(Number);
    assert.ok(d.fields[0].a === nums[0] * nums[2] + nums[1] * nums[3], d.q);
    d = D.make('param', seeded(s)); nums = d.q.replace(/−/g, '-').match(/-?\d+/g).map(Number); // u(m ; a), v(b ; c)
    assert.ok(d.fields[0].a * nums[2] - nums[0] * nums[1] === 0, d.q); assert.ok(Number.isInteger(d.fields[0].a));
    d = D.make('orthom', seeded(s)); nums = d.q.replace(/−/g, '-').match(/-?\d+/g).map(Number);
    assert.ok(d.fields[0].a * nums[1] + nums[0] * nums[2] === 0, d.q); assert.ok(Number.isInteger(d.fields[0].a));
  }
});

const VEC = [['maths-2nde', ['vecteurs', 'vecteurs-operations', 'vecteurs-coordonnees', 'vecteurs-colinearite', 'vecteurs-droites']],
  ['maths-1ere', ['produit-scalaire', 'produit-scalaire-applications', 'produit-scalaire-droites-cercles']],
  ['maths-Tle', ['espace', 'espace-droites-plans', 'espace-produit-scalaire']]];

t('each level has its vector chapters, in order, with labs, worked examples, exercises and a quiz', () => {
  for (const [b, ids] of VEC) {
    const got = course[b].chapters.map(c => c.id), i = got.indexOf(ids[0]);
    assert.deepStrictEqual(got.slice(i, i + ids.length), ids, b);
    for (const id of ids) {
      const ch = course[b].chapters.find(c => c.id === id), kinds = ch.blocks.map(x => x.t);
      assert.ok(kinds.includes('lab') && kinds.includes('try') && kinds.includes('key'), id + ' interactive blocks');
      assert.ok(kinds.filter(k => k === 'ex').length >= 2, id + ' worked examples');
      assert.ok(ch.quiz.length >= 5 && ch.gloss.length >= 5, id + ' quiz and glossary');
    }
  }
});

t('interactive blocks point at existing lab modes and drills; written exercises accept their answers', () => {
  for (const [b, ids] of VEC) for (const id of ids) for (const x of course[b].chapters.find(c => c.id === id).blocks) {
    if (x.t === 'lab') assert.ok(MODES.has(x.mode), id + ' lab mode ' + x.mode);
    if (x.t === 'drill') x.kinds.forEach(k => assert.ok(D.G[k], id + ' drill ' + k));
    if (x.t === 'try' && x.fields) assert.ok(D.check(x, x.fields.map(f => asText(Math.round(f.a * 100) / 100))).every(Boolean), id + ' try ' + x.title);
    if (x.t === 'try' && x.choices) assert.ok(x.a >= 0 && x.a < x.choices.length, id + ' try choice');
    if (x.t === 'lab' && x.mode === 'space') (x.vecs || []).concat(x.segs || []).forEach(v => assert.ok(x.pts[v[0]] && x.pts[v[1]], id + ' 3D point ' + v));
  }
  // vector markup is balanced: ~AB~ never leaves a stray tilde
  const txt = JSON.stringify(VEC.map(([b, ids]) => ids.map(id => course[b].chapters.find(c => c.id === id))));
  assert.ok(!/~[^~\s"]{1,6}(?=[\s"])/.test(txt.replace(/~[A-Za-zΩ0-9₀-₉′']{1,6}~/g, '')), 'unbalanced ~ markup');
});

run('lycee-vecteurs');
