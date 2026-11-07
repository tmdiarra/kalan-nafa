/* KNViz science pack: interactive illustrations for CM2 sciences et technologie. Same accessibility principles as the maths
   widgets in viz.js (concrete picture + words, one step at a time, large buttons, read-aloud, no timer, no penalty).
   Needs viz.js first. Values marked « environ » are rounded teaching values, not measurements. */
(function (root) {
  'use strict';
  var V = root.KNViz; if (!V) return;
  var K = V.kit, b = K.b, step = K.step, row = K.row, say = K.say, svg = K.svg, ok = K.ok, info = K.info, esc = K.esc, nf = K.nf, clamp = K.clamp, def = V.def;
  var pick = function (act, items, cur) { return row(items.map(function (it) { return b(act, it[1], it[0], it[0] === cur ? 'ok' : 'alt'); }).join('')); };

  /* ======================================================================= water: heating and cooling water, with plateaus */
  def('water', {
    init: function () { return { T: -10, hold: 0, alt: false, hist: [-10] }; },
    boil: function (s) { return s.alt ? 95 : 100; },
    state: function (s) {
      var B = this.boil(s);
      if (s.T < 0) return ['glace', 'L’eau est solide : de la glace.', '🧊'];
      if (s.T === 0) return ['fusion', 'Palier à 0 °C : la glace fond (fusion) ou l’eau gèle (solidification). La température ne bouge pas tant que le changement n’est pas fini.', '🧊💧'];
      if (s.T < B) return ['liquide', 'L’eau est liquide.', '💧'];
      if (s.T === B) return ['ébullition', 'Palier à ' + B + ' °C : l’eau bout (vaporisation). Elle se transforme en vapeur, invisible.', '♨️'];
      return ['vapeur', 'Toute l’eau est devenue vapeur (gaz).', '☁️'];
    },
    view: function (s) {
      var st = this.state(s), B = this.boil(s), g = '', W = 420;
      var Y = function (t) { return 180 - (t + 20) / 140 * 160; };
      g += '<rect x="30" y="20" width="22" height="165" rx="11" fill="none" stroke="currentColor" stroke-width="2"/><rect x="34" y="' + Y(s.T) + '" width="14" height="' + (182 - Y(s.T)) + '" rx="7" fill="#dc2626"/>';
      [-20, 0, 50, 100, 120].forEach(function (t) { g += '<line x1="52" x2="60" y1="' + Y(t) + '" y2="' + Y(t) + '" stroke="currentColor"/><text x="64" y="' + (Y(t) + 4) + '" font-size="11" fill="currentColor">' + t + ' °C</text>'; });
      var hx = 130, hw = W - hx - 10, n = Math.max(s.hist.length - 1, 1);
      g += '<line x1="' + hx + '" y1="' + Y(0) + '" x2="' + (hx + hw) + '" y2="' + Y(0) + '" stroke="#2563eb" stroke-dasharray="4 4"/><line x1="' + hx + '" y1="' + Y(B) + '" x2="' + (hx + hw) + '" y2="' + Y(B) + '" stroke="#dc2626" stroke-dasharray="4 4"/>';
      g += '<polyline fill="none" stroke="currentColor" stroke-width="3" points="' + s.hist.map(function (t, i) { return (hx + i / Math.max(n, 12) * hw) + ',' + Y(t); }).join(' ') + '"/>';
      g += '<text x="' + hx + '" y="14" font-size="12" fill="currentColor">Température au fil des minutes</text>';
      var h = '<div class="vz-row" style="align-items:flex-start"><div style="font-size:3.2rem;min-width:90px;text-align:center">' + st[2] + '</div>' + svg(W, 195, g, 'Thermomètre à ' + s.T + ' degrés') + '</div>';
      h += '<p class="vz-big">' + s.T + ' °C · ' + esc(st[0]) + '</p>' + say(st[1]);
      h += row(b('heat', '🔥 Chauffer 1 minute', 1, 'warn') + b('heat', '❄️ Refroidir 1 minute', -1) + b('reset', '↺', '', 'alt', 'Recommencer') + b('say', '🔊', '', 'sm', 'Écouter'));
      h += row(b('alt', s.alt ? '🏔️ À Johannesburg (1 750 m) : ébullition vers 95 °C' : '🌊 Au niveau de la mer : ébullition à 100 °C', '', 'alt'));
      return h + info('Regarde la courbe : elle fait des « paliers » plats pendant les changements d’état.');
    },
    act: function (s, a, v) {
      var B = this.boil(s);
      if (a === 'reset') { s.T = -10; s.hold = 0; s.hist = [-10]; return; }
      if (a === 'alt') { s.alt = !s.alt; s.T = Math.min(s.T, 90); s.hold = 0; s.hist = [s.T]; return; }
      if (a === 'heat') {
        var d = +v, next = s.T + d * 10;
        var stop = d > 0 ? (s.T < 0 && next >= 0 ? 0 : s.T < B && next >= B ? B : null) : (s.T > B && next <= B ? B : s.T > 0 && next <= 0 ? 0 : null);
        if ((s.T === 0 || s.T === B) && s.hold < 3) s.hold++;
        else { s.hold = 0; s.T = clamp(stop !== null ? stop : next, -20, 120); }
        s.hist.push(s.T); if (s.hist.length > 25) s.hist.shift();
      }
    },
    say: function (s) { return s.T + ' degrés. ' + this.state(s)[1]; }
  });

  /* ======================================================================= massbal: conservation of mass */
  def('massbal', {
    init: function () { return { exp: 'sucre', done: false }; },
    view: function (s) {
      var sugar = s.exp === 'sucre', m1 = sugar ? 200 : 150, m2 = sugar ? 20 : 0, tot = m1 + m2;
      var scene = sugar ? (s.done ? '🥤 <small>(eau sucrée : le sucre est invisible mais on le goûte)</small>' : '🥛 + 🍬') : (s.done ? '🫙💧 <small>(bocal fermé : la glace a fondu)</small>' : '🫙🧊');
      var g = '<path d="M150 150 l-20 30 h40 z" fill="currentColor" opacity=".5"/><line x1="40" y1="110" x2="260" y2="110" stroke="currentColor" stroke-width="5"/><rect x="60" y="70" width="180" height="40" rx="8" fill="rgba(37,99,235,.15)" stroke="#2563eb"/><text x="150" y="97" text-anchor="middle" font-size="18" font-weight="700" fill="currentColor">' + tot + ' g</text><line x1="150" y1="110" x2="150" y2="152" stroke="currentColor" stroke-width="4"/>';
      var h = pick('exp', [['sucre', '🍬 Dissoudre du sucre'], ['glace', '🧊 Faire fondre de la glace']], s.exp);
      h += '<p class="vz-big" style="font-size:2rem">' + scene + '</p>' + svg(300, 190, g, 'Balance : ' + tot + ' grammes');
      h += row(s.done ? b('undo', '↺ Recommencer', '', 'alt') : b('go', sugar ? 'Verser le sucre et mélanger' : 'Attendre que la glace fonde', '', 'ok'));
      h += say(sugar ? (s.done ? 'Après : <b>' + tot + ' g</b>. Le sucre n’a pas disparu : il est dissous dans l’eau.' : 'Avant : eau ' + m1 + ' g + sucre ' + m2 + ' g = <b>' + tot + ' g</b>.') : (s.done ? 'Après la fusion : toujours <b>' + tot + ' g</b>. L’eau a changé d’état, pas de masse.' : 'Bocal fermé avec de la glace : <b>' + tot + ' g</b>.'));
      return h + (s.done ? ok('La masse se conserve : rien ne se perd.') : '');
    },
    act: function (s, a, v) { if (a === 'exp') { s.exp = v; s.done = false; } if (a === 'go') s.done = true; if (a === 'undo') s.done = false; }
  });

  /* ======================================================================= separate: mixtures and separation techniques */
  var MIX = {
    sable: ['Eau + sable', 'hétérogène', { decanter: ['Le sable tombe au fond ; l’eau au-dessus reste un peu trouble.', 1], filtrer: ['L’eau passe, claire ; le sable reste dans le filtre. Bien joué !', 2], evaporer: ['L’eau s’en va, il reste du sable sec… mais on a perdu l’eau.', 1] }],
    sel: ['Eau + sel', 'homogène (une solution)', { decanter: ['Rien ne tombe au fond : le sel est dissous.', 0], filtrer: ['L’eau passe… toujours salée ! Le sel dissous traverse le filtre.', 0], evaporer: ['L’eau s’évapore, il reste des cristaux de sel. Bien joué !', 2] }],
    huile: ['Eau + huile', 'hétérogène', { decanter: ['L’huile, plus légère, monte en surface : on peut la retirer doucement. Bien joué !', 2], filtrer: ['Le mélange passe dans le filtre : ce n’est pas la bonne technique.', 0], evaporer: ['C’est très long et l’huile reste au fond : pas pratique.', 0] }],
    sirop: ['Eau + sirop', 'homogène', { decanter: ['Rien ne se dépose : le sirop est mélangé à l’eau.', 0], filtrer: ['Le mélange passe, toujours coloré.', 0], evaporer: ['Il reste un sirop épais et sucré au fond.', 1] }]
  };
  def('separate', {
    init: function () { return { mix: 'sable', tech: null }; },
    view: function (s) {
      var M = MIX[s.mix], h = pick('mix', Object.keys(MIX).map(function (k) { return [k, MIX[k][0]]; }), s.mix);
      h += say('Ce mélange est <b>' + M[1] + '</b> : ' + (M[1].indexOf('hétéro') === 0 ? 'on voit plusieurs constituants à l’œil nu.' : 'on ne distingue pas les constituants.'));
      h += pick('tech', [['decanter', '⏳ Décanter (laisser reposer)'], ['filtrer', '🧻 Filtrer'], ['evaporer', '☀️ Évaporer']], s.tech);
      if (s.tech) { var r = M[2][s.tech]; h += r[1] === 2 ? ok(r[0]) : info((r[1] ? '🟡 ' : '❌ ') + r[0]); }
      return h + info('Essaie les trois techniques sur chaque mélange et trouve la meilleure.');
    },
    act: function (s, a, v) { if (a === 'mix') { s.mix = v; s.tech = null; } if (a === 'tech') s.tech = v; }
  });

  /* ======================================================================= sort: classify items into categories (generic) */
  def('sort', {
    init: function () { return { ans: {} }; },
    view: function (s, p) {
      var good = 0, done = 0, h = '<div class="vz-sort">';
      p.items.forEach(function (it, i) {
        var a = s.ans[i], cls = a === undefined ? '' : a === it[1] ? ' good' : ' bad';
        if (a !== undefined) { done++; if (a === it[1]) good++; }
        h += '<div class="vz-si' + cls + '"><span class="vz-sl">' + esc(it[0]) + '</span><span class="vz-row">' + p.cats.map(function (c, j) { return b('a', c, i + ':' + j, a === j ? (j === it[1] ? 'ok' : 'bad') : 'alt'); }).join('') + '</span>' +
          (a !== undefined ? '<small>' + (a === it[1] ? '✅ ' : '❌ C’est « ' + esc(p.cats[it[1]]) + ' ». ') + esc(it[2] || '') + '</small>' : '') + '</div>';
      });
      h += '</div><p class="vz-big">' + good + ' bonne' + (good > 1 ? 's' : '') + ' réponse' + (good > 1 ? 's' : '') + ' sur ' + done + ' (total ' + p.items.length + ')</p>';
      return h + row(b('reset', '↺ Recommencer', '', 'alt')) + (done === p.items.length && good === done ? ok('Tout est bien classé !') : '');
    },
    act: function (s, a, v) { if (a === 'a') { var q = v.split(':'); s.ans[+q[0]] = +q[1]; } if (a === 'reset') s.ans = {}; }
  });

  /* ======================================================================= seq: step-by-step process (generic) */
  def('seq', {
    init: function () { return { i: 0 }; },
    view: function (s, p) {
      var st = p.stages, cur = st[s.i], h = '<div class="vz-seq">';
      st.forEach(function (x, i) { h += (i ? '<span class="vz-arrow">➜</span>' : '') + '<button type="button" class="vz-sq' + (i === s.i ? ' on' : i < s.i ? ' past' : '') + '" data-vz="go" data-vz-v="' + i + '" aria-label="' + esc(x[1]) + '"><span>' + x[0] + '</span><small>' + esc(x[1]) + '</small></button>'; });
      if (p.loop) h += '<span class="vz-arrow">↩</span>';
      h += '</div><div class="vz-stage"><div class="vz-emoji">' + cur[0] + '</div><div><p class="vz-big">' + (s.i + 1) + '. ' + esc(cur[1]) + '</p>' + say(esc(cur[2])) + '</div></div>';
      return h + row(b('mv', '◀ Étape précédente', -1, 'alt') + b('mv', 'Étape suivante ▶', 1, 'ok') + b('say', '🔊', '', 'sm', 'Écouter l’étape')) + (p.loop && s.i === st.length - 1 ? info('Et le cycle recommence !') : '');
    },
    act: function (s, a, v, p) { var n = p.stages.length; if (a === 'go') s.i = +v; if (a === 'mv') s.i = p.loop ? (s.i + (+v) + n) % n : clamp(s.i + (+v), 0, n - 1); },
    say: function (s, p) { var c = p.stages[s.i]; return c[1] + '. ' + c[2]; }
  });

  /* ======================================================================= eprouvette: volume by displacement, and mass */
  var OBJ = [['caillou', '🪨', 25, 65], ['bille d’acier', '⚪', 4, 31], ['boule de pâte à modeler', '🟠', 20, 30], ['gomme', '🧽', 10, 15]];
  def('eprouvette', {
    init: function () { return { inn: {} }; },
    view: function (s) {
      var v0 = 60, vol = v0, mass = 0, names = [];
      OBJ.forEach(function (o, i) { if (s.inn[i]) { vol += o[2]; mass += o[3]; names.push(o[1]); } });
      var Y = function (v) { return 190 - v / 150 * 170; }, g = '<rect x="60" y="15" width="70" height="178" rx="6" fill="none" stroke="currentColor" stroke-width="3"/><rect x="63" y="' + Y(vol) + '" width="64" height="' + (190 - Y(vol)) + '" fill="rgba(37,99,235,.35)"/>';
      for (var t = 0; t <= 150; t += 10) g += '<line x1="130" x2="' + (t % 50 ? 138 : 146) + '" y1="' + Y(t) + '" y2="' + Y(t) + '" stroke="currentColor"/>' + (t % 50 ? '' : '<text x="150" y="' + (Y(t) + 4) + '" font-size="12" fill="currentColor">' + t + ' mL</text>');
      g += '<text x="95" y="180" text-anchor="middle" font-size="22">' + names.join('') + '</text><line x1="40" x2="150" y1="' + Y(v0) + '" y2="' + Y(v0) + '" stroke="#dc2626" stroke-dasharray="4 3"/><text x="10" y="' + (Y(v0) + 4) + '" font-size="11" fill="#dc2626">départ</text>';
      var h = svg(220, 200, g, 'Éprouvette à ' + vol + ' millilitres') + row(OBJ.map(function (o, i) { return b('t', (s.inn[i] ? '✓ ' : '') + o[1] + ' ' + o[0], i, s.inn[i] ? 'ok' : 'alt'); }).join(''));
      h += '<p class="vz-big">Niveau : ' + vol + ' mL · Volume des objets : ' + vol + ' − ' + v0 + ' = ' + (vol - v0) + ' mL</p>';
      h += '<p class="vz-big">⚖️ Masse des objets : ' + mass + ' g</p>';
      return h + info('Compare la bille d’acier et la gomme : la bille prend moins de place mais elle est plus lourde. Masse et volume, ce n’est pas la même chose !');
    },
    act: function (s, a, v) { if (a === 't') { if (s.inn[v]) delete s.inn[v]; else s.inn[v] = 1; } }
  });

  /* ======================================================================= circuit: simple, series, parallel */
  var MAT = [['cuivre', 'fil de cuivre', 1], ['trombone', 'trombone en fer', 1], ['alu', 'papier aluminium', 1], ['mine', 'mine de crayon', 1], ['plastique', 'règle en plastique', 0], ['bois', 'bâton de bois', 0], ['verre', 'bille en verre', 0], ['gomme', 'gomme', 0]];
  var bulb = function (x, y, on) { return '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + (on ? '#fde047' : 'var(--surface,#fff)') + '" stroke="currentColor" stroke-width="2.5"/>' + (on ? '<circle cx="' + x + '" cy="' + y + '" r="26" fill="rgba(253,224,71,.35)"/>' : '') + '<path d="M' + (x - 10) + ' ' + (y - 10) + ' L' + (x + 10) + ' ' + (y + 10) + ' M' + (x + 10) + ' ' + (y - 10) + ' L' + (x - 10) + ' ' + (y + 10) + '" stroke="currentColor" stroke-width="2"/>'; };
  def('circuit', {
    init: function (p) { return { mode: p.mode || 'simple', sw: false, mat: 'cuivre', b1: true, b2: true }; },
    view: function (s, p) {
      var g = '<rect x="40" y="40" width="300" height="140" fill="none" stroke="currentColor" stroke-width="3"/>';
      g += '<rect x="28" y="95" width="24" height="30" fill="var(--surface,#fff)" stroke="none"/><line x1="26" y1="95" x2="54" y2="95" stroke="currentColor" stroke-width="3"/><line x1="33" y1="104" x2="47" y2="104" stroke="currentColor" stroke-width="6"/><text x="8" y="80" font-size="12" fill="currentColor">pile +</text>';
      g += '<rect x="150" y="30" width="60" height="20" fill="var(--surface,#fff)"/><circle cx="155" cy="40" r="4" fill="currentColor"/><circle cx="205" cy="40" r="4" fill="currentColor"/>' + (s.sw ? '<line x1="155" y1="40" x2="205" y2="40" stroke="currentColor" stroke-width="3"/>' : '<line x1="155" y1="40" x2="200" y2="18" stroke="currentColor" stroke-width="3"/>');
      var on1, on2, cond = MAT.filter(function (m) { return m[0] === s.mat; })[0][2] === 1;
      if (s.mode === 'simple') {
        on1 = s.sw && cond;
        g += '<rect x="150" y="170" width="70" height="20" fill="var(--surface,#fff)"/><rect x="155" y="174" width="60" height="12" rx="3" fill="' + (cond ? '#b45309' : '#94a3b8') + '"/><text x="185" y="205" text-anchor="middle" font-size="11" fill="currentColor">objet testé</text>';
        g += '<rect x="322" y="90" width="36" height="40" fill="var(--surface,#fff)"/>' + bulb(340, 110, on1);
      } else if (s.mode === 'serie') {
        var closed = s.sw && s.b1 && s.b2; on1 = closed && s.b1; on2 = closed && s.b2;
        g += '<rect x="322" y="65" width="36" height="36" fill="var(--surface,#fff)"/><rect x="322" y="125" width="36" height="36" fill="var(--surface,#fff)"/>' + (s.b1 ? bulb(340, 83, on1) : '<text x="340" y="88" text-anchor="middle" font-size="12" fill="#dc2626">dévissée</text>') + (s.b2 ? bulb(340, 143, on2) : '<text x="340" y="148" text-anchor="middle" font-size="12" fill="#dc2626">dévissée</text>');
      } else {
        on1 = s.sw && s.b1; on2 = s.sw && s.b2;
        g += '<line x1="260" y1="40" x2="260" y2="180" stroke="currentColor" stroke-width="3"/><rect x="242" y="92" width="36" height="36" fill="var(--surface,#fff)"/><rect x="322" y="92" width="36" height="36" fill="var(--surface,#fff)"/>' + (s.b1 ? bulb(260, 110, on1) : '<text x="260" y="115" text-anchor="middle" font-size="12" fill="#dc2626">dévissée</text>') + (s.b2 ? bulb(340, 110, on2) : '<text x="340" y="115" text-anchor="middle" font-size="12" fill="#dc2626">dévissée</text>');
      }
      var h = (p.mode && p.mode !== 'simple' ? pick('mode', [['serie', 'En série (une seule boucle)'], ['derivation', 'En dérivation (deux boucles)']], s.mode) : '') + svg(380, 215, g, 'Circuit électrique');
      h += row(b('sw', s.sw ? '🔓 Ouvrir l’interrupteur' : '🔒 Fermer l’interrupteur', '', s.sw ? 'alt' : 'ok') + (s.mode !== 'simple' ? b('b1', s.b1 ? 'Dévisser la lampe 1' : 'Revisser la lampe 1', '', 'alt') + b('b2', s.b2 ? 'Dévisser la lampe 2' : 'Revisser la lampe 2', '', 'alt') : ''));
      if (s.mode === 'simple') {
        h += row(MAT.map(function (m) { return b('mat', m[1], m[0], m[0] === s.mat ? 'ok' : 'alt'); }).join(''));
        h += say(!s.sw ? 'L’interrupteur est ouvert : le circuit est coupé, la lampe est éteinte.' : cond ? 'Le ' + esc(MAT.filter(function (m) { return m[0] === s.mat; })[0][1]) + ' laisse passer le courant : c’est un <b>conducteur</b>. La lampe brille !' : 'Le courant ne passe pas : c’est un <b>isolant</b>. La lampe reste éteinte.');
      } else h += say(s.mode === 'serie' ? 'En série, il n’y a qu’une boucle : si une lampe est dévissée, tout s’éteint.' : 'En dérivation, chaque lampe a sa propre boucle : dévisser une lampe n’éteint pas l’autre.');
      return h + info('⚠️ On n’expérimente qu’avec une pile, jamais avec une prise de courant.');
    },
    act: function (s, a, v) { if (a === 'sw') s.sw = !s.sw; if (a === 'mat') s.mat = v; if (a === 'mode') s.mode = v; if (a === 'b1') s.b1 = !s.b1; if (a === 'b2') s.b2 = !s.b2; }
  });

  /* ======================================================================= motion: trajectories (chronophotography) and speed */
  def('motion', {
    init: function () { return { type: 'rectiligne', d: 20, t: 4 }; },
    view: function (s) {
      var pts = [], i, g = '';
      for (i = 0; i < 7; i++) {
        if (s.type === 'rectiligne') pts.push([30 + i * 55, 70]);
        else if (s.type === 'circulaire') pts.push([190 + Math.cos(i / 7 * 2 * Math.PI) * 60, 75 + Math.sin(i / 7 * 2 * Math.PI) * 55]);
        else pts.push([30 + i * 55, 130 - (i * 55) * (330 - i * 55) / 330 * 0.9 / 3]);
      }
      pts.forEach(function (q, k) { g += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="10" fill="#2563eb" opacity="' + (0.25 + k * 0.12) + '"/><text x="' + q[0] + '" y="' + (q[1] + 4) + '" text-anchor="middle" font-size="10" fill="#fff">' + (k + 1) + '</text>'; });
      var EX = { rectiligne: 'Un sprinteur sur 100 m, une bille qui roule droit.', circulaire: 'Une nacelle de grande roue, l’extrémité d’une aiguille.', curviligne: 'Un ballon lancé, une balle de tennis.' };
      var h = pick('type', [['rectiligne', '➡️ Rectiligne'], ['circulaire', '🔄 Circulaire'], ['curviligne', '⤴️ Curviligne']], s.type) + svg(380, 150, g, 'Trajectoire ' + s.type);
      h += say('Trajectoire <b>' + s.type + '</b> : ' + EX[s.type] + ' Chaque point montre la position de l’objet à intervalles réguliers.');
      var v = s.d / s.t;
      return h + row(step('d', 'distance (m)', s.d) + step('t', 'durée (s)', s.t)) + '<p class="vz-big">v = ' + s.d + ' ÷ ' + s.t + ' = ' + nf(Math.round(v * 100) / 100) + ' m/s ≈ ' + nf(Math.round(v * 3.6 * 10) / 10) + ' km/h</p>';
    },
    act: function (s, a, v) { if (a === 'type') s.type = v; if (a === 'd') s.d = clamp(s.d + 5 * (+v), 5, 100); if (a === 't') s.t = clamp(s.t + (+v), 1, 30); }
  });

  /* ======================================================================= chain: build a food chain */
  var ORG = [['herbe', '🌿', 'p'], ['acacia', '🌳', 'p'], ['zèbre', '🦓', 'c'], ['girafe', '🦒', 'c'], ['criquet', '🦗', 'c'], ['pintade', '🐓', 'c'], ['lion', '🦁', 'c'], ['champignons', '🍄', 'd']];
  var EATS = { 'herbe>zèbre': 1, 'herbe>criquet': 1, 'acacia>girafe': 1, 'criquet>pintade': 1, 'zèbre>lion': 1, 'girafe>lion': 1, 'pintade>lion': 1, 'lion>champignons': 1, 'zèbre>champignons': 1, 'girafe>champignons': 1, 'herbe>champignons': 1, 'acacia>champignons': 1, 'pintade>champignons': 1, 'criquet>champignons': 1 };
  var ROLE = { p: ['producteur', '#16a34a'], c: ['consommateur', '#ea580c'], d: ['décomposeur', '#92400e'] };
  def('chain', {
    init: function () { return { ch: [] }; },
    view: function (s) {
      var h = '<div class="vz-row">' + ORG.map(function (o, i) { return b('add', o[1] + ' ' + o[0], i, 'alt'); }).join('') + '</div><div class="vz-chain">';
      var allOk = s.ch.length >= 3 && ORG[s.ch[0]][2] === 'p', msgs = [];
      s.ch.forEach(function (i, k) {
        var o = ORG[i];
        if (k) { var prev = ORG[s.ch[k - 1]], okL = !!EATS[prev[0] + '>' + o[0]]; if (!okL) { allOk = false; msgs.push('❌ ' + prev[0] + ' n’est pas mangé(e) par ' + o[0] + '.'); } h += '<span class="vz-arrow' + (okL ? '' : ' bad') + '" title="est mangé par">➜</span>'; }
        h += '<span class="vz-org" style="border-color:' + ROLE[o[2]][1] + '"><span>' + o[1] + '</span><small>' + esc(o[0]) + '</small><small style="color:' + ROLE[o[2]][1] + '">' + ROLE[o[2]][0] + '</small></span>';
      });
      h += '</div>' + row(b('undo', '↩ Retirer le dernier', '', 'alt') + b('clr', 'Effacer', '', 'alt'));
      if (s.ch.length && ORG[s.ch[0]][2] !== 'p') msgs.unshift('🌱 Une chaîne alimentaire commence toujours par un producteur (un végétal).');
      return h + (msgs.length ? info(msgs.join('<br>')) : '') + (allOk && !msgs.length ? ok('Belle chaîne alimentaire ! La flèche se lit « est mangé par ».') : info('Touche les êtres vivants dans l’ordre : qui est mangé par qui ?'));
    },
    act: function (s, a, v) { if (a === 'add' && s.ch.length < 6) s.ch.push(+v); if (a === 'undo') s.ch.pop(); if (a === 'clr') s.ch = []; }
  });

  /* ======================================================================= key: dichotomous identification key */
  var ANI = [['chat', '🐱', 'mammifères', { sq: 1, poils: 1 }], ['chauve-souris', '🦇', 'mammifères', { sq: 1, poils: 1 }], ['baleine', '🐋', 'mammifères', { sq: 1, poils: 1 }], ['aigle', '🦅', 'oiseaux', { sq: 1, poils: 0, plumes: 1 }], ['requin', '🦈', 'poissons', { sq: 1, poils: 0, plumes: 0, nag: 1 }], ['crocodile', '🐊', 'reptiles', { sq: 1, poils: 0, plumes: 0, nag: 0, ecai: 1 }], ['grenouille', '🐸', 'amphibiens', { sq: 1, poils: 0, plumes: 0, nag: 0, ecai: 0 }], ['papillon', '🦋', 'insectes', { sq: 0, six: 1 }], ['araignée', '🕷️', 'arachnides', { sq: 0, six: 0 }]];
  var TREE = { q: 'A-t-il un squelette interne (des os) ?', k: 'sq', yes: { q: 'A-t-il des poils ?', k: 'poils', yes: 'mammifères', no: { q: 'A-t-il des plumes ?', k: 'plumes', yes: 'oiseaux', no: { q: 'A-t-il des nageoires et des branchies ?', k: 'nag', yes: 'poissons', no: { q: 'A-t-il une peau couverte d’écailles sèches ?', k: 'ecai', yes: 'reptiles', no: 'amphibiens' } } } }, no: { q: 'A-t-il 6 pattes ?', k: 'six', yes: 'insectes', no: 'arachnides' } };
  var ART = { chat: 'le ', 'chauve-souris': 'la ', baleine: 'la ', aigle: 'l’', requin: 'le ', crocodile: 'le ', grenouille: 'la ', papillon: 'le ', 'araignée': 'l’' };
  var the = function (n) { return (ART[n] || 'le ') + n; }, The = function (n) { var t = the(n); return t.charAt(0).toUpperCase() + t.slice(1); };
  def('key', {
    init: function () { return { a: 0, path: [] }; },
    node: function (s) { var n = TREE; s.path.forEach(function (x) { n = x ? n.yes : n.no; }); return n; },
    view: function (s) {
      var A = ANI[s.a], n = this.node(s), h = '<div class="vz-row">' + ANI.map(function (x, i) { return b('ani', x[1] + ' ' + x[0], i, i === s.a ? 'ok' : 'alt'); }).join('') + '</div>';
      h += '<p class="vz-big" style="font-size:2.4rem">' + A[1] + ' <span style="font-size:1.3rem">' + esc(A[0]) + '</span></p>';
      var trail = [], m = TREE; s.path.forEach(function (x) { trail.push(m.q + ' → ' + (x ? 'oui' : 'non')); m = x ? m.yes : m.no; });
      if (trail.length) h += '<ol class="vz-steps">' + trail.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>';
      if (typeof n === 'string') h += (n === A[2] ? ok(esc(The(A[0])) + ' fait partie des <b>' + n + '</b>.') : info('La clé t’amène aux ' + n + ', mais ' + esc(the(A[0])) + ' fait partie des ' + A[2] + '. Revois une réponse.')) + row(b('reset', '↺ Recommencer', '', 'alt'));
      else h += '<p class="vz-big">' + esc(n.q) + '</p>' + row(b('ans', '✅ Oui', 1, 'ok') + b('ans', '❌ Non', 0, 'bad') + b('say', '🔊', '', 'sm', 'Écouter la question'));
      return h + info('On classe les êtres vivants selon ce qu’ils possèdent (os, poils, plumes…), pas selon ce qu’ils font (voler, nager).');
    },
    act: function (s, a, v) { if (a === 'ani') { s.a = +v; s.path = []; } if (a === 'ans' && typeof this.node(s) !== 'string') s.path.push(+v); if (a === 'reset') s.path = []; },
    say: function (s) { var n = this.node(s); return typeof n === 'string' ? n : n.q; }
  });

  /* ======================================================================= timeline: history of life, linear or « Earth in 24 hours » */
  var EVT = [[4600, 'Formation de la Terre', '🌍'], [3800, 'Premières traces de vie dans l’océan', '🦠'], [540, 'Explosion des animaux marins', '🐚'], [470, 'Premières plantes sur la terre ferme', '🌱'], [230, 'Premiers dinosaures', '🦕'], [66, 'Disparition des dinosaures', '☄️'], [7, 'Premiers ancêtres de l’être humain', '🐒'], [0.3, 'Homo sapiens (notre espèce)', '🧍']];
  def('timeline', {
    init: function () { return { i: 0, mode: 'day' }; },
    view: function (s) {
      var E = EVT[s.i], g = '<line x1="20" y1="60" x2="600" y2="60" stroke="currentColor" stroke-width="4"/>';
      var X = function (ma) { return s.mode === 'day' ? 20 + (4600 - ma) / 4600 * 580 : 20 + (4600 - ma) / 4600 * 580; };
      EVT.forEach(function (e, i) { g += '<circle cx="' + X(e[0]) + '" cy="60" r="' + (i === s.i ? 11 : 6) + '" fill="' + (i === s.i ? '#dc2626' : '#2563eb') + '"/>'; });
      g += '<text x="20" y="92" font-size="12" fill="currentColor">' + (s.mode === 'day' ? '0 h' : 'il y a 4,6 milliards d’années') + '</text><text x="600" y="92" text-anchor="end" font-size="12" fill="currentColor">' + (s.mode === 'day' ? '24 h (aujourd’hui)' : 'aujourd’hui') + '</text>';
      var hours = (4600 - E[0]) / 4600 * 24, hh = Math.floor(hours), mm = Math.floor((hours - hh) * 60), ss = Math.round(((hours - hh) * 60 - mm) * 60);
      var h = pick('mode', [['day', '🕛 La Terre en 24 heures'], ['ma', '📏 En millions d’années']], s.mode) + svg(620, 100, g, 'Frise de l’histoire de la Terre');
      h += '<div class="vz-stage"><div class="vz-emoji">' + E[2] + '</div><div><p class="vz-big">' + esc(E[1]) + '</p>' + say('Il y a environ <b>' + (E[0] >= 1 ? nf(E[0]) + ' millions' : nf(E[0] * 1000) + ' mille') + ' d’années</b>.' + (s.mode === 'day' ? ' Si toute l’histoire de la Terre tenait en une journée, ce serait à <b>' + hh + ' h ' + String(mm).padStart(2, '0') + ' min ' + (hh >= 23 ? String(ss).padStart(2, '0') + ' s' : '') + '</b>.' : '')) + '</div></div>';
      return h + row(b('mv', '◀', -1, 'alt', 'Événement précédent') + b('mv', '▶', 1, 'ok', 'Événement suivant') + b('say', '🔊', '', 'sm', 'Écouter')) + info('Les fossiles nous racontent cette histoire. L’être humain n’apparaît que dans les toutes dernières minutes de la « journée » !');
    },
    act: function (s, a, v) { if (a === 'mv') s.i = clamp(s.i + (+v), 0, EVT.length - 1); if (a === 'mode') s.mode = v; },
    say: function (s) { var E = EVT[s.i]; return E[1] + ', il y a environ ' + (E[0] >= 1 ? E[0] + ' millions' : E[0] * 1000 + ' mille') + ' d’années.'; }
  });

  /* ======================================================================= climate: ombrothermic diagram (approximate averages) */
  var CLIM = {
    jhb: ['Johannesburg', [125, 90, 90, 50, 15, 7, 5, 6, 25, 70, 110, 120], [20.5, 20, 18.5, 15.5, 12.5, 9.5, 10, 12.5, 16, 18, 19, 20]],
    paris: ['Paris', [50, 42, 48, 52, 63, 50, 62, 53, 48, 62, 52, 58], [5, 5.5, 9, 11.5, 15, 18.5, 20.5, 20, 17, 12.5, 8, 5]]
  };
  var MOIS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'], MOISL = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  def('climate', {
    init: function () { return { c: 'jhb', m: 0 }; },
    view: function (s) {
      var Cc = CLIM[s.c], W = 600, bw = 44, g = '', Yp = function (mm) { return 190 - mm / 140 * 160; }, Yt = function (t) { return 190 - t / 30 * 160; };
      Cc[1].forEach(function (mm, i) { g += '<rect data-m="' + i + '" x="' + (50 + i * bw) + '" y="' + Yp(mm) + '" width="' + (bw - 8) + '" height="' + (190 - Yp(mm)) + '" fill="#2563eb" opacity="' + (i === s.m ? 0.95 : 0.5) + '"/><text x="' + (50 + i * bw + 18) + '" y="206" text-anchor="middle" font-size="12" fill="currentColor">' + MOIS[i] + '</text>'; });
      g += '<polyline fill="none" stroke="#dc2626" stroke-width="3" points="' + Cc[2].map(function (t, i) { return (50 + i * bw + 18) + ',' + Yt(t); }).join(' ') + '"/>' + '<circle cx="' + (50 + s.m * bw + 18) + '" cy="' + Yt(Cc[2][s.m]) + '" r="6" fill="#dc2626"/>';
      g += '<text x="10" y="20" font-size="11" fill="#2563eb">pluie (mm)</text><text x="' + (W - 10) + '" y="20" text-anchor="end" font-size="11" fill="#dc2626">température (°C)</text>';
      var tot = Cc[1].reduce(function (a, x) { return a + x; }, 0);
      var h = pick('c', [['jhb', 'Johannesburg'], ['paris', 'Paris']], s.c) + svg(W, 215, g, 'Diagramme ombrothermique de ' + Cc[0]);
      h += row(MOIS.map(function (x, i) { return b('m', MOISL[i].slice(0, 3) + '.', i, i === s.m ? 'ok' : 'alt', MOISL[i]); }).join(''));
      h += '<p class="vz-big">' + Cc[0] + ', ' + MOISL[s.m] + ' : environ ' + nf(Cc[2][s.m]) + ' °C et ' + Cc[1][s.m] + ' mm de pluie</p>';
      h += say(s.c === 'jhb' ? 'À Johannesburg, les pluies tombent surtout en été (octobre à mars) ; l’hiver (juin à août) est sec et frais. Total ≈ ' + tot + ' mm par an.' : 'À Paris, il pleut un peu chaque mois ; l’été (juin à août) est le plus chaud. Total ≈ ' + tot + ' mm par an.');
      return h + info('Barres bleues : la pluie de chaque mois. Ligne rouge : la température moyenne. Valeurs moyennes arrondies.');
    },
    act: function (s, a, v) { if (a === 'c') s.c = v; if (a === 'm') s.m = +v; }
  });

  /* ======================================================================= greenhouse: simplified greenhouse effect */
  def('greenhouse', {
    init: function () { return { lv: 1 }; },
    view: function (s) {
      var lv = s.lv, back = [0, 3, 5][lv], g = '<circle cx="300" cy="260" r="150" fill="#2563eb" opacity=".8"/><path d="M150 260 A150 150 0 0 1 450 260" fill="#16a34a" opacity=".6"/>';
      g += '<path d="M90 260 A210 210 0 0 1 510 260" fill="none" stroke="rgba(148,163,184,.7)" stroke-width="' + [2, 14, 28][lv] + '"/><text x="40" y="20" font-size="30">☀️</text>';
      for (var i = 0; i < 4; i++) g += '<line x1="' + (80 + i * 40) + '" y1="30" x2="' + (210 + i * 30) + '" y2="125" stroke="#f59e0b" stroke-width="4"/>';
      for (i = 0; i < 6; i++) { var x = 230 + i * 30, trapped = i < back; g += '<line x1="' + x + '" y1="120" x2="' + (x + 10) + '" y2="' + (trapped ? 70 : 10) + '" stroke="#dc2626" stroke-width="4" stroke-dasharray="6 4"/>' + (trapped ? '<line x1="' + (x + 10) + '" y1="70" x2="' + (x + 2) + '" y2="118" stroke="#dc2626" stroke-width="3"/>' : ''); }
      var T = ['environ −18 °C : la Terre serait gelée', 'environ 15 °C en moyenne : la vie est possible', 'plus de 15 °C : la planète se réchauffe'][lv];
      var h = svg(600, 270, g, 'Effet de serre') + pick('lv', [['0', 'Sans gaz à effet de serre'], ['1', 'Effet de serre naturel'], ['2', 'Effet de serre renforcé']], String(lv));
      h += '<p class="vz-big">🌡️ ' + T + '</p>' + say(['Sans gaz à effet de serre, toute la chaleur repartirait dans l’espace.', 'Une partie de la chaleur (flèches rouges) est retenue par les gaz de l’atmosphère : c’est un phénomène naturel et utile.', 'Avec plus de dioxyde de carbone (charbon, pétrole, gaz brûlés), plus de chaleur est retenue : le climat se réchauffe.'][lv]);
      return h + info('Modèle simplifié : flèches jaunes = lumière du Soleil, flèches rouges = chaleur qui repart. Les flèches rouges qui reviennent vers le sol sont retenues.');
    },
    act: function (s, a, v) { if (a === 'lv') s.lv = +v; }
  });

  /* ======================================================================= layers: inside the Earth */
  var LAY = [['croute', 'La croûte', '#a16207', 'Couche rocheuse très fine, de 5 à 70 km environ. Nous vivons dessus. Elle est découpée en plaques.', 'la peau de la pêche'], ['manteau', 'Le manteau', '#ea580c', 'Roches très chaudes qui se déforment très lentement, sur environ 2 900 km d’épaisseur.', 'la chair de la pêche'], ['noyau', 'Le noyau', '#dc2626', 'Au centre, surtout du fer, à plusieurs milliers de degrés.', 'le noyau de la pêche']];
  def('layers', {
    init: function () { return { i: 0 }; },
    view: function (s) {
      var g = '<path d="M20 230 A210 210 0 0 1 440 230 Z" fill="#a16207"/><path d="M30 230 A200 200 0 0 1 430 230 Z" fill="#ea580c"/><path d="M130 230 A100 100 0 0 1 330 230 Z" fill="#dc2626"/>';
      g += '<path d="M' + [20, 30, 130][s.i] + ' 230 A' + [210, 200, 100][s.i] + ' ' + [210, 200, 100][s.i] + ' 0 0 1 ' + [440, 430, 330][s.i] + ' 230" fill="none" stroke="#fde047" stroke-width="6"/>';
      var L = LAY[s.i], h = svg(460, 240, g, 'Coupe de la Terre') + row(LAY.map(function (x, i) { return b('i', x[1], i, i === s.i ? 'ok' : 'alt'); }).join('') + b('say', '🔊', '', 'sm', 'Écouter'));
      return h + '<p class="vz-big" style="color:' + L[2] + '">' + L[1] + '</p>' + say(L[3]) + info('🍑 Si la Terre était une pêche : ' + L[1].toLowerCase() + ' serait ' + L[4] + '.');
    },
    act: function (s, a, v) { if (a === 'i') s.i = +v; },
    say: function (s) { return LAY[s.i][1] + '. ' + LAY[s.i][3]; }
  });

  /* ======================================================================= plate: build a balanced meal */
  var FOOD = [['salade', '🥗', 'fl'], ['carottes', '🥕', 'fl'], ['pomme', '🍎', 'fl'], ['orange', '🍊', 'fl'], ['riz', '🍚', 'fe'], ['pain', '🍞', 'fe'], ['pap (maïs)', '🌽', 'fe'], ['poulet', '🍗', 'pr'], ['poisson', '🐟', 'pr'], ['haricots', '🫘', 'pr'], ['œuf', '🥚', 'pr'], ['yaourt', '🥛', 'la'], ['fromage', '🧀', 'la'], ['frites', '🍟', 'gr'], ['beurre', '🧈', 'gr'], ['bonbons', '🍬', 'su'], ['soda', '🥤', 'su'], ['eau', '💧', 'ea']];
  var FAM = { fl: 'fruits et légumes', fe: 'féculents', pr: 'protéines', la: 'produits laitiers', gr: 'matières grasses', su: 'produits sucrés', ea: 'eau' };
  def('plate', {
    init: function () { return { p: [] }; },
    view: function (s) {
      var c = {}; s.p.forEach(function (i) { var f = FOOD[i][2]; c[f] = (c[f] || 0) + 1; });
      var h = '<div class="vz-row">' + FOOD.map(function (f, i) { return b('add', f[1] + ' ' + f[0], i, 'alt'); }).join('') + '</div>';
      h += '<div class="vz-plate">' + (s.p.length ? s.p.map(function (i) { return '<span title="' + esc(FOOD[i][0]) + '">' + FOOD[i][1] + '</span>'; }).join('') : '<small>Compose ton déjeuner : touche les aliments.</small>') + '</div>' + row(b('undo', '↩ Retirer le dernier', '', 'alt') + b('clr', 'Vider l’assiette', '', 'alt'));
      var need = ['fl', 'fe', 'pr', 'la', 'ea'].filter(function (f) { return !c[f]; }), warn = [];
      if ((c.su || 0) >= 2) warn.push('beaucoup de produits sucrés');
      if ((c.gr || 0) >= 2) warn.push('beaucoup de matières grasses');
      h += '<div class="vz-tw"><table class="vz-pv"><tbody>' + Object.keys(FAM).map(function (f) { return '<tr><td>' + FAM[f] + '</td><td>' + (c[f] || 0) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      if (!s.p.length) return h;
      return h + (need.length ? info('Il manque : ' + need.map(function (f) { return FAM[f]; }).join(', ') + '.') : '') + (warn.length ? info('⚠️ Attention : ' + warn.join(' et ') + '.') : '') + (!need.length && !warn.length ? ok('Repas équilibré : une portion de chaque famille, et de l’eau !') : '');
    },
    act: function (s, a, v) { if (a === 'add' && s.p.length < 10) s.p.push(+v); if (a === 'undo') s.p.pop(); if (a === 'clr') s.p = []; }
  });

  /* ======================================================================= heart: pulse and blood path */
  var LOOP = [['🫀', 'Le cœur pompe', 'Le cœur, un muscle, envoie le sang dans les artères.'], ['🫁', 'Les poumons', 'Le sang se charge en oxygène.'], ['🫀', 'Retour au cœur', 'Le sang riche en oxygène revient au cœur, qui le renvoie dans tout le corps.'], ['💪', 'Les muscles et les organes', 'Le sang leur apporte l’oxygène et les nutriments venus de l’intestin.'], ['🔁', 'Retour par les veines', 'Le sang revient au cœur par les veines : le circuit est fermé.']];
  def('heart', {
    init: function () { return { e: 0, i: 0 }; },
    view: function (s) {
      var bpm = [80, 110, 150][s.e], h = pick('e', [['0', '🛋️ Au repos'], ['1', '🚶 En marchant'], ['2', '🏃 En courant']], String(s.e));
      h += '<p class="vz-big"><span class="vz-beat" style="animation-duration:' + (60 / bpm).toFixed(2) + 's">❤️</span> environ ' + bpm + ' battements par minute</p>';
      h += say('Plus l’effort est grand, plus les muscles ont besoin d’oxygène : le cœur bat plus vite. Pour prendre ton pouls, compte les battements pendant 15 secondes et multiplie par 4.');
      var L = LOOP[s.i];
      h += '<div class="vz-seq">' + LOOP.map(function (x, i) { return (i ? '<span class="vz-arrow">➜</span>' : '') + '<button type="button" class="vz-sq' + (i === s.i ? ' on' : '') + '" data-vz="go" data-vz-v="' + i + '"><span>' + x[0] + '</span><small>' + esc(x[1]) + '</small></button>'; }).join('') + '<span class="vz-arrow">↩</span></div>';
      return h + '<p class="vz-big">' + esc(L[1]) + '</p>' + say(esc(L[2])) + row(b('go', 'Étape suivante ▶', (s.i + 1) % LOOP.length, 'ok'));
    },
    act: function (s, a, v) { if (a === 'e') s.e = +v; if (a === 'go') s.i = +v; }
  });

  /* ======================================================================= day: sleep, activity, screens */
  def('day', {
    init: function () { return { sl: 8, ac: 30, sc: 3 }; },
    view: function (s) {
      var g = '', W = 600, seg = [[s.sl, '#4f46e5', 'sommeil'], [s.ac / 60, '#16a34a', 'activité'], [s.sc, '#dc2626', 'écrans']], x = 10;
      seg.forEach(function (q) { var w = q[0] / 24 * (W - 20); g += '<rect x="' + x + '" y="20" width="' + w + '" height="36" fill="' + q[1] + '"/>' + (w > 50 ? '<text x="' + (x + w / 2) + '" y="43" text-anchor="middle" font-size="12" fill="#fff">' + q[2] + '</text>' : ''); x += w; });
      g += '<rect x="10" y="20" width="' + (W - 20) + '" height="36" fill="none" stroke="currentColor"/><text x="10" y="74" font-size="11" fill="currentColor">0 h</text><text x="' + (W - 10) + '" y="74" text-anchor="end" font-size="11" fill="currentColor">24 h</text>';
      var h = svg(W, 80, g, 'Ma journée') + row(step('sl', 'sommeil (h)', s.sl) + step('ac', 'activité physique (min)', s.ac) + step('sc', 'écrans (h)', s.sc));
      var fb = [s.sl >= 9 && s.sl <= 11 ? ok('Sommeil : ' + s.sl + ' h, c’est bien (9 à 11 h conseillées).') : info('Sommeil : ' + s.sl + ' h. On conseille 9 à 11 h à ton âge.'), s.ac >= 60 ? ok('Activité : ' + s.ac + ' min, bravo (au moins 60 min par jour).') : info('Activité : ' + s.ac + ' min. On conseille au moins 60 minutes par jour.'), s.sc <= 2 ? ok('Écrans : ' + s.sc + ' h. Pense à les éteindre avant de dormir.') : info('Écrans : ' + s.sc + ' h. C’est beaucoup : moins d’écrans, et jamais juste avant de dormir.')];
      return h + fb.join('');
    },
    act: function (s, a, v) { if (a === 'sl') s.sl = clamp(s.sl + (+v), 5, 13); if (a === 'ac') s.ac = clamp(s.ac + 15 * (+v), 0, 180); if (a === 'sc') s.sc = clamp(s.sc + (+v), 0, 8); }
  });

  /* ======================================================================= robotsense: obstacle avoidance with a distance sensor */
  var WALLS = { '3,0': 1, '3,1': 1, '5,2': 1, '5,3': 1, '1,3': 1, '6,0': 1 };
  var DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]], ARR = ['➡️', '⬇️', '⬅️', '⬆️'];
  def('robotsense', {
    init: function () { return { x: 0, y: 0, d: 0, prog: 'capteur', bumps: 0, steps: 0, trail: { '0,0': 1 } }; },
    blocked: function (s) { var nx = s.x + DIRS[s.d][0], ny = s.y + DIRS[s.d][1]; return nx < 0 || ny < 0 || nx > 7 || ny > 4 || !!WALLS[nx + ',' + ny]; },
    view: function (s) {
      var h = '<div class="vz-robo">';
      for (var y = 0; y < 5; y++) for (var x = 0; x < 8; x++) { var k = x + ',' + y; h += '<span class="vz-rc' + (WALLS[k] ? ' wall' : s.trail[k] ? ' trail' : '') + '">' + (x === s.x && y === s.y ? ARR[s.d] : WALLS[k] ? '🧱' : '') + '</span>'; }
      var bl = this.blocked(s);
      h += '</div>' + pick('prog', [['capteur', '🤖 Avec capteur'], ['aveugle', '🙈 Sans capteur']], s.prog);
      h += '<pre class="vz-code">' + (s.prog === 'capteur' ? 'répéter indéfiniment\n  si obstacle devant alors\n    tourner à droite\n  sinon\n    avancer' : 'répéter indéfiniment\n  avancer') + '</pre>';
      h += '<p class="vz-big">Capteur : ' + (bl ? '🟥 obstacle devant !' : '🟩 voie libre') + '</p>';
      h += row(b('tick', '▶ Une étape', 1, 'ok') + b('tick', '⏩ 10 étapes', 10) + b('reset', '↺', '', 'alt', 'Recommencer'));
      return h + say('Étapes : ' + s.steps + ' · Chocs contre un mur : <b>' + s.bumps + '</b>.') + info(s.prog === 'capteur' ? 'Grâce au capteur, le robot teste la condition à chaque étape et évite les murs.' : 'Sans capteur, le robot fonce dans le mur : il faut une condition « si… alors… sinon ».');
    },
    act: function (s, a, v) {
      if (a === 'prog') { s.prog = v; return; }
      if (a === 'reset') { s.x = 0; s.y = 0; s.d = 0; s.bumps = 0; s.steps = 0; s.trail = { '0,0': 1 }; return; }
      if (a === 'tick') for (var k = 0; k < +v; k++) {
        s.steps++;
        if (this.blocked(s)) { if (s.prog === 'capteur') s.d = (s.d + 1) % 4; else s.bumps++; }
        else { s.x += DIRS[s.d][0]; s.y += DIRS[s.d][1]; s.trail[s.x + ',' + s.y] = 1; }
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
