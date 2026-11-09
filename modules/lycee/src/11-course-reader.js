/* ===== Cap Lycée — "Cours" tab: chapter reader with figures, worked examples, quiz and glossary ===== */
(function (root) {
  'use strict';
  var L = root.LYCEE, U = L.U, S = L.store, h = U.h, ui = L.ui;

  /** a vector name with an arrow over the whole name: ~AB~ → AB with an arrow (CSS .vec) */
  var VEC = /~([A-Za-zΩ0-9₀-₉′']{1,6})~/;
  function vecSpan(name) { return h('span', { class: 'vec', 'aria-label': 'vecteur ' + name }, name); }
  /** inline markup: **bold**, *italic*, `code`, ~AB~ vector  (built with DOM nodes, never innerHTML) */
  function inline(text) {
    var frag = document.createDocumentFragment(), re = /(\*\*(?:[^*]|\*(?!\*))+\*\*|\*[^*]+\*|`[^`]+`|~[A-Za-zΩ0-9₀-₉′']{1,6}~)/g, last = 0, m, s = String(text == null ? '' : text);
    while ((m = re.exec(s))) {
      if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
      var t = m[0];
      frag.appendChild(t[0] === '`' ? h('code', null, t.slice(1, -1)) : t[0] === '~' ? vecSpan(t.slice(1, -1)) : t.slice(0, 2) === '**' ? h('strong', null, inline(t.slice(2, -2))) : h('em', null, t.slice(1, -1)));
      last = m.index + t.length;
    }
    if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
    return frag;
  }
  /** formula lines keep * and ` literally (they hold code) but show vector arrows */
  function vecOnly(text) {
    var frag = document.createDocumentFragment(), re = new RegExp(VEC.source, 'g'), last = 0, m, s = String(text);
    while ((m = re.exec(s))) { if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index))); frag.appendChild(vecSpan(m[1])); last = m.index + m[0].length; }
    if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
    return frag;
  }
  L.inline = inline;
  function para(t) { return h('p', null, inline(t)); }
  function box(cls, title, kids) { return h('div', { class: 'cb ' + cls }, h('div', { class: 'cbt' }, title), kids); }

  /** render one content block */
  function renderBlock(x) {
    switch (x.t) {
      case 'h': return h('h4', null, x.x);
      case 'p': return para(x.x);
      case 'list': return h('ul', null, x.x.map(function (i) { return h('li', null, inline(i)); }));
      case 'steps': return h('ol', { class: 'steps' }, x.x.map(function (i) { return h('li', null, inline(i)); }));
      case 'def': return box('def', 'Définition' + (x.title ? ' — ' + x.title : ''), para(x.x));
      case 'key': return box('key', 'À retenir', Array.isArray(x.x) ? h('ul', null, x.x.map(function (i) { return h('li', null, inline(i)); })) : para(x.x));
      case 'warn': return box('warn', 'Piège à éviter', para(x.x));
      case 'tip': return box('tip', 'Méthode' + (x.title ? ' — ' + x.title : ''), Array.isArray(x.x) ? h('ol', { class: 'steps' }, x.x.map(function (i) { return h('li', null, inline(i)); })) : para(x.x));
      case 'form': return box('form', 'Formule' + (x.title ? ' — ' + x.title : ''), [].concat(x.x).map(function (f) { return h('div', { class: 'form-line' }, vecOnly(f)); }).concat(x.n ? [para(x.n)] : []));
      case 'ex': {
        var sol = h('details', { class: 'reveal' }, h('summary', null, 'Voir la solution détaillée'), h('div', { style: { marginTop: '.4rem' } }, (x.s || []).map(function (l) { return para(l); })));
        return box('ex', 'Exemple résolu' + (x.title ? ' — ' + x.title : ''), [para(x.q), sol]);
      }
      case 'fig': return L.fig.render(x);
      case 'table': return h('div', { class: 'tblwrap' }, h('table', null, x.cap ? h('caption', { class: 'small muted' }, x.cap) : null, h('thead', null, h('tr', null, x.head.map(function (c) { return h('th', null, inline(c)); }))), h('tbody', null, x.rows.map(function (r) { return h('tr', null, r.map(function (c) { return h('td', null, inline(c)); })); }))));
      case 'quote': return h('blockquote', { class: 'cb', style: { fontStyle: 'italic' } }, inline(x.x), x.by ? h('div', { class: 'small muted' }, '— ' + x.by) : null);
    }
    var extra = L.extraBlocks && L.extraBlocks[x.t];   // interactive kinds (lab, try, drill) live in 11b-vector-lab.js
    return extra ? extra(x) : null;
  }
  L.renderBlock = renderBlock;

  /** chapter quiz: one question at a time, immediate feedback, score saved */
  function chapterQuiz(c, ch, onDone) {
    var qs = U.shuffle(ch.quiz.map(function (q, i) { return { q: q, i: i }; })), idx = 0, score = 0, host = h('div', { class: 'card', style: { marginTop: '1rem' } });
    function show() {
      U.clear(host);
      if (idx >= qs.length) {
        var pct = qs.length ? score / qs.length : 0; c.bp.cq = c.bp.cq || {}; c.bp.cq[ch.id] = Math.max(c.bp.cq[ch.id] || 0, pct); S.addXP(Math.round(pct * 10)); S.save({ silent: true }); c.refresh();
        host.appendChild(h('h3', null, 'Quiz du chapitre : ' + score + ' / ' + qs.length));
        host.appendChild(h('p', null, pct === 1 ? 'Parfait : le chapitre est solide.' : pct >= 0.6 ? 'Bon résultat. Relisez les explications des questions manquées.' : 'Relisez le chapitre, puis recommencez : ce quiz est fait pour apprendre.'));
        host.appendChild(h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn', onclick: function () { onDone(true); } }, 'Recommencer'), h('a', { class: 'btn secondary', href: '#/cours/' + c.b.id + '/reviser' }, 'Aller aux cartes')));
        return;
      }
      var cur = qs[idx], q = cur.q, order = U.shuffle(q.o.map(function (t, i) { return { t: t, i: i, ok: i === q.a }; })), done = false;
      host.appendChild(h('div', { class: 'small muted' }, 'Question ' + (idx + 1) + ' sur ' + qs.length));
      host.appendChild(h('h3', { style: { marginTop: '.2rem' } }, inline(q.q)));
      var fb = h('div', { 'aria-live': 'polite' });
      var opts = order.map(function (o) {
        var btn = h('button', { type: 'button', class: 'opt', onclick: function () {
          if (done) return; done = true; if (root.KNlycee ? root.KNlycee.quiz(c.b.id, ch.id, q, o.i, ch.id + '-q' + (cur.i + 1)) : o.ok) score++;
          opts.forEach(function (b2, k) { b2.disabled = true; if (order[k].ok) b2.classList.add('right'); else if (b2 === btn) b2.classList.add('wrong'); });
          fb.appendChild(h('div', { class: 'callout' }, h('b', null, o.ok ? 'Bonne réponse. ' : 'Pas tout à fait. '), inline(q.e || ''))); fb.appendChild(h('button', { type: 'button', class: 'btn', onclick: function () { idx++; show(); } }, idx + 1 < qs.length ? 'Question suivante' : 'Voir le résultat'));
        } }, inline(o.t));
        return btn;
      });
      host.appendChild(h('div', { class: 'opts' }, opts)); host.appendChild(fb);
    }
    show(); return host;
  }

  L.views.draw.cours = function (c) {
    var crs = L.course(c.b.id), host = c.host, bp = c.bp;
    if (!crs) { host.appendChild(h('div', { class: 'card' }, 'Le cours détaillé de ce programme n’est pas encore disponible.')); return; }
    bp.read = bp.read || {};
    var ids = crs.chapters.map(function (x) { return x.id; }), cur = Math.max(0, ids.indexOf(c.chap));
    var wrap = h('div', { class: 'chap' }), toc = h('nav', { class: 'card toc', 'aria-label': 'Chapitres' }), page = h('div');
    function drawToc() {
      U.clear(toc); toc.appendChild(h('h3', { style: { marginTop: 0 } }, 'Chapitres'));
      var done = ids.filter(function (id) { return bp.read[id]; }).length; toc.appendChild(h('div', { class: 'small muted' }, done + ' / ' + ids.length + ' lus')); toc.appendChild(ui.bar(Math.round(100 * done / ids.length), c.s.color));
      crs.chapters.forEach(function (ch, i) { toc.appendChild(h('a', { href: '#/cours/' + c.b.id + '/cours/' + ch.id, class: i === cur ? 'on' : '', 'aria-current': i === cur ? 'page' : null }, h('span', null, bp.read[ch.id] ? '✅' : (i + 1) + '.'), h('span', null, ch.title))); });
    }
    function drawPage() {
      U.clear(page); var ch = crs.chapters[cur];
      page.appendChild(h('div', { class: 'card accent', style: { '--sc': c.s.color } },
        h('div', { class: 'row between' }, h('h3', { style: { margin: 0 } }, (cur + 1) + '. ' + ch.title), ui.speakBtn(ch.sum + ' ' + ch.blocks.filter(function (x) { return x.t === 'p'; }).map(function (x) { return x.x.replace(/[*`~]/g, ''); }).join(' '))),
        ch.sum ? h('p', { class: 'muted', style: { marginBottom: 0 } }, ch.sum) : null,
        ch.time ? h('div', { class: 'small muted' }, '⏱ environ ' + ch.time + ' min de lecture') : null));
      var body = h('div', { class: 'card', style: { marginTop: '1rem', '--sc': c.s.color } }, ch.blocks.map(renderBlock));
      page.appendChild(body);
      if (ch.gloss && ch.gloss.length) page.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Vocabulaire du chapitre'), h('p', { class: 'muted small' }, 'Ces définitions deviennent des cartes de révision (onglet Réviser).'), h('dl', null, ch.gloss.map(function (g) { return [h('dt', { style: { fontWeight: 700, marginTop: '.4rem' } }, g[0]), h('dd', { style: { margin: '0 0 0 1rem' } }, inline(g[1]))]; }))));
      if (ch.quiz && ch.quiz.length) { var qh = h('div'); function startQ() { U.clear(qh); qh.appendChild(chapterQuiz(c, ch, function () { startQ(); drawToc(); })); } qh.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Testez-vous'), h('p', { class: 'muted small' }, ch.quiz.length + ' questions avec explication' + ((bp.cq || {})[ch.id] != null ? ' · meilleur score : ' + Math.round(bp.cq[ch.id] * 100) + ' %' : '') + '.'), h('button', { type: 'button', class: 'btn', onclick: startQ }, 'Commencer le quiz'))); page.appendChild(qh); }
      var mark = h('button', { type: 'button', class: 'btn ' + (bp.read[ch.id] ? 'secondary' : 'ok'), onclick: function () { if (bp.read[ch.id]) delete bp.read[ch.id]; else { bp.read[ch.id] = 1; S.addXP(5); } S.save({ silent: true }); c.refresh(); drawToc(); drawPage(); } }, bp.read[ch.id] ? '✅ Lu — annuler' : 'Marquer ce chapitre comme lu');
      page.appendChild(h('div', { class: 'row between no-print', style: { marginTop: '1rem' } },
        cur > 0 ? h('a', { class: 'btn secondary', href: '#/cours/' + c.b.id + '/cours/' + ids[cur - 1] }, '← ' + crs.chapters[cur - 1].title) : h('span'), mark,
        cur < ids.length - 1 ? h('a', { class: 'btn', href: '#/cours/' + c.b.id + '/cours/' + ids[cur + 1] }, crs.chapters[cur + 1].title + ' →') : h('span')));
      if (cur === ids.length - 1 && crs.sources && crs.sources.length) page.appendChild(h('div', { class: 'card', style: { marginTop: '1rem' } }, h('h3', null, 'Sources et pour approfondir'), h('p', { class: 'muted small' }, crs.note || 'Contenu rédigé à partir des programmes officiels et de ressources institutionnelles. Vérifiez toujours les textes en vigueur.'), h('ul', null, crs.sources.map(function (z) { return h('li', null, ui.ext(z[1], z[0])); }))));
    }
    drawToc(); drawPage(); wrap.appendChild(toc); wrap.appendChild(page); host.appendChild(wrap);
  };
})(window);
