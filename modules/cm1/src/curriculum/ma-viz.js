/* CM1 mathématiques : une illustration interactive adaptée à la dyscalculie et deux défis ludiques pour chacune des 46 séances.
   Loaded after ma1.js and ma2.js. Widgets come from modules/cm2/src/viz.js and viz-sc.js (shared with CM2). Same insertion
   rules as in CM2: the illustration after the first lesson block, the games at the end, a line in the teacher fiche. */
(function (root) {
  'use strict';
  var C = root.KN_CURRICULUM;
  var HELP = {
    place: 'chaque rang a sa couleur (unités bleu, dizaines rouge, centaines vert) et chaque classe son fond ; le nombre est montré en chiffres, en lettres et à l’oral.',
    line: 'la droite graduée transforme le nombre en position : on avance pas à pas avec de gros boutons, sans calcul à faire de tête.',
    strat: 'la stratégie est décomposée en deux calculs simples, écrits l’un sous l’autre.',
    steps: 'une seule étape à la fois, avec la phrase qui l’explique, la couleur de chaque rang et la table utile affichée.',
    barm: 'le schéma en barre montre le problème avant les nombres ; chaque étape est révélée seulement quand l’élève le demande.',
    chart: 'les barres se lisent en nombres ; on change une barre par gros boutons et le graphique se redessine.',
    array: 'le rectangle découpé montre chaque produit partiel avec une couleur : on ne retient rien de tête.',
    share: 'on voit les paquets et le reste : la division devient un partage concret.',
    hundred: 'les multiples forment des motifs visibles sur la grille ; la table n’est pas à réciter, elle se lit.',
    prop: 'le tableau et les blocs identiques montrent que l’on ajoute toujours la même quantité.',
    recipe: 'la ligne « pour 1 personne » sert de relais : on passe toujours par l’unité.',
    frac: 'la fraction se voit (bande partagée), s’écrit et se dit en mots ; on change le nombre de parts sans rien calculer.',
    grid100: 'la grille de 100 carreaux relie centièmes, nombre décimal et fraction sur le même dessin.',
    money: 'les billets et pièces en rands rendent les décimaux concrets ; l’écart restant est toujours affiché.',
    units: 'le tableau de conversion place chaque chiffre dans sa colonne : la virgule se déplace, les chiffres restent.',
    clock: 'les aiguilles bougent par bonds de 1 h, 10 min ou 5 min ; la durée écoulée est toujours affichée.',
    sort: 'un élément à la fois, peu de choix, et l’explication s’affiche après chaque réponse.',
    angle: 'le type d’angle est nommé en mots et comparé à l’angle droit ; on change l’angle par petits pas.',
    sym: 'on compte les carreaux jusqu’à l’axe ; le mode « À toi » montre en rouge seulement les carreaux à corriger.',
    axes: 'les axes apparaissent un par un : l’élève peut d’abord chercher, puis vérifier.',
    area: 'on voit la différence entre faire le tour (périmètre, en rouge) et recouvrir (aire, en bleu).',
    draw: 'l’élève construit la figure lui-même ; aire et périmètre sont comptés automatiquement, sans formule.',
    net: 'un assemblage à la fois, avec une explication visuelle après chaque réponse.'
  };
  function find(code) {
    for (var i = 0; i < C.sequences.length; i++) for (var j = 0; j < C.sequences[i].chapters.length; j++) if (C.sequences[i].chapters[j].code === code) return C.sequences[i].chapters[j];
    throw new Error('ma-viz CM1: séance inconnue ' + code);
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
  aug('M1.1', V('place', 'Le tableau de numération en couleurs', { n: 452307 }),
    J('Le nombre mystère', 'J’ai 6 chiffres. Mon chiffre des centaines de mille est 3, celui des milliers est 5, tous les autres sont des 0. Qui suis-je ?', '305 000 (trois cent cinq mille).'),
    J('Le plus grand nombre', 'Avec 4, 0, 7, 2, 9 et 1, une fois chacun, écris le plus grand nombre possible.', '974 210.'));
  aug('M1.2', V('place', 'Chiffre des milliers ou nombre de milliers ?', { n: 638450 }),
    J('Les billets', 'Combien de billets de 1 000 R peut-on faire avec 638 450 R ? Combien reste-t-il ?', '638 billets, il reste 450 R.'),
    J('Un million de grains', 'Il faut 1 000 sachets de 1 000 grains pour faire un million. Vrai ou faux ?', 'Vrai : 1 000 × 1 000 = 1 000 000.'));
  aug('M1.3', V('line', 'Ranger sur la droite des grands nombres', { min: 0, max: 1000000, ticks: 10, step: 10000, big: 10, value: 450000 }),
    J('Le podium des villes', 'Ville A : 405 210 habitants, ville B : 450 120, ville C : 450 012. Range-les de la plus peuplée à la moins peuplée.', 'B (450 120), C (450 012), A (405 210).'),
    J('Le juste prix', 'Une voiture coûte entre 150 000 R et 160 000 R ; ses chiffres sont tous des 5 sauf un 0 à la fin et un 1 au début. Quel est son prix ?', '155 550 R.'));
  aug('M1.4', V('line', 'Arrondir au millier sur la droite', { min: 40000, max: 50000, ticks: 10, step: 100, big: 10, value: 45670, mode: 'round', roundTo: 1000 }),
    J('Le stade', 'Un stade contient 94 300 places. Arrondis au millier, puis à la dizaine de mille.', '94 000 ; 90 000.'),
    J('L’encadrement', 'Trouve un nombre encadré par 72 000 et 73 000 dont le chiffre des dizaines est 9.', 'Par exemple 72 390 (ou 72 595…).'));
  aug('M1.5', V('place', 'Je construis le nombre de l’évaluation', { n: 200004 }),
    J('La dictée piège', 'Écris en chiffres « trois cent mille trente ».', '300 030.'),
    J('Le compteur', 'Un compteur affiche 99 999. On ajoute 1. Qu’affiche-t-il ?', '100 000.'));

  /* ---------------------------------------------------------------- M2 Addition, soustraction, problèmes, données */
  aug('M2.1', V('line', 'Le complément à 1 000 sur la droite', { min: 0, max: 1000, ticks: 10, step: 10, big: 10, value: 640 }),
    J('Le marchand rapide', 'Un client achète un jeu à 399 R et un livre à 150 R. Calcule le total de tête.', '549 R (400 + 150 − 1).'),
    J('Le complément', 'Combien faut-il ajouter à 640 pour arriver à 1 000 ?', '360.'));
  aug('M2.2', V('steps', 'La soustraction posée, étape par étape', { op: 'sub', a: 4528, b: 1763 }),
    J('L’erreur de Max', 'Max calcule 5 000 − 1 234 et trouve 4 234. Sans poser, est-ce possible ?', 'Non : 5 000 − 1 000 = 4 000, le résultat doit être plus petit (3 766).'),
    J('Les chiffres effacés', '3 4 _ 7 + 1 _ 2 5 = 5 0 7 2. Trouve les chiffres manquants.', '3 447 + 1 625 = 5 072.'));
  aug('M2.3', V('barm', 'Le schéma du problème du car', { total: '52 places', segs: [['CM1 : 18', 18, true], ['CM2 : 23', 23, true], ['Libres', 11, true]], steps: ['Question cachée : combien d’élèves ? 18 + 23 = 41.', 'Places libres : 52 − 41 = 11.', 'Phrase réponse : il reste 11 places libres.'] }),
    J('Les billes', 'Léo a 35 billes. Il en gagne 12 puis en perd 20. Combien en a-t-il ?', '27 billes (35 + 12 − 20).'),
    J('L’âge', 'Ma grand-mère a 68 ans. Elle a 59 ans de plus que moi. Quel âge ai-je ?', '9 ans.'));
  aug('M2.4', V('chart', 'Le fruit préféré de la classe', { cats: [['Mangue', 8], ['Pomme', 5], ['Banane', 7], ['Orange', 4]], max: 10 }),
    J('Le sondage', 'D’après le graphique, combien d’élèves ont répondu en tout ?', '24 élèves (8 + 5 + 7 + 4) dans l’exemple de départ.'),
    J('Le bon titre', 'Un graphique montre la taille de 5 arbres. Propose un titre.', 'Par exemple : « Hauteur de cinq arbres de la cour (en m) ».'));
  aug('M2.5', V('steps', 'L’addition posée avec retenues', { op: 'add', a: 3456, b: 2789 }),
    J('Le carré magique', 'Complète : 2 + 7 + 6 = 15 ; 9 + 5 + _ = 15 ; 4 + 3 + _ = 15.', '1 et 8.'),
    J('L’estimation', 'Sans calculer exactement : 2 980 + 4 010 est-il plus proche de 6 000, 7 000 ou 8 000 ?', '7 000.'));

  /* ---------------------------------------------------------------- M3 Multiplication */
  aug('M3.1', V('array', 'La multiplication en rectangle', { r: 6, c: 7 }),
    J('Les chaises', 'Dans la salle, il y a 8 rangées de 7 chaises. Combien de chaises ?', '56.'),
    J('Le retour de la table', 'Tu as oublié 7 × 8. Comment le retrouver avec 7 × 4 ?', '7 × 4 = 28, puis on double : 56.'));
  aug('M3.2', V('place', 'Faire glisser les chiffres : × 10, × 100', { n: 45, shift: true, cols: 6 }),
    J('La machine', 'Une machine multiplie par 10. On y met 63, puis on remet le résultat. Qu’obtient-on ?', '6 300.'),
    J('Les boîtes', 'Combien de crayons dans 40 boîtes de 6 crayons ?', '240.'));
  aug('M3.3', V('steps', 'La multiplication posée à un chiffre', { op: 'mul', a: 324, b: 6 }),
    J('Les œufs', 'Une ferme remplit 125 boîtes de 6 œufs. Combien d’œufs ?', '750 œufs.'),
    J('Le chiffre caché', '2_3 × 4 = 932. Trouve le chiffre caché.', '3 (233 × 4 = 932).'));
  aug('M3.4', V('steps', 'La multiplication posée à deux chiffres', { op: 'mul', a: 43, b: 26 }),
    J('Le carrelage', 'Une terrasse a 24 rangées de 15 carreaux. Combien de carreaux ?', '360.'),
    J('Les heures', 'Combien d’heures dans 31 jours ?', '744 heures (31 × 24).'));
  aug('M3.5', V('strat', 'Calcul mental : les astuces du × 5, × 11, × 25', { n: 48, k: 5 }),
    J('La sortie', 'Le billet de musée coûte 35 R. Combien pour 28 élèves ?', '980 R.'),
    J('Addition ou multiplication ?', '« Chaque élève a 3 cahiers ; il y a 25 élèves. » Quelle opération ?', 'Une multiplication : 25 × 3 = 75 cahiers.'));

  /* ---------------------------------------------------------------- M4 Division et proportionnalité */
  aug('M4.1', V('share', 'Partager et faire des paquets', { n: 47, d: 6 }),
    J('Le partage des bonbons', '38 bonbons à partager entre 5 enfants. Combien chacun ? Combien en reste-t-il ?', '7 chacun, il en reste 3.'),
    J('Le reste trop grand', 'Lina écrit 29 = (4 × 5) + 9. Pourquoi est-ce faux ?', 'Le reste 9 est plus grand que 4 : 29 = (4 × 7) + 1.'));
  aug('M4.2', V('hundred', 'Les multiples de 7 sur la grille', { k: 7 }),
    J('Le nombre mystère', 'Je suis entre 50 et 60, je suis dans la table de 7. Qui suis-je ?', '56.'),
    J('Le reste', 'Quel est le reste de 58 ÷ 7 ?', '2 (7 × 8 = 56).'));
  aug('M4.3', V('steps', 'La division posée étape par étape', { op: 'div', a: 856, b: 4 }),
    J('Les rangées', '732 chaises en 3 rangées égales. Combien par rangée ?', '244.'),
    J('Vérifier', 'Comment vérifier que 945 ÷ 5 = 189 ?', '5 × 189 = 945.'));
  aug('M4.4', V('hundred', 'Les multiples de 5 et de 10', { k: 5 }),
    J('Le détective', 'Trouve un nombre de trois chiffres divisible par 2, par 5 et par 10.', 'Tout nombre finissant par 0, par exemple 340.'),
    J('Pair ou impair', 'La somme de deux nombres impairs est-elle paire ou impaire ?', 'Paire (exemple : 3 + 5 = 8).'));
  aug('M4.5', V('recipe', 'Adapter la recette des crêpes', { base: 4, items: [['Farine (g)', 200], ['Lait (mL)', 400], ['Œufs', 2]] }),
    J('Les cahiers', '3 cahiers coûtent 18 R. Combien coûtent 7 cahiers ?', '42 R (6 R le cahier).'),
    J('Proportionnel ?', 'À 1 an, Tom mesurait 75 cm. À 10 ans, mesurera-t-il 750 cm ?', 'Non : la taille n’est pas proportionnelle à l’âge.'));
  aug('M4.6', V('share', 'Combien de voitures ?', { n: 27, d: 4 }),
    J('Les voitures', '27 enfants, voitures de 4 places. Combien de voitures faut-il ?', '7 voitures (6 pleines + 1 pour les 3 derniers).'),
    J('Les boîtes d’œufs', '50 œufs, boîtes de 6. Combien de boîtes pleines ? Et pour tout ranger ?', '8 boîtes pleines ; 9 boîtes pour tout ranger.'));

  /* ---------------------------------------------------------------- M5 Fractions */
  aug('M5.1', V('frac', 'La bande partagée', { num: 3, den: 4, max: 1 }),
    J('La pizza des pirates', 'Une pizza coupée en 8. Le capitaine mange 3 parts, le mousse 2. Quelle fraction reste-t-il ?', '3/8.'),
    J('La tablette', 'Une tablette de 12 carrés. Tu manges 1/4 de la tablette. Combien de carrés ?', '3 carrés.'));
  aug('M5.2', V('line', 'Les fractions sur la droite graduée', { min: 0, max: 2, ticks: 8, step: 0.25, big: 4, value: 0.75, mode: 'frac', den: 4, label: 4 }),
    J('Le saut de grenouille', 'Une grenouille saute de 1/4 en 1/4 depuis 0. Après 6 sauts, où est-elle ?', 'À 6/4, soit 1 et 2/4 (une unité et demie).'),
    J('Le chemin', 'Pour aller de 3/4 à 1, combien de quarts manque-t-il ?', 'Un quart.'));
  aug('M5.3', V('frac', 'Comparer deux fractions', { num: 3, den: 8, compare: { num: 5, den: 8 } }),
    J('Le gâteau', 'Préfères-tu 1/3 ou 1/5 du même gâteau ? Pourquoi ?', '1/3 : les parts sont plus grosses.'),
    J('Plus ou moins que 1 ?', 'Classe : 5/4, 3/4, 4/4.', '3/4 < 4/4 = 1 < 5/4.'));
  aug('M5.4', V('grid100', 'Dixièmes et centièmes sur la grille', { cells: 30 }),
    J('La grille colorée', 'Sur une grille de 100, on colorie 3 colonnes de 10. Quelle fraction ?', '30/100 = 3/10.'),
    J('Le décompositeur', 'Décompose 127/100.', '1 + 2/10 + 7/100.'));
  aug('M5.5', V('frac', 'Des fractions plus grandes que 1', { num: 7, den: 4, max: 3 }),
    J('Les galettes', '5 galettes partagées entre 4 enfants : quelle part chacun ?', '5/4 de galette (une galette et un quart).'),
    J('Les quarts', 'Combien de quarts dans 3 unités ?', '12 quarts.'));

  /* ---------------------------------------------------------------- M6 Décimaux */
  aug('M6.1', V('place', 'Le tableau des décimaux', { n: 2.35, dec: 2, cols: 3 }),
    J('Le nombre mystère', 'J’ai 4 unités, 0 dixième et 7 centièmes. Qui suis-je ?', '4,07.'),
    J('La fraction cachée', 'Écris 45/10 avec une virgule.', '4,5.'));
  aug('M6.2', V('money', 'Les rands et les cents', { price: 3.45, pay: 5 }),
    J('La tirelire', 'Tu as 3 pièces de 1 R, 4 pièces de 10 c et 5 pièces de 1 c. Combien as-tu ?', '3,45 R.'),
    J('Le piège', '3,5 R et 3,05 R : est-ce la même somme ?', 'Non : 3,50 R ≠ 3,05 R.'));
  aug('M6.3', V('line', 'Comparer sur la droite des décimaux', { min: 2, max: 3, ticks: 10, step: 0.01, big: 10, value: 2.15 }),
    J('La course', 'Au 50 m, Ana fait 8,9 s et Ben 8,15 s. Qui est le plus rapide ?', 'Ben (8,15 < 8,90).'),
    J('Entre les deux', 'Trouve trois nombres entre 3,1 et 3,2.', 'Par exemple 3,12 ; 3,15 ; 3,19.'));
  aug('M6.4', V('money', 'Rendre la monnaie', { price: 13.4, pay: 20 }),
    J('Le ticket', 'Un sandwich à 32,50 R et un jus à 12,75 R. Total ?', '45,25 R.'),
    J('La monnaie', 'Tu paies 13,40 R avec 20 R. Combien te rend-on ?', '6,60 R.'));
  aug('M6.5', V('place', 'Je construis le nombre de l’évaluation', { n: 5.08, dec: 2, cols: 3 }),
    J('Le rangement', 'Range : 1,5 ; 1,05 ; 1,55 ; 1,15.', '1,05 ; 1,15 ; 1,5 ; 1,55.'),
    J('Le plus proche', 'Quel entier est le plus proche de 6,8 ?', '7.'));

  /* ---------------------------------------------------------------- M7 Mesures */
  aug('M7.1', V('units', 'Le tableau de conversion des longueurs', { kind: 'length', value: 3.45, unit: 'm' }),
    J('Le ruban', 'Un ruban de 2 m. On coupe 35 cm puis 80 cm. Que reste-t-il ?', '85 cm.'),
    J('La course', 'Un tour de piste mesure 400 m. Combien de tours pour 2 km ?', '5 tours.'));
  aug('M7.2', V('units', 'Le tableau des contenances', { kind: 'cap', value: 1.5, unit: 'L' }),
    J('La fête', 'Combien de verres de 25 cL avec une bouteille de 1,5 L ?', '6 verres.'),
    J('Le sac de pommes', 'Un sac de 2 kg et un sac de 750 g : masse totale ?', '2 750 g = 2,75 kg.'));
  aug('M7.3', V('clock', 'L’horloge des durées', { h: 9, m: 45, hint: 'Avance jusqu’à 11 h 20 et lis la durée.' }),
    J('Le film', 'Un film commence à 14 h et finit à 15 h 45. Combien de temps dure-t-il ?', '1 h 45 min.'),
    J('La récréation', 'La récré commence à 10 h 15 et dure 20 minutes. À quelle heure finit-elle ?', '10 h 35.'));
  aug('M7.4', V('units', 'Convertir avant de calculer', { kind: 'mass', value: 1.2, unit: 'kg' }),
    J('La recette', '1,2 kg de farine et 300 g de sucre : masse totale ?', '1,5 kg (1 500 g).'),
    J('La bouteille', 'Une bouteille de 1 L contient déjà 35 cL. Combien faut-il ajouter pour la remplir ?', '65 cL.'));
  aug('M7.5', V('clock', 'Calculer un horaire d’arrivée', { h: 8, m: 50, hint: 'Ajoute 25 minutes.' }),
    J('Le bus', 'Le bus part à 8 h 50 et roule 25 minutes. À quelle heure arrive-t-il ?', '9 h 15.'),
    J('Les secondes', 'Combien de secondes dans 3 minutes ?', '180 secondes.'));

  /* ---------------------------------------------------------------- M8 Géométrie */
  aug('M8.1', V('sort', 'Parallèles ou perpendiculaires ?', { cats: ['Parallèles', 'Perpendiculaires'], items: [['Les deux rails d’un train', 0], ['Les bords d’un coin de feuille', 1, 'Ils forment un angle droit.'], ['Les lignes d’un cahier', 0], ['Un mât et le sol', 1], ['Les deux bords d’une règle', 0]] }),
    J('La chasse aux angles droits', 'Cite trois angles droits que tu vois dans la classe.', 'Par exemple : le coin du tableau, de la porte, d’un cahier.'),
    J('Les rues', 'Deux rues ne se croisent jamais. Comment sont-elles ?', 'Parallèles.'));
  aug('M8.2', V('draw', 'Construis un rectangle et un carré', { w: 10, h: 7 }),
    J('Le quadrilatère mystère', 'J’ai 4 côtés égaux et pas d’angle droit. Qui suis-je ?', 'Un losange.'),
    J('Le carré et le rectangle', 'Un carré est-il un rectangle ? Un rectangle est-il un carré ?', 'Un carré est toujours un rectangle ; un rectangle n’est un carré que si ses 4 côtés sont égaux.'));
  aug('M8.3', V('sort', 'Quel triangle ?', { cats: ['Rectangle', 'Isocèle', 'Équilatéral'], items: [['Un triangle avec un angle droit', 0], ['Un triangle avec deux côtés égaux', 1], ['Un triangle avec trois côtés égaux', 2], ['La moitié d’un carré coupé par sa diagonale', 0, 'Il a aussi deux côtés égaux : c’est un triangle rectangle isocèle.']] }),
    J('Le compas', 'Un cercle a un rayon de 4 cm. Quelle est la longueur de son diamètre ?', '8 cm.'),
    J('La rosace', 'Pour tracer une rosace, faut-il changer l’écartement du compas ?', 'Non : on garde le même rayon.'));
  aug('M8.4', V('angle', 'Aigu, droit ou obtus ?', { deg: 50 }),
    J('L’horloge', 'Quel angle font les aiguilles à 3 h ? À 1 h ?', 'Droit à 3 h ; aigu à 1 h.'),
    J('Le grand angle', 'Si on prolonge les côtés d’un angle, devient-il plus grand ?', 'Non : l’angle ne change pas.'));
  aug('M8.5', V('sym', 'Le miroir sur quadrillage', { rows: 6, half: 5, cells: ['4,1', '3,1', '3,2', '2,2', '4,3', '1,4'] }),
    J('Les lettres', 'Quelles lettres ont un axe de symétrie vertical : A, B, M, F, T ?', 'A, M, T.'),
    J('Le papillon', 'Pourquoi dit-on qu’un papillon est symétrique ?', 'Ses deux ailes se superposent par pliage le long de son corps.'));
  aug('M8.6', V('axes', 'Les axes de symétrie des figures', {}),
    J('Le compteur d’axes', 'Combien d’axes de symétrie a un rectangle ? Un carré ?', '2 ; 4.'),
    J('Le cercle', 'Combien d’axes de symétrie a un cercle ?', 'Une infinité (tous ses diamètres).'));

  /* ---------------------------------------------------------------- M9 Périmètre, aire, solides */
  aug('M9.1', V('area', 'Faire le tour : le périmètre', { L: 7, l: 3 }),
    J('La clôture', 'Un jardin rectangulaire de 12 m sur 5 m. Quelle longueur de grillage pour en faire le tour ?', '34 m.'),
    J('Le carré mystère', 'Un carré a un périmètre de 36 cm. Quel est son côté ?', '9 cm.'));
  aug('M9.2', V('area', 'Recouvrir : l’aire', { L: 6, l: 4 }),
    J('Le carrelage', 'Combien de carreaux de 1 m² pour une pièce de 5 m sur 4 m ?', '20 carreaux.'),
    J('Le mouchoir', 'Un mouchoir carré de 3 dm de côté : quelle aire ?', '9 dm².'));
  aug('M9.3', V('draw', 'Même périmètre, aires différentes', { w: 10, h: 7 }),
    J('Le défi des rectangles', 'Dessine deux rectangles de périmètre 20 cm qui n’ont pas la même aire.', 'Par exemple 9 × 1 (9 cm²) et 5 × 5 (25 cm²).'),
    J('Grillage ou gazon ?', 'Pour semer du gazon, calcule-t-on le périmètre ou l’aire ?', 'L’aire.'));
  aug('M9.4', V('net', 'Patron de cube ou pas ?', {}),
    J('Le dé', 'Sur un dé, la somme des faces opposées fait 7. Quelle face est opposée au 2 ?', 'Le 5.'),
    J('Le compteur', 'Combien de faces, d’arêtes et de sommets a un cube ?', '6 faces, 12 arêtes, 8 sommets.'));
})(typeof window !== 'undefined' ? window : globalThis);
