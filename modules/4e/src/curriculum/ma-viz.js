/* 4e mathématiques : une illustration interactive adaptée à la dyscalculie et deux défis ludiques pour chacune des 45 séances.
   Loaded after ma1.js and ma2.js. Widgets: modules/cm2/src/viz.js, viz-sc.js (sort, seq), modules/5e/src/viz-5e.js and the
   cycle 4 pack modules/4e/src/viz-c4.js (pyth, pow, trig, dist, move, pyra, ohm, median, func, tree). */
(function (root) {
  'use strict';
  var C = root.KN_CURRICULUM;
  var HELP = {
    rel: 'les positifs sont en bleu, les négatifs en rouge ; le calcul devient un déplacement fléché.',
    prio: 'une seule opération à la fois, surlignée en couleur, avec la phrase qui explique la règle ; on avance et on recule à son rythme.',
    frac: 'la fraction se voit (bande partagée), s’écrit et se dit en mots ; on change le nombre de parts sans calcul de tête.',
    barm: 'le schéma en barre montre le problème avant les nombres ; chaque étape est révélée seulement quand l’élève le demande.',
    pow: 'le produit est développé facteur par facteur en couleurs alternées ; l’échelle des puissances montre « × 10 » et « ÷ 10 » à chaque pas.',
    lit: 'le rectangle découpé en deux couleurs montre que l’on multiplie chaque terme : la règle se voit avant de s’écrire.',
    dist: 'quatre rectangles colorés, révélés un par un : les quatre produits de la double distributivité se voient et se comptent.',
    balance: 'la balance reste en équilibre si on fait la même chose des deux côtés : la règle de l’équation devient un geste.',
    prop: 'le tableau et les blocs identiques montrent que l’on multiplie toujours par le même nombre.',
    pct: 'le pourcentage se colorie sur 100 carreaux : 20 %, ce sont 20 carreaux sur 100.',
    speed: 'la route est graduée heure par heure : distance = vitesse × durée se lit sur le dessin.',
    func: 'le tableau de valeurs et la courbe sont liés : on déplace x avec un gros bouton et le point se déplace sur la droite.',
    pyth: 'les trois carrés construits sur les côtés sont colorés : l’égalité des aires se voit avant le calcul ; les carrés sont écrits en entier.',
    trig: 'le côté adjacent est bleu, l’hypoténuse violette ; on change la taille du triangle et le rapport ne bouge pas.',
    move: 'la figure bleue et son image rouge sont sur quadrillage ; le déplacement est dit en mots (« 4 carreaux à droite »).',
    sort: 'un élément à la fois, peu de choix, et l’explication s’affiche après chaque réponse.',
    seq: 'une étape à la fois, avec une image, un titre court et une phrase ; on peut revenir en arrière et écouter.',
    pyra: 'on verse trois fois le contenu de la pyramide dans le prisme : le « ÷ 3 » de la formule se voit.',
    units: 'le tableau de conversion place chaque chiffre dans sa colonne : la virgule se déplace, les chiffres restent.',
    median: 'les valeurs sont rangées d’un geste, la valeur du milieu est colorée en vert : pas de calcul pour trouver la médiane.',
    chart: 'la ligne de la moyenne bouge quand on change une barre : la moyenne devient une « hauteur commune ».',
    proba: 'on tire vraiment et on compte ; les chances prévues sont écrites en mots « 3 sur 8 ».',
    cond: 'le chemin suivi par le programme s’allume en couleur.',
    poly: 'le lutin avance pas à pas ; l’angle de rotation est calculé et expliqué.'
  };
  function find(code) {
    for (var i = 0; i < C.sequences.length; i++) for (var j = 0; j < C.sequences[i].chapters.length; j++) if (C.sequences[i].chapters[j].code === code) return C.sequences[i].chapters[j];
    throw new Error('ma-viz 4e: séance inconnue ' + code);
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

  /* ---------------------------------------------------------------- M1 Relatifs */
  aug('M1.1', V('sort', 'Le signe du produit', { cats: ['Produit positif', 'Produit négatif'], items: [['(−3) × (−4)', 0, 'Deux facteurs de même signe : produit positif (12).'], ['(+5) × (−2)', 1, 'Signes contraires : produit négatif (−10).'], ['(−6) × (+3)', 1, 'Signes contraires : −18.'], ['(−1) × (−1)', 0, 'Même signe : +1.'], ['(+7) × (+2)', 0, 'Même signe : 14.']] }),
    J('La température', 'La température baisse de 3 °C par heure pendant 4 heures. Écris un produit de relatifs qui donne la variation totale.', '4 × (−3) = −12 : la température a baissé de 12 °C.'),
    J('Le produit mystère', 'Trouve deux relatifs dont le produit vaut −24 et la somme vaut 2.', '6 et −4 : 6 × (−4) = −24 et 6 + (−4) = 2.'));
  aug('M1.2', V('prio', 'Compter les signes moins', { steps: [['(−2) × (−5) × (−3) × «(+4)»', 'Le facteur positif ne change pas le signe : on compte seulement les facteurs négatifs.'], ['«3 facteurs négatifs»', '3 est un nombre impair : le produit sera négatif.'], ['− (2 × 5 × 3 × 4)', 'On multiplie ensuite les distances à zéro.'], ['−120', 'Résultat : (−2) × (−5) × (−3) × (+4) = −120.']] }),
    J('La chaîne de signes', 'Sans calculer, donne le signe de (−1) × (−2) × (−3) × … × (−10).', '10 facteurs négatifs : nombre pair, le produit est positif.'),
    J('Le quotient', 'Calcule (−36) ÷ (−4), puis 45 ÷ (−9).', '(−36) ÷ (−4) = 9 ; 45 ÷ (−9) = −5 (même règle des signes que pour le produit).'));
  aug('M1.3', V('prio', 'Priorités avec des relatifs', { steps: [['−5 + «(−3) × 4»', 'La multiplication passe avant l’addition.'], ['«−5 + (−12)»', 'On additionne deux négatifs.'], ['−17', 'Résultat : −5 + (−3) × 4 = −17.']] }),
    J('Le compte est bon', 'Avec −2, 3 et −5, chacun une fois, et × et +, obtiens 13.', '(−2) × (−5) + 3 = 10 + 3 = 13.'),
    J('L’erreur', 'Tom écrit −3² = 9. A-t-il raison ?', 'Non : −3² = −(3 × 3) = −9. C’est (−3)² qui vaut 9.'));

  /* ---------------------------------------------------------------- M2 Fractions */
  aug('M2.1', V('frac', 'Même dénominateur avant d’ajouter', { num: 1, den: 4, max: 2 }),
    J('La pizza partagée', 'Léa mange 1/3 de la pizza et Sam 1/4. Quelle fraction ont-ils mangée ensemble ?', '1/3 + 1/4 = 4/12 + 3/12 = 7/12.'),
    J('Combien manque-t-il ?', 'Que faut-il ajouter à 5/6 pour obtenir 1 ? Et pour obtenir 3/2 ?', '1 − 5/6 = 1/6 ; 3/2 − 5/6 = 9/6 − 5/6 = 4/6 = 2/3.'));
  aug('M2.2', V('barm', 'La fraction d’une fraction', { total: 'Un gâteau entier', segs: [['3/4 restent', 3, true], ['1/4 mangé', 1, false]], steps: ['Il reste les 3/4 du gâteau.', 'On en donne les 2/3 : on prend 2/3 de 3/4.', '2/3 × 3/4 = (2 × 3)/(3 × 4) = 6/12 = 1/2.', 'On a donné la moitié du gâteau.'] }),
    J('Le jardin', 'Les 2/5 d’un jardin sont plantés ; les 3/4 de cette partie sont des tomates. Quelle fraction du jardin pour les tomates ?', '3/4 × 2/5 = 6/20 = 3/10.'),
    J('Simplifier avant', 'Calcule 14/15 × 5/7 en simplifiant avant de multiplier.', '(14 × 5)/(15 × 7) = (2 × 7 × 5)/(3 × 5 × 7) = 2/3.'));
  aug('M2.3', V('prio', 'Diviser, c’est multiplier par l’inverse', { steps: [['«3/4 ÷ 2/5»', 'Diviser par 2/5, c’est multiplier par son inverse 5/2.'], ['«3/4 × 5/2»', 'On multiplie les numérateurs et les dénominateurs.'], ['15/8', 'Résultat : 3/4 ÷ 2/5 = 15/8.']] }),
    J('Les bouteilles', 'Combien de verres de 1/4 L peut-on remplir avec 3 L ?', '3 ÷ 1/4 = 3 × 4 = 12 verres.'),
    J('L’inverse', 'Donne l’inverse de 7, de 2/9 et de −5/3.', '1/7 ; 9/2 ; −3/5.'));
  aug('M2.4', V('barm', 'Le budget de Moussa', { total: 'Argent de poche : 60 €', segs: [['1/3 : sorties', 20, true], ['1/4 : livres', 15, true], ['Reste', 25, true]], steps: ['Sorties : 1/3 de 60 = 20 €.', 'Livres : 1/4 de 60 = 15 €.', 'Fraction dépensée : 1/3 + 1/4 = 7/12.', 'Reste : 5/12 de 60 = 25 €.'] }),
    J('Le réservoir', 'Un réservoir est plein aux 3/5. On utilise 1/3 de son contenu. Quelle fraction du réservoir reste pleine ?', 'On utilise 1/3 × 3/5 = 1/5 ; il reste 3/5 − 1/5 = 2/5.'),
    J('La course', 'Ali a couru les 5/8 d’un parcours de 12 km. Combien de kilomètres lui reste-t-il ?', 'Il reste 3/8 de 12 = 36/8 = 4,5 km.'));

  /* ---------------------------------------------------------------- M3 Puissances */
  aug('M3.1', V('pow', 'Le produit de facteurs égaux', { base: 2, n: 5 }),
    J('La rumeur', 'Une personne raconte un secret à 2 amis, qui le racontent chacun à 2 autres, etc. Combien de personnes l’apprennent à la 6e étape ?', '2⁶ = 64 personnes.'),
    J('Pièges', 'Compare 2³ et 3², puis (−2)⁴ et −2⁴.', '2³ = 8 et 3² = 9 ; (−2)⁴ = 16 et −2⁴ = −16.'));
  aug('M3.2', V('pow', 'L’échelle des puissances de 10', { base: 10, n: 3 }),
    J('Les zéros', 'Écris 10⁶ et 10⁻³ en écriture décimale.', '10⁶ = 1 000 000 ; 10⁻³ = 0,001.'),
    J('Le produit rapide', 'Calcule 10⁴ × 10³ et 10⁵ ÷ 10².', '10⁷ et 10³ : on ajoute ou on soustrait les exposants.'));
  aug('M3.3', V('sort', 'Préfixes et puissances de 10', { cats: ['10³', '10⁶', '10⁻³', '10⁻⁶'], items: [['kilo (k)', 0, 'Un kilomètre = 10³ m.'], ['méga (M)', 1, 'Un mégaoctet ≈ 10⁶ octets.'], ['milli (m)', 2, 'Un millimètre = 10⁻³ m.'], ['micro (µ)', 3, 'Un micromètre = 10⁻⁶ m.'], ['giga (G) ÷ 1 000', 1, 'Giga = 10⁹, divisé par 10³ : 10⁶.']] }),
    J('La distance Terre-Soleil', 'Elle vaut environ 150 000 000 km. Donne son écriture scientifique.', '1,5 × 10⁸ km.'),
    J('La bactérie', 'Une bactérie mesure 0,000 002 m. Écriture scientifique ?', '2 × 10⁻⁶ m, soit 2 micromètres.'));
  aug('M3.4', V('prio', 'Calculer avec des puissances', { steps: [['«3 × 10²» + 5 × 10³', 'On calcule chaque puissance de 10 : 3 × 10² = 300.'], ['300 + «5 × 10³»', '5 × 10³ = 5 000.'], ['«300 + 5 000»', 'On additionne.'], ['5 300', 'Résultat : 5 300 = 5,3 × 10³.']] }),
    J('Les octets', 'Une clé contient 32 Go, soit 32 × 10⁹ octets. Écris ce nombre en écriture scientifique.', '3,2 × 10¹⁰ octets.'),
    J('Le plus grand', 'Range : 4 × 10⁵ ; 9 × 10⁴ ; 1,2 × 10⁶.', '9 × 10⁴ < 4 × 10⁵ < 1,2 × 10⁶ (on compare d’abord les exposants).'));

  /* ---------------------------------------------------------------- M4 Calcul littéral */
  aug('M4.1', V('sort', 'Termes semblables', { cats: ['Termes en x', 'Termes en x²', 'Nombres'], items: [['3x', 0, 'Même lettre x à la puissance 1.'], ['−5x²', 1, 'x au carré : famille à part.'], ['7', 2, 'Terme constant.'], ['x', 0, 'x = 1x.'], ['2x²', 1, 'On peut l’ajouter à −5x² : −3x².']] }),
    J('Réduire', 'Réduis 4x + 3 − 2x + 5x² − 1 + x².', '6x² + 2x + 2.'),
    J('Le périmètre', 'Un rectangle a pour longueur 2x + 3 et pour largeur x. Exprime son périmètre réduit.', '2(2x + 3) + 2x = 6x + 6.'));
  aug('M4.2', V('dist', 'La double distributivité en rectangles', { letter: true, b: 3, d: 2 }),
    J('Développer', 'Développe et réduis (x + 4)(x − 1).', 'x² − x + 4x − 4 = x² + 3x − 4.'),
    J('Calcul malin', 'Calcule 21 × 19 en écrivant (20 + 1)(20 − 1).', '400 − 20 + 20 − 1 = 399.'));
  aug('M4.3', V('lit', 'Le facteur commun', { k: 3, a: 4, b: 2, letter: true }),
    J('Factoriser', 'Factorise 6x + 15, puis x² + 7x.', '3(2x + 5) ; x(x + 7).'),
    J('Le calcul de tête', 'Calcule 37 × 13 + 37 × 7 sans poser l’opération.', '37 × (13 + 7) = 37 × 20 = 740.'));
  aug('M4.4', V('sort', 'Égalité vraie ou fausse ?', { cats: ['Toujours vraie', 'Pas toujours vraie'], items: [['2(x + 3) = 2x + 6', 0, 'C’est la distributivité.'], ['(x + 1)² = x² + 1', 1, 'Pour x = 1 : 4 ≠ 2. Un contre-exemple suffit.'], ['3x − x = 2x', 0, 'On réduit.'], ['x² = 2x', 1, 'Vrai pour x = 2, faux pour x = 3 (9 ≠ 6).'], ['x × x = x²', 0, 'Définition du carré.']] }),
    J('Le tour de magie', 'Pense à un nombre, ajoute 3, multiplie par 2, enlève 6. Prouve que tu retrouves le double de ton nombre.', '2(x + 3) − 6 = 2x + 6 − 6 = 2x.'),
    J('Le contre-exemple', 'Montre que « a² + b² = (a + b)² » est faux.', 'a = 1 et b = 2 : 1 + 4 = 5 mais (1 + 2)² = 9.'));
  aug('M4.5', V('dist', 'Vérifier un développement avec des nombres', { a: 6, b: 2, c: 5, d: 3 }),
    J('Le programme', 'Programme : choisir x, soustraire 2, multiplier par x + 2. Exprime le résultat en fonction de x et développe.', '(x − 2)(x + 2) = x² + 2x − 2x − 4 = x² − 4.'),
    J('L’aire', 'Un carré de côté x est agrandi de 3 dans les deux sens. De combien son aire augmente-t-elle ?', '(x + 3)² − x² = x² + 6x + 9 − x² = 6x + 9.'));

  /* ---------------------------------------------------------------- M5 Équations */
  aug('M5.1', V('balance', 'La balance de l’égalité', { a: 2, b: 3, c: 11, x0: 1 }),
    J('Le testeur', '3 est-il solution de 4x − 5 = 2x + 1 ?', '4 × 3 − 5 = 7 et 2 × 3 + 1 = 7 : oui, 3 est solution.'),
    J('Le nombre mystère', 'Le triple d’un nombre augmenté de 7 donne 22. Écris l’équation.', '3x + 7 = 22 (solution 5).'));
  aug('M5.2', V('balance', 'Résoudre en équilibrant', { a: 3, b: 5, c: 26, x0: 2 }),
    J('Résoudre', 'Résous 5x − 4 = 2x + 11.', '5x − 2x = 11 + 4 ; 3x = 15 ; x = 5.'),
    J('Les parenthèses', 'Résous 2(x + 3) = 18.', '2x + 6 = 18 ; 2x = 12 ; x = 6.'));
  aug('M5.3', V('barm', 'Mettre le problème en schéma', { total: 'Total des âges : 50 ans', segs: [['Fils : x', 1, true], ['Mère : 4x', 4, true]], steps: ['On appelle x l’âge du fils ; la mère a 4x.', 'Équation : x + 4x = 50.', '5x = 50 donc x = 10.', 'Le fils a 10 ans, la mère 40 ans. Vérification : 10 + 40 = 50.'] }),
    J('Les billets', '3 places adultes et 2 places enfants coûtent 52 € ; une place adulte coûte 4 € de plus qu’une place enfant. Prix d’une place enfant ?', '3(x + 4) + 2x = 52 ; 5x + 12 = 52 ; x = 8 € (adulte 12 €).'),
    J('Le rectangle', 'Un rectangle a une longueur égale au double de sa largeur et un périmètre de 36 cm. Dimensions ?', '2(x + 2x) = 36 ; 6x = 36 ; x = 6 : 6 cm sur 12 cm.'));
  aug('M5.4', V('balance', 'Vérifier une solution', { a: 4, b: 1, c: 29, x0: 3 }),
    J('La recette du forfait', 'Forfait A : 15 € par mois + 2 € par film. Forfait B : 5 € par film. Pour combien de films les deux coûtent-ils pareil ?', '15 + 2x = 5x ; 15 = 3x ; x = 5 films.'),
    J('Pas de solution ?', 'Résous 2x + 3 = 2x + 5.', '3 = 5 est impossible : l’équation n’a pas de solution.'));

  /* ---------------------------------------------------------------- M6 Proportionnalité */
  aug('M6.1', V('func', 'La droite de la proportionnalité', { a: 2, linear: true }),
    J('Le graphique', 'Le prix de l’essence est proportionnel au volume : 10 L coûtent 18 €. Combien coûtent 25 L ?', '1 L coûte 1,80 € ; 25 L coûtent 45 €.'),
    J('Proportionnel ?', 'Taille d’un enfant : 50 cm à 0 an, 75 cm à 1 an, 87 cm à 2 ans. Est-ce proportionnel à l’âge ?', 'Non : à 0 an la taille n’est pas 0, et la droite ne passerait pas par l’origine.'));
  aug('M6.2', V('prop', 'Le produit en croix', { k: 4, n: 3, a: 'Farine (g)', b: 'Crêpes', unit: '' }),
    J('La quatrième proportionnelle', '6 cahiers coûtent 9 €. Combien coûtent 14 cahiers ?', '14 × 9 ÷ 6 = 21 €.'),
    J('L’échelle', 'Sur une carte au 1/25 000, 4 cm représentent quelle distance réelle ?', '4 × 25 000 = 100 000 cm = 1 km.'));
  aug('M6.3', V('pct', 'Augmenter ou baisser d’un pourcentage', { total: 80, pct: 25, discount: true }),
    J('Le coefficient', 'Un prix de 120 € augmente de 15 %. Par combien le multiplie-t-on ? Nouveau prix ?', 'Par 1,15 : 120 × 1,15 = 138 €.'),
    J('Deux baisses', 'Un prix baisse de 10 % puis encore de 10 %. A-t-il baissé de 20 % ?', 'Non : 0,9 × 0,9 = 0,81, soit une baisse de 19 %.'));
  aug('M6.4', V('speed', 'Distance, vitesse, durée', { v: 90, t: 2 }),
    J('Le train', 'Un train parcourt 315 km en 2 h 30 min. Vitesse moyenne ?', '2 h 30 = 2,5 h ; 315 ÷ 2,5 = 126 km/h.'),
    J('Les unités', 'Convertis 36 km/h en m/s.', '36 000 m en 3 600 s : 10 m/s.'));

  /* ---------------------------------------------------------------- M7 Pythagore */
  aug('M7.1', V('pyth', 'Les carrés de Pythagore', { a: 3, b: 4 }),
    J('Le puzzle', 'Les côtés de l’angle droit mesurent 6 et 8. Quelle est l’aire du carré construit sur l’hypoténuse ?', '6² + 8² = 36 + 64 = 100.'),
    J('Les triplets', 'Vérifie que 5, 12, 13 est un « triplet pythagoricien ».', '5² + 12² = 25 + 144 = 169 = 13².'));
  aug('M7.2', V('pyth', 'Calculer un côté de l’angle droit', { mode: 'side', c: 13, b: 5 }),
    J('L’échelle', 'Une échelle de 5 m est posée contre un mur, son pied est à 1,4 m du mur. À quelle hauteur touche-t-elle le mur ?', 'h² = 5² − 1,4² = 25 − 1,96 = 23,04 ; h = 4,8 m.'),
    J('L’écran', 'Un écran mesure 48 cm sur 36 cm. Longueur de sa diagonale ?', '48² + 36² = 2 304 + 1 296 = 3 600 ; diagonale 60 cm.'));
  aug('M7.3', V('pyth', 'Rectangle ou pas ?', { mode: 'recip', a: 6, b: 8, c: 10 }),
    J('Le menuisier', 'Pour vérifier un angle droit, il mesure 60 cm, 80 cm et 1 m. L’angle est-il droit ?', '60² + 80² = 3 600 + 6 400 = 10 000 = 100² : oui.'),
    J('Le triangle 7-8-11', 'Un triangle a pour côtés 7, 8 et 11. Est-il rectangle ?', '7² + 8² = 49 + 64 = 113 et 11² = 121 : non.'));
  aug('M7.4', V('pyth', 'Le théorème dans un problème', { a: 5, b: 12 }),
    J('Le raccourci', 'Pour traverser un champ rectangulaire de 120 m sur 50 m, combien gagne-t-on en passant par la diagonale ?', 'Diagonale : √(14 400 + 2 500) = √16 900 = 130 m ; on gagne 170 − 130 = 40 m.'),
    J('Le cerf-volant', 'Le fil mesure 50 m ; le cerf-volant est à 30 m à l’horizontale de l’enfant. À quelle hauteur vole-t-il ?', '√(2 500 − 900) = √1 600 = 40 m.'));

  /* ---------------------------------------------------------------- M8 Cosinus */
  aug('M8.1', V('trig', 'Le rapport qui ne dépend que de l’angle', { ang: 60, hyp: 6 }),
    J('Le cosinus de 60°', 'Avec la calculatrice : cos(60°) = ? Que remarques-tu sur le côté adjacent ?', 'cos(60°) = 0,5 : le côté adjacent mesure la moitié de l’hypoténuse.'),
    J('Lequel est adjacent ?', 'Dans ABC rectangle en B, quel est le côté adjacent à l’angle Â ? L’hypoténuse ?', 'Côté adjacent : [AB] ; hypoténuse : [AC].'));
  aug('M8.2', V('trig', 'Calculer avec le cosinus', { ang: 35, hyp: 8 }),
    J('La rampe', 'Une rampe de 4 m fait un angle de 10° avec le sol. Quelle distance horizontale couvre-t-elle ?', '4 × cos(10°) ≈ 3,94 m.'),
    J('Trouver l’angle', 'Dans un triangle rectangle, côté adjacent 5 cm, hypoténuse 10 cm. Mesure de l’angle ?', 'cos(Â) = 5/10 = 0,5 ; Â = 60°.'));
  aug('M8.3', V('trig', 'Cosinus : choisir la bonne formule', { ang: 50, hyp: 5 }),
    J('L’hypoténuse cherchée', 'Angle 40°, côté adjacent 6 cm. Hypoténuse ?', 'cos(40°) = 6 / h ; h = 6 ÷ cos(40°) ≈ 7,83 cm.'),
    J('Vrai ou faux', 'Un cosinus peut-il valoir 1,2 ?', 'Non : le côté adjacent est plus court que l’hypoténuse, le cosinus d’un angle aigu est entre 0 et 1.'));

  /* ---------------------------------------------------------------- M9 Translations */
  aug('M9.1', V('move', 'Faire glisser une figure', { kind: 'transl', dx: 4, dy: 2 }),
    J('Le déplacement', 'Le point A(1 ; 2) est translaté en A′(5 ; 0). Où va le point B(3 ; 3) ?', 'On ajoute 4 à l’abscisse et on enlève 2 à l’ordonnée : B′(7 ; 1).'),
    J('Retour', 'Quelle translation ramène A′ en A ?', 'La translation de 4 carreaux vers la gauche et 2 vers le haut (vecteur opposé).'));
  aug('M9.2', V('sort', 'Quelle transformation ?', { cats: ['Translation', 'Symétrie axiale', 'Symétrie centrale'], items: [['Un ascenseur qui monte', 0, 'Glissement sans rotation.'], ['Le reflet dans un lac', 1, 'Effet miroir par rapport à la surface.'], ['Une carte à jouer retournée tête-bêche', 2, 'Demi-tour autour du centre.'], ['Un tapis roulant', 0, 'Glissement.'], ['Les ailes d’un papillon', 1, 'Axe au milieu du corps.']] }),
    J('Les propriétés', 'Une translation conserve-t-elle les longueurs ? Les angles ? Le sens de la figure ?', 'Oui aux trois : la figure est identique, seulement déplacée.'),
    J('Le détective', 'Une figure et son image ont des côtés parallèles et de même sens. Translation ou symétrie centrale ?', 'Translation (une symétrie centrale inverse le sens des côtés).'));
  aug('M9.3', V('move', 'Une frise par translations répétées', { kind: 'transl', dx: 3, dy: 0, shape: [[1, 1], [1, 4], [3, 3], [2, 1]] }),
    J('Le motif', 'Une frise répète un motif tous les 3 cm. Où se trouve la 10e copie si la 1re est à 0 cm ?', 'Au bout de 9 translations : 27 cm.'),
    J('Le pavage', 'Avec quel polygone régulier peut-on paver le plan : pentagone ou hexagone ?', 'L’hexagone (angles de 120°, 3 × 120 = 360°) ; pas le pentagone (108°).'));

  /* ---------------------------------------------------------------- M10 Pyramides et cônes */
  aug('M10.1', V('sort', 'Pyramide, cône ou prisme ?', { cats: ['Pyramide', 'Cône', 'Prisme ou cylindre'], items: [['Le Louvre (verrière)', 0, 'Base carrée, faces triangulaires.'], ['Un cornet de glace', 1, 'Base disque, un sommet.'], ['Une boîte de conserve', 2, 'Cylindre : deux bases.'], ['Une tente canadienne', 2, 'Prisme à base triangulaire.'], ['Un chapeau d’anniversaire', 1, 'Cône.']] }),
    J('Compter', 'Une pyramide à base hexagonale : combien de faces, d’arêtes et de sommets ?', '7 faces, 12 arêtes, 7 sommets.'),
    J('Le patron', 'Que faut-il pour le patron d’une pyramide à base carrée ?', 'Un carré et quatre triangles isocèles identiques.'));
  aug('M10.2', V('pyra', 'Trois pyramides pour un prisme', { B: 12, h: 5 }),
    J('La pyramide', 'Pyramide à base carrée de côté 6 cm et de hauteur 10 cm. Volume ?', '(6 × 6 × 10) ÷ 3 = 120 cm³.'),
    J('Le cône', 'Cône de rayon 3 cm et de hauteur 4 cm. Volume (arrondi au cm³) ?', 'π × 9 × 4 ÷ 3 = 12π ≈ 38 cm³.'));
  aug('M10.3', V('units', 'Le tableau des volumes', { kind: 'cap', value: 1.5, unit: 'L' }),
    J('Le cornet', 'Un cornet conique contient 90 cm³. Combien de cornets remplit-on avec 1,8 L ?', '1,8 L = 1 800 cm³ ; 1 800 ÷ 90 = 20 cornets.'),
    J('Litre et dm³', '1 dm³ = ? L ; 1 m³ = ? L.', '1 dm³ = 1 L ; 1 m³ = 1 000 L.'));
  aug('M10.4', V('pyra', 'Le cône et son cylindre', { shape: 'cone', B: 27, h: 6 }),
    J('La pyramide de Khéops', 'Base carrée de 230 m de côté, hauteur 146 m. Volume approché ?', '230² × 146 ÷ 3 = 52 900 × 146 ÷ 3 ≈ 2 574 000 m³.'),
    J('Doubler la hauteur', 'Que devient le volume d’un cône si l’on double sa hauteur sans changer la base ?', 'Il double (V est proportionnel à h).'));

  /* ---------------------------------------------------------------- M11 Statistiques et probabilités */
  aug('M11.1', V('median', 'Ranger pour trouver la médiane', { vals: [12, 8, 15, 10, 14, 9, 11] }),
    J('Les notes', 'Notes : 8, 12, 15, 9, 13, 10. Moyenne ? Médiane ?', 'Moyenne : 67 ÷ 6 ≈ 11,2. Rangées : 8, 9, 10, 12, 13, 15 ; médiane (10 + 12) ÷ 2 = 11.'),
    J('La valeur extrême', 'Salaires : 1 500, 1 600, 1 700, 1 800 et 10 000 €. Moyenne ou médiane : laquelle représente le mieux le groupe ?', 'Moyenne 3 320 € ; médiane 1 700 €. La médiane, car elle n’est pas influencée par la valeur extrême.'));
  aug('M11.2', V('median', 'Médiane et étendue', { vals: [5, 18, 11, 9, 14, 7] }),
    J('Deux classes', 'Classe A : notes de 6 à 16, médiane 11. Classe B : notes de 10 à 13, médiane 11. Différence ?', 'Même médiane mais étendues 10 et 3 : la classe B est plus homogène.'),
    J('L’étendue', 'Températures : −3, 2, 5, −1, 7 °C. Étendue ?', '7 − (−3) = 10 °C.'));
  aug('M11.3', V('proba', 'Fréquence et probabilité', { dice: true }),
    J('Le sac', 'Un sac contient 3 boules rouges, 5 bleues, 2 vertes. Probabilité de tirer une boule bleue ?', '5/10 = 1/2.'),
    J('L’événement contraire', 'Probabilité de ne pas obtenir 6 avec un dé ?', '1 − 1/6 = 5/6.'));
  aug('M11.4', V('chart', 'Diagramme et moyenne', { cats: [['Lun', 12], ['Mar', 8], ['Mer', 15], ['Jeu', 10], ['Ven', 5]], max: 16 }),
    J('La moyenne visée', 'Après 3 contrôles, Kim a 11 de moyenne. Quelle note au 4e pour avoir 12 ?', '4 × 12 − 3 × 11 = 48 − 33 = 15.'),
    J('Le dé truqué ?', 'Sur 600 lancers, le 6 sort 180 fois. Le dé est-il équilibré ?', 'Fréquence 0,3 contre 1/6 ≈ 0,17 attendu : sur 600 lancers, c’est suspect.'));

  /* ---------------------------------------------------------------- M12 Algorithmique */
  aug('M12.1', V('seq', 'Exécuter un programme de calcul', { stages: [['🔢', 'Choisir', 'Je choisis 5.'], ['➕', 'Ajouter 3', '5 + 3 = 8.'], ['✖️', 'Multiplier par 2', '8 × 2 = 16.'], ['➖', 'Soustraire 6', '16 − 6 = 10.'], ['🎯', 'Résultat', '10 : c’est le double de 5. Avec x : 2(x + 3) − 6 = 2x.']] }),
    J('Le programme inverse', 'Le programme ci-dessus donne 30. Quel nombre a été choisi ?', '2x = 30 donc x = 15.'),
    J('Deux programmes', 'A : × 3 puis + 4. B : + 2 puis × 2. Pour quel nombre donnent-ils le même résultat ?', '3x + 4 = 2x + 4 donc x = 0.'));
  aug('M12.2', V('poly', 'Le bloc « polygone »', { n: 5 }),
    J('L’angle à tourner', 'Pour un hexagone régulier, de combien le lutin tourne-t-il à chaque sommet ?', '360 ÷ 6 = 60°.'),
    J('La rosace', 'On répète 12 fois « tracer un carré puis tourner de 30° ». Pourquoi 30° ?', '12 × 30 = 360 : le lutin fait un tour complet.'));
  aug('M12.3', V('cond', 'Simuler un lancer', { n: 6, th: 5, labels: ['« Gagné : 6 ! »', '« Perdu. »'] }),
    J('La simulation', 'Un programme tire 1 000 fois un nombre entier de 1 à 6. Environ combien de fois sortira 6 ?', 'Environ 1 000 ÷ 6 ≈ 167 fois.'),
    J('Le test', 'Quelle condition teste « le nombre est pair » ?', '« Si le reste de la division de n par 2 vaut 0 ».'));
})(typeof window !== 'undefined' ? window : globalThis);
