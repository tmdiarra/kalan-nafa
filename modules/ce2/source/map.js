/* DRAFT skill map for CE2 (cycle 2), proposed from the programme structure. Teacher review needed before publication. */
const S = (id, subject, title, prereq) => ({ id, subject, title, prereq });
module.exports = {
  level: { label: 'CE2', cycle: 2, ages: '8–9 ans', theme: 'junior', scale: 'stars' },
  subjects: [{ id: 'fr', name: 'Français', color: '#D6336C' }, { id: 'ma', name: 'Mathématiques', color: '#2C6BD8' },
    { id: 'qm', name: 'Questionner le monde', color: '#2E9E5B' }, { id: 'an', name: 'Anglais', color: '#7B3FC4' }],
  skills: [
    S('lecture-comprehension', 'fr', 'Lire et comprendre un texte : informations explicites et implicites'),
    S('groupe-nominal', 'fr', 'Le groupe nominal : déterminant, nom, adjectif'),
    S('sujet-verbe', 'fr', 'Sujet et verbe : accord, sujet inversé'),
    S('complements', 'fr', 'Compléments du verbe et compléments de phrase', ['sujet-verbe']),
    S('types-formes-phrases', 'fr', 'Types et formes de phrases : déclarative, interrogative, négative'),
    S('present-futur', 'fr', 'Présent et futur des verbes des trois groupes', ['sujet-verbe']),
    S('imparfait-passe-compose', 'fr', 'Imparfait et passé composé', ['present-futur']),
    S('orthographe-accords', 'fr', 'Accords dans le groupe nominal et participe passé avec être', ['groupe-nominal']),
    S('homophones', 'fr', 'Homophones : ce/se, ces/ses, ou/où, la/là/l’a', ['groupe-nominal']),
    S('vocabulaire', 'fr', 'Vocabulaire : dictionnaire, synonymes, préfixes et suffixes'),
    S('dictee', 'fr', 'Dictées préparées et copie'),
    S('ecrire-texte', 'fr', 'Écrire un texte : récit, description, lettre', ['types-formes-phrases']),
    S('nombres-10000', 'ma', 'Nombres jusqu’à 10 000 : lire, écrire, comparer, décomposer'),
    S('addition-soustraction', 'ma', 'Additions et soustractions posées', ['nombres-10000']),
    S('tables', 'ma', 'Tables de multiplication de 2 à 9', ['nombres-10000']),
    S('multiplication-posee', 'ma', 'Multiplication posée par un nombre à un chiffre', ['tables']),
    S('division', 'ma', 'Division : partage et groupement, divisions simples', ['tables']),
    S('problemes', 'ma', 'Résoudre des problèmes à une ou deux étapes', ['addition-soustraction']),
    S('fractions', 'ma', 'Fractions simples : demi, tiers, quart, dixième', ['division']),
    S('mesures-longueurs-masses', 'ma', 'Longueurs, masses et contenances', ['nombres-10000']),
    S('durees', 'ma', 'Heures, minutes et durées', ['addition-soustraction']),
    S('monnaie', 'ma', 'Euros et centimes', ['addition-soustraction']),
    S('perimetre', 'ma', 'Périmètre de figures simples', ['addition-soustraction']),
    S('figures-solides', 'ma', 'Figures planes, angle droit, solides usuels'),
    S('symetrie-quadrillage', 'ma', 'Symétrie et repérage sur quadrillage'),
    S('tableaux-graphiques', 'ma', 'Tableaux, graphiques et diagrammes en barres'),
    S('temps-histoire', 'qm', 'Se repérer dans le temps : grandes périodes de l’histoire de France'),
    S('espace-cartes', 'qm', 'Se repérer dans l’espace : cartes, plans, pays et continents'),
    S('vivant-environnement', 'qm', 'Le vivant et son environnement : chaînes alimentaires, cycles de vie'),
    S('matiere-energie', 'qm', 'Matière, énergie et objets techniques'),
    S('an-comprendre', 'an', 'Comprendre des phrases simples'),
    S('an-parler', 'an', 'Parler de soi et de son environnement')
  ],
  lessons: [
    { skill: 'imparfait-passe-compose', title: 'L’imparfait', minutes: 8, summary: 'L’imparfait décrit le décor et les habitudes dans le passé.',
      blocks: [{ kind: 'text', text: 'À l’imparfait, les terminaisons sont : -ais, -ais, -ait, -ions, -iez, -aient. On part du radical de « nous » au présent.' },
        { kind: 'example', title: 'Exemple', text: 'jouer : je jouais, tu jouais, il jouait, nous jouions, vous jouiez, ils jouaient.' }] },
    { skill: 'tables', title: 'Les tables de multiplication', minutes: 8, summary: 'Apprendre les tables aide au calcul mental.',
      blocks: [{ kind: 'text', text: 'Pour 7 × 8, on peut utiliser 5 × 8 = 40 puis 2 × 8 = 16, et 40 + 16 = 56. On dit : 7 fois 8, 56.' }] }
  ],
  activities: [
    { skill: 'tables', type: 'typed', kind: 'number', difficulty: 1, prompt: 'Calcule 7 × 8.', answer: '56', solution: '7 × 8 = 56.' },
    { skill: 'division', type: 'typed', kind: 'number', difficulty: 1, prompt: 'Calcule 36 ÷ 4.', answer: '9', solution: '4 × 9 = 36, donc 36 ÷ 4 = 9.' },
    { skill: 'durees', type: 'typed', kind: 'number', difficulty: 2, prompt: '1 h 30 min, c’est combien de minutes ?', answer: '90', solution: '60 + 30 = 90 minutes.' },
    { skill: 'perimetre', type: 'typed', kind: 'number', difficulty: 1, prompt: 'Quel est le périmètre, en cm, d’un carré de côté 5 cm ?', answer: '20', solution: '4 × 5 = 20 cm.' },
    { skill: 'imparfait-passe-compose', type: 'typed', difficulty: 1, prompt: 'Conjugue « jouer » à l’imparfait : nous …', answer: 'jouions', solution: 'À l’imparfait, « nous » se termine par -ions : nous jouions.' },
    { skill: 'groupe-nominal', type: 'choice', difficulty: 1, prompt: 'Dans « la petite fille », quel mot est l’adjectif ?', options: ['petite', 'la', 'fille', 'aucun'], answer: 0, solution: '« Petite » décrit la fille : c’est un adjectif.' }
  ]
};

require('../../../tools/genlib.js').merge(module.exports, require('./maths.js'));
