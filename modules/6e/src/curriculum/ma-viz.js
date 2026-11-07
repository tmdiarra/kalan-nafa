/* 6e mathématiques : illustrations interactives et défis ludiques pour M1 à M8 (32 séances). */
(function (root) {
  'use strict';
  var C = root.KN_CURRICULUM;
  var HELP = {
    place: 'Le tableau de numération sépare clairement les tranches de 3 chiffres pour lire sans confusion.',
    line: 'La droite graduée visualise l’ordre et les écarts entre les nombres par déplacement continu.',
    hundred: 'Les carrés et bandes unités visualisent concrètement les groupements par dix et par cent.',
    grid100: 'La grille de 100 carreaux montre les dixièmes (bandes entières) et les centièmes (petits carreaux).',
    frac: 'La fraction se voit sous forme de bande partagée : on saisit la part sans calcul mental abstrait.',
    share: 'Le partage équitable montre la répartition des objets et le reste éventuel.',
    prio: 'Chaque étape de calcul est détaillée séparément avec surlignage de l’opération en cours.',
    euclid: 'La division euclidienne montre le dividende, le diviseur, le quotient et le reste avec vérification de r < b.',
    prop: 'Le tableau interactif montre que l’on multiplie chaque colonne par le même coefficient.',
    pct: 'Le carré de 100 carreaux colorie directement le pourcentage choisi.',
    recipe: 'La recette adapte automatiquement les proportions selon le nombre de personnes.',
    units: 'Le tableau de conversion déplace la virgule tout en maintenant les chiffres à leur place.',
    area: 'Le quadrillage permet de compter les carreaux d’aire avant d’appliquer la formule.',
    volume: 'L’empilement de cubes unité permet de comprendre la formule L × l × h sans abstraction.',
    draw: 'Le tracé pas à pas montre l’usage combiné de la règle, de l’équerre et du compas.',
    sym: 'Le pliage le long de l’axe montre immédiatement la superposition exacte des deux figures.',
    poly: 'Le polygone affiche la mesure de ses côtés et de ses angles avec mise en couleur.',
    clock: 'L’horloge à deux aiguilles permet de visualiser le saut d’heures et les minutes écoulées.',
    rel: 'Comparaison des nombres sur la droite graduée.'
  };

  function find(code) {
    for (var i = 0; i < C.sequences.length; i++) {
      for (var j = 0; j < C.sequences[i].chapters.length; j++) {
        if (C.sequences[i].chapters[j].code === code) return C.sequences[i].chapters[j];
      }
    }
    throw new Error('ma-viz 6e: séance inconnue ' + code);
  }

  function V(k, title, p, help) {
    return { t: 'viz', k: k, title: title, p: p || {}, help: help || HELP[k] || 'Illustration interactive avec manipulations pas à pas.' };
  }

  function J(title, x, s) {
    return { t: 'jeu', title: title, x: x, s: s };
  }

  function aug(code, viz, j1, j2) {
    var c = find(code);
    viz.id = 'viz-' + code;
    c.blocks.splice(1, 0, viz);
    c.blocks.push(j1, j2);
    c.fiche.viz = viz.title + '. ' + viz.help;
  }

  /* ---------------- M1 Nombres entiers ---------------- */
  aug('M1.1', V('place', 'Le tableau des millions et milliards', { n: 12500000, cols: 9 }),
    J('Le jeu des planètes', 'La Terre est à 149 600 000 km du Soleil. Écris ce nombre en toutes lettres.', 'Cent quarante-neuf millions six cent mille kilomètres.'),
    J('L’intrus des grands nombres', 'Parmi 10 000 000, 9 999 999 et 10 000 001, quel est le plus petit ?', '9 999 999 (il ne compte que 7 chiffres contre 8 pour les deux autres).'));

  aug('M1.2', V('hundred', 'Dizaines et centaines en réserve', { total: 4500 }),
    J('Le trésor du pirate', 'Un pirate a 34 sacs de 100 pièces d’or et 5 pièces isolées. Combien de pièces en tout ?', '3 405 pièces d’or (34 × 100 + 5).'),
    J('Combien de milliers ?', 'Combien de milliers complets y a-t-il dans 847 200 ?', 'Il y a 847 milliers complets (le chiffre est 7, le nombre de milliers est 847).'));

  aug('M1.3', V('prio', 'Décomposition pas à pas', { steps: [['(5 × 1 000 000) + (4 × 10 000) + 200', 'On calcule d’abord les millions : 5 000 000.'], ['5 000 000 + 40 000 + 200', 'On additionne les dizaines de mille.'], ['5 040 200', 'Résultat recomposé avec les zéros aux rangs vides.']] }),
    J('La machine à remonter', 'Recompose le nombre : (7 × 100 000) + (8 × 1 000) + 4.', '708 004.'),
    J('Quel rang manque ?', 'Dans (9 × 1 000 000) + (3 × 100), quels rangs ont un zéro ?', 'Les centaines de mille, les dizaines de mille, les milliers, les dizaines et les unités.'));

  aug('M1.4', V('line', 'La droite des grands nombres', { min: 1000000, max: 5000000, ticks: 20, step: 200000, big: 5, value: 2600000, label: 5 }),
    J('Qui est le voisin ?', 'Quel est le million qui précède immédiatement 14 300 000 ? Et celui qui le suit ?', '14 000 000 et 15 000 000.'),
    J('La course aux nombres', 'Place 3 200 000, 3 099 000 et 3 201 000 dans l’ordre croissant.', '3 099 000 < 3 200 000 < 3 201 000.'));

  /* ---------------- M2 Nombres décimaux ---------------- */
  aug('M2.1', V('grid100', 'Dixièmes et centièmes en couleur', { filled: 35 }),
    J('Le détective des centièmes', 'Dans 4,07 quel est le chiffre des dixièmes ? Et celui des centièmes ?', 'Dixièmes : 0 ; centièmes : 7.'),
    J('La monnaie exacte', 'Comment écrire 3 euros et 5 centimes en nombre décimal d’euros ?', '3,05 € (et non 3,5 € qui vaut 3 euros et 50 centimes !).'));

  aug('M2.2', V('frac', 'De la fraction au nombre à virgule', { num: 45, den: 100 }),
    J('Le transformeur', 'Transforme 7/10 en nombre à virgule, puis 125/100.', '7/10 = 0,7 et 125/100 = 1,25.'),
    J('La décomposition éclair', 'Écris 4,82 sous la forme entier + dixièmes + centièmes.', '4 + 8/10 + 2/100 (ou 4 + 82/100).'));

  aug('M2.3', V('line', 'Zoom sur la droite graduée', { min: 3, max: 4, ticks: 10, step: 0.1, big: 1, value: 3.4, label: 1 }),
    J('L’abscisse mystère', 'Sur un axe partagé en dixièmes, quel point est exactement au milieu de 5,4 et 5,6 ?', '5,5.'),
    J('La loupe', 'Entre 7,2 et 7,3, quel nombre a pour chiffre des centièmes 5 ?', '7,25.'));

  aug('M2.4', V('rel', 'Le duel des décimaux', { a: 3.2, b: 3.125, mode: 'cmp' }),
    J('Le piège de la taille', 'Léo dit : « 4,128 est plus grand que 4,3 car 128 est plus grand que 3 ». A-t-il raison ?', 'Non ! 4,3 = 4,300, et 3 dixièmes est supérieur à 1 dixième.'),
    J('Trouve l’intrus', 'Parmi 6,2 ; 6,19 ; 6,099 et 6,201, quel est le plus grand ?', '6,201.'));

  /* ---------------- M3 Opérations décimales ---------------- */
  aug('M3.1', V('prio', 'L’ordre de grandeur avant tout', { steps: [['«29,7» + 70,4', 'On arrondit chaque terme à l’entier le plus proche : 30 + 70.'], ['30 + 70', 'On additionne mentalement.'], ['100', 'L’estimation est 100 (valeur exacte : 100,1).']] }),
    J('La caisse rapide', 'Tu achètes un jeu à 19,80 € et une BD à 9,10 €. As-tu assez avec un billet de 30 € ?', 'Oui, environ 20 + 9 = 29 € (le coût exact est 28,90 €).'),
    J('Le compte est rond', 'Combien faut-il ajouter à 14,3 pour atteindre 15 ?', '0,7 (car 3 dixièmes + 7 dixièmes = 1 unité).'));

  aug('M3.2', V('prio', 'La virgule bien alignée', { steps: [['14,50 + «8,75»', 'On place les virgules l’une sous l’autre.'], ['Somme centièmes : 0 + 5 = 5', 'Somme dixièmes : 5 + 7 = 12 (on pose 2 et on retient 1).'], ['23,25', 'Résultat avec virgule au même endroit.']] }),
    J('Le piège du zéro', 'Calcule 20 − 4,3 en posant bien l’opération.', '20,0 − 4,3 = 15,7.'),
    J('Le ticket de caisse', 'Un melon à 2,80 € et 1 kg de pêches à 3,45 €. Combien paie-t-on ?', '2,80 + 3,45 = 6,25 €.'));

  aug('M3.3', V('prio', 'Multiplication décimale', { steps: [['«3,2 × 1,5»', 'On multiplie sans virgule : 32 × 15 = 480.'], ['Comptage décimales : 1 + 1 = 2', 'Il faut 2 chiffres après la virgule au produit final.'], ['4,80 = 4,8', 'Placement de la virgule : 4,80 = 4,8.']] }),
    J('Combien de décimales ?', 'Combien de chiffres après la virgule aura le produit 12,345 × 6,7 ?', '4 chiffres après la virgule (3 + 1 = 4).'),
    J('Le plein d’essence', '30 litres d’essence à 1,80 € le litre. Combien cela coûte-t-il ?', '30 × 1,80 = 54 €.'));

  aug('M3.4', V('place', 'Glissière de virgule ×10, ×100', { n: 3.45, dec: 2, shift: true }),
    J('La calculatrice magique', 'Donne instantanément le résultat de 0,07 × 100 et 4,5 ÷ 10.', '0,07 × 100 = 7 et 4,5 ÷ 10 = 0,45.'),
    J('Le saut de puce', 'De combien de rangs se déplace la virgule dans 12,5 ÷ 1 000 ? Vers quel côté ?', 'De 3 rangs vers la gauche : 0,0125.'));

  /* ---------------- M4 Divisions et divisibilité ---------------- */
  aug('M4.1', V('euclid', 'La division euclidienne en action', { a: 154, b: 6 }),
    J('Les boîtes d’œufs', 'On a 85 œufs à ranger par boîtes de 6. Combien de boîtes pleines et combien d’œufs restants ?', '14 boîtes pleines (14 × 6 = 84) et 1 œuf restant.'),
    J('L’égalité magique', 'Si le diviseur est 7, le quotient 12 et le reste 4, quel est le dividende ?', 'Dividende = (7 × 12) + 4 = 84 + 4 = 88.'));

  aug('M4.2', V('share', 'Le détective de divisibilité', { n: 18, d: 3 }),
    J('Divisible par 9 ?', 'Le nombre 4 572 est-il divisible par 9 ?', 'Oui car 4 + 5 + 7 + 2 = 18 (multiple de 9).'),
    J('Le chiffre mystère', 'Trouve le chiffre manquant dans 5_2 pour qu’il soit divisible par 3.', '2 (522), 5 (552) ou 8 (582) car la somme doit être divisible par 3.'));

  aug('M4.3', V('prio', 'La division décimale pas à pas', { steps: [['«27 ÷ 4»', 'Partie entière : 27 = 4 × 6 + 3 (on pose 6).'], ['Abaissement dixièmes', 'On place la virgule au quotient : dans 30 il va 7 fois (reste 2).'], ['6,75', 'Reste nul : résultat exact 6,75.']] }),
    J('Le partage d’argent', 'Partage 50 € équitablement entre 4 personnes.', '50 ÷ 4 = 12,50 € chacun.'),
    J('La virgule au quotient', 'Pourquoi met-on une virgule au quotient après le 6 dans 27 ÷ 4 ?', 'Parce qu’on commence à diviser les dixièmes.'));

  aug('M4.4', V('line', 'Arrondir au plus près', { min: 3, max: 4, ticks: 10, step: 0.1, big: 1, value: 3.3, label: 1 }),
    J('Le compte d’épicier', 'La calculatrice donne 7 ÷ 3 = 2,333333... Quel est l’arrondi au centième ?', '2,33 (car le millième est 3 < 5).'),
    J('Arrondi par excès', 'Quel est l’arrondi au dixième par excès de 14,21 ?', '14,3 (la valeur supérieure au dixième).'));

  /* ---------------- M5 Fractions et quotients ---------------- */
  aug('M5.1', V('frac', 'Bande fractionnée interactive', { num: 3, den: 5 }),
    J('La pizza du chef', 'Une pizza a été coupée en 8 parts. Il en reste 3. Quelle fraction a été mangée ?', '5/8 de la pizza.'),
    J('Plus grand que 1 ?', 'Parmi 4/5, 7/7 et 9/8, laquelle est strictement supérieure à 1 ?', '9/8 (le numérateur est plus grand que le dénominateur).'));

  aug('M5.2', V('frac', 'La fraction quotient', { num: 7, den: 3 }),
    J('Le nombre exact', 'Quel nombre multiplié par 5 donne exactement 11 ?', 'La fraction 11/5 (ou 2,2 en décimal).'),
    J('Entier caché', 'La fraction 42/7 est-elle un nombre entier ?', 'Oui, 42 ÷ 7 = 6 exactement.'));

  aug('M5.3', V('prio', 'Fraction d’une quantité', { steps: [['«3/4 de 28»', 'Étape 1 : on calcule le quart (28 ÷ 4 = 7).'], ['«7 × 3»', 'Étape 2 : on prend 3 parts de 7.'], ['21', 'Les 3/4 de 28 valent 21.']] }),
    J('Les chocolats', 'Dans une boîte de 30 chocolats, Léo mange les 2/5. Combien en a-t-il mangé ?', '30 ÷ 5 = 6, puis 6 × 2 = 12 chocolats.'),
    J('La durée du match', 'Combien de minutes durent les 3/4 d’une heure de 60 minutes ?', '45 minutes.'));

  aug('M5.4', V('frac', 'Fractions équivalentes', { num: 2, den: 3 }),
    J('La simplification éclair', 'Simplifie au maximum la fraction 16/24.', '2/3 (en divisant haut et bas par 8).'),
    J('Le puzzle égal', 'Trouve le numérateur manquant : 5/6 = ... / 30.', '25 (on a multiplié par 5 en bas, donc 5 × 5 = 25 en haut).'));

  /* ---------------- M6 Proportionnalité et pourcentages ---------------- */
  aug('M6.1', V('prop', 'Le tableau proportionnel', { a: 'Nombre d’articles', b: 'Prix en €', k: 2.5, n: 3, unit: '€' }),
    J('Vrai ou faux ?', 'La taille d’un enfant est proportionnelle à son âge.', 'Faux ! Sinon un adulte de 40 ans mesurerait 4 fois plus qu’à 10 ans.'),
    J('Le prix des stylos', '3 stylos coûtent 4,50 €. Combien coûtent 6 stylos identiques ?', '9 € (deux fois plus).'));

  aug('M6.2', V('recipe', 'La recette adaptable', { base: 4, items: [['Farine (g)', 200], ['Sucre (g)', 100], ['Œufs', 4], ['Lait (cL)', 50]] }),
    J('Le passage par l’unité', 'Si 5 classeurs coûtent 15 €, combien coûtent 7 classeurs ?', '1 classeur coûte 15 ÷ 5 = 3 €, donc 7 coûtent 7 × 3 = 21 €.'),
    J('L’essence du scooter', 'Un scooter consomme 3 litres pour 100 km. Combien pour 300 km ?', '9 litres (3 × 3).'));

  aug('M6.3', V('pct', 'Le carré des pourcentages', { pct: 25, total: 100 }),
    J('Le pull en soldes', 'Un pull à 50 € est soldé à -20 %. Quel est le montant de la réduction ?', '10 € (10 % = 5 €, donc 20 % = 10 € ; il coûte 40 €).'),
    J('La moitié et le quart', 'Quel pourcentage représente la moitié ? Et le quart ?', '50 % pour la moitié, 25 % pour le quart.'));

  aug('M6.4', V('prop', 'L’échelle de la carte', { a: 'Distance sur plan (cm)', b: 'Distance réelle (m)', k: 250, n: 4, unit: 'm' }),
    J('La randonnée', 'Sur une carte à l’échelle 1/25 000, deux villages sont distants de 4 cm. Quelle est la distance réelle ?', '4 × 25 000 cm = 100 000 cm = 1 000 m = 1 km.'),
    J('Le plan de la chambre', 'Sur un plan au 1/50, un mur de 4 m (400 cm) est représenté par combien de cm ?', '400 ÷ 50 = 8 cm.'));

  /* ---------------- M7 Grandeurs et mesures ---------------- */
  aug('M7.1', V('draw', 'Le tour du polygone', { cells: [[1, 1], [1, 2], [2, 1], [2, 2], [3, 1], [3, 2]], w: 8, h: 6 }),
    J('Le rectangle de jardin', 'Un jardin rectangulaire mesure 20 m de long sur 15 m de large. Quelle longueur de clôture faut-il ?', '2 × (20 + 15) = 70 mètres.'),
    J('Le carré magique', 'Un terrain carré a un périmètre de 48 m. Combien mesure son côté ?', '48 ÷ 4 = 12 mètres.'));

  aug('M7.2', V('area', 'L’aire en carreaux d’un centimètre carré', { L: 6, l: 4 }),
    J('Aire du salon', 'Quelle est l’aire d’une pièce de 6 m de long sur 4 m de large ?', '6 × 4 = 24 m² (mètres carrés).'),
    J('Le demi-rectangle', 'Un triangle rectangle a des côtés de 6 cm et 5 cm pour son angle droit. Quelle est son aire ?', '(6 × 5) ÷ 2 = 15 cm².'));

  aug('M7.3', V('units', 'Tableau des unités de longueur', { kind: 'length', value: 450, unit: 'm' }),
    J('Le piège des zéros', 'Combien y a-t-il de dm dans 3 m ?', '30 dm (on multiplie par 10).'),
    J('Le kilomètre', 'Combien de mètres y a-t-il dans 2,5 kilomètres ?', '2 500 mètres.'));

  aug('M7.4', V('volume', 'Remplir le pavé droit de cubes', { L: 4, l: 3, h: 2, unit: 'cm' }),
    J('L’aquarium', 'Un aquarium mesure 50 cm de long, 30 cm de large et 20 cm de haut. Quel est son volume en litres ?', '50 × 30 × 20 = 30 000 cm³ = 30 dm³ = 30 litres.'),
    J('L’heure du train', 'Le train part à 15 h 40 et roule pendant 1 h 35. À quelle heure arrive-t-il ?', '15 h 40 + 1 h 35 = 16 h 75 = 17 h 15.'));

  /* ---------------- M8 Géométrie plane et espace ---------------- */
  aug('M8.1', V('draw', 'Règle et équerre : parallèles et perpendiculaires', { cells: [[1, 1], [2, 1], [3, 1], [1, 2], [1, 3]], w: 8, h: 6 }),
    J('Le code secret', 'Que signifie le petit carré tracé au croisement de deux droites ?', 'Qu’elles forment un angle droit de 90° (droites perpendiculaires).'),
    J('Les rails de train', 'Deux droites qui ne se coupent jamais sont...', 'Parallèles.'));

  aug('M8.2', V('poly', 'Le triangle au compas', { n: 3 }),
    J('Le diamètre géant', 'Le rayon d’une roue de vélo est de 30 cm. Quel est son diamètre ?', '60 cm (le double du rayon).'),
    J('L’isocèle', 'Un triangle a deux côtés de 5 cm et un côté de 7 cm. Comment s’appelle-t-il ?', 'Un triangle isocèle.'));

  aug('M8.3', V('sym', 'La symétrie par pliage', { cells: ['0,1', '1,1', '2,1', '1,2'], rows: 6, half: 5 }),
    J('Le miroir', 'Le symétrique d’un segment de 8 cm mesure...', '8 cm (la symétrie axiale conserve les longueurs).'),
    J('La médiatrice', 'Comment s’appelle la droite qui coupe un segment perpendiculairement en son milieu ?', 'La médiatrice du segment.'));

  aug('M8.4', V('net', 'Les patrons du cube', {}),
    J('Les arêtes du cube', 'Combien d’arêtes possède un cube ?', '12 arêtes de même longueur.'),
    J('Le patron impossible', 'Combien de faces carrées doit obligatoirement comporter le patron d’un cube ?', 'Exactement 6 faces.'));

})(typeof window !== 'undefined' ? window : globalThis);
