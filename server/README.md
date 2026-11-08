# Kalan Nafa account server

The server handles user accounts for pupils, parents, teachers and administrators: sessions, the permission rules, progress synchronisation and administration. It runs on Node ≥ 24.7 and has no npm dependencies: it uses `node:http`, `node:sqlite` and `node:crypto` (Argon2id).

- `src/index.js`: configuration, session resolution, first-administrator bootstrap, start-up.
- `src/api.js`: all `/api/v1` routes.
- `src/policy.js`: the authorisation rules. They are deny-by-default and combine roles with relationships.
- `src/security.js`: tokens, sessions, rate limiting, lockout and the audit log.
- `src/passwords.js`: Argon2id hashing (PHC format, pepper), the NIST password policy and passphrases.
- `src/db.js`: the SQLite schema and versioned migrations.
- `src/http.js`: router, JSON bodies, cookies, CSRF checks and security headers.
- `bin/kn-admin.js`: console administration (create an administrator, reset a password, approve a teacher).
- `Dockerfile`: the `accounts` service in `docker-compose.yml`.

Design, security model and API reference: [`docs/ACCOUNTS.md`](../docs/ACCOUNTS.md). Tests: `node tests/accounts.test.js`.
