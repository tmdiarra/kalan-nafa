/* ===== Cap Lycée — home, subjects, reference pages, progress ===== */
(function (root) {
  'use strict';
  var L = root.LYCEE, U = L.U, S = L.store, h = U.h, ui = L.ui;

  function levelSwitch(onChange) {
    var st = S.state;
    return h('div', { class: 'seg', role: 'group', 'aria-label': 'Choisir la classe' }, L.LEVELS.map(function (l) {
      return h('button', { type: 'button', 'aria-pressed': st.profile.level === l.id ? 'true' : 'false', onclick: function () { st.profile.level = l.id; S.save(); onChange(); } }, l.name);
    }));
  }

  function subjectTile(s, lvl) {
    var b = lvl && L.blockOf(s.id, lvl), m = b ? S.mastery(b.id) : S.subjectMastery(s.id);
    var href = b ? '#/cours/' + b.id : '#/matiere/' + s.id;
    return h('a', { class: 'tile', href: href, style: { '--sc': s.color } },
      h('div', { class: 'row between' }, h('span', { class: 'ico', 'aria-hidden': 'true' }, s.icon), b && S.started(b.id) ? h('span', { class: 'chip ok' }, m + ' %') : h('span', { class: 'chip' }, s.levels.map(function (l) { return L.level(l).short; }).join(' · '))),
      h('h3', null, s.name), h('div', { class: 'small muted' }, b ? b.exercices.length + ' exercices · ' + L.cardsFor(b).length + ' cartes' : 'Choisir un niveau'),
      ui.bar(m, s.color));
  }

  /* ---------- Home ---------- */
  L.route('/seconde', function () { S.state.profile.level = '2nde'; S.save(); L.go('/'); });
  L.route('/2nde', function () { S.state.profile.level = '2nde'; S.save(); L.go('/'); });
  L.route('/premiere', function () { S.state.profile.level = '1ere'; S.save(); L.go('/'); });
  L.route('/terminale', function () { S.state.profile.level = 'term'; S.save(); L.go('/'); });

  L.route('/', function (main) {
    var st = S.state, role = st.profile.role;
    if (role === 'teacher') return L.go('/classe');
    if (role === 'parent') return L.go('/parent');
    var u = L.url();
    if (u && u.query && (u.query.lvl === '2nde' || u.query.lvl === 'seconde')) { st.profile.level = '2nde'; S.save(); }
    var lvl = st.profile.level, li = S.levelInfo(), due = S.dueKeys().length, last = st.recent[0] && L.byId[st.recent[0]];
    var hero = h('div', { class: 'hero' },
      h('div', { class: 'row between' },
        h('div', null, h('h2', null, 'Bonjour ' + (st.profile.name || '') + ' 👋'), h('div', { class: 'muted' }, 'Niveau ' + li.level + ' · ' + li.title + ' · ' + st.xp + ' XP' + (S.streak() ? ' · 🔥 ' + S.streak() + ' jour' + (S.streak() > 1 ? 's' : '') : ''))),
        h('div', { class: 'seg', style: { background: '#fff' }, role: 'group', 'aria-label': 'Classe' }, L.LEVELS.map(function (l) { return h('button', { type: 'button', 'aria-pressed': lvl === l.id ? 'true' : 'false', onclick: function () { st.profile.level = l.id; S.save(); L.render(); } }, l.name); }))),
      h('div', { class: 'bar', style: { marginTop: '.8rem', background: 'rgba(255,255,255,.25)', '--sc': 'var(--c-accent)' } }, h('i', { style: { width: Math.round(100 * li.into / li.size) + '%' } })));
    main.appendChild(hero);

    var plan = st.plan && st.plan.exam, daysLeft = plan ? U.diffDays(U.today(), plan) : null;
    var actions = h('div', { class: 'grid c3', style: { marginTop: '1rem' } },
      h('div', { class: 'card accent', style: { '--sc': 'var(--c-accent)' } }, h('h3', null, '🗂️ Révision du jour'), h('p', null, due ? due + ' carte' + (due > 1 ? 's' : '') + ' à revoir aujourd’hui.' : 'Rien à revoir : ajoutez des cartes depuis un cours.'), h('a', { class: 'btn ' + (due ? 'warn' : 'secondary'), href: '#/reviser' }, due ? 'Réviser maintenant' : 'Ouvrir la révision')),
      last ? h('div', { class: 'card accent', style: { '--sc': L.subject(last.subject).color } }, h('h3', null, '▶ Reprendre'), h('p', null, L.blockLabel(last) + ' — ' + S.mastery(last.id) + ' % maîtrisé'), h('a', { class: 'btn', href: '#/cours/' + last.id }, 'Continuer le cours')) :
        h('div', { class: 'card accent' }, h('h3', null, '🚀 Pour commencer'), h('p', null, 'Choisissez une matière de ' + L.level(lvl).name + ' ci-dessous, puis parcourez Programme → Comprendre → S’exercer → Réviser → Évaluer.')),
      h('div', { class: 'card accent', style: { '--sc': 'var(--c-ok)' } }, h('h3', null, '🎯 Objectif'), daysLeft != null && daysLeft >= 0 ? h('p', null, 'Échéance dans ' + daysLeft + ' jour' + (daysLeft > 1 ? 's' : '') + ' (' + U.fmtDate(plan) + ').') : h('p', null, 'Fixez une date d’examen pour obtenir un planning de révision.'), h('a', { class: 'btn secondary', href: '#/reviser?tab=plan' }, 'Plan de révision')));
    main.appendChild(actions);

    var asg = h('div'); main.appendChild(asg);
    if ((st.classCodes || []).length && L.cloud.user) {
      st.classCodes.forEach(function (cc) {
        L.cloud.classPublic(cc.code).then(function (pub) {
          if (!pub || !(pub.assignments || []).length) return;
          asg.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, '📌 Travail donné par ' + (pub.teacherName || 'votre enseignant') + ' — ' + pub.name),
            h('ul', { class: 'clean' }, pub.assignments.map(function (a) {
              return h('li', { class: 'row', style: { padding: '.3rem 0' } }, h('a', { class: 'btn sm', href: '#/cours/' + a.bid + (a.tab ? '/' + a.tab : '') }, L.byId[a.bid] ? L.blockLabel(L.byId[a.bid]) : a.bid), h('span', null, a.title || ''), a.due ? h('span', { class: 'chip warn' }, 'pour le ' + U.fmtDate(a.due)) : null);
            }))));
        }).catch(function () { /* offline */ });
      });
    }

    var subs = L.SUBJECTS.filter(function (s) { return s.levels.indexOf(lvl) !== -1; });
    if (lvl === '2nde') {
      var secCourses = L.blocks.filter(function (b) { return b.level === '2nde' && L.course(b.id); });
      if (secCourses.length) {
        main.appendChild(h('div', { class: 'card accent', style: { marginTop: '1.2rem', '--sc': 'var(--c-accent)' } },
          h('div', { class: 'row between' },
            h('div', null,
              h('span', { class: 'chip ok' }, 'Classe de Seconde · 2nde'),
              h('h3', { style: { margin: '4px 0' } }, '📚 Cours & Leçons du programme de Seconde'),
              h('p', { class: 'muted small', style: { margin: 0 } }, 'Accédez directement aux chapitres détaillés, définitions, formules et exemples résolus :'))),
          h('div', { class: 'row', style: { gap: '6px', marginTop: '.7rem', flexWrap: 'wrap' } }, secCourses.map(function (b) {
            return h('a', { class: 'btn sm secondary', href: '#/cours/' + b.id + '/cours' }, L.subject(b.subject).icon + ' ' + L.subject(b.subject).name);
          }))));
      }
    }
    main.appendChild(h('h2', { style: { marginTop: '1.5rem' } }, 'Programme de ' + L.level(lvl).name));
    L.GROUPS.forEach(function (g) {
      var list = subs.filter(function (s) { return s.group === g; }); if (!list.length) return;
      main.appendChild(h('h3', { class: 'muted', style: { marginTop: '1rem' } }, g));
      main.appendChild(h('div', { class: 'grid c4' }, list.map(function (s) { return subjectTile(s, lvl); })));
    });

    var weak = L.blocks.filter(function (b) { return b.level === lvl && S.started(b.id); }).sort(function (a, c) { return S.mastery(a.id) - S.mastery(c.id); }).slice(0, 3);
    if (weak.length) main.appendChild(h('div', { class: 'card', style: { marginTop: '1.2rem' } }, h('h3', null, 'À renforcer en priorité'),
      weak.map(function (b) { return h('div', { class: 'row between', style: { padding: '.35rem 0' } }, h('span', null, L.subject(b.subject).icon + ' ' + L.blockLabel(b) + ' — ' + S.mastery(b.id) + ' %'), h('a', { class: 'btn sm secondary', href: '#/cours/' + b.id + '/reviser' }, 'Réviser')); })));
    main.appendChild(h('p', { class: 'muted small', style: { marginTop: '1.5rem' } }, 'Les contenus proviennent du rapport « Lycée général français — volume enrichi par discipline » (version du 21 octobre 2026). Vérifiez toujours les programmes officiels au BOEN.'));
  });

  /* ---------- All subjects ---------- */
  L.route('/matieres', function (main) {
    main.appendChild(h('div', { class: 'row between' }, h('div', null, h('h2', { style: { margin: 0 } }, 'Toutes les matières'), h('p', { class: 'muted' }, '15 disciplines, 34 cours répartis sur la Seconde, la Première et la Terminale.'))));
    L.GROUPS.forEach(function (g) {
      main.appendChild(h('h3', { class: 'muted', style: { marginTop: '1.2rem' } }, g));
      main.appendChild(h('div', { class: 'grid c3' }, L.SUBJECTS.filter(function (s) { return s.group === g; }).map(function (s) {
        return h('div', { class: 'card accent', style: { '--sc': s.color } },
          h('div', { class: 'row' }, h('span', { style: { fontSize: '1.8rem' }, 'aria-hidden': 'true' }, s.icon), h('h3', { style: { margin: 0 } }, h('a', { href: '#/matiere/' + s.id, style: { textDecoration: 'none' } }, s.name))),
          h('div', { class: 'row', style: { marginTop: '.6rem' } }, s.blocks.map(function (b) { return h('a', { class: 'btn sm secondary', href: '#/cours/' + b.id, 'aria-label': s.name + ' ' + L.level(b.level).name }, L.level(b.level).name + (S.started(b.id) ? ' · ' + S.mastery(b.id) + '%' : '')); })));
      })));
    });
  });

  /* ---------- Subject page: the three years side by side ---------- */
  L.route('/matiere/:sid', function (main, p) {
    var s = L.subject(p.sid); if (!s) { main.appendChild(h('p', null, 'Matière inconnue.')); return; }
    main.appendChild(h('div', { class: 'subject-hero', style: { '--sc': s.color } }, h('h2', null, s.icon + ' ' + s.name), h('p', null, (L.GROUPS.indexOf(s.group) + 1) + '/4 · ' + s.group + ' — ' + s.blocks.length + ' niveau' + (s.blocks.length > 1 ? 'x' : '') + ' au programme')));
    var part = L.parts.filter(function (pp) { return pp.id === s.blocks[0].part; })[0];
    if (part && part.intro && part.intro.length && (part.title.toLowerCase().indexOf(s.name.toLowerCase().split(' ')[0]) !== -1 || s.blocks.length)) main.appendChild(h('div', { class: 'callout', style: { marginTop: '1rem' } }, h('b', null, 'Cadre : '), part.intro.filter(Boolean).join(' ')));
    main.appendChild(h('div', { class: 'grid c3', style: { marginTop: '1rem' } }, s.blocks.map(function (b) {
      var m = S.mastery(b.id);
      return h('div', { class: 'card accent', style: { '--sc': s.color } }, h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, L.level(b.level).name), ui.ring(m, s.color)),
        h('p', { class: 'small muted' }, L.level(b.level).grade), h('p', { class: 'small' }, b.exigences.length > 220 ? b.exigences.slice(0, 217) + '…' : b.exigences),
        h('a', { class: 'btn', href: '#/cours/' + b.id }, 'Ouvrir le cours'));
    })));
    main.appendChild(h('h3', { style: { marginTop: '1.5rem' } }, 'Progression sur les trois ans'));
    main.appendChild(h('p', { class: 'muted small' }, 'Comparez les contenus année après année pour voir comment les notions se prolongent.'));
    main.appendChild(h('div', { class: 'card table-wrap' }, h('table', { class: 'data' }, h('thead', null, h('tr', null, [h('th', null, 'Rubrique')].concat(s.blocks.map(function (b) { return h('th', null, L.level(b.level).name); })))),
      h('tbody', null,
        h('tr', null, [h('th', null, 'Contenus')].concat(s.blocks.map(function (b) { return h('td', null, h('ul', { class: 'plain' }, b.contenus.map(function (c) { return h('li', null, c); }))); }))),
        h('tr', null, [h('th', null, 'Compétences')].concat(s.blocks.map(function (b) { return h('td', null, h('ul', { class: 'plain' }, b.competences.map(function (c) { return h('li', null, c); }))); }))),
        h('tr', null, [h('th', null, 'Pour aller plus loin')].concat(s.blocks.map(function (b) { return h('td', null, b.approfondir); })))))));
  });

  /* ---------- Reference pages (Part J and methodological notes) ---------- */
  function renderItems(items) {
    var out = [], ul = null;
    items.forEach(function (it) {
      if (it.t === 'li') { if (!ul) { ul = h('ul', { class: 'plain' }); out.push(ul); } ul.appendChild(h('li', null, it.v)); return; }
      ul = null;
      if (it.t === 'p') out.push(h('p', null, it.v));
      else if (it.t === 'tbl') out.push(h('div', { class: 'table-wrap' }, h('table', { class: 'data' }, h('thead', null, h('tr', null, it.v[0].map(function (c) { return h('th', null, c); }))), h('tbody', null, it.v.slice(1).map(function (r) { return h('tr', null, r.map(function (c) { return h('td', null, c); })); })))));
    });
    return out;
  }
  L.renderItems = renderItems;
  L.route('/reperes', function (main) {
    main.appendChild(h('h2', null, 'Repères : calendrier, niveaux visés, sources'));
    main.appendChild(h('div', { class: 'callout warn' }, h('b', null, 'À savoir : '), L.intro));
    ['Calendrier annuel d\'évaluation (modèle)', 'Niveaux visés par discipline', 'Limites et recommandations d\'usage', 'Sources de référence'].forEach(function (k) {
      if (!L.general[k]) return;
      main.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, k.replace("d'évaluation (modèle)", 'd’évaluation (modèle)')), renderItems(L.general[k])));
    });
    main.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Portails officiels utiles'), h('ul', { class: 'sources plain' }, L.SOURCES.map(function (s) { return h('li', null, ui.ext(s.url, s.label)); }))));
    main.appendChild(h('p', null, h('a', { class: 'btn secondary', href: '#/grand-oral' }, '🎤 Préparer le Grand oral')));
  });

  /* ---------- Progress ---------- */
  L.route('/progres', function (main) {
    var st = S.state, stats = S.stats(), li = S.levelInfo();
    main.appendChild(h('div', { class: 'row between' }, h('h2', { style: { margin: 0 } }, 'Mes progrès'), h('div', { class: 'row no-print' },
      h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { window.print(); } }, '🖨️ Imprimer'),
      h('button', { type: 'button', class: 'btn sm secondary', onclick: function () { U.download('sauvegarde-cap-lycee-' + U.today() + '.json', S.exportJSON(), 'application/json'); } }, '⬇ Exporter'),
      h('button', { type: 'button', class: 'btn sm secondary', onclick: function () {
        var inp = h('input', { type: 'file', accept: '.json,application/json' });
        inp.addEventListener('change', function () { var f = inp.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { try { S.importJSON(r.result); L.render(); ui.toast('Sauvegarde importée'); } catch (e) { ui.toast('Fichier invalide : ' + e.message); } }; r.readAsText(f); }); inp.click(); } }, '⬆ Importer'))));
    main.appendChild(h('div', { class: 'grid c4', style: { marginTop: '1rem' } },
      [['⭐', st.xp + ' XP', 'Niveau ' + li.level + ' · ' + li.title], ['🔥', S.streak() + ' j', 'Série en cours'], ['✅', stats.exOk + '/' + stats.ex, 'Exercices réussis'], ['🧠', stats.notionsMastered, 'Notions maîtrisées'], ['🗂️', stats.cardsSeen, 'Cartes en révision'], ['📓', stats.notes, 'Fiches de carnet']].map(function (c) {
        return h('div', { class: 'card center' }, h('div', { style: { fontSize: '1.6rem' } }, c[0]), h('div', { class: 'bold', style: { fontSize: '1.4rem' } }, String(c[1])), h('div', { class: 'small muted' }, c[2]));
      })));

    // mastery by subject × level
    main.appendChild(h('h3', { style: { marginTop: '1.5rem' } }, 'Maîtrise par matière'));
    main.appendChild(h('div', { class: 'card table-wrap' }, h('table', { class: 'data' }, h('thead', null, h('tr', null, [h('th', null, 'Matière')].concat(L.LEVELS.map(function (l) { return h('th', null, l.name); })))),
      h('tbody', null, L.SUBJECTS.map(function (s) {
        return h('tr', null, h('th', { style: { color: s.color } }, s.icon + ' ' + s.name), L.LEVELS.map(function (l) {
          var b = L.blockOf(s.id, l.id); if (!b) return h('td', { class: 'muted' }, '—');
          var m = S.mastery(b.id); return h('td', null, h('a', { href: '#/cours/' + b.id, style: { textDecoration: 'none' } }, h('div', { class: 'small' }, m + ' %'), ui.bar(m, s.color)));
        }));
      })))));

    // activity heat map (last 17 weeks)
    var today = U.today(), start = U.addDays(today, -7 * 17 + 1), dow = (new Date(start + 'T12:00:00').getDay() + 6) % 7; start = U.addDays(start, -dow);
    var cells = [], d = start;
    while (d <= today) { var n = st.reviewLog[d] || 0, on = st.days.indexOf(d) !== -1; cells.push(h('i', { class: on ? (n > 20 ? 'l3' : n > 5 ? 'l2' : 'l1') : '', title: U.fmtDate(d) + (on ? ' — activité' : '') })); d = U.addDays(d, 1); }
    main.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Régularité (17 semaines)'), h('div', { style: { overflowX: 'auto' } }, h('div', { class: 'heat', role: 'img', 'aria-label': st.days.length + ' jours d’activité' }, cells))));

    main.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Badges'), h('div', { class: 'grid c4' }, S.BADGES.map(function (b) {
      var on = st.badges.indexOf(b.id) !== -1; return h('div', { class: 'badge-i' + (on ? ' on' : '') }, h('div', { class: 'ico' }, b.icon), h('div', { class: 'bold small' }, b.name), h('div', { class: 'small muted' }, b.desc));
    }))));

    // fiche de suivi (from the report)
    var suivi = L.general['Fiche de suivi individuel des compétences'];
    var tbl = suivi && suivi.filter(function (x) { return x.t === 'tbl'; })[0];
    if (tbl) {
      main.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Fiche de suivi individuel des compétences'),
        h('p', { class: 'muted small' }, 'Auto-évaluation : Acquis (A), En cours (EC) ou Non acquis (NA), par année.'),
        h('div', { class: 'table-wrap' }, h('table', { class: 'data' }, h('thead', null, h('tr', null, [h('th', null, 'Compétence')].concat(L.LEVELS.map(function (l) { return h('th', null, l.name); })))),
          h('tbody', null, tbl.v.slice(1).map(function (r) {
            return h('tr', null, h('th', null, r[0]), L.LEVELS.map(function (l) {
              var k = r[0] + '|' + l.id, cur = st.suivi[k] || '';
              return h('td', null, h('select', { 'aria-label': r[0] + ' — ' + l.name, onchange: function (e) { st.suivi[k] = e.target.value; S.save(); } }, [['', '—'], ['A', 'A — acquis'], ['EC', 'EC — en cours'], ['NA', 'NA — non acquis']].map(function (o) { return h('option', { value: o[0], selected: o[0] === cur }, o[1]); })));
            }));
          }))))));
    }
  });
})(window);
