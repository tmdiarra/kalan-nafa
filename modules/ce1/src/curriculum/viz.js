/* CE1 : une illustration interactive et deux défis ludiques pour chacune des 35 séances de mathématiques et des 16 séances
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
    units: 'le tableau de conversion place chaque chiffre dans sa colonne : la virgule se déplace, les chiffres restent.',
    clock: 'les aiguilles se déplacent avec de gros boutons ; l’heure est écrite en chiffres et en mots.',
    sym: 'on colorie les carreaux un par un ; l’image de l’autre côté de l’axe apparaît pour vérifier.',
    axes: 'on teste le pliage de chaque figure ; l’axe trouvé est tracé.',
    draw: 'on trace sur le quadrillage en touchant les points ; la figure est nommée quand elle est juste.',
    chart: 'les barres se lisent en nombres ; on change une barre et on voit l’effet.',
    barm: 'le schéma en barre montre le problème avant les nombres ; chaque étape est révélée seulement quand l’élève le demande.',
    sort: 'un élément à la fois, peu de choix, et l’explication s’affiche après chaque réponse.',
    seq: 'une étape à la fois, avec une image, un titre court et une phrase ; on peut revenir en arrière et écouter.',
    water: 'on chauffe ou on refroidit minute par minute avec un gros bouton ; l’état de l’eau est dit en mots.',
    chain: 'l’élève construit la chaîne en touchant les images ; chaque flèche fausse est expliquée.',
    plate: 'les familles d’aliments sont comptées pour l’élève ; ce qui manque est écrit.',
    day: 'la journée est dessinée comme une barre de 24 h ; chaque repère santé est écrit en clair.',
    circuit: 'on manipule le circuit sans danger ; la lampe s’allume ou non, et la phrase explique pourquoi.',
    timeline: 'une échelle familière rend les durées compréhensibles.'
  };
  function find(code) {
    for (var i = 0; i < C.sequences.length; i++) for (var j = 0; j < C.sequences[i].chapters.length; j++) if (C.sequences[i].chapters[j].code === code) return C.sequences[i].chapters[j];
    throw new Error('viz ce1: séance inconnue ' + code);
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

  /* ---------------------------------------------------------------- M1 Nombres jusqu’à 1 000 */
  aug('M1.1', V('blocks', 'Faire des paquets de dix', { a: 136, b: 47, op: '+' }),
    J('Le trésor du pirate', 'Le pirate a 2 coffres de 100 pièces, 4 sacs de 10 pièces et 6 pièces seules. Combien de pièces ?', '200 + 40 + 6 = 246 pièces.'),
    J('Les œufs', 'On range 53 œufs par boîtes de 10. Combien de boîtes pleines ? Combien d’œufs seuls ?', '5 boîtes pleines et 3 œufs seuls.'));
  aug('M1.2', V('place', 'Le tableau de numération en couleurs', { n: 472 }),
    J('Le nombre mystère', 'J’ai 6 centaines, 0 dizaine et 8 unités. Qui suis-je ?', '608.'),
    J('Le plus grand', 'Avec les chiffres 3, 7 et 1, écris le plus grand nombre possible, puis le plus petit.', '731 et 137.'));
  aug('M1.3', V('place', 'Le nombre en lettres', { n: 380 }),
    J('La dictée de nombres', 'Écris en chiffres : deux-cent-sept ; quatre-vingt-dix-neuf.', '207 ; 99.'),
    J('Le chèque', 'Sur un chèque, papa écrit « cent-soixante-quinze euros ». Écris le nombre.', '175 €.'));
  aug('M1.4', V('blocks', 'Décomposer avec le matériel', { a: 364, b: 25, op: '+' }),
    J('Les décompositions', 'Trouve deux façons de décomposer 250.', '200 + 50 ; 25 dizaines.'),
    J('Le jeu du banquier', 'Combien de billets de 10 € faut-il pour payer 70 € ?', '7 billets.'));

  /* ---------------------------------------------------------------- M2 Comparer et ranger */
  aug('M2.1', V('line', 'Qui est le plus loin ?', { min: 0, max: 1000, ticks: 10, step: 10, big: 10, value: 430 }),
    J('Le podium', 'Trois enfants ont marqué 345, 354 et 435 points. Qui a gagné ?', 'Celui qui a 435 points.'),
    J('Le signe', 'Écris < ou > : 299 … 301 ; 760 … 706.', '299 < 301 ; 760 > 706.'));
  aug('M2.2', V('line', 'Ranger sur la droite', { min: 0, max: 1000, ticks: 10, step: 50, big: 10, value: 250 }),
    J('La file d’attente', 'Range les tickets 512, 125, 251, 215 du plus petit au plus grand.', '125, 215, 251, 512.'),
    J('Juste avant, juste après', 'Quel nombre vient juste avant 400 ? Juste après 999 ?', '399 ; 1 000.'));
  aug('M2.3', V('line', 'La droite graduée de 100 en 100', { min: 0, max: 1000, ticks: 10, step: 100, big: 10, value: 600 }),
    J('L’encadrement', 'Entre quelles centaines se trouve 482 ?', 'Entre 400 et 500.'),
    J('La route', 'Une route est marquée tous les 100 m. Tu es à 750 m. Quelles bornes vois-tu juste avant et juste après ?', '700 m et 800 m.'));

  /* ---------------------------------------------------------------- M3 Addition */
  aug('M3.1', V('hundred', 'Les doubles et les bonds sur la grille', { k: 2 }),
    J('Les compléments', 'Trouve toutes les paires de nombres qui font 10.', '0 + 10, 1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5.'),
    J('Presque double', 'Calcule 6 + 7 en utilisant 6 + 6.', '6 + 6 = 12, donc 6 + 7 = 13.'));
  aug('M3.2', V('hundred', 'Avancer de 10 sur la grille', { k: 10 }),
    J('Le saut de 10', 'Pars de 34 et ajoute 10 quatre fois. Où arrives-tu ?', '74.'),
    J('Le calcul rapide', 'Calcule 58 + 7 en passant par 60.', '58 + 2 = 60, puis 60 + 5 = 65.'));
  aug('M3.3', V('steps', 'L’addition posée, colonne par colonne', { op: 'add', a: 231, b: 145 }),
    J('Les billes', 'Léo a 123 billes, Sara 254. Combien en tout ?', '377 billes.'),
    J('L’erreur', 'Tom a posé 231 + 45 en mettant le 4 sous le 2. Quel est le problème ?', 'Il faut aligner les unités : 5 sous 1, 4 sous 3. Résultat : 276.'));
  aug('M3.4', V('steps', 'L’addition avec retenue', { op: 'add', a: 258, b: 136 }),
    J('Les livres', 'La bibliothèque a 186 livres et en reçoit 147. Combien en a-t-elle ?', '333 livres.'),
    J('La retenue', 'Dans 47 + 38, que vaut la retenue ?', '7 + 8 = 15 : on écrit 5 et on retient 1 dizaine.'));

  /* ---------------------------------------------------------------- M4 Soustraction */
  aug('M4.1', V('barm', 'Ce qui reste', { total: 'Billes de Léa : 50', segs: [['Données : 18', 18, true], ['Reste : ?', 32, true]], steps: ['Léa avait 50 billes.', 'Elle en donne 18.', 'Il reste 50 − 18.', '50 − 18 = 32 billes.'] }),
    J('L’écart', 'Ali mesure 125 cm et son frère 98 cm. Quelle est la différence ?', '125 − 98 = 27 cm.'),
    J('Il manque', 'Un album a 60 places. Lina a 42 images. Combien en manque-t-il ?', '60 − 42 = 18 images.'));
  aug('M4.2', V('line', 'Compter en avançant', { min: 0, max: 100, ticks: 10, step: 1, big: 10, value: 47 }),
    J('Le complément', 'De 47 à 60, combien faut-il ajouter ?', '3 pour aller à 50, puis 10 : 13.'),
    J('Enlever des dizaines', 'Calcule 93 − 40.', '53.'));
  aug('M4.3', V('steps', 'La soustraction posée, étape par étape', { op: 'sub', a: 352, b: 127 }),
    J('Vérifier', 'Vérifie 352 − 127 = 225 avec une addition.', '225 + 127 = 352 : c’est juste.'),
    J('L’anniversaire', 'Mamie est née en 1956. Quel âge a-t-elle en 2026 ?', '2026 − 1956 = 70 ans.'));
  aug('M4.4', V('barm', 'Le schéma du car', { total: '52 places', segs: [['Occupées : 37', 37, true], ['Libres : ?', 15, true]], steps: ['Le car a 52 places.', '37 sont occupées.', 'Places libres : 52 − 37.', '52 − 37 = 15 places libres.'] }),
    J('Le budget', 'Tom a 125 €. Le vélo coûte 180 €. Combien lui manque-t-il ?', '55 €.'),
    J('Deux étapes', 'Il y a 100 bonbons. Léa en mange 12 et Sam 15. Combien en reste-t-il ?', '100 − 12 − 15 = 73 bonbons.'));

  /* ---------------------------------------------------------------- M5 Multiplication */
  aug('M5.1', V('share', 'Partager en deux pour trouver la moitié', { n: 24, d: 2 }),
    J('Les doubles', 'Double de 30 ? de 45 ?', '60 ; 90.'),
    J('La moitié', 'Moitié de 70 ? de 100 ?', '35 ; 50.'));
  aug('M5.2', V('array', 'La multiplication en rectangle', { r: 3, c: 5 }),
    J('Les chaises', '4 rangées de 6 chaises : combien de chaises ?', '4 × 6 = 24 chaises.'),
    J('Deux façons', 'Un rectangle de 2 rangées de 7 : écris deux multiplications.', '2 × 7 = 14 et 7 × 2 = 14.'));
  aug('M5.3', V('hundred', 'La table de 5 sur la grille', { k: 5 }),
    J('La table de 10', 'Que remarques-tu quand on multiplie par 10 ?', 'On ajoute un zéro à droite : 7 × 10 = 70.'),
    J('Le rythme', 'Les nombres de la table de 5 se terminent par… ?', '0 ou 5.'));
  aug('M5.4', V('array', 'Les boîtes d’œufs', { r: 2, c: 6 }),
    J('Les roues', '6 vélos : combien de roues ?', '6 × 2 = 12 roues.'),
    J('Les mains', 'Combien de doigts ont 7 enfants (deux mains chacun) ?', '7 × 10 = 70 doigts.'));

  /* ---------------------------------------------------------------- M6 Partages */
  aug('M6.1', V('share', 'Distribuer les bonbons', { n: 17, d: 5 }),
    J('Les équipes', '24 élèves font 4 équipes égales. Combien par équipe ?', '6 élèves.'),
    J('Le reste', '20 cartes pour 3 enfants : combien chacun et combien de reste ?', '6 chacun, il en reste 2.'));
  aug('M6.2', V('frac', 'La bande partagée : moitié et quart', { num: 1, den: 4, max: 1 }),
    J('La pizza', 'Une pizza est coupée en 4 parts égales. Tu en manges 2. Quelle fraction as-tu mangée ?', '2/4, c’est-à-dire la moitié.'),
    J('Le plus grand', 'Préfères-tu la moitié ou le quart d’un gâteau si tu as très faim ?', 'La moitié : c’est plus grand.'));
  aug('M6.3', V('sort', 'Quelle opération ?', { cats: ['+', '−', '×', 'partage'], items: [['3 sacs de 8 billes', 2, 'On répète 8 trois fois.'], ['J’avais 30 €, j’en dépense 12', 1, 'On enlève.'], ['15 filles et 13 garçons', 0, 'On réunit.'], ['32 crayons pour 4 enfants', 3, 'Parts égales.']] }),
    J('Le marché', 'Maman achète 3 melons à 2 € et paie avec un billet de 10 €. Combien lui rend-on ?', '3 × 2 = 6 € ; 10 − 6 = 4 €.'),
    J('L’invention', 'Invente un problème qui se résout avec 4 × 5.', 'Par exemple : 4 boîtes de 5 crayons. Combien de crayons ? 20.'));

  /* ---------------------------------------------------------------- M7 Monnaie et mesures */
  aug('M7.1', V('money', 'Payer avec des euros', { price: 37, cur: 'eur' }),
    J('Le moins de pièces', 'Paie 8 € avec le moins de pièces possible.', '5 € + 2 € + 1 € : trois pièces ou billets.'),
    J('Les centimes', 'Combien de centimes dans 2 € ?', '200 centimes.'));
  aug('M7.2', V('money', 'Rendre la monnaie', { price: 13, pay: 20, cur: 'eur' }),
    J('Le marchand', 'Prix 6 €, tu paies avec 10 €. Combien te rend-on ?', '4 €.'),
    J('La boulangerie', 'Une baguette à 1 € et un croissant à 1 €. Tu paies avec 5 €. Monnaie ?', '3 €.'));
  aug('M7.3', V('units', 'Le tableau des longueurs', { kind: 'length', value: 1.5, unit: 'm' }),
    J('La taille', 'Tu mesures 1 m et 25 cm. Combien de cm en tout ?', '125 cm.'),
    J('Estimer', 'Une gomme mesure-t-elle 4 cm ou 4 m ?', '4 cm.'));
  aug('M7.4', V('units', 'Le tableau des masses', { kind: 'mass', value: 2, unit: 'kg' }),
    J('La balance', 'Un melon pèse 1 kg et 200 g. Combien de grammes ?', '1 200 g.'),
    J('Le plus lourd', 'Qu’est-ce qui est le plus lourd : 1 kg de plumes ou 1 kg de cailloux ?', 'Ils pèsent pareil : 1 kg !'));

  /* ---------------------------------------------------------------- M8 Heure et calendrier */
  aug('M8.1', V('clock', 'Lire et régler l’horloge', { h: 3, m: 30, hint: 'Place la grande aiguille sur le 6 : il est … heures et demie.' }),
    J('Le quart d’heure', 'Combien de minutes dans un quart d’heure ?', '15 minutes.'),
    J('Le réveil', 'Le réveil sonne à 7 h. Où sont les aiguilles ?', 'Petite aiguille sur 7, grande sur 12.'));
  aug('M8.2', V('seq', 'Les mois de l’année', { stages: [['❄️', 'Hiver', 'Janvier, février, mars : il fait froid.'], ['🌸', 'Printemps', 'Avril, mai, juin : les fleurs poussent.'], ['☀️', 'Été', 'Juillet, août, septembre : les grandes vacances.'], ['🍂', 'Automne', 'Octobre, novembre, décembre : les feuilles tombent.']], loop: true }),
    J('Les jours', 'Si aujourd’hui c’est mardi, quel jour serons-nous dans 3 jours ?', 'Vendredi.'),
    J('Les mois de 31 jours', 'Avec les bosses de tes poings, trouve les mois de 31 jours.', 'Janvier, mars, mai, juillet, août, octobre, décembre.'));
  aug('M8.3', V('clock', 'Calculer une durée', { h: 14, m: 0, hint: 'Avance jusqu’à 15 h 30 et lis la durée.' }),
    J('Le dessin animé', 'Il commence à 9 h et dure 30 min. À quelle heure finit-il ?', '9 h 30.'),
    J('La nuit', 'Tu te couches à 20 h et te lèves à 7 h. Combien d’heures as-tu dormi ?', '11 heures.'));

  /* ---------------------------------------------------------------- M9 Géométrie */
  aug('M9.1', V('sort', 'Quelle figure ?', { cats: ['Carré', 'Rectangle', 'Triangle', 'Cercle'], items: [['4 côtés égaux et 4 angles droits', 0, 'C’est un carré.'], ['3 côtés', 2, 'C’est un triangle.'], ['Rond, sans côté', 3, 'C’est un cercle.'], ['4 angles droits, côtés égaux deux à deux', 1, 'C’est un rectangle.'], ['Une roue de vélo', 3, 'Elle est ronde.']] }),
    J('Les allumettes', 'Avec 3 allumettes, quelle figure peux-tu faire ? Avec 4 ?', 'Un triangle ; un carré.'),
    J('Le détective', 'Cherche dans la classe deux objets en forme de rectangle.', 'Par exemple : une porte, un cahier, une table.'));
  aug('M9.2', V('draw', 'Construis un rectangle et un carré', { w: 10, h: 7 }),
    J('L’angle droit', 'Combien d’angles droits a une feuille de papier ?', '4.'),
    J('Plier', 'Comment fabriquer un angle droit avec une feuille de papier déchirée ?', 'On la plie en deux, puis encore en deux en faisant coïncider le pli.'));
  aug('M9.3', V('draw', 'Reproduire sur quadrillage', { w: 10, h: 7 }),
    J('La maison', 'Dessine une maison avec un carré et un triangle sur le quadrillage.', 'Un carré pour les murs et un triangle posé dessus pour le toit.'),
    J('Compter les carreaux', 'Un rectangle fait 4 carreaux de long et 2 de large. Combien de carreaux à l’intérieur ?', '8 carreaux.'));
  aug('M9.4', V('sym', 'Le miroir sur quadrillage', { rows: 6, half: 5, cells: ['4,1', '3,1', '3,2', '2,2', '4,3', '1,4'] }),
    J('Les lettres', 'Quelles lettres de ton prénom sont symétriques ?', 'Par exemple A, H, I, M, O, T, U, V, W, X, Y.'),
    J('Le papillon', 'Une aile du papillon a 3 points rouges. Combien de points sur l’autre aile ?', '3, à la même place de l’autre côté de l’axe.'));

  /* ---------------------------------------------------------------- M10 Tableaux */
  aug('M10.1', V('chart', 'Les animaux de la ferme', { cats: [['Poules', 8], ['Vaches', 3], ['Moutons', 6], ['Cochons', 2]], max: 10 }),
    J('La lecture', 'Combien d’animaux en tout à la ferme ?', '8 + 3 + 6 + 2 = 19 animaux.'),
    J('La comparaison', 'Combien de poules de plus que de cochons ?', '8 − 2 = 6.'));
  aug('M10.2', V('chart', 'Le fruit préféré de la classe', { cats: [['Mangue', 8], ['Pomme', 5], ['Banane', 7], ['Orange', 4]], max: 10 }),
    J('Le sondage', 'Combien d’élèves ont voté ?', '8 + 5 + 7 + 4 = 24 élèves.'),
    J('Le classement', 'Range les fruits du plus aimé au moins aimé.', 'Mangue, banane, pomme, orange.'));

  /* ---------------------------------------------------------------- Q1 Le temps */
  aug('Q1.1', V('seq', 'Ma vie sur une frise', { stages: [['👶', 'Naissance', 'Je suis né(e).'], ['🚶', '1 an', 'Je commence à marcher.'], ['🎒', '3 ans', 'J’entre à l’école maternelle.'], ['📖', '6 ans', 'J’entre au CP, j’apprends à lire.'], ['✏️', '7 ans', 'Je suis au CE1.']], loop: false }),
    J('Avant ou après', 'As-tu appris à marcher avant ou après être entré à l’école ?', 'Avant.'),
    J('Ma frise', 'Dessine trois moments de ta vie dans l’ordre.', 'Trois dessins rangés du plus ancien (à gauche) au plus récent (à droite).'));
  aug('Q1.2', V('seq', 'Les générations', { stages: [['👴', 'Grands-parents', 'Nés il y a environ 60 ou 70 ans.'], ['👩', 'Parents', 'Nés il y a environ 30 ou 40 ans.'], ['🧒', 'Moi', 'Né(e) il y a 7 ans.'], ['👶', 'Mon petit frère', 'Né il y a 2 ans : la même génération que moi.']], loop: false }),
    J('Les âges', 'Ta grand-mère a 65 ans, ta maman 38 ans. Quelle différence d’âge ?', '65 − 38 = 27 ans.'),
    J('Qui suis-je ?', 'Je suis la maman de ta maman. Qui suis-je ?', 'Ta grand-mère.'));
  aug('Q1.3', V('sort', 'Autrefois ou aujourd’hui ?', { cats: ['Autrefois', 'Aujourd’hui'], items: [['La plume et l’encrier', 0, 'On écrivait ainsi à l’école de nos arrière-grands-parents.'], ['La tablette', 1, 'Objet récent.'], ['Le lavoir', 0, 'On lavait le linge à la main.'], ['La machine à laver', 1, 'Elle remplace le lavoir.'], ['La lampe à pétrole', 0, 'Avant l’électricité dans toutes les maisons.']] }),
    J('L’enquête', 'Demande à un grand-parent un jeu de son enfance.', 'Par exemple : les osselets, la marelle, les billes.'),
    J('Le téléphone', 'Comment communiquait-on avant le téléphone portable ?', 'Par lettre, avec le téléphone fixe ou en se rendant visite.'));

  /* ---------------------------------------------------------------- Q2 L’espace */
  aug('Q2.1', V('sort', 'Vu d’en haut ou vu de côté ?', { cats: ['Vu d’en haut (plan)', 'Vu de côté (photo)'], items: [['Le dessin de la cour avec des rectangles', 0, 'Un plan montre les lieux vus d’en haut.'], ['La photo de la façade de l’école', 1, 'On voit les murs et les fenêtres.'], ['La carte de la ville', 0, 'Vue d’en haut.'], ['La photo de mes amis', 1, 'Vue de face.']] }),
    J('Le trajet', 'Explique ton trajet de la classe à la cantine avec « à gauche, à droite, tout droit ».', 'Réponse personnelle avec les mots de repérage.'),
    J('Le trésor', 'Sur un quadrillage, le trésor est à 3 cases à droite et 2 cases en haut du départ. Dessine le chemin.', 'Trois flèches vers la droite puis deux vers le haut.'));
  aug('Q2.2', V('sort', 'Que dit la légende ?', { cats: ['Eau', 'Ville', 'Forêt'], items: [['Grande tache bleue', 0, 'La mer ou un lac.'], ['Point rouge', 1, 'Une ville.'], ['Tache verte', 2, 'Une forêt.'], ['Ligne bleue', 0, 'Une rivière.']] }),
    J('Le globe', 'Pourquoi le globe est-il surtout bleu ?', 'Parce que les océans couvrent la plus grande partie de la Terre.'),
    J('Mon adresse', 'Range du plus petit au plus grand : pays, ville, rue, continent.', 'rue, ville, pays, continent.'));
  aug('Q2.3', V('sort', 'Quel paysage ?', { cats: ['Ville', 'Campagne', 'Montagne', 'Littoral'], items: [['Immeubles et embouteillages', 0, 'Paysage urbain.'], ['Champs de blé et tracteur', 1, 'Paysage rural.'], ['Sommets enneigés', 2, 'Montagne.'], ['Plage et phare', 3, 'Bord de mer.'], ['Ferme et vaches', 1, 'Campagne.']] }),
    J('Mes vacances', 'Dans quel paysage aimerais-tu partir en vacances ? Pourquoi ?', 'Réponse personnelle justifiée (par exemple la montagne pour la neige).'),
    J('Le détective', 'Sur une photo, il y a un port et des bateaux. Quel paysage est-ce ?', 'Le littoral (bord de mer).'));

  /* ---------------------------------------------------------------- Q3 Le vivant */
  aug('Q3.1', V('sort', 'Vivant ou non vivant ?', { cats: ['Vivant', 'Non vivant'], items: [['Un chat', 0, 'Il naît, grandit, se nourrit.'], ['Un caillou', 1, 'Il ne grandit pas.'], ['Un arbre', 0, 'Il pousse et fait des graines.'], ['Une voiture', 1, 'Elle bouge mais n’est pas vivante.'], ['Un champignon', 0, 'Il pousse.']] }),
    J('Le piège', 'Le feu bouge et grandit. Est-il vivant ?', 'Non : il ne naît pas, ne se reproduit pas et ne se nourrit pas comme un être vivant.'),
    J('La graine', 'Une graine sèche dans un sachet est-elle vivante ?', 'Oui : si on la plante et l’arrose, elle germe.'));
  aug('Q3.2', V('seq', 'Le cycle de vie du papillon', { stages: [['🥚', 'Œuf', 'Le papillon pond des œufs sur une feuille.'], ['🐛', 'Chenille', 'La chenille sort et mange beaucoup de feuilles.'], ['🫘', 'Chrysalide', 'Elle s’enferme et se transforme.'], ['🦋', 'Papillon', 'Le papillon sort et pondra à son tour.']], loop: true }),
    J('La grenouille', 'Range : grenouille, œuf, têtard.', 'œuf, têtard, grenouille.'),
    J('Le poussin', 'Que sort-il de l’œuf de poule ?', 'Un poussin, qui deviendra une poule ou un coq.'));
  aug('Q3.3', V('seq', 'La germination du haricot', { stages: [['🫘', 'Jour 1', 'Je pose la graine sur du coton mouillé.'], ['💧', 'Jour 3', 'La graine gonfle avec l’eau.'], ['🌱', 'Jour 5', 'Une petite racine sort.'], ['🌿', 'Jour 10', 'La tige et les premières feuilles apparaissent.']], loop: false }),
    J('L’expérience', 'Que se passe-t-il si on ne met pas d’eau ?', 'La graine ne germe pas.'),
    J('La lumière', 'Une plante laissée dans un placard devient jaune. Pourquoi ?', 'Elle manque de lumière.'));
  aug('Q3.4', V('chain', 'Construis une chaîne alimentaire'),
    J('Herbivore ou carnivore ?', 'Le lapin mange des carottes, le renard mange des lapins. Qui est carnivore ?', 'Le renard.'),
    J('L’omnivore', 'Nous mangeons des légumes et de la viande. Sommes-nous herbivores, carnivores ou omnivores ?', 'Omnivores.'));

  /* ---------------------------------------------------------------- Q4 Corps et santé */
  aug('Q4.1', V('sort', 'Quel sens j’utilise ?', { cats: ['Vue', 'Ouïe', 'Odorat', 'Goût', 'Toucher'], items: [['Entendre la sonnerie', 1, 'Avec les oreilles.'], ['Sentir une fleur', 2, 'Avec le nez.'], ['Lire un livre', 0, 'Avec les yeux.'], ['Savoir si c’est sucré', 3, 'Avec la langue.'], ['Sentir que c’est doux', 4, 'Avec la peau.']] }),
    J('Le sac mystère', 'Sans regarder, comment reconnaître une balle dans un sac ?', 'Avec le toucher : elle est ronde.'),
    J('Les animaux', 'Quel sens est très développé chez le chien ?', 'L’odorat.'));
  aug('Q4.2', V('plate', 'Compose un repas équilibré'),
    J('Le goûter', 'Choisis un goûter équilibré : soda et bonbons, ou pain, fruit et lait ?', 'Pain, fruit et lait.'),
    J('L’eau', 'Quelle est la seule boisson indispensable ?', 'L’eau.'));
  aug('Q4.3', V('day', 'Ma journée en bonne santé'),
    J('Le sommeil', 'Tu te couches à 20 h 30 et tu te lèves à 7 h. Combien de temps dors-tu ?', '10 h 30.'),
    J('Les mains', 'Pourquoi se laver les mains avant de manger ?', 'Pour enlever les microbes et ne pas tomber malade.'));

  /* ---------------------------------------------------------------- Q5 Matière et objets */
  aug('Q5.1', V('water', 'Chauffer et refroidir l’eau'),
    J('Le glaçon', 'Comment faire fondre un glaçon plus vite ?', 'Le mettre dans un endroit chaud (au soleil, dans la main).'),
    J('Le bonhomme de neige', 'Pourquoi fond-il au printemps ?', 'Il fait plus chaud : la neige (eau solide) devient liquide.'));
  aug('Q5.2', V('sort', 'De quel matériau ?', { cats: ['Bois', 'Métal', 'Plastique', 'Verre'], items: [['Une clé', 1, 'Dure et brillante : métal.'], ['Une vitre', 3, 'Transparente et cassante : verre.'], ['Un crayon à papier', 0, 'Il est en bois.'], ['Une bouteille d’eau légère', 2, 'Plastique.'], ['Une cuillère', 1, 'Souvent en métal.']] }),
    J('Le recyclage', 'Dans quelle poubelle jette-t-on une bouteille en verre ?', 'Dans le conteneur à verre.'),
    J('L’aimant', 'Un aimant attire-t-il une gomme ? un trombone ?', 'Pas la gomme ; oui le trombone (métal).'));
  aug('Q5.3', V('circuit', 'Le circuit et l’interrupteur', { mode: 'simple' }),
    J('La lampe de poche', 'Que se passe-t-il quand la pile est vide ?', 'La lampe ne s’allume plus.'),
    J('Le danger', 'Peut-on faire l’expérience avec une prise de la maison ?', 'Non, jamais : c’est dangereux ; on utilise seulement une pile.'));
})(typeof window !== 'undefined' ? window : globalThis);
