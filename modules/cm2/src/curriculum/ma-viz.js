/* CM2 mathématiques : une illustration interactive adaptée à la dyscalculie et deux défis ludiques pour chacune des 59 séances.
   Loaded after ma1.js and ma2.js. The illustration is inserted after the first block of the lesson, the games at the end; the
   teacher fiche gets a « Manipulation interactive » line. Widgets are defined in modules/cm2/src/viz.js. */
(function (root) {
  'use strict';
  var C = root.KN_CURRICULUM;
  var HELP = {
    place: 'chaque rang a sa couleur (unités bleu, dizaines rouge, centaines vert) et chaque classe son fond ; le nombre est montré en chiffres, en lettres et à l’oral.',
    line: 'la droite graduée transforme le nombre en position : on avance pas à pas avec de gros boutons, sans calcul à faire de tête.',
    blocks: 'le matériel en base dix rend visibles les échanges « 10 cubes = 1 barre » avant de passer à l’opération posée.',
    array: 'le rectangle découpé montre chaque produit partiel avec une couleur : on ne retient rien de tête.',
    share: 'on voit les paquets et le reste : la division devient un partage concret.',
    hundred: 'les multiples forment des motifs visibles sur la grille ; la table n’est pas à réciter, elle se lit.',
    steps: 'une seule étape à la fois, avec la phrase qui l’explique, la couleur de chaque rang et la table du diviseur affichée.',
    strat: 'la stratégie est décomposée en deux calculs simples, écrits l’un sous l’autre.',
    barm: 'le schéma en barre montre le problème avant les nombres ; chaque étape est révélée seulement quand l’élève le demande.',
    frac: 'la fraction se voit (bande partagée), s’écrit et se dit en mots ; on change le nombre de parts sans rien calculer.',
    grid100: 'la grille de 100 carreaux relie centièmes, nombre décimal et pourcentage sur le même dessin.',
    area: 'on voit la différence entre faire le tour (périmètre, en rouge) et recouvrir (aire, en bleu).',
    draw: 'l’élève construit la figure lui-même ; aire et périmètre sont comptés automatiquement, sans formule.',
    units: 'le tableau de conversion place chaque chiffre dans sa colonne : la virgule se déplace, les chiffres restent.',
    money: 'les billets et pièces en rands rendent les décimaux concrets ; l’écart restant est toujours affiché.',
    prop: 'le tableau et les blocs identiques montrent que l’on ajoute toujours la même quantité.',
    pct: 'le pourcentage se colorie sur 100 carreaux : 25 %, ce sont 25 carreaux sur 100.',
    recipe: 'la ligne « pour 1 personne » sert de relais : on passe toujours par l’unité.',
    sym: 'on compte les carreaux jusqu’à l’axe ; le mode « À toi » montre en rouge seulement les carreaux à corriger.',
    net: 'un assemblage à la fois, avec une explication visuelle après chaque réponse.',
    coord: 'les flèches et le robot remplacent l’abstraction des coordonnées ; le programme s’écrit tout seul.',
    axes: 'les axes apparaissent un par un : l’élève peut d’abord chercher, puis vérifier.',
    volume: 'une couleur par étage : on compte les cubes d’un étage, puis le nombre d’étages.',
    chart: 'la ligne de la moyenne bouge quand on change une barre : la moyenne devient une « hauteur commune ».',
    proba: 'on tire vraiment et on compte ; les chances prévues sont écrites en mots « 3 sur 8 ».',
    speed: 'chaque heure de route est marquée par un point : d = v × t se voit sur la route.',
    angle: 'le type d’angle est nommé en mots et comparé à l’angle droit ; on change l’angle par petits pas.',
    poly: 'le lutin avance pas à pas ; l’angle de rotation est calculé et expliqué.',
    balance: 'la balance penche du côté le plus lourd : on cherche l’équilibre par essais, sans équation écrite.',
    clock: 'les aiguilles bougent par bonds de 1 h, 10 min ou 5 min ; la durée écoulée est toujours affichée.',
    cond: 'le chemin suivi par le programme s’allume en couleur.'
  };
  function find(code) {
    for (var i = 0; i < C.sequences.length; i++) for (var j = 0; j < C.sequences[i].chapters.length; j++) if (C.sequences[i].chapters[j].code === code) return C.sequences[i].chapters[j];
    throw new Error('ma-viz: séance inconnue ' + code);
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

  /* ---------------------------------------------------------------- M1 Grands nombres */
  aug('M1.1', V('place', 'Le tableau de numération en couleurs', { n: 470925316 }),
    J('Le nombre mystère', 'J’ai 7 chiffres. Mon chiffre des millions est 3, mon chiffre des centaines de mille est 4, tous mes autres chiffres sont des 0 sauf celui des unités, qui vaut 9. Qui suis-je ?', '3 400 009 (trois millions quatre cent mille neuf).'),
    J('La course aux zéros', 'Sans compter sur tes doigts : combien de zéros faut-il pour écrire un million ? Et un milliard ?', 'Un million : 6 zéros (1 000 000). Un milliard : 9 zéros (1 000 000 000).'));
  aug('M1.2', V('line', 'Arrondir sur la droite graduée', { min: 3000000, max: 4000000, ticks: 10, step: 10000, big: 10, value: 3480000, mode: 'round', roundTo: 100000 }),
    J('Le juste prix', 'Un vélo coûte entre 4 000 R et 5 000 R. Arrondi au millier, il coûte 5 000 R. Arrondi à la centaine, il coûte 4 600 R. Donne un prix possible.', 'Tout prix de 4 550 R à 4 649 R convient, par exemple 4 600 R ou 4 580 R.'),
    J('Le podium des villes', 'Trois villes imaginaires : Alpha 2 090 000 habitants, Bêta 2 900 000, Gamma 2 099 999. Qui monte sur la première marche ?', 'Bêta (2 900 000) : on compare les centaines de mille, 9 > 0.'));
  aug('M1.3', V('line', 'L’ordre de grandeur sur la droite', { min: 0, max: 2000000, ticks: 20, step: 10000, big: 10, value: 1130000, mode: 'round', roundTo: 100000 }),
    J('Le stade plein', 'Un stade de 94 000 places est plein 12 fois dans l’année. Sans poser l’opération, le total est-il plus proche de 100 000, de 1 000 000 ou de 10 000 000 ?', 'De 1 000 000 : 100 000 × 12 ≈ 1 200 000 (calcul exact : 1 128 000).'),
    J('Le défi des fourmis', 'Une colonie compte 250 000 fourmis. Combien de colonies faut-il pour atteindre un million de fourmis ?', '4 colonies : 250 000 × 4 = 1 000 000.'));
  aug('M1.4', V('place', 'Faire glisser les chiffres : × 10, ÷ 10', { n: 345, shift: true, cols: 6 }),
    J('La machine à multiplier', 'Une machine multiplie par 10 tout ce qu’on lui donne. On y met 708, puis on remet le résultat dans la machine. Qu’obtient-on ?', '70 800 : 708 × 10 = 7 080, puis 7 080 × 10 = 70 800 (c’est × 100).'),
    J('Les paquets de bonbons', '45 000 bonbons sont rangés en sachets de 100. Combien de sachets ?', '450 sachets : 45 000 ÷ 100 = 450.'));
  aug('M1.5', V('place', 'Je construis le nombre de l’évaluation', { n: 3045206 }),
    J('Le cadenas', 'Le code d’un cadenas est un nombre de 4 chiffres tous différents, entre 2 000 et 3 000, multiple de 10, et dont le chiffre des centaines est 9. Trouve un code possible.', 'Par exemple 2 910, 2 940 ou 2 980 : 2, puis 9, puis un chiffre différent, puis 0.'),
    J('Le plus grand nombre', 'Avec les chiffres 3, 0, 7, 0, 5, 2 et 1, utilisés une fois chacun, écris le plus grand nombre possible, puis le plus petit (sans commencer par 0).', 'Le plus grand : 7 532 100. Le plus petit : 1 002 357.'));

  /* ---------------------------------------------------------------- M2 Opérations */
  aug('M2.1', V('array', 'La multiplication en rectangle', { r: 12, c: 23, split: true }),
    J('Le carrelage', 'Une terrasse a 12 rangées de 23 carreaux. Découpe-la en 4 morceaux faciles et trouve le nombre total de carreaux.', '10 × 20 = 200 ; 10 × 3 = 30 ; 2 × 20 = 40 ; 2 × 3 = 6 ; total 276 carreaux.'),
    J('Les œufs', 'Une ferme remplit 36 boîtes de 12 œufs. Combien d’œufs ?', '36 × 12 = 432 œufs (36 × 10 = 360 et 36 × 2 = 72).'));
  aug('M2.2', V('share', 'Faire des paquets : la division', { n: 47, d: 6 }),
    J('Les équipes', '47 enfants forment des équipes de 6. Combien d’équipes complètes ? Combien d’enfants attendent leur tour ?', '7 équipes (42 enfants) et 5 enfants attendent : 47 = 6 × 7 + 5.'),
    J('Le reste impossible', 'Léo divise 50 par 7 et trouve un reste de 8. Pourquoi est-ce impossible ?', 'Le reste doit être plus petit que 7 : avec 8, on pourrait encore faire un paquet. 50 = 7 × 7 + 1.'));
  aug('M2.3', V('hundred', 'Les multiples sur la grille de 100', { k: 3 }),
    J('Le nombre caché', 'Je suis entre 40 et 50. Je suis un multiple de 3 et de 5. Qui suis-je ?', '45 : 4 + 5 = 9 (multiple de 3) et il finit par 5.'),
    J('Les billes', 'Mia a moins de 30 billes. Elle peut les partager en 4 tas égaux, en 6 tas égaux et en 8 tas égaux. Combien en a-t-elle ?', '24 billes (24 est un multiple de 4, de 6 et de 8).'));
  aug('M2.4', V('blocks', 'Additionner avec le matériel en base dix', { a: 358, b: 276, op: '+' }),
    J('Le carré magique', 'Complète : 2 · 7 · 6 sur la première ligne ; 9 · ? · 1 ; 4 · 3 · ?. Chaque ligne fait 15.', 'Deuxième ligne : 5 (9 + 5 + 1 = 15). Troisième : 8 (4 + 3 + 8 = 15). Les colonnes et diagonales font aussi 15 !'),
    J('La monnaie du marchand', 'Un marchand a 1 000 R dans sa caisse. Il rend 637 R. Combien lui reste-t-il ? Calcule en « complétant » : 637 + … = 1 000.', '363 R : 637 + 3 = 640, + 60 = 700, + 300 = 1 000.'));
  aug('M2.5', V('steps', 'La multiplication posée, étape par étape', { op: 'mul', a: 314, b: 205 }),
    J('Le zéro farceur', 'Tom calcule 314 × 205 et trouve 7 850. Sans refaire le calcul, comment sait-on qu’il s’est trompé ?', 'Ordre de grandeur : 300 × 200 = 60 000. 7 850 est bien trop petit : il a oublié de décaler pour le 2 des centaines.'),
    J('Les pages du livre', 'Un livre a 128 pages de 34 lignes. Combien de lignes en tout ?', '128 × 34 = 4 352 lignes.'));
  aug('M2.6', V('steps', 'La division posée avec la table du diviseur', { op: 'div', a: 1836, b: 6 }),
    J('Le zéro oublié', 'Sami calcule 1 836 ÷ 6 et trouve 36. Vérifie avec une multiplication.', '6 × 36 = 216, pas 1 836. Il manque un 0 au quotient : 306 (6 × 306 = 1 836).'),
    J('Le voyage scolaire', 'Un voyage coûte 2 415 R pour 7 élèves, partagé équitablement. Combien paie chacun ?', '2 415 ÷ 7 = 345 R (7 × 345 = 2 415).'));
  aug('M2.7', V('strat', 'Calcul mental : les astuces', { n: 48, k: 5 }),
    J('Le magicien du × 25', 'Le magicien calcule 24 × 25 en une seconde. Comment fait-il ?', '24 × 25 = 24 × 100 ÷ 4 = 2 400 ÷ 4 = 600. Ou : 4 × 25 = 100, et 24 = 6 × 4, donc 600.'),
    J('Le duel du 99', 'Qui va le plus vite : poser 37 × 99, ou calculer 3 700 − 37 ?', 'Le calcul mental : 3 700 − 37 = 3 663.'));
  aug('M2.8', V('barm', 'Le schéma en barre du problème', { total: 'Coût total de la sortie', segs: [['Bus', 3500], ['Entrées : 28 × 45 R', 1260, true]], steps: ['Question cachée : combien coûtent les entrées ? 28 × 45 = <b>1 260 R</b>.', 'Coût total : 3 500 + 1 260 = <b>4 760 R</b>.', 'Part de chaque famille : 4 760 ÷ 28 = <b>170 R</b>.'] }),
    J('La chasse aux questions cachées', 'Au cinéma, une place coûte 75 R et un popcorn 40 R. Une famille de 4 prend 4 places et 3 popcorns, et paie avec 500 R. Quelles sont les questions cachées ? Combien rend-on ?', 'Places : 300 R ; popcorns : 120 R ; total 420 R ; on rend 80 R.'),
    J('Le pique-nique', '3 paquets de 8 sandwichs pour 22 enfants : chacun en mange un. Combien en reste-t-il ?', '3 × 8 = 24 ; 24 − 22 = 2 sandwichs.'));
  aug('M2.9', V('steps', 'Je vérifie une division de l’évaluation', { op: 'div', a: 7254, b: 9 }),
    J('Le compte est bon', 'Avec 2, 5, 10 et 25, en utilisant chaque nombre une fois et +, −, ×, obtiens 100.', '25 × 2 + 10 × 5 = 50 + 50 = 100.'),
    J('Le nombre qui se répète', 'Calcule 37 × 3, 37 × 6, 37 × 9. Que remarques-tu ? Devine 37 × 12.', '111, 222, 333 : 37 × 12 = 444.'));

  /* ---------------------------------------------------------------- M3 Fractions */
  aug('M3.1', V('frac', 'La bande partagée', { num: 3, den: 4, max: 3 }),
    J('La pizza des pirates', 'Une pizza est coupée en 8 parts égales. Le capitaine en mange 3, le perroquet 1. Quelle fraction de la pizza reste-t-il ?', '8 − 3 − 1 = 4 parts : 4/8, c’est la moitié de la pizza.'),
    J('Plus grand que 1 ?', 'Classe sans calculer : 5/4, 3/4, 4/4. Laquelle dépasse une pizza entière ?', '5/4 (une pizza et un quart) ; 4/4 = 1 ; 3/4 < 1.'));
  aug('M3.2', V('frac', 'Comparer deux fractions', { num: 3, den: 8, compare: { num: 5, den: 8 } }),
    J('Le partage des gâteaux', 'Préfères-tu 2/3 d’un gâteau ou 2/5 du même gâteau ? Pourquoi ?', '2/3 : les parts d’un gâteau coupé en 3 sont plus grosses que celles d’un gâteau coupé en 5.'),
    J('Le chemin de fractions', 'Ajoute : 1/6 + 2/6 + 3/6. Combien de gâteaux entiers ?', '6/6 = 1 gâteau entier.'));
  aug('M3.3', V('grid100', 'Les centièmes sur la grille de 100', { cells: 37 }),
    J('La tablette de chocolat', 'Une tablette a 10 carrés. Tu en manges 3. Écris ce que tu as mangé en fraction et en nombre décimal.', '3/10 = 0,3 de la tablette.'),
    J('Le code secret', 'Le code est 0, suivi du nombre de dixièmes de 0,47, puis du nombre de centièmes de 0,47. Quel est ce code ?', '0-4-7 : 0,47 = 4 dixièmes et 7 centièmes (ou 47 centièmes).'));
  aug('M3.4', V('frac', 'Des fractions égales', { num: 2, den: 3, equiv: true }),
    J('Les frères jumeaux', 'Trouve la fraction jumelle de 3/4 qui a 20 pour dénominateur.', '15/20 (on multiplie le haut et le bas par 5).'),
    J('L’intrus', 'Qui n’est pas égal aux autres : 1/2, 3/6, 4/8, 5/12 ?', '5/12 (les autres valent tous une moitié).'));
  aug('M3.5', V('frac', 'Partager 5 galettes entre 4 enfants', { num: 5, den: 4, max: 3 }),
    J('Les galettes', '5 galettes pour 4 enfants : combien chacun ? Et 7 galettes pour 2 enfants ?', '5/4 = 1 galette et un quart chacun ; 7/2 = 3 galettes et demie.'),
    J('La ficelle', 'On coupe une ficelle de 9 m en 4 morceaux égaux. Longueur d’un morceau ?', '9/4 = 2,25 m.'));
  aug('M3.6', V('frac', 'La fraction d’une quantité', { num: 3, den: 4, of: 80, max: 1 }),
    J('Le trésor', 'Un trésor de 120 pièces d’or : le capitaine garde 2/5. Combien de pièces ?', '120 ÷ 5 = 24 ; 24 × 2 = 48 pièces.'),
    J('Le temps de jeu', 'Tu as 1 heure de récréation par jour. Tu joues au foot les 3/4 du temps. Combien de minutes ?', '60 ÷ 4 = 15 ; 15 × 3 = 45 minutes.'));
  aug('M3.7', V('frac', 'Des fractions plus grandes que 1', { num: 7, den: 4, max: 3 }),
    J('Les verres de jus', 'Une bouteille remplit 4 verres. Tu as servi 11 verres. Combien de bouteilles as-tu ouvertes ?', '11/4 = 2 + 3/4 : il faut 3 bouteilles (la dernière n’est pas finie).'),
    J('La course de relais', 'Chaque relayeur court 3/10 de km. Combien de km pour 4 relayeurs ?', '12/10 = 1,2 km.'));
  aug('M3.8', V('barm', 'Le schéma du problème d’Amara', { total: 'Argent d’Amara : 240 R', segs: [['Livre : 1/3', 80, true], ['Jeu : 1/4', 60, true], ['Reste', 100, true]], steps: ['Le livre : 1/3 de 240 = 240 ÷ 3 = <b>80 R</b>.', 'Le jeu : 1/4 de 240 = 240 ÷ 4 = <b>60 R</b>.', 'Reste : 240 − 80 − 60 = <b>100 R</b>.'] }),
    J('Le gâteau d’anniversaire', 'Un gâteau de 24 parts : 1/2 pour les enfants, 1/3 pour les adultes. Combien de parts restent ?', '12 + 8 = 20 parts mangées ; il reste 4 parts.'),
    J('Le réservoir', 'Le réservoir est rempli aux 3/4 et contient 30 litres. Quelle est sa contenance totale ?', '1/4 = 10 L, donc 4/4 = 40 L.'));
  aug('M3.9', V('line', 'Placer des fractions sur la droite', { min: 0, max: 3, ticks: 12, label: 4, step: 0.25, big: 4, value: 1.25, mode: 'frac', den: 4 }),
    J('La marelle des fractions', 'Saute de 1/4 en 1/4 depuis 0 jusqu’à 2. Combien de sauts ?', '8 sauts (2 = 8/4).'),
    J('Le bon ordre', 'Range du plus petit au plus grand : 7/4, 1/2, 5/4, 2.', '1/2 < 5/4 < 7/4 < 2.'));

  /* ---------------------------------------------------------------- M4 Périmètres et aires */
  aug('M4.1', V('area', 'Faire le tour ou recouvrir ?', { L: 6, l: 4 }),
    J('Le jardin de Lina', 'Avec 20 m de grillage, Lina veut le plus grand jardin rectangulaire possible (côtés en mètres entiers). Lequel choisir ?', 'Le carré de 5 m × 5 m (aire 25 m²) ; 6 × 4 donne 24 m², 7 × 3 donne 21 m².'),
    J('Même aire ?', 'Un rectangle de 8 × 2 et un carré de 4 × 4 ont-ils la même aire ? le même périmètre ?', 'Même aire (16), mais périmètres différents : 20 et 16.'));
  aug('M4.2', V('area', 'Le triangle, moitié du rectangle', { L: 8, l: 5, tri: true }),
    J('Le drapeau triangulaire', 'Un fanion triangulaire a une base de 30 cm et une hauteur de 40 cm. Quelle surface de tissu ?', '30 × 40 ÷ 2 = 600 cm².'),
    J('La roue qui roule', 'Une roue de 50 cm de diamètre fait un tour complet. Quelle distance parcourt-elle (environ) ?', '3,14 × 50 ≈ 157 cm.'));
  aug('M4.3', V('draw', 'Dessine une figure et compte', { w: 10, h: 7 }),
    J('Le défi des 12 carreaux', 'Dessine trois figures différentes de 12 carreaux. Laquelle a le plus petit périmètre ?', 'Le rectangle de 4 × 3 (périmètre 14) ; une ligne de 12 carreaux a un périmètre de 26.'),
    J('La salle en L', 'Une salle de 8 m × 6 m a un coin carré de 2 m × 2 m occupé par un placard. Surface du sol libre ?', '48 − 4 = 44 m².'));
  aug('M4.4', V('units', 'Le tableau de conversion des longueurs', { kind: 'length', value: 2.5, unit: 'km' }),
    J('Le marathon des fourmis', 'Une fourmi parcourt 3 m par minute. Combien de cm en 5 minutes ?', '15 m = 1 500 cm.'),
    J('Le ruban', 'Un ruban de 1 m est coupé en morceaux de 25 cm. Combien de morceaux ?', '100 cm ÷ 25 cm = 4 morceaux.'));

  /* ---------------------------------------------------------------- M5 Décimaux */
  aug('M5.1', V('place', 'Le tableau des décimaux', { n: 12.375, dec: 3, cols: 3 }),
    J('Le chrono', 'Au 50 m, Zoé met 9,47 s et Max 9,5 s. Qui gagne ?', 'Zoé : 9,47 < 9,50.'),
    J('Le nombre-mystère décimal', 'Je suis entre 3 et 4. Mon chiffre des dixièmes est 0, mon chiffre des centièmes est 8. Qui suis-je ?', '3,08.'));
  aug('M5.2', V('line', 'Zoomer entre deux nombres', { min: 2, max: 3, ticks: 100, label: 10, step: 0.01, big: 10, value: 2.35, mode: 'round', roundTo: 0.1 }),
    J('La bataille navale décimale', 'Place 2,8 ; 2,15 et 2,08 sur la droite. Lequel est le plus près de 2 ?', '2,08 (2,08 < 2,15 < 2,8).'),
    J('Le piège du nombre de chiffres', 'Vrai ou faux : 4,125 est plus grand que 4,2 car il a plus de chiffres.', 'Faux : 4,125 < 4,200 (1 dixième contre 2 dixièmes).'));
  aug('M5.3', V('steps', 'Additionner des décimaux en alignant les virgules', { op: 'add', a: '12,5', b: '3,25' }),
    J('Les courses', 'Un sandwich à 32,50 R et un jus à 12,75 R. Peux-tu payer avec 45 R ?', 'Non : 32,50 + 12,75 = 45,25 R ; il manque 0,25 R.'),
    J('La pile de livres', 'Trois livres épais de 2,4 cm, 3,15 cm et 1,8 cm. Hauteur de la pile ?', '2,4 + 3,15 + 1,8 = 7,35 cm.'));
  aug('M5.4', V('grid100', 'Un quart = 25 centièmes', { cells: 25 }),
    J('Le mémory', 'Associe : 1/2, 1/4, 3/4, 1/10 avec 0,25 ; 0,1 ; 0,5 ; 0,75.', '1/2 = 0,5 ; 1/4 = 0,25 ; 3/4 = 0,75 ; 1/10 = 0,1.'),
    J('La pizza en décimal', 'Tu manges 3 parts d’une pizza coupée en 4. Écris-le avec une virgule.', '3/4 = 0,75 de la pizza.'));
  aug('M5.5', V('place', 'Les chiffres glissent, la virgule reste', { n: 3.45, dec: 2, cols: 6, shift: true }),
    J('Les bonbons à 0,45 R', 'Combien coûtent 100 bonbons ? et 1 000 ?', '45 R et 450 R.'),
    J('Le géant et le nain', 'Un géant mesure 10 fois la taille d’un enfant de 1,35 m. Combien mesure-t-il ?', '13,5 m.'));
  aug('M5.6', V('grid100', 'Le produit de deux dixièmes', { mode: 'mul', a: 3, b: 4 }),
    J('La nappe', 'Une nappe mesure 1,2 m sur 0,8 m. Quelle est son aire ?', '1,2 × 0,8 = 0,96 m² (12 × 8 = 96, deux décimales).'),
    J('Plus petit que les deux !', 'Calcule 0,5 × 0,4. Le résultat est-il plus grand ou plus petit que 0,4 ?', '0,2 : multiplier par un nombre plus petit que 1 donne un résultat plus petit.'));
  aug('M5.7', V('money', 'Rendre la monnaie en rands', { price: 69.85, pay: 100 }),
    J('Le marchand de fruits', '2,5 kg de tomates à 18,40 R le kg : combien ?', '2,5 × 18,40 = 46 R.'),
    J('Le compte de pièces', 'Avec exactement 4 pièces, fais 2,70 R. Quelles pièces ?', 'R2 + 50 c + 10 c + 10 c (2 + 0,5 + 0,1 + 0,1 = 2,70).'));
  aug('M5.8', V('line', 'Compléter jusqu’à l’unité', { min: 0, max: 2, ticks: 20, label: 10, step: 0.05, big: 2, value: 0.45, mode: 'dec', complement: true }),
    J('Le furet des compléments', '0,3 → 1 ; 0,75 → 1 ; 1,6 → 2. Que faut-il ajouter à chaque fois ?', '0,7 ; 0,25 ; 0,4.'),
    J('La pièce manquante', 'Tu as 4,70 R. Combien te manque-t-il pour avoir 6 R ?', '1,30 R (4,70 + 0,30 = 5 ; + 1 = 6).'));
  aug('M5.9', V('place', 'Comparer 7,05 et 7,5 dans le tableau', { n: 7.05, dec: 2, cols: 3 }),
    J('Le podium du saut', 'Sauts : 3,4 m ; 3,09 m ; 3,38 m. Qui est premier, deuxième, troisième ?', '3,4 > 3,38 > 3,09.'),
    J('Le nombre entre deux', 'Trouve trois nombres entre 1,5 et 1,6.', 'Par exemple 1,51 ; 1,55 ; 1,59.'));

  /* ---------------------------------------------------------------- M6 Proportionnalité */
  aug('M6.1', V('prop', 'Le tableau de proportionnalité', { k: 6, n: 4, a: 'Cahiers', b: 'Prix (R)', unit: 'R' }),
    J('Proportionnel ou pas ?', 'Le prix des baguettes et leur nombre ? L’âge de Léo et sa taille ? Le nombre de roues et le nombre de vélos ?', 'Oui ; non ; oui (2 roues par vélo).'),
    J('Les pommes', '5 kg de pommes coûtent 85 R. Combien coûtent 8 kg ?', '1 kg = 17 R ; 8 kg = 136 R.'));
  aug('M6.2', V('pct', 'Colorier un pourcentage', { total: 360, pct: 25 }),
    J('Le sondage', 'Sur 40 élèves, 25 % préfèrent le basket. Combien d’élèves ?', '40 ÷ 4 = 10 élèves.'),
    J('Le pourcentage géant', 'Que vaut 100 % de 73 ? et 50 % de 73 ?', '73 ; 36,5.'));
  aug('M6.3', V('prop', 'L’échelle d’une carte au 1:50 000', { k: 500, n: 6, a: 'cm sur la carte', b: 'm en réalité', unit: 'm' }),
    J('La chasse au trésor', 'Sur une carte au 1:50 000, le trésor est à 8 cm du camp. Combien de km à pied ?', '8 × 500 m = 4 000 m = 4 km.'),
    J('Ma chambre en miniature', 'Ta chambre mesure 4 m de long. Au 1:50, quelle longueur sur ton plan ?', '400 cm ÷ 50 = 8 cm.'));
  aug('M6.4', V('recipe', 'Adapter la recette des pancakes', { base: 4, items: [['Farine (g)', 200], ['Lait (mL)', 300], ['Œufs', 2]] }),
    J('Le goûter de la classe', 'Pour 28 élèves, combien de farine avec la recette pour 4 ?', '28 = 4 × 7 ; 200 × 7 = 1 400 g.'),
    J('La limonade', 'Pour 6 verres : 3 citrons et 60 g de sucre. Pour 9 verres ?', '4,5 citrons et 90 g de sucre (pour 3 verres : 1,5 citron et 30 g).'));
  aug('M6.5', V('pct', 'Le prix soldé', { total: 480, pct: 25, discount: true }),
    J('Le piège des soldes', 'Un jeu à 200 R baisse de 50 %, puis monte de 50 %. Revient-il à 200 R ?', 'Non : 200 → 100 → 150 R.'),
    J('La meilleure affaire', 'Un ballon à 300 R : « −30 % » ou « 80 R de réduction » ?', '−30 % = 90 R de réduction : c’est mieux (210 R contre 220 R).'));

  /* ---------------------------------------------------------------- M7 Géométrie */
  aug('M7.1', V('sym', 'Le miroir sur quadrillage', { rows: 6, half: 5, cells: ['4,1', '3,1', '3,2', '2,2', '4,3', '1,4'] }),
    J('Le papillon', 'Dessine la moitié d’un papillon sur une feuille pliée, découpe, déplie. Où est l’axe de symétrie ?', 'Sur la pliure : les deux ailes sont symétriques par rapport à elle.'),
    J('Le message magique', 'Écris CODE BOX en capitales et pose un miroir juste en dessous. Que remarques-tu dans le reflet ?', 'Le reflet est identique : C, O, D, E, B et X ont toutes un axe de symétrie horizontal.'));
  aug('M7.2', V('net', 'Patron de cube ou pas ?', {}),
    J('Le dé à fabriquer', 'Sur un dé, deux faces opposées font toujours 7. Sur un patron en croix, la face du haut est 1. Quelle face sera en bas ?', 'La face 6 (opposée au 1).'),
    J('Les arêtes', 'Combien de pailles faut-il pour construire le squelette d’un cube ? de pâte à modeler pour les sommets ?', '12 pailles (arêtes) et 8 boules (sommets).'));
  aug('M7.3', V('coord', 'Guide le robot jusqu’à l’étoile', { w: 8, h: 6, x: 0, y: 0, target: [5, 4] }),
    J('Le programme le plus court', 'Le robot est en (0 ; 0) et doit aller en (5 ; 4). Combien de déplacements au minimum ?', '9 déplacements : 5 vers la droite et 4 vers le haut.'),
    J('La bataille navale', 'Un bateau occupe (2 ; 3), (3 ; 3) et (4 ; 3). Est-il vertical ou horizontal ?', 'Horizontal : l’ordonnée reste 3.'));
  aug('M7.4', V('axes', 'Les axes de symétrie des figures', {}),
    J('Les prénoms symétriques', 'Écrits en capitales, lesquels de ces prénoms n’ont que des lettres avec un axe vertical : TOM, AVA, LÉO, MAX ?', 'TOM, AVA et MAX. LÉO non : L et É n’ont pas d’axe vertical.'),
    J('Le carré coupé', 'En combien de façons peut-on plier un carré en deux moitiés qui se superposent ?', '4 : 2 médianes et 2 diagonales.'));
  aug('M7.5', V('volume', 'Un pavé en perspective', { L: 3, l: 2, h: 2 }),
    J('Le cube caché', 'Un grand cube est fait de 3 × 3 × 3 petits cubes. Combien de petits cubes en tout ? Combien ne touchent aucune face extérieure ?', '27 petits cubes ; 1 seul est complètement caché, au centre.'),
    J('Dessiner une boîte', 'Dessine une boîte à chaussures en perspective cavalière. Combien d’arêtes en pointillés ?', '3 arêtes cachées.'));

  /* ---------------------------------------------------------------- M8 Données et probabilités */
  aug('M8.1', V('chart', 'Le diagramme des températures', { cats: [['Lun', 22], ['Mar', 24], ['Mer', 25], ['Jeu', 21], ['Ven', 23], ['Sam', 26], ['Dim', 20]], mean: true, max: 30 }),
    J('La moyenne équitable', 'Trois amis ont 4, 7 et 10 billes. Ils mettent tout en commun et partagent équitablement. Combien chacun ?', '21 ÷ 3 = 7 billes : c’est la moyenne.'),
    J('Le sondage de la classe', 'Fais un sondage : « Quel fruit préfères-tu ? » et construis le diagramme en bâtons.', 'Réponse libre : un titre, des axes nommés, une échelle régulière.'));
  aug('M8.2', V('proba', 'Tirer des boules dans un sac', { bag: [['rouge', 3], ['bleu', 5]] }),
    J('Le jeu truqué ?', 'Pile je gagne, face tu perds. Est-ce un jeu juste ?', 'Non ! Dans les deux cas, c’est moi qui gagne.'),
    J('La roue de la fortune', 'Une roue a 10 cases : 2 « cadeau », 8 « perdu ». Quelle chance de gagner un cadeau ?', '2 chances sur 10 (1 sur 5).'));
  aug('M8.3', V('chart', 'La moyenne et la note manquante', { cats: [['C1', 12], ['C2', 15], ['C3', 14], ['C4', 10]], mean: true, target: 14, max: 20 }),
    J('La note d’or', 'Lina a 12, 15 et 14. Quelle note au 4e contrôle pour avoir 14 de moyenne ?', '14 × 4 = 56 ; 56 − 41 = 15.'),
    J('La moyenne trompeuse', 'Deux élèves ont 10 de moyenne : l’un a 10 et 10, l’autre 2 et 18. Ont-ils les mêmes résultats ?', 'Même moyenne, mais des résultats très différents : la moyenne ne dit pas tout.'));
  aug('M8.4', V('proba', 'Lancer le dé', { dice: true }),
    J('Le pari', 'Avec un dé, parie-t-on plutôt sur « un nombre pair » ou sur « le 6 » ?', 'Pair : 3 chances sur 6, contre 1 sur 6 pour le 6.'),
    J('Le dé impossible', 'Quelle est la chance d’obtenir 7 avec un dé à 6 faces ? et un nombre plus petit que 7 ?', 'Impossible (0) ; certain (6 chances sur 6).'));

  /* ---------------------------------------------------------------- M9 Grandeurs, angles, algorithmique */
  aug('M9.1', V('speed', 'La route de la vitesse', { v: 60, t: 2 }),
    J('La tortue et le lièvre', 'Sur une course de 6 km, la tortue avance à 2 km/h. Le lièvre court à 20 km/h mais fait une sieste de 3 heures. Qui gagne ?', 'La tortue met 6 ÷ 2 = 3 h. Le lièvre court 6 ÷ 20 h = 18 min, plus 3 h de sieste : 3 h 18 min. La tortue gagne !'),
    J('Le guépard', 'Un guépard court à environ 30 m/s pendant 10 s. Quelle distance ?', '300 m (30 × 10).'));
  aug('M9.2', V('volume', 'Remplir un aquarium de cubes de 1 dm', { L: 5, l: 3, h: 4, unit: 'dm', liters: true }),
    J('L’aquarium', 'Un aquarium mesure 50 cm × 30 cm × 40 cm. Combien de litres ?', '5 × 3 × 4 = 60 dm³ = 60 L.'),
    J('Les cubes de sucre', 'Une boîte contient 4 rangées de 6 sucres, sur 3 étages. Combien de sucres ?', '4 × 6 × 3 = 72 sucres.'));
  aug('M9.3', V('angle', 'La somme des angles d’un triangle', { deg: 50, b: 70, triangle: true }),
    J('Le triangle impossible', 'Peut-on dessiner un triangle avec deux angles droits ?', 'Non : 90 + 90 = 180, il ne resterait rien pour le troisième angle.'),
    J('Les aiguilles', 'Quel angle font les aiguilles d’une horloge à 3 h ? à 6 h ?', '90° (angle droit) ; 180° (angle plat).'));
  aug('M9.4', V('poly', 'Le lutin trace un polygone', { n: 4 }),
    J('L’étoile', 'Le lutin répète 5 fois : avancer de 100, tourner de 144°. Que dessine-t-il ?', 'Une étoile à 5 branches (5 × 144 = 720 = 2 tours).'),
    J('Le cercle presque parfait', 'Que se passe-t-il si on répète 36 fois : avancer de 10, tourner de 10° ?', 'On obtient presque un cercle (un polygone à 36 côtés).'));
  aug('M9.5', V('balance', 'La balance du nombre mystère', { a: 3, b: 4, c: 25, x0: 2 }),
    J('Les âges', 'Papa a 30 ans de plus que Léo. Ensemble, ils ont 44 ans. Quel âge a Léo ?', '7 ans (7 + 37 = 44).'),
    J('Les poignées de main', '5 enfants se serrent tous la main une fois. Combien de poignées de main ?', '10 (4 + 3 + 2 + 1).'));
  aug('M9.6', V('clock', 'L’horloge des durées', { h: 14, m: 45, hint: 'Ajoute 1 h 50 min pour trouver la fin du film.' }),
    J('Le film', 'Un film commence à 14 h 45 et dure 1 h 50. Arriveras-tu à ton cours de piano de 16 h 30 ?', 'Non : le film finit à 16 h 35.'),
    J('La cuisson', 'Un gâteau cuit 45 minutes. Tu l’as mis au four à 17 h 25. Quand le sortir ?', 'À 18 h 10.'));
  aug('M9.7', V('units', 'Le tableau des masses', { kind: 'mass', value: 2.5, unit: 't' }),
    J('L’éléphant et les chats', 'Un éléphant pèse environ 5 t, un chat environ 4 kg. Combien de chats pour peser comme l’éléphant ?', '5 000 kg ÷ 4 kg = 1 250 chats.'),
    J('La fête', 'Combien de verres de 25 cL avec une bouteille de 1,5 L ?', '150 cL ÷ 25 cL = 6 verres.'));
  aug('M9.8', V('cond', 'Le programme qui choisit', { n: 7, th: 10, labels: ['« Grand ! »', '« Petit. »'] }),
    J('Le chat-quiz', 'Programme : demander 7 × 8 ; si réponse = 56 alors dire « Bravo » sinon dire « Essaie encore ». Que dit le chat si on répond 54 ?', '« Essaie encore » (54 ≠ 56).'),
    J('Le bug', 'Un robot doit s’arrêter devant un mur, mais le programme dit : « si distance > 10 cm alors s’arrêter, sinon avancer ». Où est le bug ?', 'Le test est inversé : il faut s’arrêter si la distance est plus petite que 10 cm.'));
  aug('M9.9', V('line', 'Décimaux et fractions sur la même droite', { min: 0, max: 2, ticks: 20, label: 10, step: 0.05, big: 5, value: 1.25, mode: 'dec' }),
    J('Le grand quiz CM2', 'Range : 3/4 ; 0,7 ; 1,25 ; 5/4 ; 1.', '0,7 < 3/4 (0,75) < 1 < 1,25 = 5/4.'),
    J('Le défi 6e', 'Avec les chiffres 1, 2, 3 et 4 utilisés une fois chacun, fais le plus grand produit de deux nombres à deux chiffres.', '41 × 32 = 1 312 (essaie aussi 42 × 31 = 1 302).'));
})(typeof window !== 'undefined' ? window : globalThis);
