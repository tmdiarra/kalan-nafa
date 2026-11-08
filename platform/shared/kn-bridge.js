/* Kalan Nafa bridge: injected into every level module at build time.
   Adds a discreet "back to Kalan Nafa" pill and records the last level opened.
   No dependency on the host app; every call is guarded. */
(function () {
  try {
    var m = location.pathname.match(/\/([^\/]+)\/(?:index\.html)?$/);
    if (m) localStorage.setItem('kn:last', JSON.stringify({ id: m[1], ts: Date.now() }));
  } catch (e) {}
  function add() {
    if (document.getElementById('kn-home')) return;
    var a = document.createElement('a');
    a.id = 'kn-home'; a.href = '../index.html'; a.setAttribute('aria-label', 'Retour à Kalan Nafa');
    a.textContent = '‹ Kalan Nafa';
    /* One style builder (do not edit el.style.cssText as text: browsers re-serialise it with spaces). */
    var pill = function (left, bg) {
      return 'position:fixed;left:' + left + 'px;bottom:10px;z-index:2147483000;padding:6px 12px;' +
        'font:600 12px/1.2 system-ui,sans-serif;color:#fff;background:' + bg + ';border-radius:999px;white-space:nowrap;' +
        'text-decoration:none;box-shadow:0 2px 8px rgba(0,0,0,.25);backdrop-filter:blur(4px)';
    };
    a.style.cssText = pill(10, 'rgba(30,27,75,.82)');
    var st = document.createElement('style');
    st.textContent = '@media print{#kn-home,#kn-can,#kn-user{display:none!important}}';
    document.head.appendChild(st);
    document.body.appendChild(a);
    var who = null; try { who = JSON.parse(localStorage.getItem('kn:auth') || 'null'); } catch (e) {}
    var u = document.createElement('a');
    u.id = 'kn-user'; u.href = (/\/revisions\//.test(location.pathname) ? '../' : '') + '../compte/index.html';
    u.textContent = who ? '👤 ' + (who.name || 'Mon compte') : '👤 Se connecter';
    u.setAttribute('aria-label', who ? 'Mon compte : ' + (who.name || '') : 'Se connecter à Kalan Nafa');
    /* Course aux nombres: same page for every level, opened on the level of the current module */
    var lv = (location.pathname.match(/\/([^\/]+)\/(?:revisions\/)?(?:index\.html)?$/) || [])[1];
    if (lv && lv !== 'can' && lv !== 'famille' && lv !== 'compte') {
      var c = document.createElement('a');
      c.id = 'kn-can'; c.href = (/\/revisions\//.test(location.pathname) ? '../' : '') + '../can/index.html#' + lv; c.textContent = '🏁 Course aux nombres';
      c.setAttribute('aria-label', 'Course aux nombres : épreuves de calcul mental');
      document.body.appendChild(c);
      c.style.cssText = pill(Math.round(a.getBoundingClientRect().right + 8), 'rgba(15,118,110,.88)');
    }
    /* account pill, after the others */
    var last = document.getElementById('kn-can') || a;
    document.body.appendChild(u);
    u.style.cssText = pill(Math.round(last.getBoundingClientRect().right + 8), 'rgba(124,58,237,.88)');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();

  /* Accounts: when a pupil is signed in (see compte/), the active learner record is sent to the account server when
     the page is hidden or closed, and every 3 minutes. Without a server (GitHub Pages, offline) the call fails quietly
     and everything stays on the device. The session cookie is HttpOnly: nothing secret is readable here. */
  function pushProgress(keepalive) {
    try {
      var who = JSON.parse(localStorage.getItem('kn:auth') || 'null');
      if (!who || who.role !== 'student') return;
      var acct = JSON.parse(localStorage.getItem('kn:v1:acct') || 'null');
      if (!acct || acct.active !== who.pid) return;
      var rec = localStorage.getItem('kn:v1:rec:' + who.pid);
      if (!rec || rec === pushProgress.last) return;
      pushProgress.last = rec;
      fetch('/api/v1/progress', { method: 'PUT', credentials: 'same-origin', keepalive: !!keepalive && rec.length < 60000,
        headers: { 'Content-Type': 'application/json', 'X-KN-CSRF': '1' }, body: '{"record":' + rec + '}' })
        .then(function (r) { if (r.status === 401) localStorage.removeItem('kn:auth'); }, function () { pushProgress.last = null; });
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') pushProgress(true); });
  window.addEventListener('pagehide', function () { pushProgress(true); });
  setInterval(function () { pushProgress(false); }, 3 * 60 * 1000);
})();
