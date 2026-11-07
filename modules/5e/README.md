# Cap 5e

French 5e (Grade 7, cycle 4) module of Kalan Nafa. The interface is in French. It has two parts:

1. **The full programme** (`dist/5e/`), built on the CM2 application shell: 11 subjects, 44 sequences, 190 séances of 55 minutes. Each séance has a pupil lesson (blocks, vocabulary, quiz) and a teacher *fiche de séance* (objectives, prerequisites, materials, timed plan, differentiation, assessment, written record, vocabulary). Each sequence has exercises, flashcards and, for most, an evaluation out of 20 with its own marking grid. The 49 maths séances and the 42 physique-chimie, SVT and technologie séances each have an interactive illustration and two playful examples.
2. **The 14-day revision workbook** (`dist/5e/revisions/`): the earlier Cap 5e Révisions app (240 exercises in French, maths, physics and chemistry, marks out of 20, dictation, parent area). Its sources are unchanged: `index.html`, `js/`, `css/`, data in `content/5e/`.

## Structure

- `src/curriculum/_core.js`: subjects and reference texts. The helpers (`C5B`) come from the shared `platform/curriculum/core.js`.
- `src/curriculum/fr.js` (F1–F7), `ma1.js` (M1–M5), `ma2.js` (M6–M10), `sc.js` (P1–P4, S1–S3, T1–T2), `hg.js` (H1–H3, G1–G3, C1–C2), `lv-art.js` (L1–L4, A1–A2, E1–E3, V1).
- `src/curriculum/ma-viz.js` and `sc-viz.js`: one illustration and two playful examples per maths and science séance.
- `src/viz-5e.js`: widgets for the 5e programme (relative numbers, step-by-step priorities, central symmetry, triangle inequality, distributivity, parallelograms, angles and parallel lines, areas, circle, prisms). The page also loads the CM2 widgets (`modules/cm2/src/viz.js`, `viz-sc.js`).
- The page itself uses `modules/cm2/src/app.js`, `style.css`, `template.html` and `cap-tools.js`, configured by `window.KN_APP = { level: '5e', cahier: false, problems: false, cycle: 4, ls: 'cap-5e-v1', … }` in `build.py`. A change to the CM2 shell therefore also applies to 5e: run both renders and tests.
- `index.html`, `js/`, `css/`, `legacy/`, `tests/data.test.js`: the revision workbook.

`build.py` (repository root) writes `dist/5e/index.html` (programme) and `dist/5e/revisions/` (workbook). The curriculum files load in the order listed in `C5_CURRICULUM` in `build.py`.

## Editing a séance

Same format as CM2 (see `modules/cm2/README.md`): a séance is `z(n, title, minutes, objectives, materials, phases, [help, challenge], assessment, written record, summary, blocks, quiz, glossary)`. Phase minutes must add up to the séance length (55). After any change to the data:

```
node tools/curriculum-doc.js 5e     # regenerates docs/CURRICULUM_5E.md (never edit it by hand)
python3 build.py 5e
node tests/run-all.js               # includes tests/5e-curriculum.test.js
```

`tests/5e-curriculum.test.js` checks that the séance counts match the progression table in `docs/CURRICULUM_5E.md`, that every fiche is complete with a timed plan equal to the séance length, that quizzes, exercises and evaluations are well formed, and renders every illustration and presses each of its buttons several times.

## Progress

The programme records lesson quizzes and exercises in the shared learner record under the skill ids of `content/5e/skills.json` (French, maths, physics and chemistry); the hub and the family page read it. Other subjects are stored only on the device (`localStorage` key `cap-5e-v1`). The revision workbook keeps its own key, `cap5e_state_v2`.

## Printing

Every sequence can be printed for teaching without a screen (lessons, fiches, exercise sheet, evaluation, flashcards, full booklet), in a pupil version or a teacher version with answer keys: `openPrint()` and the `p*` helpers in `modules/cm2/src/app.js`, styles under « Printable documents » in `style.css`. Evaluation tasks and answer keys are completed in `src/curriculum/exams.js` (loaded last); the curriculum tests check that every evaluation part has an answer key.

## Limits

The content was written from the cycle 4 programmes. Have a teacher check it against the current Bulletin officiel, especially the new 2025 programmes for French and maths, the history dates, the figures in geography (population, water, energy), and the help-line numbers in C1 and V1.
