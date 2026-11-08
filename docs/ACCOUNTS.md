# User accounts: pupils, parents, teachers, administrators

Kalan Nafa has real user accounts, served by the account server in `server/`. It is a Node 24 service with **no dependencies**: it uses `node:http`, `node:sqlite` and `node:crypto`. In Docker it runs next to nginx, which proxies `/api/` to it. Without the server (GitHub Pages, `file://`, offline), every page keeps working in local mode, as before.

## 1. Roles and how each account is created

| Role | How the account is created | Status at creation | What the role can do |
| --- | --- | --- | --- |
| **Pupil** (`student`) | Signs up alone; or is created by a parent; or is created by a teacher (class lists) | Active | Learns. Their progress follows them from device to device. Creates a code so a parent can follow them. Joins a class with the class code. |
| **Parent** (`parent`) | Signs up alone | Active | Creates accounts for their children (up to 12). Links a child who already has an account, using the child's code. Follows each child's progress. Resets a child's password. Stops following a child, or deletes an account they created. |
| **Teacher** (`teacher`) | Signs up alone | **Pending** until an administrator approves | Creates classes and a join code. Creates pupil accounts from a list of names, with printable login cards. Follows the class's progress. Resets the password only of pupils they created. |
| **Administrator** (`admin`) | Never by sign-up. Created from the server (`KN_ADMIN_*` at start-up, or `kn-admin.js create-admin`) | Active | Approves teachers. Changes roles. Disables and re-enables accounts. Resets passwords (the user must change them at the next login). Reads the security log and statistics. |

Usernames are 3 to 32 characters: unaccented letters, digits, `.`, `_` and `-`. They are not case-sensitive. The account never needs an e-mail address or a full name: this is data minimisation, which matters for children.

## 2. Authorisation engine (`server/src/policy.js`)

**Deny by default.** Every route asks `can(user, action, target)`. Every rule lives in that single file. Access combines the role with relationships:

- `guardian(a, s)`: `a` is a parent linked to pupil `s`. The link comes either from creating the account or from the pupil's own link code (the pupil's consent).
- `teaches(a, s)`: `a` is the approved teacher of a class that `s` belongs to.
- `creator(a, s)`: `a` created the account of `s`.

| Action | Allowed for |
| --- | --- |
| Read a pupil's progress | the pupil, their parents, their teachers, administrators |
| Write progress | the pupil only |
| Reset a pupil's password | their parents; the teacher **who created** the account; administrators |
| Delete a pupil's account | the parent **who created** it; administrators |
| Manage a class | its teacher (approved); administrators |
| Delete your own account | everyone except a managed pupil (the adult who created it decides) |

Two consequences matter for safety:

- A teacher cannot take over a self-registered or parent-created account from a class list.
- A parent can only follow a pupil who gave them a code, or whom they created.

When access is refused on a resource, the server answers **404**, so it never confirms that the resource exists.

## 3. Security measures

**Passwords**
- Hashed with **Argon2id**, using the OWASP baseline (m = 19 MiB, t = 2, p = 1).
- Stored as PHC strings, so they are re-hashed transparently if the parameters are raised later.
- An optional **pepper** (`KN_PEPPER`) is kept out of the database.

**Password policy (NIST SP 800-63B)**
- Length 8 to 128 characters (12 or more for administrators).
- Every character is accepted, including spaces and accents.
- No composition rules; passphrases are encouraged.
- Common passwords and passwords that contain the username are refused.
- A strength meter guides the user.

**Pupils created by an adult**
- They get a passphrase that is easy to type, such as `girafe-sourire-corne33` (about 2^32 combinations).
- Online guessing is stopped by rate limiting and lockout.
- Showing a passphrase on screen is safe: it is displayed only once, on the printable login card.

**Login**
- Unknown user and wrong password get the same message, and the same timing (a dummy hash is computed).
- Per-account rate limiting, plus a progressive lockout: 1, 2, 4… minutes, up to 15.
- Per-IP limits are set high enough for a whole class behind a school's single IP address.

**Sessions**
- A 256-bit random token in an `HttpOnly`, `SameSite=Strict` cookie. Over HTTPS the cookie is `Secure` and uses the `__Host-` prefix.
- Only the SHA-256 of the token is stored.
- A new token is issued at every login (no session fixation).
- Idle and absolute lifetimes depend on the role:
  - administrators: 30 minutes idle, 12 hours absolute;
  - teachers: 7 days idle, 30 days absolute;
  - parents and pupils: 14 days idle, 60 days absolute.
- Each user can list their devices and sign them out.
- Changing the password signs out every other device.
- Disabling an account or changing its role signs it out everywhere.

