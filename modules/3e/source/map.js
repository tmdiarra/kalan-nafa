/* DRAFT skill map for 3e (cycle 4), proposed from the programme structure and the brevet. Teacher review needed before publication.
   Seed lessons and activities show the pipeline; they are examples, not a full course. */
const S = (id, subject, title, prereq) => ({ id, subject, title, prereq });
module.exports = {
  level: { label: '3e', cycle: 4, ages: '14–15 ans', theme: 'ado', scale: 20 },
  subjects: [
    { id: 'ma', name: 'Mathématiques', color: '#2C6BD8' }, { id: 'fr', name: 'Français', color: '#D6336C' },
    { id: 'hg', name: 'Histoire et géographie', color: '#B8860B' }, { id: 'svt', name: 'SVT', color: '#2E9E5B' },
    { id: 'pc', name: 'Physique-chimie', color: '#7B3FC4' }, { id: 'an', name: 'Anglais', color: '#E8710A' }
  ],
  skills: [
    S('arithmetique', 'ma', 'Arithmétique : diviseurs, nombres premiers, PGCD, fractions irréductibles'),
    S('puissances', 'ma', 'Puissances et écriture scientifique'),
    S('racines-carrees', 'ma', 'Racines carrées', ['puissances']),
    S('calcul-litteral', 'ma', 'Calcul littéral : développer et factoriser'),
    S('identites-remarquables', 'ma', 'Identités remarquables', ['calcul-litteral']),
    S('equations', 'ma', 'Équations du premier degré et équations-produits', ['calcul-litteral']),
    S('inequations', 'ma', 'Inéquations du premier degré', ['equations']),
    S('systemes', 'ma', 'Systèmes de deux équations à deux inconnues', ['equations']),
    S('fonctions-notion', 'ma', 'Notion de fonction : image, antécédent, tableau, courbe'),
    S('fonctions-lineaires-affines', 'ma', 'Fonctions linéaires et affines', ['fonctions-notion']),
    S('proportionnalite-pourcentages', 'ma', 'Proportionnalité, pourcentages et évolutions'),
    S('grandeurs-composees', 'ma', 'Grandeurs composées : vitesse, débit, masse volumique'),
    S('pythagore', 'ma', 'Théorème de Pythagore et sa réciproque', ['racines-carrees']),
    S('thales', 'ma', 'Théorème de Thalès et sa réciproque'),
    S('trigonometrie', 'ma', 'Trigonométrie dans le triangle rectangle', ['pythagore']),
    S('transformations', 'ma', 'Transformations : translation, rotation, homothétie, symétries'),
    S('agrandissement-reduction', 'ma', 'Agrandissement et réduction', ['thales']),
    S('solides-volumes', 'ma', 'Volumes : pyramide, cône, boule, sections de solides'),
    S('statistiques', 'ma', 'Statistiques : moyenne, médiane, quartiles, étendue'),
    S('probabilites', 'ma', 'Probabilités : vocabulaire, calcul, expériences à deux épreuves'),
    S('algorithmique', 'ma', 'Algorithmique et programmation : variables, boucles, fonctions'),

    S('phrase-complexe', 'fr', 'Phrase complexe : propositions indépendantes, coordonnées, subordonnées'),
    S('subordonnees', 'fr', 'Propositions subordonnées : relatives, complétives, circonstancielles', ['phrase-complexe']),
    S('modes-temps', 'fr', 'Valeurs des temps et des modes : subjonctif, conditionnel, plus-que-parfait'),
    S('discours-rapporte', 'fr', 'Discours direct, indirect et indirect libre'),
    S('figures-style', 'fr', 'Figures de style et registres'),
    S('orthographe-participes', 'fr', 'Orthographe : accord du participe passé et homophones', ['modes-temps']),
    S('reecriture', 'fr', 'Réécriture : modifier le temps, le nombre, la personne', ['orthographe-participes']),
    S('dictee-brevet', 'fr', 'Dictée du brevet : méthode et relecture', ['orthographe-participes']),
    S('analyse-texte', 'fr', 'Analyser un texte littéraire : questions, citations, interprétation'),
    S('argumentation', 'fr', 'Argumenter : thèse, arguments, exemples, connecteurs'),
    S('redaction', 'fr', 'Rédaction : sujet d’imagination et sujet de réflexion', ['argumentation']),
    S('lecture-oeuvre', 'fr', 'Lire une œuvre intégrale : roman, théâtre, poésie, autobiographie'),

    S('hist-premiere-guerre', 'hg', 'Histoire : l’Europe et le monde dans la Première Guerre mondiale'),
    S('hist-totalitarismes', 'hg', 'Histoire : régimes totalitaires (nazisme, stalinisme) dans l’entre-deux-guerres', ['hist-premiere-guerre']),
    S('hist-seconde-guerre', 'hg', 'Histoire : la Seconde Guerre mondiale, Shoah et crimes de masse', ['hist-totalitarismes']),
    S('hist-guerre-froide', 'hg', 'Histoire : la guerre froide et la décolonisation', ['hist-seconde-guerre']),
    S('hist-france-1945', 'hg', 'Histoire : la France de 1945 à nos jours, de la IVe à la Ve République', ['hist-seconde-guerre']),
    S('geo-amenagement-france', 'hg', 'Géographie : aménager le territoire français'),
    S('geo-metropoles-france', 'hg', 'Géographie : dynamiques territoriales, métropolisation et espaces ruraux'),
    S('geo-france-europe-monde', 'hg', 'Géographie : la France et l’Union européenne dans le monde'),
    S('emc', 'hg', 'Enseignement moral et civique : citoyenneté, défense et engagement'),

    S('genetique', 'svt', 'Génétique : ADN, chromosomes, gènes et hérédité'),
    S('evolution', 'svt', 'Évolution et sélection naturelle', ['genetique']),
    S('corps-sante', 'svt', 'Corps humain et santé : système nerveux, immunité, microbiote'),
    S('climat-environnement', 'svt', 'Climat, ressources et responsabilité environnementale'),
    S('risques-naturels', 'svt', 'Risques naturels : séismes, volcans et prévention'),

    S('atomes-ions', 'pc', 'Atomes, ions et molécules'),
    S('reactions-chimiques', 'pc', 'Transformations chimiques et pH', ['atomes-ions']),
    S('mouvement-forces', 'pc', 'Mouvement, vitesse et forces'),
    S('electricite', 'pc', 'Électricité : tension, intensité, résistance, puissance et énergie'),
    S('lumiere-signaux', 'pc', 'Lumière, ondes et signaux'),
    S('energie-conversions', 'pc', 'Énergie : formes, conversions et conservation'),

    S('an-comprendre-oral', 'an', 'Comprendre un document oral authentique'),
    S('an-comprendre-ecrit', 'an', 'Comprendre un texte écrit authentique'),
    S('an-temps', 'an', 'Temps du passé et du futur : prétérit, present perfect, will, going to'),
    S('an-conditionnel-passif', 'an', 'Conditionnel, voix passive et discours rapporté', ['an-temps']),
    S('an-exprimer', 'an', 'S’exprimer à l’oral et à l’écrit : décrire, raconter, donner son avis', ['an-temps'])
  ],
  lessons: [
    { skill: 'pythagore', title: 'Le théorème de Pythagore', minutes: 10, summary: 'Dans un triangle rectangle, le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés.',
      blocks: [{ kind: 'definition', title: 'Énoncé', text: 'Si un triangle ABC est rectangle en A, alors BC² = AB² + AC². BC est l’hypoténuse : le côté opposé à l’angle droit.' },
        { kind: 'example', title: 'Exemple', text: 'ABC est rectangle en A avec AB = 3 cm et AC = 4 cm. Alors BC² = 3² + 4² = 9 + 16 = 25, donc BC = 5 cm.' },
        { kind: 'memo', title: 'À retenir', text: 'Pour chercher un côté de l’angle droit, on soustrait : AC² = BC² − AB².' }] },
    { skill: 'identites-remarquables', title: 'Les trois identités remarquables', minutes: 10, summary: '(a + b)², (a − b)² et (a + b)(a − b).',
      blocks: [{ kind: 'definition', title: 'Les formules', text: '(a + b)² = a² + 2ab + b². (a − b)² = a² − 2ab + b². (a + b)(a − b) = a² − b².' },
        { kind: 'example', title: 'Exemple', text: '(x + 3)² = x² + 6x + 9. Et x² − 16 = x² − 4² = (x − 4)(x + 4).' }] },
    { skill: 'equations', title: 'Résoudre une équation du premier degré', minutes: 8, summary: 'On isole l’inconnue en faisant la même opération des deux côtés.',
      blocks: [{ kind: 'text', text: 'Pour résoudre 3x + 5 = 20, on soustrait 5 des deux côtés : 3x = 15. On divise ensuite par 3 : x = 5. On vérifie : 3 × 5 + 5 = 20.' }] }
  ],
  activities: [
    { skill: 'pythagore', type: 'typed', kind: 'number', difficulty: 1, prompt: 'ABC est rectangle en A avec AB = 6 cm et AC = 8 cm. Calcule BC, en cm.', answer: '10', solution: 'BC² = 6² + 8² = 100, donc BC = 10 cm.' },
    { skill: 'pythagore', type: 'typed', kind: 'number', difficulty: 2, prompt: 'ABC est rectangle en A avec BC = 13 cm et AB = 5 cm. Calcule AC, en cm.', answer: '12', solution: 'AC² = 13² − 5² = 169 − 25 = 144, donc AC = 12 cm.' },
    { skill: 'identites-remarquables', type: 'choice', difficulty: 1, prompt: 'Développe (x + 3)².', options: ['x² + 6x + 9', 'x² + 9', 'x² + 3x + 9', 'x² + 6x + 6'], answer: 0, solution: '(x + 3)² = x² + 2 × x × 3 + 3² = x² + 6x + 9.' },
    { skill: 'identites-remarquables', type: 'choice', difficulty: 2, prompt: 'Factorise x² − 16.', options: ['(x − 4)(x + 4)', '(x − 4)²', '(x + 4)²', 'x(x − 16)'], answer: 0, solution: 'x² − 16 = x² − 4² = (x − 4)(x + 4).' },
    { skill: 'equations', type: 'typed', kind: 'number', difficulty: 1, prompt: 'Résous 3x + 5 = 20. Quelle est la valeur de x ?', answer: '5', solution: '3x = 15, donc x = 5.' },
    { skill: 'equations', type: 'typed', kind: 'number', difficulty: 1, prompt: 'Résous 2x − 7 = 9. Quelle est la valeur de x ?', answer: '8', solution: '2x = 16, donc x = 8.' },
    { skill: 'arithmetique', type: 'typed', kind: 'number', difficulty: 1, prompt: 'Calcule le PGCD de 48 et 36.', answer: '12', solution: '48 = 12 × 4 et 36 = 12 × 3 ; 4 et 3 n’ont pas de diviseur commun autre que 1. PGCD = 12.' },
    { skill: 'arithmetique', type: 'typed', kind: 'number', difficulty: 2, prompt: 'Calcule le PGCD de 84 et 126.', answer: '42', solution: '84 = 2² × 3 × 7 et 126 = 2 × 3² × 7. Le PGCD est 2 × 3 × 7 = 42.' },
    { skill: 'fonctions-lineaires-affines', type: 'typed', kind: 'number', difficulty: 1, prompt: 'Soit f(x) = 2x + 3. Calcule f(4).', answer: '11', solution: 'f(4) = 2 × 4 + 3 = 11.' },
    { skill: 'puissances', type: 'choice', difficulty: 1, prompt: 'Quelle est l’écriture scientifique de 4 500 ?', options: ['4,5 × 10³', '45 × 10²', '0,45 × 10⁴', '4,5 × 10²'], answer: 0, solution: 'Un seul chiffre non nul avant la virgule : 4 500 = 4,5 × 1 000 = 4,5 × 10³.' },
    { skill: 'trigonometrie', type: 'choice', difficulty: 1, prompt: 'Dans un triangle rectangle, que vaut le cosinus d’un angle aigu ?', options: ['côté adjacent ÷ hypoténuse', 'côté opposé ÷ hypoténuse', 'côté opposé ÷ côté adjacent', 'hypoténuse ÷ côté adjacent'], answer: 0, solution: 'cos = adjacent ÷ hypoténuse ; sin = opposé ÷ hypoténuse ; tan = opposé ÷ adjacent.' },
    { skill: 'probabilites', type: 'typed', kind: 'number', difficulty: 2, prompt: 'On tire une carte au hasard dans un jeu de 32 cartes. Quelle est la probabilité d’obtenir un roi ? Réponds sous forme décimale.', answer: '0.125', solution: 'Il y a 4 rois sur 32 cartes : 4/32 = 1/8 = 0,125.' },
    { skill: 'grandeurs-composees', type: 'typed', kind: 'number', difficulty: 1, prompt: 'Une voiture roule à 90 km/h pendant 2 h. Quelle distance parcourt-elle, en km ?', answer: '180', solution: 'd = v × t = 90 × 2 = 180 km.' },
    { skill: 'modes-temps', type: 'choice', difficulty: 1, prompt: 'Dans « Il faut que tu viennes », à quel mode est « viennes » ?', options: ['Subjonctif', 'Conditionnel', 'Indicatif', 'Impératif'], answer: 0, solution: 'Après « il faut que », on emploie le subjonctif.' },
    { skill: 'hist-premiere-guerre', type: 'typed', difficulty: 1, prompt: 'En quelle année commence la Première Guerre mondiale ?', answer: '1914', solution: 'La guerre commence en 1914 et se termine en 1918.' },
    { skill: 'hist-seconde-guerre', type: 'typed', difficulty: 1, prompt: 'En quelle année la Seconde Guerre mondiale se termine-t-elle en Europe ?', answer: '1945', solution: 'Le 8 mai 1945, l’Allemagne nazie capitule.' },
    { skill: 'genetique', type: 'choice', difficulty: 1, prompt: 'Quelle molécule porte l’information génétique ?', options: ['L’ADN', 'Une protéine', 'Le glucose', 'L’eau'], answer: 0, solution: 'L’information génétique est portée par l’ADN, présent dans les chromosomes.' },
    { skill: 'an-temps', type: 'typed', difficulty: 1, prompt: 'Complète au prétérit : She goes to school. → Yesterday, she ___ to school.', answer: 'went', solution: 'Go est irrégulier : go, went, gone.' }
  ]
};

require('../../../tools/genlib.js').merge(module.exports, require('./maths.js'));
