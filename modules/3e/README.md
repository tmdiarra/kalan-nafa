# Cap 3e

French 3e (Grade 9, cycle 4, brevet year) module of Kalan Nafa. The interface is in French. It has two parts:

1. **The full programme** (`dist/3e/`), built on the CM2 application shell: 11 subjects, 53 sequences, 168 séances of 55 minutes. Each séance has a pupil lesson and a teacher fiche.
   - 47 sequences have an evaluation out of 20, and every part has its full task and answer key (188 parts).
   - Brevet preparation includes:
     - F8, the French brevet methods, ending with a French mock brevet;
     - in A2, the oral exam (*oral du brevet*);
     - brevet-style maths, science and history-geography tasks.
   - Each of the 43 maths séances and 36 science séances has an interactive illustration and two playful examples.
2. **The revision player** (`dist/3e/revisions/`): the generic skills player on `content/3e/`.

## Structure

- `src/curriculum/_core.js`: subjects and reference texts (`C3B`).
- Sequence files:
  - `fr.js`: F1–F8.
  - `ma1.js`: M1–M7. `ma2.js`: M8–M13.
  - `sc.js`: P1–P6, S1–S4, T1–T2.
  - `hg.js`: H1–H5, G1–G3, C1–C2.
  - `lv-art.js`: L1–L4, A1–A2, E1–E3, V1.
- Evaluation tasks and answer keys are written directly in the exam parts: `[part, skill, points, task, corrigé]`. There is no separate exams file.
- `ma-viz.js` and `sc-viz.js`: illustrations and playful examples. They use the cycle 4 widget pack `modules/4e/src/viz-c4.js` (see `modules/4e/README.md`), as well as the CM2 and 5e widgets.
- `build.py`: `build_cycle4('3e', C3_CURRICULUM, …)`; the localStorage key is `cap-3e-v1`.

## Editing

```
node tools/curriculum-doc.js 3e     # regenerates docs/CURRICULUM_3E.md
python3 build.py 3e
node tests/run-all.js               # includes tests/3e-curriculum.test.js
```

## Limits

Have a teacher check the content against the current Bulletin officiel and the current format of the brevet (DNB), especially:

- dates;
- figures (climate, energy, population);
- help-line numbers.

Texts used in the evaluations are original practice texts or short public-domain extracts.
