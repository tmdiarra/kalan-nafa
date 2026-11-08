/* Hub: one card per level, all built on the same pattern (label and ages, title, one-line tagline, status badge, subject
   chips, progress, optional shortcuts). Everything comes from platform/levels.json. */
(function () {
  var D = window.KN_LEVELS, P = window.KNProgress;
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var MAXCHIPS = 5;
  $('#tag').textContent = D.app.tagline;
  var byId = {}; D.levels.forEach(function (l) { byId[l.id] = l; });
  var html = '';
  var who = null; try { var ac = JSON.parse(localStorage.getItem('kn:v1:acct') || 'null'); if (ac) who = (ac.children || []).filter(function (c) { return c.id === ac.active; })[0] || null; } catch (e) { who = null; }
  html += '<section class="resume"><span>' + (who ? 'Profil actif : <b>' + esc(who.nick) + '</b>' : 'Créez un espace famille pour suivre les progrès de chaque enfant.') + '</span><span style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn" href="compte/index.html">👤 Mon compte</a><a class="btn" href="famille/index.html" style="background:transparent;color:inherit;border:1px solid currentColor">Espace famille</a></span></section>';
  var last = P.last();
  if (last && byId[last.id] && byId[last.id].status === 'ready') {
    var lv = byId[last.id];
    html += '<section class="resume"><span>Reprendre : <b>' + esc(lv.title) + '</b></span><a class="btn" href="' + esc(lv.path) + 'index.html">Continuer</a></section>';
  }
  var chips = function (subj) {
    var shown = subj.slice(0, MAXCHIPS).map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('');
    var more = subj.length > MAXCHIPS ? '<span class="chip more" title="' + esc(subj.slice(MAXCHIPS).join(', ')) + '">+' + (subj.length - MAXCHIPS) + '</span>' : '';
    return '<span class="chips">' + shown + more + '</span>';
  };
  D.cycles.forEach(function (c) {
    var ls = D.levels.filter(function (l) { return l.cycle === c.id; });
    html += '<h2>' + esc(c.label) + '</h2><p class="sub">' + esc(c.sub) + '</p><div class="grid">';
    ls.forEach(function (l) {
      if (l.status !== 'ready') {
        html += '<div class="card planned"><span class="head"><span class="lvl">' + esc(l.label) + '</span><span class="ages">' + esc(l.ages) + '</span></span><span class="badge">À venir</span></div>';
        return;
      }
      var p = P.summary(l), off = l.offer || 'brouillon';
      html += '<article class="card" style="--accent:' + esc(l.accent) + '">' +
        '<span class="head"><span class="lvl">' + esc(l.label) + '</span><span class="ages">' + esc(l.ages) + '</span></span>' +
        '<a class="ttl go" href="' + esc(l.path) + 'index.html">' + esc(l.title) + '</a>' +
        '<span class="tg">' + esc(l.tagline) + '</span>' +
        chips(l.subjects || []) +
        '<span class="foot-row"><span class="offer ' + esc(off) + '">' + esc((D.offers || {})[off] || off) + '</span>' + (p ? '<span class="prog">' + esc(p) + '</span>' : '') + '</span>' +
        (l.links && l.links.length ? '<span class="links">' + l.links.map(function (k) { return '<a href="' + esc(k.href) + '">' + esc(k.label) + '</a>'; }).join('') + '</span>' : '') +
        '</article>';
    });
    html += '</div>';
  });
  $('#main').innerHTML = html;
  $('#foot').textContent = 'Kalan Nafa v' + D.app.version + ' · Les progrès restent sur cet appareil. Vérifiez les programmes dans le Bulletin officiel.';
})();
