// Validates every content/<level>/ against the schema, checks references, and proves marking parity with the legacy 5e app.
const assert = require('assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const { t, run } = require('./harness'), S = require('../platform/schema'), M = require('../platform/engine/marking.js');
const root = path.resolve(__dirname, '../content');
const levels = fs.existsSync(root) ? fs.readdirSync(root).filter(d => fs.existsSync(path.join(root, d, 'level.json'))) : [];
const J = (l, f) => JSON.parse(fs.readFileSync(path.join(root, l, f), 'utf8'));
const must = (r, what) => assert.ok(r.ok, what + ': ' + r.errors.slice(0, 5).join('; '));
t('at least one level is present', () => assert.ok(levels.length >= 1));

for (const l of levels) {
  const cfg = J(l, 'level.json'), skills = J(l, 'skills.json'), lessons = J(l, 'lessons.json'), acts = J(l, 'activities.json'), plan = fs.existsSync(path.join(root, l, 'plan.json')) ? J(l, 'plan.json') : null;
  const ids = (arr) => new Set(arr.map(x => x.id)), skillIds = ids(skills), lessonIds = ids(lessons), actIds = ids(acts);
  t(`${l}: schema validity`, () => {
    must(S.validate(cfg, 'LevelConfig'), 'level.json'); if (plan) must(S.validate(plan, 'Plan'), 'plan.json');
    skills.forEach(x => must(S.validate(x, 'Skill'), x.id)); lessons.forEach(x => must(S.validate(x, 'Lesson'), x.id)); acts.forEach(x => must(S.validate(x, 'Activity'), x.id));
  });
  t(`${l}: ids are unique and carry the level prefix`, () => {
    for (const [n, arr] of [['skills', skills], ['lessons', lessons], ['activities', acts]]) {
      assert.strictEqual(ids(arr).size, arr.length, n + ' ids must be unique'); arr.forEach(x => assert.ok(x.id.startsWith(l + '.'), x.id));
    }
  });
  t(`${l}: references resolve`, () => {
    lessons.forEach(x => assert.ok(skillIds.has(x.skill), 'lesson skill ' + x.id)); acts.forEach(x => assert.ok(skillIds.has(x.skill), 'activity skill ' + x.id));
    skills.forEach(s => (s.prereq || []).forEach(p => assert.ok(skillIds.has(p), 'prereq ' + p)));
    if (plan) plan.days.forEach(d => d.tasks.forEach(k => {
      assert.ok(skillIds.has(k.skill)); assert.ok(!k.lesson || lessonIds.has(k.lesson)); k.activities.forEach(a => assert.ok(actIds.has(a), 'plan activity ' + a));
      assert.ok(!k.dictation || actIds.has(k.dictation));
    }));
  });
  t(`${l}: prerequisites form no cycle`, () => {
    const pre = new Map(skills.map(x => [x.id, x.prereq || []])), state = new Map();
    const visit = (id) => { if (state.get(id) === 2) return; assert.notStrictEqual(state.get(id), 1, 'cycle through ' + id); state.set(id, 1); pre.get(id).forEach(visit); state.set(id, 2); };
    skills.forEach(x => visit(x.id));
  });
  t(`${l}: subjects and activity types match the level config`, () => {
    const subj = new Set(cfg.subjects.map(s => s.id)); skills.forEach(s => assert.ok(subj.has(s.subject), 'subject ' + s.subject));
    const allowed = new Set(cfg.activities); acts.forEach(a => assert.ok(allowed.has(a.type), a.id + ' uses ' + a.type));
    acts.filter(a => a.type === 'choice').forEach(a => assert.ok(a.answer < a.options.length, a.id));
  });
  t(`${l}: every activity is marked correct on its own answer`, () => {
    for (const a of acts.filter(x => x.type === 'typed')) { [a.answer].concat(a.accept || []).forEach(v => assert.ok(M.mark(a, v).correct, a.id + ' ' + v)); assert.ok(!M.mark(a, 'zzz-not-an-answer').correct, a.id); }
    for (const a of acts.filter(x => x.type === 'dictation')) assert.ok(M.mark(a, a.text).correct, a.id);
  });
}

if (levels.includes('5e')) {
  const ctx = { window: {}, console }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../modules/5e/legacy/data.js'), 'utf8') + ';this.out={RAW_EXERCISES}', ctx);
  const legacyNormUnused = null; const legacyNorm = s => String(s || '').trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').replace(/[.!]+$/, '').replace(/^(-?\d+),(\d+)$/, '$1.$2');
  const legacyOk = (ex, v) => legacyNorm(v) && [ex.answer, ...(ex.accept || [])].map(legacyNorm).includes(legacyNorm(v));
  t('5e: nothing lost in conversion (240 exercises, 20 skills)', () => {
    const acts = J('5e', 'activities.json').filter(a => a.type === 'typed'); assert.strictEqual(acts.length, ctx.out.RAW_EXERCISES.length); assert.strictEqual(J('5e', 'skills.json').length, 20);
  });
  t('5e: new marking agrees with the legacy app on every exercise and on variants', () => {
    const acts = new Map(J('5e', 'activities.json').filter(a => a.type === 'typed').map(a => [a.legacy.id, a]));
    let n = 0;
    for (const ex of ctx.out.RAW_EXERCISES) {
      const a = acts.get(ex.id); assert.ok(a, 'missing ' + ex.id);
      const variants = [ex.answer, ex.answer.toUpperCase(), '  ' + ex.answer + ' . ', ex.answer.replace(/ /g, '  '), ex.answer + 'x', '', ...(ex.accept || [])];
      for (const v of variants) { assert.strictEqual(M.mark(a, v).correct, !!legacyOk(ex, v), `${ex.id} "${v}"`); n++; }
    }
    assert.ok(n > 1500, 'checked ' + n);
  });
}
if (levels.includes('5e')) {
  t('5e: content rebuilds the original app data exactly (subjects, competencies, 14-day plan, 240 exercises)', () => {
    const { fromContent } = require('../modules/5e/js/legacy-from-content.js');
    const content = { level: J('5e', 'level.json'), skills: J('5e', 'skills.json'), lessons: J('5e', 'lessons.json'), activities: J('5e', 'activities.json'), plan: J('5e', 'plan.json') };
    const built = fromContent(content), c2 = { window: {}, console }; vm.createContext(c2);
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../modules/5e/legacy/data.js'), 'utf8') + ';this.out={SUBJECTS,COMPETENCIES_REF,DAYS_PLAN,RAW_EXERCISES}', c2);
    for (const k of ['SUBJECTS', 'COMPETENCIES_REF', 'DAYS_PLAN', 'RAW_EXERCISES']) assert.deepStrictEqual(JSON.parse(JSON.stringify(built[k])), JSON.parse(JSON.stringify(c2.out[k])), k);
  });
  t('5e: bundle.js is in sync with the JSON files', () => {
    const b = JSON.parse(fs.readFileSync(path.join(root, '5e/bundle.js'), 'utf8').replace(/^[\s\S]*?window\.KN_CONTENT = /, '').replace(/;\s*$/, ''));
    for (const k of ['level', 'skills', 'lessons', 'activities', 'plan']) assert.deepStrictEqual(b[k], J('5e', k + '.json'), k);
  });
}
if (levels.includes('cm2')) {
  const cm2 = () => ({ level: J('cm2', 'level.json'), skills: J('cm2', 'skills.json'), lessons: J('cm2', 'lessons.json'), activities: J('cm2', 'activities.json'), plan: J('cm2', 'plan.json') });
  const legacyCm2 = () => {
    const c2 = { window: {}, console }; vm.createContext(c2);
    vm.runInContext(['c_maths.js', 'c_fr.js', 'c_eval.js'].map(f => fs.readFileSync(path.join(__dirname, '../modules/cm2/legacy', f), 'utf8')).join('\n') + ';this.out={MATHS,FR,EVAL,DICTEE}', c2);
    return c2.out;
  };
  t('cm2: content rebuilds the original data exactly (12 lessons x 2 subjects, 2 evaluations, 14 dictations)', () => {
    const { fromContent } = require('../modules/cm2/src/legacy-from-content.js'), built = fromContent(cm2()), old = legacyCm2();
    for (const k of ['MATHS', 'FR', 'EVAL', 'DICTEE']) assert.deepStrictEqual(JSON.parse(JSON.stringify(built[k])), JSON.parse(JSON.stringify(old[k])), k);
    assert.strictEqual(Object.keys(built.MATHS).length, 12); assert.strictEqual(Object.keys(built.DICTEE).length, 14);
  });
  t('cm2: shared marking agrees with the original rule on every quiz and evaluation question', () => {
    const old = legacyCm2(), qs = [];
    for (const S of [old.MATHS, old.FR]) for (const d in S) qs.push(...S[d].quiz);
    for (const d in old.EVAL) qs.push(...old.EVAL[d].maths, ...old.EVAL[d].fr);
    const legacyParse = s => { s = String(s).trim().toLowerCase().replace(/\s+/g, '').replace(/,/g, '.').replace(/\u2212/g, '-').replace(/^[a-z]+=/, '');
      if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(s)) { const p = s.split('/'); return +p[0] / +p[1]; } if (/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return +s; return NaN; };
    const legacyCheck = (q, v) => { if (v === undefined || v === null || v === '') return false; if (q.o) return +v === q.a; const x = legacyParse(v); if (isNaN(x)) return false; return q.n.some(a => { const w = legacyParse(a); return Math.abs(x - w) <= 1e-6 * Math.max(1, Math.abs(w)); }); };
    const mine = (q, v) => v === undefined || v === null || v === '' ? false : M.mark(q.o ? { type: 'choice', options: q.o, answer: q.a } : { type: 'typed', kind: 'number', answer: String(q.n[0]), accept: q.n }, q.o ? +v : v).correct;
    let n = 0;
    for (const q of qs) {
      const probes = q.o ? [0, 1, 2, 3, q.a, '1', ''] : [...q.n, ...q.n.map(x => String(x).replace('.', ',')), ' ' + q.n[0] + ' ', 'x=' + q.n[0], '-' + q.n[0], '0', 'abc', '1/2', '', undefined];
      for (const v of probes) { assert.strictEqual(mine(q, v), legacyCheck(q, v), JSON.stringify(q.q) + ' / ' + v); n++; }
    }
    assert.ok(n > 900, 'checked ' + n);
  });
  t('cm2: bundle.js is in sync with the JSON files', () => {
    const b = JSON.parse(fs.readFileSync(path.join(root, 'cm2/bundle.js'), 'utf8').replace(/^[\s\S]*?window\.KN_CONTENT = /, '').replace(/;\s*$/, ''));
    for (const k of ['level', 'skills', 'lessons', 'activities', 'plan']) assert.deepStrictEqual(b[k], J('cm2', k + '.json'), k);
  });
}

{
  const lyc = () => ({ level: J('lycee', 'level.json'), programme: J('lycee', 'programme.json'), courses: J('lycee', 'courses.json'), resources: J('lycee', 'resources.json'),
    skills: J('lycee', 'skills.json'), lessons: J('lycee', 'lessons.json'), activities: J('lycee', 'activities.json') });
  t('lycee: programme, courses and resources validate and point at real blocks', () => {
    const c = lyc(); must(S.validate(c.programme, 'Programme'), 'programme'); must(S.validate(c.resources, 'Resources'), 'resources');
    const blocks = new Set(c.programme.blocks.map(b => b.id)); c.courses.forEach(k => { must(S.validate(k, 'Course'), k.block); assert.ok(blocks.has(k.block), 'course block ' + k.block); });
  });
  t('lycee: content rebuilds the original app data exactly', () => {
    const L = require('../modules/lycee/src/legacy-from-content.js'), r = L.fromContent(lyc());
    const lg = path.resolve(__dirname, '../modules/lycee/legacy'), rj = f => JSON.parse(fs.readFileSync(path.join(lg, f), 'utf8'));
    const b = rj('blocks.json'), g = rj('general.json'), intro = g.extra.filter(e => e[0].startsWith('intro:Avertissement'))[0][1];
    assert.deepStrictEqual(r.data, { blocks: b.blocks, parts: b.parts, general: g.general, intro });
    const course = {}; fs.readdirSync(path.join(lg, 'content')).sort().forEach(f => Object.assign(course, rj('content/' + f)));
    assert.deepStrictEqual(r.course, course);
  });
  t('lycee: bundle.js is in sync with the JSON files', () => {
    const b = JSON.parse(fs.readFileSync(path.join(root, 'lycee/bundle.js'), 'utf8').replace(/^[\s\S]*?window\.KN_CONTENT = /, '').replace(/;\s*$/, ''));
    const c = lyc(); for (const k of Object.keys(c)) assert.deepStrictEqual(b[k], c[k], k);
  });
}

{
  const cp = () => ({ level: J('cp', 'level.json'), skills: J('cp', 'skills.json'), lessons: J('cp', 'lessons.json'), activities: J('cp', 'activities.json'), curriculum: J('cp', 'curriculum.json') });
  t('cp: curriculum validates and every world node is a skill', () => {
    const c = cp(); must(S.validate(c.curriculum, 'Curriculum'), 'curriculum'); const ids = new Set(c.skills.map(x => x.legacy.id));
    c.curriculum.worlds.forEach(w => w.nodes.forEach(n => assert.ok(ids.has(n), 'world node ' + n)));
  });
  t('cp: content rebuilds the original curriculum exactly (122 steps)', () => {
    const sb = {}; vm.createContext(sb); vm.runInContext(fs.readFileSync(path.resolve(__dirname, '../modules/cp/legacy/curriculum.js'), 'utf8') + '\nthis.CUR = CUR;', sb);
    const r = require('../modules/cp/src/legacy-from-content.js').fromContent(cp());
    assert.strictEqual(r.CUR.nodes.length, 122); assert.deepStrictEqual(JSON.parse(JSON.stringify(r.CUR)), JSON.parse(JSON.stringify(sb.CUR)));
    assert.strictEqual(Object.keys(r.SKILL_OF).length, 122);
  });
  t('cp: bundle.js is in sync with the JSON files', () => {
    const b = JSON.parse(fs.readFileSync(path.join(root, 'cp/bundle.js'), 'utf8').replace(/^[\s\S]*?window\.KN_CONTENT = /, '').replace(/;\s*$/, ''));
    const c = cp(); for (const k of Object.keys(c)) assert.deepStrictEqual(b[k], c[k], k);
  });
}
run('content');
