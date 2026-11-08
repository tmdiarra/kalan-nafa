#!/usr/bin/env node
'use strict';
/* Administration from the server console (no web access needed):
     node server/bin/kn-admin.js create-admin <username>      asks for the password (or KN_ADMIN_PASSWORD)
     node server/bin/kn-admin.js reset-password <username>    prints a temporary password, to change at next login
     node server/bin/kn-admin.js approve-teacher <username>
     node server/bin/kn-admin.js list-admins
   In Docker: docker compose exec accounts node server/bin/kn-admin.js create-admin direction
   Uses KN_DB and KN_PEPPER like the server (the pepper must be the same, or passwords will not verify). */
process.removeAllListeners('warning');
const path = require('node:path');
const readline = require('node:readline');
const { open } = require('../src/db.js');
const { createHasher, checkPolicy, passphrase } = require('../src/passwords.js');
const { pid, createAudit, code } = require('../src/security.js');

function ask(q, hidden) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (hidden) rl._writeToOutput = (s) => { if (s.includes(q)) process.stdout.write(s); };
    rl.question(q, (a) => { rl.close(); if (hidden) process.stdout.write('\n'); resolve(a); });
  });
}

(async () => {
  const [cmd, name] = process.argv.slice(2);
  const db = open(process.env.KN_DB || path.join(__dirname, '../data/kalan-nafa.db'));
  const hasher = createHasher(process.env.KN_PEPPER), audit = createAudit(db), now = Date.now();
  const user = name ? db.prepare('SELECT * FROM users WHERE username = ?').get(name.toLowerCase()) : null;
  if (cmd === 'create-admin' && name) {
    if (user) throw new Error('this username exists already');
    const pw = process.env.KN_ADMIN_PASSWORD || await ask('Mot de passe (12 caractères au moins) : ', true);
    const err = checkPolicy(pw, { username: name, role: 'admin' }); if (err) throw new Error(err);
    db.prepare(`INSERT INTO users (pid, username, display_name, role, status, password_hash, must_change, password_changed_at, created_at)
                VALUES (?, ?, 'Administrateur', 'admin', 'active', ?, 0, ?, ?)`).run(pid('u'), name.toLowerCase(), await hasher.hash(pw), now, now);
    audit.log('admin.cli-create', { detail: { username: name } });
    console.log('Administrateur créé :', name);
  } else if (cmd === 'reset-password' && user) {
    const pw = passphrase() + '-' + code(4).toLowerCase();
    db.prepare('UPDATE users SET password_hash = ?, must_change = 1, failed_count = 0, locked_until = 0, password_changed_at = ? WHERE id = ?').run(await hasher.hash(pw), now, user.id);
    db.prepare('DELETE FROM sessions WHERE user_id = ?').run(user.id);
    audit.log('admin.cli-reset', { target: user.id });
    console.log('Mot de passe temporaire pour', user.username, ':', pw, '(à changer à la prochaine connexion)');
  } else if (cmd === 'approve-teacher' && user && user.role === 'teacher') {
    db.prepare("UPDATE users SET status = 'active' WHERE id = ?").run(user.id);
    audit.log('admin.cli-approve', { target: user.id });
    console.log('Enseignant validé :', user.username);
  } else if (cmd === 'list-admins') {
    db.prepare("SELECT username, status, created_at FROM users WHERE role = 'admin'").all().forEach((u) => console.log(u.username, u.status, new Date(u.created_at).toISOString()));
  } else {
    console.log('Usage: kn-admin.js create-admin <username> | reset-password <username> | approve-teacher <username> | list-admins');
    process.exitCode = name && !user && cmd !== 'create-admin' ? 1 : 0;
    if (name && !user && cmd !== 'create-admin') console.error('Utilisateur inconnu :', name);
  }
  db.close();
})().catch((e) => { console.error('Erreur :', e.message); process.exit(1); });
