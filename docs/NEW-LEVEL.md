# Adding a level

1. Copy `modules/6e/source/map.js` to `modules/<id>/source/map.js`. Edit the level (label, cycle, ages, theme, scale), the subjects, and the skills (slug, subject, title, prerequisites).
2. Add lessons (`{ skill, title, minutes, summary, blocks }`) and activities (`{ skill, type, prompt, ... }`). Activity types: `choice` (options, answer index), `typed` (answer, optional `kind: 'number'`, `accept`, `tolerance`), `fill` (blanks), `order` (items in the correct order), `match` (pairs), `open` (solution, criteria).
3. Run `node tools/convert-map.js <id>`. It writes `content/<id>/` and the bundle, and stops on unknown skills or duplicate slugs.
4. In `platform/levels.json`, set the level to `ready` and add `path`, `title`, `tagline`, `accent`, `subjects` and `storage: { "kind": "kn" }`.
5. Run `python3 build.py && node tests/check.js && node tests/run-all.js`. The generic player builds the page.
6. Keep `status: draft` until a teacher has mapped each skill to the programme and reviewed the content. Never invent an official code: leave `official.status` as `unmapped`.
7. For arithmetic and algebra skills, add `modules/<id>/source/maths.js` with `tools/genlib.js` (see `modules/4e/source/maths.js`) and end `map.js` with `require('../../../tools/genlib.js').merge(module.exports, require('./maths.js'));`. Answers are computed by code, never typed by hand.
