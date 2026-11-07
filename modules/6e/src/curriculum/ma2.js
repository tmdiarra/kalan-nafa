/* 6e Mathématiques M5 à M8 : Fractions, proportionnalité, grandeurs et mesures, géométrie plane et espace. */
(function (root) {
  'use strict';
  var B = root.C6B, z = B.z, D = B.D, R = B.R, K = B.K, W = B.W, M = B.M, E = B.E, P = B.P, L = B.L, T = B.T, Q = B.Q, X = B.X;

  /* ======================================================================== M5 */
  B.add({
    id: 'M5', disc: 'ma', tri: [2], weeks: '4 semaines', skills: ['6e.ma.fractions', '6e.ma.fractions-decimales'],
    title: 'Fractions et quotients',
    comp: 'Comprendre et utiliser la notion de fraction : fraction partage, fraction comme quotient a/b, fraction d’une quantité, égalité de fractions simples.',
    enjeu: 'Donner du sens au nombre en écriture fractionnaire, capable de représenter une mesure exacte là où l’écriture décimale échoue.',
    eval: 'Contrôle sur la lecture, la représentation graphique, le calcul d’une fraction d’une quantité et la simplification.',
    pre: 'Notion de partage équitable et fractions simples de CM1-CM2 (demis, tiers, quarts).',
    voc: 'numérateur, dénominateur, fraction, quotient, partage, simplification, égalité',
    allo: 'Disques et bandes de fractions manipulables en couleur, réglettes de Cuisenaire.',
    mat: 'Disques de fractions magnétiques, barres de chocolat graduées, règles.',
    competences: [
      ['Comprendre la fraction partage', 'Repérer le dénominateur (nombre de parts égales) et le numérateur (parts prises).'],
      ['Définir la fraction comme quotient', 'Savoir que a/b est le nombre tel que b × (a/b) = a.'],
      ['Prendre une fraction d’une quantité', 'Calculer (a/b) × N en choisissant l’ordre de calcul le plus astucieux.'],
      ['Reconnaître des fractions égales', 'Multiplier ou diviser numérateur et dénominateur par un même nombre non nul.']
    ],
    notions: ['Numérateur et dénominateur', 'La fraction quotient : a/b = a ÷ b', 'Prendre une fraction d’un nombre', 'Égalité et simplification de fractions'],
    seances: [
      z(1, 'La fraction comme partage d’une unité', 55,
        ['Associer une fraction à une surface ou une longueur partagée en parts égales.', 'Lire et nommer les fractions (demis, tiers, quarts, cinquièmes...).'],
        'Disques fractionnés en mousse, schémas de tartes et tablettes.',
        [['Lancement', 10, 'Partager une pizza entre 3 amis : chaque part vaut 1/3. Et si on en mange 2 parts ? 2/3.'], ['Vocabulaire', 20, 'Dénominateur = il donne le nom, le nombre total de parts égales ; Numérateur = il compte, il numérote les parts prises.'], ['Exercices', 15, 'Colorier 3/4 d’un rectangle, 5/8 d’un disque.'], ['Trace', 10, 'Schéma du numérateur et du dénominateur.']],
        ['Bandes papier à plier en 2, 4, 8 morceaux égaux.', 'Représenter des fractions supérieures à 1 (ex : 5/4 = 1 unité + 1/4).'],
        'Critère : 4 représentations graphiques justes sur 5.', 'Fiche de cours « La fraction partage ».',
        'Dans une fraction a/b, le dénominateur b indique en combien de parts égales l’unité est partagée ; le numérateur a indique combien de parts on prend.',
        [D('Le **numérateur** est le nombre au-dessus du trait de fraction (il dénombre les parts).', 'Numérateur'),
          D('Le **dénominateur** est le nombre en dessous du trait de fraction (il dénomme la taille de la part).', 'Dénominateur'),
          W('Les parts doivent être rigoureusement de même taille pour parler de fraction !')],
        [Q('Dans la fraction 3/8, quel est le dénominateur ?', ['3', '8', '3/8', '11'], 1, '8 est le nombre sous la barre de fraction.'),
          Q('Si on mange 4 parts d’un gâteau coupé en 6 parts égales, quelle fraction a-t-on mangée ?', ['6/4', '4/6', '4/10', '2/6'], 1, '4 parts prises sur 6 parts totales : 4/6.')],
        [['Dénominateur', 'Nombre placé sous la barre de fraction indiquant le nombre de parts égales.']]),
      z(2, 'La fraction comme nombre quotient', 55,
        ['Comprendre que la fraction a/b est le nombre exact qui, multiplié par b, donne a.', 'Faire le lien entre fraction et division : a/b = a ÷ b.'],
        'Calculatrices, droites graduées.',
        [['Problème', 10, 'Quel est le nombre qui, multiplié par 3, donne 7 ? 3 × ? = 7. Ce n’est ni 2 (6) ni 3 (9). La calculatrice affiche 2,333...'], ['Découverte', 20, 'La réponse exacte est la fraction 7/3 ! Par définition : 3 × (7/3) = 7.'], ['Lien division', 15, 'Une fraction est le quotient exact du numérateur par le dénominateur : 7/3 = 7 ÷ 3.'], ['Trace', 10, 'Définition fondamentale du quotient.']],
        ['Exemples avec résultats décimaux entiers : 12/3 = 4, 15/2 = 7,5.', 'Placer 4/3 et 7/3 sur une demi-droite graduée partagée en tiers.'],
        'Critère : compréhension que la fraction est un nombre exact à part entière.', 'Définition du quotient fractionnaire.',
        'La fraction a/b est le nombre qui, multiplié par b, donne a ; c’est aussi le quotient exact de a divisé par b.',
        [R('Définition du quotient', ['b × (a / b) = a (avec b ≠ 0)', 'Exemple : 4 × (3/4) = 3 ; 5 × (12/5) = 12.'])],
        [Q('Quel nombre multiplié par 7 donne exactement 5 ?', ['5,7', '7/5', '5/7', '35'], 2, 'Par définition, 7 × (5/7) = 5.'),
          Q('Que vaut la fraction 18/6 ?', ['3', '12', '24', '0,33'], 0, '18 ÷ 6 = 3 (c’est un nombre entier !)')],
        [['Quotient', 'Résultat exact d’une division.']]),
      z(3, 'Prendre une fraction d’une quantité', 55,
        ['Calculer la fraction d’un nombre ou d’une grandeur.', 'Choisir l’ordre de calcul le plus simple et le plus rapide.'],
        'Problèmes concrets (recettes de cuisine, pourcentages d’heures, distances).',
        [['Situation', 10, 'Une classe compte 24 élèves. Les 3/4 font de l’anglais. Combien cela fait-il d’élèves ?'], ['Trois méthodes', 20, 'Méthode 1 : (24 ÷ 4) × 3 = 6 × 3 = 18. Méthode 2 : (24 × 3) ÷ 4 = 72 ÷ 4 = 18. Méthode 3 : (3/4) × 24 = 0,75 × 24 = 18.'], ['Choix judicieux', 15, 'Préférer diviser d’abord quand la division tombe juste pour manipuler des petits nombres.'], ['Trace', 10, 'Méthode de calcul d’une fraction d’une grandeur.']],
        ['Calculer d’abord 1/4 (la part unitaire), puis multiplier par 3.', 'Calculer les 2/3 de 60 minutes (une heure).'],
        'Critère : démarche de calcul claire avec unités indiquées.', 'Fiche méthode « Prendre une fraction d’une quantité ».',
        'Pour prendre la fraction a/b d’une quantité N, on multiplie N par a puis on divise par b, ou on divise N par b puis on multiplie par a.',
        [E('Calculer les 2/5 de 35 kg', ['1re étape : on divise par 5 pour trouver 1/5 → 35 ÷ 5 = 7 kg.', '2e étape : on prend 2 parts de 7 kg → 7 × 2 = 14 kg.', 'Conclusion : les 2/5 de 35 kg représentent 14 kg.'])],
        [Q('Combien font les 3/4 de 20 litres ?', ['15 litres', '5 litres', '12 litres', '8 litres'], 0, '20 ÷ 4 = 5 litres, puis 5 × 3 = 15 litres.'),
          Q('Combien font les 2/3 de 60 minutes ?', ['20 min', '30 min', '40 min', '45 min'], 2, '60 ÷ 3 = 20 min, puis 20 × 2 = 40 minutes.')],
        [['Fraction d’une grandeur', 'Opération consistant à multiplier cette grandeur par la fraction.']]),
      z(4, 'Égalité et simplification de fractions', 55,
        ['Reconnaître et produire des fractions égales.', 'Simplifier une fraction en divisant numérateur et dénominateur par un diviseur commun.'],
        'Disques transparents superposables.',
        [['Observation', 10, 'Comparer 1/2 pizza et 2/4 de pizza : c’est exactement la même quantité !'], ['Règle fondamentale', 20, 'On ne change pas une fraction quand on multiplie ou divise son numérateur ET son dénominateur par un même nombre.'], ['Simplification', 15, 'Simplifier 12/16 : diviser haut et bas par 4 → 3/4.'], ['Trace', 10, 'Règle de l’égalité de fractions.']],
        ['Flèches de multiplication / division au-dessus et en dessous de la barre.', 'Simplifier en utilisant les critères de divisibilité par 2, 3 ou 5.'],
        'Critère : 4 simplifications justes sur 5.', 'Fiche méthode « Égalité et simplification de fractions ».',
        'La valeur d’une fraction ne change pas si l’on multiplie ou si l’on divise son numérateur et son dénominateur par un même nombre non nul.',
        [R('Règle des fractions égales', ['(a × k) / (b × k) = a / b', 'Exemple : 2/3 = (2 × 4) / (3 × 4) = 8/12', 'Simplifier 15/20 : on divise haut et bas par 5 → 15/20 = 3/4.'])],
        [Q('Laquelle de ces fractions est égale à 2/5 ?', ['4/10', '3/6', '2/10', '5/2'], 0, 'On multiplie numérateur et dénominateur par 2 : 4/10.'),
          Q('Quelle est la forme simplifiée au maximum de 18/24 ?', ['9/12', '3/4', '6/8', '1/2'], 1, 'En divisant haut et bas par 6, on obtient 3/4.')],
        [['Simplifier', 'Écrire une fraction avec des nombres plus petits en divisant numérateur et dénominateur par un diviseur commun.']])
    ],
    ex: [
      X('Quelle fraction d’heure représentent 15 minutes ?', '1/4 d’heure', 'Il y a 60 minutes dans une heure (15/60 = 1/4).', '1/4 d’heure (un quart d’heure).', ['1/2 d’heure', '1/4 d’heure', '1/3 d’heure', '3/4 d’heure']),
      X('Calcule les 3/5 de 40 euros.', '24 euros', '40 ÷ 5 = 8, puis 8 × 3 = 24.', '24 euros.'),
      X('Complète l’égalité : 3/7 = (...) / 28', '12', 'Le dénominateur est multiplié par 4 (7 × 4 = 28), donc 3 × 4 = 12.', '12.', ['9', '12', '14', '21'])
    ],
    cards: [
      ['Que représente le dénominateur d’une fraction ?', 'Le nombre total de parts égales qui partagent l’unité.'],
      ['Que représente le numérateur d’une fraction ?', 'Le nombre de parts que l’on prend ou que l’on considère.'],
      ['Pourquoi 6/8 est-il égal à 3/4 ?', 'Parce qu’en divisant le numérateur et le dénominateur par 2, on obtient 3/4.'],
      ['Comment calcule-t-on les 2/3 de 18 ?', 'On fait 18 ÷ 3 = 6, puis 6 × 2 = 12.'],
      ['Quelle fraction est équivalente à 50 % ?', '1/2 (la moitié).']
    ],
    exam: {
      title: 'Évaluation M5 : Fractions et calcul fractionnaire', mins: 50,
      parts: [
        ['Sens et lecture des fractions', 'Représenter et nommer des fractions', 5, 'Colorie les 3/8 d’un rectangle de 16 carreaux. Quelle fraction correspond à 45 minutes par rapport à 1 heure (simplifie au maximum) ?', '3/8 de 16 carreaux = 6 carreaux à colorier. 45/60 = 3/4 d’heure.'],
        ['Fractions égales et simplification', 'Transformer les fractions', 5, 'Complète les égalités : (1) 4/5 = .../25 ; (2) 18/24 = 3/... Simplifie au maximum 35/42.', '(1) 20/25 (×5) ; (2) 3/4 (÷6) ; 35/42 = 5/6 (en divisant haut et bas par 7).'],
        ['Prendre une fraction d’une grandeur', 'Calculer sur des grandeurs réelles', 5, 'Calcule : (1) Les 3/5 de 45 kg ; (2) Les 2/3 de 90 € ; (3) Les 7/10 de 500 mètres.', '(1) 45 ÷ 5 × 3 = 27 kg ; (2) 90 ÷ 3 × 2 = 60 € ; (3) 500 ÷ 10 × 7 = 350 m.'],
        ['Problème de synthèse', 'Résoudre une situation concrète', 5, 'Dans un collège de 600 élèves, 2/5 des élèves mangent à la cantine, 1/3 rentre chez soi et le reste participe à un atelier sportif. Combien d’élèves participent à l’atelier sportif ?', 'Demi-pensionnaires : 600 × 2/5 = 240 élèves ; Externes : 600 × 1/3 = 200 élèves ; Reste atelier : 600 − (240 + 200) = 160 élèves.']
      ],
      rubric: [['Exactitude des représentations graphiques', 5], ['Maîtrise des simplifications de fractions', 5], ['Précision des calculs de fractions d’une grandeur', 5], ['Raisonnement logique et rédaction du problème', 5]]
    }
  });

  /* ======================================================================== M6 */
  B.add({
    id: 'M6', disc: 'ma', tri: [3], weeks: '4 semaines', skills: ['6e.ma.proportionnalite', '6e.ma.pourcentages'],
    title: 'Proportionnalité, pourcentages et échelles',
    comp: 'Reconnaître et traiter des situations de proportionnalité ; utiliser un coefficient, le passage par l’unité ou la linéarité ; appliquer un pourcentage et utiliser une échelle.',
    enjeu: 'Comprendre l’omniprésence des relations proportionnelles dans la vie réelle (recettes, prix au kilo, vitesses constantes, réductions de soldes).',
    eval: 'Contrôle sur la reconnaissance de proportionnalité, complétion de tableaux, calcul de soldes et d’échelles de cartes.',
    pre: 'Multiplication et division décimales (CM2/6e).',
    voc: 'proportionnalité, coefficient, passage par l’unité, pourcentage, échelle, tableau, linéaire',
    allo: 'Tableaux fléchés en couleur, calculatrice autorisée pour se concentrer sur le sens.',
    mat: 'Plans à l’échelle (cartes IGN), étiquettes de soldes (-20 %, -50 %), recettes de cuisine.',
    competences: [
      ['Identifier la proportionnalité', 'Distinguer une situation proportionnelle (prix au kilo) d’une situation non proportionnelle (âge et taille).'],
      ['Compléter un tableau de proportionnalité', 'Utiliser les propriétés d’addition, de multiplication par un nombre ou le coefficient.'],
      ['Appliquer un pourcentage', 'Calculer 10 %, 20 %, 50 % d’une quantité.'],
      ['Utiliser une échelle', 'Passer de la distance sur le plan à la distance réelle en respectant les unités.']
    ],
    notions: ['Situation de proportionnalité', 'Le passage par l’unité', 'Le coefficient de proportionnalité', 'Pourcentages simples et échelles'],
    seances: [
      z(1, 'Reconnaître la proportionnalité', 55,
        ['Distinguer les situations qui relèvent de la proportionnalité de celles qui n’en relèvent pas.', 'Comprendre que deux grandeurs sont proportionnelles si l’on passe de l’une à l’autre en multipliant par un nombre fixe.'],
        'Exemples concrets : taille d’un enfant selon son âge, prix de baguettes de pain, tarif d’un cinéma avec abonnement.',
        [['Débat d’entrée', 10, 'Si à 10 ans je mesure 1,40 m, mesurerai-je 2,80 m à 20 ans ? Non ! La croissance n’est pas proportionnelle à l’âge.'], ['Comparaison', 20, '1 baguette coûte 1,20 €, 2 baguettes coûtent 2,40 €, 5 baguettes coûtent 6,00 €. C’est proportionnel !'], ['Formalisation', 15, 'Définition de grandeurs proportionnelles et contre-exemples.'], ['Trace', 10, 'Tableau récapitulatif vrai/faux de proportionnalité.']],
        ['Tableau à deux colonnes d’exemples du quotidien.', 'Trouver un exemple de proportionnalité dans la cuisine (ingrédients d’un gâteau).'],
        'Critère : justification correcte de l’existence ou non d’un lien proportionnel.', 'Fiche de synthèse « Qu’est-ce que la proportionnalité ? ».',
        'Deux grandeurs sont proportionnelles lorsque les valeurs de l’une s’obtiennent en multipliant les valeurs de l’autre par un même nombre, appelé coefficient de proportionnalité.',
        [D('Deux grandeurs sont **proportionnelles** si l’on multiplie l’une par un nombre, l’autre est multipliée par ce même nombre.', 'Proportionnalité'),
          T(['Situation', 'Proportionnel ?', 'Pourquoi ?'], [['Nombre de livres et prix total', 'Oui', 'Le prix par livre est constant'], ['Âge et poids d’une personne', 'Non', 'On ne double pas de poids quand on double d’âge'], ['Distance parcourue à vitesse constante et durée', 'Oui', 'En deux fois plus de temps, on fait deux fois plus de distance']], 'Exemples du quotidien')],
        [Q('Laquelle de ces situations est proportionnelle ?', ['L’âge d’un arbre et sa hauteur', 'Le prix de pommes payées au kilogramme', 'La pointure de chaussures et l’âge', 'Le nombre de pages lues et l’heure qu’il est'], 1, 'Le prix est égal au poids multiplié par le prix au kilo fixe.'),
          Q('Si 3 stylos coûtent 6 €, combien coûtent 6 stylos identiques ?', ['9 €', '12 €', '18 €', '8 €'], 1, 'Deux fois plus de stylos = deux fois plus cher (6 × 2 = 12 €).')],
        [['Proportionnalité', 'Relation entre deux grandeurs qui varient dans le même rapport multiplicatif.']]),
      z(2, 'Le passage par l’unité et les tableaux', 55,
        ['Résoudre un problème de proportionnalité en passant par la valeur d’une unité (règle de trois).', 'Compléter un tableau par linéarité (additionner des colonnes ou multiplier une colonne).'],
        'Tableaux de proportionnalité à compléter.',
        [['Situation problème', 10, 'Si 4 cahiers coûtent 10 €, combien coûtent 7 cahiers ?'], ['Méthode 1 : passage par l’unité', 20, '1. Calculer le prix d’un cahier : 10 ÷ 4 = 2,50 €. 2. Multiplier par 7 : 7 × 2,50 = 17,50 €.'], ['Méthode 2 : coefficient', 15, 'Le coefficient multiplicateur est 2,5. On multiplie la ligne du haut par 2,5.'], ['Trace', 10, 'Méthode du passage par l’unité rédigée pas à pas.']],
        ['Schéma fléché en 2 étapes : division par 4 pour 1 cahier, puis multiplication par 7.', 'Résoudre en additionnant des colonnes (prix de 3 + prix de 4 = prix de 7).'],
        'Critère : calcul exact avec explication de l’étape unitaire.', 'Fiche méthode « Le passage par l’unité ».',
        'Pour trouver une valeur inconnue, on peut chercher la valeur d’une seule unité (en divisant), puis multiplier ce résultat par la quantité voulue.',
        [E('Problème des 4 cahiers pour 10 €', ['Étape 1 (trouver l’unité) : 1 cahier coûte 10 € ÷ 4 = 2,50 €.', 'Étape 2 (calculer pour 7) : 7 cahiers coûtent 7 × 2,50 € = 17,50 €.', 'Le prix de 7 cahiers est donc de 17,50 €.'])],
        [Q('Si 5 bouteilles de jus coûtent 15 €, quel est le prix d’une seule bouteille ?', ['2 €', '3 €', '5 €', '7,50 €'], 1, '15 ÷ 5 = 3 € par bouteille.'),
          Q('Si 5 bouteilles coûtent 15 €, combien coûtent 8 bouteilles ?', ['20 €', '24 €', '25 €', '30 €'], 1, '8 × 3 € = 24 €.')],
        [['Passage par l’unité', 'Méthode consistant à calculer d’abord la valeur pour 1 pour ensuite trouver n’importe quelle quantité.']]),
      z(3, 'Appliquer un pourcentage', 55,
        ['Comprendre qu’un pourcentage est une fraction de dénominateur 100.', 'Calculer mentalement des pourcentages usuels : 50 % (moitié), 25 % (quart), 10 % (dixième).'],
        'Étiquettes de soldes, carrés de 100 carreaux.',
        [['Observation', 10, 'Que veut dire « 20 % de réduction » ? Sur 100 €, on économise 20 €.'], ['Les pourcentages repères', 20, '50 % = diviser par 2 ; 25 % = diviser par 4 ; 10 % = diviser par 10.'], ['Règle générale', 15, 'Pour prendre t % d’un nombre, on multiplie par t et on divise par 100.'], ['Trace', 10, 'Tableau des pourcentages usuels.']],
        ['Colorier sur une grille de 100 carreaux pour visualiser le pourcentage.', 'Calculer le nouveau prix après une réduction de 20 % sur un article à 40 €.'],
        'Critère : 4 calculs de pourcentages justes sur 5.', 'Fiche réflexe « Les pourcentages ».',
        'Un pourcentage est une proportion rapportée à 100 ; prendre t % d’un nombre revient à multiplier ce nombre par la fraction t/100.',
        [T(['Pourcentage', 'Fraction équivalente', 'Astuce de calcul mental'], [['50 %', '1/2', 'Diviser par 2'], ['25 %', '1/4', 'Diviser par 4 (ou diviser deux fois par 2)'], ['10 %', '1/10', 'Diviser par 10'], ['20 %', '2/10 ou 1/5', 'Diviser par 10 puis multiplier par 2 (ou diviser par 5)'], ['75 %', '3/4', 'Prendre la moitié plus le quart']], 'Les pourcentages indispensables')],
        [Q('Que vaut 50 % de 80 € ?', ['20 €', '40 €', '50 €', '8 €'], 1, '50 % correspond à la moitié : 80 ÷ 2 = 40 €.'),
          Q('Dans un collège de 500 élèves, 10 % sont externes. Combien cela fait-il d’élèves ?', ['5 élèves', '50 élèves', '100 élèves', '250 élèves'], 1, '10 % de 500 = 500 ÷ 10 = 50 élèves.')],
        [['Pourcentage', 'Rapport exprimé sous la forme d’une fraction de 100, noté avec le symbole %.']]),
      z(4, 'Échelles et agrandissement / réduction', 55,
        ['Comprendre la signification d’une échelle sur une carte ou un plan.', 'Calculer une distance réelle à partir d’une distance sur le plan et inversement.'],
        'Plans de la ville, cartes de randonnée IGN au 1/25 000.',
        [['Observation', 10, 'Sur une carte, l’échelle indique 1/10 000. Qu’est-ce que cela signifie ? 1 cm sur la carte représente 10 000 cm en réalité.'], ['Conversion', 20, '10 000 cm = 100 m. Donc 1 cm sur le plan = 100 m sur le terrain.'], ['Entraînement', 15, 'Si deux villages sont distants de 5 cm sur la carte, quelle est leur distance réelle ? 5 × 100 m = 500 m.'], ['Trace', 10, 'Définition d’une échelle et tableau de proportionnalité associé.']],
        ['Tableau de conversion cm / m / km sous les yeux.', 'Calculer l’échelle d’un dessin où une pièce de 6 mètres est représentée par 12 cm.'],
        'Critère : calcul exact avec conversion correcte des unités de longueur.', 'Fiche de cours « Les échelles ».',
        'L’échelle d’un plan est le coefficient de proportionnalité entre les distances sur le plan et les distances réelles, exprimées dans la même unité.',
        [R('Formule de l’échelle', ['Échelle = Distance sur le plan / Distance réelle (dans la même unité !)', 'Exemple : Échelle 1 / 25 000 signifie que 1 cm sur la carte représente 25 000 cm = 250 m en réalité.'])],
        [Q('Sur une carte à l’échelle 1/50 000, que représente 1 cm ?', ['50 mètres', '500 mètres', '5 kilomètres', '50 kilomètres'], 1, '1 cm = 50 000 cm = 500 m (soit 0,5 km).'),
          Q('Si deux villes sont séparées de 4 cm sur cette carte (1 cm = 500 m), quelle est la distance réelle ?', ['2 000 m (soit 2 km)', '4 km', '200 m', '10 km'], 0, '4 × 500 m = 2 000 m = 2 km.')],
        [['Échelle', 'Rapport entre la mesure sur une représentation et la mesure réelle correspondante.']])
    ],
    ex: [
      X('Si 3 kg de cerises coûtent 12 €, combien coûtent 5 kg ?', '20 €', '1 kg coûte 12 ÷ 3 = 4 €, donc 5 kg coûtent 5 × 4 = 20 €.', '20 €.', ['15 €', '18 €', '20 €', '25 €']),
      X('Un pull à 60 € bénéficie d’une remise de 20 %. Quel est le montant de la remise en euros ?', '12 €', '10 % de 60 = 6 €, donc 20 % = 12 €.', '12 € (le nouveau prix est de 48 €).'),
      X('Sur un plan à l’échelle 1/200, un couloir mesure 5 cm. Quelle est sa longueur réelle en mètres ?', '10 mètres', '5 cm × 200 = 1 000 cm = 10 m.', '10 mètres.', ['1 mètre', '10 mètres', '100 mètres', '5 mètres'])
    ],
    cards: [
      ['Qu’est-ce qu’une situation de proportionnalité ?', 'Une situation où l’on passe d’une grandeur à l’autre en multipliant par un coefficient constant.'],
      ['Comment calcule-t-on facilement 10 % d’un montant ?', 'En divisant ce montant par 10 (décalage de virgule d’un rang vers la gauche).'],
      ['Comment calcule-t-on 25 % d’un nombre ?', 'En prenant le quart du nombre (diviser par 4).'],
      ['Que signifie une échelle 1/1 000 ?', 'Que 1 cm sur le plan représente 1 000 cm (soit 10 mètres) dans la réalité.'],
      ['Quelle méthode permet de trouver le prix de 7 objets quand on connaît le prix de 4 objets ?', 'Le passage par l’unité : calculer le prix d’un objet, puis multiplier par 7.']
    ],
    exam: {
      title: 'Évaluation M6 : Proportionnalité, pourcentages et échelles', mins: 50,
      parts: [
        ['Reconnaissance et tableaux', 'Compléter un tableau proportionnel', 5, 'Dans une recette pour 4 personnes, il faut 250 g de farine et 3 œufs. Remplis le tableau pour 6 personnes et pour 10 personnes.', 'Pour 1 personne : 62,5 g farine et 0,75 œuf. Pour 6 personnes : 375 g farine et 4,5 œufs (ou 5 œufs). Pour 10 personnes : 625 g farine et 7,5 œufs.'],
        ['Passage par l’unité', 'Résoudre par la règle de trois', 5, 'Une voiture consomme 24 litres d’essence pour parcourir 400 km à vitesse constante. Combien consomme-t-elle pour 100 km ? Pour 250 km ?', 'Pour 100 km : 24 ÷ 4 = 6 litres. Pour 250 km : 2,5 × 6 = 15 litres.'],
        ['Pourcentages et réductions', 'Appliquer un pourcentage', 5, 'Un vélo coûte 320 €. Pendant les soldes, il est affiché avec une remise de 15 %. Calcule le montant de la réduction, puis le prix final payé par le client.', 'Montant réduction : 15 % de 320 = (320 × 15) ÷ 100 = 48 €. Prix final : 320 − 48 = 272 €.'],
        ['Échelle de carte', 'Calculer des distances réelles', 5, 'Sur une carte de randonnée à l’échelle 1/25 000, le sentier entre deux refuges mesure 12 cm. Quelle est la distance réelle à vol d’oiseau en kilomètres ?', 'Distance réelle = 12 × 25 000 cm = 300 000 cm = 3 000 m = 3 kilomètres.']
      ],
      rubric: [['Rigueur de calcul dans le tableau', 5], ['Maîtrise du passage par l’unité', 5], ['Calcul exact du pourcentage et du prix final', 5], ['Conversion d’unités et calcul d’échelle', 5]]
    }
  });

  /* ======================================================================== M7 */
  B.add({
    id: 'M7', disc: 'ma', tri: [3], weeks: '4 semaines', skills: ['6e.ma.perimetres', '6e.ma.aires', '6e.ma.solides', '6e.ma.durees'],
    title: 'Grandeurs et mesures : périmètres, aires, durées et volumes',
    comp: 'Comparer, estimer et mesurer des grandeurs géométriques ; calculer des périmètres et des aires (carré, rectangle, triangle rectangle) ; calculer des durées et le volume d’un pavé droit.',
    enjeu: 'Ne plus confondre le contour (longueur 1D en mètres) et la surface intérieure (aire 2D en mètres carrés), et manipuler les unités de temps et de volume.',
    eval: 'Épreuve de géométrie métrique : calculs de périmètre, d’aire, conversion d’unités et calcul de durées.',
    pre: 'Périmètre du carré et du rectangle de CM2 ; lecture de l’heure.',
    voc: 'périmètre, aire, surface, volume, pavé droit, mètre carré, mètre cube, durée, heure, minute, seconde',
    allo: 'Tableau de conversion des unités de longueurs (1 colonne) et d’aires (2 colonnes par unité).',
    mat: 'Mètres rubans, quadrillages de 1 cm², solides en bois, horloges à aiguilles.',
    competences: [
      ['Distinguer périmètre et aire', 'Comprendre que deux figures peuvent avoir le même périmètre et des aires différentes.'],
      ['Calculer l’aire du rectangle et du triangle rectangle', 'Appliquer les formules A = L × l et A = (L × l) ÷ 2.'],
      ['Convertir les unités d’aire', 'Savoir que 1 m² = 100 dm² = 10 000 cm².'],
      ['Calculer des durées et des volumes', 'Gérer le système sexagésimal (base 60) et calculer le volume V = L × l × h d’un pavé droit.']
    ],
    notions: ['Périmètre vs Aire', 'Formules d’aire usuelles', 'Tableau des unités d’aire (2 colonnes)', 'Volume du pavé droit : V = L × l × h', 'Calculs d’horaires et durées'],
    seances: [
      z(1, 'Périmètre et contour des polygones', 55,
        ['Définir et calculer le périmètre d’un polygone.', 'Utiliser les formules du périmètre du carré (4 × c) et du rectangle (2 × (L + l)).'],
        'Mètre de couturière, ficelle, polygones découpés.',
        [['Expérience', 10, 'Mesurer le tour d’une table avec une ficelle : le périmètre est la longueur du contour fermé.'], ['Formules', 20, 'Rectangle : P = 2 × (L + l) ou 2L + 2l. Carré : P = 4 × c.'], ['Polygone quelconque', 15, 'Somme de tous les côtés dans la même unité.'], ['Trace', 10, 'Formules et conversions de longueurs.']],
        ['Repasser en couleur le contour avant de mesurer.', 'Calculer le périmètre d’une figure complexe composée d’un rectangle et d’un triangle.'],
        'Critère : application rigoureuse de la formule avec unité de longueur (cm, m).', 'Fiche mémo « Périmètre des polygones ».',
        'Le périmètre d’une figure fermée est la longueur totale de son contour ; il s’exprime en unités de longueur (mm, cm, m, km).',
        [R('Formules de périmètres usuels', ['Rectangle : Périmètre = 2 × (Longueur + largeur)', 'Carré : Périmètre = 4 × côté', 'Polygone quelconque : somme des longueurs de tous les côtés'])],
        [Q('Quel est le périmètre d’un rectangle de longueur 8 cm et de largeur 5 cm ?', ['13 cm', '26 cm', '40 cm²', '16 cm'], 1, '2 × (8 + 5) = 2 × 13 = 26 cm.'),
          Q('Un carré a un périmètre de 36 cm. Quelle est la longueur de son côté ?', ['6 cm', '9 cm', '18 cm', '12 cm'], 1, '36 ÷ 4 = 9 cm par côté.')],
        [['Périmètre', 'Longueur du contour d’une figure géométrique fermée.']]),
      z(2, 'Aire du rectangle et du triangle rectangle', 55,
        ['Différencier nettement périmètre (longueur 1D) et aire (surface 2D).', 'Calculer l’aire d’un carré, d’un rectangle et d’un triangle rectangle (demi-rectangle).'],
        'Papiers quadrillés de 1 cm², ciseaux.',
        [['Observation', 10, 'Combien de carrés de 1 cm² peut-on poser dans un rectangle de 5 cm sur 3 cm ? 3 rangées de 5 carrés = 15 cm².'], ['Formule du rectangle', 20, 'Aire = Longueur × largeur. Aire du carré = côté × côté.'], ['Le triangle rectangle', 15, 'Couper le rectangle en deux par la diagonale : l’aire du triangle rectangle est la moitié de celle du rectangle !'], ['Trace', 10, 'Formules d’aire illustrées.']],
        ['Colorier les carreaux intérieurs pour bien distinguer de la bordure.', 'Calculer l’aire d’une pièce en forme de L en la découpant en deux rectangles.'],
        'Critère : utilisation de l’unité d’aire (cm², m²) et division par 2 pour le triangle rectangle.', 'Tableau des formules d’aires.',
        'L’aire mesure la surface intérieure d’une figure ; l’aire d’un triangle rectangle est égale à la moitié du produit de ses deux côtés de l’angle droit.',
        [T(['Figure', 'Formule de l’aire', 'Exemple'], [['Carré de côté c', 'c × c = c²', 'c = 4 cm → Aire = 16 cm²'], ['Rectangle de dimensions L et l', 'L × l', 'L = 6 m, l = 3 m → Aire = 18 m²'], ['Triangle rectangle', '(Base × Hauteur) ÷ 2', 'Côtés 6 cm et 4 cm → (6 × 4) ÷ 2 = 12 cm²']], 'Formules d’aires fondamentales'),
          W('Ne jamais additionner des mètres avec des mètres carrés ! Ce sont deux grandeurs totalement différentes.')],
        [Q('Quelle est l’aire d’un rectangle de 7 m de long et 4 m de large ?', ['11 m', '22 m', '28 m²', '28 m'], 2, '7 × 4 = 28 mètres carrés (m²).'),
          Q('Quelle est l’aire d’un triangle rectangle dont les côtés de l’angle droit mesurent 6 cm et 8 cm ?', ['48 cm²', '24 cm²', '14 cm', '28 cm²'], 1, '(6 × 8) ÷ 2 = 48 ÷ 2 = 24 cm².')],
        [['Aire', 'Mesure de la surface intérieure d’une figure géométrique fermée.']]),
      z(3, 'Les unités d’aire et leurs conversions', 55,
        ['Comprendre pourquoi les unités d’aire ont deux colonnes par unité.', 'Effectuer des conversions d’aires (m², dm², cm²).'],
        'Grand carré de 1 m de côté tracé au sol, partagé en 100 carrés de 1 dm².',
        [['Constat visuel', 10, 'Dans un carré de 1 m de côté, il y a 10 dm sur la longueur et 10 dm sur la largeur : 10 × 10 = 100 dm² !'], ['Règle des deux colonnes', 20, 'Chaque unité d’aire est 100 fois plus grande que la précédente : il faut 2 colonnes par unité dans le tableau.'], ['Entraînement', 15, 'Convertir 4 m² en cm² (40 000 cm²) et 350 dm² en m² (3,5 m²).'], ['Trace', 10, 'Tableau de conversion des aires à 2 colonnes par rang.']],
        ['Tableau plastifié à 2 colonnes par unité avec séparateurs de couleur.', 'Initier aux unités agraires : l’are (1 a = 100 m²) et l’hectare (1 ha = 10 000 m²).'],
        'Critère : 4 conversions d’aires réussies sur 5.', 'Fiche de conversion des aires.',
        'Dans le tableau des unités d’aire, chaque unité comporte deux colonnes car on multiplie ou divise par 100 à chaque changement de rang.',
        [T(['m²', '', 'dm²', '', 'cm²', '', 'mm²', ''], [['d', 'u', 'd', 'u', 'd', 'u', 'd', 'u'], ['', '3', '5', '0', '0', '0', '', '']], 'Tableau des unités d’aire (3 m² 50 dm² = 35 000 cm²)')],
        [Q('Combien y a-t-il de centimètres carrés (cm²) dans un mètre carré (m²) ?', ['100', '1 000', '10 000', '1 000 000'], 2, '1 m = 100 cm, donc 1 m² = 100 × 100 = 10 000 cm².'),
          Q('Combien vaut 2,5 m² en décimètres carrés (dm²) ?', ['25 dm²', '250 dm²', '2 500 dm²', '0,25 dm²'], 1, 'On multiplie par 100 : 2,5 × 100 = 250 dm².')],
        [['Mètre carré', 'Aire d’un carré de 1 mètre de côté, noté m².']]),
      z(4, 'Volume du pavé droit et calcul de durées', 55,
        ['Calculer le volume d’un pavé droit par empilement de cubes unités (V = L × l × h).', 'Calculer des durées et des horaires en gérant les retenues de 60 minutes.'],
        'Cubes emboîtables en plastique, solides transparents remplis d’eau.',
        [['Le volume par cubes', 15, 'Construire un pavé de 4 cubes de long, 3 de large et 2 de haut : 4 × 3 = 12 cubes par couche, × 2 couches = 24 cubes unité.'], ['Formule du volume', 10, 'Volume = Longueur × largeur × hauteur. Unités : cm³, m³, litres (1 L = 1 dm³).'], ['Calcul de durées', 20, 'Un train part à 14 h 45 et le trajet dure 2 h 35. Quelle est l’heure d’arrivée ? 14 h 45 + 2 h 35 = 16 h 80 min = 17 h 20 min.'], ['Trace', 10, 'Formule du volume et schéma de calcul de durées par franchissement d’heure.']],
        ['Schéma de la ligne du temps pour sauter à l’heure pile.', 'Calculer le volume d’un aquarium en litres (1 dm³ = 1 litre).'],
        'Critère : formule du volume maîtrisée et conversion de 60 min en 1 h exacte.', 'Fiche de synthèse « Volume et durées ».',
        'Le volume d’un pavé droit est le produit de ses trois dimensions ; pour calculer des durées, on n’utilise pas la virgule mais la base de 60 minutes par heure.',
        [R('Formule du volume du pavé droit', ['Volume = Longueur × largeur × hauteur', 'V = L × l × h', 'Lien volume et contenance : 1 dm³ = 1 litre ; 1 000 litres = 1 m³.']),
          W('60 minutes = 1 heure ! 2 h 80 min n’existe pas : on convertit 80 min en 1 h 20 min pour écrire 3 h 20 min.')],
        [Q('Quel est le volume d’un pavé droit de dimensions 5 cm, 4 cm et 3 cm ?', ['12 cm³', '60 cm³', '20 cm³', '60 cm²'], 1, '5 × 4 × 3 = 60 centimètres cubes (cm³).'),
          Q('Un film commence à 20 h 50 et dure 1 h 40. À quelle heure se termine-t-il ?', ['21 h 90', '22 h 30', '22 h 10', '21 h 30'], 1, '20 h 50 + 10 min = 21 h 00 ; il reste 1 h 30 min → 22 h 30.')],
        [['Volume', 'Mesure de l’espace intérieur occupé par un solide en trois dimensions.']])
    ],
    ex: [
      X('Calcule le périmètre d’un rectangle de 12 m de long et 7 m de large.', '38 m', '2 × (12 + 7) = 2 × 19 = 38 m.', '38 m (mètres).'),
      X('Calcule l’aire d’un carré de 9 cm de côté.', '81 cm²', '9 × 9 = 81.', '81 cm² (centimètres carrés).'),
      X('Un cycliste roule pendant 1 h 45 min le matin et 2 h 30 min l’après-midi. Quelle est la durée totale ?', '4 h 15 min', '1 h + 2 h = 3 h ; 45 + 30 = 75 min = 1 h 15 min → 4 h 15 min.', '4 h 15 min (4 heures et 15 minutes).')
    ],
    cards: [
      ['Quelle est la différence entre périmètre et aire ?', 'Le périmètre est la longueur du contour (en m, cm) ; l’aire est la mesure de la surface intérieure (en m², cm²).'],
      ['Comment calcule-t-on l’aire d’un triangle rectangle ?', 'On multiplie les deux côtés de l’angle droit et on divise le résultat par 2.'],
      ['Combien de décimètres carrés y a-t-il dans 1 m² ?', '100 dm².'],
      ['Quelle est la formule du volume d’un pavé droit ?', 'Volume = Longueur × largeur × hauteur (L × l × h).'],
      ['Combien de litres contient un récipient d’un volume de 1 dm³ ?', 'Exactement 1 litre.']
    ],
    exam: {
      title: 'Évaluation M7 : Périmètres, aires, volumes et durées', mins: 50,
      parts: [
        ['Calculs de périmètres', 'Calculer le contour de figures planes', 5, 'Calcule : (1) Le périmètre d’un carré de côté 7,5 cm ; (2) Le périmètre d’un rectangle de longueur 14 cm et largeur 8,5 cm.', '(1) 4 × 7,5 = 30 cm ; (2) 2 × (14 + 8,5) = 2 × 22,5 = 45 cm.'],
        ['Calculs d’aires et conversions', 'Calculer et convertir des surfaces', 5, 'Calcule l’aire d’un rectangle de 15 m sur 6 m et celle d’un triangle rectangle de côtés 8 cm et 5 cm. Convertis 4,5 m² en dm² et 350 cm² en dm².', 'Aire rectangle : 15 × 6 = 90 m² ; Aire triangle : (8 × 5) ÷ 2 = 20 cm² ; Conversions : 4,5 m² = 450 dm² ; 350 cm² = 3,5 dm².'],
        ['Calcul de durées', 'Gérer les heures et minutes', 5, 'Un avion décolle à 9 h 45 et atterrit à 12 h 20. Quelle est la durée exacte du vol ? S’il avait décollé avec 35 minutes de retard, à quelle heure serait-il arrivé ?', 'Durée vol : de 9 h 45 à 10 h 00 (15 min) + 2 h 20 = 2 h 35 min. Nouvel horaire d’arrivée : 12 h 20 + 35 min = 12 h 55.'],
        ['Volume du pavé droit et problème', 'Appliquer la formule du volume', 5, 'Un aquarium mesure 60 cm de long, 40 cm de large et 30 cm de haut. Calcule son volume en cm³, puis en dm³. Combien de litres d’eau peut-il contenir au maximum ?', 'Volume = 60 × 40 × 30 = 72 000 cm³. En dm³ : 72 000 ÷ 1 000 = 72 dm³. Il peut contenir 72 litres d’eau.']
      ],
      rubric: [['Précision des calculs de périmètre', 5], ['Maîtrise des formules d’aire et conversions', 5], ['Raisonnement rigoureux sur les durées', 5], ['Calcul de volume et conversion en litres', 5]]
    }
  });

  /* ======================================================================== M8 */
  B.add({
    id: 'M8', disc: 'ma', tri: [3], weeks: '4 semaines', skills: ['6e.ma.droites', '6e.ma.figures-planes', '6e.ma.symetrie-axiale', '6e.ma.solides'],
    title: 'Géométrie plane, symétrie axiale et solides',
    comp: 'Tracer et reconnaître droites sécantes, perpendiculaires et parallèles ; construire des cercles et triangles ; construire le symétrique d’une figure par symétrie axiale ; reconnaître et décrire des solides usuels.',
    enjeu: 'Passer de la perception intuitive des formes au tracé géométrique précis avec les instruments (règle, équerre, compas, rapporteur) et maîtriser la symétrie par pliage.',
    eval: 'Contrôle de tracés géométriques aux instruments, construction de symétriques sur quadrillage et papier blanc, et patrons de solides.',
    pre: 'Usage de la règle et de l’équerre de CM2 ; reconnaissance des polygones.',
    voc: 'droite, segment, milieu, perpendiculaire, parallèle, cercle, rayon, diamètre, symétrie axiale, médiatrice, patron',
    allo: 'Gabarits d’angles droits en plastique, papier calque pour vérifier la symétrie par superposition.',
    mat: 'Règle graduée, équerre, compas à pointe sèche, papier calque, ciseaux.',
    competences: [
      ['Manipuler le vocabulaire géométrique', 'Noter correctement [AB] (segment), (AB) (droite), AB (longueur).'],
      ['Tracer perpendiculaires et parallèles', 'Utiliser la règle et l’équerre avec soin et précision.'],
      ['Construire le symétrique par rapport à une droite', 'Conserver les longueurs, les angles et les aires.'],
      ['Reconnaître et fabriquer des solides', 'Reconnaître pavé droit, cube, prisme et associer un solide à son patron.']
    ],
    notions: ['Notations géométriques [AB], (AB), AB', 'Droites perpendiculaires et parallèles', 'Propriétés des quadrilatères et triangles', 'La symétrie axiale (conservation)', 'Patrons du pavé et du cube'],
    seances: [
      z(1, 'Vocabulaire géométrique et tracés de droites', 55,
        ['Distinguer droite (AB), segment [AB] et longueur AB.', 'Tracer des droites perpendiculaires et des droites parallèles avec la règle et l’équerre.'],
        'Feuilles blanches non quadrillées, règles et équerres.',
        [['Notations', 10, 'Différence entre [AB] qui a deux extrémités et (AB) qui est infinie. AB sans parenthèse est un nombre (la longueur).'], ['Tracé de perpendiculaire', 20, 'Poser un côté de l’angle droit de l’équerre sur la droite, faire glisser jusqu’au point, tracer.'], ['Tracé de parallèle', 15, 'Utiliser la règle comme rail et faire glisser l’équerre le long du rail.'], ['Trace', 10, 'Fiche technique des notations et tracés.']],
        ['Flèches et symboles d’angle droit codés en rouge.', 'Démontrer que si deux droites sont perpendiculaires à une même troisième, alors elles sont parallèles.'],
        'Critère : tracés nets au crayon bien taillé avec symbole d’angle droit codé.', 'Guide des notations géométriques.',
        'La précision géométrique exige des instruments bien tenus et des notations rigoureuses : [AB] est un segment délimité, (AB) est une droite infinie.',
        [T(['Notation', 'Nom', 'Signification', 'Exemple'], [['(AB)', 'Droite', 'Ligne droite passant par A et B, infinie', 'On ne peut pas mesurer sa longueur'], ['[AB]', 'Segment', 'Portion de droite délimitée par A et B', 'On peut mesurer sa longueur'], ['[AB)', 'Demi-droite', 'Part de A et passe par B sans fin', 'Origine A'], ['AB', 'Longueur', 'Mesure de la distance entre A et B', 'AB = 6 cm']], 'Les notations géométriques fondamentales'),
          K(['Deux droites sécantes se coupent en un point.', 'Deux droites perpendiculaires se coupent en formant un angle droit (90°).', 'Deux droites parallèles ne se coupent jamais.'])],
        [Q('Que représente la notation [CD] avec des crochets ?', ['Une droite infinie', 'Un segment de droite délimité par C et D', 'La longueur en centimètres', 'Un cercle'], 1, 'Les crochets indiquent les extrémités fermées du segment.'),
          Q('Si deux droites sont toutes les deux perpendiculaires à la même droite (d), comment sont-elles entre elles ?', ['Elles sont perpendiculaires', 'Elles sont parallèles', 'Elles se coupent à 45°', 'On ne peut pas savoir'], 1, 'C’est la propriété fondamentale des droites parallèles.')],
        [['Segment', 'Portion de droite comprise entre deux points appelés ses extrémités.']]),
      z(2, 'Le cercle et les triangles particuliers', 55,
        ['Tracer un cercle au compas ; distinguer rayon, diamètre et corde.', 'Construire un triangle connaissant la longueur de ses trois côtés.'],
        'Compas, règles graduées.',
        [['Le cercle', 15, 'Définition : tous les points situés à la même distance (rayon) du centre O. Diamètre = 2 × rayon.'], ['Construction de triangle', 20, 'Tracer la base au compas, puis tracer deux arcs de cercle dont le croisement donne le 3e sommet.'], ['Triangles particuliers', 10, 'Triangle isocèle (2 côtés égaux), équilatéral (3 côtés égaux), rectangle (1 angle droit).'], ['Trace', 10, 'Vocabulaire du cercle et étapes de construction du triangle.']],
        ['Tracer un arc de cercle bien visible avant de placer le sommet.', 'Construire un triangle à la fois rectangle et isocèle.'],
        'Critère : compas manipulé par la tête sans changer l’écartement.', 'Fiche outil « Cercle et triangles ».',
        'Le compas est l’instrument de report des longueurs ; il permet de tracer des cercles et de construire des triangles connaissant la longueur de leurs côtés.',
        [D('Un **cercle** de centre O et de rayon R est l’ensemble de tous les points du plan situés à la distance R du point O.', 'Cercle'),
          R('Triangles particuliers', ['Triangle isocèle : deux côtés de même longueur (et deux angles égaux).', 'Triangle équilatéral : trois côtés de même longueur (et trois angles de 60°).', 'Triangle rectangle : un angle droit de 90° (le côté opposé s’appelle l’hypoténuse).'])],
        [Q('Si le rayon d’un cercle mesure 4,5 cm, combien mesure son diamètre ?', ['4,5 cm', '9 cm', '13,5 cm', '2,25 cm'], 1, 'Le diamètre vaut le double du rayon : 4,5 × 2 = 9 cm.'),
          Q('Comment s’appelle un triangle qui possède trois côtés de même longueur ?', ['Isocèle', 'Équilatéral', 'Rectangle', 'Scalène'], 1, 'Équilatéral signifie « côtés égaux ».')],
        [['Rayon', 'Segment reliant le centre d’un cercle à un point de ce cercle, ou sa longueur.']]),
      z(3, 'La symétrie axiale : pliage et médiatrice', 55,
        ['Construire le symétrique d’un point, d’un segment et d’une figure par rapport à une droite.', 'Comprendre que la droite de symétrie est la médiatrice du segment reliant un point à son symétrique.'],
        'Papier calque, miroirs de géométrie, quadrillages.',
        [['Expérience du calque', 10, 'Plier le calque sur l’axe : les deux figures se superposent exactement par pliage.'], ['Propriété de la médiatrice', 20, 'Le segment [AA’] coupe l’axe perpendiculairement en son milieu.'], ['Construction sur papier blanc', 15, 'Tracer la perpendiculaire à l’axe passant par A, puis reporter la même distance au compas pour placer A’.'], ['Trace', 10, 'Définition de la symétrie axiale et propriétés de conservation.']],
        ['Quadrillages avec axe vertical, horizontal puis oblique.', 'Construire le symétrique d’une lettre ou d’un dessin complexe.'],
        'Critère : perpendicularité vérifiée à l’équerre et égalité des distances au compas.', 'Fiche méthode « Construire un symétrique ».',
        'La symétrie axiale correspond à un retournement par pliage le long de l’axe ; elle conserve les longueurs, les angles et les aires.',
        [D('L’axe de symétrie est la **médiatrice** du segment qui joint un point et son symétrique (perpendiculaire au milieu).', 'Médiatrice'),
          K(['La symétrie axiale conserve les longueurs : le symétrique d’un segment a la même longueur.', 'Elle conserve les angles et les aires.', 'Le symétrique d’une droite est une droite.'])],
        [Q('Que fait une figure lorsqu’on lui applique une symétrie axiale ?', ['Elle s’agrandit', 'Elle tourne sans se retourner', 'Elle se retourne par pliage comme dans un miroir', 'Elle rétrécit'], 2, 'C’est une image en miroir par rapport à l’axe.'),
          Q('Si un segment [AB] mesure 7 cm, combien mesure son symétrique [A’B’] ?', ['14 cm', '7 cm', '3,5 cm', 'Cela dépend de l’axe'], 1, 'La symétrie conserve les longueurs.')],
        [['Symétrie axiale', 'Transformation géométrique associant à chaque point son image par retournement autour d’un axe.']]),
      z(4, 'Les solides : description et patrons', 55,
        ['Reconnaître et décrire les solides usuels (cube, pavé droit, cylindre, cône, pyramide, sphère).', 'Associer un solide à son patron et construire le patron d’un pavé droit.'],
        'Solides en plastique transparent, patrons en carton à plier.',
        [['Observation', 10, 'Compter les faces, sommets et arêtes d’un cube et d’un pavé droit.'], ['Le pavé droit', 20, '6 faces rectangulaires, 8 sommets, 12 arêtes. Faces opposées identiques et parallèles.'], ['Le patron', 15, 'Dessin à plat qui, par pliage sans chevauchement, permet de reformer le solide.'], ['Trace', 10, 'Schéma du pavé droit en perspective cavalière et patron en croix.']],
        ['Modèle de patron dépliable sous les yeux.', 'Reconnaître parmi 4 dessins lequel ne peut pas être le patron d’un cube.'],
        'Critère : nombre exact de faces (6) et dimensions correspondantes sur le patron.', 'Fiche de cours « Solides et patrons ».',
        'Un pavé droit possède 6 faces rectangulaires, 8 sommets et 12 arêtes ; son patron est un dessin en deux dimensions composé de ses 6 faces assemblées.',
        [T(['Solide', 'Nombre de faces', 'Nombre de sommets', 'Nombre d’arêtes'], [['Cube', '6 faces carrées égales', '8 sommets', '12 arêtes égales'], ['Pavé droit', '6 faces rectangulaires', '8 sommets', '12 arêtes'], ['Pyramide à base carrée', '5 faces (1 carré + 4 triangles)', '5 sommets', '8 arêtes'], ['Cylindre de révolution', '3 faces (2 disques + 1 rectangle)', '0 sommet', '2 arêtes courbes']], 'Les principaux solides de 6e'),
          K(['En perspective cavalière, les arêtes cachées se tracent toujours en pointillés !'])],
        [Q('Combien de sommets possède un pavé droit ?', ['6 sommets', '8 sommets', '12 sommets', '4 sommets'], 1, '4 sommets en haut et 4 sommets en bas = 8 sommets.'),
          Q('Combien de faces possède le patron d’un cube ?', ['4 faces', '6 faces carrées', '8 faces', '12 faces'], 1, 'Un cube est délimité par 6 faces carrées identiques.')],
        [['Patron', 'Figure plane d’un seul tenant qui, après pliage, permet de reconstituer un solide sans chevauchement.']])
    ],
    ex: [
      X('Combien d’arêtes possède un pavé droit ?', '12', '4 sur la face inférieure, 4 sur la face supérieure, 4 arêtes verticales.', '12 arêtes.', ['6', '8', '12', '16']),
      X('Quel est le symétrique d’un angle droit de 90° par rapport à une droite ?', 'un angle droit de 90°', 'La symétrie axiale conserve la mesure des angles.', 'Un angle droit de 90° (conservation des angles).'),
      X('Comment note-t-on la droite passant par les points E et F ?', '(EF)', 'Les parenthèses désignent la droite.', '(EF).', ['[EF]', '(EF)', 'EF', '[EF)'])
    ],
    cards: [
      ['Quelle est la différence entre [AB] et (AB) ?', '[AB] est le segment délimité entre A et B ; (AB) est la droite infinie passant par A et B.'],
      ['Qu’est-ce qu’un triangle isocèle ?', 'Un triangle qui a au moins deux côtés de même longueur.'],
      ['Quelles sont les propriétés conservées par la symétrie axiale ?', 'Les longueurs, les mesures d’angles, l’alignement des points et les aires.'],
      ['Combien de faces, sommets et arêtes possède un cube ?', '6 faces carrées, 8 sommets et 12 arêtes.'],
      ['Qu’est-ce que la médiatrice d’un segment ?', 'La droite perpendiculaire à ce segment qui passe en son milieu exact.']
    ],
    exam: {
      title: 'Évaluation M8 : Géométrie plane, symétrie et solides', mins: 50,
      parts: [
        ['Tracés aux instruments et vocabulaire', 'Tracer perpendiculaires et parallèles', 5, 'Trace une droite (d) et place un point A n’appartenant pas à (d). Trace à la règle et à l’équerre la droite (d1) perpendiculaire à (d) passant par A, puis la droite (d2) parallèle à (d) passant par A.', 'Tracé géométrique soigné au crayon, codage de l’angle droit présent, parallélisme rigoureux.'],
        ['Construction de triangle', 'Construire au compas', 5, 'Construis au compas un triangle ABC tel que AB = 7 cm, AC = 5 cm et BC = 4 cm. Quelle est la nature de ce triangle ?', 'Tracé précis de la base [AB] à la règle, arcs de cercle tracés au compas pour placer C. Triangle quelconque (ou scalène).'],
        ['Symétrie axiale', 'Construire une figure symétrique', 5, 'Sur une feuille, trace un triangle quelconque et une droite (d) extérieure. Construis le symétrique de ce triangle par rapport à la droite (d) en laissant apparents les traits de construction.', 'Perpendiculaires à l’axe tracées et prolongées, reports de distances exacts au compas, figure symétrique fermée et codée.'],
        ['Solides et perspective', 'Décrire un solide et son patron', 5, 'Dessine à main levée un pavé droit en perspective cavalière (avec arêtes cachées en pointillés). Indique le nombre de faces, d’arêtes et de sommets. Dessine une esquisse de son patron.', 'Perspective cavalière correcte avec pointillés pour les 3 arêtes cachées ; 6 faces, 12 arêtes, 8 sommets ; patron en croix à 6 rectangles cohérent.']
      ],
      rubric: [['Soin des tracés et respect des instruments', 5], ['Précision de la construction au compas', 5], ['Rigueur de la symétrie axiale', 5], ['Représentation exacte du solide et du patron', 5]]
    }
  });

})(typeof window !== 'undefined' ? window : globalThis);
