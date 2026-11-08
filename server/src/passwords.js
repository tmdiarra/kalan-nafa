'use strict';
/* Password hashing and policy.
   - Argon2id (node:crypto, Node ≥ 24.7) with the OWASP 2025 baseline: m = 19 MiB, t = 2, p = 1, 32-byte tag, 16-byte salt.
   - Hashes are stored as PHC strings ($argon2id$v=19$m=…,t=…,p=…$salt$hash) so parameters can be raised later:
     needsRehash() tells the login code to re-hash transparently with the current parameters.
   - Optional pepper (KN_PEPPER, kept out of the database) passed as the Argon2 secret.
   - Policy (NIST SP 800-63B): length 8 to 128 (12 for administrators), any character, no composition rules,
     refuse common passwords and passwords that contain the username. Strength feedback is for the user, not a gate. */
const crypto = require('node:crypto');

const PARAMS = { memory: 19456, passes: 2, parallelism: 1, tagLength: 32 };
const b64 = (buf) => buf.toString('base64').replace(/=+$/, '');
const unb64 = (s) => Buffer.from(s, 'base64');

function argon2(message, nonce, p, secret) {
  return new Promise((resolve, reject) => {
    const opts = { message, nonce, parallelism: p.parallelism, tagLength: p.tagLength, memory: p.memory, passes: p.passes };
    if (secret) opts.secret = secret;
    crypto.argon2('argon2id', opts, (err, key) => (err ? reject(err) : resolve(Buffer.from(key))));
  });
}

const norm = (pw) => String(pw).normalize('NFKC');

function createHasher(pepper) {
  const secret = pepper ? Buffer.from(String(pepper), 'utf8') : null;
  async function hash(password) {
    const salt = crypto.randomBytes(16);
    const tag = await argon2(Buffer.from(norm(password), 'utf8'), salt, PARAMS, secret);
    return `$argon2id$v=19$m=${PARAMS.memory},t=${PARAMS.passes},p=${PARAMS.parallelism}$${b64(salt)}$${b64(tag)}`;
  }
  function parse(phc) {
    const m = /^\$argon2id\$v=19\$m=(\d+),t=(\d+),p=(\d+)\$([A-Za-z0-9+/]+)\$([A-Za-z0-9+/]+)$/.exec(phc || '');
    if (!m) return null;
    return { memory: +m[1], passes: +m[2], parallelism: +m[3], salt: unb64(m[4]), tag: unb64(m[5]) };
  }
  async function verify(phc, password) {
    const p = parse(phc);
    if (!p) return false;
    const tag = await argon2(Buffer.from(norm(password), 'utf8'), p.salt, { ...p, tagLength: p.tag.length }, secret);
    return tag.length === p.tag.length && crypto.timingSafeEqual(tag, p.tag);
  }
  function needsRehash(phc) {
    const p = parse(phc);
    return !p || p.memory < PARAMS.memory || p.passes < PARAMS.passes || p.tag.length !== PARAMS.tagLength;
  }
  /* Used when the username does not exist, so a failed login always costs one hash (no user enumeration by timing). */
  let dummy = null;
  async function burn(password) { dummy = dummy || (await hash('kalan-nafa-dummy')); await verify(dummy, password); }
  return { hash, verify, needsRehash, burn, PARAMS };
}

/* A short list of the most common passwords (and French ones). Extend server/data/common-passwords.txt to add more. */
const COMMON = new Set(`123456 123456789 12345678 password azerty azertyuiop qwerty qwertyuiop 111111 1234567 123123 000000
abc123 password1 iloveyou 1234567890 motdepasse soleil doudou loulou chouchou marseille bonjour 123321 654321 666666 696969
football monkey dragon sunshine princess letmein welcome admin admin123 coucou nicolas camille jetaime chocolat 112233
azerty123 qwerty123 bienvenue liverpool arsenal pokemon minecraft fortnite superman batman 12341234 11111111 00000000
aaaaaaaa abcdefgh abcd1234 password123 motdepasse1 kalannafa ecole2026 maitresse maman123 papa1234 123abc`.split(/\s+/));
try {
  const extra = require('node:fs').readFileSync(require('node:path').join(__dirname, '../data/common-passwords.txt'), 'utf8');
  extra.split(/\r?\n/).forEach((w) => { if (w.trim()) COMMON.add(w.trim().toLowerCase()); });
} catch (e) { /* optional file */ }

