/* CM2 Curriculum Data (Programmes officiels 2026-2027)
   Contains the complete curriculum across all 9 disciplines for in-app access,
   structured for the Cap Lycée 5-step pedagogical model:
   1 · Programme, 2 · Cours (Lecteur, Blocs, Quiz), 3 · S'exercer, 4 · Réviser (Flashcards), 5 · Évaluer. */
(function(root) {
  'use strict';

  var CURRICULUM = {
    disciplines: [
      { id: 'fr', name: 'Français', icon: '📖', color: '#3a7bbf', weekly: '8 h/semaine' },
      { id: 'ma', name: 'Mathématiques', icon: '🔢', color: '#2f8f83', weekly: '5 h/semaine' },
      { id: 'sc', name: 'Sciences et technologie', icon: '🔬', color: '#2e7d32', weekly: '2 h/semaine' },
      { id: 'hg', name: 'Histoire-Géographie', icon: '🌍', color: '#d9822b', weekly: '2 h/semaine' },
      { id: 'emc', name: 'Enseignement moral et civique', icon: '⚖️', color: '#7b1fa2', weekly: '30 min/semaine' },
      { id: 'lv', name: 'Langue vivante (Anglais)', icon: '🗣️', color: '#c2185b', weekly: '1 h 30/semaine' },
      { id: 'art', name: 'Enseignements artistiques', icon: '🎨', color: '#e65100', weekly: '2 h/semaine' },
      { id: 'eps', name: 'EPS', icon: '🏃', color: '#00838f', weekly: '3 h/semaine' },
      { id: 'evar', name: 'Vie affective & relationnelle (EVAR)', icon: '🌱', color: '#558b2f', weekly: 'Intégrée' }
    ],

    sequences: [
      /* ==========================================================================
         FRANÇAIS
         ========================================================================== */
      {
        id: 'F1', disc: 'fr', title: 'F1. Récits d’aventure et contes', period: 'Trimestre 1 (3 semaines)',
        desc: 'Lire une œuvre complète, comprendre les personnages, faire des inférences et tenir un carnet de lecteur.',
        exigences: 'Cycle 3 (CM2) : Lire des récits longs d’aventures, identifier le narrateur et les personnages, distinguer l’implicite de l’explicite, produire un résumé cohérent.',
        competences: [
          { name: 'Identifier le schéma narratif', def: 'Repérer la situation initiale, l’élément déclencheur, les péripéties et le dénouement.' },
          { name: 'Faire des inférences', def: 'Déduire des informations non dites à partir des indices textuels et de son expérience.' },
          { name: 'Résumer un récit', def: 'Restituer l’essentiel d’un chapitre en trois phrases en respectant la chronologie.' },
          { name: 'Distinguer narrateur interne et externe', def: 'Analyser l’usage des pronoms (je vs il) et son effet sur la perception du lecteur.' }
        ],
        notions: ['Schéma narratif', 'Inférence', 'Implicite vs explicite', 'Narrateur interne / externe', 'Point de vue', 'Résumé', 'Portrait moral'],
        chapters: [
          {
            id: 'F1-ch1', title: 'Entrer dans l’œuvre et comprendre les personnages', duration: '45 min',
            sum: 'Comment analyser les indices d’un livre et déduire les motivations d’un héros.',
            blocks: [
              { t: 'def', title: 'L’inférence en lecture', x: 'Une inférence est une information que l’auteur n’écrit pas explicitement, mais que le lecteur déduit grâce aux indices du texte et à ses propres connaissances.' },
              { t: 'key', x: ['Formule pour inférer : Indice dans le texte + Ce que je sais déjà = Déduction.', 'Le narrateur interne utilise « je » et fait vivre l’aventure de l’intérieur.', 'Le narrateur externe utilise « il/elle » et sait souvent tout des personnages (narrateur omniscient).'] },
              { t: 'tip', title: 'Méthode pour analyser un héros', x: ['Repérer ses actions : que fait-il face au danger ?', 'Écouter ses paroles : quel vocabulaire emploie-t-il ?', 'Noter ses émotions et réactions corporelles (pâleur, tremblements, sourire).', 'En déduire ses traits de caractère (courageux, prudent, loyal, fourbe).'] },
              { t: 'ex', title: 'Déduire l’émotion d’un personnage', q: '« Arthur serra les poings, fixa le sommet du donjon sans un mot et s’élança sous la pluie battante. » Que ressent Arthur ?', s: ['Indices : « serra les poings » (détermination, colère), « fixa sans un mot » (concentration, courage).', 'Déduction : Arthur ne recule pas devant l’épreuve, il est courageux et fermement décidé à agir.'] }
            ],
            gloss: [
              ['Inférence', 'Déduction logique faite à partir d’indices dans un texte.'],
              ['Narrateur interne', 'Narrateur qui est un personnage de l’histoire et raconte à la 1re personne (je).'],
              ['Explicite', 'Ce qui est dit clairement et directement dans le texte.']
            ],
            quiz: [
              { q: 'Dans un récit au passé avec un narrateur interne, quel pronom utilise principalement le narrateur pour parler de lui ?', o: ['Il', 'Je', 'Ils', 'Vous'], a: 1, e: 'Le narrateur interne est un personnage de l’histoire : il parle donc à la première personne (« je » ou « nous »).' },
              { q: 'Que signifie faire une inférence ?', o: ['Recopier mot à mot une phrase du texte', 'Deviner au hasard', 'Déduire une information cachée grâce aux indices', 'Inventer une fin différente'], a: 2, e: 'Faire une inférence, c’est comprendre ce qui est implicite en reliant les indices du texte à ce qu’on sait.' },
              { q: 'Quelle partie du schéma narratif bouleverse la situation initiale ?', o: ['La situation finale', 'L’élément perturbateur / déclencheur', 'Le dénouement', 'La morale'], a: 1, e: 'L’élément déclencheur (ou perturbateur) rompt le calme de la situation initiale et déclenche les aventures.' }
            ]
          }
        ],
        exercices: [
          { id: 'F1-ex1', q: 'Lis : « Marie rangea précipitamment ses cahiers, mit son écharpe en laine et alluma la lanterne. Le vent soufflait fort contre les volets. » À quel moment et quel temps fait-il ?', a: 'C’est le soir ou la tombée de la nuit, et il fait froid et venteux (hiver ou automne).', hint: 'Regarde les objets utilisés (lanterne, écharpe).', sol: 'L’écharpe indique le froid, la lanterne indique qu’il fait sombre ou nuit, le vent violent indique la tempête.' },
          { id: 'F1-ex2', q: 'Trouve l’intrus parmi ces caractéristiques d’un narrateur externe : A) Il dit « il » ou « elle » ; B) Il est souvent invisible ; C) Il dit « j’ai eu très peur » ; D) Il connaît les pensées de tous.', a: 'C', type: 'choice', options: ['A', 'B', 'C', 'D'], hint: 'Le narrateur externe ne parle pas de lui à la 1re personne.', sol: 'C est dit par un narrateur interne (« j\'ai »).' }
        ],
        cards: [
          { q: 'Qu’est-ce qu’un narrateur interne ?', a: 'Un narrateur qui participe à l’histoire et dit « je ».', cat: 'Français · Récit' },
          { q: 'Quelle est la formule de l’inférence ?', a: 'Indice du texte + connaissances personnelles = déduction.', cat: 'Français · Lecture' },
          { q: 'Quels sont les 5 temps du schéma narratif ?', a: '1. Situation initiale, 2. Élément déclencheur, 3. Péripéties, 4. Dénouement, 5. Situation finale.', cat: 'Français · Récit' }
        ],
        examen: {
          title: 'Bilan F1 · Compréhension de récit et inférences', mins: 30,
          rows: [['Partie', 'Objectif', 'Points'], ['1. Lecture & inférence', 'Repérer les indices et déduire les motivations', '8 pts'], ['2. Schéma narratif', 'Ordonner et qualifier les péripéties', '6 pts'], ['3. Résumé guidé', 'Rédiger une synthèse en 3 phrases', '6 pts']],
          parts: [
            { part: '1. Inférences', points: 8, task: 'Explique en 4 lignes pourquoi le héros a choisi de partir de nuit malgré la tempête.' },
            { part: '2. Schéma narratif', points: 6, task: 'Identifie l’élément déclencheur de l’extrait et justifie avec une citation.' },
            { part: '3. Résumé', points: 6, task: 'Résume le chapitre en 3 phrases au présent sans oublier les 3 étapes clés.' }
          ]
        }
      },

      {
        id: 'F2', disc: 'fr', title: 'F2. Les temps du récit : Imparfait et Passé Simple', period: 'Trimestre 1 (3 semaines)',
        desc: 'Maîtriser l’imparfait et le passé simple pour raconter au passé avec précision.',
        exigences: 'Cycle 3 (CM2) : Distinguer les valeurs de l’imparfait et du passé simple, mémoriser les terminaisons régulières et irrégulières aux 3es personnes.',
        competences: [
          { name: 'Distinguer premier plan et arrière-plan', def: 'Employer le passé simple pour les actions soudaines et l’imparfait pour le décor et les habitudes.' },
          { name: 'Conjuguer au passé simple', def: 'Maîtriser les terminaisons en -a/-èrent, -it/-irent, -ut/-urent et -int/-inrent.' },
          { name: 'Conjuguer à l’imparfait', def: 'Appliquer sans erreur : -ais, -ais, -ait, -ions, -iez, -aient pour tous les verbes.' }
        ],
        notions: ['Premier plan vs Arrière-plan', 'Terminaisons de l’imparfait', 'Terminaisons du passé simple', 'Verbes du 3e groupe fréquents (être, avoir, faire, dire, venir)'],
        chapters: [
          {
            id: 'F2-ch1', title: 'Imparfait et Passé Simple dans le récit', duration: '50 min',
            sum: 'Comment combiner l’imparfait et le passé simple pour rythmer une histoire au passé.',
            blocks: [
              { t: 'def', title: 'Valeurs des temps du récit', x: '• L’imparfait peint l’arrière-plan : descriptions, décors, actions longues ou répétitives.\n• Le passé simple exprime le premier plan : actions précises, soudaines et délimitées dans le temps qui font progresser l’histoire.' },
              { t: 'form', title: 'Terminaisons du passé simple à la 3e personne', x: ['1er groupe (-er) : il chant-a / ils chant-èrent', '2e groupe (-ir) : il fin-it / ils fin-irent', '3e groupe (-re, -oir) : il voul-ut / ils voul-urent', 'Verbes venir / tenir : il v-int / ils v-inrent'] },
              { t: 'warn', x: 'Ne confonds pas « il chanta » (passé simple) et « il chantait » (imparfait) ! Au passé simple en -er, il n’y a jamais de -t à la 3e personne du singulier.' },
              { t: 'ex', title: 'Exemple dans un texte', q: '« Le vent soufflait fort quand soudain la branche cassa. » Pourquoi deux temps différents ?', s: ['« soufflait » est à l’imparfait car l’action durait en arrière-plan.', '« cassa » est au passé simple car l’action est soudaine et fait basculer le récit.'] }
            ],
            gloss: [
              ['Arrière-plan', 'Ce qui sert de décor ou dure dans un récit (imparfait).'],
              ['Premier plan', 'Actions soudaines et déterminantes qui font avancer l’histoire (passé simple).']
            ],
            quiz: [
              { q: 'Quelle est la terminaison du passé simple pour les verbes en -er avec « ils » ?', o: ['-aient', '-èrent', '-irent', '-urent'], a: 1, e: 'Au passé simple, les verbes en -er prennent « -èrent » avec ils/elles (ex. : ils marchèrent).' },
              { q: 'Dans la phrase « Il dormait paisiblement quand le réveil sonna », quel est le temps de « dormait » ?', o: ['Passé composé', 'Imparfait', 'Passé simple', 'Présent'], a: 1, e: '« dormait » est à l’imparfait (terminaison -ait), action d’arrière-plan qui dure.' },
              { q: 'Comment écrit-on le verbe « venir » au passé simple à la 3e personne du singulier ?', o: ['Il venait', 'Il vint', 'Il venu', 'Il vainquit'], a: 1, e: 'Le verbe venir fait : il vint, ils vinrent.' }
            ]
          }
        ],
        exercices: [
          { id: 'F2-ex1', q: 'Conjugue au passé simple : « Les chevaliers (franchir) le pont et (entrer) dans le château. »', a: 'franchirent, entrèrent', hint: 'Attention aux deux terminaisons : verbe en -ir et verbe en -er.', sol: 'franchir (2e groupe) -> franchirent ; entrer (1er groupe) -> entrèrent.' },
          { id: 'F2-ex2', q: 'Choisis le bon temps : « Pendant que les enfants (jouer), l’orage (éclater) soudain. »', a: 'jouaient, éclata', hint: 'L\'un dure en arrière-plan, l\'autre est soudain.', sol: 'jouaient (imparfait, action continue) et éclata (passé simple, événement ponctuel).' }
        ],
        cards: [
          { q: 'Quelles sont les terminaisons de l’imparfait pour toutes les personnes ?', a: '-ais, -ais, -ait, -ions, -iez, -aient.', cat: 'Français · Conjugaison' },
          { q: 'Comment se termine le passé simple pour « ils » avec les verbes en -er ?', a: '-èrent (avec accent grave sur le premier e).', cat: 'Français · Conjugaison' },
          { q: 'Quand utilise-t-on le passé simple dans un récit ?', a: 'Pour les actions soudaines, successives et délimitées dans le temps (premier plan).', cat: 'Français · Grammaire' }
        ],
        examen: {
          title: 'Bilan F2 · Maîtrise des temps du récit', mins: 30,
          rows: [['Exercice', 'Compétence', 'Points'], ['1. Reconnaissance des temps', 'Identifier imparfait et passé simple', '5 pts'], ['2. Conjugaison', 'Passé simple des verbes fréquents', '8 pts'], ['3. Production d’écrit', 'Raconter une péripétie au passé', '7 pts']],
          parts: [
            { part: '1. Identification', points: 5, task: 'Relever dans le texte deux verbes à l’imparfait et deux au passé simple en justifiant leur rôle.' },
            { part: '2. Conjugaison', points: 8, task: 'Conjuguer au passé simple (il/ils) : être, avoir, faire, prendre.' },
            { part: '3. Rédaction', points: 7, task: 'Rédiger 5 lignes racontant l’arrivée inattendue d’un messager en alternant imparfait et passé simple.' }
          ]
        }
      },

      {
        id: 'F6', disc: 'fr', title: 'F6. Grammaire & Orthographe : La phrase et les accords', period: 'Trimestre 2 (4 semaines)',
        desc: 'Propositions, fonctions grammaticales, accords sujet-verbe et chaîne d’accords dans le groupe nominal.',
        exigences: 'Cycle 3 (CM2) : Identifier le verbe conjugué, le sujet, les COD, COI et compléments circonstanciels. Maîtriser l’accord du verbe avec un sujet inversé ou éloigné.',
        competences: [
          { name: 'Identifier les fonctions essentielles', def: 'Trouver le sujet (qui est-ce qui ?), le COD (qui ? quoi ?) et le COI (à qui ? de quoi ?).' },
          { name: 'Repérer les compléments circonstanciels', def: 'Tester la suppression et le déplacement pour identifier le temps, le lieu, la manière.' },
          { name: 'Accorder le verbe avec un sujet complexe', def: 'Accorder avec un sujet inversé, éloigné ou coordonné.' }
        ],
        notions: ['Sujet', 'COD', 'COI', 'Compléments circonstanciels (CCT, CCL, CCM)', 'Sujet inversé', 'Chaîne d’accords dans le GN'],
        chapters: [
          {
            id: 'F6-ch1', title: 'Les fonctions dans la phrase et les accords', duration: '55 min',
            sum: 'Comment analyser la structure d’une phrase pour accorder sans faute.',
            blocks: [
              { t: 'def', title: 'COD et COI', x: '• Le COD (Complément d’Objet Direct) est relié directement au verbe : Sujet + Verbe + QUI/QUOI ?\n• Le COI (Complément d’Objet Indirect) est introduit par une préposition (à, de) : Sujet + Verbe + À QUI/À QUOI ?' },
              { t: 'tip', title: 'Méthode pour repérer les compléments circonstanciels', x: ['Essayer de supprimer le groupe : la phrase garde-t-elle son sens ?', 'Essayer de le déplacer en début ou fin de phrase.', 'S\'il est déplaçable et supprimable, c’est un Complément Circonstanciel (Lieu, Temps, Manière).'] },
              { t: 'warn', x: 'Attention aux sujets inversés dans les phrases interrogatives ou après un complément de lieu : « Au loin résonnent les cloches. » Le sujet est « les cloches », le verbe s’accorde au pluriel !' }
            ],
            gloss: [
              ['COD', 'Complément essentiel non déplaçable relié directement au verbe.'],
              ['Sujet inversé', 'Sujet placé après le verbe.']
            ],
            quiz: [
              { q: 'Dans la phrase « Dans la forêt, les loups chassent la nuit », quelle est la fonction de « Dans la forêt » ?', o: ['Sujet', 'COD', 'Complément circonstanciel de lieu (CCL)', 'COI'], a: 2, e: 'On peut le supprimer (« les loups chassent la nuit ») et le déplacer : c’est un CCL.' },
              { q: 'Trouve le sujet dans : « Sous les pavés coulait une eau limpide. »', o: ['Sous les pavés', 'coulait', 'une eau limpide', 'la rivière'], a: 2, e: 'Qui est-ce qui coulait ? C’est « une eau limpide » (sujet inversé placé après le verbe).' }
            ]
          }
        ],
        exercices: [
          { id: 'F6-ex1', q: 'Indique la fonction de « à son grand-père » dans : « Lucas téléphone à son grand-père tous les dimanches. »', a: 'COI (Complément d’Objet Indirect)', hint: 'Pose la question : Lucas téléphone à qui ?', sol: 'Il est introduit par la préposition « à » : c’est un COI.' },
          { id: 'F6-ex2', q: 'Accorde correctement le verbe : « Au milieu du lac (nager) trois magnifiques cygnes. »', a: 'nagent', hint: 'Quel est le sujet ? Qui est-ce qui nage ?', sol: 'Le sujet est « trois magnifiques cygnes » (pluriel), donc le verbe s\'écrit « nagent ».' }
        ],
        cards: [
          { q: 'Quelle question pose-t-on pour trouver le COD ?', a: 'Sujet + Verbe + Qui ? ou Quoi ?', cat: 'Français · Grammaire' },
          { q: 'Quelles sont les deux propriétés d’un complément circonstanciel ?', a: 'Il est déplaçable et supprimable sans rendre la phrase incorrecte.', cat: 'Français · Grammaire' }
        ],
        examen: {
          title: 'Bilan F6 · Analyse grammaticale et accords', mins: 30,
          rows: [['Partie', 'Contenu', 'Barème'], ['1. Fonctions', 'Identifier Sujet, COD, COI, CC', '8 pts'], ['2. Accords sujet-verbe', 'Sujets inversés et éloignés', '6 pts'], ['3. Groupe nominal', 'Accords en genre et nombre', '6 pts']],
          parts: [
            { part: '1. Fonctions', points: 8, task: 'Donner la fonction de chaque groupe souligné dans le texte.' },
            { part: '2. Accords', points: 6, task: 'Conjuguer au présent les verbes entre parenthèses en repérant bien les sujets.' }
          ]
        }
      },

      /* ==========================================================================
         MATHÉMATIQUES
         ========================================================================== */
      {
        id: 'M1', disc: 'ma', title: 'M1. Grands nombres jusqu’au milliard', period: 'Trimestre 1 (2 semaines)',
        desc: 'Lire, écrire, décomposer, comparer et placer sur une droite graduée les nombres entiers jusqu’au milliard.',
        exigences: 'Cycle 3 (CM2) : Comprendre les classes d’unités, mille, millions et milliards. Écrire en chiffres avec les espaces réglementaires et décomposer par puissances de 10.',
        competences: [
          { name: 'Maîtriser les classes de nombres', def: 'Distinguer chiffre des… et nombre de… dans les classes des unités, mille, millions, milliards.' },
          { name: 'Décomposer un grand nombre', def: 'Écrire sous forme multiplicative : (a × 1 000 000) + (b × 100 000) + …' },
          { name: 'Encadrer et intercaler', def: 'Encadrer à l’unité de mille, au million près sur une ligne graduée.' }
        ],
        notions: ['Unités simples', 'Mille', 'Millions', 'Milliards', 'Chiffre vs Nombre de', 'Décomposition additive et multiplicative', 'Droite graduée'],
        chapters: [
          {
            id: 'M1-ch1', title: 'Numération des grands nombres entiers', duration: '50 min',
            sum: 'Comprendre l’organisation en classes de 3 chiffres et maîtriser la distinction entre chiffre et nombre de.',
            blocks: [
              { t: 'def', title: 'Les classes de nombres', x: 'Les nombres entiers sont organisés en classes de trois rangs : Unités, Dizaines, Centaines.\nDe droite à gauche : Classe des unités simples, Classe des mille, Classe des millions, Classe des milliards.' },
              { t: 'key', x: ['On regroupe les chiffres par paquets de 3 en laissant un espace : 14 502 380.', 'Règle essentielle : Ne pas confondre « chiffre des… » et « nombre de… » !', 'Dans 45 200 : le chiffre des centaines est 2, mais le nombre de centaines est 452 (car 45 200 = 452 × 100).'] },
              { t: 'form', title: 'Décomposition canonique', x: ['45 203 800 = (45 × 1 000 000) + (203 × 1 000) + 800', '= (4 × 10 000 000) + (5 × 1 000 000) + (2 × 100 000) + (3 × 1 000) + (8 × 100)'] },
              { t: 'ex', title: 'Encadrer un grand nombre', q: 'Encadre 3 487 200 au millier près.', s: ['Le chiffre des milliers est 7 (3 487 milliers).', 'Le millier inférieur est 3 487 000.', 'Le millier supérieur est 3 488 000.', 'Résultat : 3 487 000 < 3 487 200 < 3 488 000.'] }
            ],
            gloss: [
              ['Chiffre', 'Symbole de 0 à 9 servant à écrire les nombres.'],
              ['Nombre de...', 'Quantité totale de dizaines, centaines ou milliers contenue dans le nombre.']
            ],
            quiz: [
              { q: 'Dans le nombre 12 504 380, quel est le chiffre des dizaines de mille ?', o: ['2', '5', '0', '4'], a: 2, e: 'Dans la classe des mille (504), le chiffre des unités de mille est 4, et le chiffre des dizaines de mille est 0.' },
              { q: 'Combien y a-t-il de centaines au total dans 8 450 ?', o: ['4', '84', '8', '845'], a: 1, e: 'Le chiffre des centaines est 4, mais il y a 84 centaines (84 × 100 = 8 400).' },
              { q: 'Comment s’écrit correctement le nombre sept millions quarante mille ?', o: ['7 400 000', '7 040 000', '7 004 000', '7 000 040'], a: 1, e: '7 millions = 7 dans la classe des millions ; 40 mille = 040 dans la classe des mille ; 000 dans les unités simples -> 7 040 000.' }
            ]
          }
        ],
        exercices: [
          { id: 'M1-ex1', q: 'Écris en chiffres avec les bons espaces : trois millions deux cent cinq mille quarante.', a: '3 205 040', hint: 'Pense aux 3 zéros ou chiffres dans chaque classe.', sol: '3 millions -> 3 ; deux cent cinq mille -> 205 ; quarante -> 040. Soit 3 205 040.' },
          { id: 'M1-ex2', q: 'Quel est le nombre de dizaines de mille dans 784 500 ?', a: '78', hint: 'Combien de paquets de 10 000 peut-on faire dans 784 500 ?', sol: '784 500 = (78 × 10 000) + 4 500, donc il y a 78 dizaines de mille.' }
        ],
        cards: [
          { q: 'Quelle est la différence entre chiffre et nombre ?', a: 'Le chiffre est un symbole (de 0 à 9). Le nombre représente une quantité.', cat: 'Maths · Numération' },
          { q: 'Combien d’unités vaut 1 million ?', a: '1 000 000 d’unités (ou 1 000 milliers).', cat: 'Maths · Numération' },
          { q: 'Combien de zéros a un milliard ?', a: '9 zéros : 1 000 000 000.', cat: 'Maths · Numération' }
        ],
        examen: {
          title: 'Bilan M1 · Grands nombres jusqu’au milliard', mins: 30,
          rows: [['Partie', 'Notion', 'Points'], ['1. Écriture & décomposition', 'Chiffres, lettres et puissances', '8 pts'], ['2. Chiffre vs Nombre de', 'Compréhension du système décimal', '6 pts'], ['3. Rangement & Droite graduée', 'Comparer, encadrer, ordonner', '6 pts']],
          parts: [
            { part: '1. Écritures', points: 8, task: 'Écrire en chiffres et décomposer : 12 millions 45 mille 6.' },
            { part: '2. Analyse', points: 6, task: 'Donner le nombre de milliers et le chiffre des dizaines de millions de 458 920 100.' },
            { part: '3. Encadrement', points: 6, task: 'Encadrer 89 450 320 à la centaine de mille la plus proche.' }
          ]
        }
      },

      {
        id: 'M2', disc: 'ma', title: 'M2. Opérations posées et division euclidienne', period: 'Trimestre 1 (4 semaines)',
        desc: 'Addition, soustraction, multiplication posée et division à deux chiffres avec quotient et reste.',
        exigences: 'Cycle 3 (CM2) : Poser la multiplication de deux nombres entiers ou décimaux. Poser la division euclidienne de deux entiers (diviseur à 2 chiffres) et vérifier la relation Dividende = (Diviseur × Quotient) + Reste.',
        competences: [
          { name: 'Maîtriser la division posée à 2 chiffres', def: 'Déterminer le nombre de chiffres du quotient par encadrement puis poser l’opération.' },
          { name: 'Vérifier la division euclidienne', def: 'Appliquer : Dividende = (Diviseur × Quotient) + Reste, avec Reste < Diviseur.' },
          { name: 'Résoudre des problèmes de partage', def: 'Choisir la bonne opération et interpréter le reste dans un contexte concret.' }
        ],
        notions: ['Dividende', 'Diviseur', 'Quotient', 'Reste', 'Ordre de grandeur', 'Multiplication à plusieurs chiffres', 'Division euclidienne'],
        chapters: [
          {
            id: 'M2-ch1', title: 'La division euclidienne posée', duration: '55 min',
            sum: 'Poser une division avec un diviseur à deux chiffres pas à pas.',
            blocks: [
              { t: 'def', title: 'Vocabulaire de la division', x: 'Dans une division euclidienne :\n• Le **dividende** est le nombre que l’on partage.\n• Le **diviseur** est le nombre de parts.\n• Le **quotient** est le résultat du partage.\n• Le **reste** est ce qu’il reste (il doit TOUJOURS être inférieur au diviseur).' },
              { t: 'form', title: 'La formule d’or de la division', x: ['Dividende = (Diviseur × Quotient) + Reste', 'Condition impérative : Reste < Diviseur'] },
              { t: 'tip', title: 'Technique en 4 étapes', x: ['1. Estimer le nombre de chiffres du quotient (encadrement du dividende).', '2. Partager : Combien de fois le diviseur va-t-il dans la tranche ?', '3. Multiplier et soustraire pour trouver le reste partiel.', '4. Abaisser le chiffre suivant et recommencer.'] },
              { t: 'ex', title: 'Exemple résolu : 748 ÷ 24', q: 'Effectue la division euclidienne de 748 par 24.', s: ['Encadrement : 24 × 10 = 240, 24 × 100 = 2 400. Le quotient aura 2 chiffres.', 'Dans 74, combien de fois 24 ? 3 fois (3 × 24 = 72). 74 - 72 = 2.', 'On abaisse le 8 : on obtient 28.', 'Dans 28, combien de fois 24 ? 1 fois (1 × 24 = 24). 28 - 24 = 4.', 'Résultat : Quotient = 31, Reste = 4.', 'Vérification : (24 × 31) + 4 = 744 + 4 = 748. C’est juste !'] }
            ],
            gloss: [
              ['Dividende', 'Nombre à diviser.'],
              ['Quotient', 'Résultat d’une division entière.'],
              ['Reste', 'Part non distribuable, obligatoirement plus petite que le diviseur.']
            ],
            quiz: [
              { q: 'Dans la division 85 ÷ 9, quel est le quotient et le reste ?', o: ['Q = 9, R = 4', 'Q = 8, R = 13', 'Q = 9, R = 0', 'Q = 8, R = 5'], a: 0, e: '9 × 9 = 81 ; 85 − 81 = 4. Le reste (4) est bien inférieur au diviseur (9).' },
              { q: 'Si un élève trouve pour 145 ÷ 12 : Quotient = 11 et Reste = 13, que remarques-tu ?', o: ['Le calcul est parfait', 'Le reste (13) est plus grand que le diviseur (12), c’est faux !', 'Le quotient devrait avoir 3 chiffres', 'C’est une fraction'], a: 1, e: 'Le reste doit TOUJOURS être strictement inférieur au diviseur ! Ici on pouvait encore mettre 12 une fois dans 13.' }
            ]
          }
        ],
        exercices: [
          { id: 'M2-ex1', q: 'Un fermier a récolté 450 œufs. Il les range dans des boîtes de 12. Combien de boîtes remplira-t-il complètement et combien d’œufs restera-t-il ?', a: '37 boîtes et il restera 6 œufs', hint: 'Effectue la division euclidienne de 450 par 12.', sol: '450 ÷ 12 : 12 × 37 = 444. 450 − 444 = 6. Donc 37 boîtes pleines et 6 œufs restants.' },
          { id: 'M2-ex2', q: 'Calcule mentalement : 35 × 20 = ?', a: '700', hint: '35 × 2 puis ajoute un zéro.', sol: '35 × 2 = 70, puis 70 × 10 = 700.' }
        ],
        cards: [
          { q: 'Quelle est la formule de vérification d’une division euclidienne ?', a: 'Dividende = (Diviseur × Quotient) + Reste.', cat: 'Maths · Calcul' },
          { q: 'Quelle condition obligatoire doit respecter le reste ?', a: 'Le reste doit être strictement inférieur au diviseur (R < D).', cat: 'Maths · Calcul' }
        ],
        examen: {
          title: 'Bilan M2 · Division et opérations posées', mins: 35,
          rows: [['Partie', 'Type', 'Points'], ['1. Calcul posé', 'Multiplication et division à 2 chiffres', '10 pts'], ['2. Problème de partage', 'Mise en équation et interprétation du reste', '6 pts'], ['3. Calcul mental', 'Tables, multiples et compléments', '4 pts']],
          parts: [
            { part: '1. Calculs posés', points: 10, task: 'Poser et effectuer : A) 438 × 56 ; B) 1 584 ÷ 36.' },
            { part: '2. Problème', points: 6, task: 'Un autocar de 54 places doit transporter 480 élèves. Combien d’autocars faut-il commander ? Explique.' }
          ]
        }
      },

      {
        id: 'M3', disc: 'ma', title: 'M3. Les fractions simples et décimales', period: 'Trimestre 1 (3 semaines)',
        desc: 'Comprendre la fraction comme partage et mesure, encadrer entre deux entiers consécutifs et passer aux fractions décimales.',
        exigences: 'Cycle 3 (CM2) : Manipuler les fractions simples (demis, tiers, quarts, cinquièmes, dixièmes). Écrire une fraction sous la forme entier + fraction inférieure à 1. Découvrir les fractions décimales (dixièmes, centièmes, millièmes).',
        competences: [
          { name: 'Représenter une fraction', def: 'Comprendre le rôle du numérateur (nombre de parts prises) et du dénominateur (nombre total de parts égales).' },
          { name: 'Décomposer une fraction', def: 'Écrire sous la forme : a/b = k + r/b avec r < b.' },
          { name: 'Passer aux fractions décimales', def: 'Relier 1/10 = 0,1 ; 1/100 = 0,01 ; 1 = 10/10 = 100/100.' }
        ],
        notions: ['Numérateur', 'Dénominateur', 'Fractions équivalentes', 'Fractions décimales', 'Droite graduée', 'Décomposition'],
        chapters: [
          {
            id: 'M3-ch1', title: 'Comprendre et décomposer les fractions', duration: '50 min',
            sum: 'Maîtriser les fractions simples et leur placement sur une ligne graduée.',
            blocks: [
              { t: 'def', title: 'Qu’est-ce qu’une fraction ?', x: 'Une fraction représente un partage équitable d’une unité en plusieurs parts égales.\n• Le **dénominateur** (en bas) indique en combien de parts égales l’unité est partagée.\n• Le **numérateur** (en haut) indique combien de parts on prend.' },
              { t: 'key', x: ['Si numérateur < dénominateur, la fraction est < 1 (ex. 3/4 < 1).', 'Si numérateur = dénominateur, la fraction = 1 (ex. 4/4 = 1).', 'Si numérateur > dénominateur, la fraction est > 1 (ex. 7/4 = 1 + 3/4).'] },
              { t: 'ex', title: 'Décomposer une fraction', q: 'Décompose 17/5 sous la forme d’un entier et d’une fraction inférieure à 1.', s: ['Dans 17, combien de fois 5 ? Il y va 3 fois (3 × 5 = 15) et il reste 2.', 'Donc 17/5 = 15/5 + 2/5 = 3 + 2/5.', 'On sait ainsi que 17/5 est compris entre 3 et 4 !'] }
            ],
            gloss: [
              ['Numérateur', 'Nombre du haut indiquant le nombre de parts sélectionnées.'],
              ['Dénominateur', 'Nombre du bas indiquant le nombre de parts coupées dans l’unité entière.']
            ],
            quiz: [
              { q: 'Dans la fraction 3/8, quel est le dénominateur ?', o: ['3', '8', '11', '24'], a: 1, e: 'Le dénominateur est le nombre du bas : ici c’est 8.' },
              { q: 'Quelle fraction est égale à 1 ?', o: ['2/3', '5/5', '7/4', '0/1'], a: 1, e: 'Quand le numérateur et le dénominateur sont égaux, la fraction vaut exactement 1 unité entière.' },
              { q: 'Comment décomposer 11/4 ?', o: ['1 + 1/4', '2 + 3/4', '3 + 1/4', '11 + 4'], a: 1, e: '11 = 4 × 2 + 3, donc 11/4 = 8/4 + 3/4 = 2 + 3/4.' }
            ]
          }
        ],
        exercices: [
          { id: 'M3-ex1', q: 'Quelle fraction d’heure représente 45 minutes ?', a: '3/4 d’heure', hint: '1 heure = 60 minutes. 45/60 se simplifie.', sol: '45/60 = (3 × 15) / (4 × 15) = 3/4 d’heure.' },
          { id: 'M3-ex2', q: 'Écris sous forme de fraction décimale : 3 dixièmes + 4 centièmes.', a: '34/100', hint: '3/10 = 30/100.', sol: '3/10 + 4/100 = 30/100 + 4/100 = 34/100.' }
        ],
        cards: [
          { q: 'Que représente le dénominateur dans une fraction ?', a: 'Le nombre total de parts égales qui composent une unité.', cat: 'Maths · Fractions' },
          { q: 'Combien de centièmes y a-t-il dans 7 dixièmes ?', a: '70 centièmes (7/10 = 70/100).', cat: 'Maths · Fractions' }
        ],
        examen: {
          title: 'Bilan M3 · Fractions et fractions décimales', mins: 30,
          rows: [['Partie', 'Compétence', 'Points'], ['1. Représentation & Lecture', 'Identifier et colorier des fractions', '6 pts'], ['2. Décomposition', 'Écrire sous la forme Entier + Fraction < 1', '8 pts'], ['3. Fractions décimales', 'Passage aux dixièmes et centièmes', '6 pts']],
          parts: [
            { part: '1. Représentation', points: 6, task: 'Placer 1/2, 3/4, 5/4 et 7/2 sur une droite graduée régulière.' },
            { part: '2. Décomposition', points: 8, task: 'Décomposer : 19/4 ; 27/5 ; 43/10.' }
          ]
        }
      },

      /* ==========================================================================
         SCIENCES ET TECHNOLOGIE
         ========================================================================== */
      {
        id: 'S1', disc: 'sc', title: 'S1. La matière : états, mélanges et solutions', period: 'Trimestre 1 (4 semaines)',
        desc: 'États solide, liquide, gazeux, changements d’état, conservation de la masse, mélanges homogènes et hétérogènes.',
        exigences: 'Cycle 3 (CM2) : Connaître les trois états physiques de l’eau. Mesurer des températures de changement d’état (fusion, ébullition). Vérifier que la masse se conserve lors d’un changement d’état ou d’une dissolution.',
        competences: [
          { name: 'Identifier les 3 états de la matière', def: 'Distinguer les propriétés macroscopiques des solides, liquides et gaz.' },
          { name: 'Nommer les changements d’état', def: 'Fusion, solidification, vaporisation, liquéfaction.' },
          { name: 'Distinguer mélange homogène et hétérogène', def: 'Savoir séparer les constituants par filtration ou décantation.' }
        ],
        notions: ['Solide', 'Liquide', 'Gaz', 'Fusion', 'Solidification', 'Vaporisation', 'Liquéfaction', 'Mélange homogène / hétérogène', 'Conservation de la masse'],
        chapters: [
          {
            id: 'S1-ch1', title: 'Les états de l’eau et leurs changements', duration: '45 min',
            sum: 'Comprendre le comportement de l’eau et la conservation de la masse.',
            blocks: [
              { t: 'def', title: 'Les trois états de la matière', x: '• **Solide** : forme propre, peut être saisi entre les doigts (glaçon, pierre).\n• **Liquide** : pas de forme propre, prend la forme du récipient, surface libre horizontale au repos (eau, huile).\n• **Gaz** : invisible, occupe tout le volume disponible, compressible (vapeur d’eau, air).' },
              { t: 'key', x: ['L’eau pure gèle (solidification) et fond (fusion) à 0 °C.', 'L’eau pure bout (vaporisation) à 100 °C (au niveau de la mer).', 'Règle scientifique : La masse se conserve toujours lors d’un changement d’état ! 100 g de glace fondent en donnant exactement 100 g d’eau liquide.'] },
              { t: 'warn', x: 'La vapeur d’eau est un gaz totalement invisible ! Le petit nuage blanc au-dessus d’une casserole est en réalité constitué de minuscules gouttelettes d’eau liquide suspendues dans l’air.' }
            ],
            gloss: [
              ['Fusion', 'Passage de l’état solide à l’état liquide (la glace fond).'],
              ['Solidification', 'Passage de l’état liquide à l’état solide (l’eau gèle).'],
              ['Vaporisation', 'Passage de l’état liquide à l’état gazeux (l’eau bout ou s’évapore).']
            ],
            quiz: [
              { q: 'À quelle température l’eau pure gèle-t-elle à pression normale ?', o: ['-10 °C', '0 °C', '10 °C', '100 °C'], a: 1, e: 'La température de solidification (et de fusion) de l’eau pure est 0 °C.' },
              { q: 'Si on fait fondre 150 g de glaçons dans un verre fermé, combien pèse l’eau liquide obtenue ?', o: ['120 g', '150 g', '180 g', '0 g'], a: 1, e: 'La masse se conserve toujours lors d’un changement d’état : elle reste de 150 g.' }
            ]
          }
        ],
        exercices: [
          { id: 'S1-ex1', q: 'Un mélange d’eau et de sable est-il homogène ou hétérogène ? Comment peut-on les séparer ?', a: 'Mélange hétérogène ; on peut les séparer par filtration ou décantation.', hint: 'Peut-on distinguer le sable de l’eau à l’œil nu ?', sol: 'On voit le sable à l\'œil nu : mélange hétérogène. Une passoire ou un filtre retient le sable et laisse passer l’eau.' }
        ],
        cards: [
          { q: 'Comment appelle-t-on le passage de liquide à gaz ?', a: 'La vaporisation (ou évaporation).', cat: 'Sciences · Matière' },
          { q: 'Qu’est-ce qu’un mélange homogène ?', a: 'Un mélange dans lequel on ne peut pas distinguer les constituants à l’œil nu (ex. eau et sel dissous).', cat: 'Sciences · Matière' }
        ],
        examen: {
          title: 'Bilan S1 · La matière et ses transformations', mins: 30,
          rows: [['Partie', 'Thème', 'Points'], ['1. Les états et changements', 'Vocabulaire et températures de référence', '8 pts'], ['2. Expérience & Démarche', 'Interpréter une courbe d’ébullition', '6 pts'], ['3. Mélanges et séparations', 'Filtration, décantation et dissolution', '6 pts']],
          parts: [
            { part: '1. Changements d’état', points: 8, task: 'Compléter le schéma fléché des 4 changements d’état avec leurs noms scientifiques.' },
            { part: '2. Démarche', points: 6, task: 'Expliquer comment prouver expérimentalement que la masse se conserve quand le sel se dissout dans l’eau.' }
          ]
        }
      },

      /* ==========================================================================
         HISTOIRE - GÉOGRAPHIE
         ========================================================================== */
      {
        id: 'H1', disc: 'hg', title: 'H1. Le temps de la République (1892)', period: 'Trimestre 1 (4 semaines)',
        desc: 'L’enracinement de la IIIe République, les symboles républicains, la Marseillaise, l’école gratuite, laïque et obligatoire de Jules Ferry.',
        exigences: 'Cycle 3 (CM2) : Comprendre comment la République s’est installée durablement en France à la fin du XIXe siècle autour de symboles partagés et de lois fondatrices (libertés, école).',
        competences: [
          { name: 'Identifier les symboles républicains', def: 'Marianne, le drapeau tricolore, la devise « Liberté, Égalité, Fraternité », le 14 Juillet.' },
          { name: 'Comprendre le rôle des lois Ferry', def: 'Expliquer l’importance de l’école gratuite, obligatoire et laïque (1881-1882).' }
        ],
        notions: ['IIIe République', 'Marianne', 'Devise républicaine', '14 Juillet', 'Laïcité', 'Lois Jules Ferry', 'Suffrage universel masculin'],
        chapters: [
          {
            id: 'H1-ch1', title: 'L’enracinement républicain et l’école de Jules Ferry', duration: '45 min',
            sum: 'Comment la France a adopté les symboles et l’école républicaine à la fin du XIXe siècle.',
            blocks: [
              { t: 'def', title: 'La IIIe République (1870-1940)', x: 'Proclamée le 4 septembre 1870 après la chute de Napoléon III, la IIIe République installe la démocratie parlementaire et crée les grands symboles nationaux.' },
              { t: 'key', x: ['Les lois scolaires de Jules Ferry (1881-1882) rendent l’école primaire gratuite, laïque et obligatoire pour tous les enfants de 6 à 13 ans.', 'Le buste de Marianne entre dans toutes les mairies.', 'La fête nationale est fixée au 14 Juillet (en mémoire de la prise de la Bastille en 1789 et de la fête de la Fédération en 1790).', 'La devise « Liberté, Égalité, Fraternité » est inscrite sur les frontons des bâtiments publics.'] }
            ],
            gloss: [
              ['Laïcité', 'Neutralité religieuse de l’État et de l’école : chacun est libre de croire ou de ne pas croire.'],
              ['Suffrage universel', 'Système où tous les citoyens majeurs votent (en 1882, réservé aux hommes).']
            ],
            quiz: [
              { q: 'Quels sont les trois principes fondateurs de l’école de Jules Ferry ?', o: ['Chère, privée et facultative', 'Gratuite, laïque et obligatoire', 'Militaire, payante et sportive', 'Uniquement pour les garçons'], a: 1, e: 'Les lois Ferry de 1881-1882 établissent l’école gratuite, laïque et obligatoire.' },
              { q: 'Quel oiseau ou symbole féminin incarne la République française ?', o: ['L’Aigle', 'Marianne', 'La Reine blanche', 'Jeanne d’Arc'], a: 1, e: 'Marianne, coiffée du bonnet phrygien, incarne la République et la liberté.' }
            ]
          }
        ],
        exercices: [
          { id: 'H1-ex1', q: 'Cite trois symboles officiels de la République française que l’on trouve dans une mairie ou une école.', a: 'Le drapeau tricolore, le buste de Marianne, la devise « Liberté, Égalité, Fraternité » (ainsi que la Marseillaise).', hint: 'Pense aux couleurs, à la statue et aux mots gravés.', sol: 'Drapeau bleu-blanc-rouge, Marianne, devise républicaine.' }
        ],
        cards: [
          { q: 'Quelles sont les dates des lois Ferry sur l’école primaire ?', a: '1881 (gratuité) et 1882 (laïcité et obligation scolaire).', cat: 'Histoire · République' },
          { q: 'Que signifie la laïcité à l’école ?', a: 'L’école publique est neutre : elle accueille tous les enfants quelle que soit leur religion.', cat: 'Histoire · Citoyenneté' }
        ],
        examen: {
          title: 'Bilan H1 · La République et ses fondations', mins: 30,
          rows: [['Question', 'Sujet', 'Points'], ['1. Repères chronologiques', 'Dates et événements clés de la IIIe République', '6 pts'], ['2. Les symboles', 'Rôle et signification de Marianne et de la devise', '6 pts'], ['3. Document d’époque', 'Analyse d’une gravure de classe d’école vers 1890', '8 pts']],
          parts: [
            { part: '1. Chronologie', points: 6, task: 'Placer sur la frise : 1789, 1870, 1881-1882, 1892.' },
            { part: '2. Analyse de document', points: 8, task: 'Décrire la salle de classe de Jules Ferry et repérer 3 éléments montrant les priorités de la République.' }
          ]
        }
      },

      {
        id: 'G1', disc: 'hg', title: 'G1. Se déplacer au quotidien et de ville en ville', period: 'Trimestre 1 (3 semaines)',
        desc: 'Les mobilités quotidiennes, les réseaux de transport en France et en Europe, les transports doux et durables.',
        exigences: 'Cycle 3 (CM2) : Comprendre comment et pourquoi les hommes se déplacent. Comparer différents modes de transport (vitesse, pollution, coût) et lire des cartes de réseaux ferroviaires et autoroutiers.',
        competences: [
          { name: 'Comparer les modes de transport', def: 'Analyser les avantages et inconvénients de la voiture, du train, du vélo et de l’avion.' },
          { name: 'Lire une carte de réseau', def: 'Repérer les grands axes ferroviaires (LGV/TGV), aéroports et autoroutes en France.' }
        ],
        notions: ['Mobilité pendulaire', 'Transports doux / actifs', 'Réseau ferroviaire (TGV/LGV)', 'Intermodalité', 'Empreinte carbone'],
        chapters: [
          {
            id: 'G1-ch1', title: 'Les mobilités et les enjeux environnementaux', duration: '45 min',
            sum: 'Comment les réseaux de transport relient les territoires et réduisent leur impact écologique.',
            blocks: [
              { t: 'def', title: 'L’intermodalité', x: 'L’intermodalité consiste à combiner plusieurs modes de transport au cours d’un même trajet (ex. : prendre le vélo jusqu’à la gare, puis le train, puis le métro).' },
              { t: 'key', x: ['Les déplacements domicile-travail quotidiens sont appelés « migrations pendulaires ».', 'Le TGV (Train à Grande Vitesse) relie Paris aux grandes métropoles régionales en quelques heures sur des lignes dédiées (LGV).', 'Les mobilités douces (marche, vélo, trottinette) réduisent les émissions de gaz à effet de serre et désengorgent les centres urbains.'] }
            ],
            gloss: [
              ['LGV', 'Ligne à Grande Vitesse sur laquelle circule le TGV à plus de 300 km/h.'],
              ['Mobilité douce', 'Mode de déplacement non motorisé (vélo, marche) respectueux de l’environnement.']
            ],
            quiz: [
              { q: 'Quel moyen de transport émet le moins de CO2 par passager pour un trajet de 500 km ?', o: ['L’avion', 'La voiture seul', 'Le train électrique (TGV)', 'Le camion'], a: 2, e: 'Le train électrique est de loin le mode de transport le moins émetteur de gaz à effet de serre sur moyenne et longue distance.' }
            ]
          }
        ],
        exercices: [
          { id: 'G1-ex1', q: 'Qu’appelle-t-on les « migrations pendulaires » ? Donne un exemple concret.', a: 'Ce sont les déplacements quotidiens aller-retour entre le domicile et le lieu de travail ou d’école.', hint: 'Pense au balancier d’une pendule qui va et vient.', sol: 'Exemple : habiter en banlieue et prendre le train chaque matin pour aller travailler dans le centre-ville, puis revenir le soir.' }
        ],
        cards: [
          { q: 'Qu’est-ce que l’intermodalité ?', a: 'Utiliser plusieurs modes de transport différents pour un même voyage (ex. vélo + train).', cat: 'Géographie · Transports' }
        ],
        examen: {
          title: 'Bilan G1 · Les déplacements des hommes', mins: 30,
          rows: [['Question', 'Notion', 'Points'], ['1. Carte de France', 'Repérer 4 grandes lignes de TGV', '8 pts'], ['2. Étude comparée', 'Tableau comparatif avion vs train', '6 pts'], ['3. Développement durable', 'Proposer 2 solutions pour réduire la pollution', '6 pts']],
          parts: [
            { part: '1. Cartographie', points: 8, task: 'Tracer sur le fond de carte les axes TGV reliant Paris à Lyon, Marseille, Bordeaux et Lille.' }
          ]
        }
      },

      /* ==========================================================================
         ENSEIGNEMENT MORAL ET CIVIQUE (EMC)
         ========================================================================== */
      {
        id: 'C1', disc: 'emc', title: 'C1. Règles, droits et valeurs de la République', period: 'Trimestre 1 (4 séances)',
        desc: 'Respect d’autrui, la Convention internationale des droits de l’enfant (CIDE), refus des discriminations et lutte contre le harcèlement.',
        exigences: 'Cycle 3 (CM2) : Connaître les droits fondamentaux de l’enfant, les règles de la vie collective et les mécanismes de prévention contre le harcèlement scolaire.',
        competences: [
          { name: 'Connaître les droits de l’enfant', def: 'Identifier le droit à l’éducation, à la santé, à la protection et à l’expression (CIDE 1989).' },
          { name: 'Agir contre le harcèlement', def: 'Identifier les 3 critères : répétition, intention de nuire, déséquilibre ; savoir donner l’alerte (3018).' }
        ],
        notions: ['Droits de l’enfant', 'CIDE (1989)', 'Harcèlement scolaire', 'Discrimination', 'Numéro 3018', 'Égalité filles-garçons'],
        chapters: [
          {
            id: 'C1-ch1', title: 'Les droits de l’enfant et le respect mutuel', duration: '40 min',
            sum: 'Comprendre la protection des enfants dans le monde et lutter contre toute forme de violence.',
            blocks: [
              { t: 'def', title: 'La Convention des Droits de l’Enfant (CIDE)', x: 'Adoptée par l’ONU le 20 novembre 1989, la CIDE garantit à tous les enfants du monde : le droit à un nom, une nationalité, des soins, une éducation gratuite et une protection contre toute violence et exploitation.' },
              { t: 'key', x: ['Le harcèlement se caractérise par trois éléments : la répétition, la violence (verbale, physique ou psychologique) et l’isolement de la victime.', 'Le cyberharcèlement se déroule en ligne et prolonge les violences 24h/24.', 'En cas de problème, ne jamais rester seul : en parler à un adulte de confiance et appeler le numéro gratuit **3018**.'] }
            ],
            gloss: [
              ['CIDE', 'Convention Internationale des Droits de l’Enfant (1989).'],
              ['3018', 'Numéro vert gratuit et confidentiel d’écoute contre le harcèlement et les violences numériques.']
            ],
            quiz: [
              { q: 'Quel numéro gratuit d’écoute faut-il contacter en cas de harcèlement scolaire ou cyberharcèlement ?', o: ['15', '18', '3018', '112'], a: 2, e: 'Le 3018 est le numéro national gratuit, anonyme et confidentiel dédié aux victimes et témoins de harcèlement.' }
            ]
          }
        ],
        exercices: [
          { id: 'C1-ex1', q: 'Quels sont les trois critères qui définissent une situation de harcèlement ?', a: '1. La répétition ; 2. L’intention de nuire (violence verbale, physique ou morale) ; 3. L’isolement de la victime.', hint: 'Ce n’est pas une dispute ponctuelle entre camarades.', sol: 'Répétition, agressivité/violence, et déséquilibre/isolement.' }
        ],
        cards: [
          { q: 'Quelle est la date d’adoption de la Convention des Droits de l’Enfant ?', a: 'Le 20 novembre 1989 par l’ONU.', cat: 'EMC · Droits' },
          { q: 'Que faire si l’on est témoin d’un harcèlement à l’école ?', a: 'Ne pas rire, soutenir le camarade et alerter immédiatement un adulte (enseignant, CPE, parents) ou composer le 3018.', cat: 'EMC · Citoyenneté' }
        ],
        examen: {
          title: 'Bilan C1 · Respect d’autrui et droits fondamentaux', mins: 25,
          rows: [['Question', 'Thème', 'Points'], ['1. La CIDE', '4 grands droits fondamentaux', '8 pts'], ['2. Étude de cas', 'Distinguer dispute et harcèlement', '8 pts'], ['3. Prévention', 'Rôle des témoins et recours', '4 pts']],
          parts: [
            { part: '1. Droits', points: 8, task: 'Citer et expliquer 4 droits fondamentaux garantis par la CIDE.' }
          ]
        }
      },

      /* ==========================================================================
         LANGUE VIVANTE (ANGLAIS)
         ========================================================================== */
      {
        id: 'A1', disc: 'lv', title: 'A1. Daily Life & Communication (Anglais)', period: 'Trimestre 1 (6 semaines)',
        desc: 'Saluer, se présenter, exprimer ses goûts, parler de sa journée et poser des questions simples (A1 du CECRL).',
        exigences: 'Cycle 3 (CM2) : Niveau A1 attendu en fin d’école élémentaire. Comprendre des consignes orales, se présenter avec des phrases simples et participer à un court échange.',
        competences: [
          { name: 'Se présenter et saluer', def: 'Name, age, origin, feelings, family members.' },
          { name: 'Exprimer ses goûts', def: 'I like / I love / I don’t like + sports/food.' },
          { name: 'Poser des questions simples', def: 'What’s your name? How old are you? Where do you live? Do you have a pet?' }
        ],
        notions: ['Greetings', 'Numbers 1-100', 'Days and months', 'Family members', 'Telling time', 'Daily routine', 'Likes and dislikes'],
        chapters: [
          {
            id: 'A1-ch1', title: 'Meeting people and daily routine', duration: '40 min',
            sum: 'Master everyday greetings, personal introductions and simple questions.',
            blocks: [
              { t: 'def', title: 'Essential Questions & Answers', x: '• What is your name? -> My name is Thomas.\n• How old are you? -> I am ten years old.\n• Where do you live? -> I live in Paris, France.\n• How are you today? -> I am great / I am tired / I feel happy!' },
              { t: 'form', title: 'Expressing likes and dislikes', x: ['I like swimming and playing football.', 'I love chocolate and apples.', 'I don’t like spiders and rain.'] },
              { t: 'key', x: ['En anglais, le pronom « I » (je) prend TOUJOURS une majuscule !', 'Pour l’âge, on utilise le verbe être (to be) et non avoir : « I am 10 », jamais « I have 10 ».'] }
            ],
            gloss: [
              ['Greetings', 'Salutations : Good morning, Good afternoon, Hello, Goodbye.'],
              ['Routine', 'Habitudes : wake up, have breakfast, go to school, read a book.']
            ],
            quiz: [
              { q: 'Comment dit-on correctement « J’ai 10 ans » en anglais ?', o: ['I have ten years', 'I am ten years old', 'I got ten', 'Me is ten'], a: 1, e: 'En anglais on utilise le verbe être (« to be ») pour donner son âge : « I am ten years old ».' },
              { q: 'Comment répond-on à la question « Do you like apples? »', o: ['Yes, I am', 'Yes, I do', 'Yes, I like', 'Yes, I have'], a: 1, e: 'La réponse courte utilise l’auxiliaire « do » : « Yes, I do » ou « No, I don’t ».' }
            ]
          }
        ],
        exercices: [
          { id: 'A1-ex1', q: 'Remets les mots dans l’ordre pour faire une phrase : [play / every / tennis / I / Saturday]', a: 'I play tennis every Saturday.', hint: 'Sujet + Verbe + Complément.', sol: 'I (sujet) play (verbe) tennis (complément) every Saturday (temps).' }
        ],
        cards: [
          { q: 'How do you say « Quelle heure est-il ? » in English?', a: 'What time is it?', cat: 'Anglais · Communication' },
          { q: 'What is the opposite of « hot » and « big »?', a: 'Cold (froid) and small (petit).', cat: 'Anglais · Vocabulaire' }
        ],
        examen: {
          title: 'Bilan A1 · English Starter Test', mins: 25,
          rows: [['Part', 'Skill', 'Points'], ['1. Listening & Comprehension', 'Match audio/dialogues to pictures', '8 pts'], ['2. Writing', 'Write 4 sentences to introduce yourself', '8 pts'], ['3. Vocabulary', 'Numbers, colours and animals', '4 pts']],
          parts: [
            { part: '1. Introduction', points: 8, task: 'Write a short postcard to a British penfriend with name, age, city and 2 things you like.' }
          ]
        }
      }
    ]
  };

  root.CM2_CURRICULUM = CURRICULUM;
})(typeof window !== 'undefined' ? window : this);
