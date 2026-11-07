# Roadmap

**Phase 1 (done):** single repository, hub, one build, integrity checks, smoke test.

**Phase 2: platform.** Design tokens; storage adapter; Firebase auth for all levels; unified parent view; PWA (service worker, offline cache, install).

**Phase 3: shared engine.** Extract exercise types, marking and spaced repetition; one content schema; validators for all levels.

**Phase 4: missing levels.** CE1, CE2, CM1, 6e, 4e, 3e. Priority 6e and 3e (transition years, brevet). Reuse the CM2 day-plan format for holiday workbooks and the 5e format for term revision.

**Quality backlog**
- Fix duplicate `tests/` conventions and run Playwright suites from CP in CI.
- Have a French speaker check the synthesised CP voice.
- Verify curriculum content against the current Bulletin officiel.
- Replace client-side PIN and role selection with server-checked roles.
