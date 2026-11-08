# Kalan Nafa: decision summary (approved 5 November 2026)

## Decided by you
| Topic | Decision |
|---|---|
| Launch audience | Family plus a pilot class |
| Accounts | Server accounts (2026-11): pupils, parents, teachers, administrators with username and password; parents and teachers create and follow pupils; teacher accounts approved by an administrator. Self-hosted Node server (SQLite, Argon2id) instead of Firebase, so the data stays with the school or family and no paid plan is needed. Local mode (device profiles with PIN) remains when no server is present. See docs/ACCOUNTS.md |
| Level content | Full-year skill map per level; 14-day workbooks become plans generated from skills |
| Location | French families abroad and France; GDPR as standard; EU data region; check POPIA for South African users |
| Existing data | None to keep; old storage keys are retired |
| Skill IDs | Own stable IDs, each mapped to an official programme domain and end-of-year expectation |
| Content plan | Engine first; then one skill map per level, drafted by Claude and reviewed by a teacher |

## Technical defaults (confirm or change)
- Plain JavaScript modules, no framework; PWA with offline cache; Firebase Auth, Firestore and Hosting (EU region).
- Local storage is the first copy; cloud sync starts only after parent sign-in and consent.
- One learner record per child, keyed by skill ID. Parent PIN is a deterrent; roles are enforced in Firestore rules.
- Modes kept: quests (cycle 2), 14-day plan (cycles 3 and 4), course and programme (Lycée).
- Migration order: 5e pilot, then CM2, Lycée, CP. Every step keeps tests green and can be reverted.
- Level order after current four: 6e, 3e, CE1, CE2, CM1, 4e.

## Risks
1. Skill mapping: current content (5e competencies, CP nodes, Lycée notions) must be mapped by hand to shared IDs. Wrong mappings give wrong progress.
2. Consent for minors: sync, teacher links and data deletion need a clear parent flow before the pilot class joins.
3. Content accuracy: drafted content and the full-year maps need teacher review; Lycée lists of set works are flagged unverified.
4. Synthetic voice for CP is unchecked by a French speaker.
5. Several globals in CP and CM2 must become modules before the engine can be shared.

## Deliverables on approval
Content schema and validator; learner record; activity-type library; level configuration format; service interfaces; migration plan; updated docs and a schema-validation test suite.
