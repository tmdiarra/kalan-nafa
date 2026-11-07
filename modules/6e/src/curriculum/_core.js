/* 6e curriculum (cycle 3, programmes officiels). Needs platform/curriculum/core.js.
   One file per discipline adds its sequences with C6B.add(). docs/CURRICULUM_6E.md is generated from these files
   (node tools/curriculum-doc.js 6e). A collège séance lasts 55 minutes. */
(function (root) {
  'use strict';
  root.C6B = root.KNCUR.init({
    level: '6e', label: '6e', version: '2026-2027',
    disciplines: [
      { id: 'fr', name: 'Français', icon: '📖', color: '#d6336c', weekly: '4 h 30/semaine', codes: 'F1 à F7' },
      { id: 'ma', name: 'Mathématiques', icon: '🔢', color: '#2c6bd8', weekly: '4 h 30/semaine', codes: 'M1 à M8' },
      { id: 'sc', name: 'Sciences et technologie', icon: '🔬', color: '#2e9e5b', weekly: '4 h/semaine', codes: 'S1 à S4' },
      { id: 'hg', name: 'Histoire-géographie et EMC', icon: '🌍', color: '#b8860b', weekly: '3 h/semaine avec l’EMC', codes: 'H1 à H3, G1 à G3, C1' },
      { id: 'lv', name: 'Langue vivante (anglais)', icon: '🗣️', color: '#7b3fc4', weekly: '4 h/semaine', codes: 'L1' },
      { id: 'art', name: 'Arts plastiques et éducation musicale', icon: '🎨', color: '#e65100', weekly: '1 h + 1 h/semaine', codes: 'A1' },
      { id: 'eps', name: 'Éducation physique et sportive', icon: '🏃', color: '#00838f', weekly: '4 h/semaine', codes: 'E1' }
    ],
    sources: [
      ['Français', 'Programme de français du cycle 3 (BO n° 31 du 30 juillet 2020 et repères de progressivité 6e)'],
      ['Mathématiques', 'Programme de mathématiques du cycle 3 (BO n° 31 du 30 juillet 2020 et repères 6e)'],
      ['Sciences et technologie', 'Programme de sciences et technologie du cycle 3, BO n° 25 du 22 juin 2023'],
      ['Histoire-géographie', 'Programme du cycle 3, BO n° 31 du 30 juillet 2020 (repères annuels de 6e)'],
      ['Enseignement moral et civique', 'Programme d’EMC, BO n° 24 du 13 juin 2024'],
      ['Langues vivantes', 'Programme du cycle 3, BO n° 31 du 30 juillet 2020 ; niveau A1-A2 du CECRL'],
      ['Arts et EPS', 'Programmes du cycle 3, BO n° 31 du 30 juillet 2020']
    ]
  });
  root.C6_CURRICULUM = root.KN_CURRICULUM;
})(typeof window !== 'undefined' ? window : globalThis);