/* Returns null when the password is acceptable, otherwise a French message for the user. */
function checkPolicy(password, o = {}) {
  const pw = norm(password || '');
  const len = [...pw].length, min = o.role === 'admin' ? 12 : 8;
  if (len < min) return `Le mot de passe doit contenir au moins ${min} caractères.`;
  if (len > 128) return 'Le mot de passe ne doit pas dépasser 128 caractères.';
  const low = pw.toLowerCase();
  if (COMMON.has(low) || /^(.)\1+$/.test(pw) || /^(0123456789|1234567890|abcdefghij)/.test(low)) return 'Ce mot de passe est trop courant : choisis-en un autre (une petite phrase marche très bien).';
  if (o.username && o.username.length >= 3 && low.includes(String(o.username).toLowerCase())) return 'Le mot de passe ne doit pas contenir l’identifiant.';
  return null;
}

/* Rough strength score 0..4 for the meter (length and variety; phrases score well). */
function strength(password) {
  const pw = norm(password || ''), len = [...pw].length;
  let classes = 0; [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].forEach((r) => { if (r.test(pw)) classes++; });
  const words = pw.split(/[\s\-_.]+/).filter((w) => w.length >= 3).length;
  let s = len >= 8 ? 1 : 0; if (len >= 12) s++; if (len >= 16 || words >= 3) s++; if (classes >= 3) s++;
  if (COMMON.has(pw.toLowerCase())) s = 0;
  return Math.min(4, s);
}

/* Easy-to-type passphrase for young pupils created by a parent or teacher: three French words and two digits
   (about 2^32 combinations; online guessing is stopped by rate limiting and lockout). */
const WORDS = `lion tigre zebre girafe panda koala renard loup ours lapin chat chien cheval poney vache mouton cochon poule canard
hibou aigle merle pigeon dauphin baleine requin tortue grenouille abeille papillon fourmi coccinelle escargot crabe pieuvre
pomme poire banane cerise fraise orange citron mangue melon raisin prune kiwi ananas tomate carotte radis navet chou salade
soleil lune etoile nuage pluie neige orage vent arc ciel mer plage sable vague riviere lac montagne colline foret arbre fleur
rose tulipe herbe feuille branche racine graine caillou rocher volcan desert ile pont tour chateau maison cabane jardin
rouge bleu vert jaune violet blanc noir gris marron dore argent rapide calme joyeux malin doux fort petit grand rond
velo train bateau avion fusee camion tracteur ballon tambour flute guitare piano violon trompette livre crayon gomme stylo
cartable cahier regle compas craie tableau lampe bougie cle porte fenetre chaise table lit tapis coussin couverture
gateau tarte crepe biscuit bonbon chocolat miel confiture pain fromage beurre lait soupe riz pates frite pizza glace
robot dragon fee lutin geant pirate sorcier chevalier princesse roi reine prince clown magicien astronaute pompier
musique danse dessin peinture lecture voyage course saut jeu puzzle cirque fete cadeau surprise sourire rire chanson
nord sud est ouest matin midi soir nuit hiver printemps ete automne lundi samedi dimanche janvier juillet aout octobre
cristal plume perle bijou tresor coffre carte boussole lanterne tente feu bois corde echelle panier seau pelle rateau
nid oeuf aile bec patte queue museau griffe corne coquille ecaille fourrure plume duvet sabot criniere moustache`.split(/\s+/).filter(Boolean);
function passphrase() {
  const pick = () => WORDS[crypto.randomInt(WORDS.length)];
  return `${pick()}-${pick()}-${pick()}${crypto.randomInt(10, 100)}`;
}

module.exports = { createHasher, checkPolicy, strength, passphrase, PARAMS };
