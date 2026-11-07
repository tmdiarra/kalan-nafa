/* 5e mathématiques : une illustration interactive adaptée à la dyscalculie et deux défis ludiques pour chacune des 49 séances.
   Loaded after ma1.js and ma2.js. Widgets come from modules/cm2/src/viz.js (shared with CM2), viz-sc.js (sort, seq) and
   modules/5e/src/viz-5e.js. Same insertion rules as in CM2: the illustration after the first lesson block, the games at the end,
   a « Manipulation interactive » line in the teacher fiche. */
(function (root) {
  'use strict';
  var C = root.KN_CURRICULUM;
  var HELP = {
    prio: 'une seule opération à la fois, surlignée en couleur, avec la phrase qui explique pourquoi elle passe en premier ; on avance et on recule à son rythme.',
    lit: 'le rectangle découpé en deux couleurs montre que l’on multiplie chaque terme : la règle se voit avant de s’écrire.',
    line: 'la droite graduée transforme le nombre en position : on avance pas à pas avec de gros boutons.',
    rel: 'les positifs sont en bleu, les négatifs en rouge ; additionner devient un déplacement fléché vers la droite ou vers la gauche.',
    frac: 'la fraction se voit (bande partagée), s’écrit et se dit en mots ; on change le nombre de parts sans rien calculer de tête.',
    prop: 'le tableau et les blocs identiques montrent que l’on multiplie toujours par le même nombre.',
    pct: 'le pourcentage se colorie sur 100 carreaux : 20 %, ce sont 20 carreaux sur 100.',
    recipe: 'la ligne « pour 1 personne » sert de relais : on passe toujours par l’unité.',
    barm: 'le schéma en barre montre le problème avant les nombres ; chaque étape est révélée seulement quand l’élève le demande.',
    chart: 'la ligne de la moyenne bouge quand on change une barre : la moyenne devient une « hauteur commune ».',
    proba: 'on tire vraiment et on compte ; les chances prévues sont écrites en mots « 3 sur 8 ».',
    sort: 'un élément à la fois, peu de choix, et l’explication s’affiche après chaque réponse.',
    seq: 'une étape à la fois, avec une image, un titre court et une phrase ; on peut revenir en arrière et écouter.',
    symc: 'on compte les carreaux jusqu’au centre O ; le mode « À toi » montre seulement les carreaux à corriger.',
    tri: 'trois bâtons de couleur : on voit tout de suite s’ils se rejoignent ; la comparaison est écrite pour l’élève.',
    angle: 'les angles sont colorés et la somme est écrite en entier ; on change l’angle par pas de 5°.',
    paral: 'on penche la droite par petits pas : les deux angles orange restent égaux seulement si les droites sont parallèles.',
    para: 'côtés opposés de même couleur, diagonales en pointillés : la nature du quadrilatère est écrite en mots.',
    tarea: 'le quadrillage permet de compter ; le découpage-recollement montre la formule au lieu de la faire apprendre.',
    circle: 'le cercle déroulé se compare à trois diamètres : π devient « un peu plus de 3 ».',
    prism: 'le solide se remplit étage par étage : volume = aire d’un étage × nombre d’étages.',
    units: 'le tableau de conversion place chaque chiffre dans sa colonne : la virgule se déplace, les chiffres restent.',
    poly: 'le lutin avance pas à pas ; l’angle de rotation est calculé et expliqué.',
    cond: 'le chemin suivi par le programme s’allume en couleur.',
    coord: 'les flèches et le robot remplacent l’abstraction des coordonnées ; le programme s’écrit tout seul.'
  };
  function find(code) {
    for (var i = 0; i < C.sequences.length; i++) for (var j = 0; j < C.sequences[i].chapters.length; j++) if (C.sequences[i].chapters[j].code === code) return C.sequences[i].chapters[j];
    throw new Error('ma-viz 5e: séance inconnue ' + code);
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

  /* ---------------------------------------------------------------- M1 Priorités et calcul littéral */
  aug('M1.1', V('prio', 'Le calcul pas à pas', { steps: [['20 − «3 × 4» + 6', 'La multiplication passe avant l’addition et la soustraction.'], ['«20 − 12» + 6', 'Il ne reste que + et − : on calcule de gauche à droite.'], ['«8 + 6»', 'On termine.'], ['14', 'Résultat : 20 − 3 × 4 + 6 = 14.']] }),
    J('La calculatrice cassée', 'La touche « = » de Léo calcule de gauche à droite sans priorités. Il tape 2 + 3 × 10. Que trouve-t-il ? Et quel est le bon résultat ?', 'Sa calculatrice affiche 50 ((2 + 3) × 10). Le bon résultat est 32 (3 × 10 = 30, puis 2 + 30).'),
    J('Le compte est bon', 'Avec 4, 5 et 6, utilisés une fois chacun, et les signes + et ×, obtiens 26 puis 34.', '26 = 4 × 5 + 6 ; 34 = 4 + 5 × 6.'));
  aug('M1.2', V('prio', 'Les parenthèses d’abord', { steps: [['5 × (8 − «2 × 3»)', 'Dans la parenthèse, la multiplication passe d’abord.'], ['5 × «(8 − 6)»', 'On finit le calcul de la parenthèse.'], ['«5 × 2»', 'Il reste une multiplication.'], ['10', 'Résultat : 10.']] }),
    J('Les parenthèses magiques', 'Place des parenthèses dans 2 + 3 × 4 − 1 pour obtenir 15, puis 19.', '15 = 2 + 3 × (4 − 1) ; 19 = (2 + 3) × 4 − 1.'),
    J('Le cinéma', 'Billets : 9 € pour un adulte, 6 € pour un enfant. Écris en un seul calcul le prix pour 2 adultes et 3 enfants, puis calcule-le.', '2 × 9 + 3 × 6 = 18 + 18 = 36 €.'));
  aug('M1.3', V('prio', 'De la phrase au calcul', { steps: [['« La différence entre 20 et le produit de 3 par 4 »', 'Le premier mot, « différence », donne la dernière opération : une soustraction.'], ['20 − «3 × 4»', 'Le produit de 3 par 4 s’écrit 3 × 4 ; il passe en premier.'], ['«20 − 12»', 'On termine la différence.'], ['8', 'Résultat : 8.']] }),
    J('Le traducteur', 'Écris en calcul : « le quotient de la somme de 12 et 8 par 5 ».', '(12 + 8) ÷ 5 = 20 ÷ 5 = 4.'),
    J('Qui suis-je ?', 'Je suis le produit de 7 par la différence entre 10 et 4.', '7 × (10 − 4) = 7 × 6 = 42.'));
  aug('M1.4', V('lit', 'Une lettre dans le rectangle', { k: 4, b: 3, letter: true }),
    J('Les allumettes', 'Pour aligner n carrés, il faut 3n + 1 allumettes. Combien pour 10 carrés ? Pour 50 ?', '3 × 10 + 1 = 31 allumettes ; 3 × 50 + 1 = 151.'),
    J('L’âge du capitaine', 'Le capitaine a 3 fois l’âge de son mousse, plus 4 ans. Le mousse a a ans. Écris l’âge du capitaine, puis calcule-le pour a = 12.', '3a + 4 ; pour a = 12 : 3 × 12 + 4 = 40 ans.'));
  aug('M1.5', V('lit', 'La distributivité en rectangle', { k: 7, a: 10, b: 2 }),
    J('Calcul éclair', 'Calcule de tête 8 × 102 et 6 × 99.', '8 × 102 = 800 + 16 = 816 ; 6 × 99 = 600 − 6 = 594.'),
    J('L’erreur de Tom', 'Tom écrit 5(x + 3) = 5x + 3. Explique son erreur.', 'Il faut multiplier les deux termes : 5(x + 3) = 5x + 15.'));

  /* ---------------------------------------------------------------- M2 Nombres relatifs */
  aug('M2.1', V('line', 'La droite des relatifs', { min: -10, max: 10, ticks: 20, step: 1, big: 5, value: -3, label: 2 }),
    J('Le thermomètre', 'Il fait −4 °C le matin. La température monte de 7 °C. Quelle température l’après-midi ?', '3 °C (de −4, on monte de 7 : −4 + 7 = 3).'),
    J('L’ascenseur', 'Tu es au niveau −2 (parking). Tu montes de 5 étages. À quel étage arrives-tu ?', 'Au 3e étage (−2 + 5 = 3).'));
  aug('M2.2', V('rel', 'Qui est le plus petit ?', { mode: 'cmp', a: -8, b: -3 }),
    J('Le classement du froid', 'Range de la ville la plus froide à la moins froide : Moscou −12 °C, Oslo −5 °C, Paris 2 °C, Montréal −18 °C.', 'Montréal (−18), Moscou (−12), Oslo (−5), Paris (2).'),
    J('Le nombre mystère', 'Je suis un nombre entier négatif, plus grand que −4 et ma distance à zéro est paire.', '−2.'));
  aug('M2.3', V('rel', 'Additionner en se déplaçant', { mode: 'add', a: 5, b: -9 }),
    J('Le jeu de l’oie', 'Tu es sur la case 3. Tu avances de 4, puis tu recules de 9. Où es-tu ?', 'Case −2 : 3 + 4 + (−9) = −2.'),
    J('Les jetons', 'Tu as 6 jetons rouges (−1 chacun) et 4 jetons bleus (+1 chacun). Quel est ton score ?', '−2 : quatre paires s’annulent, il reste deux rouges.'));
  aug('M2.4', V('rel', 'Soustraire, c’est ajouter l’opposé', { mode: 'sub', a: 2, b: 9 }),
    J('L’écart record', 'Il fait −6 °C à Moscou et 25 °C à Johannesburg. Quel est l’écart ?', '25 − (−6) = 31 °C.'),
    J('Le plongeur', 'Un plongeur est à −15 m. Un oiseau vole à 20 m. Quelle distance les sépare ?', '20 − (−15) = 35 m.'));
  aug('M2.5', V('sort', 'Dans quelle zone est le point ?', { cats: ['Haut droite', 'Haut gauche', 'Bas gauche', 'Bas droite'], items: [['A (3 ; 2)', 0, 'Abscisse positive : droite ; ordonnée positive : haut.'], ['B (−4 ; 1)', 1, 'Abscisse négative : gauche.'], ['C (−2 ; −5)', 2, 'Les deux coordonnées sont négatives.'], ['D (6 ; −1)', 3, 'Ordonnée négative : bas.'], ['E (−1 ; 7)', 1]] }),
    J('La chasse au trésor', 'Pars de l’origine : 3 pas à gauche, 2 pas en haut. Quelles sont les coordonnées du trésor ?', '(−3 ; 2).'),
    J('Le miroir', 'Quel est le symétrique du point (4 ; −3) par rapport à l’origine ?', '(−4 ; 3) : on prend l’opposé des deux coordonnées.'));

  /* ---------------------------------------------------------------- M3 Fractions */
  aug('M3.1', V('frac', 'Des fractions égales', { num: 2, den: 3, equiv: true }),
    J('La pizza partagée', 'Alice mange 2 parts d’une pizza coupée en 8, Bilal 1 part d’une pizza identique coupée en 4. Qui a mangé le plus ?', 'Autant : 2/8 = 1/4.'),
    J('Le simplificateur', 'Simplifie au maximum 36/48.', '3/4 (on divise par 12).'));
  aug('M3.2', V('frac', 'Comparer deux fractions', { num: 3, den: 4, compare: { num: 5, den: 8 } }),
    J('Le marathon', 'Ana a couru les 3/5 du parcours, Ben les 7/10. Qui est devant ?', 'Ben : 3/5 = 6/10 < 7/10.'),
    J('Plus ou moins que 1 ?', 'Classe en deux groupes : 7/6, 5/9, 11/11, 13/12, 2/3.', 'Plus petits que 1 : 5/9, 2/3 ; égal à 1 : 11/11 ; plus grands : 7/6, 13/12.'));
  aug('M3.3', V('prio', 'Additionner deux fractions', { steps: [['1/2 + 1/6', 'Les dénominateurs sont différents : 6 est un multiple de 2.'], ['«3/6» + 1/6', 'On écrit 1/2 avec 6 parts : 1/2 = 3/6.'], ['«4/6»', 'Même dénominateur : on additionne les numérateurs, 3 + 1 = 4.'], ['2/3', 'On simplifie par 2 : 4/6 = 2/3.']] }),
    J('Le gâteau', 'Lina mange 1/4 du gâteau, Sam 3/8. Quelle fraction ont-ils mangée ensemble ? Que reste-t-il ?', '1/4 + 3/8 = 5/8 ; il reste 3/8.'),
    J('L’erreur classique', 'Zoé écrit 1/3 + 1/3 = 2/6. A-t-elle raison ?', 'Non : 1/3 + 1/3 = 2/3. On n’additionne pas les dénominateurs.'));
  aug('M3.4', V('frac', 'La fraction d’une quantité', { num: 3, den: 4, of: 24, max: 1 }),
    J('La classe', 'Dans une classe de 28 élèves, les 3/7 font de la natation. Combien d’élèves ?', '28 ÷ 7 × 3 = 12 élèves.'),
    J('Le réservoir', 'Un réservoir de 50 L est rempli aux 4/5. Combien de litres manque-t-il ?', 'Il contient 40 L ; il manque 10 L.'));
  aug('M3.5', V('line', 'Les fractions sur la droite', { min: 0, max: 3, ticks: 12, step: 0.25, big: 4, value: 1.75, mode: 'frac', den: 4, label: 4 }),
    J('Le partage des pizzas', '7 pizzas pour 4 amis. Combien chacun en reçoit-il ? Écris-le en fraction et en décimal.', '7/4 = 1,75 pizza chacun.'),
    J('Le nombre caché', 'Quel nombre multiplié par 8 donne 6 ?', '6/8 = 3/4 = 0,75.'));
  aug('M3.6', V('barm', 'Le schéma du problème de Léa', { total: 'Argent de Léa : 120 €', segs: [['1/4 : jeux', 30, true], ['1/3 : vêtements', 40, true], ['Reste', 50, true]], steps: ['Jeux : 1/4 de 120 = 120 ÷ 4 = 30 €.', 'Vêtements : 1/3 de 120 = 120 ÷ 3 = 40 €.', 'Reste : 120 − 30 − 40 = 50 €, soit 5/12 de son argent.'] }),
    J('Le chocolat', 'Une tablette a 24 carrés. Tu en manges 1/3, ta sœur 1/4. Combien de carrés restent ?', '8 + 6 = 14 carrés mangés ; il en reste 10.'),
    J('Le livre', 'Tu as lu 2/5 d’un livre de 250 pages. Combien de pages te reste-t-il ?', '250 ÷ 5 × 2 = 100 pages lues ; il reste 150 pages.'));

  /* ---------------------------------------------------------------- M4 Proportionnalité */
  aug('M4.1', V('prop', 'Le tableau des pommes', { k: 3, n: 2, a: 'Masse (kg)', b: 'Prix (€)', unit: '€' }),
    J('Proportionnel ou pas ?', 'Un taxi demande 5 € de prise en charge puis 2 € par km. Le prix est-il proportionnel à la distance ?', 'Non : pour 0 km on paie déjà 5 €.'),
    J('Le goûter', '4 croissants coûtent 5 €. Combien coûtent 12 croissants ?', '15 € (3 fois plus).'));
  aug('M4.2', V('recipe', 'Adapter la recette des crêpes', { base: 4, items: [['Farine (g)', 200], ['Lait (mL)', 400], ['Œufs', 3]] }),
    J('La recette géante', 'Une recette pour 6 demande 300 g de farine. Combien pour 10 personnes ?', '50 g par personne ; 500 g.'),
    J('L’essence', 'Une voiture consomme 6 L pour 100 km. Combien pour 250 km ?', '15 L.'));
  aug('M4.3', V('pct', 'Le prix soldé', { total: 45, pct: 20, discount: true }),
    J('Le bon plan', 'Un jeu à 60 € : vaut-il mieux −25 % ou −15 € ?', 'Pareil : 25 % de 60 = 15 €.'),
    J('Les élèves', '30 % des 120 élèves de 5e viennent à vélo. Combien ?', '36 élèves.'));
  aug('M4.4', V('prop', 'L’échelle 1/25 000', { k: 250, n: 4, a: 'cm sur la carte', b: 'm en réalité', unit: 'm' }),
    J('La randonnée', 'Sur une carte au 1/25 000, le sentier mesure 12 cm. Quelle distance réelle ?', '12 × 250 m = 3 000 m = 3 km.'),
    J('La maquette', 'Une maquette de voiture au 1/43 mesure 10 cm. Quelle est la longueur de la vraie voiture ?', '430 cm = 4,30 m.'));
  aug('M4.5', V('barm', 'Partager selon un ratio 2 : 3', { total: '40 billes', segs: [['Toi : 2 parts', 16, true], ['Ton ami : 3 parts', 24, true]], steps: ['2 + 3 = 5 parts égales.', 'Une part : 40 ÷ 5 = 8 billes.', 'Toi : 2 × 8 = 16 ; ton ami : 3 × 8 = 24.'] }),
    J('Le sirop', 'Pour un sirop au ratio 1 : 6, combien de sirop dans une carafe de 1,4 L ?', '7 parts de 0,2 L : 0,2 L de sirop.'),
    J('La peinture', 'Pour faire du vert, on mélange bleu et jaune au ratio 3 : 2. Avec 9 pots de bleu, combien de jaune ?', '6 pots de jaune.'));

  /* ---------------------------------------------------------------- M5 Statistiques et probabilités */
  aug('M5.1', V('chart', 'Le sport préféré de la classe', { cats: [['Foot', 12], ['Basket', 6], ['Natation', 7], ['Danse', 5]], max: 15 }),
    J('Le sondage', 'Sur 40 élèves, 10 préfèrent la musique. Quelle fréquence en pourcentage ?', '10/40 = 25 %.'),
    J('Le total', 'Les fréquences d’un sondage sont 35 %, 40 % et une valeur cachée. Laquelle ?', '25 % (100 − 35 − 40).'));
  aug('M5.2', V('chart', 'La moyenne et la note manquante', { cats: [['C1', 12], ['C2', 15], ['C3', 9], ['C4', 14]], mean: true, target: 13, max: 20 }),
    J('La note magique', 'Tes notes : 11, 14, 12. Quelle note faut-il au 4e contrôle pour avoir 13 de moyenne ?', '15 : il faut 52 points en tout, tu en as 37.'),
    J('La pluie', 'Il est tombé 0, 4, 10, 6 et 5 mm de pluie en 5 jours. Moyenne ?', '25 ÷ 5 = 5 mm par jour.'));
  aug('M5.3', V('chart', 'Diagramme en bâtons des transports', { cats: [['À pied', 8], ['Voiture', 10], ['Bus', 5], ['Vélo', 2]], max: 12 }),
    J('Le camembert', 'Dans un diagramme circulaire, quel angle pour 1/4 des élèves ? Pour la moitié ?', '90° ; 180°.'),
    J('Le bon graphique', 'Pour suivre ta taille de 6 à 12 ans, quel graphique choisis-tu ?', 'Une courbe (évolution dans le temps).'));
  aug('M5.4', V('proba', 'Lancer le dé', { dice: true }),
    J('Certain ou impossible ?', 'Avec un dé à 6 faces : « obtenir un nombre plus petit que 7 » ; « obtenir 0 ». Classe ces événements.', 'Le premier est certain, le second impossible.'),
    J('Pile ou face', 'Tu as obtenu 5 fois « pile » de suite. Au 6e lancer, « face » est-il plus probable ?', 'Non : chaque lancer a toujours une chance sur deux.'));
  aug('M5.5', V('proba', 'Tirer des billes dans un sac', { bag: [['rouge', 3], ['bleue', 5]] }),
    J('Le sac de bonbons', '4 bonbons à la fraise, 6 au citron, 2 à la menthe. Probabilité de tirer un bonbon à la menthe ?', '2/12 = 1/6.'),
    J('La roue', 'Une roue a 8 secteurs égaux dont 3 gagnants. Probabilité de perdre ?', '5/8.'));

  /* ---------------------------------------------------------------- M6 Symétrie centrale */
  aug('M6.1', V('symc', 'Le demi-tour autour de O', { n: 9, cells: ['1,1', '2,1', '1,2', '1,3', '3,2'] }),
    J('Les cartes à jouer', 'Pourquoi un roi de carreau dessiné « tête en haut et tête en bas » se lit-il dans les deux sens ?', 'La carte a un centre de symétrie : un demi-tour la laisse identique.'),
    J('Miroir ou demi-tour ?', 'Une lettre « b » devient « q » après un demi-tour et « d » dans un miroir vertical. Vérifie avec ta main.', 'Demi-tour : b → q ; miroir : b → d.'));
  aug('M6.2', V('symc', 'Construire le symétrique d’un point', { n: 9, cells: ['1,2'] }),
    J('Le milieu', 'A est à 3,5 cm de O. A’ est son symétrique par rapport à O. Que vaut AA’ ?', '7 cm.'),
    J('Retrouver le centre', 'On connaît A et son image A’. Comment retrouver O ?', 'O est le milieu du segment [AA’].'));
  aug('M6.3', V('symc', 'Le symétrique d’une figure', { n: 9, cells: ['1,1', '2,1', '3,1', '1,2', '1,3', '2,3'] }),
    J('La maison renversée', 'Le symétrique d’une maison par rapport à un point a-t-il le toit en haut ?', 'Non : il est la tête en bas (demi-tour).'),
    J('Le cercle', 'Un cercle de centre C et de rayon 2 cm a pour image un cercle de quel rayon ?', '2 cm, de centre C’ symétrique de C.'));
  aug('M6.4', V('symc', 'Mesurer avant et après', { n: 9, cells: ['0,0', '1,0', '2,0', '3,0', '0,1'] }),
    J('Les longueurs', 'ABC a des côtés de 3, 4 et 5 cm. Quelles sont les longueurs de son symétrique ?', '3, 4 et 5 cm : les longueurs sont conservées.'),
    J('Les rails', 'Un segment et son image sont-ils parallèles ?', 'Oui, toujours (ou sur la même droite).'));
  aug('M6.5', V('sort', 'A-t-elle un centre de symétrie ?', { cats: ['Oui', 'Non'], items: [['La lettre S', 0], ['La lettre A', 1, 'Elle a un axe, pas de centre.'], ['La lettre N', 0], ['Le cercle', 0, 'Son centre.'], ['Le triangle équilatéral', 1, 'Un demi-tour le retourne pointe en bas.'], ['Le parallélogramme', 0, 'Le point d’intersection des diagonales.'], ['La lettre Z', 0]] }),
    J('Le mot magique', 'Quel mot, écrit en majuscules, reste le même après un demi-tour : NON, SOS ou OUI ?', 'SOS (et NON aussi : N, O, N ont un centre de symétrie et le mot se lit pareil).'),
    J('L’heure miroir', 'Sur un réveil digital, 11:11 tourné d’un demi-tour reste-t-il 11:11 ?', 'Oui : 1 et : ont un centre de symétrie, et l’ordre des chiffres se retourne aussi.'));

  /* ---------------------------------------------------------------- M7 Triangles et angles */
  aug('M7.1', V('tri', 'Les trois bâtons', { a: 8, b: 3, c: 4 }),
    J('Le chemin le plus court', 'Pour aller de la maison à l’école, faut-il mieux aller tout droit ou passer par la boulangerie qui n’est pas sur le trajet ?', 'Tout droit : c’est l’inégalité triangulaire, un côté est plus court que la somme des deux autres.'),
    J('Le troisième côté', 'Un triangle a deux côtés de 5 cm et 8 cm. Donne toutes les longueurs entières possibles du troisième.', 'De 4 à 12 cm (strictement entre 3 et 13).'));
  aug('M7.2', V('tri', 'Construire avec trois longueurs', { a: 6, b: 4, c: 5 }),
    J('Le triangle géant', 'Peut-on construire un triangle de côtés 10 cm, 10 cm et 19 cm ?', 'Oui : 19 < 20.'),
    J('Le plus long', 'Avec des côtés de 7 et 7 cm, le troisième peut-il mesurer 14 cm ?', 'Non : 14 = 7 + 7, les points sont alignés.'));
  aug('M7.3', V('angle', 'La somme des angles d’un triangle', { deg: 50, b: 70, triangle: true }),
    J('Le triangle impossible', 'Peut-on avoir un triangle avec deux angles obtus ?', 'Non : deux angles de plus de 90° font déjà plus de 180°.'),
    J('L’isocèle', 'Un triangle isocèle a deux angles de 65°. Le troisième ?', '50° (180 − 130).'));
  aug('M7.4', V('paral', 'Les angles et les droites parallèles', { t: 60, kind: 'alt' }),
    J('Les rails du train', 'Une route coupe deux rails parallèles et fait un angle de 70° avec le premier. Quel angle avec le second (alternes-internes) ?', '70°.'),
    J('Le Z caché', 'Dans la lettre Z, où se cachent deux angles alternes-internes ?', 'Les deux angles aigus du Z, de part et d’autre de la barre oblique.'));
  aug('M7.5', V('angle', 'Le triangle rectangle', { deg: 90, b: 30, triangle: true }),
    J('L’équerre', 'Une équerre a des angles de 90° et 60°. Quel est le troisième ?', '30°.'),
    J('La démonstration express', 'ABC a Â = 40° et B̂ = 50°. Le triangle est-il rectangle ?', 'Oui : Ĉ = 180 − 40 − 50 = 90°.'));

  /* ---------------------------------------------------------------- M8 Parallélogrammes */
  aug('M8.1', V('para', 'Les propriétés du parallélogramme', { a: 6, c: 4, ang: 60 }),
    J('Les angles cachés', 'Dans un parallélogramme, un angle mesure 70°. Que mesurent les trois autres ?', '70°, 110° et 110°.'),
    J('Le milieu', 'Les diagonales d’un parallélogramme mesurent 8 cm et 6 cm. À quelle distance du centre sont les sommets ?', '4 cm pour deux d’entre eux, 3 cm pour les deux autres.'));
  aug('M8.2', V('para', 'Construire un parallélogramme', { a: 5, c: 3, ang: 75 }),
    J('Le quatrième sommet', 'A, B et C sont trois sommets du parallélogramme ABCD. Comment placer D au compas ?', 'Arc de centre A et de rayon BC, arc de centre C et de rayon AB : D est l’intersection.'),
    J('Les deux méthodes', 'Cite deux façons de construire un parallélogramme.', 'Avec le compas (côtés opposés égaux) ou avec deux diagonales de même milieu.'));
  aug('M8.3', V('para', 'Rectangle, losange ou carré ?', { a: 5, c: 5, ang: 90 }),
    J('Qui suis-je ?', 'Je suis un parallélogramme. Mes diagonales sont perpendiculaires mais pas de même longueur.', 'Un losange.'),
    J('Le cerf-volant', 'Un carré est-il un losange ? Un losange est-il un carré ?', 'Un carré est toujours un losange ; un losange n’est un carré que s’il a un angle droit.'));
  aug('M8.4', V('sort', 'Quelle est sa nature ?', { cats: ['Rectangle', 'Losange', 'Carré', 'Quelconque'], items: [['Parallélogramme avec un angle droit', 0], ['Parallélogramme aux diagonales perpendiculaires', 1], ['Parallélogramme aux diagonales égales et perpendiculaires', 2], ['Parallélogramme aux côtés consécutifs égaux', 1, 'Deux côtés consécutifs égaux suffisent.'], ['Parallélogramme sans propriété de plus', 3]] }),
    J('Le détective', 'ABCD a des diagonales de même milieu et de même longueur. Quelle est sa nature ?', 'Un rectangle.'),
    J('La table', 'Comment vérifier qu’un plateau de table rectangulaire est bien rectangle avec un mètre ruban seulement ?', 'On mesure les deux diagonales : elles doivent être égales (et les côtés opposés aussi).'));

  /* ---------------------------------------------------------------- M9 Aires et volumes */
  aug('M9.1', V('tarea', 'Du rectangle au triangle', { shape: 'tri', b: 6, h: 4 }),
    J('Le voilier', 'Une voile triangulaire a une base de 3 m et une hauteur de 5 m. Quelle surface de tissu ?', '3 × 5 ÷ 2 = 7,5 m².'),
    J('Le parallélogramme penché', 'On penche un parallélogramme sans changer sa base ni sa hauteur. Son aire change-t-elle ?', 'Non : aire = base × hauteur.'));
  aug('M9.2', V('circle', 'Le cercle et le disque', { r: 3 }),
    J('La roue de vélo', 'Une roue a un diamètre de 70 cm. Quelle distance parcourt-elle en un tour ?', 'π × 70 ≈ 220 cm, soit 2,2 m.'),
    J('La pizza', 'Une pizza de 30 cm de diamètre ou deux pizzas de 15 cm : laquelle a le plus de surface ?', 'La grande : π × 15² ≈ 707 cm² contre 2 × π × 7,5² ≈ 353 cm².'));
  aug('M9.3', V('prism', 'Prismes et cylindres', { base: 'tri', Ab: 6, h: 3 }),
    J('Le compteur de faces', 'Combien de faces, d’arêtes et de sommets a un prisme à base triangulaire ?', '5 faces, 9 arêtes, 6 sommets.'),
    J('L’étiquette', 'Une boîte de conserve a un rayon de 4 cm. Quelle longueur doit avoir l’étiquette pour en faire le tour ?', '2 × π × 4 ≈ 25,1 cm.'));
  aug('M9.4', V('prism', 'Remplir un cylindre étage par étage', { base: 'cyl', Ab: 28, h: 5 }),
    J('La boîte de chocolats', 'Une boîte en prisme a une base triangulaire de 20 cm² et une longueur de 15 cm. Volume ?', '300 cm³.'),
    J('Le verre d’eau', 'Un verre cylindrique a une base de 30 cm² et 10 cm de haut. Contient-il 25 cL ?', 'Oui : 300 cm³ = 30 cL.'));
  aug('M9.5', V('units', 'Le tableau des contenances', { kind: 'cap', value: 2.5, unit: 'L' }),
    J('La piscine', 'Une piscine contient 50 m³. Combien de litres ?', '50 000 L.'),
    J('Le carrelage', 'Une pièce de 3 m² : combien de carreaux de 10 cm × 10 cm (1 dm²) ?', '300 carreaux (3 m² = 300 dm²).'));

  /* ---------------------------------------------------------------- M10 Algorithmique */
  aug('M10.1', V('poly', 'Le lutin trace un polygone', { n: 6 }),
    J('L’étoile', 'Le lutin répète 5 fois : avancer de 100, tourner de 144°. Que dessine-t-il ?', 'Une étoile à 5 branches.'),
    J('Le cercle presque parfait', 'Que se passe-t-il si on répète 72 fois : avancer de 5, tourner de 5° ?', 'On obtient presque un cercle (72 × 5 = 360).'));
  aug('M10.2', V('cond', 'Le programme qui choisit', { n: 12, th: 10, labels: ['« Gagné ! »', '« Essaie encore. »'] }),
    J('Le quiz', 'Programme : si réponse = 56 alors dire « Bravo » sinon dire « Faux ». Que dit le lutin pour 54 ?', '« Faux ».'),
    J('Le bug', 'Un robot doit s’arrêter si un obstacle est à moins de 10 cm, mais le test est « si distance > 10 alors s’arrêter ». Que se passe-t-il ?', 'Il s’arrête loin des obstacles et fonce dedans quand il est près : le test est inversé.'));
  aug('M10.3', V('seq', 'La vie d’une variable « score »', { stages: [['🏁', 'Départ', 'Quand le drapeau vert est cliqué : mettre score à 0.'], ['🍎', 'Une pomme attrapée', 'Ajouter 1 à score : score vaut 1.'], ['🍎', 'Encore une', 'Ajouter 1 à score : score vaut 2.'], ['❓', 'Le test', 'Si score = 10 alors dire « Gagné ! ». Ici score vaut 2 : on continue.'], ['🏆', 'Fin', 'À la 10e pomme, le test est vrai : le jeu s’arrête.']] }),
    J('La boîte qui change', 'x vaut 3. On fait : mettre x à x + 4, puis mettre x à x × 2. Que vaut x ?', '14 ((3 + 4) × 2).'),
    J('Le compte à rebours', 'mettre n à 10 ; répéter jusqu’à n = 0 : dire n, ajouter −1 à n. Combien de nombres sont dits ?', '10 nombres (de 10 à 1).'));
  aug('M10.4', V('coord', 'Programmer le robot', { target: [5, 4] }),
    J('Le programme le plus court', 'Le robot est en (0 ; 0) et doit aller en (3 ; 2). Combien de déplacements au minimum ?', '5 déplacements (3 à droite, 2 en haut).'),
    J('Le carré du robot', 'Écris un programme avec une boucle pour que le robot parcoure un carré de 2 cases de côté.', 'Répéter 4 fois : avancer de 2, tourner de 90°.'));
})(typeof window !== 'undefined' ? window : globalThis);
