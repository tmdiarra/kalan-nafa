/* ===== Cap Lycée — deep research: curriculum search and the research notebook ===== */
(function (root) {
  'use strict';
  var L = root.LYCEE, U = L.U, S = L.store, h = U.h, ui = L.ui;

  /* ---------- Notebook model ---------- */
  var TEMPLATES = {
    recherche: function (o) { return 'QUESTION DE RECHERCHE\n' + (o.question || '') + '\n\n1. CE QUE JE SAIS DÉJÀ\n- \n\n2. CE QUE JE CHERCHE (sous-questions, mots-clés)\n- \n\n3. SOURCES (à consigner dans le tableau « Sources » ci-dessous)\n\n4. PLAN EN TROIS TEMPS\nI. \nII. \nIII. \n\n5. CONCLUSION PROVISOIRE ET LIMITES\n\n6. QUESTIONS FLASH POUR MES CARTES\n(une par ligne, avec deux-points doublés entre question et réponse)\n'; },
    resume: function (o) { return o.body || 'IDÉES PRINCIPALES\n- \n\nDÉFINITIONS À RETENIR\n- \n\nEXEMPLE QUI ILLUSTRE\n\nCE QUE JE N’AI PAS COMPRIS\n- \n'; },
    lecture: function () { return 'RÉFÉRENCE\n\nIDÉE CENTRALE EN UNE PHRASE\n\nARGUMENTS OU ÉPISODES\n- \n\nCITATIONS UTILES (avec la page)\n- \n\nMON AVIS ARGUMENTÉ\n'; },
    libre: function (o) { return o.body || ''; }
  };
  L.newNote = function (o) {
    var n = { id: U.uid('n'), title: o.title || 'Sans titre', body: (TEMPLATES[o.template || 'libre'] || TEMPLATES.libre)(o), tags: o.tags || (o.template === 'recherche' ? ['recherche'] : []), sources: o.sources || [], bid: o.bid || null, created: Date.now(), updated: Date.now() };
    S.state.notes.unshift(n); S.save(); L.go('/carnet?open=' + n.id); return n;
  };
  function biblio(n) {
    return (n.sources || []).filter(function (s) { return s.label || s.url; }).slice().sort(function (a, b) { return (a.label || '').localeCompare(b.label || '', 'fr'); }).map(function (s) {
      return (s.label || 'Source sans titre') + (s.url ? '. ' + s.url.replace(/^https?:\/\/(www\.)?/, function (m) { return m.indexOf('www') !== -1 ? 'www.' : m; }) : '') + (s.date ? ' (consulté le ' + U.fmtDate(s.date) + ')' : '') + '.';
    }).join('\n');
  }
  function toMarkdown(n) {
    var b = n.bid && L.byId[n.bid];
    return '# ' + n.title + '\n\n' + (b ? '*Cours : ' + L.blockLabel(b) + '*\n\n' : '') + (n.tags.length ? 'Étiquettes : ' + n.tags.join(', ') + '\n\n' : '') + n.body + '\n\n## Sources\n\n' + (biblio(n) || '(aucune)') + '\n';
  }

  /* ---------- Search ---------- */
  L.route('/recherche', function (main, p, q) {
    var st = S.state, query = q.q || '', f = { subject: q.subject || '', level: q.level || '', section: q.section || '' };
    main.appendChild(h('h2', null, 'Recherche approfondie'));
    main.appendChild(h('p', { class: 'muted' }, 'Cherchez une notion dans les 34 cours à la fois (accents et majuscules ignorés), puis transformez vos trouvailles en fiche de recherche sourcée.'));
    var inp = h('input', { type: 'search', value: query, placeholder: 'ex : dérivation, énergie, argumentation, Lumières, algorithme…', 'aria-label': 'Rechercher dans le programme', style: { fontSize: '1.1rem' } });
    function go(extra) {
      var qs = ['q=' + encodeURIComponent(inp.value.trim())]; ['subject', 'level', 'section'].forEach(function (k) { var v = extra && extra[k] !== undefined ? extra[k] : f[k]; if (v) qs.push(k + '=' + encodeURIComponent(v)); });
      L.go('/recherche?' + qs.join('&'));
    }
    var selS = h('select', { 'aria-label': 'Matière', onchange: function (e) { go({ subject: e.target.value }); } }, [h('option', { value: '' }, 'Toutes les matières')].concat(L.SUBJECTS.map(function (s) { return h('option', { value: s.id, selected: f.subject === s.id }, s.name); })));
    var selL = h('select', { 'aria-label': 'Niveau', onchange: function (e) { go({ level: e.target.value }); } }, [h('option', { value: '' }, 'Tous les niveaux')].concat(L.LEVELS.map(function (l) { return h('option', { value: l.id, selected: f.level === l.id }, l.name); })));
    var selR = h('select', { 'aria-label': 'Rubrique', onchange: function (e) { go({ section: e.target.value }); } }, [h('option', { value: '' }, 'Toutes les rubriques')].concat(Object.keys(L.SECTION_LABELS).map(function (k) { return h('option', { value: k, selected: f.section === k }, L.SECTION_LABELS[k]); })));
    main.appendChild(h('form', { class: 'card', onsubmit: function (e) { e.preventDefault(); go(); } }, h('div', { class: 'row', style: { flexWrap: 'nowrap' } }, inp, h('button', { type: 'submit', class: 'btn' }, 'Chercher')), h('div', { class: 'grid c3', style: { marginTop: '.6rem' } }, selS, selL, selR)));

    var layout = h('div', { class: 'grid', style: { gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))', marginTop: '1rem', alignItems: 'start' } });
    var left = h('div'), right = h('div', { class: 'stack' }); layout.appendChild(h('div', { style: { gridColumn: 'span 2' } }, left)); layout.appendChild(right);
    layout.style.gridTemplateColumns = 'minmax(0,2fr) minmax(260px,1fr)'; if (root.innerWidth < 860) layout.style.gridTemplateColumns = '1fr';
    layout.firstChild.style.gridColumn = 'auto';
    main.appendChild(layout);

    if (query.trim()) {
      if (st.searches.indexOf(query.trim()) === -1) { st.searches.unshift(query.trim()); st.searches = st.searches.slice(0, 15); S.save({ silent: true }); }
      var res = L.search(query, f), hits = res.hits;
      left.appendChild(h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, hits.length + ' cours concerné' + (hits.length > 1 ? 's' : '')), h('button', { type: 'button', class: 'btn sm', onclick: function () { L.newNote({ template: 'recherche', title: 'Recherche : ' + query.trim(), question: query.trim(), tags: ['recherche'] }); } }, '📝 Créer une fiche à partir de cette recherche')));
      if (!hits.length) {
        left.appendChild(h('div', { class: 'callout warn', style: { marginTop: '.8rem' } }, 'Aucun résultat pour tous les mots. Essayez un seul mot-clé, retirez un filtre, ou cherchez ailleurs (liens à droite).'));
        if (res.tokens.length > 1) left.appendChild(h('p', null, 'Essayez : ', res.tokens.map(function (t) { return h('a', { href: '#/recherche?q=' + encodeURIComponent(t), style: { marginRight: '.6rem' } }, t); })));
      }
      hits.slice(0, 30).forEach(function (r) {
        var b = L.byId[r.bid], s = L.subject(b.subject);
        left.appendChild(h('div', { class: 'result', style: { '--sc': s.color, marginTop: '.7rem' } },
          h('div', { class: 'row between' }, h('h4', null, s.icon + ' ', h('a', { href: '#/cours/' + b.id }, L.blockLabel(b))), h('span', { class: 'chip' }, r.entries.length + ' passage' + (r.entries.length > 1 ? 's' : ''))),
          r.entries.slice(0, 4).map(function (e) {
            var txt = e.text.length > 260 ? e.text.slice(0, 257) + '…' : e.text;
            return h('p', { class: 'small', style: { margin: '.35rem 0' } }, h('span', { class: 'chip', style: { marginRight: '.4rem' } }, L.SECTION_LABELS[e.section]), U.highlight(txt, res.tokens), ' ', h('a', { href: '#/cours/' + b.id + '/' + L.sectionTab(e.section), 'aria-label': 'Ouvrir ' + L.SECTION_LABELS[e.section] + ' dans ' + L.blockLabel(b) }, '→'));
          }), r.entries.length > 4 ? h('div', { class: 'small muted' }, '+ ' + (r.entries.length - 4) + ' autre(s) passage(s) dans ce cours') : null));
      });
      if (hits.length > 30) left.appendChild(h('p', { class: 'muted small' }, 'Affichage des 30 meilleurs cours : précisez votre recherche pour voir la suite.'));
    } else {
      left.appendChild(h('div', { class: 'card' }, h('h3', null, 'Par où commencer ?'), h('p', null, 'Idées de recherches transversales :'), h('div', { class: 'row' }, ['fonction', 'énergie', 'argumentation', 'évolution', 'algorithme', 'Europe', 'climat', 'probabilité', 'Lumières', 'données'].map(function (w) { return h('a', { class: 'chip', href: '#/recherche?q=' + encodeURIComponent(w), style: { textDecoration: 'none', fontSize: '.9rem' } }, w); }))));
      if (st.searches.length) left.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Mes dernières recherches'), h('div', { class: 'row' }, st.searches.map(function (w) { return h('a', { class: 'chip', href: '#/recherche?q=' + encodeURIComponent(w), style: { textDecoration: 'none' } }, w); }))));
    }

    // right column: external sources + method
    var qq = query.trim();
    right.appendChild(h('div', { class: 'card' }, h('h3', null, qq ? 'Aller plus loin sur « ' + qq + ' »' : 'Sources fiables'),
      h('ul', { class: 'sources plain' }, qq ? [
        h('li', null, ui.ext(L.eduscolSearch(qq), 'Éduscol (ressources officielles)')), h('li', null, ui.ext(L.wikiSearch(qq), 'Wikipédia (pour une première vue)')),
        h('li', null, ui.ext('https://gallica.bnf.fr/services/engine/search/sru?operation=searchRetrieve&query=' + encodeURIComponent('(gallica all "' + qq + '")'), 'Gallica (documents anciens)')),
        h('li', null, ui.ext('https://www.lumni.fr/recherche?q=' + encodeURIComponent(qq), 'Lumni (vidéos de cours)')), h('li', null, ui.ext(L.webSearch(qq), 'Recherche web générale'))] : L.SOURCES.slice(0, 6).map(function (s) { return h('li', null, ui.ext(s.url, s.label)); })),
      h('p', { class: 'muted small' }, 'Les liens ouvrent des sites externes. Évaluez toujours la fiabilité (fiche source dans le carnet).')));
    right.appendChild(h('div', { class: 'card' }, h('h3', null, 'Méthode en 6 étapes'),
      h('ol', { class: 'plain small' }, ['Formuler une question précise (qui, quoi, pourquoi, comment ?).', 'Lister ce que l’on sait déjà et les mots-clés.', 'Chercher d’abord dans le programme, puis dans des sources officielles.', 'Noter chaque source : auteur, date, type, lien, date de consultation.', 'Recouper au moins deux sources indépendantes.', 'Rédiger un plan en trois temps, conclure et citer ses sources.'].map(function (x) { return h('li', null, x); }))));
  });

  /* ---------- Notebook ---------- */
  L.route('/carnet', function (main, p, q) {
    var st = S.state, openId = q.open || null, tag = q.tag || '';
    main.appendChild(h('div', { class: 'row between' }, h('h2', { style: { margin: 0 } }, 'Carnet de recherche'),
      h('div', { class: 'row' }, [['recherche', '🔎 Fiche de recherche'], ['resume', '📄 Résumé de cours'], ['lecture', '📚 Fiche de lecture'], ['libre', '✏️ Note libre']].map(function (t) { return h('button', { type: 'button', class: 'btn sm' + (t[0] === 'recherche' ? '' : ' secondary'), onclick: function () { L.newNote({ template: t[0], title: t[1].replace(/^\S+\s/, '') + ' du ' + U.fmtDate(U.today()) }); } }, t[1]); }))));
    var layout = h('div', { style: { display: 'grid', gridTemplateColumns: root.innerWidth < 860 ? '1fr' : 'minmax(240px,1fr) minmax(0,2.4fr)', gap: '1rem', marginTop: '1rem', alignItems: 'start' } });
    var list = h('div', { class: 'card' }), editor = h('div'); layout.appendChild(list); layout.appendChild(editor); main.appendChild(layout);

    var tags = {}; st.notes.forEach(function (n) { n.tags.forEach(function (t) { tags[t] = (tags[t] || 0) + 1; }); });
    var shown = st.notes.filter(function (n) { return !tag || n.tags.indexOf(tag) !== -1; });
    var search = h('input', { type: 'search', placeholder: 'Filtrer mes notes…', 'aria-label': 'Filtrer les notes', oninput: function () { drawList(); } });
    var ul = h('ul', { class: 'clean' });
    function drawList() {
      U.clear(ul); var f = U.norm(search.value);
      shown.filter(function (n) { return !f || U.norm(n.title + ' ' + n.body).indexOf(f) !== -1; }).forEach(function (n) {
        ul.appendChild(h('li', null, h('a', { href: '#/carnet?open=' + n.id + (tag ? '&tag=' + encodeURIComponent(tag) : ''), style: { display: 'block', padding: '.5rem .4rem', borderRadius: '8px', textDecoration: 'none', background: n.id === openId ? 'var(--c-primary-soft)' : 'transparent', color: 'inherit' } }, h('b', null, n.title), h('div', { class: 'small muted' }, U.fmtDate(new Date(n.updated).toISOString().slice(0, 10)) + (n.sources.length ? ' · ' + n.sources.length + ' source' + (n.sources.length > 1 ? 's' : '') : '')))));
      });
      if (!ul.firstChild) ul.appendChild(h('li', { class: 'muted small' }, st.notes.length ? 'Aucune note ne correspond.' : 'Aucune note. Créez-en une avec les boutons ci-dessus, ou depuis un cours (📝).'));
    }
    list.appendChild(search);
    if (Object.keys(tags).length) list.appendChild(h('div', { class: 'row', style: { margin: '.5rem 0' } }, h('a', { class: 'chip' + (!tag ? ' ok' : ''), href: '#/carnet', style: { textDecoration: 'none' } }, 'Tout'), Object.keys(tags).map(function (t) { return h('a', { class: 'chip' + (tag === t ? ' ok' : ''), href: '#/carnet?tag=' + encodeURIComponent(t), style: { textDecoration: 'none' } }, '#' + t); })));
    list.appendChild(ul); drawList();

    var note = openId && st.notes.filter(function (n) { return n.id === openId; })[0];
    if (!note) { editor.appendChild(h('div', { class: 'card center muted' }, h('p', null, st.notes.length ? 'Choisissez une note à gauche.' : 'Votre carnet est vide.'), h('p', null, 'Une bonne fiche de recherche contient une question, un plan, des sources évaluées et des questions flash pour vos cartes.'))); return; }

    var save = U.debounce(function () { note.updated = Date.now(); S.save({ silent: true }); S.checkBadges(); }, 600);
    var title = h('input', { type: 'text', value: note.title, 'aria-label': 'Titre', style: { fontSize: '1.2rem', fontWeight: 700 }, oninput: function (e) { note.title = e.target.value; save(); } });
    var body = h('textarea', { 'aria-label': 'Contenu de la note', style: { minHeight: '22rem', fontFamily: 'var(--font-mono)', fontSize: '.95rem' }, value: note.body, oninput: function (e) { note.body = e.target.value; save(); } });
    var tagIn = h('input', { type: 'text', value: note.tags.join(', '), placeholder: 'étiquettes séparées par des virgules', 'aria-label': 'Étiquettes', oninput: function (e) { note.tags = e.target.value.split(',').map(function (t) { return t.trim().replace(/^#/, ''); }).filter(Boolean); save(); } });
    var link = h('select', { 'aria-label': 'Cours lié', onchange: function (e) { note.bid = e.target.value || null; save(); } }, [h('option', { value: '' }, '— aucun cours lié —')].concat(L.blocks.map(function (b) { return h('option', { value: b.id, selected: note.bid === b.id }, L.blockLabel(b)); })));

    var srcBox = h('div');
    function drawSources() {
      U.clear(srcBox);
      note.sources.forEach(function (s, i) {
        var score = ['author', 'date', 'primary', 'cross'].filter(function (k) { return s[k]; }).length;
        function chk(k, label) { return h('label', { class: 'row small', style: { flexWrap: 'nowrap' } }, h('input', { type: 'checkbox', checked: !!s[k], onchange: function (e) { s[k] = e.target.checked; save(); drawSources(); } }), label); }
        srcBox.appendChild(h('div', { class: 'card flat', style: { marginTop: '.6rem' } },
          h('div', { class: 'grid c2' }, ui.field('Titre / auteur', h('input', { type: 'text', value: s.label || '', oninput: function (e) { s.label = e.target.value; save(); } })), ui.field('Adresse (URL)', h('input', { type: 'url', value: s.url || '', placeholder: 'https://', oninput: function (e) { s.url = e.target.value; save(); } }))),
          h('div', { class: 'row' }, ui.field('Consulté le', h('input', { type: 'date', value: s.date || U.today(), onchange: function (e) { s.date = e.target.value; save(); } })), chk('author', 'Auteur identifié'), chk('date', 'Date indiquée'), chk('primary', 'Source officielle ou primaire'), chk('cross', 'Recoupée par une autre source'),
            h('span', { class: 'chip ' + (score >= 3 ? 'ok' : score >= 2 ? 'warn' : 'bad') }, 'Fiabilité ' + score + '/4'),
            s.url ? ui.ext(s.url, 'Ouvrir', 'btn sm secondary') : null, h('button', { type: 'button', class: 'btn sm danger', onclick: function () { note.sources.splice(i, 1); save(); drawSources(); } }, 'Retirer'))));
      });
    }
    drawSources();

    var flashHint = h('p', { class: 'muted small' }, 'Astuce : écrivez des lignes « Question :: Réponse » dans la note, puis cliquez sur « Créer des cartes ».');
    editor.appendChild(h('div', { class: 'card' }, ui.field('Titre', title), h('div', { class: 'grid c2' }, ui.field('Étiquettes', tagIn), ui.field('Cours lié', link)), ui.field('Contenu', body), flashHint,
      h('div', { class: 'row no-print' },
        h('button', { type: 'button', class: 'btn sm', onclick: function () {
          var n = 0; note.body.split('\n').forEach(function (ln) { var m = ln.match(/^\s*[-•]?\s*(.+?)\s*::\s*(.+)$/); if (m) { var c = { id: U.uid('cu'), bid: note.bid, front: m[1], back: m[2], created: Date.now(), from: note.id }; if (!st.cards.some(function (x) { return x.front === c.front && x.back === c.back; })) { st.cards.push(c); S.addToSrs('cu:' + c.id); n++; } } });
          S.save(); ui.toast(n ? n + ' carte' + (n > 1 ? 's' : '') + ' créée' + (n > 1 ? 's' : '') + ' !' : 'Aucune ligne « Question :: Réponse » nouvelle.'); } }, '🗂️ Créer des cartes'),
        h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { U.download((note.title || 'note').replace(/[^\w\-]+/g, '_') + '.md', toMarkdown(note), 'text/markdown;charset=utf-8'); } }, '⬇ Exporter (.md)'),
        h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { window.print(); } }, '🖨️ Imprimer'),
        h('button', { type: 'button', class: 'btn sm danger', onclick: function () { ui.confirm('Supprimer définitivement cette note ?', function () { st.notes = st.notes.filter(function (n) { return n.id !== note.id; }); st.deleted[note.id] = Date.now(); S.save(); L.go('/carnet'); }); } }, 'Supprimer'))));
    editor.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, 'Sources et fiabilité'),
      h('button', { type: 'button', class: 'btn sm', onclick: function () { note.sources.push({ label: '', url: '', date: U.today() }); save(); drawSources(); } }, '+ Ajouter une source')), srcBox,
      h('div', { class: 'row', style: { marginTop: '.8rem' } }, h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { var t = biblio(note); if (!t) { ui.toast('Ajoutez d’abord une source.'); return; } (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { ui.toast('Bibliographie copiée'); }).catch(function () { ui.modal({ title: 'Bibliographie', body: h('textarea', { readonly: true, style: { minHeight: '10rem' }, value: t }) }); }); } }, '📋 Copier la bibliographie'))));
  });
})(window);
