/* ===== Cap Lycée — Firebase adapter (Auth + Firestore) with a safe offline fallback =====
   Nothing in the app depends on Firebase: when no configuration is present, learner data stays in this browser.
   Configuration is read from window.LYCEE_FIREBASE_CONFIG (edit index.html) or from the Compte page (saved in localStorage). */
(function (root) {
  'use strict';
  var L = root.LYCEE, U = L.U, S = L.store;
  var SDK = 'https://www.gstatic.com/firebasejs/10.14.1/';
  var CFG_KEY = 'CAP_LYCEE_FBCONFIG';

  function readConfig() {
    var c = root.LYCEE_FIREBASE_CONFIG;
    if (c && c.apiKey && c.projectId && String(c.apiKey).indexOf('REPLACE') === -1) return c;
    try { var raw = root.localStorage.getItem(CFG_KEY); if (raw) { c = JSON.parse(raw); if (c && c.apiKey && c.projectId) return c; } } catch (e) { /* ignore */ }
    return null;
  }

  var F = {}; // loaded SDK functions
  var C = L.cloud = {
    config: readConfig(), configured: false, user: null, profile: null, db: null, auth: null,
    status: 'off', statusMsg: '', listeners: [], authListeners: [], initDone: false, sdkError: null,
    onStatus: function (fn) { C.listeners.push(fn); },
    onAuth: function (fn) { C.authListeners.push(fn); },
    setStatus: function (s, msg) { C.status = s; C.statusMsg = msg || ''; C.listeners.forEach(function (fn) { try { fn(s, msg); } catch (e) { /* ignore */ } }); },
    saveConfig: function (obj) { root.localStorage.setItem(CFG_KEY, JSON.stringify(obj)); },
    clearConfig: function () { try { root.localStorage.removeItem(CFG_KEY); } catch (e) { /* ignore */ } },
    /** Parse a pasted config: accepts JSON or the JavaScript object literal copied from the Firebase console. */
    parseConfig: function (text) {
      var t = String(text || '').trim();
      var m = t.match(/\{[\s\S]*\}/); if (!m) throw new Error('Aucun objet de configuration trouvé.');
      var obj;
      try { obj = JSON.parse(m[0]); } catch (e) {
        var json = m[0].replace(/([{,]\s*)([A-Za-z_][A-Za-z0-9_]*)\s*:/g, '$1"$2":').replace(/'/g, '"').replace(/,\s*}/g, '}');
        try { obj = JSON.parse(json); } catch (e2) { throw new Error('Configuration illisible : collez l’objet firebaseConfig tel quel.'); }
      }
      if (!obj.apiKey || !obj.projectId || !obj.appId) throw new Error('Il manque apiKey, projectId ou appId.');
      return obj;
    },

    /** On Firebase Hosting, /__/firebase/init.json serves the project config: no manual set-up needed. */
    autoConfig: function () {
      var host = root.location.hostname + ':' + root.location.port;
      if (!/^https?:$/.test(root.location.protocol) || !root.fetch || !/(\.web\.app|\.firebaseapp\.com):|^(localhost|127\.0\.0\.1):5000$/.test(host)) return Promise.resolve();
      var ctl = root.AbortController ? new AbortController() : null, t = setTimeout(function () { if (ctl) ctl.abort(); }, 3000);
      return root.fetch('/__/firebase/init.json', ctl ? { signal: ctl.signal } : undefined).then(function (r) { return r.ok ? r.json() : null; })
        .then(function (c) { if (c && c.apiKey && c.projectId) C.config = c; }).catch(function () { /* not on Firebase Hosting */ }).then(function () { clearTimeout(t); });
    },
    init: function () {
      if (C.initPromise) return C.initPromise;
      C.initPromise = (C.config ? Promise.resolve() : C.autoConfig()).then(function () {
        if (!C.config) { C.configured = false; C.setStatus('off'); C.initDone = true; return false; }
        C.configured = true; C.setStatus('connecting', 'Connexion à Firebase…');
        return C.loadSdk();
      });
      return C.initPromise;
    },
    loadSdk: function () {
      return Promise.all([import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-firestore.js')]).then(function (m) {
        var app = m[0], auth = m[1], fs = m[2];
        F.app = app; F.auth = auth; F.fs = fs;
        var a = app.initializeApp(C.config);
        C.auth = auth.getAuth(a);
        try { C.db = fs.initializeFirestore(a, { localCache: fs.persistentLocalCache({ tabManager: fs.persistentMultipleTabManager() }) }); }
        catch (e) { C.db = fs.getFirestore(a); }
        return new Promise(function (resolve) {
          var first = true;
          auth.onAuthStateChanged(C.auth, function (user) {
            C.user = user;
            var p = user ? C.afterLogin() : Promise.resolve();
            p.then(function () {
              if (!user) { C.profile = null; C.setStatus('signedout'); }
              C.authListeners.forEach(function (fn) { try { fn(user); } catch (e) { /* ignore */ } });
              if (first) { first = false; resolve(true); }
            });
          });
        });
      }).catch(function (e) {
        C.sdkError = e; C.initDone = true;
        C.setStatus('error', 'Firebase indisponible (' + (e && e.message ? e.message : e) + '). Vous travaillez hors ligne.');
        return false;
      });
    },

    errMsg: function (e) {
      var code = e && e.code || '';
      var map = {
        'auth/invalid-email': 'Adresse e-mail invalide.', 'auth/user-not-found': 'Aucun compte avec cette adresse.', 'auth/wrong-password': 'Mot de passe incorrect.',
        'auth/invalid-credential': 'E-mail ou mot de passe incorrect.', 'auth/email-already-in-use': 'Cette adresse est déjà utilisée : connectez-vous.',
        'auth/weak-password': 'Mot de passe trop court (6 caractères minimum).', 'auth/popup-closed-by-user': 'Fenêtre fermée avant la fin de la connexion.',
        'auth/network-request-failed': 'Réseau indisponible.', 'auth/too-many-requests': 'Trop d’essais : réessayez dans quelques minutes.',
        'auth/operation-not-allowed': 'Ce mode de connexion n’est pas activé dans la console Firebase.', 'auth/unauthorized-domain': 'Domaine non autorisé : ajoutez-le dans Firebase > Authentication > Paramètres.',
        'auth/operation-not-supported-in-this-environment': 'Cette connexion exige une page servie en http(s), pas un fichier local.',
        'permission-denied': 'Accès refusé : vérifiez les règles Firestore (fichier firestore.rules).', 'unavailable': 'Service indisponible : réessayez.', 'not-found': 'Introuvable.'
      };
      return map[code] || (e && e.message) || 'Erreur inconnue.';
    },

    /* ----- Authentication ----- */
    signUp: function (email, pw, name, role) {
      return C.init().then(function () {
        return F.auth.createUserWithEmailAndPassword(C.auth, email, pw);
      }).then(function (cred) {
        var p = name ? F.auth.updateProfile(cred.user, { displayName: name }) : Promise.resolve();
        return p.then(function () { return C.saveProfile({ name: name || email.split('@')[0], role: role || 'student', email: email, createdAt: Date.now() }); });
      });
    },
    signIn: function (email, pw) { return C.init().then(function () { return F.auth.signInWithEmailAndPassword(C.auth, email, pw); }); },
    google: function (role) {
      return C.init().then(function () { C._pendingRole = role || 'student'; return F.auth.signInWithPopup(C.auth, new F.auth.GoogleAuthProvider()); });
    },
    reset: function (email) { return C.init().then(function () { return F.auth.sendPasswordResetEmail(C.auth, email); }); },
    signOut: function () { return C.flush().catch(function () { /* ignore */ }).then(function () { return F.auth.signOut(C.auth); }); },

    /* ----- Profile & state ----- */
    afterLogin: function () {
      var u = C.user;
      return C.loadProfile().then(function (p) {
        if (!p) {
          var role = C._pendingRole || S.state.profile.role || 'student';
          return C.saveProfile({ name: u.displayName || (u.email || 'Utilisateur').split('@')[0], role: role, email: u.email || '', createdAt: Date.now() });
        }
        return p;
      }).then(function () { return C.pull(); }).catch(function (e) { C.setStatus('error', C.errMsg(e)); });
    },
    loadProfile: function () {
      return F.fs.getDoc(F.fs.doc(C.db, 'users', C.user.uid)).then(function (snap) { C.profile = snap.exists() ? snap.data() : null; return C.profile; });
    },
    saveProfile: function (p) {
      C.profile = Object.assign({}, C.profile || {}, p);
      return F.fs.setDoc(F.fs.doc(C.db, 'users', C.user.uid), C.profile, { merge: true }).then(function () {
        var st = S.state; st.profile.role = C.profile.role; if (C.profile.name) st.profile.name = st.profile.name || C.profile.name; S.save({ noCloud: true });
        return C.profile;
      });
    },

    pull: function () {
      C.setStatus('syncing', 'Synchronisation…');
      var ref = F.fs.doc(C.db, 'states', C.user.uid);
      return F.fs.getDoc(ref).then(function (snap) {
        if (snap.exists()) {
          var cloud = null; try { cloud = JSON.parse(snap.data().json); } catch (e) { cloud = null; }
          if (cloud) {
            try { L.ls.set('CAP_LYCEE_BACKUP', JSON.stringify(S.state)); } catch (e) { /* ignore */ }
            S.replace(C.merge(S.state, cloud), { noCloud: true });
          }
        }
        return C.push();
      });
    },
    queuePush: function () {
      if (!C.user || !C.db) return;
      C.dirty = true; C.setStatus('syncing', 'Modifications en attente…');
      clearTimeout(C._t); C._t = setTimeout(function () { C.push().catch(function () { /* status already set */ }); }, 2500);
    },
    flush: function () { clearTimeout(C._t); return C.user && C.db && C.dirty ? C.push() : Promise.resolve(); },
    push: function () {
      if (!C.user || !C.db) return Promise.resolve();
      var st = S.state, json = JSON.stringify(st);
      if (json.length > 900000) { C.setStatus('error', 'Données trop volumineuses pour Firestore (> 900 Ko) : exportez une sauvegarde.'); return Promise.reject(new Error('too big')); }
      C.setStatus('syncing', 'Envoi…');
      var uid = C.user.uid, ps = [F.fs.setDoc(F.fs.doc(C.db, 'states', uid), { json: json, updatedAt: st.updatedAt, ownerUid: uid })];
      if (st.profile.role === 'student') ps.push(C.pushSummary());
      return Promise.all(ps).then(function () { C.dirty = false; C.setStatus('synced', 'Synchronisé à ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })); })
        .catch(function (e) { C.setStatus('error', C.errMsg(e)); throw e; });
    },
    pushSummary: function () {
      var st = S.state, sum = S.summary(), uid = C.user.uid;
      sum.ownerUid = uid;
      sum.teacherUids = (st.classCodes || []).map(function (c) { return c.teacherUid; }).filter(Boolean);
      var ps = [F.fs.setDoc(F.fs.doc(C.db, 'summaries', uid), sum)];
      if (st.parentCode) ps.push(F.fs.setDoc(F.fs.doc(C.db, 'shared', st.parentCode), Object.assign({}, sum, { teacherUids: [] })));
      return Promise.all(ps);
    },

    /** Union-style merge so that two devices never destroy each other's progress. */
    merge: function (a, b) {
      var newer = (b.updatedAt || 0) > (a.updatedAt || 0) ? b : a, older = newer === a ? b : a;
      var out = JSON.parse(JSON.stringify(newer));
      var del = Object.assign({}, older.deleted || {}, newer.deleted || {}); out.deleted = del;
      // progress
      var ids = {}; Object.keys(a.prog || {}).concat(Object.keys(b.prog || {})).forEach(function (k) { ids[k] = 1; });
      out.prog = {};
      Object.keys(ids).forEach(function (bid) {
        var x = (a.prog || {})[bid], y = (b.prog || {})[bid];
        if (!x || !y) { out.prog[bid] = JSON.parse(JSON.stringify(x || y)); return; }
        var n = (y.last || 0) > (x.last || 0) ? y : x, o = n === x ? y : x, r = JSON.parse(JSON.stringify(n));
        r.comp = Object.assign({}, o.comp, n.comp); Object.keys(o.comp || {}).forEach(function (k) { if (o.comp[k]) r.comp[k] = 1; });
        r.notion = {}; Object.keys(Object.assign({}, x.notion, y.notion)).forEach(function (k) { r.notion[k] = Math.max((x.notion || {})[k] || 0, (y.notion || {})[k] || 0); });
        r.ex = Object.assign({}, o.ex, n.ex);
        Object.keys(o.ex || {}).forEach(function (k) { var e1 = o.ex[k], e2 = (n.ex || {})[k]; if (e1 && e2 && (e1.t || '') > (e2.t || '')) r.ex[k] = e1; });
        r.seen = Object.assign({}, o.seen, n.seen); r.read = Object.assign({}, o.read, n.read); r.cq = Object.assign({}, o.cq, n.cq); Object.keys(o.cq || {}).forEach(function (k) { r.cq[k] = Math.max((o.cq || {})[k] || 0, (n.cq || {})[k] || 0); });
        if (!r.exam && o.exam) r.exam = o.exam; if (!r.eval && o.eval) r.eval = o.eval;
        if (o.eval && r.eval && (o.eval.date || '') > (r.eval.date || '')) r.eval = o.eval;
        out.prog[bid] = r;
      });
      // spaced repetition
      out.srs = {}; Object.keys(Object.assign({}, a.srs, b.srs)).forEach(function (k) {
        var x = (a.srs || {})[k], y = (b.srs || {})[k]; out.srs[k] = !x ? y : !y ? x : (y.seen > x.seen || (y.seen === x.seen && y.due > x.due)) ? y : x;
      });
      var dsum = {}; (a.days || []).concat(b.days || []).forEach(function (d) { dsum[d] = 1; }); out.days = Object.keys(dsum).sort();
      out.xp = Math.max(a.xp || 0, b.xp || 0);
      out.bookmarks = Object.keys((a.bookmarks || []).concat(b.bookmarks || []).reduce(function (m, k) { m[k] = 1; return m; }, {}));
      out.badges = Object.keys((a.badges || []).concat(b.badges || []).reduce(function (m, k) { m[k] = 1; return m; }, {}));
      function byId(list1, list2, key) {
        var m = {}; (list1 || []).concat(list2 || []).forEach(function (x) { if (del[x.id]) return; var p = m[x.id]; if (!p || (x[key] || 0) >= (p[key] || 0)) m[x.id] = x; }); return Object.keys(m).map(function (k) { return m[k]; });
      }
      out.notes = byId(a.notes, b.notes, 'updated'); out.cards = byId(a.cards, b.cards, 'created');
      out.oral = { sheets: byId((a.oral || {}).sheets, (b.oral || {}).sheets, 'updated'), selfEval: Object.assign({}, (older.oral || {}).selfEval, (newer.oral || {}).selfEval) };
      out.suivi = Object.assign({}, older.suivi, newer.suivi);
      function uniqBy(l1, l2, k) { var m = {}; (l1 || []).concat(l2 || []).forEach(function (x) { m[x[k]] = x; }); return Object.keys(m).map(function (z) { return m[z]; }); }
      out.parentLinks = uniqBy(a.parentLinks, b.parentLinks, 'code'); out.classCodes = uniqBy(a.classCodes, b.classCodes, 'code');
      out.reviewLog = {}; Object.keys(Object.assign({}, a.reviewLog, b.reviewLog)).forEach(function (d) { out.reviewLog[d] = Math.max((a.reviewLog || {})[d] || 0, (b.reviewLog || {})[d] || 0); });
      out.searches = (newer.searches || []).concat(older.searches || []).filter(function (s, i, arr) { return arr.indexOf(s) === i; }).slice(0, 15);
      out.onboarded = a.onboarded || b.onboarded;
      out.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
      return out;
    },

    /* ----- Parent code (read-only sharing) ----- */
    enableParentCode: function () {
      var st = S.state; if (!C.user) return Promise.reject(new Error('Connexion requise.'));
      var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', code = 'P-';
      var arr = new Uint32Array(12); (root.crypto || root.msCrypto).getRandomValues(arr);
      for (var i = 0; i < 12; i++) code += chars[arr[i] % chars.length];
      st.parentCode = code; S.save({ noCloud: true });
      return C.pushSummary().then(function () { C.setStatus('synced', 'Code parent actif'); return code; });
    },
    disableParentCode: function () {
      var st = S.state, code = st.parentCode; st.parentCode = null; S.save({ noCloud: true });
      return code && C.user ? F.fs.deleteDoc(F.fs.doc(C.db, 'shared', code)) : Promise.resolve();
    },
    fetchShared: function (code) {
      return C.init().then(function () {
        if (!C.user) throw new Error('Connectez-vous d’abord.');
        return F.fs.getDoc(F.fs.doc(C.db, 'shared', String(code).trim().toUpperCase()));
      }).then(function (snap) { if (!snap.exists()) throw new Error('Code inconnu ou désactivé.'); return snap.data(); });
    },

    /* ----- Classes (teacher) ----- */
    createClass: function (name, level) {
      var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', code = 'C-', arr = new Uint32Array(6); root.crypto.getRandomValues(arr);
      for (var i = 0; i < 6; i++) code += chars[arr[i] % chars.length];
      var u = C.user, base = { teacherUid: u.uid, name: name, level: level, code: code, createdAt: Date.now() };
      return F.fs.addDoc(F.fs.collection(C.db, 'classes'), base).then(function (ref) {
        return F.fs.setDoc(F.fs.doc(C.db, 'classPublic', code), { classId: ref.id, teacherUid: u.uid, teacherName: (C.profile && C.profile.name) || u.displayName || 'Enseignant', name: name, level: level, assignments: [], createdAt: Date.now() }).then(function () { return Object.assign({ id: ref.id }, base); });
      });
    },
    myClasses: function () {
      var q = F.fs.query(F.fs.collection(C.db, 'classes'), F.fs.where('teacherUid', '==', C.user.uid));
      return F.fs.getDocs(q).then(function (s) { return s.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }); });
    },
    classPublic: function (code) { return F.fs.getDoc(F.fs.doc(C.db, 'classPublic', String(code).trim().toUpperCase())).then(function (s) { return s.exists() ? s.data() : null; }); },
    classMembers: function (cls) {
      return F.fs.getDocs(F.fs.collection(C.db, 'classes', cls.id, 'members')).then(function (snap) {
        return Promise.all(snap.docs.map(function (d) {
          var m = d.data();
          return F.fs.getDoc(F.fs.doc(C.db, 'summaries', m.uid)).then(function (s) { return { member: m, summary: s.exists() ? s.data() : null }; }).catch(function () { return { member: m, summary: null }; });
        }));
      });
    },
    setAssignments: function (code, list) { return F.fs.updateDoc(F.fs.doc(C.db, 'classPublic', code), { assignments: list }); },
    removeMember: function (cls, uid) { return F.fs.deleteDoc(F.fs.doc(C.db, 'classes', cls.id, 'members', uid)); },
    deleteClass: function (cls) {
      return C.classMembers(cls).then(function (ms) { return Promise.all(ms.map(function (m) { return C.removeMember(cls, m.member.uid); })); })
        .then(function () { return F.fs.deleteDoc(F.fs.doc(C.db, 'classPublic', cls.code)); }).then(function () { return F.fs.deleteDoc(F.fs.doc(C.db, 'classes', cls.id)); });
    },
    joinClass: function (code) {
      code = String(code).trim().toUpperCase();
      return C.init().then(function () {
        if (!C.user) throw new Error('Connectez-vous d’abord.');
        return C.classPublic(code);
      }).then(function (pub) {
        if (!pub) throw new Error('Code de classe inconnu.');
        return F.fs.setDoc(F.fs.doc(C.db, 'classes', pub.classId, 'members', C.user.uid), { uid: C.user.uid, name: S.state.profile.name || 'Élève', code: code, joinedAt: Date.now() }).then(function () {
          var st = S.state; st.classCodes = (st.classCodes || []).filter(function (c) { return c.code !== code; }).concat([{ code: code, classId: pub.classId, teacherUid: pub.teacherUid, name: pub.name }]);
          S.save({ noCloud: true }); return C.pushSummary().then(function () { return pub; });
        });
      });
    },
    leaveClass: function (cc) {
      var st = S.state; st.classCodes = (st.classCodes || []).filter(function (c) { return c.code !== cc.code; }); S.save({ noCloud: true });
      return F.fs.deleteDoc(F.fs.doc(C.db, 'classes', cc.classId, 'members', C.user.uid)).then(function () { return C.pushSummary(); });
    }
  };
  C.configured = !!C.config;
})(window);
