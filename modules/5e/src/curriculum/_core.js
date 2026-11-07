/* 5e curriculum (cycle 4, programmes en vigueur en 2026-2027). Needs platform/curriculum/core.js.
   One file per discipline adds its sequences with C5B.add(). docs/CURRICULUM_5E.md is generated from these files
   (node tools/curriculum-doc.js 5e). A collège séance lasts 55 minutes. `skills` lists the ids of content/5e/skills.json
   (without the "5e." prefix) that a sequence's lessons and exercises update in the shared learner record. */
(function (root) {
  'use strict';
  root.C5B = root.KNCUR.init({
    level: '5e', label: '5e', version: '2026-2027',
    disciplines: [
      { id: 'fr', name: 'Français', icon: '📖', color: '#d6336c', weekly: '4 h 30/semaine', codes: 'F1 à F7' },
      { id: 'ma', name: 'Mathématiques', icon: '🔢', color: '#2c6bd8', weekly: '3 h 30/semaine', codes: 'M1 à M10' },
      { id: 'pc', name: 'Physique-chimie', icon: '⚗️', color: '#7c3aed', weekly: '1 h 30/semaine', codes: 'P1 à P4' },
      { id: 'svt', name: 'Sciences de la vie et de la Terre', icon: '🌿', color: '#2e9e5b', weekly: '1 h 30/semaine', codes: 'S1 à S3' },
      { id: 'tec', name: 'Technologie', icon: '⚙️', color: '#0f766e', weekly: '1 h 30/semaine', codes: 'T1 et T2' },
      { id: 'hg', name: 'Histoire-géographie', icon: '🌍', color: '#b8860b', weekly: '3 h/semaine avec l’EMC', codes: 'H1 à H3, G1 à G3' },
      { id: 'emc', name: 'Enseignement moral et civique', icon: '⚖️', color: '#7b1fa2', weekly: '0 h 30/semaine (inclus dans les 3 h d’HG-EMC)', codes: 'C1 et C2' },
      { id: 'lv', name: 'Langues vivantes (anglais LV1, espagnol LV2)', icon: '🗣️', color: '#c2410c', weekly: 'LV1 3 h et LV2 2 h 30/semaine', codes: 'L1 à L4' },
      { id: 'art', name: 'Arts plastiques et éducation musicale', icon: '🎨', color: '#e65100', weekly: '1 h + 1 h/semaine', codes: 'A1 et A2' },
      { id: 'eps', name: 'Éducation physique et sportive', icon: '🏃', color: '#00838f', weekly: '3 h/semaine', codes: 'E1 à E3' },
      { id: 'evar', name: 'Vie affective, relationnelle et sexualité (EVARS)', icon: '🌱', color: '#558b2f', weekly: '3 séances dans l’année', codes: 'V1' }
    ],
    sources: [
      ['Français', 'Programme de français du cycle 4 (BO n° 31 du 30 juillet 2020) et nouveaux programmes de 5e (BO n° 16 du 17 avril 2025)'],
      ['Mathématiques', 'Programme de mathématiques du cycle 4 (BO n° 31 du 30 juillet 2020) et nouveaux programmes de 5e (BO n° 16 du 17 avril 2025)'],
      ['Physique-chimie, SVT, technologie', 'Programmes du cycle 4, BO n° 31 du 30 juillet 2020'],
      ['Histoire-géographie', 'Programme du cycle 4, BO n° 31 du 30 juillet 2020 (thèmes de 5e)'],
      ['Enseignement moral et civique', 'Programme d’EMC, BO n° 24 du 13 juin 2024'],
      ['Langues vivantes', 'Programme du cycle 4, BO n° 31 du 30 juillet 2020 ; niveau A2 du CECRL visé en fin de cycle'],
      ['Arts et EPS', 'Programmes du cycle 4, BO n° 31 du 30 juillet 2020'],
      ['EVARS', 'Programme d’éducation à la vie affective et relationnelle, et à la sexualité, BO n° 6 du 6 février 2025']
    ]
  });
  root.C5_CURRICULUM = root.KN_CURRICULUM;
})(typeof window !== 'undefined' ? window : globalThis);
