'use strict';
/* SQLite storage (node:sqlite, built into Node 24): one file, WAL mode, foreign keys on, versioned migrations
   (PRAGMA user_version). Every query is a prepared statement with bound parameters: no string concatenation of input.
   Users never see internal integer ids: the API uses random public ids (pid). */
const { DatabaseSync } = require('node:sqlite');

const MIGRATIONS = [
  /* 1: initial schema */
  `CREATE TABLE users (
     id INTEGER PRIMARY KEY,
     pid TEXT NOT NULL UNIQUE,
     username TEXT NOT NULL UNIQUE COLLATE NOCASE,
     display_name TEXT NOT NULL,
     role TEXT NOT NULL CHECK (role IN ('student','parent','teacher','admin')),
     status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','pending','disabled')),
     password_hash TEXT NOT NULL,
     must_change INTEGER NOT NULL DEFAULT 0,
     level TEXT,
     created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
     failed_count INTEGER NOT NULL DEFAULT 0,
     locked_until INTEGER NOT NULL DEFAULT 0,
     password_changed_at INTEGER NOT NULL,
     created_at INTEGER NOT NULL,
     last_login_at INTEGER
   );
   CREATE TABLE sessions (
     id_hash TEXT PRIMARY KEY,
     pid TEXT NOT NULL UNIQUE,
     user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     created_at INTEGER NOT NULL,
     last_seen_at INTEGER NOT NULL,
     expires_at INTEGER NOT NULL,
     user_agent TEXT
   );
   CREATE INDEX sessions_user ON sessions(user_id);
   CREATE TABLE guardians (
     guardian_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     student_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     created_at INTEGER NOT NULL,
     PRIMARY KEY (guardian_id, student_id)
   );
   CREATE INDEX guardians_student ON guardians(student_id);
   CREATE TABLE classes (
     id INTEGER PRIMARY KEY,
     pid TEXT NOT NULL UNIQUE,
     teacher_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     name TEXT NOT NULL,
     level TEXT,
     join_code TEXT NOT NULL UNIQUE,
     created_at INTEGER NOT NULL
   );
   CREATE TABLE class_members (
     class_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
     student_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     joined_at INTEGER NOT NULL,
     PRIMARY KEY (class_id, student_id)
   );
   CREATE INDEX class_members_student ON class_members(student_id);
   CREATE TABLE link_codes (
     code_hash TEXT PRIMARY KEY,
     student_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     expires_at INTEGER NOT NULL
   );
   CREATE TABLE recovery_codes (
     user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     code_hash TEXT NOT NULL,
     used_at INTEGER,
     PRIMARY KEY (user_id, code_hash)
   );
   CREATE TABLE progress (
     student_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
     record TEXT NOT NULL,
     updated_at INTEGER NOT NULL
   );
   CREATE TABLE audit (
     id INTEGER PRIMARY KEY,
     ts INTEGER NOT NULL,
     actor_id INTEGER,
     action TEXT NOT NULL,
     target_id INTEGER,
     ip TEXT,
     detail TEXT
   );
   CREATE INDEX audit_ts ON audit(ts);`
];

function open(file) {
  const db = new DatabaseSync(file || ':memory:');
  db.exec('PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;');
  if (file && file !== ':memory:') db.exec('PRAGMA journal_mode = WAL; PRAGMA synchronous = NORMAL;');
  const version = db.prepare('PRAGMA user_version').get().user_version;
  for (let v = version; v < MIGRATIONS.length; v++) {
    db.exec('BEGIN');
    try { db.exec(MIGRATIONS[v]); db.exec(`PRAGMA user_version = ${v + 1}`); db.exec('COMMIT'); }
    catch (e) { db.exec('ROLLBACK'); throw e; }
  }
  /* small helper: run fn inside a transaction */
  db.tx = (fn) => { db.exec('BEGIN'); try { const r = fn(); db.exec('COMMIT'); return r; } catch (e) { db.exec('ROLLBACK'); throw e; } };
  return db;
}

module.exports = { open, SCHEMA_VERSION: MIGRATIONS.length };
