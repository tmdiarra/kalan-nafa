/* ===== Cap Lycée — Grand oral, account & Firebase set-up, teacher class view, parent view ===== */
(function (root) {
  'use strict';
  var L = root.LYCEE, U = L.U, S = L.store, C = L.cloud, h = U.h, ui = L.ui;

  /* ---------- Grand oral ---------- */
  L.route('/grand-oral', function (main) {
    var st = S.state, G = L.general, oral = st.oral;
    main.appendChild(h('h2', null, '🎤 Grand oral'));
    var fmt = G['Grand oral : format et grille'] || [];
    main.appendChild(h('div', { class: 'card' }, L.renderItems(fmt.filter(function (x) { return x.t === 'p'; })), h('div', { class: 'row', style: { marginTop: '.4rem' } }, [['Présentation', 300], ['Échange avec le jury', 600], ['Projet d’orientation', 300]].map(function (x) { return h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { timer(x[0], x[1]); } }, '⏱ ' + x[0] + ' (' + x[1] / 60 + ' min)'); }))));
    // timer modal
    function timer(label, secs) {
      var disp = h('div', { class: 'timer center' }), iv, left = secs;
      function paint() { disp.textContent = U.pad(Math.floor(left / 60)) + ':' + U.pad(left % 60); }
      paint();
      var m = ui.modal({ title: label, body: h('div', null, disp, h('div', { class: 'row', style: { justifyContent: 'center' } }, h('button', { type: 'button', class: 'btn ok', onclick: function () { clearInterval(iv); iv = setInterval(function () { left--; paint(); if (left <= 0) { clearInterval(iv); ui.toast('⏰ Temps écoulé !', 5000); } }, 1000); } }, '▶ Démarrer'), h('button', { type: 'button', class: 'btn secondary', onclick: function () { clearInterval(iv); } }, 'Pause'))), onClose: function () { clearInterval(iv); }, actions: [{ label: 'Fermer' }] });
    }
    // self-assessment grid
    var tbl = fmt.filter(function (x) { return x.t === 'tbl'; })[0];
    if (tbl) {
      main.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Grille d’auto-évaluation'), h('p', { class: 'muted small' }, 'Cinq champs de compétences, quatre niveaux. La note finale est une appréciation globale, non une addition mécanique.'),
        h('div', { class: 'table-wrap' }, h('table', { class: 'data' }, h('thead', null, h('tr', null, [h('th', null, 'Champ'), h('th', null, 'Indicateurs')].concat(L.GRID_LEVELS.map(function (l) { return h('th', null, l); })))),
          h('tbody', null, tbl.v.slice(1).map(function (r) { return h('tr', null, h('th', null, r[0]), h('td', null, r[1]), L.GRID_LEVELS.map(function (_, j) { return h('td', null, h('input', { type: 'radio', name: 'go' + r[0], 'aria-label': r[0] + ' : ' + L.GRID_LEVELS[j], checked: oral.selfEval[r[0]] === j, onchange: function () { oral.selfEval[r[0]] = j; S.save(); } })); })); }))))));
    }
    // questions & preparation sheets
    var qs = (G['Exemples de questions de Grand oral'] || []).filter(function (x) { return x.t === 'li'; });
    main.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Exemples de questions'), h('p', { class: 'muted small' }, 'Choisissez-en une pour démarrer une fiche de préparation, ou écrivez la vôtre.'),
      h('ul', { class: 'clean' }, qs.map(function (x) { return h('li', { class: 'row between', style: { padding: '.35rem 0', borderBottom: '1px dashed var(--c-line)' } }, h('span', null, x.v), h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { newSheet(x.v); } }, '+ Préparer')); })),
      h('div', { class: 'row', style: { marginTop: '.6rem' } }, h('button', { type: 'button', class: 'btn', onclick: function () { newSheet(''); } }, '+ Ma propre question'))));
    function newSheet(q) { oral.sheets.unshift({ id: U.uid('go'), question: q, problematique: '', plan: ['', '', ''], exemples: '', liens: '', orientation: '', updated: Date.now() }); S.save(); L.render(); }
    oral.sheets.forEach(function (sh) {
      var sv = U.debounce(function () { sh.updated = Date.now(); S.save({ silent: true }); }, 600);
      function ta(label, key, idx, ph, rows) { var v = idx == null ? sh[key] : sh[key][idx]; return ui.field(label, h('textarea', { placeholder: ph || '', style: { minHeight: (rows || 4) + 'rem' }, value: v, oninput: function (e) { if (idx == null) sh[key] = e.target.value; else sh[key][idx] = e.target.value; sv(); } })); }
      main.appendChild(h('div', { class: 'card accent', style: { marginTop: '1rem', '--sc': 'var(--c-accent)' } },
        ui.field('Question', h('input', { type: 'text', value: sh.question, oninput: function (e) { sh.question = e.target.value; sv(); } })),
        ta('Problématique et enjeu', 'problematique', null, 'Pourquoi cette question ? Quelle tension ou quel enjeu ?', 3),
        h('div', { class: 'grid c3' }, ta('Partie 1', 'plan', 0, 'Idée, exemple, transition'), ta('Partie 2', 'plan', 1, 'Idée, exemple, transition'), ta('Partie 3', 'plan', 2, 'Idée, exemple, conclusion')),
        ta('Exemples et chiffres précis', 'exemples', null, '', 3), ta('Liens avec mes spécialités', 'liens', null, '', 3), ta('Lien avec mon projet d’orientation (5 dernières minutes)', 'orientation', null, '', 3),
        h('button', { type: 'button', class: 'btn sm danger', onclick: function () { ui.confirm('Supprimer cette fiche ?', function () { oral.sheets = oral.sheets.filter(function (z) { return z.id !== sh.id; }); st.deleted[sh.id] = Date.now(); S.save(); L.render(); }); } }, 'Supprimer la fiche')));
    });
  });

  /* ---------- Account & Firebase ---------- */
  var SETUP = [
    'Créez un projet sur console.firebase.google.com (gratuit, plan Spark).',
    'Ajoutez une application Web (icône </>) et copiez l’objet firebaseConfig.',
    'Authentication > Méthode de connexion : activez « E-mail/Mot de passe » (et « Google » si souhaité).',
    'Authentication > Paramètres > Domaines autorisés : ajoutez le domaine où l’application sera hébergée.',
    'Firestore Database > Créer une base (mode production), puis onglet Règles : collez le contenu du fichier firestore.rules fourni et publiez.',
    'Collez firebaseConfig ci-dessous (ou dans index.html, variable LYCEE_FIREBASE_CONFIG) et rechargez la page.'
  ];
  L.route('/compte', function (main) {
    var st = S.state;
    main.appendChild(h('h2', null, 'Mon compte et mes données'));
    // profile
    var name = h('input', { type: 'text', value: st.profile.name, onchange: function (e) { st.profile.name = e.target.value.trim(); S.save(); ui.renderHeader(); } });
    var lvl = h('select', { onchange: function (e) { st.profile.level = e.target.value; S.save(); } }, L.LEVELS.map(function (l) { return h('option', { value: l.id, selected: st.profile.level === l.id }, l.name); }));
    var role = h('select', { disabled: !!C.user, onchange: function (e) { st.profile.role = e.target.value; S.save(); L.render(); } }, [['student', 'Élève'], ['teacher', 'Enseignant'], ['parent', 'Parent']].map(function (r) { return h('option', { value: r[0], selected: st.profile.role === r[0] }, r[1]); }));
    main.appendChild(h('div', { class: 'card' }, h('h3', null, 'Profil'), h('div', { class: 'grid c3' }, ui.field('Prénom', name), ui.field('Profil', role), ui.field('Classe', lvl)), C.user ? h('p', { class: 'muted small' }, 'Le profil est fixé à la création du compte.') : null));

    var box = h('div', { style: { marginTop: '1rem' } }); main.appendChild(box);
    if (!C.configured) configCard(box);
    else if (!C.initDone && C.status === 'connecting') box.appendChild(h('div', { class: 'card' }, 'Connexion à Firebase…'));
    else if (C.status === 'error' && C.sdkError) { box.appendChild(h('div', { class: 'callout bad' }, h('b', null, 'Firebase est injoignable. '), C.statusMsg, ' Vérifiez votre connexion ; l’application fonctionne en mode local.')); resetCfgBtn(box); }
    else if (!C.user) authCard(box);
    else accountCard(box);

    main.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Sauvegarde locale'), h('p', { class: 'muted small' }, 'Vos données sont aussi enregistrées dans ce navigateur. Exportez-les pour changer d’appareil sans compte.'),
      h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { U.download('sauvegarde-cap-lycee-' + U.today() + '.json', S.exportJSON(), 'application/json'); } }, '⬇ Exporter (JSON)'),
        h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { var inp = h('input', { type: 'file', accept: '.json,application/json' }); inp.addEventListener('change', function () { var f = inp.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { try { S.importJSON(r.result); L.render(); ui.toast('Sauvegarde importée'); } catch (e) { ui.toast('Fichier invalide : ' + e.message); } }; r.readAsText(f); }); inp.click(); } }, '⬆ Importer'),
        h('button', { type: 'button', class: 'btn sm danger', onclick: function () { ui.confirm('Effacer toutes les données de cet appareil ? (Votre compte en ligne n’est pas supprimé.)', function () { S.reset(); S.state.onboarded = false; S.save({ noCloud: true }); L.render(); ui.onboarding(); }); } }, 'Tout effacer sur cet appareil'))));
  });

  function resetCfgBtn(box) { box.appendChild(h('button', { type: 'button', class: 'btn sm secondary', style: { marginTop: '.6rem' }, onclick: function () { C.clearConfig(); location.reload(); } }, 'Retirer la configuration Firebase enregistrée')); }

  function configCard(box) {
    var ta = h('textarea', { placeholder: 'const firebaseConfig = {\n  apiKey: "…",\n  authDomain: "…firebaseapp.com",\n  projectId: "…",\n  storageBucket: "…",\n  messagingSenderId: "…",\n  appId: "…"\n};', style: { minHeight: '10rem', fontFamily: 'var(--font-mono)', fontSize: '.85rem' }, 'aria-label': 'Configuration Firebase' });
    var msg = h('p', { class: 'small bold' });
    box.appendChild(h('div', { class: 'card' }, h('h3', null, '☁️ Activer la synchronisation (Firebase)'),
      h('p', null, 'Pour l’instant, tout est enregistré sur cet appareil. Avec un projet Firebase gratuit, vous aurez des comptes, la synchronisation entre appareils, les classes d’enseignants et le suivi parent.'),
      h('ol', { class: 'plain' }, SETUP.map(function (s) { return h('li', null, s); })),
      ta, msg, h('div', { class: 'row', style: { marginTop: '.5rem' } }, h('button', { type: 'button', class: 'btn', onclick: function () {
        try { var cfg = C.parseConfig(ta.value); C.saveConfig(cfg); msg.textContent = '✔ Configuration enregistrée. Rechargement…'; setTimeout(function () { location.reload(); }, 600); } catch (e) { msg.textContent = '✖ ' + e.message; msg.style.color = 'var(--c-bad)'; } } }, 'Enregistrer et activer')),
      h('p', { class: 'muted small' }, 'La clé apiKey d’une application Web Firebase n’est pas un secret : la sécurité repose sur les règles Firestore (firestore.rules).')));
  }

  function authCard(box) {
    var mode = 'in', role = S.state.profile.role === 'teacher' ? 'teacher' : S.state.profile.role === 'parent' ? 'parent' : 'student';
    var body = h('div'), err = h('p', { class: 'small bold', style: { color: 'var(--c-bad)' }, role: 'alert' });
    function draw() {
      U.clear(body);
      var email = h('input', { type: 'email', autocomplete: 'email', placeholder: 'prenom@exemple.fr' }), pw = h('input', { type: 'password', autocomplete: mode === 'in' ? 'current-password' : 'new-password', placeholder: '6 caractères minimum' }), nm = h('input', { type: 'text', value: S.state.profile.name, autocomplete: 'given-name' });
      var rs = h('select', { onchange: function (e) { role = e.target.value; } }, [['student', 'Élève'], ['teacher', 'Enseignant'], ['parent', 'Parent']].map(function (r) { return h('option', { value: r[0], selected: r[0] === role }, r[1]); }));
      function wrap(p) { err.textContent = ''; p.catch(function (e) { err.textContent = C.errMsg(e); }); }
      body.appendChild(h('form', { onsubmit: function (e) { e.preventDefault(); if (!email.value || !pw.value) { err.textContent = 'Renseignez e-mail et mot de passe.'; return; }
        wrap(mode === 'in' ? C.signIn(email.value.trim(), pw.value) : C.signUp(email.value.trim(), pw.value, nm.value.trim(), role)); } },
        mode === 'up' ? h('div', { class: 'grid c2' }, ui.field('Prénom', nm), ui.field('Je suis', rs)) : null, ui.field('Adresse e-mail', email), ui.field('Mot de passe', pw), err,
        h('div', { class: 'row' }, h('button', { type: 'submit', class: 'btn' }, mode === 'in' ? 'Se connecter' : 'Créer mon compte'), h('button', { type: 'button', class: 'btn secondary', onclick: function () { wrap(C.google(role).catch(function (e) { throw e; })); } }, 'Continuer avec Google'),
          mode === 'in' ? h('button', { type: 'button', class: 'btn ghost', onclick: function () { if (!email.value) { err.textContent = 'Saisissez votre e-mail puis cliquez à nouveau.'; return; } C.reset(email.value.trim()).then(function () { ui.toast('E-mail de réinitialisation envoyé'); }).catch(function (e) { err.textContent = C.errMsg(e); }); } }, 'Mot de passe oublié') : null)));
    }
    box.appendChild(h('div', { class: 'card' }, h('h3', null, '☁️ Connexion'), ui.tabs([{ id: 'in', label: 'J’ai un compte' }, { id: 'up', label: 'Créer un compte' }], 'in', function (id) { mode = id; Array.prototype.forEach.call(box.querySelectorAll('[role=tab]'), function (t, i) { t.setAttribute('aria-selected', (i === 0) === (id === 'in') ? 'true' : 'false'); }); draw(); }), body, h('p', { class: 'muted small' }, 'Vos progrès locaux seront fusionnés avec ceux de votre compte, sans rien perdre.')));
    draw(); resetCfgBtn(box);
  }

  function accountCard(box) {
    var st = S.state, u = C.user, sNote = h('span', { id: 'syncNote', class: 'small muted' }, C.statusMsg);
    box.appendChild(h('div', { class: 'card' }, h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, '☁️ Compte connecté'), h('span', { class: 'chip ok' }, (C.profile && C.profile.role === 'teacher' ? 'Enseignant' : C.profile && C.profile.role === 'parent' ? 'Parent' : 'Élève'))),
      h('p', null, h('b', null, u.email || u.displayName), ' ', sNote), h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn sm', onclick: function () { C.push().then(function () { ui.toast('Synchronisé'); }).catch(function () { ui.toast('Échec : ' + C.statusMsg); }); } }, '🔄 Synchroniser maintenant'),
        h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { C.signOut().then(function () { ui.toast('Déconnecté'); L.render(); }); } }, 'Se déconnecter'))));
    var role = (C.profile && C.profile.role) || st.profile.role;
    if (role === 'student') {
      // classes
      var code = h('input', { type: 'text', placeholder: 'C-XXXXXX', 'aria-label': 'Code de classe', style: { textTransform: 'uppercase' } });
      var cls = h('div');
      function drawCls() {
        U.clear(cls); (st.classCodes || []).forEach(function (cc) { cls.appendChild(h('div', { class: 'row between', style: { padding: '.3rem 0' } }, h('span', null, '🏫 ' + cc.name + ' ', h('span', { class: 'muted small' }, '(' + cc.code + ')')), h('button', { type: 'button', class: 'btn sm danger', onclick: function () { ui.confirm('Quitter la classe « ' + cc.name + ' » ? Votre enseignant ne verra plus vos progrès.', function () { C.leaveClass(cc).then(drawCls); }); } }, 'Quitter'))); });
        if (!(st.classCodes || []).length) cls.appendChild(h('p', { class: 'muted small' }, 'Aucune classe rejointe.'));
      }
      drawCls();
      box.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Ma classe'), h('p', { class: 'muted small' }, 'En rejoignant une classe, votre enseignant voit un résumé de vos progrès (niveaux de maîtrise, exercices, régularité) — jamais le contenu de vos notes.'),
        cls, h('div', { class: 'row', style: { flexWrap: 'nowrap' } }, code, h('button', { type: 'button', class: 'btn', onclick: function () { C.joinClass(code.value).then(function (pub) { ui.toast('Classe rejointe : ' + pub.name); code.value = ''; drawCls(); }).catch(function (e) { ui.toast(C.errMsg(e)); }); } }, 'Rejoindre'))));
      // parent code
      var pbox = h('div');
      function drawP() {
        U.clear(pbox);
        if (st.parentCode) pbox.appendChild(h('div', null, h('p', null, 'Code à donner à votre parent : '), h('p', { class: 'bold', style: { fontFamily: 'var(--font-mono)', fontSize: '1.4rem' } }, st.parentCode),
          h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { (navigator.clipboard ? navigator.clipboard.writeText(st.parentCode) : Promise.reject()).then(function () { ui.toast('Code copié'); }).catch(function () { ui.toast('Copiez le code à la main.'); }); } }, 'Copier'),
            h('button', { type: 'button', class: 'btn sm danger', onclick: function () { C.disableParentCode().then(function () { drawP(); ui.toast('Partage désactivé'); }); } }, 'Désactiver le partage'))));
        else pbox.appendChild(h('button', { type: 'button', class: 'btn', onclick: function () { C.enableParentCode().then(drawP).catch(function (e) { ui.toast(C.errMsg(e)); }); } }, 'Générer un code parent'));
      }
      drawP();
      box.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Suivi par un parent'), h('p', { class: 'muted small' }, 'Le code donne un accès en lecture seule à un résumé de vos progrès. Désactivez-le à tout moment.'), pbox));
    }
    if (role === 'teacher') box.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('p', null, 'Gérez vos classes depuis ', ui.link('#/classe', 'Ma classe'), '.')));
    if (role === 'parent') box.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('p', null, 'Entrez le code de votre enfant dans ', ui.link('#/parent', 'Suivi de mon enfant'), '.')));
  }

  /* ---------- Teacher ---------- */
  function needCloud(main, label) {
    if (!C.configured) { main.appendChild(h('div', { class: 'card' }, h('h2', null, label), h('p', null, 'Cette page utilise Firebase pour relier les élèves à leur enseignant. Activez Firebase dans ', ui.link('#/compte', 'Mon compte'), '.'))); return true; }
    if (!C.user) { main.appendChild(h('div', { class: 'card' }, h('h2', null, label), h('p', null, 'Connectez-vous avec votre compte pour continuer.'), h('a', { class: 'btn', href: '#/compte' }, 'Me connecter'))); return true; }
    return false;
  }
  function lastActive(iso) { if (!iso) return '—'; var d = U.diffDays(iso, U.today()); return d <= 0 ? 'aujourd’hui' : d === 1 ? 'hier' : 'il y a ' + d + ' j'; }
  L.route('/classe', function (main) {
    if (needCloud(main, 'Ma classe')) return;
    main.appendChild(h('div', { class: 'row between' }, h('h2', { style: { margin: 0 } }, 'Ma classe'), h('button', { type: 'button', class: 'btn', onclick: function () {
      var nm = h('input', { type: 'text', placeholder: 'ex : 2nde 4 — Mathématiques' }), lv = h('select', null, L.LEVELS.map(function (l) { return h('option', { value: l.id }, l.name); }));
      ui.modal({ title: 'Nouvelle classe', body: h('div', null, ui.field('Nom', nm), ui.field('Niveau', lv)), actions: [{ label: 'Annuler' }, { label: 'Créer', cls: 'ok', onClick: function () { if (!nm.value.trim()) return false; C.createClass(nm.value.trim(), lv.value).then(function (c) { ui.toast('Classe créée : code ' + c.code); L.render(); }).catch(function (e) { ui.toast(C.errMsg(e)); }); } }] }); } }, '+ Nouvelle classe')));
    var host = h('div', { style: { marginTop: '1rem' } }, h('p', { class: 'muted' }, 'Chargement…')); main.appendChild(host);
    C.myClasses().then(function (classes) {
      U.clear(host);
      if (!classes.length) { host.appendChild(h('div', { class: 'card' }, h('p', null, 'Aucune classe. Créez-en une, puis donnez le code à vos élèves : ils le saisissent dans Mon compte > Ma classe.'))); return; }
      var cur = classes[0];
      var sel = h('select', { 'aria-label': 'Classe', onchange: function (e) { cur = classes.filter(function (c) { return c.id === e.target.value; })[0]; drawClass(); } }, classes.map(function (c) { return h('option', { value: c.id }, c.name + ' (' + c.code + ')'); }));
      var area = h('div'); host.appendChild(h('div', { class: 'card' }, ui.field('Classe', sel))); host.appendChild(area);
      function drawClass() {
        U.clear(area); area.appendChild(h('p', { class: 'muted' }, 'Chargement des élèves…'));
        Promise.all([C.classMembers(cur), C.classPublic(cur.code)]).then(function (r) {
          var rows = r[0], pub = r[1] || { assignments: [] }; U.clear(area);
          area.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('div', { class: 'row between' }, h('div', null, h('h3', { style: { margin: 0 } }, cur.name), h('p', { class: 'muted small', style: { margin: 0 } }, L.level(cur.level).name + ' · ' + rows.length + ' élève' + (rows.length > 1 ? 's' : ''))),
            h('div', null, h('span', { class: 'small muted' }, 'Code à donner aux élèves :'), h('div', { class: 'bold', style: { fontFamily: 'var(--font-mono)', fontSize: '1.4rem' } }, cur.code))),
            h('div', { class: 'table-wrap', style: { marginTop: '.8rem' } }, h('table', { class: 'data' }, h('thead', null, h('tr', null, ['Élève', 'XP', 'Série', 'Activité', 'Exercices', 'Notions maîtrisées', 'À revoir', ''].map(function (t) { return h('th', null, t); }))),
              h('tbody', null, rows.length ? rows.map(function (x) {
                var s = x.summary, m = x.member;
                return h('tr', null, h('td', null, h('b', null, m.name)), h('td', null, s ? String(s.xp) : '—'), h('td', null, s ? '🔥 ' + s.streak : '—'), h('td', null, s ? lastActive(s.lastActive) : 'pas encore de données'), h('td', null, s ? s.exOk + ' / ' + s.ex : '—'), h('td', null, s ? String(s.notionsMastered) : '—'), h('td', null, s ? String(s.due) : '—'),
                  h('td', null, s ? h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { detail(m, s); } }, 'Détail') : null, ' ', h('button', { type: 'button', class: 'btn sm ghost', 'aria-label': 'Retirer ' + m.name, onclick: function () { ui.confirm('Retirer ' + m.name + ' de la classe ?', function () { C.removeMember(cur, m.uid).then(drawClass); }); } }, '✕')));
              }) : h('tr', null, h('td', { colspan: 8, class: 'muted' }, 'Aucun élève pour l’instant : partagez le code de classe.'))))),
            h('div', { class: 'row', style: { marginTop: '.6rem' } }, h('button', { type: 'button', class: 'btn sm secondary', onclick: function () {
              var csv = 'Élève;XP;Série;Dernière activité;Exercices réussis;Exercices tentés;Notions maîtrisées;Cartes à revoir\n' + rows.map(function (x) { var s = x.summary || {}; return [x.member.name, s.xp, s.streak, s.lastActive || '', s.exOk, s.ex, s.notionsMastered, s.due].map(function (v) { return v == null ? '' : String(v).replace(/;/g, ','); }).join(';'); }).join('\n'); U.download('classe-' + cur.code + '.csv', '﻿' + csv, 'text/csv;charset=utf-8'); } }, '⬇ Exporter (CSV)'),
              h('button', { type: 'button', class: 'btn sm secondary', onclick: drawClass }, '🔄 Actualiser'), h('button', { type: 'button', class: 'btn sm danger', onclick: function () { ui.confirm('Supprimer la classe « ' + cur.name + ' » et retirer ses élèves ?', function () { C.deleteClass(cur).then(function () { L.render(); }); }); } }, 'Supprimer la classe'))));
          // assignments
          var bsel = h('select', { 'aria-label': 'Cours' }, L.blocks.filter(function (b) { return b.level === cur.level; }).map(function (b) { return h('option', { value: b.id }, L.blockLabel(b)); }));
          var tsel = h('select', { 'aria-label': 'Rubrique' }, [['programme', 'Programme'], ['comprendre', 'Comprendre'], ['exercer', 'S’exercer'], ['reviser', 'Réviser'], ['evaluer', 'Évaluer']].map(function (t) { return h('option', { value: t[0] }, t[1]); }));
          var ttl = h('input', { type: 'text', placeholder: 'Consigne (ex : faire les exercices 1 et 2)' }), due = h('input', { type: 'date', 'aria-label': 'Pour le' });
          var list = pub.assignments || [];
          area.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Travail à faire'), list.length ? h('ul', { class: 'clean' }, list.map(function (a) { return h('li', { class: 'row between', style: { padding: '.3rem 0' } }, h('span', null, (L.byId[a.bid] ? L.blockLabel(L.byId[a.bid]) : a.bid) + ' — ' + (a.title || '') + (a.due ? ' (pour le ' + U.fmtDate(a.due) + ')' : '')), h('button', { type: 'button', class: 'btn sm danger', onclick: function () { C.setAssignments(cur.code, list.filter(function (z) { return z.id !== a.id; })).then(drawClass); } }, 'Retirer')); })) : h('p', { class: 'muted small' }, 'Rien pour l’instant.'),
            h('div', { class: 'grid c2' }, ui.field('Cours', bsel), ui.field('Rubrique', tsel), ui.field('Consigne', ttl), ui.field('Pour le', due)),
            h('button', { type: 'button', class: 'btn', onclick: function () { C.setAssignments(cur.code, list.concat([{ id: U.uid('a'), bid: bsel.value, tab: tsel.value, title: ttl.value.trim(), due: due.value || null }])).then(function () { ui.toast('Travail ajouté'); drawClass(); }).catch(function (e) { ui.toast(C.errMsg(e)); }); } }, 'Ajouter à la classe')));
        }).catch(function (e) { U.clear(area); area.appendChild(h('div', { class: 'callout bad' }, C.errMsg(e))); });
      }
      drawClass();
    }).catch(function (e) { U.clear(host); host.appendChild(h('div', { class: 'callout bad' }, C.errMsg(e))); });
  });
  function detail(m, s) {
    var blocks = {}; try { blocks = JSON.parse(s.blocks || '{}'); } catch (e) { blocks = {}; }
    var ids = Object.keys(blocks).sort(function (a, b) { return blocks[a].m - blocks[b].m; });
    ui.modal({ title: m.name, wide: true, body: h('div', null, h('p', { class: 'muted small' }, 'Niveau déclaré : ' + (L.level(s.level).name) + ' · dernière activité : ' + lastActive(s.lastActive)),
      ids.length ? h('div', { class: 'table-wrap' }, h('table', { class: 'data' }, h('thead', null, h('tr', null, ['Cours', 'Maîtrise', 'Exercices', 'Évaluation'].map(function (t) { return h('th', null, t); }))), h('tbody', null, ids.map(function (id) { var b = L.byId[id], v = blocks[id]; if (!b) return null; return h('tr', null, h('td', null, L.blockLabel(b)), h('td', null, v.m + ' %', ui.bar(v.m, L.subject(b.subject).color)), h('td', null, v.ok + ' / ' + v.ex), h('td', null, v.ev != null ? v.ev + ' / ' + v.evMax : '—')); })))) : h('p', null, 'Aucun cours commencé.')) });
  }

  /* ---------- Parent ---------- */
  L.route('/parent', function (main) {
    if (needCloud(main, 'Suivi de mon enfant')) return;
    var st = S.state, code = h('input', { type: 'text', placeholder: 'P-XXXXXXXXXXXX', 'aria-label': 'Code parent', style: { textTransform: 'uppercase' } });
    var host = h('div', { style: { marginTop: '1rem' } });
    main.appendChild(h('h2', null, 'Suivi de mon enfant'));
    main.appendChild(h('div', { class: 'card' }, h('p', null, 'Saisissez le code généré par votre enfant (Mon compte > Suivi par un parent). L’accès est en lecture seule.'), h('div', { class: 'row', style: { flexWrap: 'nowrap' } }, code, h('button', { type: 'button', class: 'btn', onclick: function () {
      var c = code.value.trim().toUpperCase(); if (!c) return;
      C.fetchShared(c).then(function (d) { st.parentLinks = (st.parentLinks || []).filter(function (x) { return x.code !== c; }).concat([{ code: c, name: d.name }]); S.save(); code.value = ''; ui.toast('Enfant ajouté : ' + d.name); L.render(); }).catch(function (e) { ui.toast(C.errMsg(e)); }); } }, 'Ajouter'))));
    main.appendChild(host);
    if (!(st.parentLinks || []).length) { host.appendChild(h('p', { class: 'muted' }, 'Aucun enfant suivi pour l’instant.')); return; }
    st.parentLinks.forEach(function (lk) {
      var card = h('div', { class: 'card', style: { marginBottom: '1rem' } }, h('p', { class: 'muted' }, 'Chargement de ' + lk.name + '…')); host.appendChild(card);
      C.fetchShared(lk.code).then(function (d) {
        var blocks = {}; try { blocks = JSON.parse(d.blocks || '{}'); } catch (e) { blocks = {}; }
        var ids = Object.keys(blocks).filter(function (id) { return L.byId[id]; }).sort(function (a, b) { return blocks[b].last - blocks[a].last; });
        U.clear(card);
        card.appendChild(h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, d.name + ' — ' + L.level(d.level).name), h('button', { type: 'button', class: 'btn sm ghost', onclick: function () { st.parentLinks = st.parentLinks.filter(function (x) { return x.code !== lk.code; }); S.save(); L.render(); } }, 'Retirer')));
        card.appendChild(h('div', { class: 'grid c4', style: { margin: '.8rem 0' } }, [['⭐', d.xp, 'XP'], ['🔥', d.streak, 'jours de suite'], ['📅', lastActive(d.lastActive), 'dernière activité'], ['✅', d.exOk + '/' + d.ex, 'exercices réussis']].map(function (c) { return h('div', { class: 'card flat center' }, h('div', null, c[0]), h('div', { class: 'bold' }, String(c[1])), h('div', { class: 'small muted' }, c[2])); })));
        var tips = []; if (d.streak < 2) tips.push('Proposez 15 minutes de révision à heure fixe : la régularité compte plus que la durée.'); if (d.due > 15) tips.push('Beaucoup de cartes à revoir : une séance courte chaque jour vaut mieux qu’une longue.'); if (!ids.length) tips.push('Votre enfant n’a pas encore commencé de cours : encouragez-le à ouvrir une matière.');
        if (tips.length) card.appendChild(h('div', { class: 'callout' }, h('b', null, 'Pour l’aider : '), tips.join(' ')));
        if (ids.length) card.appendChild(h('div', { class: 'table-wrap' }, h('table', { class: 'data' }, h('thead', null, h('tr', null, ['Cours', 'Maîtrise', 'Exercices', 'Évaluation'].map(function (t) { return h('th', null, t); }))), h('tbody', null, ids.map(function (id) { var b = L.byId[id], v = blocks[id]; return h('tr', null, h('td', null, L.blockLabel(b)), h('td', null, v.m + ' %', ui.bar(v.m, L.subject(b.subject).color)), h('td', null, v.ok + ' / ' + v.ex), h('td', null, v.ev != null ? v.ev + ' / ' + v.evMax : '—')); })))));
      }).catch(function (e) { U.clear(card); card.appendChild(h('div', { class: 'callout bad' }, lk.name + ' : ' + C.errMsg(e))); });
    });
  });
})(window);
