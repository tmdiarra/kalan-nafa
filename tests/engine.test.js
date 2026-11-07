const assert = require('assert'), { t, run } = require('./harness'), E = require('../platform/engine'), S = require('../platform/schema');
const { marking: M, srs, learner: L, dashboard: D } = E;
const day = (s) => Date.parse(s + 'T10:00:00Z');

t('normalise: 5e rules', () => {
  assert.strictEqual(M.normalise('  Un   ADVERBE. '), 'un adverbe'); assert.strictEqual(M.normalise('3,5'), '3.5');
  assert.strictEqual(M.normalise("l’eau"), "l'eau"); assert.strictEqual(M.normalise('été', { accents: 'loose' }), 'ete');
});
t('mark: choice, typed (text and number)', () => {
  assert.ok(M.mark({ type: 'choice', options: ['a', 'b'], answer: 1 }, 1).correct);
  assert.ok(!M.mark({ type: 'choice', options: ['a', 'b'], answer: 1 }, 0).correct);
  assert.ok(M.mark({ type: 'typed', answer: 'adverbe', accept: ['un adverbe'] }, 'Un adverbe.').correct);
  assert.ok(!M.mark({ type: 'typed', answer: 'x' }, '').correct);
  assert.ok(M.mark({ type: 'typed', kind: 'number', answer: '2.5', tolerance: 0.01 }, '2,5').correct);
  assert.ok(!M.mark({ type: 'typed', kind: 'number', answer: '2.5' }, 'abc').correct);
});
t('mark: numbers as pupils write them (CM2 rules)', () => {
  const a = { type: 'typed', kind: 'number', answer: '0.75', accept: ['3/4'] };
  for (const v of ['0,75', '3/4', ' 0.75 ', 'x=0,75']) assert.ok(M.mark(a, v).correct, v);
  assert.ok(M.mark({ type: 'typed', kind: 'number', answer: '-5' }, '\u22125').correct);
  assert.ok(M.mark({ type: 'typed', kind: 'number', answer: '13415' }, '13 415').correct);
  assert.ok(!M.mark(a, '0,76').correct); assert.ok(!M.mark(a, '1/0').correct); assert.ok(!M.mark(a, '').correct);
});
t('mark: open works without criteria (self-rating)', () => { assert.strictEqual(M.mark({ type: 'open' }, 0.5).score, 0.5); assert.ok(M.mark({ type: 'open' }, 1).correct); });
t('mark: fill, order, match give partial scores', () => {
  assert.strictEqual(M.mark({ type: 'fill', blanks: [{ accept: ['a'] }, { accept: ['b'] }] }, ['a', 'x']).score, 0.5);
  assert.strictEqual(M.mark({ type: 'order', items: ['1', '2', '3', '4'] }, ['1', '2', '4', '3']).score, 0.5);
  assert.ok(M.mark({ type: 'match', pairs: [{ left: 'a', right: '1' }, { left: 'b', right: '2' }] }, { a: '1', b: '2' }).correct);
});
t('mark: dictation counts word errors', () => {
  const a = { type: 'dictation', text: 'Le chat dort sur le toit.' };
  assert.ok(M.mark(a, 'le chat dort sur le toit').correct);
  const r = M.mark(a, 'Le chat dors sur le toit'); assert.strictEqual(r.errors, 1); assert.ok(r.score > 0.8 && r.score < 1);
});
t('mark: open and extension types', () => {
  assert.strictEqual(M.mark({ type: 'open', criteria: ['a', 'b'] }, [true, false]).score, 0.5);
  assert.ok(M.mark({ type: 'clock', params: {} }, undefined).pending);
  assert.ok(M.mark({ type: 'clock', params: {} }, { result: 1 }).correct);
});
t('srs: boxes, lapse and UTC date arithmetic', () => {
  assert.deepStrictEqual(srs.next(1, true, '2026-11-05'), { box: 2, due: '2026-11-08' });
  assert.deepStrictEqual(srs.next(5, true, '2026-11-05'), { box: 5, due: '2026-12-05' });
  assert.deepStrictEqual(srs.next(4, false, '2026-11-05'), { box: 1, due: '2026-11-07' });
  assert.strictEqual(srs.addDays('2026-12-31', 1), '2027-01-01');
});
t('learner: scoring, items, time, points', () => {
  let r = L.create({ id: 'c1abc', name: 'Awa', level: '5e', now: 0 });
  r = L.recordAttempt(r, '5e.ma.fractions', 1, { now: day('2026-11-05'), difficulty: 2, itemId: '5e.ma-03', minutes: 6 });
  assert.strictEqual(r.skills['5e.ma.fractions'].score, 100); assert.strictEqual(r.points, 20); assert.strictEqual(r.time['2026-11-05'], 6);
  r = L.recordAttempt(r, '5e.ma.fractions', 0, { now: day('2026-11-06'), itemId: '5e.ma-04' });
  const st = r.skills['5e.ma.fractions']; assert.strictEqual(st.score, 70); assert.strictEqual(st.box, 1);
  assert.ok(st.items['5e.ma-04']); assert.strictEqual(r.rev, 2);
  assert.deepStrictEqual(L.dueItems(r, day('2026-11-08')), ['5e.ma-04']); assert.deepStrictEqual(L.dueItems(r, day('2026-11-07')), []);
  Object.values(r.skills).forEach(s => assert.ok(S.validate(s, 'SkillState').ok, S.validate(s, 'SkillState').errors.join()));
});
t('learner: addTime adds minutes to the day and does not mutate', () => {
  const r = L.create({ id: 'c1abc', level: '5e', now: 0 }), a = L.addTime(r, 5, day('2026-11-05')), b = L.addTime(a, 10, day('2026-11-05'));
  assert.strictEqual(r.time['2026-11-05'], undefined); assert.strictEqual(b.time['2026-11-05'], 15); assert.strictEqual(b.rev, 2);
});
t('learner: input record is not mutated', () => {
  const r = L.create({ id: 'c1abc', level: '5e', now: 0 }), before = JSON.stringify(r);
  L.recordAttempt(r, '5e.fr.accords', 1, { now: 1 }); assert.strictEqual(JSON.stringify(r), before);
});
t('learner: status locked, new, learning, due, mastered', () => {
  const sk = { id: '5e.ma.fractions', prereq: ['5e.ma.priorites'] }, idx = {};
  let r = L.create({ id: 'c1abc', level: '5e', now: 0 });
  assert.strictEqual(L.status(r, sk, idx, { now: day('2026-11-05') }), 'locked');
  for (let i = 0; i < 2; i++) r = L.recordAttempt(r, '5e.ma.priorites', 1, { now: day('2026-10-0' + (i + 1)) });
  assert.strictEqual(L.status(r, sk, idx, { now: day('2026-11-05') }), 'new');
  r = L.recordAttempt(r, '5e.ma.fractions', 1, { now: day('2026-11-05') });
  assert.strictEqual(L.status(r, sk, idx, { now: day('2026-11-05') }), 'learning');
  assert.strictEqual(L.status(r, sk, idx, { now: day('2026-11-09') }), 'due');
  for (const d of ['2026-11-08', '2026-11-12', '2026-11-20']) r = L.recordAttempt(r, '5e.ma.fractions', 1, { now: day(d) });
  assert.strictEqual(L.status(r, sk, idx, { now: day('2026-11-21') }), 'mastered');
});
t('learner: merge keeps newest state, review days, max points', () => {
  const base = L.create({ id: 'c1abc', level: '5e', now: 0 });
  const a = L.recordAttempt(base, 'k.a.b', 1, { now: day('2026-11-01') }), b = L.recordAttempt(L.recordAttempt(base, 'k.a.b', 0, { now: day('2026-11-03') }), 'k.a.c', 1, { now: day('2026-11-03') });
  const m = L.merge(a, b);
  assert.strictEqual(m.skills['k.a.b'].last, '2026-11-03'); assert.ok(m.skills['k.a.c']); assert.strictEqual(m.rev, 2);
  assert.strictEqual(JSON.stringify(L.merge(a, b).skills), JSON.stringify(L.merge(b, a).skills));
});
t('dashboard: subjects, streak and strengths', () => {
  const skills = [{ id: 'k.ma.a', subject: 'ma', title: 'A' }, { id: 'k.ma.b', subject: 'ma', title: 'B' }, { id: 'k.fr.c', subject: 'fr', title: 'C' }];
  let r = L.create({ id: 'c1abc', name: 'Awa', level: '5e', now: 0 });
  r = L.recordAttempt(r, 'k.ma.a', 1, { now: day('2026-11-04'), minutes: 10 }); r = L.recordAttempt(r, 'k.ma.b', 0, { now: day('2026-11-05'), minutes: 5 });
  const s = D.summarise(r, skills, day('2026-11-05'));
  assert.strictEqual(s.streak, 2); assert.strictEqual(s.subjects.ma.started, 2); assert.strictEqual(s.subjects.fr.avg, null);
  assert.strictEqual(s.last7.length, 7); assert.strictEqual(s.strengths[0].id, 'k.ma.a'); assert.strictEqual(s.needsWork[0].id, 'k.ma.b');
});
run('engine');
