/* Read-only progress adapters. Each level keeps its own state in localStorage (same origin).
   The hub only summarises it; it never writes to a module's keys.
   Adapters must tolerate missing or changed shapes and return null on any doubt. */
(function (root) {
  function read(key) { try { var r = localStorage.getItem(key); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
  var count = function (o) { return o && typeof o === 'object' ? Object.keys(o).length : 0; };
  var adapters = {
    cp: function (s) { var d = count(s.days); return d ? d + ' jour' + (d > 1 ? 's' : '') + ' joué' + (d > 1 ? 's' : '') : null; },
    cm2: function (s) { var d = count(s.days); return d ? d + ' jour' + (d > 1 ? 's' : '') + ' travaillé' + (d > 1 ? 's' : '') : null; },
    '5e': function (s) { var e = count(s.exerciseProgress); return e || s.points ? e + ' exercices · ' + (s.points || 0) + ' pts' : null; },
    lycee: function (s) { var b = count(s.prog); return b || s.xp ? b + ' cours ouverts · ' + (s.xp || 0) + ' XP' : null; }
  };
  root.KNProgress = {
    summary: function (level) {
      try {
        if (level.storage && level.storage.kind === 'kn') {   /* generic levels: the active child's shared record */
          var ac = read('kn:v1:acct'), id = ac && ac.active, rec = id && read('kn:v1:rec:' + id);
          var n = rec ? Object.keys(rec.skills || {}).filter(function (k) { return k.indexOf(level.id + '.') === 0; }).length : 0;
          return n ? n + ' compétence' + (n > 1 ? 's' : '') + ' abordée' + (n > 1 ? 's' : '') : null;
        } var st = level.storage && read(level.storage.key); var f = adapters[level.storage && level.storage.kind]; return st && f ? f(st) : null; }
      catch (e) { return null; }
    },
    last: function () { return read('kn:last'); }
  };
})(window);
