/* Kalan Nafa account page (dist/compte/). Screens: sign in, sign up (pupil, parent, teacher), recovery with a backup
   code, forced password change, and one dashboard per role (pupil, parent, teacher, administrator), plus a security
   page (password, devices, backup codes, data export, account deletion). No inline handlers: one delegated listener. */
(function () {
  'use strict';
  var A = KN.auth, $ = function (s) { return document.querySelector(s); };
  var view = $('#view'), nav = $('#nav'), alertBox = $('#alert');
  var state = { me: null, server: null, tab: null, data: {} };
  var LEVELS = [['cp', 'CP'], ['ce1', 'CE1'], ['ce2', 'CE2'], ['cm1', 'CM1'], ['cm2', 'CM2'], ['6e', '6e'], ['5e', '5e'], ['4e', '4e'], ['3e', '3e'], ['2nde', 'Seconde'], ['1re', 'Première'], ['tle', 'Terminale']];
  var ROLE = { student: ['🎒', 'Élève'], parent: ['👪', 'Parent'], teacher: ['🧑‍🏫', 'Enseignant'], admin: ['🛡️', 'Administrateur'] };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function say(msg, kind) { alertBox.innerHTML = msg ? '<p class="msg ' + (kind || 'ok') + '">' + esc(msg) + '</p>' : ''; if (msg) alertBox.scrollIntoView({ block: 'nearest' }); }
  function fail(e) { say(e && e.message || 'Une erreur est survenue.', 'err'); }
  function date(ts) { return ts ? new Date(ts).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'; }
  function dateTime(ts) { return ts ? new Date(ts).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) : '—'; }
  function levelOptions(sel, empty) { return (empty ? '<option value="">' + esc(empty) + '</option>' : '') + LEVELS.map(function (l) { return '<option value="' + l[0] + '"' + (l[0] === sel ? ' selected' : '') + '>' + l[1] + '</option>'; }).join(''); }
  function levelName(l) { var f = LEVELS.filter(function (x) { return x[0] === l; })[0]; return f ? f[1] : '—'; }
  function badge(role, status) { return '<span class="badge ' + role + '">' + ROLE[role][1] + '</span>' + (status && status !== 'active' ? ' <span class="badge ' + status + '">' + (status === 'pending' ? 'en attente' : 'désactivé') + '</span>' : ''); }
  function form(el) { var o = {}; Array.prototype.forEach.call(el.elements, function (i) { if (!i.name) return; if (i.type === 'radio') { if (i.checked) o[i.name] = i.value; } else if (i.type === 'checkbox') o[i.name] = i.checked; else o[i.name] = i.value; }); return o; }
  function busy(el, on) { Array.prototype.forEach.call(el.querySelectorAll('button[type=submit]'), function (b) { b.disabled = on; }); }

  /* Password field with show/hide and a strength meter (advice only; the server applies the real rules). */
  function pwField(name, label, hint, autocomplete) {
    return '<label for="f-' + name + '">' + esc(label) + (hint ? '<span class="hint">' + esc(hint) + '</span>' : '') + '</label>' +
      '<div class="pw"><input id="f-' + name + '" name="' + name + '" type="password" required minlength="8" maxlength="128" autocomplete="' + (autocomplete || 'new-password') + '" data-meter="' + (autocomplete === 'current-password' ? '' : '1') + '">' +
      '<button type="button" class="btn alt sm" data-act="reveal" aria-label="Afficher le mot de passe">Afficher</button></div>' +
      (autocomplete === 'current-password' ? '' : '<div class="meter" aria-hidden="true"><i></i></div><span class="hint" data-meter-text></span>');
  }
  function strength(pw) {
    var len = Array.from(pw || '').length, classes = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter(function (r) { return r.test(pw); }).length;
    var words = (pw || '').split(/[\s\-_.]+/).filter(function (w) { return w.length >= 3; }).length;
    var s = len >= 8 ? 1 : 0; if (len >= 12) s++; if (len >= 16 || words >= 3) s++; if (classes >= 3) s++;
    return Math.min(4, s);
  }

  /* ------------------------------------------------------------------ navigation */
  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }
  function renderNav() {
    var h = location.hash || '#tableau';
    if (!state.me) { nav.innerHTML = '<a href="#connexion"' + (h === '#connexion' ? ' aria-current="page"' : '') + '>Se connecter</a><a href="#inscription"' + (h === '#inscription' ? ' aria-current="page"' : '') + '>Créer un compte</a>'; return; }
    nav.innerHTML = '<a href="#tableau"' + (h === '#tableau' ? ' aria-current="page"' : '') + '>' + ROLE[state.me.user.role][0] + ' ' + esc(state.me.user.displayName) + '</a>' +
      '<a href="#securite"' + (h === '#securite' ? ' aria-current="page"' : '') + '>Sécurité</a><button type="button" data-act="logout">Se déconnecter</button>';
  }
  async function loadMe() {
    try { state.me = await A.me(); A.remember(state.me.user); }
    catch (e) { state.me = null; A.remember(null); if (e.code === 'must_change') state.me = null; }
  }
  async function render() {
    say('');
    var h = location.hash || '';
    if (state.server === false) { view.innerHTML = offline(); renderNav(); return; }
    if (state.me && state.me.user.mustChange) h = '#changer';
    if (!state.me && !/^#(connexion|inscription|secours)$/.test(h)) h = '#connexion';
    if (state.me && /^#(connexion|inscription|secours)?$/.test(h)) h = '#tableau';
    renderNav();
    var screens = { '#connexion': loginView, '#inscription': signupView, '#secours': recoverView, '#changer': mustChangeView, '#tableau': dashboard, '#securite': securityView };
    try { await (screens[h] || dashboard)(); } catch (e) { fail(e); }
    var m = $('#main'); if (m) m.focus({ preventScroll: true });
  }

  function offline() {
    return '<div class="card narrow"><h1>Comptes indisponibles</h1><p>Le serveur de comptes ne répond pas sur cette adresse. Kalan Nafa fonctionne quand même : les progrès sont enregistrés sur cet appareil (espace famille local).</p>' +
      '<p class="muted small">Pour activer les comptes élèves, parents et enseignants, l’établissement ou la famille installe le serveur Kalan Nafa (voir la documentation, docker compose).</p><a class="btn" href="../famille/index.html">Ouvrir l’espace famille local</a></div>';
  }

  /* ------------------------------------------------------------------ sign in, sign up, recovery */
  function loginView() {
    view.innerHTML = '<div class="card narrow"><h1>Se connecter</h1><form data-form="login" novalidate>' +
      '<label for="f-username">Identifiant</label><input id="f-username" name="username" required autocomplete="username" autocapitalize="none" spellcheck="false">' +
      pwField('password', 'Mot de passe', '', 'current-password') +
      '<button class="btn full" type="submit">Se connecter</button></form>' +
      '<p class="small"><a href="#secours">Mot de passe oublié ?</a> · <a href="#inscription">Créer un compte</a></p>' +
      '<p class="muted small">Élève : si un parent ou ton enseignant a créé ton compte, ton identifiant et ton mot de passe sont sur ta carte de connexion.</p></div>';
  }
  function signupView() {
    var roles = [['student', 'Élève', 'J’apprends'], ['parent', 'Parent', 'Je suis mes enfants'], ['teacher', 'Enseignant', 'Je suis ma classe']];
    view.innerHTML = '<div class="card narrow"><h1>Créer un compte</h1><form data-form="signup" novalidate>' +
      '<fieldset style="border:0;padding:0;margin:0"><legend style="font-weight:600">Je suis…</legend><div class="roles">' +
      roles.map(function (r, i) { return '<label class="role"><input type="radio" name="role" value="' + r[0] + '"' + (i === 0 ? ' checked' : '') + '><span aria-hidden="true">' + ROLE[r[0]][0] + '</span><b>' + r[1] + '</b><small>' + r[2] + '</small></label>'; }).join('') +
      '</div></fieldset>' +
      '<label for="f-displayName">Prénom (ou nom affiché)</label><input id="f-displayName" name="displayName" maxlength="60" autocomplete="given-name">' +
      '<label for="f-username">Identifiant<span class="hint">3 à 32 caractères : lettres sans accent, chiffres, point ou tiret. Pas d’adresse e-mail ni de nom complet.</span></label>' +
      '<input id="f-username" name="username" required minlength="3" maxlength="32" autocomplete="username" autocapitalize="none" spellcheck="false" pattern="[a-zA-Z0-9][a-zA-Z0-9._-]{2,31}">' +
      '<div data-student-only><label for="f-level">Ma classe</label><select id="f-level" name="level">' + levelOptions('', 'Choisir…') + '</select></div>' +
      pwField('password', 'Mot de passe', 'Au moins 8 caractères. Le plus simple et le plus sûr : une petite phrase (« la girafe mange des fraises »).') +
      '<p class="muted small" data-teacher-only hidden>Les comptes enseignants sont validés par un administrateur avant de pouvoir créer des classes.</p>' +
      '<button class="btn full" type="submit">Créer mon compte</button></form>' +
      '<p class="small">Déjà un compte ? <a href="#connexion">Se connecter</a></p></div>';
  }
  function recoverView() {
    view.innerHTML = '<div class="card narrow"><h1>Mot de passe oublié</h1>' +
      '<p class="small">Utilise un de tes <b>codes de secours</b> (donnés à la création du compte). Un élève dont le compte a été créé par un parent ou un enseignant leur demande un nouveau mot de passe.</p>' +
      '<form data-form="recover" novalidate><label for="f-username">Identifiant</label><input id="f-username" name="username" required autocomplete="username" autocapitalize="none">' +
      '<label for="f-code">Code de secours</label><input id="f-code" name="code" required autocomplete="one-time-code" placeholder="ABCD-EFGH" autocapitalize="characters">' +
      pwField('newPassword', 'Nouveau mot de passe', 'Au moins 8 caractères.') + '<button class="btn full" type="submit">Changer le mot de passe</button></form></div>';
  }
  function mustChangeView() {
    view.innerHTML = '<div class="card narrow"><h1>Choisis ton mot de passe</h1><p>Ton mot de passe a été réinitialisé : choisis-en un nouveau pour continuer.</p>' +
      '<form data-form="password" novalidate>' + pwField('currentPassword', 'Mot de passe reçu', '', 'current-password') + pwField('newPassword', 'Nouveau mot de passe', 'Au moins 8 caractères.') +
      '<button class="btn full" type="submit">Enregistrer</button></form></div>';
  }
  function recoveryCodesBlock(codes, title) {
    return '<div class="card"><h2>' + esc(title || 'Tes codes de secours') + '</h2><p class="small">Chaque code permet <b>une seule fois</b> de changer ton mot de passe si tu l’oublies. Imprime-les ou recopie-les et range-les en lieu sûr : ils ne seront plus affichés.</p>' +
      '<div class="codes">' + codes.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</div>' +
      '<div class="row no-print" style="margin-top:12px"><button class="btn alt" data-act="print">🖨️ Imprimer</button><button class="btn alt" data-act="download-codes" data-codes="' + esc(codes.join(' ')) + '">⬇️ Télécharger</button><a class="btn" href="#tableau">J’ai noté mes codes</a></div></div>';
  }

  /* ------------------------------------------------------------------ dashboards */
  function progressBlock(p) {
    if (!p || !p.skills) return '<p class="muted small">Pas encore de progrès enregistré.</p>';
    var pct = p.skills ? Math.round(100 * p.mastered / p.skills) : 0;
    return '<div class="stats"><div class="stat"><b>' + p.skills + '</b><small>notions travaillées</small></div><div class="stat"><b>' + p.mastered + '</b><small>maîtrisées</small></div>' +
      '<div class="stat"><b>' + p.minutes7 + ' min</b><small>cette semaine</small></div><div class="stat"><b>' + p.points + '</b><small>points</small></div></div>' +
      '<div class="bar" role="img" aria-label="' + pct + ' % des notions maîtrisées"><i style="width:' + pct + '%"></i></div>' +
      '<p class="small muted">Dernière activité : ' + (p.lastActive ? new Date(p.lastActive).toLocaleDateString('fr-FR') : '—') + '</p>' +
      (p.weak && p.weak.length ? '<p class="small"><b>À retravailler :</b> ' + p.weak.map(function (w) { return esc(w.skill.split('.').slice(1).join(' › ')) + ' (' + w.score + ' %)'; }).join(', ') + '</p>' : '');
  }
  function loginCards(cards, title) {
    return '<div class="card"><div class="spread"><h2>' + esc(title || 'Cartes de connexion') + '</h2><button class="btn alt no-print" data-act="print">🖨️ Imprimer les cartes</button></div>' +
      '<p class="small muted no-print">Les mots de passe ne seront plus affichés : imprime ou recopie les cartes maintenant.</p><div class="cards">' +
      cards.map(function (c) { return '<div class="login-card"><b>' + esc(c.displayName || c.username) + '</b><dl><dt>Site</dt><dd>' + esc(location.host) + '/compte</dd><dt>Identifiant</dt><dd>' + esc(c.username) + '</dd><dt>Mot de passe</dt><dd>' + esc(c.password) + '</dd></dl></div>'; }).join('') + '</div></div>';
  }

  async function dashboard() {
    var u = state.me.user;
    var head = '<div class="spread"><div><h1>Bonjour ' + esc(u.displayName) + ' ' + ROLE[u.role][0] + '</h1><p class="muted">' + badge(u.role, u.status) + ' · identifiant <b>' + esc(u.username) + '</b></p></div>' +
      (u.role === 'student' ? '<a class="btn" href="../index.html">Aller apprendre ➔</a>' : '') + '</div>' + (state.data.justCreated || '');
    state.data.justCreated = '';
    if (state.me.recoveryCodesLeft === 0 && !u.managed) head += '<p class="msg warn">Tu n’as plus de codes de secours : <a href="#securite">génère-en de nouveaux</a>.</p>';
    if (u.role === 'student') return studentDash(head);
    if (u.role === 'parent') return parentDash(head);
    if (u.role === 'teacher') return teacherDash(head);
    return adminDash(head);
  }

  async function studentDash(head) {
    var u = state.me.user, p = null;
    try { var rec = await A.bindPupil(u, KN.learner); p = rec ? summarizeLocal(rec) : null; } catch (e) {}
    view.innerHTML = head +
      '<div class="grid"><div class="card"><h2>Mes progrès</h2>' + progressBlock(p) + '<p class="small muted">Tes progrès sont enregistrés sur ton compte : tu les retrouves sur n’importe quel appareil.</p></div>' +
      '<div class="card"><h2>Ma classe</h2>' + (state.me.classes.length ? '<ul>' + state.me.classes.map(function (c) { return '<li>' + esc(c.name) + ' <span class="muted small">(' + esc(c.teacher) + ')</span></li>'; }).join('') + '</ul>' : '<p class="muted small">Tu n’es dans aucune classe.</p>') +
      '<form data-form="join" class="row" novalidate><label class="small" for="f-jcode" style="margin:0;width:100%">Code donné par ton enseignant</label><input id="f-jcode" name="code" placeholder="ABC234" maxlength="12" style="flex:1;min-width:120px" autocapitalize="characters"><button class="btn sm" type="submit">Rejoindre</button></form></div>' +
      '<div class="card"><h2>Mes parents</h2>' + (state.me.guardians.length ? '<ul>' + state.me.guardians.map(function (g) { return '<li>' + esc(g.displayName) + '</li>'; }).join('') + '</ul>' : '<p class="muted small">Aucun parent relié.</p>') +
      '<p class="small">Pour qu’un parent suive tes progrès, crée un code et donne-le-lui (il est valable 2 jours).</p><button class="btn sm" data-act="link-code">Créer un code pour un parent</button><div id="link-code"></div></div>' +
      '<div class="card"><h2>Mon profil</h2><form data-form="profile" novalidate><label for="f-dn">Prénom affiché</label><input id="f-dn" name="displayName" value="' + esc(u.displayName) + '" maxlength="60">' +
      '<label for="f-lv">Ma classe</label><select id="f-lv" name="level">' + levelOptions(u.level, 'Choisir…') + '</select><button class="btn sm full" type="submit">Enregistrer</button></form></div></div>';
  }
  /* Same summary as the server (api.js summarize), computed on the device for the pupil's own view. */
  function summarizeLocal(rec) {
    var skills = rec.skills || {}, ids = Object.keys(skills), week = new Date(Date.now() - 6 * 864e5).toISOString().slice(0, 10), m = 0, last = '', min7 = 0;
    ids.forEach(function (k) { var s = skills[k]; if (s.score >= 80 && (s.reviewDays || []).length >= 2) m++; if ((s.last || '') > last) last = s.last; });
    Object.keys(rec.time || {}).forEach(function (d) { if (d >= week) min7 += +rec.time[d] || 0; });
    var weak = ids.filter(function (k) { return skills[k].attempts >= 3 && skills[k].score < 50; }).slice(0, 5).map(function (k) { return { skill: k, score: skills[k].score }; });
    return { skills: ids.length, mastered: m, minutes7: Math.round(min7), points: rec.points || 0, lastActive: last || null, weak: weak };
  }

  async function parentDash(head) {
    var r = await A.call('GET', '/guardian/students');
    var kids = r.students;
    view.innerHTML = head + '<h2 style="margin-top:20px">Mes enfants</h2>' +
      (kids.length ? '<div class="grid">' + kids.map(function (s) {
        return '<div class="card"><div class="spread"><h2>' + esc(s.displayName) + '</h2><span class="muted small">' + levelName(s.level) + '</span></div>' +
          '<p class="small muted">Identifiant : <b>' + esc(s.username) + '</b>' + (s.classes.length ? ' · classe : ' + s.classes.map(function (c) { return esc(c.name); }).join(', ') : '') + '</p>' + progressBlock(s.progress) +
          '<details><summary>Gérer</summary><div class="row" style="margin-top:8px"><button class="btn sm alt" data-act="reset-child" data-pid="' + s.pid + '" data-name="' + esc(s.displayName) + '">Nouveau mot de passe</button>' +
          '<button class="btn sm alt" data-act="unlink-child" data-pid="' + s.pid + '">Ne plus suivre</button>' + (s.managed ? '<button class="btn sm danger" data-act="delete-child" data-pid="' + s.pid + '" data-name="' + esc(s.displayName) + '">Supprimer le compte</button>' : '') + '</div></details></div>';
      }).join('') + '</div>' : '<p class="muted">Aucun enfant pour l’instant.</p>') +
      '<div class="grid"><div class="card"><h2>➕ Créer le compte d’un enfant</h2><form data-form="add-child" novalidate>' +
      '<label for="f-cn">Prénom</label><input id="f-cn" name="displayName" required maxlength="60">' +
      '<label for="f-cl">Classe</label><select id="f-cl" name="level">' + levelOptions('', 'Choisir…') + '</select>' +
      '<label for="f-cu">Identifiant<span class="hint">Facultatif : laisse vide pour en proposer un automatiquement.</span></label><input id="f-cu" name="username" maxlength="32" autocapitalize="none" autocomplete="off">' +
      '<label for="f-cp">Mot de passe<span class="hint">Facultatif : laisse vide pour un mot de passe facile à taper (trois mots).</span></label><input id="f-cp" name="password" maxlength="128" autocomplete="new-password">' +
      '<button class="btn full" type="submit">Créer le compte</button></form></div>' +
      '<div class="card"><h2>🔗 Suivre un enfant qui a déjà un compte</h2><p class="small">Ton enfant crée un code dans son espace (« Créer un code pour un parent ») et te le donne.</p>' +
      '<form data-form="link-child" novalidate><label for="f-lc">Code de l’enfant</label><input id="f-lc" name="code" required placeholder="ABCD-EFGH" autocapitalize="characters"><button class="btn full" type="submit">Suivre cet enfant</button></form></div></div>';
  }

  async function teacherDash(head) {
    var u = state.me.user;
    if (u.status === 'pending') { view.innerHTML = head + '<div class="card"><h2>Compte en attente de validation</h2><p>Un administrateur doit valider ton compte enseignant avant que tu puisses créer des classes et des comptes élèves. Tu recevras l’accès dès la validation (reconnecte-toi ensuite).</p></div>'; return; }
    var r = await A.call('GET', '/classes'), cur = state.tab && r.classes.some(function (c) { return c.pid === state.tab; }) ? state.tab : (r.classes[0] && r.classes[0].pid);
    var html = head + '<div class="spread" style="margin-top:16px"><div class="tabs" role="tablist">' + r.classes.map(function (c) { return '<button role="tab" data-act="tab" data-pid="' + c.pid + '" aria-selected="' + (c.pid === cur) + '">' + esc(c.name) + ' <span class="muted small">(' + c.size + ')</span></button>'; }).join('') + '</div>' +
      '<button class="btn sm" data-act="new-class">➕ Nouvelle classe</button></div><div id="new-class" hidden class="card"><form data-form="new-class" class="row" novalidate><input name="name" required placeholder="Nom de la classe (ex. CE2 A)" maxlength="60" style="flex:2;min-width:180px"><select name="level" style="flex:1;min-width:120px">' + levelOptions('', 'Niveau') + '</select><button class="btn" type="submit">Créer</button></form></div>';
    if (!cur) { view.innerHTML = html + '<p class="muted">Crée ta première classe pour commencer.</p>'; return; }
    var cl = (await A.call('GET', '/classes/' + cur)).class;
    html += '<div class="card"><div class="spread"><div><h2>' + esc(cl.name) + ' <span class="muted small">' + levelName(cl.level) + '</span></h2><p class="small">Code pour rejoindre la classe : <span class="code">' + esc(cl.joinCode) + '</span></p></div>' +
      '<div class="row"><button class="btn sm alt" data-act="new-code" data-pid="' + cl.pid + '">Nouveau code</button><button class="btn sm danger" data-act="delete-class" data-pid="' + cl.pid + '" data-name="' + esc(cl.name) + '">Supprimer la classe</button></div></div>' +
      '<div class="table-wrap"><table><thead><tr><th>Élève</th><th>Identifiant</th><th>Notions</th><th>Maîtrisées</th><th>Cette semaine</th><th>Dernière activité</th><th></th></tr></thead><tbody>' +
      (cl.students.length ? cl.students.map(function (s) {
        var p = s.progress || {};
        return '<tr><td><b>' + esc(s.displayName) + '</b>' + (p.weak && p.weak.length ? '<br><span class="small muted">À revoir : ' + p.weak.slice(0, 2).map(function (w) { return esc(w.skill.split('.').pop()); }).join(', ') + '</span>' : '') + '</td><td>' + esc(s.username) + '</td><td>' + (p.skills || 0) + '</td><td>' + (p.mastered || 0) + '</td><td>' + (p.minutes7 || 0) + ' min</td><td>' + (p.lastActive ? new Date(p.lastActive).toLocaleDateString('fr-FR') : '—') + '</td>' +
          '<td class="row">' + (s.createdByMe ? '<button class="btn sm alt" data-act="reset-pupil" data-pid="' + s.pid + '" data-name="' + esc(s.displayName) + '">Mot de passe</button>' : '') + '<button class="btn sm alt" data-act="remove-pupil" data-class="' + cl.pid + '" data-pid="' + s.pid + '" aria-label="Retirer ' + esc(s.displayName) + ' de la classe">Retirer</button></td></tr>';
      }).join('') : '<tr><td colspan="7" class="muted">Aucun élève : ajoute-les ci-dessous ou donne le code de la classe.</td></tr>') + '</tbody></table></div></div>' +
      '<div class="card"><h2>➕ Créer les comptes des élèves</h2><p class="small">Un élève par ligne (prénom et nom). Chaque élève reçoit un identifiant et un mot de passe facile à taper, à imprimer sur une carte de connexion.</p>' +
      '<form data-form="bulk" data-pid="' + cl.pid + '" novalidate><label for="f-names" class="small">Liste des élèves</label><textarea id="f-names" name="names" placeholder="Léa Martin&#10;Hugo Bernard&#10;Inès Diallo"></textarea>' +
      '<label class="small"><input type="checkbox" name="mustChange" style="width:auto"> Demander aux élèves de choisir leur propre mot de passe à la première connexion</label><button class="btn full" type="submit">Créer les comptes</button></form></div>';
    view.innerHTML = html;
    state.tab = cur;
  }

  async function adminDash(head) {
    var st = await A.call('GET', '/admin/stats'), tab = state.tab || 'pending';
    var count = function (role, status) { return st.users.filter(function (x) { return x.role === role && (!status || x.status === status); }).reduce(function (a, x) { return a + x.n; }, 0); };
    var html = head + '<div class="stats"><div class="stat"><b>' + count('student') + '</b><small>élèves</small></div><div class="stat"><b>' + count('parent') + '</b><small>parents</small></div><div class="stat"><b>' + count('teacher', 'active') + '</b><small>enseignants</small></div>' +
      '<div class="stat"><b>' + st.pendingTeachers + '</b><small>en attente</small></div><div class="stat"><b>' + st.classes + '</b><small>classes</small></div><div class="stat"><b>' + st.sessions + '</b><small>sessions</small></div></div>' +
      '<div class="tabs" role="tablist">' + [['pending', 'Enseignants à valider'], ['users', 'Utilisateurs'], ['audit', 'Journal de sécurité']].map(function (t) { return '<button role="tab" data-act="tab" data-pid="' + t[0] + '" aria-selected="' + (t[0] === tab) + '">' + t[1] + '</button>'; }).join('') + '</div>';
    if (tab === 'audit') {
      var a = await A.call('GET', '/admin/audit');
      html += '<div class="card table-wrap"><table><thead><tr><th>Date</th><th>Action</th><th>Par</th><th>Sur</th></tr></thead><tbody>' + a.entries.map(function (e) { return '<tr><td>' + dateTime(e.ts) + '</td><td>' + esc(e.action) + '</td><td>' + esc(e.actor || '—') + '</td><td>' + esc(e.target || '—') + '</td></tr>'; }).join('') + '</tbody></table></div>';
    } else {
      var qs = tab === 'pending' ? '?role=teacher&status=pending' : '?q=' + encodeURIComponent(state.data.q || '') + (state.data.role ? '&role=' + state.data.role : '');
      var r = await A.call('GET', '/admin/users' + qs);
      if (tab === 'users') html += '<form data-form="admin-search" class="row card" novalidate><input name="q" placeholder="Rechercher un identifiant ou un nom" value="' + esc(state.data.q || '') + '" style="flex:2;min-width:180px"><select name="role" style="flex:1;min-width:120px"><option value="">Tous les rôles</option>' + Object.keys(ROLE).map(function (k) { return '<option value="' + k + '"' + (state.data.role === k ? ' selected' : '') + '>' + ROLE[k][1] + '</option>'; }).join('') + '</select><button class="btn" type="submit">Rechercher</button></form>';
      html += '<div class="card table-wrap"><table><thead><tr><th>Nom</th><th>Identifiant</th><th>Rôle</th><th>Créé le</th><th>Dernière connexion</th><th>Actions</th></tr></thead><tbody>' +
        (r.users.length ? r.users.map(function (x) {
          var me = x.pid === state.me.user.pid;
          return '<tr><td>' + esc(x.displayName) + '</td><td>' + esc(x.username) + '</td><td>' + badge(x.role, x.status) + '</td><td>' + date(x.createdAt) + '</td><td>' + date(x.lastLoginAt) + '</td><td class="row">' +
            (x.status === 'pending' ? '<button class="btn sm" data-act="admin-set" data-pid="' + x.pid + '" data-status="active">Valider</button>' : '') +
            (!me ? '<select data-act="admin-role" data-pid="' + x.pid + '" aria-label="Rôle de ' + esc(x.username) + '">' + Object.keys(ROLE).map(function (k) { return '<option value="' + k + '"' + (k === x.role ? ' selected' : '') + '>' + ROLE[k][1] + '</option>'; }).join('') + '</select>' +
              (x.status === 'disabled' ? '<button class="btn sm alt" data-act="admin-set" data-pid="' + x.pid + '" data-status="active">Réactiver</button>' : '<button class="btn sm alt" data-act="admin-set" data-pid="' + x.pid + '" data-status="disabled">Désactiver</button>') +
              '<button class="btn sm alt" data-act="admin-reset" data-pid="' + x.pid + '" data-name="' + esc(x.username) + '">Réinitialiser</button>' : '<span class="muted small">vous</span>') + '</td></tr>';
        }).join('') : '<tr><td colspan="6" class="muted">' + (tab === 'pending' ? 'Aucun enseignant en attente.' : 'Aucun résultat.') + '</td></tr>') + '</tbody></table></div>';
    }
    view.innerHTML = html; state.tab = tab;
  }

  /* ------------------------------------------------------------------ security page */
  async function securityView() {
    var s = await A.call('GET', '/me/sessions'), u = state.me.user;
    view.innerHTML = '<h1>Sécurité et données</h1><div class="grid">' +
      '<div class="card"><h2>Changer de mot de passe</h2><form data-form="password" novalidate>' + pwField('currentPassword', 'Mot de passe actuel', '', 'current-password') + pwField('newPassword', 'Nouveau mot de passe', 'Au moins ' + (u.role === 'admin' ? 12 : 8) + ' caractères.') + '<button class="btn full" type="submit">Changer</button></form><p class="small muted">Les autres appareils seront déconnectés.</p></div>' +
      '<div class="card"><h2>Appareils connectés</h2><ul>' + s.sessions.map(function (x) { return '<li class="spread"><span><b>' + esc(device(x.userAgent)) + '</b>' + (x.current ? ' <span class="badge parent">cet appareil</span>' : '') + '<br><span class="small muted">Vu le ' + dateTime(x.lastSeenAt) + '</span></span>' + (x.current ? '' : '<button class="btn sm alt" data-act="revoke" data-pid="' + x.pid + '">Déconnecter</button>') + '</li>'; }).join('') + '</ul>' +
      (s.sessions.length > 1 ? '<button class="btn sm alt" data-act="revoke-others">Déconnecter tous les autres appareils</button>' : '') + '</div>' +
      (u.managed ? '' : '<div class="card"><h2>Codes de secours</h2><p class="small">Il te reste <b>' + state.me.recoveryCodesLeft + '</b> code(s) de secours. En générer de nouveaux annule les anciens.</p><form data-form="codes" novalidate>' + pwField('password', 'Mot de passe', '', 'current-password') + '<button class="btn full" type="submit">Générer de nouveaux codes</button></form></div>') +
      '<div class="card"><h2>Mes données</h2><p class="small">Télécharge toutes les données de ton compte (profil, progrès, liens, journal de sécurité) au format JSON.</p><button class="btn" data-act="export">⬇️ Exporter mes données</button>' +
      (u.managed ? '<p class="small muted" style="margin-top:12px">Ton compte a été créé par un adulte : c’est lui qui peut le supprimer.</p>' : '<details style="margin-top:14px"><summary>Supprimer mon compte</summary><div id="delete-preview" class="small"></div><form data-form="delete" novalidate>' + pwField('password', 'Mot de passe pour confirmer', '', 'current-password') + '<button class="btn danger full" type="submit">Supprimer définitivement</button></form></details>') + '</div></div>';
    if (!u.managed) A.call('GET', '/me/delete-preview').then(function (p) {
      var el = $('#delete-preview'); if (el) el.innerHTML = '<p>La suppression est définitive.' + (p.managedPupilsDeleted.length ? ' Les comptes que tu as créés et que personne d’autre ne suit seront aussi supprimés : <b>' + p.managedPupilsDeleted.map(function (x) { return esc(x.displayName); }).join(', ') + '</b>.' : '') + '</p>';
    }).catch(function () {});
  }
  function device(ua) { ua = ua || ''; var b = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Navigateur'; var o = /iPhone|iPad/.test(ua) ? 'iPhone/iPad' : /Android/.test(ua) ? 'Android' : /Mac OS/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows' : /Linux/.test(ua) ? 'Linux' : ''; return b + (o ? ' · ' + o : ''); }

  /* ------------------------------------------------------------------ actions */
  var forms = {
    login: async function (o) { var r = await A.login(o.username, o.password); await loadMe(); go(r.user.mustChange ? '#changer' : '#tableau'); },
    signup: async function (o) {
      if (o.role !== 'student') delete o.level;
      var r = await A.signup(o); await loadMe();
      state.data.justCreated = '<p class="msg ok">Compte créé. ' + (r.user.status === 'pending' ? 'Il sera actif dès qu’un administrateur l’aura validé.' : 'Bienvenue !') + '</p>' + recoveryCodesBlock(r.recoveryCodes);
      go('#tableau');
    },
    recover: async function (o) { var r = await A.recover(o.username, o.code, o.newPassword); await loadMe(); say('Mot de passe changé. Il te reste ' + r.recoveryCodesLeft + ' code(s) de secours.'); go('#tableau'); },
    password: async function (o) { await A.call('POST', '/me/password', o); await loadMe(); say('Mot de passe changé.'); go('#tableau'); },
    codes: async function (o) { var r = await A.call('POST', '/me/recovery-codes', o); await loadMe(); view.innerHTML = recoveryCodesBlock(r.recoveryCodes, 'Tes nouveaux codes de secours'); },
    delete: async function (o) { if (!confirmText('Supprimer définitivement ce compte ?')) return; await A.call('DELETE', '/me', o); A.remember(null); state.me = null; say('Compte supprimé.'); go('#connexion'); },
    profile: async function (o) { await A.call('PATCH', '/me', o); await loadMe(); say('Profil enregistré.'); render(); },
    join: async function (o) { var r = await A.call('POST', '/classes/join', o); await loadMe(); say('Tu as rejoint la classe ' + r.class.name + '.'); render(); },
    'add-child': async function (o) {
      Object.keys(o).forEach(function (k) { if (o[k] === '') delete o[k]; });
      var r = await A.call('POST', '/guardian/students', o);
      state.data.justCreated = loginCards([{ displayName: r.student.displayName, username: r.credentials.username, password: r.credentials.password }], 'Carte de connexion de ' + r.student.displayName);
      render();
    },
    'link-child': async function (o) { var r = await A.call('POST', '/guardian/link', o); say('Tu suis maintenant ' + r.student.displayName + '.'); render(); },
    'new-class': async function (o) { var r = await A.call('POST', '/classes', o); state.tab = r.class.pid; say('Classe créée. Code : ' + r.class.joinCode); render(); },
    bulk: async function (o, el) {
      var names = (o.names || '').split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
      var r = await A.call('POST', '/classes/' + el.getAttribute('data-pid') + '/students', { names: names, mustChange: !!o.mustChange });
      state.data.justCreated = loginCards(r.cards, 'Cartes de connexion · ' + r.class.name); render();
    },
    'admin-search': async function (o) { state.data.q = o.q; state.data.role = o.role; render(); }
  };
  function confirmText(t) { return window.confirm(t); }

  var actions = {
    logout: async function () { try { await A.pushProgress(null, true); } catch (e) {} await A.logout().catch(function () {}); state.me = null; go('#connexion'); },
    reveal: function (b) { var i = b.parentNode.querySelector('input'); var show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.textContent = show ? 'Masquer' : 'Afficher'; b.setAttribute('aria-label', show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'); },
    print: function () { window.print(); },
    'download-codes': function (b) {
      var blob = new Blob(['Kalan Nafa · codes de secours de ' + state.me.user.username + '\n\n' + b.getAttribute('data-codes').split(' ').join('\n') + '\n'], { type: 'text/plain' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'kalan-nafa-codes-secours.txt'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    },
    'link-code': async function () { var r = await A.call('POST', '/me/link-code', {}); $('#link-code').innerHTML = '<p>Donne ce code à ton parent :</p><p class="code">' + esc(r.code) + '</p><p class="small muted">Valable jusqu’au ' + dateTime(r.expiresAt) + ', une seule fois.</p>'; },
    'reset-child': async function (b) { if (!confirmText('Créer un nouveau mot de passe pour ' + b.getAttribute('data-name') + ' ?')) return; var r = await A.call('POST', '/students/' + b.getAttribute('data-pid') + '/password', {}); state.data.justCreated = loginCards([{ displayName: b.getAttribute('data-name'), username: r.credentials.username, password: r.credentials.password }], 'Nouvelle carte de connexion'); render(); },
    'reset-pupil': async function (b) { return actions['reset-child'](b); },
    'unlink-child': async function (b) { if (!confirmText('Ne plus suivre cet enfant ? Son compte n’est pas supprimé.')) return; await A.call('DELETE', '/guardian/students/' + b.getAttribute('data-pid'), {}); render(); },
    'delete-child': async function (b) { if (!confirmText('Supprimer définitivement le compte de ' + b.getAttribute('data-name') + ' et tous ses progrès ?')) return; await A.call('DELETE', '/guardian/students/' + b.getAttribute('data-pid') + '?mode=delete', {}); say('Compte supprimé.'); render(); },
    tab: function (b) { state.tab = b.getAttribute('data-pid'); render(); },
    'new-class': function () { var el = $('#new-class'); el.hidden = !el.hidden; if (!el.hidden) el.querySelector('input').focus(); },
    'new-code': async function (b) { await A.call('POST', '/classes/' + b.getAttribute('data-pid') + '/code', {}); render(); },
    'delete-class': async function (b) { if (!confirmText('Supprimer la classe ' + b.getAttribute('data-name') + ' ? Les comptes des élèves ne sont pas supprimés.')) return; await A.call('DELETE', '/classes/' + b.getAttribute('data-pid'), {}); state.tab = null; render(); },
    'remove-pupil': async function (b) { if (!confirmText('Retirer cet élève de la classe ?')) return; await A.call('DELETE', '/classes/' + b.getAttribute('data-class') + '/students/' + b.getAttribute('data-pid'), {}); render(); },
    'admin-set': async function (b) { await A.call('PATCH', '/admin/users/' + b.getAttribute('data-pid'), { status: b.getAttribute('data-status') }); say('Compte mis à jour.'); render(); },
    'admin-reset': async function (b) { if (!confirmText('Réinitialiser le mot de passe de ' + b.getAttribute('data-name') + ' ?')) return; var r = await A.call('POST', '/admin/users/' + b.getAttribute('data-pid') + '/password', {}); state.data.justCreated = loginCards([{ displayName: b.getAttribute('data-name'), username: r.credentials.username, password: r.credentials.password }], 'Mot de passe temporaire (à changer à la connexion)'); state.tab = 'users'; render(); },
    revoke: async function (b) { await A.call('DELETE', '/me/sessions/' + b.getAttribute('data-pid'), {}); render(); },
    'revoke-others': async function () { var r = await A.call('POST', '/me/sessions/revoke-others', {}); say(r.revoked + ' appareil(s) déconnecté(s).'); render(); },
    export: async function () {
      var data = await A.call('GET', '/me/export');
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
      a.download = 'kalan-nafa-' + state.me.user.username + '.json'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    }
  };

  document.addEventListener('submit', async function (e) {
    var el = e.target, name = el.getAttribute('data-form');
    if (!name || !forms[name]) return;
    e.preventDefault(); say(''); busy(el, true);
    try { await forms[name](form(el), el); } catch (err) { fail(err); } finally { busy(el, false); }
  });
  document.addEventListener('click', async function (e) {
    var b = e.target.closest('[data-act]');
    if (!b || b.tagName === 'SELECT' || !actions[b.getAttribute('data-act')]) return;
    e.preventDefault();
    try { await actions[b.getAttribute('data-act')](b); } catch (err) { fail(err); }
  });
  document.addEventListener('change', async function (e) {
    var el = e.target;
    if (el.name === 'role' && el.type === 'radio') {
      var st = el.value === 'student'; document.querySelectorAll('[data-student-only]').forEach(function (x) { x.hidden = !st; });
      document.querySelectorAll('[data-teacher-only]').forEach(function (x) { x.hidden = el.value !== 'teacher'; });
    }
    if (el.getAttribute('data-act') === 'admin-role') {
      if (!confirmText('Changer le rôle de ce compte ? Il sera déconnecté.')) { render(); return; }
      try { await A.call('PATCH', '/admin/users/' + el.getAttribute('data-pid'), { role: el.value }); say('Rôle modifié.'); render(); } catch (err) { fail(err); }
    }
  });
  document.addEventListener('input', function (e) {
    var i = e.target; if (!i.getAttribute || i.getAttribute('data-meter') !== '1') return;
    var s = strength(i.value), box = i.closest('form'), bar = box.querySelector('.meter i'), txt = box.querySelector('[data-meter-text]');
    var colors = ['#b91c1c', '#ea580c', '#ca8a04', '#16a34a', '#15803d'], words = ['Trop court', 'Faible', 'Correct', 'Solide', 'Excellent'];
    if (bar) { bar.style.width = (s + 1) * 20 + '%'; bar.style.background = colors[s]; }
    if (txt) txt.textContent = i.value ? 'Solidité : ' + words[s] : '';
  });
  window.addEventListener('hashchange', render);

  (async function start() {
    state.server = await A.available();
    if (state.server) await loadMe();
    render();
  })();
})();
