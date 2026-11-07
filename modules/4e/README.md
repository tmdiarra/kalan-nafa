# Cap 4e

French 4e (Grade 8, cycle 4) module of Kalan Nafa. The interface is in French. It has two parts:

1. **The full programme** (`dist/4e/`), built on the CM2 application shell: 11 subjects, 49 sequences, 165 séances of 55 minutes. Each séance has a pupil lesson and a teacher *fiche de séance*. Each sequence has exercises and flashcards. 43 sequences have an evaluation out of 20, and every part of each evaluation has its full task and its answer key (172 parts). Each of the 45 maths séances and 32 science séances has an interactive illustration and two playful examples.
2. **The revision player** (`dist/4e/revisions/`): the generic skills player (`platform/player`) on `content/4e/`, as before.

## Structure

- `src/curriculum/_core.js`: subjects and reference texts (`C4B`, from the shared `platform/curriculum/core.js`).
- Sequence files:
  - `fr.js`: F1–F7.
  - `ma1.js`: M1–M6. `ma2.js`: M7–M12.
  - `sc.js`: P1–P5, S1–S4, T1–T2.
  - `hg.js`: H1–H4, G1–G3, C1–C2.
  - `lv-art.js`: L1–L4, A1–A2, E1–E3, V1.
- `ma-viz.js` and `sc-viz.js`: one illustration and two playful examples for each maths and science séance.
- `exams.js` covers French, maths and sciences; `exams-b.js` covers history-geography, languages and arts. Both are loaded last and give each evaluation part its real task and answer key (`E(id, [[task, corrigé], …])`). The number and order of parts must match the sequence file.
- `src/viz-c4.js`: the cycle 4 widget pack, shared with 3e. It defines:
  - `pyth`: Pythagoras, with modes direct, side and converse;
  - `pow`: powers, including negative exponents and powers of 10;
  - `trig`: cosine, or all three ratios with `all: true`;
  - `dist`: double distributivity and identities, with `letter` and `sq`;
  - `move`: translation, rotation and homothety on a grid;
  - `pyra`: pyramid and cone as one third of the prism or cylinder;
  - `ohm`: U = R × I, and P = U × I with `power: true`;
  - `median`;
  - `thales`: nested triangles or butterfly;
  - `func`: linear, affine and square functions;
  - `tree`: probability tree, with or without replacement.

  The page also loads `modules/cm2/src/viz.js`, `viz-sc.js` and `modules/5e/src/viz-5e.js`.
- The application shell is `modules/cm2/src/app.js`, configured in `build.py`. `build_cycle4('4e', C4_CURRICULUM, …)` sets `window.KN_APP = { level: '4e', cahier: false, problems: false, cycle: 4, ls: 'cap-4e-v1', … }`. A change to the CM2 shell also applies here: run the renders and tests.

## Editing

The séance format is the same as in CM2 and 5e: `z(n, title, 55, objectives, materials, phases, [help, challenge], assessment, written record, summary, blocks, quiz, glossary)`. Phase minutes must add up to 55. After a change:

```
node tools/curriculum-doc.js 4e     # regenerates docs/CURRICULUM_4E.md (never edit it by hand)
python3 build.py 4e
node tests/run-all.js               # includes tests/4e-curriculum.test.js
```

`tests/4e-curriculum.test.js` checks:

- that the counts match `docs/CURRICULUM_4E.md`;
- that every fiche is complete, with phase minutes adding up to the séance length;
- that every evaluation part has a task and an answer key.

It also renders every illustration and presses each of its buttons several times.

## Progress

Lesson quizzes and exercises update the shared learner record under the skill ids of `content/4e/skills.json`, given in each sequence's `skills`. Other data stays on the device, under the `localStorage` key `cap-4e-v1`.

## Limits

The content was written from the cycle 4 programmes. A teacher should check it against the current Bulletin officiel, in particular:

- the new 2025 French and maths programmes;
- the history dates;
- the geography figures;
- the help-line numbers in C1 and V1.

The texts used in the evaluations are original practice texts or short public-domain extracts.
