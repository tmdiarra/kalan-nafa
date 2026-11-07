# Cap CM1

French CM1 (Grade 4, cycle 3) module of Kalan Nafa, built on the CM2 application shell. The interface is in French.

The full programme: 9 subjects, 39 sequences, 174 séances. Each séance has a pupil lesson (blocks, vocabulary, quiz) and a teacher *fiche de séance* (objectives, prerequisites, materials, timed plan, differentiation, assessment, written record, vocabulary). Each sequence has exercises, flashcards and, for most, an evaluation out of 20 with its own marking grid. The 46 maths séances and the 24 science séances each have an interactive illustration and two playful examples. The page also has the CM1 problem workshop (`modules/cm2/src/problems_data.js`).

## Structure

- `src/curriculum/_core.js`: subjects and reference texts. The helpers (`CM1B`) come from the shared `platform/curriculum/core.js`.
- `src/curriculum/fr1.js`, `fr2.js` (F1–F8), `ma1.js` (M1–M5), `ma2.js` (M6–M9), `sc.js` (S1–S6), `hg.js` (H1–H3, G1–G3, C1–C2), `lv-art.js` (L1–L2, A1–A2, E1–E3, V1).
- `src/curriculum/ma-viz.js` and `sc-viz.js`: one illustration and two playful examples per maths and science séance. The widgets are the CM2 ones (`modules/cm2/src/viz.js`, `viz-sc.js`).
- The page itself uses `modules/cm2/src/app.js`, `style.css`, `template.html` and `cap-tools.js`, configured by `window.KN_APP = { level: 'cm1', cahier: false, problems: true, cycle: 3, ls: 'cap-cm1-v1', … }` in `build.py` (`build_cm1`, `build_shell`). A change to the CM2 shell also applies to CM1 and 5e.
- `source/`: the generators of the earlier generic-player content (`content/cm1/`). That content still provides the skill list (`content/cm1/skills.json`) used by the family page; the CM1 page itself no longer uses the generic player.

## Editing a séance

Same format as CM2 (see `modules/cm2/README.md`). After any change to the data:

```
node tools/curriculum-doc.js cm1    # regenerates docs/CURRICULUM_CM1.md (never edit it by hand)
python3 build.py cm1
node tests/run-all.js               # includes tests/cm1-curriculum.test.js
```

## Progress

Lesson quizzes, exercises and solved problems are recorded in the shared learner record under the skill ids of `content/cm1/skills.json` (French, maths, sciences, history-geography, English); the hub and the family page read it. Arts, EPS, EMC and EVAR are stored only on the device (`localStorage` key `cap-cm1-v1`).

## Printing

Every sequence can be printed for teaching without a screen (lessons, fiches, exercise sheet, evaluation, flashcards, full booklet), in a pupil version or a teacher version with answer keys: `openPrint()` and the `p*` helpers in `modules/cm2/src/app.js`, styles under « Printable documents » in `style.css`. Evaluation tasks and answer keys are completed in `src/curriculum/exams.js` (loaded last); the curriculum tests check that every evaluation part has an answer key.

## Limits

The content was written from the cycle 3 programmes. Have a teacher check it against the current Bulletin officiel (in particular the 2025 programmes for French and maths), the history dates and the help-line numbers in V1.
