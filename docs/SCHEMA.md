# Content schema and level configuration (v1)

The contract is `platform/schema/kn.schema.json`. `platform/schema/validate.js` checks data against it with no dependencies:

```js
const S = require('./platform/schema');
S.validate(activity, 'Activity')   // { ok, errors: ['$.options: needs at least 2 items'] }
```

## Hierarchy

Level, subject, skill, lesson, activity, plan. A level is the folder `content/<level>/` with five files.

| File | Holds | Schema |
|---|---|---|
| `level.json` | Level configuration | `LevelConfig` |
| `skills.json` | Skills with stable ids and official programme mapping | `Skill` |
| `lessons.json` | Lessons, each attached to one skill | `Lesson` |
| `activities.json` | Exercises of every type, each attached to one skill | `Activity` |
| `plan.json` | Day-by-day plan built from lessons and activities | `Plan` |

## Identifiers

- Skill: `<level>.<subject>.<slug>`, for example `5e.ma.fractions`. Lower case, no accents.
- Lesson and activity: `<level>.<slug>`, for example `5e.d03-fr`, `5e.fr-01`.
- Ids are permanent. Progress is keyed by skill id. To change a skill, add a new id and retire the old one; never rename.
- The `legacy` field keeps the id used by the original app, so imports and audits stay possible.

## Official programme mapping

Each skill has `official: { cycle, status, domain?, expectation?, source?, note? }`.

- `unmapped`: label comes from a legacy app. This is the state of every skill today.
- `mapped`: someone has filled `domain`, `expectation` and `source` from the Bulletin officiel.
- `reviewed`: a teacher has checked the mapping.

Nothing in the code invents programme references. A level cannot move from `review` to `published` until its skills are `reviewed` (to be enforced in the publish check, see MIGRATION.md).

## Level configuration

```json
{ "id": "5e", "label": "5e", "cycle": 4, "mode": "plan", "theme": "ado", "locale": "fr", "audio": true,
  "subjects": [{ "id": "fr", "name": "Français", "coeff": 3 }],
  "activities": ["typed", "choice", "dictation", "open"], "tools": ["journal", "dictation"],
  "scoring": { "scale": 20, "exerciseWeight": 0.6, "quizWeight": 0.4, "levelWeights": [1, 2, 3] },
  "parent": { "view": "pin-report", "pin": true }, "engine": { "lapseDays": 2 }, "status": "review" }
```

- `mode`: `quests` (cycle 2), `plan` (cycles 3 and 4, 14-day plans), `programme` (Lycée courses).
- `theme`: `explorer`, `junior`, `ado`, `lycee`. Age-specific look is a theme, not a fork.
- `activities`: the activity types this level may use. Content tests fail if a level uses another type.
- `engine`: optional overrides of learner-engine defaults (`alpha`, `lapseDays`, `unlockScore`, `masteredScore`).
- `status`: `draft`, `review`, `published`.
- `transversal`: optional extra pseudo-subject for cross-subject quizzes (5e uses it for the daily transversal quiz). Subjects may also carry `light`, `targetMin` and `weekendMin` (daily minutes, weekday and weekend).
- Plan days carry `code` (the level's own label, for example `EVAL1`), `kind` (`diagnostic`, `revision`, `weekend`, `evaluation`) and the task order.
- Activities may carry `title` (short label) and `hint`. `open` activities need no `criteria`: without them they are self-rated (CM2 exercises); with them they are a checklist (evaluation writing tasks). `dictation` activities may carry `segments` (the phrases read one at a time).
- Plan tasks hold `activities` (exercises) and optionally `quiz` (a separate short check). Plan day kinds: `lesson`, `diagnostic`, `revision`, `weekend`, `evaluation`.
- Lesson blocks of kind `html`, `memo` and `experiment` hold trusted authored HTML that screens render as is. Never put learner-written text in them.

## Adding a level

1. Create `content/<id>/` with the five files. Start from `content/5e/` as a model.
2. Run `node tests/run-all.js`. Fix every schema and reference error.
3. Add the level to `platform/levels.json` and set it to `ready` when its status is `published`.