**CSRF and headers**
- Every state-changing request needs the `X-KN-CSRF: 1` header. No CORS is ever granted.
- The `Origin` header is checked, and JSON is required.
- Headers: `Cache-Control: no-store`, `nosniff`, `CSP default-src 'none'`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`.

**Forgotten password, with no e-mail**
- Self-registered users get **8 single-use recovery codes**, stored hashed.
- A managed pupil's password is reset by their adult.
- A temporary password set by an administrator forces a change at the next login.

**Audit log**
- Records sign-up, logins, failures, lockouts, resets, role changes, links, deletions and more.
- IP addresses are hashed, and entries are deleted after one year.

**Storage**
- SQLite in WAL mode, with foreign keys on.
- Every query is a prepared statement.
- Users only ever see random public ids, never the internal ones.

## 4. GDPR

- **Access and portability:** "Exporter mes données" downloads a JSON file with the profile, progress, links, devices and security log.
- **Erasure:** "Supprimer mon compte" asks for the password and shows what will happen first.
  - Deleting a parent or teacher also deletes the pupils they created and that no other adult follows.
  - Pupils who are still followed keep their account.
- **Minimisation:**
  - No e-mail, no birth date, no full name required.
  - Progress holds only skill scores and minutes.
  - IP addresses are hashed in the log.
- **Children:** sign-up is open to every role, as the project owner decided.
  - In France, consent for processing the data of a child under 15 must come from a parent (French data protection act, article 45).
  - Before a public launch, add a parental-consent step for young self-registered pupils, or keep pupil accounts to those created by parents and teachers.

## 5. Progress synchronisation

- When a pupil signs in on `compte/`, their account becomes the active profile on the device. The server copy of their learner record is then merged with the local one (`learner.merge`).
- Every level page then writes to that profile, as before.
- The bridge injected into every page (`platform/shared/kn-bridge.js`) sends the record to `PUT /api/v1/progress` when the page is hidden or closed, and every 3 minutes.
- The server merges again, so work done on two devices is never lost.
- Parents and teachers see a summary: skills worked on, skills mastered, minutes this week, last activity and skills to review.

## 6. Running it

```bash
# Docker (recommended): nginx + account server, database in the "kn-accounts" volume
cp .env.example .env        # then edit: KN_PEPPER, KN_ADMIN_USERNAME, KN_ADMIN_PASSWORD
docker compose up --build -d
open http://localhost:8088/compte/

# Development without Docker
KN_DB=./server/data/dev.db KN_ADMIN_USERNAME=direction KN_ADMIN_PASSWORD='…' node server/src/index.js
node tests/accounts.test.js
```

Server administration from the console:

```bash
docker compose exec accounts node server/bin/kn-admin.js create-admin <username>
docker compose exec accounts node server/bin/kn-admin.js reset-password <username>
docker compose exec accounts node server/bin/kn-admin.js approve-teacher <username>
```

**In production**
- Serve the site over **HTTPS**, with a reverse proxy or certificates in front of nginx. Cookies then become `Secure` automatically (`X-Forwarded-Proto`).
- Back up the `kn-accounts` volume.
- Keep `KN_PEPPER` safe: if it is lost or changed, no password verifies any more, and every user must reset theirs.

## 7. API reference (`/api/v1`)

Unless noted, every route returns JSON and needs a session. State-changing requests need the `X-KN-CSRF: 1` header.

| Method and path | Purpose |
| --- | --- |
| `GET /health`, `GET /auth/policy` | Server status; username and password rules (no session needed) |
| `POST /auth/signup` `{role, username, password, displayName, level?}` | Create an account (pupil, parent or teacher) and return the recovery codes |
| `POST /auth/login`, `POST /auth/logout`, `POST /auth/recover` | Sign in, sign out, reset with a recovery code |
| `GET /me`, `PATCH /me`, `DELETE /me`, `GET /me/export`, `GET /me/delete-preview` | Own profile, edit, erasure, export |
| `POST /me/password`, `POST /me/recovery-codes`, `GET /me/sessions`, `DELETE /me/sessions/:pid`, `POST /me/sessions/revoke-others` | Password, recovery codes, devices |
| `GET /progress`, `PUT /progress` | The pupil's learner record (merged) |
| `GET /students/:pid/progress`, `PATCH /students/:pid`, `POST /students/:pid/password` | Read a pupil's progress, edit or reset the pupil (per the policy) |
| `POST /me/link-code` | Pupil: create a code for a parent (valid 48 hours, single use) |
| `GET /guardian/students`, `POST /guardian/students`, `POST /guardian/link`, `DELETE /guardian/students/:pid[?mode=delete]` | Parent: list, create or link a child; stop following or delete |
| `GET/POST /classes`, `GET/PATCH/DELETE /classes/:pid`, `POST /classes/:pid/code`, `POST /classes/:pid/students`, `DELETE /classes/:pid/students/:sid`, `POST /classes/join`, `DELETE /me/classes/:pid` | Classes, join codes, bulk creation of pupil accounts |
| `GET /admin/stats`, `GET /admin/users`, `PATCH /admin/users/:pid`, `POST /admin/users/:pid/password`, `GET /admin/audit` | Administration |

## 8. Possible next steps

- Passkeys (WebAuthn) for adults: phishing-resistant sign-in, with no password at all.
- A parental-consent workflow for self-registered pupils under 15.
- A shared rate-limit store (if the server ever runs on several instances).
- An administrator's TOTP second factor.
