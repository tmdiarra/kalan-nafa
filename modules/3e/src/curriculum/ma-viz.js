/* 3e mathématiques : une illustration interactive adaptée à la dyscalculie et deux défis ludiques pour chacune des 43 séances.
   Loaded after ma1.js and ma2.js. Widgets: modules/cm2/src/viz.js, viz-sc.js (sort, seq), modules/5e/src/viz-5e.js and the
   cycle 4 pack modules/4e/src/viz-c4.js (pyth, pow, trig, dist, move, pyra, ohm, median, thales, func, tree). */
(function (root) {
  'use strict';
  var C = root.KN_CURRICULUM;
  var HELP = {
    frac: 'la fraction se voit (bande partagée), s’écrit et se dit en mots ; simplifier ne change pas la part coloriée.',
    sort: 'un élément à la fois, peu de choix, et l’explication s’affiche après chaque réponse.',
    seq: 'une étape à la fois, avec une image, un titre court et une phrase ; on peut revenir en arrière et écouter.',
    prio: 'une seule opération à la fois, surlignée en couleur, avec la phrase qui explique la règle ; on avance et on recule à son rythme.',
    pow: 'le produit est développé facteur par facteur en couleurs alternées ; l’échelle des puissances montre « × » et « ÷ » à chaque pas.',
    pyth: 'les trois carrés construits sur les côtés sont colorés : l’égalité des aires se voit avant le calcul.',
    dist: 'quatre rectangles colorés, révélés un par un : les produits de l’identité remarquable se voient et se comptent.',
    lit: 'le rectangle découpé en deux couleurs montre le facteur commun : la factorisation se voit avant de s’écrire.',
    balance: 'la balance reste en équilibre si on fait la même chose des deux côtés : la règle de l’équation devient un geste.',
    func: 'le tableau de valeurs et la courbe sont liés : on déplace x avec un gros bouton et le point se déplace sur la courbe.',
    speed: 'la route est graduée heure par heure : distance = vitesse × durée se lit sur le dessin.',
    pct: 'le pourcentage se colorie sur 100 carreaux : on voit la hausse ou la baisse.',
    thales: 'le petit triangle et le grand triangle ont des couleurs différentes ; le rapport s’affiche et reste le même quand on déplace la droite.',
    trig: 'chaque côté a sa couleur (adjacent bleu, opposé rouge, hypoténuse violette) ; on change de rapport d’un bouton et le rapport ne dépend que de l’angle.',
    move: 'la figure bleue et son image rouge sont sur quadrillage ; la transformation est dite en mots.',
    pyra: 'on verse trois fois le contenu de la pyramide dans le prisme : le « ÷ 3 » de la formule se voit.',
    median: 'les valeurs sont rangées d’un geste, la valeur du milieu est colorée en vert : pas de calcul pour trouver la médiane.',
    chart: 'la ligne de la moyenne bouge quand on change une barre : la moyenne devient une « hauteur commune ».',
    tree: 'l’arbre se parcourt chemin par chemin ; les fractions sont écrites sur chaque branche et le produit est calculé pour l’élève.',
    proba: 'on tire vraiment et on compte ; les chances prévues sont écrites en mots.',
    cond: 'le chemin suivi par le programme s’allume en couleur.',
    poly: 'le lutin avance pas à pas ; l’angle de rotation est calculé et expliqué.'
  };
  function find(code) {
    for (var i = 0; i < C.sequences.length; i++) for (var j = 0; j < C.sequences[i].chapters.length; j++) if (C.sequences[i].chapters[j].code === code) return C.sequences[i].chapters[j];
    throw new Error('ma-viz 3e: séance inconnue ' + code);
  }
  function V(k, title, p, help) { return { t: 'viz', k: k, title: title, p: p || {}, help: help || HELP[k] }; }
  function J(title, x, s) { return { t: 'jeu', title: title, x: x, s: s }; }
  function aug(code, viz, j1, j2) {
    var c = find(code);
    viz.id = 'viz-' + code;
    c.blocks.splice(1, 0, viz);
    c.blocks.push(j1, j2);
    c.fiche.viz = viz.title + '. ' + viz.help.charAt(0).toUpperCase() + viz.help.slice(1);
  }

  /* ---------------------------------------------------------------- M1 Arithmétique */
  aug('M1.1', V('sort', 'Premier ou pas ?', { cats: ['Premier', 'Pas premier'], items: [['17', 0, 'Seulement 1 et 17.'], ['21', 1, '21 = 3 × 7.'], ['2', 0, 'Le seul nombre premier pair.'], ['1', 1, 'Un seul diviseur : il n’est pas premier.'], ['51', 1, '51 = 3 × 17 (5 + 1 = 6, divisible par 3).'], ['43', 0, 'Aucun diviseur entre 2 et 6.']] }),
    J('Les jumeaux', 'Deux nombres premiers « jumeaux » ont un écart de 2 (comme 11 et 13). Trouve trois autres paires sous 50.', '3 et 5 ; 5 et 7 ; 17 et 19 ; 29 et 31 ; 41 et 43.'),
    J('Le code secret', 'Mon code est un nombre premier compris entre 90 et 100. Lequel ?', '97 (91 = 7 × 13, 93 = 3 × 31, 99 = 9 × 11).'));
  aug('M1.2', V('seq', 'L’arbre de décomposition de 360', { stages: [['🌳', '360', 'On commence par diviser par 2 : 360 = 2 × 180.'], ['➗', '180', '180 = 2 × 90, puis 90 = 2 × 45.'], ['➗', '45', '45 n’est plus pair : on divise par 3 : 45 = 3 × 15.'], ['➗', '15', '15 = 3 × 5 ; 5 est premier : on s’arrête.'], ['✅', 'Résultat', '360 = 2³ × 3² × 5.']], loop: false }),
    J('Le nombre mystère', 'Je suis 2² × 3 × 7. Qui suis-je ?', '4 × 3 × 7 = 84.'),
    J('Combien de diviseurs ?', '12 = 2² × 3. Liste tous ses diviseurs.', '1, 2, 3, 4, 6, 12 : six diviseurs.'));
  aug('M1.3', V('frac', 'Simplifier sans changer la part', { num: 6, den: 8, max: 1 }),
    J('Les bouquets', 'Avec 48 roses et 36 lys, combien de bouquets identiques au maximum ?', '12 bouquets de 4 roses et 3 lys.'),
    J('Le carrelage', 'Une pièce de 360 cm sur 270 cm est couverte de carreaux carrés identiques, les plus grands possibles. Côté du carreau ?', 'Plus grand diviseur commun de 360 et 270 : 90 cm.'));

  /* ---------------------------------------------------------------- M2 Puissances et racines */
  aug('M2.1', V('pow', 'Multiplier des puissances', { base: 3, n: 4 }),
    J('La règle cachée', 'Écris 2³ × 2⁴ en développant. Combien de facteurs 2 ?', '2 × 2 × 2 × 2 × 2 × 2 × 2 : 7 facteurs, donc 2⁷.'),
    J('Le piège', '3² + 3² = 3⁴ ? Vérifie.', 'Non : 9 + 9 = 18, et 3⁴ = 81. On ne peut pas additionner les exposants d’une somme.'));
  aug('M2.2', V('pow', 'Les puissances de 10', { base: 10, n: -3 }),
    J('L’atome', 'Un atome mesure 10⁻¹⁰ m et son noyau 10⁻¹⁵ m. Combien de fois l’atome est-il plus grand ?', '10⁻¹⁰ ÷ 10⁻¹⁵ = 10⁵ = 100 000 fois.'),
    J('Les étoiles', 'Il y aurait environ 2 × 10¹¹ étoiles dans notre galaxie et 2 × 10¹² galaxies. Nombre d’étoiles ?', '4 × 10²³ étoiles.'));
  aug('M2.3', V('pyth', 'La racine carrée vue comme un côté', { a: 1, b: 1 }),
    J('Le carré', 'Un carré a une aire de 50 cm². Son côté est-il plus proche de 7 ou de 8 cm ?', '√50 ≈ 7,07 : plus proche de 7 cm.'),
    J('L’erreur', '√(16 + 9) = √16 + √9 ?', 'Non : √25 = 5, alors que 4 + 3 = 7.'));

  /* ---------------------------------------------------------------- M3 Calcul littéral */
  aug('M3.1', V('dist', 'Le carré d’une somme', { letter: true, sq: true, b: 3 }),
    J('Le calcul mental', 'Calcule 51² avec (50 + 1)².', '2 500 + 100 + 1 = 2 601.'),
    J('Trouver l’erreur', 'Sam écrit (x + 5)² = x² + 25. Corrige.', '(x + 5)² = x² + 10x + 25 : il manque le double produit 10x.'));
  aug('M3.2', V('dist', 'Produit d’une somme par une différence', { a: 6, b: 2, c: 6, d: 2 }),
    J('Le calcul rapide', 'Calcule 31 × 29.', '(30 + 1)(30 − 1) = 900 − 1 = 899.'),
    J('Le carré qui rétrécit', 'Un carré de côté x devient un rectangle de côtés x + 3 et x − 3. L’aire augmente-t-elle ?', '(x + 3)(x − 3) = x² − 9 : elle diminue de 9.'));
  aug('M3.3', V('lit', 'Le facteur commun', { k: 5, a: 3, b: 2, letter: true }),
    J('Le détective', 'Factorise 4x² − 25.', '(2x + 5)(2x − 5).'),
    J('Le facteur caché', 'Factorise (x + 2)² + (x + 2)(x − 1).', '(x + 2)[(x + 2) + (x − 1)] = (x + 2)(2x + 1).'));
  aug('M3.4', V('seq', 'Démontrer un tour de magie', { stages: [['🎩', 'Le tour', 'Choisis un nombre, ajoute 5, multiplie par 2, enlève 10, divise par 2.'], ['🔢', 'Essai', 'Avec 7 : 12, 24, 14, 7. On retrouve 7 !'], ['✏️', 'Avec n', '2(n + 5) = 2n + 10 ; 2n + 10 − 10 = 2n ; 2n ÷ 2 = n.'], ['✅', 'Conclusion', 'Pour tout nombre n, on retrouve n : c’est démontré.']], loop: false }),
    J('Pair ou impair ?', 'Prouve que la somme de deux nombres impairs est toujours paire.', '(2n + 1) + (2m + 1) = 2(n + m + 1), multiple de 2.'),
    J('Trois consécutifs', 'Prouve que la somme de trois entiers consécutifs est un multiple de 3.', 'n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1).'));

  /* ---------------------------------------------------------------- M4 Équations */
  aug('M4.1', V('balance', 'Équilibrer pour résoudre', { a: 3, b: 4, c: 19, x0: 1 }),
    J('L’âge', 'Dans 12 ans, Ali aura le triple de son âge actuel. Quel âge a-t-il ?', 'x + 12 = 3x ; 12 = 2x ; x = 6 ans.'),
    J('Le périmètre', 'Un triangle a des côtés x, x + 2 et x + 4 ; son périmètre vaut 30. Trouve x.', '3x + 6 = 30 ; x = 8.'));
  aug('M4.2', V('func', 'Où la courbe coupe-t-elle l’axe ?', { a: 1, b: -4, square: true }),
    J('Le produit nul', 'Résous (x − 3)(x + 7) = 0.', 'x = 3 ou x = −7.'),
    J('Le carré', 'Un carré a une aire de 81 cm². Résous x² = 81 et garde la solution qui convient.', 'x = 9 ou x = −9 ; une longueur est positive : 9 cm.'));
  aug('M4.3', V('sort', 'Le sens de l’inégalité', { cats: ['Le sens change', 'Le sens ne change pas'], items: [['On divise par −2', 0, 'Diviser par un négatif change le sens.'], ['On ajoute 5', 1, 'Ajouter ne change pas le sens.'], ['On multiplie par 3', 1, 'Multiplier par un positif garde le sens.'], ['On multiplie par −1', 0, 'Changement de signe : on retourne l’inégalité.'], ['On soustrait 7', 1, 'Soustraire ne change rien.']] }),
    J('Le forfait', 'Forfait : 20 € + 0,10 € par SMS. Budget de 35 €. Combien de SMS au maximum ?', '20 + 0,1x ≤ 35 ; 0,1x ≤ 15 ; x ≤ 150 SMS.'),
    J('La note', 'Kim a 9 et 12. Quelle note minimale au 3e contrôle pour avoir au moins 12 de moyenne ?', '(21 + x) ÷ 3 ≥ 12 ; x ≥ 15.'));
  aug('M4.4', V('balance', 'Vérifier une solution', { a: 5, b: 2, c: 32, x0: 3 }),
    J('Les tarifs', 'Club A : 10 € par séance. Club B : 60 € + 4 € par séance. À partir de combien de séances B est-il moins cher ?', '60 + 4x < 10x ; x > 10 : à partir de 11 séances.'),
    J('Les poules et les lapins', 'Dans une ferme : 20 têtes et 56 pattes (poules et lapins). Combien de lapins ?', 'x lapins : 4x + 2(20 − x) = 56 ; 2x = 16 ; x = 8 lapins (12 poules).'));

  /* ---------------------------------------------------------------- M5 Fonctions */
  aug('M5.1', V('func', 'La machine à fonction', { a: 2, b: -3 }),
    J('Image et antécédent', 'f(x) = 3x − 5. Image de 4 ? Antécédent de 10 ?', 'f(4) = 7 ; 3x − 5 = 10 donne x = 5.'),
    J('Le tableur', 'En A2 il y a x. Quelle formule en B2 pour calculer x² + 1 ?', '=A2^2+1 (ou =A2*A2+1).'));
  aug('M5.2', V('func', 'Lire une courbe', { a: 1, b: -2, square: true }),
    J('Les antécédents', 'Sur la courbe de f(x) = x² − 2, combien d’antécédents a le nombre 2 ? Lesquels ?', 'Deux : 2 et −2 (x² = 4).'),
    J('La température', 'Une courbe montre 5 °C à 6 h, 18 °C à 14 h, 10 °C à 20 h. À quelle heure fait-il le plus chaud parmi ces relevés ?', 'À 14 h (18 °C).'));
  aug('M5.3', V('func', 'La droite qui passe par l’origine', { a: 2, linear: true }),
    J('Le change', '1 € = 18 rands. Écris la fonction linéaire qui donne le prix en rands, puis convertis 25 €.', 'f(x) = 18x ; f(25) = 450 rands.'),
    J('La remise', 'Une remise de 30 % : quelle fonction linéaire ? Prix après remise d’un article de 70 € ?', 'f(x) = 0,7x ; f(70) = 49 €.'));
  aug('M5.4', V('func', 'Pente et ordonnée à l’origine', { a: -1, b: 4 }),
    J('Le taxi', 'Prise en charge 3 €, puis 1,50 € par km. Écris f(x). Prix d’une course de 8 km ?', 'f(x) = 1,5x + 3 ; f(8) = 15 €.'),
    J('Deux points', 'Une droite passe par (0 ; 1) et (2 ; 7). Quelle fonction affine ?', 'b = 1 ; a = (7 − 1) ÷ 2 = 3 : f(x) = 3x + 1.'));

  /* ---------------------------------------------------------------- M6 Grandeurs composées */
  aug('M6.1', V('speed', 'Vitesse, distance, durée', { v: 72, t: 2 }),
    J('Le guépard', 'Un guépard court à 110 km/h. Combien de mètres par seconde (environ) ?', '110 ÷ 3,6 ≈ 30,6 m/s.'),
    J('Le robinet', 'Un robinet qui fuit perd 1 goutte par seconde, soit environ 0,05 mL. Combien de litres par jour ?', '86 400 × 0,05 = 4 320 mL ≈ 4,3 L par jour.'));
  aug('M6.2', V('sort', 'Grandeur produit ou quotient ?', { cats: ['Grandeur produit', 'Grandeur quotient'], items: [['Énergie en kWh', 0, 'Puissance × durée.'], ['Vitesse en km/h', 1, 'Distance ÷ durée.'], ['Débit en L/min', 1, 'Volume ÷ durée.'], ['Aire en m²', 0, 'Longueur × longueur.'], ['Masse volumique en g/cm³', 1, 'Masse ÷ volume.']] }),
    J('La console', 'Une console de 200 W est utilisée 3 h par jour. Énergie en un mois de 30 jours ?', '0,2 × 3 × 30 = 18 kWh.'),
    J('Le chargeur', 'Un téléphone se recharge avec 15 W pendant 2 h. Énergie en Wh ?', '15 × 2 = 30 Wh = 0,03 kWh.'));
  aug('M6.3', V('pct', 'Hausse puis baisse', { total: 100, pct: 10, discount: true }),
    J('Le piège des soldes', 'Un prix baisse de 50 % puis augmente de 50 %. Revient-il au prix de départ ?', 'Non : 0,5 × 1,5 = 0,75, soit une baisse de 25 %.'),
    J('La population', 'Une ville de 20 000 habitants augmente de 5 % par an pendant 2 ans. Population finale ?', '20 000 × 1,05² = 22 050 habitants.'));

  /* ---------------------------------------------------------------- M7 Thalès */
  aug('M7.1', V('thales', 'Le petit et le grand triangle', { k: 0.5, AB: 10, AC: 8 }),
    J('La photocopie', 'Une photo de 10 cm sur 15 cm est agrandie : la longueur devient 21 cm. Nouvelle largeur ?', 'Coefficient 21 ÷ 15 = 1,4 ; largeur 14 cm.'),
    J('Le rapport', 'AM = 2, AB = 8. Quel est le rapport AM/AB ? Et MN si BC = 12 ?', '1/4 ; MN = 12 ÷ 4 = 3.'));
  aug('M7.2', V('thales', 'La configuration papillon', { k: 0.6, AB: 10, AC: 10, papillon: true }),
    J('Le pont', 'Pour mesurer une rivière, Lina obtient le rapport 3/5 entre deux triangles en papillon. Le grand côté mesure 40 m. Petit côté ?', '40 × 3 ÷ 5 = 24 m.'),
    J('L’erreur', 'Tom écrit AM/AB = AC/AN. Corrige.', 'AM/AB = AN/AC : on garde le même ordre (petit triangle / grand triangle).'));
  aug('M7.3', V('thales', 'Parallèles ou pas ?', { k: 0.4, AB: 15, AC: 10 }),
    J('L’étagère', 'Sur un schéma, AM/AB = 0,36 et AN/AC = 0,4. L’étagère est-elle parallèle au sol ?', 'Non : les rapports sont différents (contraposée de Thalès).'),
    J('Construire', 'Sur [AB] de 10 cm, place M avec AM = 4. Où placer N sur [AC] de 7,5 cm pour que (MN) ∥ (BC) ?', 'AN = 7,5 × 0,4 = 3 cm.'));
  aug('M7.4', V('thales', 'Mesurer l’inaccessible', { k: 0.3, AB: 20, AC: 15 }),
    J('L’arbre', 'Un bâton de 1 m a une ombre de 0,8 m ; l’ombre d’un arbre mesure 6 m. Hauteur de l’arbre ?', '6 ÷ 0,8 = 7,5 m.'),
    J('Le phare', 'Depuis la plage, un bâton de 2 m placé à 3 m de toi cache le sommet d’un phare situé à 90 m. Hauteur du phare (yeux au sol) ?', 'Rapport 90 ÷ 3 = 30 ; hauteur 2 × 30 = 60 m.'));

  /* ---------------------------------------------------------------- M8 Trigonométrie */
  aug('M8.1', V('trig', 'Trois rapports, un seul angle', { ang: 30, hyp: 6, all: true }),
    J('Le moyen mnémotechnique', 'Que signifie SOH CAH TOA ?', 'Sinus = Opposé / Hypoténuse ; Cosinus = Adjacent / Hypoténuse ; Tangente = Opposé / Adjacent.'),
    J('Les valeurs remarquables', 'Avec la calculatrice : sin(30°), cos(60°), tan(45°).', '0,5 ; 0,5 ; 1.'));
  aug('M8.2', V('trig', 'Choisir le bon rapport', { ang: 40, hyp: 8, all: true }),
    J('L’échelle', 'Une échelle de 6 m fait un angle de 75° avec le sol. Hauteur atteinte ?', '6 × sin(75°) ≈ 5,8 m.'),
    J('La pente', 'Une route monte de 12 m sur 100 m à l’horizontale. Angle de la pente ?', 'tan⁻¹(0,12) ≈ 6,8°.'));
  aug('M8.3', V('trig', 'Angle d’élévation', { ang: 35, hyp: 9, all: true }),
    J('Le cerf-volant', 'Le fil fait 30 m et un angle de 50° avec le sol. Hauteur du cerf-volant ?', '30 × sin(50°) ≈ 23 m.'),
    J('Le toit', 'Un toit a une pente de 35° ; la demi-largeur de la maison est 4 m. Hauteur du toit ?', '4 × tan(35°) ≈ 2,8 m.'));

  /* ---------------------------------------------------------------- M9 Transformations */
  aug('M9.1', V('move', 'Faire tourner une figure', { kind: 'rot' }),
    J('L’horloge', 'De combien de degrés tourne la grande aiguille en 20 minutes ?', '360 × 20 ÷ 60 = 120°.'),
    J('La rosace', 'Combien de rotations de 45° pour faire un tour complet ?', '360 ÷ 45 = 8.'));
  aug('M9.2', V('move', 'Agrandir ou réduire depuis un centre', { kind: 'homot', k: 2 }),
    J('Le projecteur', 'Un projecteur agrandit une diapositive de 3 cm en une image de 1,5 m. Rapport ?', '150 ÷ 3 = 50.'),
    J('L’aire', 'Un triangle d’aire 6 cm² subit une homothétie de rapport 3. Aire de l’image ?', '6 × 3² = 54 cm².'));
  aug('M9.3', V('sort', 'Quelle transformation ?', { cats: ['Translation', 'Rotation', 'Homothétie', 'Symétrie axiale'], items: [['Les pales d’une éolienne', 1, 'Elles tournent autour du centre.'], ['Une photo agrandie', 2, 'Même forme, taille multipliée.'], ['Un reflet dans l’eau', 3, 'Effet miroir.'], ['Un escalator', 0, 'Glissement.'], ['Les poupées russes', 2, 'Réductions successives.']] }),
    J('Le logo', 'Un logo est formé de 6 motifs identiques autour d’un centre. Quelle transformation et quel angle ?', 'Rotation de 60° (360 ÷ 6).'),
    J('Vrai ou faux', 'Une homothétie de rapport −1 est une symétrie centrale.', 'Vrai.'));

  /* ---------------------------------------------------------------- M10 Solides */
  aug('M10.1', V('seq', 'De la sphère à la boule', { stages: [['⚽', 'La sphère', 'La surface du ballon : tous les points à la même distance r du centre.'], ['🍊', 'La boule', 'Tout l’intérieur, comme une orange pleine.'], ['📐', 'L’aire', 'Aire de la sphère : 4 × π × r², quatre fois l’aire d’un grand disque.'], ['🧊', 'Le volume', 'Volume de la boule : (4/3) × π × r³.']], loop: false }),
    J('La Terre', 'La Terre a un rayon d’environ 6 400 km. Aire de sa surface (ordre de grandeur) ?', '4 × π × 6 400² ≈ 5,1 × 10⁸ km².'),
    J('Les billes', 'Combien de billes de rayon 1 cm ont le même volume qu’une boule de rayon 3 cm ?', '3³ = 27 billes.'));
  aug('M10.2', V('sort', 'Quelle section ?', { cats: ['Cercle ou disque', 'Rectangle', 'Triangle ou carré'], items: [['Sphère coupée par un plan', 0, 'Toujours un cercle.'], ['Cylindre coupé parallèlement à l’axe', 1, 'Coupe dans la longueur.'], ['Cylindre coupé parallèlement à la base', 0, 'Disque identique à la base.'], ['Pavé coupé parallèlement à une face', 1, 'Rectangle identique à la face.'], ['Pyramide à base carrée, plan parallèle à la base', 2, 'Un carré plus petit.']] }),
    J('L’orange', 'On coupe une orange (sphère de rayon 5 cm) à 3 cm du centre. Rayon de la tranche ?', '√(25 − 9) = 4 cm.'),
    J('Le fromage', 'Une meule cylindrique est coupée en deux par un plan contenant l’axe. Forme de la coupe ?', 'Un rectangle.'));
  aug('M10.3', V('pyra', 'La petite pyramide au sommet', { B: 36, h: 9 }),
    J('La maquette', 'Une maquette de bateau est au 1/100. Le volume de la cale réelle est 400 m³. Volume dans la maquette ?', '400 ÷ 100³ = 0,0004 m³ = 400 cm³.'),
    J('Doubler', 'On double toutes les dimensions d’une boîte. Combien de fois plus de contenance ?', '2³ = 8 fois.'));

  /* ---------------------------------------------------------------- M11 Statistiques */
  aug('M11.1', V('chart', 'Moyenne et effectifs', { cats: [['0 frère', 4], ['1', 9], ['2', 7], ['3', 3], ['4', 2]], max: 10 }),
    J('La moyenne pondérée', 'Notes : 10 (coef 2), 14 (coef 3), 8 (coef 1). Moyenne ?', '(20 + 42 + 8) ÷ 6 = 70 ÷ 6 ≈ 11,7.'),
    J('Les fréquences', 'Sur 40 élèves, 14 viennent à vélo. Fréquence en % ?', '14 ÷ 40 = 0,35 = 35 %.'));
  aug('M11.2', V('median', 'Trouver la médiane', { vals: [14, 9, 18, 11, 16, 12, 15, 10] }),
    J('Les salaires', 'Salaires : 1 600, 1 700, 1 800, 2 000, 9 000 €. Moyenne et médiane ? Laquelle représente le mieux ?', 'Moyenne 3 220 € ; médiane 1 800 €. La médiane (elle n’est pas influencée par 9 000 €).'),
    J('L’étendue', 'Températures : −5, 3, 8, −2, 12 °C. Étendue ?', '12 − (−5) = 17 °C.'));
  aug('M11.3', V('median', 'Comparer deux séries', { vals: [8, 20, 12, 15, 5, 18] }),
    J('Deux joueurs', 'Points marqués. A : 10, 12, 11, 13, 9. B : 2, 20, 18, 5, 10. Même moyenne ? Qui est le plus régulier ?', 'Les deux ont 11 de moyenne ; étendues 4 et 18 : A est plus régulier.'),
    J('Le graphique trompeur', 'Un graphique commence son axe à 95 au lieu de 0. Quel effet ?', 'Il exagère les différences entre les barres.'));

  /* ---------------------------------------------------------------- M12 Probabilités */
  aug('M12.1', V('proba', 'Fréquence et probabilité', { dice: true }),
    J('Le jeu de cartes', 'Dans un jeu de 52 cartes, probabilité de tirer un cœur ? un roi ? le roi de cœur ?', '13/52 = 1/4 ; 4/52 = 1/13 ; 1/52.'),
    J('Le contraire', 'La probabilité qu’il pleuve demain est 0,35. Probabilité qu’il ne pleuve pas ?', '1 − 0,35 = 0,65.'));
  aug('M12.2', V('tree', 'L’arbre à deux tirages', { r: 3, n: 5 }),
    J('Deux pièces', 'On lance deux pièces. Probabilité d’obtenir exactement un pile ?', 'PF ou FP : 1/4 + 1/4 = 1/2.'),
    J('Sans remise', 'Urne : 2 rouges, 2 bleues. Deux tirages sans remise. P(deux rouges) ?', '2/4 × 1/3 = 2/12 = 1/6.'));
  aug('M12.3', V('tree', 'Avec ou sans remise ?', { r: 4, n: 6, rep: false }),
    J('La loi des grands nombres', 'Sur 10 000 lancers d’un dé, combien de 6 environ ?', 'Environ 10 000 ÷ 6 ≈ 1 667.'),
    J('Le jeu équitable', 'On gagne si la somme de deux dés vaut 7 ou 11. Probabilité de gagner ?', '6/36 + 2/36 = 8/36 = 2/9.'));

  /* ---------------------------------------------------------------- M13 Algorithmique */
  aug('M13.1', V('seq', 'Suivre une variable dans une boucle', { stages: [['0️⃣', 'Départ', 'S ← 0.'], ['1️⃣', 'Tour 1', 'n = 1 : S = 0 + 1 = 1.'], ['2️⃣', 'Tour 2', 'n = 2 : S = 1 + 2 = 3.'], ['3️⃣', 'Tour 3', 'n = 3 : S = 3 + 3 = 6.'], ['4️⃣', 'Tour 4', 'n = 4 : S = 6 + 4 = 10. La boucle s’arrête : le programme affiche 10.']], loop: false }),
    J('La somme de Gauss', 'Que vaut 1 + 2 + … + 100 ?', '100 × 101 ÷ 2 = 5 050.'),
    J('Le doublement', 'x ← 1 ; répéter 10 fois : x ← 2x. Valeur finale ?', '2¹⁰ = 1 024.'));
  aug('M13.2', V('cond', 'Plus grand ou plus petit ?', { n: 42, th: 50, labels: ['« Plus petit ! »', '« Plus grand ! »'] }),
    J('La stratégie', 'Nombre mystère entre 1 et 100 : combien d’essais au plus si l’on coupe toujours en deux ?', '7 essais (2⁷ = 128 ≥ 100).'),
    J('Le test', 'Écris la condition « n est un multiple de 5 ».', 'Si le reste de la division de n par 5 vaut 0.'));
  aug('M13.3', V('poly', 'Le bloc polygone(n, c)', { n: 8 }),
    J('L’étoile', 'Pourquoi le lutin tourne-t-il de 144° pour tracer une étoile à 5 branches ?', '5 × 144 = 720 : il fait deux tours complets en passant par chaque pointe.'),
    J('Le cercle', 'Comment approcher un cercle avec le bloc polygone ?', 'Avec beaucoup de côtés : polygone(360, 1) tourne de 1° à chaque pas.'));
})(typeof window !== 'undefined' ? window : globalThis);
