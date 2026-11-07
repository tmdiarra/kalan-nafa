/* Espace famille: parent account, children, PIN, consent and one parent view across children and levels.
   Everything is stored on this device (KN.storage) unless the parent consents to sync AND a remote is configured. */
(function () {
  var D = window.KN_LEVELS, SK = window.KN_SKILLS, store = KN.storage.createLocalStore(), A = KN.accounts.createAccounts(store);
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ready = D.levels.filter(function (l) { return l.status === 'ready'; }), byId = {}; D.levels.forEach(function (l) { byId[l.id] = l; });
  var unlocked = false, msg = '', acct = null;
  $('#tag').textContent = 'Un profil par enfant, un suivi pour tous les niveaux';
  var levelOptions = function (sel) { return ready.map(function (l) { return '<option value="' + l.id + '"' + (l.id === sel ? ' selected' : '') + '>' + esc(l.label) + ' · ' + esc(l.title) + '</option>'; }).join(''); };
  var say = function (t, bad) { msg = '<p class="' + (bad ? 'err' : 'ok') + '" role="status">' + esc(t) + '</p>'; };

  async function render() {
    acct = await A.load(); var h = '';
    if (!acct) {
      h = '<section class="panel"><h2>Créer l’espace famille</h2><p>Le parent gère le compte. Chaque enfant a son profil et son suivi, quel que soit le niveau travaillé.</p>' +
        '<label for="pn">Votre prénom</label><input id="pn" autocomplete="given-name"> <button class="btn" id="mk" type="button">Créer</button></section>';
    } else {
      var locked = !!acct.pin && !unlocked;
      h += msg; msg = '';
      h += '<section class="panel"><h2>Qui travaille ?</h2>';
      if (!acct.children.length) h += '<p class="note">Ajoutez un premier profil d’enfant.</p>';
      acct.children.forEach(function (c) {
        var l = byId[c.level];
        h += '<div class="kid"><span class="' + (c.id === acct.active ? 'on' : '') + '">' + esc(c.nick) + ' · ' + esc(l ? l.label : c.level) + (c.id === acct.active ? ' (actif)' : '') + '</span><span class="row">' +
          (c.id === acct.active ? '' : '<button class="btn alt" data-act="use" data-id="' + c.id + '" type="button">Choisir</button>') +
          (l && l.path ? '<a class="btn" href="../' + esc(l.path) + 'index.html" data-act="go" data-id="' + c.id + '">Ouvrir ' + esc(l.title) + '</a>' : '') + '</span></div>';
      });
      h += '<h3>Ajouter un enfant</h3><div class="row"><div><label for="nk">Prénom ou surnom</label><input id="nk" maxlength="20"></div>' +
        '<div><label for="lv">Niveau</label><select id="lv">' + levelOptions('') + '</select></div><button class="btn" id="add" type="button">Ajouter</button></div></section>';
      h += '<section class="panel"><h2>Espace parent</h2>';
      if (locked) {
        h += '<p>Entrez votre code à 4 chiffres pour voir les progrès et les réglages.</p><div class="row"><label class="note" for="pin" style="margin:0">Code</label><input id="pin" inputmode="numeric" maxlength="4" autocomplete="off" type="password"><button class="btn" id="unl" type="button">Ouvrir</button></div>';
      } else {
        if (!acct.pin) h += '<p class="note">Aucun code n’est défini : les enfants peuvent ouvrir cet espace. Choisissez un code à 4 chiffres. Il décourage l’accès sur l’appareil ; il ne remplace pas la sécurité du compte.</p>' +
          '<div class="row"><input id="np" inputmode="numeric" maxlength="4" aria-label="Nouveau code" autocomplete="off" type="password"><button class="btn" id="sp" type="button">Définir le code</button></div>';
        h += await progress() + consentPanel() + dataPanel();
      }
      h += '</section>';
    }
    $('#main').innerHTML = h; bind();
  }

  async function progress() {
    var h = '<h3>Progrès</h3>';
    if (!acct.children.length) return h + '<p class="note">Aucun enfant pour le moment.</p>';
    for (var i = 0; i < acct.children.length; i++) {
      var c = acct.children[i], rec = await store.get('rec:' + c.id), shown = 0;
      h += '<h4>' + esc(c.nick) + '</h4>';
      if (rec) Object.keys(SK).forEach(function (lid) {
        var L = SK[lid], used = Object.keys(rec.skills).some(function (k) { return k.indexOf(lid + '.') === 0; });
        if (!used) return; shown++;
        var s = KN.dashboard.summarise(rec, L.skills, Date.now()), tot = 0, st = 0, ms = 0;
        var rows = Object.keys(s.subjects).map(function (sid) { var b = s.subjects[sid]; tot += b.skills; st += b.started; ms += b.mastered;
          return '<tr><td>' + esc(L.subjects[sid] || sid) + '</td><td>' + b.started + ' / ' + b.skills + '</td><td>' + b.mastered + '</td><td>' + (b.avg == null ? '–' : b.avg + ' %') + '</td></tr>'; }).join('');
        var min = s.last7.reduce(function (a, d) { return a + d.minutes; }, 0);
        h += '<p><b>' + esc(L.label) + '</b> : ' + st + ' compétences abordées sur ' + tot + ', ' + ms + ' acquises. ' + Math.round(min) + ' min sur 7 jours, série de ' + s.streak + ' jour' + (s.streak > 1 ? 's' : '') + '. À réviser : ' + s.dueCount + '.</p>' +
          '<table><thead><tr><th>Matière</th><th>Abordées</th><th>Acquises</th><th>Moyenne</th></tr></thead><tbody>' + rows + '</tbody></table>' +
          (s.needsWork.length ? '<p class="note">À consolider : ' + s.needsWork.map(function (x) { return esc(x.title); }).join(' ; ') + '</p>' : '');
      });
      if (!shown) h += '<p class="note">Pas encore de travail enregistré.</p>';
      h += '<div class="row"><select data-lv="' + c.id + '" aria-label="Niveau de ' + esc(c.nick) + '">' + levelOptions(c.level) + '</select><button class="btn alt" data-act="lvl" data-id="' + c.id + '" type="button">Changer le niveau</button></div>';
    }
    return h;
  }

  function consentPanel() {
    var on = !!(acct.consent && acct.consent.sync);
    return '<h3>Synchronisation et données</h3><p>Par défaut, les progrès restent sur cet appareil. Si vous acceptez la synchronisation, ces données sont enregistrées sur un serveur situé dans l’Union européenne pour retrouver les progrès sur un autre appareil : le prénom ou surnom, les résultats par compétence, le temps de travail et les points. Aucune publicité, aucune revente. Vous pouvez retirer votre accord à tout moment, et supprimer un profil efface aussi ses données.</p>' +
      '<label class="row" style="font-weight:600"><input type="checkbox" id="cs"' + (on ? ' checked' : '') + '> J’autorise la synchronisation des progrès de mes enfants, en tant que parent ou représentant légal.</label>' +
      '<p class="note">' + (on ? 'Accord enregistré le ' + new Date(acct.consent.ts).toLocaleDateString('fr-FR') + '. ' : 'Aucun accord donné. ') + 'La synchronisation n’est pas encore ouverte dans cette version : votre choix est enregistré et sera appliqué à l’ouverture du service.</p>';
  }
  function dataPanel() {
    return '<h3>Vos données</h3><div class="row"><button class="btn alt" id="exp" type="button">Télécharger les données (JSON)</button>' +
      acct.children.map(function (c) { return '<button class="btn warn" data-act="del" data-id="' + c.id + '" type="button">Supprimer ' + esc(c.nick) + '</button>'; }).join('') + '</div>';
  }

  function bind() {
    var on = function (sel, fn) { var e = $(sel); if (e) e.addEventListener('click', fn); };
    on('#mk', async function () { await A.create(($('#pn').value || '').trim()); render(); });
    on('#add', async function () {
      var n = ($('#nk').value || '').trim(); if (!n) { say('Indiquez un prénom ou un surnom.', true); return render(); }
      var c = await A.addChild(n, $('#lv').value); if (!acct.active) await A.switchChild(c.id); say(n + ' est ajouté.'); render();
    });
    on('#unl', async function () { var r = await A.verifyPin($('#pin').value); if (r.ok) unlocked = true; else say(r.locked ? 'Trop d’essais. Réessayez dans ' + Math.ceil(r.retryInMs / 1000) + ' s.' : 'Code incorrect.', true); render(); });
    on('#sp', async function () { try { await A.setPin($('#np').value); unlocked = true; say('Code enregistré.'); } catch (e) { say('Le code doit avoir 4 chiffres.', true); } render(); });
    var cs = $('#cs'); if (cs) cs.addEventListener('change', async function () { await A.setConsent(cs.checked); say(cs.checked ? 'Accord enregistré.' : 'Accord retiré.'); render(); });
    on('#exp', async function () {
      var out = { account: Object.assign({}, acct, { pin: acct.pin ? 'défini' : null }), records: {} };
      for (var i = 0; i < acct.children.length; i++) out.records[acct.children[i].id] = await store.get('rec:' + acct.children[i].id);
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(out, null, 1)], { type: 'application/json' })); a.download = 'kalan-nafa-donnees.json'; a.click();
    });
    document.querySelectorAll('[data-act]').forEach(function (b) {
      var act = b.getAttribute('data-act'), id = b.getAttribute('data-id'); if (act === 'go') return;
      b.addEventListener('click', async function () {
        if (act === 'use') { await A.switchChild(id); say('Profil changé.'); }
        if (act === 'lvl') { await A.setLevel(id, document.querySelector('[data-lv="' + id + '"]').value); say('Niveau mis à jour.'); }
        if (act === 'del') {
          var c = acct.children.filter(function (x) { return x.id === id; })[0];
          if (!window.confirm('Supprimer le profil de ' + c.nick + ' et tous ses progrès ? Cette action est définitive.')) return;
          await A.removeChild(id); say('Profil supprimé.');
        }
        render();
      });
    });
  }
  render();
})();
