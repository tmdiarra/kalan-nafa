# Services

Levels reach the outside world only through these four services (`platform/services/`). Each has a small interface and a tested local implementation.

| Service | Interface | Implemented now |
|---|---|---|
| Storage | `get`, `set`, `remove`, `keys` (async, JSON values) | memory store; local store with in-memory fallback when `localStorage` is blocked |
| Sync | `load(id)`, `save(record)`, `flush()`, `status()`; remote is `{ pull, push }` | local-first engine with consent gate and merge; memory remote for tests. **No Firebase remote yet** |
| Accounts | parent account, child profiles, PIN, consent, erasure | local implementation (local mode). Server accounts: `platform/services/auth.js` (`KN.auth`) and `server/`, see docs/ACCOUNTS.md |
| Audio | `speak(text, opts)`, `stop()`; plug-in `clipFor` for recorded clips | clip, then device voice, then none |
| Level record | `KN.record.create({ level, nick })` then `init()`, `attempt(skillId, result, opts)`, `time(minutes)`; used by 5e and CM2 | done (local only) |
| Parent dashboard | `dashboard.summarise` in the engine | done |

## Privacy rules built into the code

- Nothing leaves the device unless the parent has consented (`setConsent(true)`) and a remote is configured.
- `removeChild` deletes the child's local record. The Firebase remote must also delete the cloud copy and the summary document (to implement with the remote).
- The PIN is stored as a salted SHA-256 hash, locks for one minute after five misses, and is a deterrent only.
- Teacher and parent permissions are enforced by Firestore rules, not by the client.

## Firestore (draft)

`platform/services/firestore.rules.draft` defines `accounts/{uid}/children/{cid}` (owner only), `summaries/{cid}` (owner writes, listed teachers read), `classes` and `classPublic`. Teacher status is a custom claim set by an administrator. **The draft is untested.** Test every path in the Firebase emulator, choose an EU region, and review it before any pilot family signs in. Replace the current `firestore.rules` only after that.

## Still to do

1. Firebase remote (`pull`, `push`, delete) and Firebase Auth sign-in for the parent.
2. A consent screen in French (what is stored, where, who can see it, how to delete).
3. Class codes and teacher linking.
4. Audio: adapt CP's `voicekey` and pack loader as `clipFor`.
