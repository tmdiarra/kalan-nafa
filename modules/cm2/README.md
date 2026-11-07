# Cap CM2

French CM2 (Grade 5, cycle 3) module of Kalan Nafa. The interface is in French. It has two parts:

1. **The full curriculum** from `docs/CURRICULUM_CM2.md`: 9 subjects, 39 sequences, 219 séances. Each séance has a pupil lesson (blocks, vocabulary, quiz) and a teacher *fiche de séance* (objectives, prerequisites, materials, timed plan, differentiation, assessment, written record, vocabulary). Each sequence has exercises, flashcards and an evaluation out of 20 with its own marking grid.
2. **The 14-day holiday workbook** (mental arithmetic, maths, French, dictation, evaluations on days 7 and 14), built from `content/cm2/`.

## Structure

- `src/curriculum/_core.js`: CM2 subjects and reference texts. The helpers that turn compact séance data into lessons and fiches (`CM2B`) come from the shared `platform/curriculum/core.js`, also used by CM1.
- `src/curriculum/fr1.js`, `fr2.js` (F1–F8), `ma1.js`, `ma2.js` (M1–M9), `sc.js` (S1–S6), `hg.js` (H1–H3, G1–G3), `emc.js` (C1, C2, V1), `lv-art.js` (L1, L2, A1, A2), `eps.js` (E1–E3).
- `src/viz.js`: interactive maths illustrations designed for pupils with dyscalculia (31 widgets: place-value table, number line, base-ten blocks, area-model multiplication, sharing, step-by-step written calculations, fraction bars, 100-grid, areas, unit conversion, rand coins, proportionality, symmetry, cube nets, angles, volumes, charts, random draws, clock, Scratch polygons, balance…). Same colour code everywhere (units blue, tens red, hundreds green), digits + words + picture, read-aloud button, large buttons instead of sliders, no timer.
- `src/viz-sc.js`: the science pack (water heating with plateaus, conservation of mass, separating mixtures, generic sorting and step-by-step processes, displacement in a measuring cylinder, electric circuits in series and parallel, trajectories, food chains, identification key, the Earth in 24 hours, climate diagrams of Johannesburg and Paris, greenhouse effect, layers of the Earth, balanced plate, heart rate, healthy day, robot with a distance sensor). 49 widgets in all.
- Every illustration has a ⛶ full-screen button: the browser Fullscreen API when available, otherwise a full-page overlay (for example on iPhone). Escape or the ✕ button closes it; buttons and text get larger in full screen.
- `src/curriculum/sc-viz.js`: one illustration and two playful examples for each of the 24 science séances.
- `src/curriculum/ma-viz.js`: gives each of the 59 maths séances one illustration and two playful examples (riddles, games, stories with answers), and adds a « Manipulation interactive » line to the teacher fiche.
- `src/app.js`: screens, state, persistence. Sequence tabs: Programme, Leçons, Fiches de séance, S'exercer, Réviser, Évaluer. Also the annual Progression view, search, the 14-day workbook and the parent area.
- `src/legacy-from-content.js`, `legacy-globals.js`, `kn-glue.js`: rebuild the workbook data from `content/cm2/` and connect it to the shared learner record.
- `src/style.css`, `src/template.html`: styles (light and dark, print rules for fiches) and page skeleton.
- `legacy/`: original workbook sources and `curriculum_data.v1.js`, the earlier partial curriculum (10 sequences) kept for reference. Not built.

`build.py` (repository root) assembles the page into `dist/cm2/index.html`. The curriculum files load in the order listed in `CM2_CURRICULUM` in `build.py`.

## Adding or editing a séance

A séance is an object in its sequence's `seances` array:

```js
{ n: 3, t: 'Titre', min: 55,
  obj: ['Objectif observable'], mat: 'Matériel', pre: 'Prérequis (sinon celui de la séquence)',
  dev: [['Phase', 10, 'Ce que font les élèves'], ...],     // minutes must add up to `min`
  diff: ['Aide', 'Défi', 'Allophones (sinon celui de la séquence)'],
  ev: 'Critère d’évaluation', tr: 'Trace écrite', voc: 'Vocabulaire (sinon celui de la séquence)',
  sum: 'Résumé élève', b: [D(...), R(...), K(...), W(...), M(...), E(...), T(...)], g: [['mot', 'définition']],
  q: [Q('Question', ['a', 'b', 'c'], 1, 'Explication')] }
```

Block helpers: `D` definition, `R` rule, `K` key points, `W` pitfall, `M` method, `E` worked example, `T` table, `P` paragraph, `L` list. Exercises use `X(question, answer, hint, solution, options?)`; with options they are auto-checked. Exam parts are `[part, skill, points, task, answer key]` and must total 20, like the rubric.

## Test

```
python3 build.py cm2
node tests/run-all.js            # includes tests/cm2-curriculum.test.js
node tests/e2e-cm2.js            # browser test of the workbook (needs Playwright)
```

`tests/cm2-curriculum.test.js` also renders every maths and science illustration (with its full-screen button) and presses each of its buttons several times. It checks that the sequence codes and séance counts match the progression table in `docs/CURRICULUM_CM2.md`, that every fiche is complete with a timed plan equal to the séance length, and that quizzes, exercises and evaluations are well formed.

## Printing

Every sequence can be printed for teaching without a screen (lessons, fiches, exercise sheet, evaluation, flashcards, full booklet), in a pupil version or a teacher version with answer keys: `openPrint()` and the `p*` helpers in `modules/cm2/src/app.js`, styles under « Printable documents » in `style.css`. Evaluation tasks and answer keys are completed in `src/curriculum/exams.js` (loaded last); the curriculum tests check that every evaluation part has an answer key.

## Limits

Programme references and dates were written from the curriculum document. Have a teacher check them against the current Bulletin officiel. In particular, check the history dates, the help-line numbers in V1 and C2, and the South African institutions in C2. Progress is stored per device (`localStorage` key `cahier-cm2-t1-v1`).
