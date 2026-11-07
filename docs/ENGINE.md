# Engine: activities, marking, learner record

All code is plain JavaScript in `platform/engine/`. Each file works in Node and in the browser (`KN.marking`, `KN.srs`, `KN.learner`, `KN.dashboard`). Functions are pure: they return new values and never touch storage.

## Activity types

| Type | Response | Score | Used by |
|---|---|---|---|
| `choice` | option index | 0 or 1 | quizzes in all levels |
| `typed` | text (`kind: number` for numbers) | 0 or 1 | 5e, CM2, Lycée |
| `fill` | list of strings, one per blank | share of blanks right | Lycée, CP |
| `order` | items in the learner's order | share in correct place | CP, Lycée |
| `match` | map left to right | share of pairs right | CP, Lycée |
| `dictation` | text | 1 minus word errors over words | 5e, CM2, CP |
| `open` | self-rating (0, 0.5, 1) or a ticked checklist | rating, or share of criteria ticked | CM2 exercises, Lycée, 5e |
| `trace`, `say`, `numline`, `clock`, `pay`, `arrows` | `{ result: 0..1 }` from the screen | as reported | CP (extension) |

Extension types keep CP's special screens. Their rendering stays in the level for now; only the data shape (`params`) and the result are shared. They move into the engine when CP migrates.

## Marking rules

`marking.mark(activity, response)` returns `{ correct, score, expected }` (plus `errors` for dictation, `pending` for extension types awaiting a result).

Numbers (`kind: number`) are read as pupils write them: spaces and decimal comma, the unicode minus, a leading label such as `x=`, and fractions `a/b`; the default tolerance is relative 1e-6 (CM2 rule). A test compares this with the original CM2 rule on 941 probes.

Text matching reproduces Cap 5e exactly: trim, lower case, curly apostrophes to straight, collapsed spaces, trailing full stops or exclamation marks removed, decimal comma read as a point. Accents matter by default. An activity can set `accents: "loose"` to ignore them. A test checks 1 500+ answer variants against the legacy app.

## Learner record

One record per child, keyed by skill id: `{ v, id, name, level, skills, points, badges, time, journal, updatedAt, rev }`. Each skill state holds `score` (0 to 100), `attempts`, `correct`, `box` (1 to 5), `due`, `last`, `reviewDays` and `items` (missed exercises waiting for a retry).

Rules (defaults, overridable per level in `engine`):

- Score: first attempt sets it; later attempts move it by 30% of the gap (`alpha` 0.3).
- Spaced repetition: five boxes at 1, 3, 7, 14 and 30 days. A miss returns to box 1 and is due after 2 days (`lapseDays`, the Cap 5e rule). A missed exercise returns on its own after the same delay.
- Status: `locked` (a prerequisite scores under 60 and the skill is not started), `new`, `due`, `mastered` (score 80 or more and two review days in box 3 or higher, the CP rule), `learning`.
- Points: result times 10 times difficulty.
- Merge of two copies: newest skill state wins, review days are combined, points and time keep the higher value, badges are combined.

These numbers are technical defaults taken from the existing apps. They are meant to be tuned with real pupils.

## Parent and teacher summary

`dashboard.summarise(record, skills)` returns mastery and due counts per subject, the last seven days of study time, the current streak, three strengths and three skills needing work. It contains the learner's name and level, nothing else personal.
