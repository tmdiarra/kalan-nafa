/* CE1 curriculum (cycle 2, programmes en vigueur en 2026-2027). Needs platform/curriculum/core.js.
   One file per discipline adds its sequences with CE1B.add(). docs/CURRICULUM_CE1.md is generated from these files
   (node tools/curriculum-doc.js ce1). A séance lasts 45 minutes. `skills` lists ids of content/ce1/skills.json (without
   the "ce1." prefix) that a sequence's lessons and exercises update in the shared learner record. Exam parts carry the
   real task and its answer key ([part, skill, points, task, corrigé]). */
(function (root) {
  'use strict';
  root.CE1B = root.KNCUR.init({
    level: 'ce1', label: 'CE1', version: '2026-2027',
    disciplines: [
      { id: 'fr', name: 'Français', icon: '📖', color: '#d6336c', weekly: '10 h/semaine', codes: 'F1 à F8' },
      { id: 'ma', name: 'Mathématiques', icon: '🔢', color: '#2c6bd8', weekly: '5 h/semaine', codes: 'M1 à M10' },
      { id: 'qm', name: 'Questionner le monde', icon: '🔬', color: '#2e9e5b', weekly: '2 h 30/semaine', codes: 'Q1 à Q5' },
      { id: 'emc', name: 'Enseignement moral et civique', icon: '⚖️', color: '#7b1fa2', weekly: '1 h/semaine', codes: 'C1 et C2' },
      { id: 'lv', name: 'Langue vivante (anglais)', icon: '🗣️', color: '#7b3fc4', weekly: '1 h 30/semaine', codes: 'L1 et L2' },
      { id: 'art', name: 'Enseignements artistiques', icon: '🎨', color: '#e65100', weekly: '2 h/semaine', codes: 'A1 et A2' },
      { id: 'eps', name: 'Éducation physique et sportive', icon: '🏃', color: '#00838f', weekly: '3 h/semaine', codes: 'E1 et E2' },
      { id: 'evar', name: 'Vie affective et relationnelle (EVAR)', icon: '🌱', color: '#558b2f', weekly: 'Intégrée à l’EMC et à Questionner le monde', codes: 'V1' }
    ],
    sources: [
      ['Français', 'Programme de français du cycle 2, BO n° 41 du 31 octobre 2024 (applicable au CE1 en 2025-2026)'],
      ['Mathématiques', 'Programme de mathématiques du cycle 2, BO n° 41 du 31 octobre 2024'],
      ['Questionner le monde', 'Programme du cycle 2, BO n° 31 du 30 juillet 2020'],
      ['Enseignement moral et civique', 'BO n° 24 du 13 juin 2024'],
      ['Langues vivantes', 'BO n° 31 du 30 juillet 2020 (niveau A1 du CECRL visé en fin de cycle)'],
      ['EPS et enseignements artistiques', 'BO n° 31 du 30 juillet 2020'],
      ['EVAR', 'Programme d’éducation à la vie affective et relationnelle, BO n° 6 du 6 février 2025']
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
