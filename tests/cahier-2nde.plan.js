// Contrôles du calendrier : 40 jours, 10 exercices chacun, aucun générateur inconnu, aucune erreur de rendu.
module.exports = function (C2, ok, section, strip, tagsBalanced, BAD) {
  section('calendrier');
  const days = C2.PLAN.days;
  ok(days.length === 40, 'le cahier compte 40 jours (' + days.length + ')');
  for (const s of ['S1', 'S2']) ok(days.filter(d => d.sem === s).length === 20, s + ' compte 20 jours');
  ok(days.filter(d => d.kind === 'bilan').length === 8, '8 jours de bilan');
  const seenQ = new Set(); let total = 0, dup = 0;
  for (const d of days) {
    let day;
    try { day = C2.day(d.id); } catch (e) { ok(false, d.id + ' : ' + e.message); continue; }
    ok(day.exercises.length === 10, d.id + ' : ' + day.exercises.length + ' exercices au lieu de 10');
    const qs = new Set();
    for (const ex of day.exercises) {
      total++;
      ok(!BAD.test(strip(ex.q + ex.sol + ex.show)) && tagsBalanced(ex.q + ex.sol), d.id + ' #' + ex.n + ' (' + ex.gen + ') : texte invalide');
      if (qs.has(ex.q)) { dup++; ok(false, d.id + ' : énoncé en double dans la journée (' + ex.gen + ')'); } qs.add(ex.q);
      seenQ.add(ex.q);
    }
    ok(JSON.stringify(C2.day(d.id)) === JSON.stringify(day), d.id + ' : le jour n’est pas reproductible');
  }
  ok(total === 400, '400 exercices au total (' + total + ')');
  console.log('  ' + seenQ.size + ' énoncés distincts sur ' + total);
  ok(seenQ.size >= 380, 'au moins 380 énoncés distincts dans tout le cahier (' + seenQ.size + ')');
  const used = new Set(); for (const d of days) for (const ex of C2.day(d.id).exercises) used.add(ex.gen);
  const unused = C2.ORDER.filter(g => !used.has(g));
  ok(unused.length === 0, 'tous les générateurs servent au moins une fois ; inutilisés : ' + unused.join(', '));
};
