/* CE2 curriculum (cycle 2, programmes en vigueur en 2026-2027). Needs platform/curriculum/core.js.
   One file per discipline adds its sequences with CE2B.add(). docs/CURRICULUM_CE2.md is generated from these files
   (node tools/curriculum-doc.js ce2). A séance lasts 45 minutes. `skills` lists ids of content/ce2/skills.json (without
   the "ce2." prefix) that a sequence's lessons and exercises update in the shared learner record. Exam parts carry the
   real task and its answer key ([part, skill, points, task, corrigé]). */
(function (root) {
  'use strict';
  root.CE2B = root.KNCUR.init({
    level: 'ce2', label: 'CE2', version: '2026-2027',
    disciplines: [
      { id: 'fr', name: 'Français', icon: '📖', color: '#d6336c', weekly: '10 h/semaine', codes: 'F1 à F9' },
      { id: 'ma', name: 'Mathématiques', icon: '🔢', color: '#2c6bd8', weekly: '5 h/semaine', codes: 'M1 à M12' },
      { id: 'qm', name: 'Questionner le monde', icon: '🔬', color: '#2e9e5b', weekly: '2 h 30/semaine', codes: 'Q1 à Q6' },
      { id: 'emc', name: 'Enseignement moral et civique', icon: '⚖️', color: '#7b1fa2', weekly: '1 h/semaine', codes: 'C1 et C2' },
      { id: 'lv', name: 'Langue vivante (anglais)', icon: '🗣️', color: '#7b3fc4', weekly: '1 h 30/semaine', codes: 'L1 et L2' },
      { id: 'art', name: 'Enseignements artistiques', icon: '🎨', color: '#e65100', weekly: '2 h/semaine', codes: 'A1 et A2' },
      { id: 'eps', name: 'Éducation physique et sportive', icon: '🏃', color: '#00838f', weekly: '3 h/semaine', codes: 'E1 et E2' },
      { id: 'evar', name: 'Vie affective et relationnelle (EVAR)', icon: '🌱', color: '#558b2f', weekly: 'Intégrée à l’EMC et à Questionner le monde', codes: 'V1' }
    ],
    sources: [
      ['Français', 'Programme de français du cycle 2, BO n° 41 du 31 octobre 2024 (applicable au CE2 en 2026-2027)'],
      ['Mathématiques', 'Programme de mathématiques du cycle 2, BO n° 41 du 31 octobre 2024'],
      ['Questionner le monde', 'Programme du cycle 2, BO n° 31 du 30 juillet 2020'],
      ['Enseignement moral et civique', 'BO n° 24 du 13 juin 2024'],
      ['Langues vivantes', 'BO n° 31 du 30 juillet 2020 (niveau A1 du CECRL visé en fin de cycle)'],
      ['EPS et enseignements artistiques', 'BO n° 31 du 30 juillet 2020'],
      ['EVAR', 'Programme d’éducation à la vie affective et relationnelle, BO n° 6 du 6 février 2025']
    ]
  });
  root.CE2_CURRICULUM = root.KN_CURRICULUM;
})(typeof window !== 'undefined' ? window : globalThis);
