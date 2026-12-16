# Kalan Nafa

One learning application for the French curriculum, from CP to Terminale. It merges four earlier standalone projects into a single repository with one hub, one build and one deployment. The interface is in French.

| Level | Module | Origin | Content |
|---|---|---|---|
| CP (cycle 2) | `modules/cp` | Safari CP | 122 steps, 41 lessons, voice packs, several children, parent area |
| CM1 (cycle 3) | `modules/cm1` | Cap CM1 | Full programme in the CM2 shell: 9 subjects, 39 sequences, 174 séances (lesson + teacher fiche), interactive maths and science illustrations, evaluations, CM1 problem workshop |
| CM2 (cycle 3) | `modules/cm2` | Cahier de vacances CM2 | Full curriculum: 9 subjects, 39 sequences, 219 séances (pupil lesson + teacher fiche each), plus the 14-day holiday workbook |
| 5e (cycle 4) | `modules/5e` | Cap 5e | Full programme in the CM2 shell: 11 subjects, 44 sequences, 190 séances (lesson + teacher fiche), interactive maths and science illustrations, evaluations; the 14-day revision workbook (240 exercises) at `5e/revisions/` |
| 4e (cycle 4) | `modules/4e` | Cap 4e | Full programme in the CM2 shell: 11 subjects, 49 sequences, 165 séances (lesson + teacher fiche), interactive maths and science illustrations (cycle 4 widgets: Pythagoras, powers, cosine, double distributivity, translations, pyramid volume, Ohm’s law, median), real evaluation subjects with answer keys, printing; the skills revision player at `4e/revisions/` |
| 3e (cycle 4) | `modules/3e` | Cap 3e | Full programme and brevet preparation in the CM2 shell: 11 subjects, 53 sequences, 168 séances, interactive illustrations (Thalès, functions, trigonometry, probability trees, rotations and homotheties…), real evaluation subjects with answer keys, printing; the skills revision player at `3e/revisions/` |
| Accounts | `server/`, `platform/account` | Comptes | Pupil, parent, teacher and administrator accounts: username and password sign-up, parents and teachers create and follow pupils, class codes, progress synced across devices, administration and audit log. Node 24 server with no dependencies (SQLite, Argon2id); see `docs/ACCOUNTS.md` |
| All levels | `platform/can` | Course aux nombres | 30 mental-calculation questions in 10 minutes for every level (CP to Terminale): original generated training, the official papers of `course aux nombres/` by level with a 10-minute clock, printable sheets with answer keys, results history |
| Lycée | `modules/lycee` | Cap Lycée | 34 courses, 15 subjects, spaced repetition, Firebase sync |
| 2nde | `modules/cahier-2nde` | Cahier de vacances maths 2nde | 2 semesters, 40 days, 10 generated and auto-marked exercises a day (400), printable sheets and answer keys; `dist/cahier-2nde/` |

CE1, CE2 and 6e use the generic skills player (`platform/player`); see `docs/ROADMAP.md`.

## Quick start

### Local (Python & Node)
```bash
python3 build.py            # builds everything into dist/ (static site; accounts need the server: docker compose)
node tests/check.js         # integrity checks (registry, build output, module tests)
node tests/run-all.js       # schema, engine, services and content tests (or: npm test runs all)
npm start                   # serves dist/ on http://localhost:8080
```

`python3 build.py cm2 5e` rebuilds selected modules only. Serve over HTTP, not `file://`, so the CP voice packs load and Firebase sign-in works.

### Docker
```bash
docker compose up --build   # builds and serves on http://localhost:8088
```
Or with plain Docker:
```bash
docker build -t kalan-nafa .
docker run -d -p 8088:80 --name kalan-nafa kalan-nafa
```
*(Port can be customized with `PORT=8085 docker compose up` if needed)*

## Layout

```
platform/levels.json      registry of levels, cycles, status, storage keys (single source of truth)
platform/hub/             hub page (template, css, js)
platform/shared/          kn-bridge.js (back link, last level), kn-progress.js (read-only summaries)
platform/schema/          kn.schema.json (content, level and learner contract) and a dependency-free validator
platform/engine/          marking, spaced repetition, learner record, parent summary (pure JavaScript)
platform/services/        storage, sync, accounts, audio, and the draft Firestore rules
content/<level>/          level content in the shared schema (5e and CM2 converted; Lycée and CP follow, see docs/MIGRATION.md)
modules/<level>/          each original project, source preserved
tools/convert-*.js         generate content/5e and content/cm2 from the legacy data kept in modules/<level>/legacy/
build.py                  one build for hub and all modules
tests/                    check.js (static), smoke.js (browser)
firebase.json, firestore.rules   hosting of dist/ and Lycée cloud rules
```

## Documentation

- **User Manual:** [`USER_MANUAL.md`](USER_MANUAL.md) or [`docs/USER_MANUAL.md`](docs/USER_MANUAL.md) (guide complet pour élèves, parents et enseignants).
- **Curriculum officiel CM2 (2026-2027) :** [`docs/CURRICULUM_CM2.md`](docs/CURRICULUM_CM2.md) (progression annuelle, 9 disciplines, fiches de séance détaillées, adaptation réseau AEFE/Johannesburg).
- **Architecture & System Design:** [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).
- **Platform Specs:** [`docs/SCHEMA.md`](docs/SCHEMA.md), [`docs/ENGINE.md`](docs/ENGINE.md), [`docs/SERVICES.md`](docs/SERVICES.md), [`docs/DECISIONS.md`](docs/DECISIONS.md), [`docs/MIGRATION.md`](docs/MIGRATION.md), [`docs/ROADMAP.md`](docs/ROADMAP.md).

## How the pieces fit

Every level is a self-contained page under `dist/<level>/`. All share one origin, so the hub can read each level's saved progress from `localStorage` without changing it. A small bridge, injected at build time, adds a "‹ Kalan Nafa" link and records the last level opened. See `docs/ARCHITECTURE.md`.

## Add or edit a level

1. Edit the module's source in `modules/<level>/` (each README explains its content format).
2. Run `python3 build.py <level>` and `node tests/check.js`.
3. To add a new level, create `modules/<id>/`, add a builder to `build.py`, and set `"status": "ready"` in `platform/levels.json`.

## Known limits

- Progress is stored per device. Only Lycée (Firebase) syncs across devices today.
- CP and CM2 call the Claude Artifact database (`window.claude`) when present; outside Claude they fall back to `localStorage`.
- Check programmes, hours and set works against the Bulletin officiel before relying on them.
