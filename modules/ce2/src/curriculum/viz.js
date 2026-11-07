/* CE2 : une illustration interactive et deux défis ludiques pour chacune des 36 séances de mathématiques et des 18 séances
   de Questionner le monde. Loaded after the sequence files. Widgets: modules/cm2/src/viz.js and viz-sc.js. */
(function (root) {
  'use strict';
  var C = root.KN_CURRICULUM;
  var HELP = {
    blocks: 'le matériel en base dix est à l’écran : on groupe et on échange dix unités contre une dizaine en touchant.',
    place: 'chaque rang a sa couleur ; le nombre est écrit en chiffres, en lettres et décomposé pour l’élève.',
    line: 'la droite graduée transforme le nombre en position : on avance pas à pas avec de gros boutons.',
    steps: 'l’opération posée avance une colonne à la fois ; la retenue est montrée en couleur et expliquée.',
    hundred: 'la grille de 100 colorie les nombres de la table : on voit la régularité au lieu de la réciter.',
    array: 'les objets rangés en rectangle montrent la multiplication : rangées × colonnes se comptent.',
    share: 'on distribue vraiment, un par un ou par paquets ; le reste est montré à part.',
    frac: 'la bande partagée montre la part ; la fraction est écrite et dite en mots.',
    money: 'les pièces et billets sont touchés un par un ; le total et ce qui manque sont écrits.',
    units: 'le tableau de conversion place chaque chiffre dans sa colonne : les zéros se placent facilement.',
    clock: 'les aiguilles se déplacent avec de gros boutons ; l’heure est écrite en chiffres et en mots.',
    sym: 'on colorie les carreaux un par un ; l’image de l’autre côté de l’axe apparaît pour vérifier.',
    axes: 'on teste le pliage de chaque figure ; l’axe trouvé est tracé.',
    draw: 'on trace sur le quadrillage en touchant les points ; la figure est nommée quand elle est juste.',
    chart: 'les barres se lisent en nombres ; on change une barre et on voit l’effet.',
    barm: 'le schéma en barre montre le problème avant les nombres ; chaque étape est révélée pas à pas.',
    sort: 'un élément à la fois, peu de choix, et l’explication s’affiche après chaque réponse.',
    seq: 'une étape à la fois, avec une image, un titre court et une phrase ; on peut revenir en arrière et écouter.',
    water: 'on chauffe ou on refroidit minute par minute avec un gros bouton ; l’état de l’eau est dit en mots.',
    chain: 'l’élève construit la chaîne en touchant les images ; chaque flèche fausse est expliquée.',
    plate: 'les familles d’aliments sont comptées pour l’élève ; ce qui manque est écrit.',
    day: 'la journée est dessinée comme une barre de 24 h ; chaque repère santé est écrit en clair.',
    circuit: 'on manipule le circuit sans danger ; la lampe s’allume ou non, et la phrase explique pourquoi.',
    timeline: 'une échelle familière rend les durées compréhensibles.',
    poly: 'le polygone se trace côté par côté avec le chat Scratch.',
    area: 'les carreaux se comptent en surface et le contour en périmètre.',
    net: 'on plie ou déplie les patrons de cube pour tester la forme 3D.',
    coord: 'le robot se déplace case par case selon les flèches.'
  };

  function find(code) {
    for (var i = 0; i < C.sequences.length; i++) {
      for (var j = 0; j < C.sequences[i].chapters.length; j++) {
        if (C.sequences[i].chapters[j].code === code) return C.sequences[i].chapters[j];
      }
    }
    throw new Error('viz ce2: séance inconnue ' + code);
  }

  function V(k, title, p, help) { return { t: 'viz', k: k, title: title, p: p || {}, help: help || HELP[k] }; }
  function J(title, x, s) { return { t: 'jeu', title: title, x: x, s: s }; }

  function aug(code, viz, j1, j2) {
    var c = find(code);
    viz.id = 'viz-' + code;
    if (code.charAt(0) === 'Q') { viz.icon = '🔬'; viz.helpLabel = 'Repère accessibilité'; }
    c.blocks.splice(1, 0, viz);
    c.blocks.push(j1, j2);
    c.fiche.viz = viz.title + '. ' + viz.help.charAt(0).toUpperCase() + viz.help.slice(1);
  }

  /* ---------------------------------------------------------------- M1 Nombres jusqu’à 10 000 */
  aug('M1.1', V('blocks', 'Faire des milliers avec du matériel', { a: 2350, b: 1420, op: '+' }),
    J('Le trésor des milliers', 'Dans 4 352 pièces d’or, combien y a-t-il de milliers complets ?', '4 milliers (4 000 pièces).'),
    J('Le bon compte', 'Combien de centaines faut-il pour fabriquer un millier (1 000) ?', 'Exactement 10 centaines.'));

  aug('M1.2', V('place', 'Le tableau de numération des milliers', { n: 4352 }),
    J('Le chiffre mystère', 'Dans 7 805, quel est le chiffre des dizaines ? Et celui des centaines ?', 'Dizaines : 0 ; centaines : 8.'),
    J('Nombres en lettres', 'Écris en chiffres : six-mille-deux-cent-quatre-vingts.', '6 280.'));

  aug('M1.3', V('line', 'La droite graduée jusqu’à 10 000', { min: 0, max: 10000, ticks: 10, step: 1000, big: 1, value: 4500, label: 1 }),
    J('Le juste milieu', 'Quel nombre se trouve exactement à mi-chemin entre 3 000 et 4 000 ?', '3 500.'),
    J('L’encadrement', 'Encadre 6 420 entre deux milliers qui se suivent.', '6 000 < 6 420 < 7 000.'));

  /* ---------------------------------------------------------------- M2 Addition et soustraction */
  aug('M2.1', V('place', 'Ordre de grandeur et calcul mental', { n: 5800 }),
    J('Le calcul mental', 'Calcule rapidement : 2 400 + 600.', '3 000 (complément à mille).'),
    J('Le compte rond', 'Combien manque-t-il à 740 pour faire 1 000 ?', '260.'));

  aug('M2.2', V('steps', 'L’addition posée avec retenues', { a: 3528, b: 1845, op: '+' }),
    J('La retenue magique', 'Dans 48 + 35, quelle est la retenue sur la colonne des dizaines ?', '1 retenue (8 + 5 = 13, on pose 3 et retient 1).'),
    J('L’estimation rapide', 'Estime la somme 3 990 + 2 010 en arrondissant au millier.', 'Environ 4 000 + 2 000 = 6 000 (résultat exact : 6 000).'));

  aug('M2.3', V('steps', 'La soustraction posée avec retenue', { a: 4250, b: 1680, op: '-' }),
    J('L’écart de score', 'L’équipe rouge a 320 points, la bleue a 280 points. Quel est l’écart ?', '320 − 280 = 40 points.'),
    J('La monnaie du boulanger', 'Tu paies 14 € avec un billet de 50 €. Combien te rend-on ?', '50 − 14 = 36 €.'));

  aug('M2.4', V('barm', 'Résoudre un problème additif à deux étapes', { segs: [['Achat pantalon', 35, false], ['Achat pull', 25, false], ['Monnaie rendue', 40, true]], total: '100 € donnés', steps: ['1. Calcul de la dépense : 35 + 25 = 60 €.', '2. Calcul du reste : 100 − 60 = 40 €.'] }),
    J('La question cachée', 'Quelle somme a été dépensée avant de rendre la monnaie ?', '35 + 25 = 60 €.'),
    J('Le billet donné', 'Combien reste-t-il sur 100 € ?', '100 − 60 = 40 €.'));

  /* ---------------------------------------------------------------- M3 Tables de multiplication */
  aug('M3.1', V('array', 'La multiplication en quadrillage', { r: 4, c: 6, icon: '⭐' }),
    J('Les chocolats', 'Une plaque compte 4 rangées de 6 carrés. Combien de carrés au total ?', '4 × 6 = 24 carrés.'),
    J('La commutativité', 'Est-ce que 7 × 8 donne le même résultat que 8 × 7 ?', 'Oui, 56 dans les deux cas !'));

  aug('M3.2', V('hundred', 'La table de 4 sur la grille de 100', { k: 4 }),
    J('Le saut de grenouille', 'Une grenouille saute de 4 en 4. Arrivera-t-elle sur la case 36 ?', 'Oui car 4 × 9 = 36.'),
    J('Multiple ou pas ?', 'Le nombre 25 est-il dans la table de 4 ?', 'Non, 4 × 6 = 24 et 4 × 7 = 28.'));

  aug('M3.3', V('hundred', 'La table de 7 sur la grille de 100', { k: 7 }),
    J('Les jours de la semaine', 'Combien de jours y a-t-il dans 6 semaines complètes ?', '6 × 7 = 42 jours.'),
    J('Le grand produit', 'Combien vaut 7 × 9 ?', '63.'));

  /* ---------------------------------------------------------------- M4 Multiplication posée */
  aug('M4.1', V('steps', 'Multiplication posée par un chiffre', { a: 243, b: 4, op: '*' }),
    J('Le calcul posé', 'Calcule 132 × 3 en ligne.', '300 + 90 + 6 = 396.'),
    J('La retenue', 'Dans 26 × 4, quelle est la retenue des unités ?', '2 retenues (6 × 4 = 24, on pose 4 et retient 2).'));

  aug('M4.2', V('steps', 'Multiplication posée par deux chiffres', { a: 135, b: 24, op: '*' }),
    J('Le zéro de décalage', 'Pourquoi écrit-on un zéro au début de la 2e ligne dans 135 × 24 ?', 'Parce qu’on multiplie par 2 dizaines (20).'),
    J('L’ordre de grandeur', 'Donne un ordre de grandeur de 48 × 21.', '50 × 20 = 1 000 (résultat exact : 1 008).'));

  aug('M4.3', V('steps', 'Problèmes multiplicatifs', { a: 312, b: 15, op: '*' }),
    J('Les manuels scolaires', 'Une école commande 25 livres à 12 € l’unité. Quel est le montant total ?', '25 × 12 = 300 €.'),
    J('Le paquet de gâteaux', '6 boîtes contenant chacune 14 biscuits. Combien de biscuits en tout ?', '6 × 14 = 84 biscuits.'));

  /* ---------------------------------------------------------------- M5 Partages et division */
  aug('M5.1', V('share', 'Le partage équitable', { n: 24, d: 4 }),
    J('Les cartes à jouer', 'Partage 32 cartes entre 4 joueurs. Combien chacun reçoit-il ?', '32 ÷ 4 = 8 cartes chacun (reste 0).'),
    J('La table à l’envers', 'Dans 42, combien de fois 6 ?', '7 fois car 6 × 7 = 42.'));

  aug('M5.2', V('share', 'Partage avec reste', { n: 38, d: 5 }),
    J('Les boîtes de gâteaux', 'On a 23 gâteaux à ranger par boîtes de 5. Combien de boîtes pleines et de reste ?', '4 boîtes pleines et il reste 3 gâteaux.'),
    J('La règle du reste', 'Le reste peut-il être plus grand que le diviseur 5 ?', 'Non, le reste doit toujours être strictement inférieur au diviseur.'));

  aug('M5.3', V('share', 'Groupements et division', { n: 45, d: 6 }),
    J('L’équipe de basket', '28 élèves forment des équipes de 5. Combien d’équipes complètes ?', '5 équipes complètes (5 × 5 = 25) et 3 remplaçants.'),
    J('L’égalité magique', 'Écris l’égalité euclidienne pour 28 partagé en 5.', '28 = (5 × 5) + 3.'));

  /* ---------------------------------------------------------------- M6 Découverte des fractions */
  aug('M6.1', V('frac', 'La demi-bande et le tiers', { num: 1, den: 2 }),
    J('La pizza coupée', 'Une pizza est coupée en deux parts égales. Comment s’appelle une part ?', 'Un demi (1/2).'),
    J('La moitié de 20', 'Combien vaut la moitié de 20 bonbons ?', '10 bonbons.'));

  aug('M6.2', V('frac', 'Les quarts d’une unité', { num: 3, den: 4 }),
    J('Les parts de tarte', 'Si je mange 3 parts d’une tarte coupée en 4, quelle fraction ai-je mangée ?', 'Trois quarts (3/4).'),
    J('L’unité complète', 'Combien de quarts faut-il pour reformer une tarte entière ?', '4 quarts (4/4 = 1).'));

  aug('M6.3', V('frac', 'Fractions d’une quantité', { num: 2, den: 3 }),
    J('Le tiers de 18', 'Combien vaut le tiers de 18 euros ?', '18 ÷ 3 = 6 €.'),
    J('Les trois quarts de 12', 'Calcule les 3/4 de 12 billes.', '12 ÷ 4 = 3, puis 3 × 3 = 9 billes.'));

  /* ---------------------------------------------------------------- M7 Longueurs et masses */
  aug('M7.1', V('units', 'Tableau de conversion des longueurs', { kind: 'length', value: 1000, unit: 'm' }),
    J('Le mètre en centimètres', 'Combien de centimètres compte un mètre ruban ?', '100 cm.'),
    J('Le voyage en kilomètres', 'Un coureur fait 3 tours d’une piste de 1 000 m. Combien de kilomètres a-t-il courus ?', '3 km (3 000 m).'));

  aug('M7.2', V('units', 'Tableau de conversion des masses', { kind: 'mass', value: 1000, unit: 'g' }),
    J('Le paquet de farine', 'Combien de grammes pèse un paquet de farine de 1 kg ?', '1 000 g.'),
    J('Le camion lourd', 'Combien pèse un chargement de 2 tonnes en kilogrammes ?', '2 000 kg.'));

  aug('M7.3', V('units', 'Problèmes de mesures', { kind: 'length', value: 250, unit: 'cm' }),
    J('La planche coupée', 'D’une planche de 2 m (200 cm), on coupe 60 cm. Que reste-t-il ?', '200 − 60 = 140 cm (ou 1 m 40 cm).'),
    J('La balance', 'Un cageot plein pèse 4 kg 500 g. Le cageot vide pèse 500 g. Quelle est la masse des fruits ?', '4 kg (4 000 g).'));

  /* ---------------------------------------------------------------- M8 Monnaie et durées */
  aug('M8.1', V('money', 'Payer et rendre la monnaie', { price: 6.40, pay: 10, cur: 'eur' }),
    J('Le complément à l’euro', 'Combien manque-t-il à 60 centimes pour faire 1 € ?', '40 centimes (100 − 60).'),
    J('Le rendu de caisse', 'Tu achètes un livre à 7 € 50 avec un billet de 10 €. Combien te rend-on ?', '2 € 50.'));

  aug('M8.2', V('clock', 'L’horloge et les 24 heures', { h: 14, m: 30 }),
    J('L’après-midi', 'Quelle heure indique l’horloge l’après-midi quand la petite aiguille est sur le 4 ?', '16 h (4 + 12).'),
    J('Moins le quart', 'Combien de minutes se sont écoulées à 10 h 45 ?', '45 minutes (ou 11 heures moins le quart).'));

  aug('M8.3', V('clock', 'Calculer une durée de trajet', { h: 10, m: 15 }),
    J('La durée du match', 'Le match a débuté à 14 h 00 et a fini à 15 h 30. Combien de temps a-t-il duré ?', '1 heure et 30 minutes.'),
    J('La fin du film', 'Un dessin animé dure 1 h 20 et commence à 16 h 10. À quelle heure se termine-t-il ?', '17 h 30.'));

  /* ---------------------------------------------------------------- M9 Périmètre des polygones */
  aug('M9.1', V('draw', 'Faire le tour d’un polygone', { cells: [[1, 1], [1, 2], [2, 1], [2, 2], [3, 1], [3, 2]], w: 8, h: 6 }),
    J('Le triangle de bois', 'Un triangle a pour côtés 5 cm, 7 cm et 8 cm. Quel est son périmètre ?', '5 + 7 + 8 = 20 cm.'),
    J('Le quadrilatère', 'Calcule le tour d’une forme à 4 côtés de 4 cm chacun.', '4 × 4 = 16 cm.'));

  aug('M9.2', V('area', 'Périmètre du carré et du rectangle', { L: 6, l: 3 }),
    J('Le champ rectangulaire', 'Un champ mesure 20 m de long sur 10 m de large. Quelle est sa longueur de clôture ?', '2 × (20 + 10) = 60 mètres.'),
    J('Le carré parfait', 'Quel est le périmètre d’un carré de 9 cm de côté ?', '4 × 9 = 36 cm.'));

  aug('M9.3', V('area', 'Problèmes de clôture', { L: 5, l: 5 }),
    J('La bordure de jardin', 'Un potager carré de 6 m de côté doit être bordé de briques. Quelle longueur de bordure faut-il ?', '4 × 6 = 24 m.'),
    J('Le portillon', 'Sur une clôture de 40 m, on laisse 2 m pour le portillon. Combien de grillage achète-t-on ?', '40 − 2 = 38 mètres.'));

  /* ---------------------------------------------------------------- M10 Figures planes et solides */
  aug('M10.1', V('axes', 'L’angle droit à l’équerre', { sh: 'carré' }),
    J('L’instrument', 'Quel outil de géométrie permet de vérifier un angle droit ?', 'L’équerre.'),
    J('Les angles du rectangle', 'Combien d’angles droits compte un rectangle ?', '4 angles droits.'));

  aug('M10.2', V('poly', 'Le cercle et les polygones au compas', { n: 3 }),
    J('Le rayon et le diamètre', 'Si le rayon d’une roue est de 15 cm, quel est son diamètre ?', '30 cm (le double).'),
    J('Le compas magique', 'Où pique-t-on la pointe sèche du compas ?', 'Au centre exact du cercle.'));

  aug('M10.3', V('net', 'Les solides et leurs patrons', {}),
    J('Faces du cube', 'Combien de faces carrées possède un cube ?', '6 faces carrées.'),
    J('Sommets et arêtes', 'Combien de sommets possède un pavé droit ?', '8 sommets (et 12 arêtes).'));

  /* ---------------------------------------------------------------- M11 Symétrie et quadrillage */
  aug('M11.1', V('axes', 'L’axe de symétrie par pliage', { sh: 'rectangle' }),
    J('Le papillon', 'Pourquoi les ailes d’un papillon sont-elles symétriques ?', 'Parce qu’elles se superposent parfaitement si on le plie en deux.'),
    J('La lettre magique', 'Quelle lettre a un axe de symétrie vertical : A ou F ?', 'La lettre A.'));

  aug('M11.2', V('sym', 'Construire le symétrique sur quadrillage', { cells: ['0,1', '1,1', '2,1', '1,2'], rows: 6, half: 5 }),
    J('Compter les carreaux', 'Si un point est à 4 carreaux à gauche de l’axe, où est son symétrique ?', 'À 4 carreaux à droite sur la même ligne.'),
    J('L’effet miroir', 'La symétrie change-t-elle la longueur d’un segment ?', 'Non, les longueurs sont parfaitement conservées.'));

  aug('M11.3', V('coord', 'Repérage et coordonnées sur grille', { x: 2, y: 3, w: 8, h: 6, target: [5, 4] }),
    J('La bataille navale', 'Que lit-on en premier pour repérer une case : la lettre ou le chiffre ?', 'La lettre de la colonne (ex. B3).'),
    J('Le nœud', 'Où se situe le nœud (3, 2) ?', 'Au croisement précis de la colonne 3 et de la ligne 2.'));

  /* ---------------------------------------------------------------- M12 Tableaux et problèmes à étapes */
  aug('M12.1', V('chart', 'Tableau et diagramme de la classe', { cats: [['Football', 14], ['Danse', 6], ['Judo', 11]], max: 20 }),
    J('La lecture croisée', 'Dans un tableau à double entrée, où trouve-t-on l’information ?', 'Au croisement de la ligne et de la colonne.'),
    J('Le sport favori', 'Quel sport réunit le plus d’élèves d’après les données ?', 'Le football (14 élèves).'));

  aug('M12.2', V('chart', 'Lecture de diagrammes en bâtons', { cats: [['Lundi', 12], ['Mardi', 18], ['Jeudi', 15]], max: 20 }),
    J('La hauteur du bâton', 'Que représente la hauteur d’une barre sur un graphique ?', 'Une quantité ou une valeur mesurée.'),
    J('Le jour le plus chaud', 'Quel jour a la température la plus haute ?', 'Mardi (18 °C).'));

  aug('M12.3', V('barm', 'Résoudre un problème à deux étapes', { segs: [['Dépense livres', 9, false], ['Reste monnaie', 11, true]], total: '20 € donnés', steps: ['Étape 1 : 3 × 3 € = 9 € dépensés.', 'Étape 2 : 20 € − 9 € = 11 € rendus.'] }),
    J('La question intermédiaire', 'Pourquoi doit-on faire deux calculs ?', 'Parce qu’il faut d’abord connaître la dépense totale avant de calculer la monnaie rendue.'),
    J('Le contrôle', 'Est-ce normal que le reste soit plus petit que la somme donnée ?', 'Oui, 11 € est bien inférieur à 20 €.'));

  /* ---------------------------------------------------------------- Q1 Les périodes historiques */
  aug('Q1.1', V('timeline', 'La grande frise de l’Histoire'),
    J('Avant l’écriture', 'Comment s’appelle la période qui précède l’invention de l’écriture ?', 'La Préhistoire.'),
    J('Notre époque', 'Dans quelle grande période historique vivons-nous ?', 'L’Époque contemporaine.'));

  aug('Q1.2', V('seq', 'Les siècles à travers le temps', { stages: [['🏛️', 'Antiquité', 'Invention de l’écriture, Gaulois et Romains.'], ['🏰', 'Moyen Âge', 'Châteaux forts et chevaliers.'], ['⛵', 'Temps modernes', 'Grandes découvertes et rois de France.'], ['🚀', 'Époque contemporaine', 'De la Révolution à aujourd’hui.']], loop: false }),
    J('Le siècle en années', 'Combien d’années compte un siècle ?', '100 ans.'),
    J('Le XXIe siècle', 'Dans quel siècle sommes-nous en 2026 ?', 'Au 21e siècle (XXIe).'));

  aug('Q1.3', V('sort', 'Vestiges du passé et archéologie', { cats: ['Préhistoire', 'Moyen Âge', 'Époque contemporaine'], items: [['Biface en silex taillé', 0, 'Outil des premiers hommes.'], ['Armure de chevalier', 1, 'Protection médiévale en fer.'], ['Peinture rupestre de Lascaux', 0, 'Art préhistorique.'], ['Château fort à pont-levis', 1, 'Forteresse du Moyen Âge.'], ['Fusée spatiale', 2, 'Technologie contemporaine.']] }),
    J('L’archéologue', 'Quel métier consiste à fouiller la terre pour retrouver des vestiges ?', 'L’archéologue.'),
    J('Le vestige', 'Un temple romain est-il un vestige de l’Antiquité ?', 'Oui, vestige gallo-romain.'));

  /* ---------------------------------------------------------------- Q2 Modes de vie et patrimoine */
  aug('Q2.1', V('sort', 'L’école d’autrefois ou d’aujourd’hui', { cats: ['Autrefois (vers 1900)', 'Aujourd’hui'], items: [['Porte-plume et encrier', 0, 'On écrivait à l’encre violette.'], ['Stylo bille et feutres', 1, 'Outils modernes.'], ['Blouse noire obligatoire', 0, 'Pour protéger les vêtements des taches.'], ['Tableau numérique interactif', 1, 'Écran tactile moderne.'], ['Poêle à charbon dans la classe', 0, 'Pour chauffer la pièce en hiver.']] }),
    J('Le buvard', 'À quoi servait le papier buvard ?', 'À absorber l’encre fraîche pour ne pas faire de tache.'),
    J('La mixité', 'Les garçons et les filles étaient-ils ensemble en classe il y a un siècle ?', 'Non, les écoles étaient souvent séparées.'));

  aug('Q2.2', V('seq', 'L’évolution des transports', { stages: [['🐴', 'Diligence', 'Traction animale par des chevaux, très lente.'], ['🚂', 'Locomotive à vapeur', 'Invention du XIXe siècle au charbon.'], ['🚗', 'Voiture à essence', 'Développement au XXe siècle.'], ['🚄', 'TGV électrique', 'Train à grande vitesse moderne.']], loop: false }),
    J('Le carburant de la vapeur', 'Que brûlait-on pour faire bouillir l’eau dans les premières locomotives ?', 'Du charbon.'),
    J('La vitesse', 'Combien de temps met un TGV pour relier Paris à Lyon aujourd’hui ?', 'Environ 2 heures (au lieu de 4 jours en calèche).'));

  aug('Q2.3', V('sort', 'Monuments et patrimoine à protéger', { cats: ['Patrimoine bâti ancien', 'Bâtiment récent'], items: [['Un château médiéval en pierre', 0, 'Témoin de l’histoire.'], ['Un supermarché moderne', 1, 'Commerce récent.'], ['Une cathédrale gothique', 0, 'Monument historique.'], ['Un pont en béton armé de 2020', 1, 'Ouvrage d’art contemporain.'], ['Un lavoir de village', 0, 'Patrimoine rural d’autrefois.']] }),
    J('Pourquoi préserver ?', 'Pourquoi est-il important de protéger le patrimoine ancien ?', 'Pour transmettre la mémoire de nos ancêtres aux générations futures.'),
    J('Le respect', 'A-t-on le droit d’écrire son nom sur les pierres d’un château ?', 'Non, il faut respecter et protéger les monuments.'));

  /* ---------------------------------------------------------------- Q3 Continents, océans et paysages */
  aug('Q3.1', V('sort', 'Continents et océans du monde', { cats: ['Continent', 'Océan'], items: [['Afrique', 0, 'Grande terre émergée.'], ['Atlantique', 1, 'Étendue d’eau salée.'], ['Asie', 0, 'Le plus grand continent.'], ['Pacifique', 1, 'Le plus vaste océan.'], ['Europe', 0, 'Notre continent.']] }),
    J('La planète bleue', 'Pourquoi appelle-t-on la Terre la planète bleue ?', 'Parce que 70 % de sa surface est couverte d’eau.'),
    J('L’équateur', 'Quelle ligne imaginaire sépare la Terre en hémisphère Nord et Sud ?', 'L’équateur.'));

  aug('Q3.2', V('sort', 'La France et ses frontières', { cats: ['Mer ou océan bordier', 'Pays frontalier'], items: [['Mer Méditerranée', 0, 'Borde le sud de la France.'], ['Espagne', 1, 'Voisin au sud par les Pyrénées.'], ['Océan Atlantique', 0, 'Borde la façade ouest.'], ['Allemagne', 1, 'Voisin à l’est par le Rhin.'], ['Manche', 0, 'Sépare la France du Royaume-Uni.']] }),
    J('L’Hexagone', 'Combien de côtés compte la France métropolitaine ?', '6 côtés (d’où le surnom d’Hexagone).'),
    J('La capitale', 'Quelle est la capitale de la France ?', 'Paris.'));

  aug('Q3.3', V('sort', 'Les grands paysages de France', { cats: ['Littoral', 'Montagne', 'Campagne (rural)', 'Ville (urbain)'], items: [['Plage de sable et falaises', 0, 'Bord de mer.'], ['Chalets et sommets enneigés', 1, 'Relief montagnard élevé.'], ['Tracteur et champs de blé', 2, 'Espace agricole rural.'], ['Immeubles denses et tramway', 3, 'Espace urbain animé.']] }),
    J('Naturel ou aménagé ?', 'Une route de montagne est-elle naturelle ou aménagée par l’homme ?', 'Aménagée par l’homme pour circuler.'),
    J('Le premier plan', 'Où se situe le premier plan sur une photographie de paysage ?', 'Au bas de l’image, au plus près de l’observateur.'));

  /* ---------------------------------------------------------------- Q4 Chaînes alimentaires et saisons */
  aug('Q4.1', V('chain', 'La chaîne alimentaire de la forêt'),
    J('Le premier maillon', 'Par quoi commence obligatoirement toute chaîne alimentaire sur terre ?', 'Par un végétal vert (producteur).'),
    J('Le sens de la flèche', 'Que signifie la flèche dans : Feuille → Chenille → Mésange ?', '« Est mangé par ».'));

  aug('Q4.2', V('sort', 'Régimes alimentaires des animaux', { cats: ['Herbivore (phytophage)', 'Carnivore (zoophage)', 'Omnivore'], items: [['La vache', 0, 'Broute de l’herbe avec ses molaires.'], ['Le loup', 1, 'Chasse et déchiquette la viande avec ses crocs.'], ['L’ours brun', 2, 'Mange poissons, baies et miel.'], ['Le lapin', 0, 'Mange des végétaux et carottes.'], ['L’être humain', 2, 'Régime varié omnivore.']] }),
    J('Les dents du loup', 'À quoi servent les grandes canines pointues du carnivore ?', 'À attraper et déchirer la viande de ses proies.'),
    J('La pelote de réjection', 'Que trouve-t-on dans la pelote régurgitée par la chouette ?', 'Des petits os et poils de mulots non digérés.'));

  aug('Q4.3', V('sort', 'L’adaptation des animaux en hiver', { cats: ['Migration (partir au chaud)', 'Hibernation (dormir au ralenti)', 'Adaptation sur place'], items: [['L’hirondelle', 0, 'Vole vers l’Afrique à l’automne.'], ['La marmotte', 1, 'Dort 6 mois dans son terrier.'], ['L’écureuil', 2, 'Fait des réserves de noisettes et épaissit son pelage.'], ['Le hérisson', 1, 'Sommeil profond en boule sous les feuilles.'], ['La cigogne', 0, 'Oiseau migrateur.']] }),
    J('Migrer ou hiberner ?', 'Quelle différence entre l’hirondelle et la marmotte en hiver ?', 'L’hirondelle voyage (migration), la marmotte dort (hibernation).'),
    J('Les bourgeons', 'À quelle saison les arbres sortent-ils de leur sommeil hivernal ?', 'Au printemps.'));

  /* ---------------------------------------------------------------- Q5 Squelette, muscles et santé */
  aug('Q5.1', V('sort', 'Le squelette : soutien et protection', { cats: ['Os de soutien (mouvement)', 'Os de protection (organes)'], items: [['Le crâne', 1, 'Protège le cerveau fragile.'], ['Le fémur', 0, 'Soutient la cuisse pour marcher.'], ['La cage thoracique', 1, 'Protège le cœur et les poumons.'], ['La colonne vertébrale', 0, 'Charpente centrale du dos.'], ['Le bassin', 0, 'Soutient le tronc.']] }),
    J('Nombre d’os', 'Combien d’os compte le corps humain adulte ?', 'Environ 206 os.'),
    J('L’articulation', 'Comment s’appelle l’endroit où deux os se rejoignent pour plier ?', 'Une articulation (ex. coude, genou).'));

  aug('Q5.2', V('barm', 'Le bras : flexion et extension des muscles', { segs: [['Biceps contracté', 12, false], ['Triceps relâché', 12, false]], total: 'Mouvement de flexion', steps: ['1. Le cerveau envoie l’ordre nerveux.', '2. Le biceps se contracte, durcit et tire sur l’os.', '3. L’avant-bras se plie vers l’épaule.'] }),
    J('Biceps durci', 'Que fait le biceps quand tu portes un objet lourd ?', 'Il se contracte, durcit et raccourcit.'),
    J('Le tendon', 'Par quoi le muscle est-il attaché à l’os ?', 'Par un tendon fibreux très résistant.'));

  aug('Q5.3', V('plate', 'Composer une assiette équilibrée'),
    J('Les 5 portions', 'Combien de portions de fruits et légumes recommande-t-on chaque jour ?', 'Au moins 5 portions par jour.'),
    J('Le sommeil du CE2', 'Combien d’heures de sommeil sont nécessaires à un enfant de 8 ans ?', 'Au moins 10 heures par nuit.'));

  /* ---------------------------------------------------------------- Q6 États de l’eau et électricité */
  aug('Q6.1', V('water', 'Les trois états physiques de l’eau'),
    J('La glace', 'À quelle température l’eau se transforme-t-elle en glace ?', 'À 0 °C (solidification).'),
    J('L’eau liquide', 'Quelle est la forme de l’eau liquide dans un verre ?', 'Elle prend la forme du verre et a une surface plane.'));

  aug('Q6.2', V('sort', 'Changements d’état de l’eau', { cats: ['Fusion (solide ➔ liquide)', 'Solidification (liquide ➔ solide)', 'Vaporisation (liquide ➔ gaz)'], items: [['Un glaçon qui fond au soleil', 0, 'Passe de glace à eau liquide.'], ['L’eau du bac qui gèle au congélateur', 1, 'Passe de liquide à glace solide.'], ['L’eau qui bout dans la casserole', 2, 'Passe de liquide à vapeur d’eau.'], ['La neige qui fond au printemps', 0, 'Fusion sous la chaleur.']] }),
    J('La buée', 'De quoi est faite la buée sur un miroir de salle de bain ?', 'De minuscules gouttelettes d’eau liquide condensées.'),
    J('L’évaporation', 'Pourquoi le linge mouillé sèche-t-il au vent ?', 'L’eau s’évapore sous forme de vapeur invisible.'));

  aug('Q6.3', V('circuit', 'Le circuit électrique simple', { mode: 'simple' }),
    J('L’interrupteur fermé', 'Pourquoi l’ampoule s’allume-t-elle quand on ferme l’interrupteur ?', 'Parce que le circuit forme une boucle continue pour le courant.'),
    J('Conducteur ou isolant ?', 'Le cuivre d’un fil électrique est-il conducteur ou isolant ?', 'Conducteur (le plastique autour est isolant pour protéger).'));

})(typeof window !== 'undefined' ? window : globalThis);
