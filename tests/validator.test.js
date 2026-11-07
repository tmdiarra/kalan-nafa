const assert = require('assert'), { t, run } = require('./harness'), S = require('../platform/schema');
const base = { id: '5e.x-1', skill: '5e.fr.accords', prompt: 'Q ?' };
const skill = { id: '5e.fr.accords', level: '5e', subject: 'fr', title: 'Accords', official: { cycle: 4, status: 'unmapped' } };
t('accepts a valid skill', () => assert.ok(S.validate(skill, 'Skill').ok));
t('rejects a malformed skill id', () => assert.ok(!S.validate({ ...skill, id: 'Accords' }, 'Skill').ok));
t('rejects unexpected properties', () => assert.ok(S.validate({ ...skill, extra: 1 }, 'Skill').errors.some(e => /unexpected/.test(e))));
t('activity: each type validates', () => {
  const ok = [
    { ...base, type: 'choice', options: ['a', 'b'], answer: 1 }, { ...base, type: 'typed', answer: 'x' },
    { ...base, type: 'fill', blanks: [{ accept: ['a'] }] }, { ...base, type: 'order', items: ['a', 'b'] },
    { ...base, type: 'match', pairs: [{ left: 'a', right: '1' }, { left: 'b', right: '2' }] },
    { ...base, type: 'dictation', text: 'Une phrase.' }, { ...base, type: 'open', criteria: ['c'] },
    { ...base, type: 'clock', params: { hour: 3 } }];
  ok.forEach(a => { const r = S.validate(a, 'Activity'); assert.ok(r.ok, a.type + ': ' + r.errors.join('; ')); });
});
t('activity: unknown type and missing fields are reported', () => {
  assert.ok(S.validate({ ...base, type: 'banana' }, 'Activity').errors[0].includes('unknown type'));
  assert.ok(S.validate({ ...base, type: 'choice', options: ['a'] }, 'Activity').errors.length >= 2);
});
t('level config: requires mode and scoring', () => assert.ok(S.validate({ id: 'x', label: 'x' }, 'LevelConfig').errors.length > 3));
run('validator');
