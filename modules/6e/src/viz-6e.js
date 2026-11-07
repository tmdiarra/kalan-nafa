/* KNViz 6e pack: interactive illustrations for the 6e programme (Cycle 3).
   Works alongside viz.js, viz-sc.js, and viz-5e.js. */
(function (root) {
  'use strict';
  var V = root.KNViz; if (!V) return;
  var K = V.kit, b = K.b, step = K.step, row = K.row, say = K.say, svg = K.svg, ok = K.ok, info = K.info, esc = K.esc, nf = K.nf, clamp = K.clamp, def = V.def;

  /* ======================================================================= euclid: division euclidienne pas à pas */
  def('euclid', {
    init: function (p) {
      return { a: p.a || 147, b: p.b || 6, step: 0 };
    },
    view: function (s, p) {
      var q = Math.floor(s.a / s.b), r = s.a % s.b;
      var h = '<div style="font-size:1.25rem;line-height:1.8;font-family:monospace;padding:12px;background:rgba(0,0,0,0.03);border-radius:8px">';
      h += '<div><b>Dividende :</b> ' + s.a + ' | <b>Diviseur :</b> ' + s.b + '</div>';
      h += '<div style="margin-top:8px;font-size:1.4rem;color:#2563eb"><b>' + s.a + ' = (' + s.b + ' × ' + q + ') + ' + r + '</b></div>';
      h += '<div style="font-size:1rem;color:#16a34a;margin-top:4px">Reste ' + r + ' &lt; Diviseur ' + s.b + ' : condition vérifiée !</div>';
      h += '</div>';
      h += row(step('a', 'Dividende', nf(s.a)) + step('b', 'Diviseur', nf(s.b)) + b('reset', '↺ Départ', '', 'alt'));
      h += say('Le quotient entier est <b>' + q + '</b> et il reste <b>' + r + '</b>.');
      return h;
    },
    act: function (s, a, v) {
      if (a === 'a') s.a = clamp(s.a + (+v), 10, 999);
      if (a === 'b') s.b = clamp(s.b + (+v), 2, 50);
      if (a === 'reset') { s.a = 147; s.b = 6; }
    },
    say: function (s) {
      var q = Math.floor(s.a / s.b), r = s.a % s.b;
      return s.a + ' divisé par ' + s.b + ' égale ' + q + ' et il reste ' + r;
    }
  });

})(typeof window !== 'undefined' ? window : globalThis);

