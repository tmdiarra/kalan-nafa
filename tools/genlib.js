/* Helpers for generated exercises. Answers are computed by code, never typed by hand, and the random generator is seeded,
   so every build gives the same content. Usage in a level's source/maths.js:
     const G = require('../../../tools/genlib.js')(); const { lesson, typed, choice, order, gen, fr } = G; ... module.exports = G.out; */
module.exports = function () {
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const num = x => String(+x.toFixed(6));                                   // answer string, dot decimal
  const fr = x => { const [i, d] = num(Math.abs(x)).split('.'); return (x < 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') + (d ? ',' + d : ''); };   // display, comma decimal
  const out = { lessons: [], activities: [] };
  const lesson = (skill, title, summary, ...texts) => out.lessons.push({ skill, title, minutes: 8, summary, blocks: texts.map(t => typeof t === 'string' ? { kind: 'text', text: t } : t) });
  const typed = (skill, d, prompt, ans, solution, hint) => out.activities.push({ skill, type: 'typed', kind: 'number', difficulty: d, prompt, answer: num(ans), solution, ...(hint ? { hint } : {}) });
  const text = (skill, d, prompt, ans, solution, accept) => out.activities.push({ skill, type: 'typed', difficulty: d, prompt, answer: ans, solution, ...(accept ? { accept } : {}) });
  const choice = (skill, d, prompt, options, answer, solution) => out.activities.push({ skill, type: 'choice', difficulty: d, prompt, options, answer, solution });
  const order = (skill, d, prompt, items, solution) => out.activities.push({ skill, type: 'order', difficulty: d, prompt, items, solution });
  const gen = (seed, n, fn) => { const r = rng(seed), ri = (a, b) => a + Math.floor(r() * (b - a + 1)); for (let i = 0; i < n; i++) fn(ri, i, r); };
  return { rng, num, fr, out, lesson, typed, text, choice, order, gen };
};
/* Merge generated content into a level map: lessons are added, repeated prompts dropped.  Use at the end of map.js:
     require('../../../tools/genlib.js').merge(module.exports, require('./maths.js')); */
module.exports.merge = (map, g) => { const seen = new Set(map.activities.map(a => a.skill + a.prompt)); map.lessons.push(...g.lessons);
  g.activities.forEach(a => { if (!seen.has(a.skill + a.prompt)) { seen.add(a.skill + a.prompt); map.activities.push(a); } }); };
