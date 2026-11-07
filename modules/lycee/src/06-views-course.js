/* ===== Cap Lycée — course page: Programme · Comprendre · S'exercer · Réviser · Évaluer ===== */
(function (root) {
  'use strict';
  var L = root.LYCEE, U = L.U, S = L.store, h = U.h, ui = L.ui;
  var TABS = [{ id: 'programme', label: '1 · Programme' }, { id: 'comprendre', label: '2 · Comprendre' }, { id: 'exercer', label: '3 · S’exercer' }, { id: 'reviser', label: '4 · Réviser' }, { id: 'evaluer', label: '5 · Évaluer' }];
  var MICON = ['○', '🔴', '🟠', '🟢'], MLABEL = ['Pas encore vu', 'À revoir', 'En cours', 'Maîtrisée'];

  L.route('/cours/:bid', function (main, p) { L.views.course(main, p.bid, 'programme'); });
  L.route('/cours/:bid/cours/:ch', function (main, p) { L.views.course(main, p.bid, 'cours', p.ch); });
  L.route('/cours/:bid/:tab', function (main, p) { L.views.course(main, p.bid, p.tab); });

  L.views.course = function (main, bid, tab, chap) {
    var b = L.byId[bid]; if (!b) { main.appendChild(h('div', { class: 'card' }, h('h2', null, 'Cours introuvable'), ui.link('#/matieres', 'Voir les matières'))); return; }
    var tabs = TABS.map(function (t) { return { id: t.id, label: t.label }; }); if (L.course(bid)) tabs.splice(1, 0, { id: 'cours', label: 'Cours' });
    tabs.forEach(function (t, i) { t.label = (i + 1) + ' · ' + t.label.replace(/^\d · /, ''); });
    if (!tabs.some(function (t) { return t.id === tab; })) tab = 'programme';
    var s = L.subject(b.subject), st = S.state;
    if (st.profile.role === 'student') { S.touch(bid); S.markDay(); S.save({ silent: true }); }
    var ringHost = h('div'), siblings = s.blocks.filter(function (o) { return o.id !== b.id; });
    function drawRing() { U.clear(ringHost); ringHost.appendChild(ui.ring(S.mastery(bid), '#fff')); }
    drawRing();
    var fav = st.bookmarks.indexOf(bid) !== -1;
    main.appendChild(h('div', { class: 'subject-hero', style: { '--sc': s.color } },
      h('div', { class: 'row between' },
        h('div', null, h('div', { class: 'small', style: { opacity: .9 } }, h('a', { href: '#/matiere/' + s.id, style: { color: '#fff' } }, s.name), ' › ', L.level(b.level).name + ' (' + L.level(b.level).grade + ')'),
          h('h2', null, s.icon + ' ' + b.title.replace(/ – .*$/, '') + ' · ' + L.level(b.level).name),
          h('div', { class: 'row', style: { marginTop: '.5rem' } }, siblings.map(function (o) { return h('a', { class: 'chip', href: '#/cours/' + o.id, style: { background: 'rgba(255,255,255,.2)', color: '#fff', textDecoration: 'none' } }, 'Voir ' + L.level(o.level).name); }),
            h('button', { type: 'button', class: 'chip', style: { border: 'none', cursor: 'pointer', background: 'rgba(255,255,255,.2)', color: '#fff' }, 'aria-pressed': fav ? 'true' : 'false', onclick: function (e) {
              var i = st.bookmarks.indexOf(bid); if (i === -1) st.bookmarks.push(bid); else st.bookmarks.splice(i, 1); S.save(); e.target.textContent = i === -1 ? '★ Favori' : '☆ Ajouter aux favoris'; e.target.setAttribute('aria-pressed', i === -1 ? 'true' : 'false'); } }, fav ? '★ Favori' : '☆ Ajouter aux favoris'))),
        h('div', { style: { '--sc': '#fff' } }, ringHost))));

    main.appendChild(ui.tabs(tabs, tab, function (id) { L.go('/cours/' + bid + '/' + id); }, s.color));
    var host = h('div', { id: 'tabhost', style: { '--sc': s.color } }); main.appendChild(host);
    var ctx = { chap: chap, b: b, s: s, bp: S.bp(bid), host: host, refresh: drawRing, redraw: function () { U.clear(host); draw[tab](ctx); } };
    draw[tab](ctx);
    var i = tabs.map(function (t) { return t.id; }).indexOf(tab);
    main.appendChild(h('div', { class: 'row between no-print', style: { marginTop: '1.5rem' } },
      i > 0 ? h('a', { class: 'btn secondary', href: '#/cours/' + bid + '/' + tabs[i - 1].id }, '← ' + tabs[i - 1].label) : h('span'),
      i < tabs.length - 1 ? h('a', { class: 'btn', href: '#/cours/' + bid + '/' + tabs[i + 1].id }, tabs[i + 1].label + ' →') : h('a', { class: 'btn ok', href: '#/matiere/' + s.id }, 'Terminé : retour à la matière')));
  };

  var draw = {}; L.views.draw = draw;

  /* ---------------- 1 · Programme ---------------- */
  draw.programme = function (c) {
    var b = c.b, bp = c.bp, host = c.host;
    host.appendChild(h('div', { class: 'card accent' }, h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, 'Cadre du programme'), ui.speakBtn(b.exigences)), h('p', { style: { marginTop: '.6rem' } }, b.exigences)));
    host.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Compétences visées'), h('p', { class: 'muted small' }, 'Cochez celles que vous savez déjà mettre en œuvre.'),
      h('ul', { class: 'clean' }, L.competences(b).map(function (k) {
        var id = 'cp' + k.i;
        return h('li', { style: { padding: '.3rem 0' } }, h('label', { class: 'row', style: { alignItems: 'flex-start', flexWrap: 'nowrap' } }, h('input', { type: 'checkbox', id: id, checked: !!bp.comp[k.i], onchange: function (e) { bp.comp[k.i] = e.target.checked ? 1 : 0; if (e.target.checked) S.addXP(2); S.save({ silent: true }); c.refresh(); } }),
          h('span', null, h('b', null, k.name), k.def ? ' : ' + k.def + '.' : '')));
      }))));
    var total = L.notionCount(b), counts = [0, 0, 0, 0];
    for (var i = 0; i < total; i++) counts[bp.notion[i] || 0]++;
    var summary = h('span', { class: 'small muted' });
    function upd() { var cn = [0, 0, 0, 0]; for (var j = 0; j < total; j++) cn[bp.notion[j] || 0]++; summary.textContent = '🟢 ' + cn[3] + ' · 🟠 ' + cn[2] + ' · 🔴 ' + cn[1] + ' · ○ ' + cn[0] + ' sur ' + total + ' notions'; }
    upd();
    var card = h('div', { class: 'card', style: { marginTop: '1rem' } }, h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, 'Contenus et notions'), summary),
      h('p', { class: 'muted small' }, 'Touchez le rond pour noter votre maîtrise : ○ pas vu → 🔴 à revoir → 🟠 en cours → 🟢 maîtrisée. La carte du programme alimente vos révisions.'));
    L.topics(b).forEach(function (t) {
      if (t.topic) card.appendChild(h('div', { class: 'topic' }, t.topic));
      t.items.forEach(function (it) {
        var btn = h('button', { type: 'button', class: 'mastery', 'data-m': bp.notion[it.idx] || 0, 'aria-label': 'Maîtrise de « ' + it.text + ' » : ' + MLABEL[bp.notion[it.idx] || 0] + '. Changer.', title: MLABEL[bp.notion[it.idx] || 0], onclick: function () {
          var m = ((bp.notion[it.idx] || 0) + 1) % 4; bp.notion[it.idx] = m; btn.setAttribute('data-m', m); btn.textContent = MICON[m]; btn.title = MLABEL[m]; btn.setAttribute('aria-label', 'Maîtrise de « ' + it.text + ' » : ' + MLABEL[m] + '. Changer.');
          if (m >= 2) S.addXP(1); S.save({ silent: true }); upd(); c.refresh(); } }, MICON[bp.notion[it.idx] || 0]);
        card.appendChild(h('div', { class: 'notion' }, btn, h('div', { style: { flex: 1 } }, it.text),
          h('div', { class: 'row no-print', style: { gap: '.2rem', flexWrap: 'nowrap' } },
            h('a', { class: 'btn ghost sm', href: '#/recherche?q=' + encodeURIComponent(it.text.split(/[(,]/)[0].trim()), title: 'Chercher cette notion dans tout le programme', 'aria-label': 'Chercher ' + it.text }, '🔎'),
            h('button', { type: 'button', class: 'btn ghost sm', title: 'Créer une fiche de recherche sur cette notion', 'aria-label': 'Créer une fiche sur ' + it.text, onclick: function () { L.newNote({ template: 'recherche', title: it.text.slice(0, 80), question: 'Comprendre « ' + it.text + ' » (' + L.blockLabel(b) + ')', bid: b.id }); } }, '📝'))));
      });
    });
    host.appendChild(card);
  };

  /* ---------------- 2 · Comprendre ---------------- */
  function tracks(b) {
    var t = b.approfondir.replace(/^(Pour approfondir|Ouvertures possibles|Prolongements|Pour aller plus loin|Approfondissements?)\s*:\s*/i, '');
    var parts = U.splitTop(t, ';'); if (parts.length === 1) { var c = U.splitTop(t, ','); if (c.length >= 2) parts = c; }
    return parts.map(function (x) { return U.trimDot(x); }).filter(Boolean);
  }
  draw.comprendre = function (c) {
    var b = c.b, bp = c.bp, host = c.host, s = c.s;
    host.appendChild(h('div', { class: 'card accent' }, h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, 'Illustration commentée'), ui.speakBtn(b.illustration)),
      h('p', { style: { marginTop: '.6rem' } }, b.illustration),
      h('div', { class: 'callout' }, h('b', null, 'Méthode pour comprendre en profondeur : '), '1) reformuler la situation avec vos mots ; 2) refaire l’exemple sans regarder ; 3) changer une donnée et recommencer ; 4) nommer la notion du programme utilisée.'),
      h('label', { class: 'field' }, 'Mon explication, avec mes mots', h('textarea', { placeholder: 'Que se passe-t-il ? Quelles notions sont mobilisées ? Quel résultat obtient-on ?', value: bp.explain || '', oninput: U.debounce(function (e) { bp.explain = e.target.value; S.save({ silent: true }); }, 500) })),
      h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { L.newNote({ template: 'resume', title: 'Explication : ' + L.blockLabel(b), body: 'Situation étudiée :\n' + b.illustration + '\n\nMon explication :\n' + (bp.explain || ''), bid: b.id }); } }, '📝 Envoyer vers le carnet'))));

    var tr = tracks(b);
    host.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Pour aller plus loin : pistes de recherche'), h('p', { class: 'muted small' }, 'Chaque piste devient une fiche de recherche guidée (question, ce que je sais, sources, plan, conclusion).'),
      h('div', { class: 'grid c2' }, tr.map(function (t) {
        var q = t.charAt(0).toUpperCase() + t.slice(1);
        return h('div', { class: 'result', style: { '--sc': s.color } }, h('h4', null, q),
          h('div', { class: 'row' },
            h('button', { type: 'button', class: 'btn sm', onclick: function () { L.newNote({ template: 'recherche', title: q.slice(0, 80), question: q + ' (' + L.blockLabel(b) + ')', bid: b.id }); } }, '📝 Mener cette recherche'),
            h('a', { class: 'btn sm secondary', href: '#/recherche?q=' + encodeURIComponent(t.split(/[:(]/)[0].slice(0, 60)) }, '🔎 Dans le programme'),
            ui.ext(L.eduscolSearch(t.slice(0, 80) + ' ' + s.name), '🏛️ Éduscol', 'btn sm secondary'), ui.ext(L.wikiSearch(t.split(/[:(]/)[0].slice(0, 80)), '🌐 Wikipédia', 'btn sm secondary')));
      }))));

    var rel = L.related(b, 5);
    if (rel.length) host.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Liens avec d’autres disciplines'), h('p', { class: 'muted small' }, 'Cours qui partagent du vocabulaire avec celui-ci (calculé à partir du programme).'),
      h('ul', { class: 'clean' }, rel.map(function (r) { return h('li', { style: { padding: '.3rem 0' } }, h('a', { href: '#/cours/' + r.block.id }, L.subject(r.block.subject).icon + ' ' + L.blockLabel(r.block)), h('span', { class: 'muted small' }, ' — mots communs : ' + r.words.join(', '))); }))));

    var sib = s.blocks.filter(function (o) { return o.id !== b.id; });
    if (sib.length) host.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Avant et après'), h('div', { class: 'grid c2' }, sib.map(function (o) {
      var rel2 = L.LEVELS.map(function (l) { return l.id; }).indexOf(o.level) < L.LEVELS.map(function (l) { return l.id; }).indexOf(b.level);
      return h('div', { class: 'callout' }, h('b', null, (rel2 ? 'Vu avant — ' : 'À venir — ') + L.level(o.level).name), h('ul', { class: 'plain' }, o.contenus.slice(0, 4).map(function (x) { return h('li', null, x.length > 150 ? x.slice(0, 147) + '…' : x); })), h('a', { href: '#/cours/' + o.id }, 'Ouvrir le cours'));
    }))));
  };

  /* ---------------- 3 · S'exercer ---------------- */
  draw.exercer = function (c) {
    var b = c.b, bp = c.bp, host = c.host;
    host.appendChild(h('div', { class: 'callout' }, h('b', null, 'Comment s’exercer : '), 'cherchez d’abord sur papier ou dans la zone de réponse, puis affichez le corrigé et notez-vous honnêtement. Les exercices ratés rejoignent vos cartes de révision.'));
    b.exercices.forEach(function (e, i) {
      var rec = bp.ex[i] || {}, key = 'ex:' + b.id + ':' + i;
      var ans = h('textarea', { placeholder: 'Ma réponse…', 'aria-label': 'Ma réponse à l’exercice ' + (i + 1), value: rec.a || '', oninput: U.debounce(function (ev) { var r = bp.ex[i] || (bp.ex[i] = {}); r.a = ev.target.value; S.save({ silent: true }); }, 500) });
      var corr = h('div', { class: 'hidden' });
      var rateBox = h('div', { class: 'row' });
      function rateBtns() {
        U.clear(rateBox);
        [['ok', '✅ Réussi', 'ok', 5, 3], ['part', '🟡 En partie', 'warn', 3, 2], ['ko', '❌ À revoir', 'danger', 1, 1]].forEach(function (r) {
          rateBox.appendChild(h('button', { type: 'button', class: 'btn sm ' + ((bp.ex[i] && bp.ex[i].r === r[0]) ? r[2] : 'secondary'), onclick: function () {
            var rr = bp.ex[i] || (bp.ex[i] = {}), first = !rr.r; rr.r = r[0]; rr.t = U.today(); if (first) S.addXP(r[3]);
            if (!S.state.srs[key]) S.state.srs[key] = { box: r[0] === 'ok' ? 3 : 1, due: r[0] === 'ok' ? U.addDays(U.today(), 3) : U.today(), seen: 0 };
            else if (r[0] !== 'ok') S.state.srs[key].due = U.today();
            S.save({ silent: true }); rateBtns(); c.refresh(); ui.toast(r[0] === 'ok' ? 'Bravo !' : 'Ajouté à vos révisions'); } }, r[1]));
        });
      }
      rateBtns();
      var showBtn = h('button', { type: 'button', class: 'btn sm', onclick: function () { corr.classList.remove('hidden'); showBtn.classList.add('hidden'); } }, 'Voir le corrigé');
      U.append(corr, [h('div', { class: 'callout ok' }, h('b', null, 'Corrigé : '), e.a.split('\n').map(function (ln, j) { return h('div', { style: ln.indexOf('    ') === 0 ? { fontFamily: 'var(--font-mono)' } : null }, ln); })), h('p', { class: 'small bold' }, 'Comment vous êtes-vous débrouillé ?'), rateBox]);
      if (rec.r) { corr.classList.remove('hidden'); showBtn.classList.add('hidden'); }
      host.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, 'Exercice ' + (i + 1)), rec.r ? h('span', { class: 'chip ' + (rec.r === 'ok' ? 'ok' : rec.r === 'part' ? 'warn' : 'bad') }, rec.r === 'ok' ? 'Réussi' : rec.r === 'part' ? 'En partie' : 'À revoir') : null),
        h('p', { style: { marginTop: '.5rem', fontWeight: 600 } }, e.q), ans, h('div', { style: { marginTop: '.5rem' } }, showBtn, corr)));
    });
    var qz = h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Quiz sur ce cours'), h('p', { class: 'muted small' }, 'Questions à choix multiples générées à partir du programme : listes à compléter, compétences, niveaux.'),
      h('button', { type: 'button', class: 'btn', onclick: function () {
        var qs = L.buildQuiz([b], 10); if (qs.length < 3) { ui.toast('Pas assez de contenu pour un quiz sur ce cours : utilisez les cartes.'); return; }
        U.clear(host); host.appendChild(h('button', { type: 'button', class: 'btn sm secondary', onclick: c.redraw }, '← Retour aux exercices')); ui.quizSession(host, qs, { title: 'Quiz · ' + L.blockLabel(b), color: c.s.color, onDone: c.refresh }); } }, '▶ Lancer un quiz de ' + Math.min(10, Math.max(3, L.buildQuiz([b], 10).length)) + ' questions'));
    host.appendChild(qz);
  };

  /* ---------------- 4 · Réviser ---------------- */
  draw.reviser = function (c) {
    var b = c.b, host = c.host, st = S.state, cards = L.cardsFor(b);
    var inSrs = cards.filter(function (k) { return st.srs[k.key]; }).length, due = S.dueKeys({ bid: b.id }), fresh = S.newKeys([b]);
    host.appendChild(h('div', { class: 'grid c3' },
      h('div', { class: 'card center' }, h('div', { class: 'bold', style: { fontSize: '1.6rem' } }, String(cards.length)), h('div', { class: 'small muted' }, 'cartes pour ce cours')),
      h('div', { class: 'card center' }, h('div', { class: 'bold', style: { fontSize: '1.6rem' } }, String(inSrs)), h('div', { class: 'small muted' }, 'en cours d’apprentissage')),
      h('div', { class: 'card center' }, h('div', { class: 'bold', style: { fontSize: '1.6rem', color: due.length ? 'var(--c-warn)' : 'var(--c-ok)' } }, String(due.length)), h('div', { class: 'small muted' }, 'à revoir aujourd’hui'))));
    function start(keys, title) {
      if (!keys.length) { ui.toast('Aucune carte dans cette sélection.'); return; }
      U.clear(host); host.appendChild(h('button', { type: 'button', class: 'btn sm secondary', onclick: c.redraw }, '← Retour')); ui.flashSession(host, keys, { title: title, onDone: c.refresh });
    }
    host.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Séance de cartes mémoire'), h('p', { class: 'muted small' }, 'Méthode des boîtes de Leitner : plus vous réussissez une carte, plus elle revient espacée (1, 3, 7, 14, 30 jours).'),
      h('div', { class: 'row' },
        h('button', { type: 'button', class: 'btn warn', disabled: !due.length, onclick: function () { start(due, 'Cartes dues · ' + L.blockLabel(b)); } }, '⏰ Revoir les cartes dues (' + due.length + ')'),
        h('button', { type: 'button', class: 'btn', disabled: !fresh.length, onclick: function () { var ks = fresh.slice(0, 10); ks.forEach(function (k) { S.addToSrs(k); }); S.save({ silent: true }); start(ks, 'Nouvelles cartes · ' + L.blockLabel(b)); } }, '✨ Apprendre ' + Math.min(10, fresh.length) + ' nouvelles cartes'),
        h('button', { type: 'button', class: 'btn secondary', onclick: function () { start(U.shuffle(cards.map(function (k) { return k.key; })), 'Parcours libre · ' + L.blockLabel(b)); } }, '🔀 Tout parcourir'))));

    // weak notions
    var weak = []; L.topics(b).forEach(function (t) { t.items.forEach(function (it) { var m = c.bp.notion[it.idx] || 0; if (m === 1 || m === 2) weak.push({ it: it, m: m, topic: t.topic }); }); });
    if (weak.length) host.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Notions à revoir'), h('ul', { class: 'clean' }, weak.map(function (w) { return h('li', { style: { padding: '.25rem 0' } }, MICON[w.m] + ' ', h('b', null, w.topic ? w.topic + ' — ' : ''), w.it.text); }))));

    // synthesis sheet
    var sheet = h('div', { class: 'card', style: { marginTop: '1rem' } }, h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, 'Fiche de synthèse'), h('button', { type: 'button', class: 'btn sm secondary no-print', onclick: function () { window.print(); } }, '🖨️ Imprimer')),
      h('p', { class: 'muted small' }, 'Générée à partir du programme : à compléter avec vos exemples.'),
      h('h4', null, 'Cadre'), h('p', null, b.exigences), h('h4', null, 'Compétences'), h('ul', { class: 'plain' }, b.competences.map(function (x) { return h('li', null, x); })),
      h('h4', null, 'Notions clés'), h('ul', { class: 'plain' }, b.contenus.map(function (x) { return h('li', null, x); })),
      h('h4', null, 'Exemple travaillé'), h('p', null, b.illustration), h('h4', null, 'Exercices types'), h('ol', { class: 'plain' }, b.exercices.map(function (e) { return h('li', null, h('div', null, e.q), h('div', { class: 'muted small' }, 'Corrigé : ' + e.a)); })));
    host.appendChild(sheet);

    // custom card
    var f = h('input', { type: 'text', placeholder: 'Question / notion' }), bk = h('textarea', { placeholder: 'Réponse / définition' });
    host.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Créer ma propre carte'), ui.field('Recto', f), ui.field('Verso', bk),
      h('button', { type: 'button', class: 'btn sm', onclick: function () { if (!f.value.trim() || !bk.value.trim()) { ui.toast('Remplissez le recto et le verso.'); return; } var card = { id: U.uid('cu'), bid: b.id, front: f.value.trim(), back: bk.value.trim(), created: Date.now() }; S.state.cards.push(card); S.addToSrs('cu:' + card.id); S.save(); f.value = ''; bk.value = ''; ui.toast('Carte ajoutée à vos révisions'); c.redraw(); } }, 'Ajouter la carte'),
      (st.cards.filter(function (k) { return k.bid === b.id; }).length ? h('ul', { class: 'plain small', style: { marginTop: '.6rem' } }, st.cards.filter(function (k) { return k.bid === b.id; }).map(function (k) { return h('li', null, k.front + ' → ' + k.back + ' ', h('button', { type: 'button', class: 'btn ghost sm', 'aria-label': 'Supprimer la carte', onclick: function () { st.cards = st.cards.filter(function (z) { return z.id !== k.id; }); delete st.srs['cu:' + k.id]; st.deleted[k.id] = Date.now(); S.save(); c.redraw(); } }, '🗑')); })) : null)));
  };

  /* ---------------- 5 · Évaluer ---------------- */
  draw.evaluer = function (c) {
    var b = c.b, bp = c.bp, host = c.host, mins = L.examMinutes(b), parts = L.examParts(b);
    var total = parts.reduce(function (a, p) { return a + p.points; }, 0);
    host.appendChild(h('div', { class: 'card accent' }, h('h3', null, 'Sujet d’examen blanc'), h('p', { class: 'bold' }, b.examen.title),
      h('div', { class: 'table-wrap' }, h('table', { class: 'data' }, h('thead', null, h('tr', null, (b.examen.rows[0] || []).map(function (x) { return h('th', null, x); }))), h('tbody', null, (b.examen.rows || []).slice(1).map(function (r) { return h('tr', null, r.map(function (x) { return h('td', null, x); })); })))),
      h('p', { class: 'muted small', style: { marginTop: '.6rem' } }, 'Ce sujet est un canevas : votre enseignant peut le compléter avec des documents et un barème détaillé (voir « Limites et recommandations » dans Repères).'),
      bp.exam ? h('div', { class: 'callout ok' }, 'Dernier essai : ' + U.fmtDate(bp.exam.date) + ' — ' + Math.round((bp.exam.secs || 0) / 60) + ' min sur ' + mins + ' min.') : null,
      h('button', { type: 'button', class: 'btn warn', onclick: function () { startExam(c, mins, parts, total); } }, '⏱️ Passer l’épreuve en conditions réelles (' + (mins >= 60 ? Math.floor(mins / 60) + ' h' + (mins % 60 ? ' ' + mins % 60 : '') : mins + ' min') + ')')));

    // criteria grid
    var grid = L.grid(b), sel = (bp.evalDraft && bp.evalDraft.levels) || (bp.eval && bp.eval.levels) || [], scores = (bp.evalDraft && bp.evalDraft.scores) || (bp.eval && bp.eval.scores) || [];
    var sum = h('div', { class: 'bold', style: { fontSize: '1.3rem' } });
    function recompute() {
      var tot = 0, mx = 0; grid.forEach(function (g, i) { mx += g.max; tot += parseFloat(scores[i]) || 0; });
      sum.textContent = 'Total : ' + (Math.round(tot * 10) / 10).toString().replace('.', ',') + ' / ' + mx; sum.dataset.tot = tot; sum.dataset.max = mx;
      bp.evalDraft = { levels: sel.slice(), scores: scores.slice() }; S.save({ silent: true });
    }
    var gcard = h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Fiche d’évaluation critériée (auto-évaluation)'), h('p', { class: 'muted small' }, 'Pour chaque critère, choisissez le niveau qui décrit votre copie, puis ajustez la note dans la fourchette indiquée. Demandez à un camarade ou à votre enseignant de confirmer.'));
    grid.forEach(function (g, i) {
      var inp = h('input', { type: 'number', min: 0, max: g.max, step: 0.5, value: scores[i] != null ? scores[i] : '', 'aria-label': 'Note pour ' + g.name, style: { width: '6rem' }, oninput: function (e) { scores[i] = e.target.value === '' ? null : U.clamp(parseFloat(e.target.value) || 0, 0, g.max); recompute(); } });
      var opts = g.levels.map(function (lv, j) {
        return h('label', { class: 'opt', style: { display: 'flex', gap: '.5rem', alignItems: 'flex-start' } }, h('input', { type: 'radio', name: 'cr' + i, checked: sel[i] === j, onchange: function () { sel[i] = j; scores[i] = Math.round(((lv.min + lv.max) / 2) * 2) / 2; inp.value = scores[i]; recompute(); } }),
          h('span', null, h('b', null, L.GRID_LEVELS[j] + ' (' + lv.min + '–' + lv.max + ')'), h('br'), h('span', { class: 'small muted' }, lv.text)));
      });
      gcard.appendChild(h('div', { style: { margin: '1rem 0', paddingBottom: '.6rem', borderBottom: '1px dashed var(--c-line)' } }, h('div', { class: 'row between' }, h('h4', { style: { margin: 0 } }, g.name), h('span', { class: 'chip' }, 'barème /' + g.max)), opts, h('label', { class: 'row small' }, 'Ma note : ', inp, ' / ' + g.max)));
    });
    gcard.appendChild(sum);
    var comment = h('textarea', { placeholder: 'Appréciation et conseils de progression (points forts, 2 priorités pour la prochaine fois)…', 'aria-label': 'Appréciation', value: (bp.eval && bp.eval.comment) || '' });
    gcard.appendChild(h('div', { style: { marginTop: '.6rem' } }, comment));
    gcard.appendChild(h('div', { class: 'row', style: { marginTop: '.6rem' } }, h('button', { type: 'button', class: 'btn ok', onclick: function () {
      var tot = parseFloat(sum.dataset.tot) || 0, mx = parseFloat(sum.dataset.max) || 20;
      if (!tot && !sel.length) { ui.toast('Choisissez au moins un niveau.'); return; }
      var first = !bp.eval; bp.eval = { score: tot, max: mx, date: U.today(), levels: sel.slice(), scores: scores.slice(), comment: comment.value }; bp.evalHist = (bp.evalHist || []).concat([{ d: U.today(), s: tot, m: mx }]).slice(-12); if (first) S.addXP(15); S.save(); c.refresh(); ui.toast('Évaluation enregistrée : ' + tot + '/' + mx); c.redraw(); } }, '💾 Enregistrer mon évaluation'),
      h('button', { type: 'button', class: 'btn secondary no-print', onclick: function () { window.print(); } }, '🖨️ Imprimer la fiche')));
    host.appendChild(gcard); recompute();
    if (bp.evalHist && bp.evalHist.length) host.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Historique'), h('ul', { class: 'plain' }, bp.evalHist.slice().reverse().map(function (e) { return h('li', null, U.fmtDate(e.d) + ' : ' + e.s + ' / ' + e.m); }))));
  };

  /* exam mode: countdown + answer areas */
  function startExam(c, mins, parts, total) {
    var host = c.host, b = c.b, bp = c.bp, secs = mins * 60, started = Date.now(), running = true, answers = {};
    U.clear(host);
    var clock = h('div', { class: 'timer', 'aria-live': 'off' }), warn = h('div', { class: 'callout warn hidden' }, '⚠ Il reste moins de 10 minutes.');
    function paint() { var m = Math.floor(Math.max(0, secs) / 60), s = Math.max(0, secs) % 60; clock.textContent = (m >= 60 ? Math.floor(m / 60) + ':' + U.pad(m % 60) : U.pad(m)) + ':' + U.pad(s); }
    paint();
    var iv = setInterval(function () { if (!document.body.contains(clock)) { clearInterval(iv); return; } secs--; paint(); if (secs === 600) warn.classList.remove('hidden'); if (secs <= 0) { clearInterval(iv); finish(true); } }, 1000);
    function finish(auto) {
      if (!running) return; running = false; clearInterval(iv);
      var used = Math.min(mins * 60, Math.round((Date.now() - started) / 1000)), first = !bp.exam;
      bp.exam = { date: U.today(), secs: used, answers: answers }; if (first) S.addXP(20); else S.addXP(5); S.save(); c.refresh();
      ui.toast(auto ? 'Temps écoulé !' : 'Épreuve terminée'); c.redraw();
      var el = document.getElementById('tabhost'); if (el) el.insertBefore(h('div', { class: 'callout ok' }, h('b', null, 'Épreuve terminée. '), 'Comparez avec vos cours, puis remplissez la fiche d’évaluation ci-dessous.'), el.firstChild);
    }
    host.appendChild(h('div', { class: 'card', style: { position: 'sticky', top: '4.2rem', zIndex: 5 } }, h('div', { class: 'row between' }, h('div', null, h('b', null, b.examen.title), h('div', { class: 'small muted' }, 'Sans notes ni cours. Travaillez comme le jour de l’épreuve.')), clock), warn));
    parts.forEach(function (p, i) {
      host.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, p.part), h('span', { class: 'chip' }, p.points + ' pt' + (p.points > 1 ? 's' : ''))), h('p', null, p.task),
        h('textarea', { style: { minHeight: '9rem' }, 'aria-label': 'Réponse : ' + p.part, placeholder: 'Rédigez ici ou sur votre copie…', oninput: function (e) { answers[i] = e.target.value; } })));
    });
    host.appendChild(h('div', { class: 'row', style: { marginTop: '1rem' } }, h('button', { type: 'button', class: 'btn ok', onclick: function () { finish(false); } }, 'Rendre ma copie'), h('button', { type: 'button', class: 'btn secondary', onclick: function () { running = false; clearInterval(iv); c.redraw(); } }, 'Abandonner')));
  }
})(window);
