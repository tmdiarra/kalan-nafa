# Course aux nombres

One page for every level, built into `dist/can/index.html` by `build_can()` in `build.py`; the level comes from the address (`#cp`, `#cm1`, … `#2nde`, `#1ere`, `#tle`; `#lycee` opens Seconde). Every module links to it through the « 🏁 Course aux nombres » pill added by `platform/shared/kn-bridge.js`, and each hub card has a link.

- `gen.js`: original question generators, one bank per level, in the competition format (short mental-calculation questions). `CAN.make(level, seed)` returns a reproducible sheet of 30 questions; `CAN.check(question, answer)` accepts French writing (comma, fractions, durations such as 2h15).
- `can.js`: the page (training with a 10-minute clock and automatic marking, official papers with a countdown, printable sheet with its answer key, results kept in `localStorage` key `kn:can:v1`).
- `can.css`, `template.html`: styles (A4 landscape print) and page skeleton.
- Official papers: every PDF of the repository folder `course aux nombres/` is classified from its file name (level, year, round, English version) by `can_index()` and copied to `dist/can/sujets/`. They are served as they are; their questions are not copied into the app.

Test: `node tests/can.test.js` (also run by `tests/run-all.js`).
