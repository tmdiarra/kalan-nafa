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
    a.style.cssText = 'position:fixed;left:10px;bottom:10px;z-index:2147483000;padding:6px 12px;' +
      'font:600 12px/1.2 system-ui,sans-serif;color:#fff;background:rgba(30,27,75,.82);border-radius:999px;' +
      'text-decoration:none;box-shadow:0 2px 8px rgba(0,0,0,.25);backdrop-filter:blur(4px)';
    var st = document.createElement('style');
    st.textContent = '@media print{#kn-home,#kn-can{display:none!important}}';
    document.head.appendChild(st);
    document.body.appendChild(a);
    /* Course aux nombres: same page for every level, opened on the level of the current module */
    var lv = (location.pathname.match(/\/([^\/]+)\/(?:revisions\/)?(?:index\.html)?$/) || [])[1];
    if (lv && lv !== 'can' && lv !== 'famille') {
      var c = document.createElement('a');
      c.id = 'kn-can'; c.href = (/\/revisions\//.test(location.pathname) ? '../' : '') + '../can/index.html#' + lv; c.textContent = '🏁 Course aux nombres';
      c.setAttribute('aria-label', 'Course aux nombres : épreuves de calcul mental');
      c.style.cssText = a.style.cssText.replace('left:10px', 'left:128px').replace('rgba(30,27,75,.82)', 'rgba(15,118,110,.88)');
      document.body.appendChild(c);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
