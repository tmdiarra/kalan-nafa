/* 6e Mathématiques M1 à M4 : Nombres entiers, nombres décimaux, opérations décimales, divisions euclidienne et décimale. */
(function (root) {
  'use strict';
  var B = root.C6B, z = B.z, D = B.D, R = B.R, K = B.K, W = B.W, M = B.M, E = B.E, P = B.P, L = B.L, T = B.T, Q = B.Q, X = B.X;

  /* ======================================================================== M1 */
  B.add({
    id: 'M1', disc: 'ma', tri: [1], weeks: '4 semaines', skills: ['6e.ma.nombres-entiers'],
    title: 'Nombres entiers et numération jusqu’au milliard',
    comp: 'Utiliser et représenter les grands nombres entiers ; comprendre la valeur des chiffres selon leur position ; comparer, ranger et encadrer.',
    enjeu: 'Maîtriser le système décimal de position pour appréhender les grandes quantités du monde réel (distances astronomiques, populations).',
    eval: 'Évaluation chiffrée sur la lecture, l’écriture, la décomposition et le rangement de grands nombres.',
    pre: 'Nombres entiers jusqu’au million (CM2).',
    voc: 'classe, unité, dizaine, centaine, millier, million, milliard, rang, décomposition, ordre de grandeur',
    allo: 'Tableau de numération tricolore avec groupements par trois chiffres, réglettes de manipulation.',
    mat: 'Tableaux de numération plastifiés, cartes chiffres, données réelles (populations mondiales).',
    competences: [
      ['Lire et écrire les grands nombres', 'Écrire en chiffres avec les espaces réglementaires et en lettres.'],
      ['Comprendre la numération de position', 'Distinguer chiffre des dizaines de mille et nombre de dizaines de mille.'],
      ['Décomposer un entier', 'Écrire sous forme additive et multiplicative canonique.'],
      ['Comparer et ranger', 'Utiliser les symboles <, > et intercaler sur une demi-droite graduée.']
    ],
    notions: ['Les classes d’unités, mille, millions, milliards', 'Chiffre de... vs Nombre de...', 'Décomposition polynomiale', 'Repérage sur axe gradué'],
    seances: [
      z(1, 'Les grands nombres : millions et milliards', 55,
        ['Lire et écrire les nombres jusqu’au milliard en respectant les espaces de classe.', 'Associer écriture en chiffres et en lettres.'],
        'Tableau de numération géant, articles de presse sur la population mondiale.',
        [['Lancement', 10, 'Quel est le nombre d’habitants sur Terre ? (environ 8 milliards). Observation du nombre.'], ['Manipulation', 20, 'Placer des nombres dans les 4 classes : unités simples, mille, millions, milliards.'], ['Entraînement', 15, 'Écriture en chiffres avec espaces obligatoires et dictée de nombres.'], ['Trace', 10, 'Tableau de numération de référence et règle des espaces.']],
        ['Tableau de numération individuel sous pochette effaçable.', 'Écrire la distance Terre-Lune et Terre-Soleil en kilomètres.'],
        'Critère : respect strict des tranches de 3 chiffres et orthographe des nombres.', 'Tableau de numération jusqu’au milliard.',
        'Pour lire et écrire facilement les grands nombres, on regroupe les chiffres par trois à partir de la droite en laissant un espace entre chaque classe.',
        [T(['Classe des milliards', 'Classe des millions', 'Classe des mille', 'Classe des unités'], [['c / d / u', 'c / d / u', 'c / d / u', 'c / d / u'], ['8', '1 5 0', '4 2 0', '0 0 0']], 'Les 4 grandes classes de la numération entière'),
          K(['On laisse un espace entre chaque groupe de 3 chiffres : 8 150 420 000.', 'Les mots « million » et « milliard » sont des noms : ils prennent un « s » au pluriel.'])],
        [Q('Comment s’écrit correctement le nombre douze millions trois cent mille ?', ['12300000', '12 300 000', '123000', '1 230 000'], 1, 'L’espace sépare les classes de 3 chiffres.'),
          Q('Dans le nombre 45 607 890, quel est le chiffre des millions ?', ['4', '5', '6', '0'], 1, '5 est le chiffre des unités de millions.')],
        [['Classe', 'Chaque groupe de trois rangs (unités, dizaines, centaines) dans notre système décimal.']]),
      z(2, 'Chiffre de... et nombre de...', 55,
        ['Distinguer sans hésiter le chiffre d’un rang et le nombre total d’unités de ce rang.', 'Comprendre les groupements par 10, 100, 1 000.'],
        'Billets factices de 10 €, 100 €, 1 000 €.',
        [['Situation problème', 10, 'Pour payer 45 300 €, de combien de billets de 100 € a-t-on besoin ?'], ['Recherche', 20, 'Distinguer : le chiffre des centaines est 3, mais il y a 453 centaines en tout.'], ['Formalisation', 15, 'Technique du cache sur le tableau de numération.'], ['Trace', 10, 'Exemples rédigés et règle d’or.']],
        ['Technique visuelle du doigt qui masque les chiffres à droite du rang demandé.', 'Résoudre le problème avec des billets de 10 € et de 1 000 €.'],
        'Critère : 4 conversions justes sur 5.', 'Fiche méthode « Chiffre vs Nombre de ».',
        'Le chiffre est le symbole placé dans une colonne ; le nombre de représente la quantité totale d’unités de cette colonne contenue dans le nombre.',
        [E('Exemple dans 24 580', ['Le chiffre des centaines est 5.', 'Le nombre de centaines est 245 (car 24 580 = 245 × 100 + 80).', 'Le chiffre des dizaines de mille est 2 ; le nombre de dizaines de mille est 2.'])],
        [Q('Dans 34 250, quel est le nombre de centaines ?', ['2', '342', '34', '50'], 1, 'Il y a 342 centaines complètes (342 × 100 = 34 200).'),
          Q('Dans 7 890 000, quel est le chiffre des dizaines de mille ?', ['7', '8', '9', '0'], 2, '9 est dans la colonne des dizaines de mille.')],
        [['Rang', 'Position occupée par un chiffre dans l’écriture d’un nombre.']]),
      z(3, 'Décomposer un grand nombre', 55,
        ['Écrire un entier sous forme de décomposition additive et multiplicative.', 'Reconstruire un nombre à partir de sa décomposition.'],
        'Fiches décomposition, ardoises.',
        [['Défi ardoise', 10, 'Écrire 5 402 000 sous forme de multiplication par 1 000 000, 100 000...'], ['Entraînement', 20, 'Passer de l’écriture développée à l’écriture décimale standard.'], ['Attention au zéro', 15, 'Traiter les rangs contenant un zéro intermédiaire.'], ['Trace', 10, 'Modèle de décomposition canonique.']],
        ['Couleurs associées à chaque puissance de 10.', 'Décomposer en puissances de dix (initiation notation scientifique).'],
        'Critère : décomposition exacte sans oubli des rangs nuls.', 'Fiche modèle de décomposition.',
        'Décomposer un nombre, c’est faire apparaître la valeur de chaque chiffre selon sa position dans le système décimal.',
        [R('Décomposition canonique', ['3 405 200 = (3 × 1 000 000) + (4 × 100 000) + (5 × 1 000) + (2 × 100)', 'Le zéro indique qu’il n’y a aucune dizaine de mille et aucune dizaine simple.'])],
        [Q('Que vaut (5 × 1 000 000) + (7 × 10 000) + (3 × 100) ?', ['5 700 300', '5 070 300', '570 300', '5 073 000'], 1, 'Attention aux zéros dans les rangs des centaines de mille et des milliers.'),
          Q('Dans la décomposition de 4 020 000, quel terme correspond au chiffre 2 ?', ['2 × 1 000', '2 × 10 000', '2 × 100 000', '2 × 100'], 1, '2 est au rang des dizaines de mille.')],
        [['Décomposition', 'Écriture d’un nombre sous forme d’une somme de produits par les unités de numération.']]),
      z(4, 'Comparer, ranger et encadrer', 55,
        ['Comparer deux grands nombres à l’aide des symboles < et >.', 'Ranger par ordre croissant ou décroissant et encadrer à la centaine de mille ou au million près.'],
        'Cartes des pays du monde avec leur superficie et leur population.',
        [['Rappel', 10, 'Méthode de comparaison : nombre de chiffres d’abord, puis chiffres de gauche à droite.'], ['Activité en binômes', 20, 'Classer six pays du plus peuplé au moins peuplé.'], ['Encadrement', 15, 'Encadrer la population de la France (68 000 000) au million près.'], ['Synthèse', 10, 'Règles de comparaison et d’encadrement.']],
        ['Aligner verticalement les nombres sur un quadrillage pour comparer chiffre par chiffre.', 'Placer les nombres sur une demi-droite graduée adaptée.'],
        'Critère : rangement sans erreur et encadrement correct.', 'Fiche synthèse « Comparer et encadrer ».',
        'Pour comparer des entiers, on regarde d’abord celui qui a le plus grand nombre de chiffres ; s’ils en ont autant, on compare les chiffres de gauche à droite.',
        [K(['1. Le nombre qui a le plus de chiffres est toujours le plus grand (ex : 10 000 > 9 999).', '2. Si le nombre de chiffres est égal, on compare de gauche à droite le premier chiffre différent.', '3. Encadrer au million près : 45 000 000 < 45 320 000 < 46 000 000.'])],
        [Q('Lequel de ces nombres est le plus grand ?', ['9 876 543', '10 120 000', '8 999 999', '9 990 000'], 1, '10 120 000 compte 8 chiffres, les autres seulement 7.'),
          Q('Quel est l’encadrement de 7 450 000 au million près ?', ['7 000 000 < 7 450 000 < 8 000 000', '7 400 000 < 7 450 000 < 7 500 000', '7 449 000 < 7 450 000 < 7 451 000', '6 000 000 < 7 450 000 < 8 000 000'], 0, 'Les deux multiples consécutifs d’un million sont 7 et 8 millions.')],
        [['Ordre croissant', 'Du plus petit au plus grand.']])
    ],
    ex: [
      X('Écris en chiffres avec les espaces : sept millions quarante-deux mille cinq.', '7 042 005', 'Attention aux zéros des centaines de mille et des dizaines.', '7 042 005 (les classes de trois chiffres sont respectées).'),
      X('Quel est le nombre de dizaines dans 1 250 ?', '125', '1 250 = 125 × 10.', '125 dizaines.', ['125', '5', '12', '1 250']),
      X('Complète avec le bon symbole (< ou >) : 14 050 000 (...) 14 049 999', '>', 'Compare au rang des milliers : 50 > 49.', '> (14 050 000 est supérieur à 14 049 999).', ['<', '>', '='])
    ],
    cards: [
      ['Combien de zéros compte un million ?', '6 zéros (1 000 000).'],
      ['Combien de zéros compte un milliard ?', '9 zéros (1 000 000 000).'],
      ['Quelle est la différence entre chiffre et nombre ?', 'Le chiffre est un symbole de 0 à 9 ; le nombre représente une quantité.'],
      ['Comment compare-t-on deux entiers ayant le même nombre de chiffres ?', 'On compare leurs chiffres un par un en partant de la gauche.'],
      ['Que signifie encadrer un nombre au millier près ?', 'Trouver le multiple de 1 000 immédiatement inférieur et celui immédiatement supérieur.']
    ],
    exam: {
      title: 'Évaluation M1 : Grands nombres et numération', mins: 50,
      parts: [
        ['Écriture et lecture des entiers', 'Écrire en chiffres et en lettres', 5, 'Écris en chiffres avec les espaces obligatoires : (1) Douze millions quatre cent mille trois cents ; (2) Trois milliards cinquante millions.', '(1) 12 400 300 ; (2) 3 050 000 000.'],
        ['Numération de position', 'Identifier chiffre de et nombre de', 5, 'Dans le nombre 84 509 230 : quel est le chiffre des centaines de mille ? Quel est le nombre total de milliers ?', 'Chiffre des centaines de mille : 5 ; nombre total de milliers : 84 509.'],
        ['Décomposition et recomposition', 'Passer d’une forme à l’autre', 5, 'Donne la décomposition canonique de 4 080 300 et recompose : (6 × 10 000 000) + (9 × 100 000) + (4 × 10).', 'Décomposition : (4 × 1 000 000) + (8 × 10 000) + (3 × 100) ; Recomposition : 60 900 040.'],
        ['Comparaison et encadrement', 'Ranger et encadrer des entiers', 5, 'Range par ordre croissant : 4 502 000 ; 4 500 999 ; 4 520 000 ; 4 099 999. Encadre 4 502 000 à la centaine de mille près.', 'Rangement : 4 099 999 < 4 500 999 < 4 502 000 < 4 520 000. Encadrement : 4 500 000 < 4 502 000 < 4 600 000.']
      ],
      rubric: [['Rigueur d’écriture et des espaces', 5], ['Maîtrise de la numération de position', 5], ['Exactitude des décompositions', 5], ['Rangement et encadrements corrects', 5]]
    }
  });

  /* ======================================================================== M2 */
  B.add({
    id: 'M2', disc: 'ma', tri: [1], weeks: '4 semaines', skills: ['6e.ma.decimaux', '6e.ma.fractions-decimales'],
    title: 'Nombres décimaux et repérage sur axe gradué',
    comp: 'Comprendre et utiliser les nombres décimaux ; faire le lien avec les fractions décimales ; repérer et placer sur une demi-droite graduée.',
    enjeu: 'Comprendre que les décimaux permettent de mesurer des grandeurs continues avec une précision infinie entre deux entiers.',
    eval: 'Contrôle écrit sur l’écriture décimale, les fractions décimales et le repérage sur axe.',
    pre: 'Fractions décimales simples (dixièmes, centièmes) de CM2.',
    voc: 'partie entière, partie décimale, dixième, centième, millième, virgule, abscisse, graduation, encadrement',
    allo: 'Bandes unités partagées en 10 et 100, droite graduée géante à curseur mobile.',
    mat: 'Papier millimétré, règles graduées en cm et mm, loupes de graduation.',
    competences: [
      ['Comprendre la partie décimale', 'Identifier la valeur de chaque chiffre après la virgule.'],
      ['Lier écriture à virgule et fraction décimale', 'Passer de 3,45 à 3 + 45/100 ou 345/100.'],
      ['Placer sur une demi-droite graduée', 'Lire et associer l’abscisse d’un point.'],
      ['Comparer des décimaux', 'Ne pas se fier à la longueur de l’écriture décimale (3,4 > 3,385).']
    ],
    notions: ['Partie entière et partie décimale', 'Fractions décimales', 'Abscisse d’un point', 'Zéros inutiles et comparaison'],
    seances: [
      z(1, 'La naissance des décimaux : dixièmes, centièmes, millièmes', 55,
        ['Comprendre le sens de la virgule et des rangs décimaux.', 'Passer de l’unité au dixième (÷10) et au centième (÷100).'],
        'Carrés unités découpés en 10 bandes et 100 carreaux.',
        [['Situation', 10, 'Mesurer une longueur comprise entre 7 cm et 8 cm : besoin d’une unité plus petite (le millimètre = dixième de cm).'], ['Manipulation', 20, 'Colorier 3 dixièmes et 5 centièmes d’un carré unité.'], ['Écriture', 15, 'Noter en fraction (35/100) et avec une virgule (0,35).'], ['Trace', 10, 'Tableau de numération avec la partie décimale.']],
        ['Matériel de manipulation carré unité / barres de dixièmes.', 'Explorer les millièmes et dix-millièmes.'],
        'Critère : identification exacte des dixièmes (1er chiffre après la virgule) et centièmes (2e chiffre).', 'Tableau des rangs décimaux.',
        'Un nombre décimal est composé d’une partie entière (à gauche de la virgule) et d’une partie décimale (à droite de la virgule).',
        [T(['Centaines', 'Dizaines', 'Unités', ',', 'Dixièmes (1/10)', 'Centièmes (1/100)', 'Millièmes (1/1 000)'], [['', '4', '7', ',', '3', '8', '5']], 'Tableau de numération décimale'),
          K(['1 unité = 10 dixièmes = 100 centièmes = 1 000 millièmes.', '47,385 = 47 unités + 3 dixièmes + 8 centièmes + 5 millièmes.'])],
        [Q('Dans 12,854 quel est le chiffre des centièmes ?', ['1', '8', '5', '4'], 2, '5 est le deuxième chiffre après la virgule.'),
          Q('Combien de centièmes y a-t-il dans une unité entière ?', ['10', '100', '1 000', '0,1'], 1, '1 unité = 100 centièmes.')],
        [['Partie décimale', 'Partie d’un nombre située à droite de la virgule, inférieure à 1.']]),
      z(2, 'Écriture à virgule et fractions décimales', 55,
        ['Passer d’une écriture décimale à une fraction décimale et inversement.', 'Décomposer un décimal sous forme fractionnaire.'],
        'Cartes recto-verso écriture à virgule / fraction.',
        [['Lancement', 10, 'Que vaut 7/10 en écriture à virgule ? (0,7). Et 3/100 ? (0,03).'], ['Atelier', 20, 'Associer les différentes écritures d’un même nombre : 2,45 = 2 + 4/10 + 5/100 = 245/100.'], ['Entraînement', 15, 'Exercices de passage d’une forme à l’autre sur ardoise.'], ['Synthèse', 10, 'Formules d’équivalence et trace écrite.']],
        ['Cartes de conversion graduées avec aide visuelle.', 'Décomposer des nombres comportant des zéros intercalés (ex : 4,008).'],
        'Critère : 5 conversions réussies sur 5.', 'Fiche d’équivalences fractions / décimaux.',
        'Tout nombre décimal peut s’écrire sous la forme d’une fraction décimale (dont le dénominateur est 10, 100, 1 000...).',
        [R('Les différentes écritures de 3,48', ['Écriture décimale : 3,48', 'Fraction décimale globale : 348 / 100', 'Somme entier + fractions : 3 + 4/10 + 8/100', 'Somme entier + fraction : 3 + 48/100'])],
        [Q('Comment s’écrit 45/100 sous forme de nombre à virgule ?', ['45,0', '4,5', '0,45', '0,045'], 2, '45 centièmes = 0,45.'),
          Q('Que vaut 3 + 7/1 000 ?', ['3,7', '3,07', '3,007', '37/1000'], 2, 'Le 7 est au rang des millièmes (3e chiffre après la virgule).')],
        [['Fraction décimale', 'Fraction dont le dénominateur est 10, 100, 1 000...']]),
      z(3, 'Repérer et placer sur une demi-droite graduée', 55,
        ['Lire l’abscisse d’un point sur un axe gradué.', 'Placer précisément un nombre décimal en observant le pas de graduation.'],
        'Bandes de papier avec différentes échelles de graduation.',
        [['Observation', 10, 'Observer une règle graduée : combien de petits traits entre 4 et 5 ? (10 traits, donc chaque trait vaut 0,1).'], ['Méthode en 3 étapes', 20, '1. Repérer l’écart entre deux entiers. 2. Compter le nombre de sous-graduations. 3. Calculer la valeur d’un pas.'], ['Entraînement', 15, 'Placer les points A(3,4), B(3,85), C(4,15).'], ['Trace', 10, 'Schéma d’axe gradué et notion d’abscisse.']],
        ['Droites à gros repères avec dixièmes déjà numérotés.', 'Zoomer entre 3,4 et 3,5 pour placer des centièmes.'],
        'Critère : lecture et placement exacts de trois points décimaux.', 'Fiche repérage sur axe gradué.',
        'Sur une demi-droite graduée, chaque point est repéré par un nombre unique appelé son abscisse.',
        [D('L’**abscisse** d’un point est le nombre qui permet de repérer sa position sur une droite graduée par rapport à l’origine.', 'L’abscisse'),
          K(['Pour trouver la valeur d’une graduation : on divise la distance entre deux repères connus par le nombre d’intervalles.', 'Si 1 unité est partagée en 10 parts égales, chaque graduation vaut 0,1.'])],
        [Q('Sur un axe, entre 2 et 3 il y a 10 intervalles égaux. Quelle est l’abscisse du 4e trait après 2 ?', ['2,04', '2,4', '2,14', '6'], 1, 'Chaque trait vaut 0,1, donc 2 + 0,4 = 2,4.'),
          Q('Si le point M est situé à mi-chemin entre 5,6 et 5,7, son abscisse est :', ['5,65', '5,60', '5,75', '5,13'], 0, 'Le milieu entre 5,60 et 5,70 est 5,65.')],
        [['Abscisse', 'Nombre qui repère la position d’un point sur un axe gradué.']]),
      z(4, 'Comparer, ranger et encadrer des décimaux', 55,
        ['Comparer deux décimaux sans tomber dans le piège de la longueur.', 'Utiliser des zéros inutiles pour faciliter la comparaison ; encadrer et intercaler.'],
        'Fiche piège : « Est-ce que 3,125 est plus grand que 3,2 ? » (Non !)',
        [['Défi de classe', 10, 'Quel est le plus grand : 3,2 ou 3,125 ? Vote et débat.'], ['Démonstration', 20, 'Aligner les parties entières, puis comparer les dixièmes : 2 dixièmes > 1 dixième ! Ajouter des zéros : 3,200 > 3,125.'], ['Entraînement', 15, 'Ranger six décimaux par ordre croissant.'], ['Synthèse', 10, 'Règle d’or de comparaison des décimaux.']],
        ['Ajouter systématiquement des zéros à droite pour avoir le même nombre de chiffres après la virgule.', 'Intercaler trois décimaux entre 7,8 et 7,9.'],
        'Critère : comparaison exacte justifiée par les rangs décimaux.', 'Règle de comparaison des décimaux.',
        'Pour comparer des décimaux, on compare d’abord les parties entières ; si elles sont égales, on compare chiffre à chiffre à partir des dixièmes.',
        [W('Le nombre qui a le plus de chiffres n’est pas forcément le plus grand ! 3,4 > 3,385 car 4 dixièmes > 3 dixièmes.'),
          K(['On peut ajouter des zéros à droite de la partie décimale sans changer le nombre : 3,4 = 3,400.', 'Entre deux nombres décimaux, il y a toujours une infinité d’autres nombres décimaux (intercalation).'])],
        [Q('Lequel de ces nombres est le plus grand ?', ['5,199', '5,2', '5,099', '5,19'], 1, '5,2 = 5,200, qui a 2 dixièmes (les autres en ont 0 ou 1).'),
          Q('Quel nombre est compris entre 8,4 et 8,5 ?', ['8,39', '8,46', '8,51', '8,40'], 1, '8,40 < 8,46 < 8,50.')],
        [['Intercaler', 'Placer un nombre strictement entre deux autres nombres.']])
    ],
    ex: [
      X('Écris sous forme décimale à virgule : 12 + 4/10 + 7/100', '12,47', 'Place le 4 aux dixièmes et le 7 aux centièmes.', '12,47 (partie entière 12, dixièmes 4, centièmes 7).'),
      X('Complète avec le bon symbole (< ou >) : 7,8 (...) 7,79', '>', 'Compare les dixièmes : 8 dixièmes > 7 dixièmes (7,80 > 7,79).', '> (7,8 est strictement supérieur à 7,79).', ['<', '>', '=']),
      X('Donne l’abscisse du milieu entre 4,2 et 4,4 sur une droite graduée.', '4,3', 'Le milieu se trouve à mi-distance.', '4,3 (car 4,2 + 0,1 = 4,3 et 4,4 - 0,1 = 4,3).')
    ],
    cards: [
      ['Qu’est-ce qu’un nombre décimal ?', 'Un nombre qui peut s’écrire sous la forme d’une fraction décimale, comportant une partie entière et une partie décimale finie.'],
      ['Combien de centièmes y a-t-il dans 1 dixième ?', '10 centièmes (0,1 = 0,10).'],
      ['Pourquoi 4,5 est-il plus grand que 4,49 ?', 'Parce que 5 dixièmes (0,50) est supérieur à 4 dixièmes (0,49).'],
      ['Que peut-on ajouter à la fin d’un nombre décimal sans en changer la valeur ?', 'Des zéros à droite de la partie décimale (3,2 = 3,20 = 3,200).'],
      ['Comment intercale-t-on un nombre entre 6,3 et 6,4 ?', 'On écrit 6,30 et 6,40, ce qui permet de choisir par exemple 6,35.']
    ],
    exam: {
      title: 'Évaluation M2 : Nombres décimaux et droite graduée', mins: 50,
      parts: [
        ['Écritures décimales et fractions', 'Passer de l’écriture fractionnaire à la virgule', 5, 'Donne l’écriture à virgule de : (1) 45/100 ; (2) 3 + 8/10 ; (3) 12 045/1 000. Écris 7,08 sous forme de fraction décimale.', '(1) 0,45 ; (2) 3,8 ; (3) 12,045 ; 7,08 = 708/100.'],
        ['Repérage sur axe gradué', 'Lire et placer des abscisses', 5, 'Sur un axe d’origine 0 où l’unité mesure 10 cm, donne l’abscisse des points A (à 2,4 cm de 0) et B (au milieu de 1 et 2). Où se place C(0,75) ?', 'A a pour abscisse 0,24 ; B a pour abscisse 1,5 ; C se place à 7,5 cm de l’origine.'],
        ['Comparaison et rangement', 'Ordonner des décimaux', 5, 'Range par ordre décroissant : 8,4 ; 8,395 ; 8,41 ; 8,09 ; 8,405.', '8,41 > 8,405 > 8,4 > 8,395 > 8,09.'],
        ['Encadrement et intercalation', 'Trouver des valeurs intermédiaires', 5, 'Encadre 14,83 à l’unité près puis au dixième près. Trouve deux nombres décimaux compris entre 5,6 et 5,7.', 'À l’unité : 14 < 14,83 < 15 ; Au dixième : 14,8 < 14,83 < 14,9 ; Intercalation : 5,62 et 5,68.']
      ],
      rubric: [['Maîtrise des passages fractions/décimaux', 5], ['Précision du repérage sur axe', 5], ['Rigueur de la comparaison', 5], ['Encadrements et justifications exacts', 5]]
    }
  });

  /* ======================================================================== M3 */
  B.add({
    id: 'M3', disc: 'ma', tri: [2], weeks: '4 semaines', skills: ['6e.ma.addition-soustraction', '6e.ma.multiplication'],
    title: 'Addition, soustraction et multiplication de décimaux',
    comp: 'Calculer avec des nombres décimaux : calcul mental, ordre de grandeur, techniques opératoires posées et résolution de problèmes de la vie quotidienne.',
    enjeu: 'Donner du sens aux opérations sur les grandeurs décimales (prix, masses, longueurs) et maîtriser l’alignement des virgules.',
    eval: 'Épreuve de calcul décimal : opérations posées, calcul d’ordre de grandeur et problème de synthèse.',
    pre: 'Addition, soustraction et multiplication posées d’entiers (Cycle 3 CM2).',
    voc: 'somme, différence, produit, terme, facteur, retenue, alignement, virgule, ordre de grandeur',
    allo: 'Grilles d’opérations avec colonne rouge pour la virgule, calculatrice pour auto-vérification.',
    mat: 'Tickets de caisse, catalogues de prix, grilles de calcul à colonnes imprimées.',
    competences: [
      ['Estimer un ordre de grandeur', 'Arrondir les nombres pour anticiper le résultat avant de calculer.'],
      ['Poser l’addition et la soustraction', 'Aligner impérativement les virgules et les rangs décimaux.'],
      ['Poser la multiplication décimale', 'Multiplier sans tenir compte des virgules, puis placer la virgule au produit.'],
      ['Résoudre des problèmes concrets', 'Choisir la bonne opération pour répondre à une question de la vie courante.']
    ],
    notions: ['Ordre de grandeur d’un résultat', 'Alignement des virgules dans l’addition/soustraction', 'Placement de la virgule dans le produit', 'Multiplication par 10, 100, 1 000'],
    seances: [
      z(1, 'Calcul mental et ordres de grandeur', 55,
        ['Estimer l’ordre de grandeur d’une somme, d’une différence ou d’un produit.', 'Calculer mentalement des compléments à l’entier supérieur.'],
        'Catalogues d’achats, ardoises.',
        [['Lancement', 10, 'Un livre coûte 14,80 € et un classeur 5,10 €. Environ combien va-t-on payer ? (environ 15 + 5 = 20 €).'], ['Technique', 20, 'Remplacer chaque nombre par son entier le plus proche pour calculer de tête.'], ['Entraînement', 15, 'QCM d’ordres de grandeur : choisir parmi 4 réponses sans poser l’opération.'], ['Trace', 10, 'Méthode d’estimation d’un ordre de grandeur.']],
        ['Arrondir à la dizaine la plus proche si besoin.', 'Calculer l’écart entre l’ordre de grandeur et la valeur exacte.'],
        'Critère : 4 estimations cohérentes sur 5.', 'Fiche réflexe « Ordre de grandeur ».',
        'Calculer un ordre de grandeur permet de prévoir le résultat et de repérer immédiatement une erreur grossière d’inattention.',
        [M('Estimer un produit', 'Pour 39,4 × 5,1 : on calcule 40 × 5 = 200. Le résultat exact doit être proche de 200 !'),
          K(['Compléments à l’unité : pour aller de 0,35 à 1, il manque 0,65 (car 35 + 65 = 100).', 'Pour aller de 4,7 à 5, il manque 0,3.'])],
        [Q('Quel est le meilleur ordre de grandeur de 49,8 + 101,2 ?', ['15', '150', '1 500', '250'], 1, '50 + 100 = 150.'),
          Q('Combien manque-t-il à 0,7 pour faire 1 ?', ['0,1', '0,3', '0,03', '3'], 1, '7 dixièmes + 3 dixièmes = 1 unité.')],
        [['Ordre de grandeur', 'Valeur approchée simple permettant d’estimer rapidement le résultat d’un calcul.']]),
      z(2, 'Addition et soustraction posées de décimaux', 55,
        ['Poser correctement l’addition et la soustraction de nombres décimaux en alignant les virgules.', 'Gérer les zéros nécessaires dans la soustraction.'],
        'Quadrillage grand format, feutres effaçables.',
        [['Démonstration', 10, 'Pourquoi poser 14,5 + 3,28 en alignant à droite est faux ? On additionnerait des dixièmes avec des centièmes !'], ['Règle absolue', 20, 'La virgule sous la virgule : les unités sous les unités, les dixièmes sous les dixièmes.'], ['Le piège de la soustraction', 15, 'Calculer 25 − 3,45 : obligation d’écrire 25,00 pour poser les retenues.'], ['Trace', 10, 'Modèles d’opérations posées impeccables.']],
        ['Tracer une ligne verticale rouge pour aligner les virgules.', 'Problème de monnaie rendu sur un billet de 50 €.'],
        'Critère : alignement parfait et retenues correctement appliquées.', 'Fiche technique de l’addition et de la soustraction posées.',
        'Pour additionner ou soustraire des décimaux, on aligne impérativement les virgules les unes sous les autres pour additionner des unités de même rang.',
        [W('Dans une soustraction comme 18 − 4,35, il faut absolument écrire 18,00 avant de soustraire !'),
          E('Exemple posé : 14,8 + 6,45', ['   1 4 , 8 0', '+    6 , 4 5', '-----------', '=  2 1 , 2 5'])],
        [Q('Dans l’addition posée de décimaux, que doit-on obligatoirement aligner en colonne ?', ['Le premier chiffre à gauche', 'Le dernier chiffre à droite', 'Les virgules', 'Rien du tout'], 2, 'L’alignement des virgules garantit l’addition des mêmes unités de numération.'),
          Q('Que vaut 10 − 2,4 ?', ['8,6', '7,6', '8,4', '7,4'], 1, '10,0 − 2,4 = 7,6.')],
        [['Terme', 'Chacun des nombres que l’on additionne ou que l’on soustrait.']]),
      z(3, 'Multiplication de deux nombres décimaux', 55,
        ['Poser et effectuer la multiplication de deux nombres décimaux.', 'Placer correctement la virgule au produit en comptant le nombre total de décimales.'],
        'Exercices pas à pas, calculatrices pour validation.',
        [['Lancement', 10, 'Calculer l’aire d’un rectangle de 3,4 m sur 2,5 m.'], ['Technique opératoire', 20, '1. Effectuer le calcul sans s’occuper des virgules (34 × 25 = 850). 2. Compter le nombre total de chiffres après la virgule dans les facteurs (1 + 1 = 2). 3. Placer la virgule : 8,50 = 8,5.'], ['Entraînement', 15, 'Pratique sur trois multiplications décimales.'], ['Trace', 10, 'Règle de placement de la virgule au produit.']],
        ['Cartouche aide-mémoire : nombre de chiffres après la virgule = somme des chiffres des facteurs.', 'Calculer le produit de 3 facteurs décimaux.'],
        'Critère : calcul juste et virgule exactement positionnée au résultat.', 'Méthode illustrée de la multiplication décimale.',
        'Pour multiplier des décimaux, on effectue la multiplication sans tenir compte des virgules, puis on place la virgule au résultat pour qu’il ait autant de décimales que les deux facteurs réunis.',
        [R('Placement de la virgule', ['Dans 2,35 (2 chiffres après la virgule) × 1,4 (1 chiffre après la virgule) :', '2 + 1 = 3 chiffres après la virgule au résultat final.', '235 × 14 = 3 290 → Résultat : 3,290 = 3,29.'])],
        [Q('Combien de chiffres après la virgule aura le produit 4,12 × 3,5 ?', ['1', '2', '3', '4'], 2, '2 chiffres + 1 chiffre = 3 chiffres après la virgule.'),
          Q('Sachant que 12 × 15 = 180, que vaut 1,2 × 1,5 ?', ['18', '1,80 (soit 1,8)', '0,18', '180'], 1, '1 + 1 = 2 chiffres après la virgule, donc 1,80.')],
        [['Facteur', 'Chacun des nombres que l’on multiplie.']]),
      z(4, 'Multiplier et diviser par 10, 100, 1 000', 55,
        ['Multiplier ou diviser mentalement un décimal par 10, 100, 1 000.', 'Comprendre le déplacement relatif de la virgule selon la puissance de dix.'],
        'Réglette à glissière décimale, compteurs kilométriques.',
        [['Expérience', 10, 'Que se passe-t-il quand on multiplie 3,45 par 10 ? Chaque chiffre devient 10 fois plus grand, il se décale d’un rang vers la gauche (34,5).'], ['Généralisation', 20, 'Multiplier par 10, 100, 1 000 = décaler la virgule de 1, 2, 3 rangs vers la droite.'], ['Division par 10, 100', 15, 'Diviser = rendre plus petit, décaler la virgule vers la gauche.'], ['Bilan', 10, 'Tableau récapitulatif des déplacements de virgule.']],
        ['Flèches directionnelles sur ardoise (× → droite / ÷ ← gauche).', 'Convertir des mètres en kilomètres ou millimètres par déplacement de virgule.'],
        'Critère : 8 calculs rapides réussis sur 10.', 'Fiche réflexe « Multiplier et diviser par 10, 100, 1 000 ».',
        'Multiplier par 10, 100, 1 000 décale la virgule de 1, 2, 3 rangs vers la droite ; diviser par 10, 100, 1 000 décale la virgule de 1, 2, 3 rangs vers la gauche.',
        [K(['3,45 × 10 = 34,5 ; 3,45 × 100 = 345 ; 3,45 × 1 000 = 3 450 (on ajoute un zéro si nécessaire).', '48,2 ÷ 10 = 4,82 ; 48,2 ÷ 100 = 0,482 ; 7 ÷ 1 000 = 0,007.'])],
        [Q('Que vaut 0,045 × 100 ?', ['0,45', '4,5', '45', '450'], 1, 'On décale la virgule de 2 rangs vers la droite : 4,5.'),
          Q('Que vaut 25,6 ÷ 10 ?', ['256', '2,56', '0,256', '25,60'], 1, 'On décale la virgule d’un rang vers la gauche : 2,56.')],
        [['Puissance de dix', 'Nombres formés d’un 1 suivi de zéros (10, 100, 1 000...).']])
    ],
    ex: [
      X('Calcule sans poser : 14,25 × 100', '1425', 'Décale la virgule de deux rangs vers la droite.', '1 425.', ['142,5', '1425', '14,250', '14250']),
      X('Pose et calcule : 25,4 + 8,75', '34,15', 'Aligne les virgules : 25,40 + 8,75.', '34,15.'),
      X('Un rôti de bœuf de 1,5 kg coûte 18 € le kilo. Quel est son prix total ?', '27 €', 'Effectue 1,5 × 18.', '27 € (1,5 × 18 = 27).', ['25 €', '27 €', '30 €', '19,50 €'])
    ],
    cards: [
      ['Pourquoi aligne-t-on les virgules dans l’addition de décimaux ?', 'Pour additionner ensemble les chiffres de même rang (unités avec unités, dixièmes avec dixièmes).'],
      ['Comment place-t-on la virgule au résultat d’une multiplication ?', 'Le produit compte autant de décimales que la somme des décimales des deux facteurs.'],
      ['Que donne 4,2 × 1 000 ?', '4 200 (on décale de trois rangs vers la droite en ajoutant des zéros).'],
      ['Que donne 83,5 ÷ 100 ?', '0,835 (on décale de deux rangs vers la gauche).'],
      ['À quoi sert de calculer un ordre de grandeur ?', 'À estimer le résultat à l’avance pour détecter les erreurs de calcul ou de virgule.']
    ],
    exam: {
      title: 'Évaluation M3 : Calcul décimal et opérations posées', mins: 50,
      parts: [
        ['Calcul mental et puissances de dix', 'Multiplier et diviser rapidement', 5, 'Calcule mentalement : (1) 3,4 × 100 ; (2) 45,6 ÷ 10 ; (3) 0,08 × 1 000 ; (4) 12 ÷ 100 ; (5) 1 − 0,42.', '(1) 340 ; (2) 4,56 ; (3) 80 ; (4) 0,12 ; (5) 0,58.'],
        ['Addition et soustraction posées', 'Poser avec alignement strict', 5, 'Pose et effectue : A = 145,8 + 39,45 et B = 80,4 − 27,65.', 'A = 185,25 ; B = 52,75.'],
        ['Multiplication décimale', 'Poser et placer la virgule', 5, 'Pose et effectue : C = 24,5 × 3,6.', '245 × 36 = 8 820 ; avec deux décimales : C = 88,20 = 88,2.'],
        ['Résolution de problème de la vie courante', 'Résoudre un problème à étapes', 5, 'Un artisan achète 3 rouleaux de câble à 14,50 € l’unité et un lot d’outils à 42,80 €. Il paie avec un billet de 100 €. Combien la caissière doit-elle lui rendre ?', 'Dépense câbles : 3 × 14,50 = 43,50 € ; Dépense totale : 43,50 + 42,80 = 86,30 € ; Monnaie rendue : 100 − 86,30 = 13,70 €.']
      ],
      rubric: [['Rapidité et justesse du calcul mental', 5], ['Rigueur d’alignement et retenues', 5], ['Précision de la multiplication décimale', 5], ['Démarche de résolution et phrase réponse', 5]]
    }
  });

  /* ======================================================================== M4 */
  B.add({
    id: 'M4', disc: 'ma', tri: [2], weeks: '4 semaines', skills: ['6e.ma.division-euclidienne', '6e.ma.division-decimale'],
    title: 'Divisions : euclidienne, décimale et divisibilité',
    comp: 'Effectuer une division euclidienne (quotient entier et reste) ; utiliser les critères de divisibilité ; poser une division décimale avec quotient exact ou approché.',
    enjeu: 'Distinguer les situations de partage discret avec reste (objets indivisibles) et les partages continus (longueurs, monnaie).',
    eval: 'Contrôle sur la division posée (euclidienne et décimale), critères de divisibilité et problèmes de partages.',
    pre: 'Tables de multiplication maîtrisées et notion de division de CM2.',
    voc: 'dividende, diviseur, quotient, reste, multiple, divisible, critère, arrondi, valeur approchée',
    allo: 'Table de Pythagore sous les yeux, schémas de boîtes pour la division euclidienne.',
    mat: 'Jetons de numération, ardoises, calculatrices simples.',
    competences: [
      ['Poser la division euclidienne', 'Calculer quotient et reste et vérifier que reste < diviseur.'],
      ['Écrire l’égalité fondamentale', 'Vérifier dividende = (diviseur × quotient) + reste.'],
      ['Appliquer les critères de divisibilité', 'Tester la divisibilité par 2, 3, 5, 9 et 10.'],
      ['Poser la division décimale', 'Poursuivre la division après la virgule pour trouver un quotient au dixième ou centième.']
    ],
    notions: ['Division euclidienne : a = bq + r avec r < b', 'Critères par 2, 3, 5, 9, 10', 'Quotient décimal exact vs approché', 'Valeur approchée par défaut et par excès'],
    seances: [
      z(1, 'La division euclidienne : quotient entier et reste', 55,
        ['Comprendre le sens de la division entière.', 'Vérifier l’égalité dividende = (diviseur × quotient) + reste avec reste < diviseur.'],
        'Jetons de partage, boîtes d’œufs de 6 et 12.',
        [['Situation concrète', 10, 'On a 50 photos à ranger dans un album de 6 photos par page. Combien de pages pleines ? Combien reste-t-il ?'], ['Formalisation', 20, '50 = (6 × 8) + 2. Quotient = 8 pages, reste = 2 photos.'], ['La condition d’or', 15, 'Le reste doit obligatoirement être strictement inférieur au diviseur (2 < 6).'], ['Trace', 10, 'Vocabulaire de la division euclidienne et égalité fondamentale.']],
        ['Schéma par paquets avec jetons.', 'Déterminer le nombre minimal de bus de 45 places pour 140 élèves (gestion du reste dans la vie réelle : 4 bus !).'],
        'Critère : égalité fondamentale écrite et vérifiée avec r < b.', 'Fiche de cours « Division euclidienne ».',
        'Dans une division euclidienne entre nombres entiers, le dividende est égal au produit du diviseur par le quotient plus le reste, avec un reste strictement inférieur au diviseur.',
        [R('Égalité euclidienne fondamentale', ['Dividende = (Diviseur × Quotient) + Reste', 'Condition obligatoire : Reste < Diviseur']),
          E('Exemple : 75 divisé par 8', ['Dans 75, combien de fois 8 ? Il y va 9 fois car 8 × 9 = 72.', '75 − 72 = 3.', '75 = (8 × 9) + 3 et 3 < 8. Le quotient est 9, le reste est 3.'])],
        [Q('Dans la division de 43 par 5, quel est le quotient et le reste ?', ['Quotient 8, reste 3', 'Quotient 7, reste 8', 'Quotient 9, reste 0', 'Quotient 8, reste 5'], 0, '5 × 8 = 40 et 43 − 40 = 3 (avec 3 < 5).'),
          Q('Peut-on avoir un reste égal à 7 si le diviseur est 6 ?', ['Oui toujours', 'Non, car le reste doit être strictement inférieur au diviseur', 'Seulement le week-end', 'Oui si le dividende est grand'], 1, 'Si le reste est 7, on peut encore faire un paquet de 6 !')],
        [['Dividende', 'Nombre que l’on divise dans une opération.']]),
      z(2, 'Multiples, diviseurs et critères de divisibilité', 55,
        ['Reconnaître si un entier est multiple ou diviseur d’un autre.', 'Utiliser les critères de divisibilité par 2, 3, 5, 9 et 10 sans poser d’opération.'],
        'Cartes de nombres à trier selon leur divisibilité.',
        [['Rappel', 10, 'Dire que 24 est divisible par 6 signifie que le reste de la division vaut 0 (24 = 6 × 4).'], ['Découverte des critères', 20, 'Par 2 (pair), par 5 (finit par 0 ou 5), par 10 (finit par 0), par 3 et 9 (somme des chiffres).'], ['Entraînement', 15, 'Jeu du détective : tester 135, 420, 1 008.'], ['Trace', 10, 'Tableau récapitulatif des 5 critères.']],
        ['Fiche mémo plastifiée avec exemples de sommes de chiffres.', 'Trouver un nombre à la fois divisible par 2, 3 et 5.'],
        'Critère : application sans erreur des critères de 3 et 9 par la somme des chiffres.', 'Tableau des critères de divisibilité.',
        'Un nombre est divisible par un autre si le reste de leur division est zéro ; les critères de divisibilité permettent de le savoir immédiatement sans calculer la division.',
        [T(['Divisible par...', 'Règle / Critère', 'Exemple'], [['2', 'Le chiffre des unités est pair (0, 2, 4, 6, 8)', '428 est divisible par 2'], ['5', 'Le chiffre des unités est 0 ou 5', '715 est divisible par 5'], ['10', 'Le chiffre des unités est 0', '930 est divisible par 10'], ['3', 'La somme de ses chiffres est divisible par 3', '423 : 4 + 2 + 3 = 9 (divisible par 3)'], ['9', 'La somme de ses chiffres est divisible par 9', '738 : 7 + 3 + 8 = 18 (divisible par 9)']], 'Les 5 critères de divisibilité classiques')],
        [Q('Le nombre 531 est-il divisible par 9 ?', ['Non car il finit par 1', 'Oui car 5 + 3 + 1 = 9 (multiple de 9)', 'Seulement par 2', 'Non car il est impair'], 1, 'La somme des chiffres est 9, donc 531 est divisible par 9 (et par 3).'),
          Q('Quel chiffre peut-on mettre à la fin de 47_ pour qu’il soit divisible par 5 et par 2 ?', ['5', '0', '2', '8'], 1, 'Pour être à la fois pair et se terminer par 0 ou 5, le dernier chiffre doit être 0.')],
        [['Divisible', 'Se dit d’un entier qui peut être divisé par un autre avec un reste nul.']]),
      z(3, 'La division décimale : quotient exact', 55,
        ['Poser la division décimale de deux entiers pour obtenir un quotient décimal exact.', 'Placer la virgule au quotient dès que l’on abaisse le chiffre des dixièmes.'],
        'Quadrillages d’opérations posées.',
        [['Situation', 10, 'Partager 15 € équitablement entre 4 enfants. 15 ÷ 4 = 3 € chacun et il reste 3 €. Que fait-on des 3 € restants ? On les transforme en centimes !'], ['Technique', 20, 'On place une virgule au quotient dès qu’on abaisse le premier zéro décimal.'], ['Entraînement', 15, 'Calculer 39 ÷ 6 et 14 ÷ 8.'], ['Trace', 10, 'Modèle de division décimale posée.']],
        ['Tracer un trait rouge pour marquer le passage de la virgule.', 'Partager une ficelle de 27 mètres en 4 morceaux égaux.'],
        'Critère : virgule posée au bon moment au quotient et reste final égal à 0.', 'Méthode de la division décimale.',
        'La division décimale permet de continuer le partage du reste en le transformant en dixièmes, puis en centièmes, jusqu’à obtenir un reste nul.',
        [R('Technique de la division décimale', ['1. On divise la partie entière normalement.', '2. Dès qu’on abaisse le chiffre des dixièmes (ou le zéro virtuel), on place immédiatement la virgule au quotient.', '3. On poursuit jusqu’à ce que le reste soit nul.'])],
        [Q('Que vaut 15 ÷ 4 en division décimale ?', ['3,75', '3,3', '3 reste 3', '3,5'], 0, '15 = 4 × 3,75 avec un reste nul.'),
          Q('Quand doit-on placer la virgule au quotient ?', ['À la fin du calcul', 'Dès qu’on abaisse le premier chiffre décimal (les dixièmes)', 'Au hasard', 'Avant de commencer'], 1, 'C’est le franchissement de la frontière décimale.')],
        [['Quotient exact', 'Valeur décimale qui, multipliée par le diviseur, redonne exactement le dividende.']]),
      z(4, 'Quotient décimal approché : troncature et arrondi', 55,
        ['Comprendre qu’une division décimale ne se termine pas toujours.', 'Arrondir un quotient au dixième ou au centième près par défaut et par excès.'],
        'Calculatrice affichant 10 ÷ 3 = 3,333333333...',
        [['Découverte', 10, 'Diviser 10 par 3 : le reste est toujours 1, le chiffre 3 se répète indéfiniment !'], ['Définitions', 20, 'Valeur approchée par défaut (en dessous), par excès (au-dessus), arrondi au plus proche.'], ['Règle de l’arrondi', 15, 'Regarder le chiffre suivant : si c’est 0, 1, 2, 3, 4 on arrondit en dessous ; si c’est 5, 6, 7, 8, 9 on arrondit au-dessus.'], ['Trace', 10, 'Tableau des valeurs approchées.']],
        ['Règle du chiffre suivant surligné en jaune.', 'Arrondir 22 ÷ 7 (approximation du nombre pi).'],
        'Critère : distinction nette entre valeur exacte et valeur arrondie.', 'Tableau d’arrondis au dixième et centième.',
        'Quand la division ne s’arrête jamais, le quotient n’est pas un nombre décimal : on donne alors une valeur approchée arrondie à une précision donnée.',
        [T(['Nombre', 'Valeur approchée à l’unité', 'Arrondi au dixième (0,1)', 'Arrondi au centième (0,01)'], [['10 ÷ 3 ≈ 3,333...', '3', '3,3', '3,33'], ['14 ÷ 11 ≈ 1,2727...', '1', '1,3', '1,27']], 'Exemples d’arrondis de quotients non décimaux'),
          K(['On utilise le symbole ≈ (« environ égal ») et jamais le symbole = quand on écrit un arrondi !'])],
        [Q('Quel est l’arrondi au dixième de 4,37 ?', ['4,3', '4,4', '4,37', '5'], 1, 'Le chiffre des centièmes est 7 (≥ 5), donc on arrondit au dixième supérieur : 4,4.'),
          Q('Quel symbole utilise-t-on pour écrire que 10 ÷ 3 vaut environ 3,33 ?', ['=', '<', '>', '≈'], 3, 'Le symbole ≈ indique une valeur approchée.')],
        [['Valeur approchée', 'Nombre proche d’une valeur réelle qu’on ne peut pas exprimer exactement en écriture décimale.']])
    ],
    ex: [
      X('Effectue la division euclidienne de 67 par 8 : donne le quotient et le reste.', 'Quotient 8 et reste 3', '8 × 8 = 64.', 'Quotient 8, reste 3 (car 67 = 8 × 8 + 3 avec 3 < 8).'),
      X('Parmi ces nombres, lequel est divisible par 3 et par 5 : 125, 230, 315, 412 ?', '315', 'Il doit finir par 0 ou 5 et la somme de ses chiffres doit être multiple de 3.', '315 (finit par 5 et 3 + 1 + 5 = 9, multiple de 3).', ['125', '230', '315', '412']),
      X('Quel est l’arrondi au centième de 8,456 ?', '8,46', 'Le chiffre des millièmes est 6 (≥ 5).', '8,46 (on augmente le chiffre des centièmes de 1).', ['8,45', '8,46', '8,50', '8,40'])
    ],
    cards: [
      ['Quelle est l’égalité fondamentale de la division euclidienne ?', 'Dividende = (Diviseur × Quotient) + Reste, avec Reste < Diviseur.'],
      ['Comment sait-on qu’un nombre est divisible par 3 ?', 'Si la somme de tous ses chiffres est un multiple de 3.'],
      ['Comment sait-on qu’un nombre est divisible par 9 ?', 'Si la somme de tous ses chiffres est un multiple de 9.'],
      ['Quand s’arrête une division décimale exacte ?', 'Lorsque le reste devient égal à zéro.'],
      ['Quelle est la règle pour arrondir un nombre ?', 'Si le chiffre qui suit est 5, 6, 7, 8 ou 9, on augmente d’une unité le rang conservé.']
    ],
    exam: {
      title: 'Évaluation M4 : Divisions et divisibilité', mins: 50,
      parts: [
        ['Division euclidienne et partage', 'Calculer quotient entier et reste', 5, 'Pose et effectue la division euclidienne de 194 par 7. Écris l’égalité euclidienne associée et vérifie la condition sur le reste.', '194 = (7 × 27) + 5. Quotient : 27, reste : 5. Condition vérifiée car 5 < 7.'],
        ['Critères de divisibilité', 'Tester la divisibilité', 5, 'Indique pour chacun des nombres 450, 729 et 1 035 s’il est divisible par 2, 3, 5, 9 et 10 en justifiant par la règle.', '450 : pair (div. 2), finit par 0 (div. 5 et 10), somme 9 (div. 3 et 9). 729 : somme 18 (div. 3 et 9). 1 035 : finit par 5 (div. 5), somme 9 (div. 3 et 9).'],
        ['Division décimale exacte', 'Poser la division décimale', 5, 'Pose et effectue la division décimale de 51 par 6 jusqu’à obtenir un reste nul.', '51 ÷ 6 = 8,5 (reste 0).'],
        ['Quotient approché et problème', 'Arrondir et donner du sens au résultat', 5, 'Un ruban de 10 mètres est coupé en 7 morceaux égaux. Calcule la longueur approchée d’un morceau au centimètre près (au centième de mètre).', '10 ÷ 7 ≈ 1,4285... Arrondi au centième : 1,43 mètre (soit 143 cm).']
      ],
      rubric: [['Exactitude de la division euclidienne', 5], ['Maîtrise des critères de divisibilité', 5], ['Précision de la division décimale posée', 5], ['Raisonnement et arrondi dans le problème', 5]]
    }
  });

})(typeof window !== 'undefined' ? window : globalThis);
