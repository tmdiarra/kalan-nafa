/* Calendrier du cahier : 2 semestres × 4 semaines × 5 jours = 40 jours de 10 exercices.
   Jours 1 à 4 de chaque semaine : un thème (8 exercices) + 1 défi (problème) + 1 rappel d'un thème déjà vu.
   Jour 5 : bilan de la semaine (10 exercices tirés des 4 jours) ; le dernier jour de chaque semestre couvre tout le semestre,
   et celui de l'année tout le cahier. Chaque exercice vient d'un générateur (id:difficulté) ; la graine est fixe,
   donc l'écran, l'impression et le corrigé montrent toujours les mêmes exercices. */
(function (M) {
  'use strict';
  var T = function (title, g) { return { title: title, g: g.split(' ') }; };
  var SEM = [
    { id: 'S1', title: 'Semestre 1', sub: 'Calculer, résoudre, fonctions et droites', weeks: [
      { title: 'Nombres et calculs', days: [
        T('Fractions et priorités opératoires', 'frac_add:1 frac_mul_div:1 frac_irred:1 pgcd:1 prio_ops:1 frac_expr:1 frac_add:2 frac_mul_div:2 prio_ops:2'),
        T('Puissances, notation scientifique, conversions', 'pow_rules:1 pow_rules:2 pow_rules:3 pow10_sci:1 pow10_sci:2 rounding:1 rounding:2 conversions:1 conversions:2'),
        T('Racines carrées', 'sqrt_simplify:1 sqrt_simplify:2 sqrt_ops:1 sqrt_ops:2 rationalize:1 compare_nums:1 compare_nums:2 pythagore_side:2'),
        T('Ensembles de nombres, intervalles, valeur absolue', 'nb_ensemble:1 nb_ensemble:2 interval_from_ineq:1 interval_from_ineq:2 interval_ops:1 abs_value:1 abs_eq:1 abs_ineq:1')] },
      { title: 'Calcul algébrique et équations', days: [
        T('Développer', 'expand_double:1 expand_double:2 ident_sq:1 ident_sq:2 ident_conj:1 ident_conj:2 expand_mix:1 eval_expr_x:2'),
        T('Factoriser', 'factor_common:1 factor_common:2 factor_ident:1 factor_ident:2 factor_mixed:1 factor_mixed:2 ident_sq:2 ident_conj:2'),
        T('Équations du premier degré et formules', 'eq_lin:1 eq_lin:2 eq_lin:3 eq_lin_frac:1 isolate:1 isolate:2 eq_problem:1 eq_tarif:1'),
        T('Équations produit, quotient et carré', 'eq_prod:1 eq_prod:2 eq_sq:1 eq_sq:2 eq_poly_factor:1 eq_poly_factor:2 eq_quot:1 eq_quot:2')] },
      { title: 'Inéquations, pourcentages, fonctions', days: [
        T('Inéquations du premier degré', 'ineq_lin:1 ineq_lin:2 ineq_lin:3 eq_tarif:2 abs_ineq:2 bounds_ops:1 bounds_ops:2 interval_ops:2'),
        T('Signe d’un produit ou d’un quotient', 'ineq_prod:1 ineq_prod:2 ineq_prod:3 ineq_quot:2 ineq_quot:3 eq_prod:2 eq_quot:2 affine_var_choice:1'),
        T('Pourcentages et évolutions', 'pct_of:1 pct_of:2 pct_of:3 pct_evolution:1 pct_successive:1 pct_reciprocal:1 prob_remise_tva:1 prob_interets:1'),
        T('Fonctions : image, antécédent, ensemble de définition', 'fn_image:1 fn_image:2 fn_image:3 fn_antecedent:1 fn_antecedent:2 fn_table_read:1 fn_table_read:2 domain_choice:1')] },
      { title: 'Fonctions affines, droites, algorithmique', days: [
        T('Lecture graphique', 'graph_image:1 graph_image:2 graph_antecedents:1 graph_antecedents:2 graph_extremum:1 graph_extremum:2 graph_variation:1 graph_ineq:1'),
        T('Fonctions affines et droites', 'affine_from_pts:1 affine_from_pts:2 affine_coef:1 affine_coef:2 line_eq_pts:1 line_eq_pts:2 pt_on_line:1 pt_on_curve:1'),
        T('Systèmes d’équations', 'system_lin:1 system_lin:2 system_lin:3 line_inter:1 line_inter:2 system_problem:1 system_problem:2 eq_problem:2'),
        T('Algorithmique et Python (1)', 'py_trace:1 py_trace:2 py_fn:1 py_list:1 py_list:2 py_if:1 py_complete:1 py_trace:3')] }
    ] },
    { id: 'S2', title: 'Semestre 2', sub: 'Vecteurs, fonctions de référence, statistiques et probabilités', weeks: [
      { title: 'Repérage et vecteurs', days: [
        T('Repérage : distances, milieux, nature d’un triangle', 'dist_ab:1 dist_ab:2 midpoint:1 midpoint:2 proj_axis:1 proj_axis:2 triangle_nature:1 triangle_nature:2 thales_len:1'),
        T('Vecteurs : coordonnées et opérations', 'vec_coords:1 vec_coords:2 vec_ops:1 vec_ops:2 vec_norm:1 vec_norm:2 vec_translation:1 fourth_vertex:1'),
        T('Relation de Chasles et parallélogrammes', 'vec_chasles:1 vec_chasles:2 vec_chasles:3 vec_parallelo:1 vec_parallelo:2 parallelogram_check:1 fourth_vertex:2 vec_translation:2'),
        T('Colinéarité, alignement, droites parallèles', 'colinear_test:1 colinear_test:2 colinear_test:3 collinear_pts:1 collinear_pts:2 line_eq_parallel:1 line_eq_parallel:2 line_eq_pts:3')] },
      { title: 'Fonctions de référence et variations', days: [
        T('Fonction carré', 'ref_compare:1 ref_compare:2 sq_ineq:1 sq_ineq:2 eq_sq:2 fn_image:2 rate:2 fn_model_rect:1'),
        T('Fonctions inverse, racine carrée, cube', 'ref_compare:2 ref_compare:3 ref_equations:1 ref_equations:2 ref_equations:3 domain_choice:2 rate:3 sq_ineq:3'),
        T('Variations et extremums', 'var_table_compare:1 var_table_compare:2 var_table_compare:3 var_table_extrema:1 var_table_extrema:2 graph_variation:2 graph_extremum:2 rate:1'),
        T('Droites et fonctions : problèmes', 'line_inter:2 line_inter:3 line_eq_pts:3 fn_model_rect:2 fn_model_rect:3 graph_ineq:2 pt_on_curve:2 graph_antecedents:3')] },
      { title: 'Statistiques et échantillonnage', days: [
        T('Moyenne, médiane, fréquences', 'mean:1 mean:2 mean_weighted:1 mean_weighted:2 median:1 median:2 freq_percent:1 pct_of:2'),
        T('Quartiles, étendue, écart interquartile', 'quartiles:1 quartiles:2 quartiles:3 range_iqr:1 range_iqr:2 median:2 mean_weighted:2 freq_percent:2'),
        T('Variance et écart-type', 'variance:1 variance:2 variance:1 variance:2 mean:2 range_iqr:2 quartiles:2 median:2'),
        T('Échantillonnage et fluctuation', 'fluct_interval:1 fluct_interval:2 fluct_decision:1 fluct_decision:2 freq_percent:1 proba_contraire:1 pct_evolution:1 mean:1')] },
      { title: 'Probabilités, logique, synthèse', days: [
        T('Probabilités : équiprobabilité, contraire, réunion', 'proba_equi:1 proba_equi:2 proba_equi:3 proba_contraire:1 proba_contraire:2 proba_contraire:3 proba_union:1 proba_union:2'),
        T('Probabilités : tableaux, deux dés, tirages', 'proba_table:1 proba_table:2 proba_two_dice:1 proba_two_dice:2 proba_comb:1 proba_comb:2 combinatoire:1 combinatoire:2'),
        T('Logique et ensembles', 'logic_negation:1 logic_implication:1 logic_implication:2 logic_equiv:1 logic_counter:1 logic_andor:1 set_ops:1 set_ops:2'),
        T('Algorithmique, espace et synthèse', 'py_trace:2 py_trace:3 py_fn:1 py_list:2 py_complete:1 volumes:1 volumes:2 scale_area_vol:2')] }
    ] }
  ];
  var DEFIS = ['prob_ombre:1', 'prob_echelle:1', 'prob_aire_triangle:1', 'prob_echelle_carte:1', 'prob_debit:1', 'prob_mix:1', 'prob_vitesse:1', 'prob_remise_tva:1', 'prob_interets:1',
    'eq_problem:3', 'system_problem:2', 'eq_tarif:2', 'fn_model_rect:3', 'scale_area_vol:3', 'prob_echelle:1', 'prob_aire_triangle:1'];

  /* Mise à plat : une entrée par jour, dans l'ordre du calendrier. */
  var DAYS = [], byId = {}, defi = 0;
  SEM.forEach(function (S, si) {
    var num = 0;
    S.weeks.forEach(function (W, wi) {
      W.days.forEach(function (D) {
        num++;
        var d = { id: S.id + '-' + (num < 10 ? '0' : '') + num, sem: S.id, num: num, week: wi + 1, title: D.title, theme: W.title, kind: 'cours', g: D.g.slice(), defi: DEFIS[defi++ % DEFIS.length] };
        DAYS.push(d); byId[d.id] = d;
      });
      num++;
      var last = wi === 3, b = { id: S.id + '-' + (num < 10 ? '0' : '') + num, sem: S.id, num: num, week: wi + 1, theme: W.title, kind: 'bilan', scope: last ? (si === 1 ? 'annee' : 'semestre') : 'semaine' };
      b.title = last ? (si === 1 ? 'Bilan de l’année' : 'Bilan du semestre') : 'Bilan de la semaine ' + (wi + 1);
      DAYS.push(b); byId[b.id] = b;
    });
  });

  function pool(day) {   /* entrées « id:niveau » disponibles pour un bilan ou un rappel */
    var out = [], i, d;
    for (i = 0; i < DAYS.length; i++) {
      d = DAYS[i];
      if (d === day) break;
      if (d.kind !== 'cours') continue;
      if (day.kind === 'bilan') {
        if (day.scope === 'semaine' && !(d.sem === day.sem && d.week === day.week)) continue;
        if (day.scope === 'semestre' && d.sem !== day.sem) continue;
      }
      d.g.forEach(function (e) { out.push(e); });
    }
    return out;
  }
  var idOf = function (e) { return e.split(':')[0]; };

  /* Les entrées (id:niveau) d'un jour, étiquetées : thème / défi / rappel / bilan. */
  function slots(day) {
    var R = new M.Rng('plan|' + day.id), out = [], used = {}, p, i, tries;
    if (day.kind === 'cours') {
      day.g.forEach(function (e) { out.push({ e: e, tag: '' }); used[idOf(e)] = (used[idOf(e)] || 0) + 1; });
      out.push({ e: day.defi, tag: 'Défi' });
      p = pool(day).filter(function (e) { return !used[idOf(e)]; });
      if (out.length < 10 && p.length) { out.push({ e: R.p(p), tag: 'Rappel' }); }
      while (out.length < 10) out.push({ e: day.g[out.length % day.g.length], tag: '' });
      return out.slice(0, 10);
    }
    p = R.shuffle(pool(day)); var seen = {};
    p.forEach(function (e) { if (out.length < 10 && !seen[idOf(e)]) { seen[idOf(e)] = 1; out.push({ e: e, tag: 'Bilan' }); } });
    for (i = 0; out.length < 10 && i < p.length; i++) out.push({ e: p[i], tag: 'Bilan' });
    return out;
  }
  /* Exercices (objets complets) d'un jour. */
  M.day = function (id) {
    var day = byId[id]; if (!day) return null;
    var seen = {}, list = slots(day).map(function (s, k) {
      var parts = s.e.split(':'), lvl = parseInt(parts[1] || '1', 10), ex, t = 0;
      do { ex = M.build(parts[0], lvl, id + '#' + k + (t ? '.' + t : '')); t++; } while (seen[ex.q] && t < 12);
      seen[ex.q] = 1; ex.tag = s.tag; ex.n = k + 1; return ex;
    });
    return { id: day.id, sem: day.sem, num: day.num, week: day.week, title: day.title, theme: day.theme, kind: day.kind, scope: day.scope, exercises: list };
  };
  M.PLAN = { semesters: SEM.map(function (S) { return { id: S.id, title: S.title, sub: S.sub, weeks: S.weeks.map(function (W) { return W.title; }) }; }), days: DAYS.map(function (d) { return { id: d.id, sem: d.sem, num: d.num, week: d.week, title: d.title, theme: d.theme, kind: d.kind }; }) };
  M.slotsOf = function (id) { return slots(byId[id]); };
})(C2);
