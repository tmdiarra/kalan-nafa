/* CM2 curriculum (programmes de cycle 3 en vigueur en 2026-2027), source: docs/CURRICULUM_CM2.md.
   Needs platform/curriculum/core.js. One file per discipline then adds its sequences with CM2B.add(). */
(function (root) {
  'use strict';
  root.CM2B = root.KNCUR.init({
    level: 'cm2', label: 'CM2', version: '2026-2027',
    disciplines: [
      { id: 'fr', name: 'Français', icon: '📖', color: '#3a7bbf', weekly: '8 h/semaine', codes: 'F1 à F8' },
      { id: 'ma', name: 'Mathématiques', icon: '🔢', color: '#2f8f83', weekly: '5 h/semaine', codes: 'M1 à M9' },
      { id: 'sc', name: 'Sciences et technologie', icon: '🔬', color: '#2e7d32', weekly: '2 h/semaine', codes: 'S1 à S6' },
      { id: 'hg', name: 'Histoire-géographie', icon: '🌍', color: '#d9822b', weekly: '2 h 30/semaine avec l’EMC', codes: 'H1 à H3, G1 à G3' },
      { id: 'emc', name: 'Enseignement moral et civique', icon: '⚖️', color: '#7b1fa2', weekly: 'Inclus dans les 2 h 30 d’HG-EMC', codes: 'C1 et C2' },
      { id: 'lv', name: 'Langue vivante (anglais)', icon: '🗣️', color: '#c2185b', weekly: '1 h 30/semaine', codes: 'L1 et L2' },
      { id: 'art', name: 'Enseignements artistiques', icon: '🎨', color: '#e65100', weekly: '2 h/semaine', codes: 'A1 et A2' },
      { id: 'eps', name: 'Éducation physique et sportive', icon: '🏃', color: '#00838f', weekly: '3 h/semaine', codes: 'E1 à E3' },
      { id: 'evar', name: 'Vie affective et relationnelle (EVAR)', icon: '🌱', color: '#558b2f', weekly: 'Intégrée aux sciences et à l’EMC', codes: 'V1' }
    ],
    /* Reference texts (section 1.1 of the curriculum). */
    sources: [
      ['Français', 'Programme de français du cycle 3, BO n° 16 du 17 avril 2025'],
      ['Mathématiques', 'Programme de mathématiques du cycle 3, BO n° 16 du 17 avril 2025'],
      ['Sciences et technologie', 'BO n° 25 du 22 juin 2023'],
      ['Histoire-géographie', 'BO n° 31 du 30 juillet 2020 (repères annuels de programmation)'],
      ['Enseignement moral et civique', 'BO n° 24 du 13 juin 2024'],
      ['Langues vivantes', 'BO n° 31 du 30 juillet 2020 (référence CECRL)'],
      ['EPS et enseignements artistiques', 'BO n° 31 du 30 juillet 2020'],
      ['EVAR', 'BO n° 6 du 6 février 2025']
    ]
  });
  root.CM2_CURRICULUM = root.KN_CURRICULUM;
})(typeof window !== 'undefined' ? window : globalThis);
