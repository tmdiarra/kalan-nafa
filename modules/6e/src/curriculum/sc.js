/* 6e Sciences et technologie S1 à S4 : Matière/énergie/mouvement, Le vivant, Objets techniques, La planète Terre. */
(function (root) {
  'use strict';
  var B = root.C6B, z = B.z, D = B.D, R = B.R, K = B.K, W = B.W, M = B.M, E = B.E, P = B.P, L = B.L, T = B.T, Q = B.Q, X = B.X;

  /* ======================================================================== S1 */
  B.add({
    id: 'S1', disc: 'sc', tri: [1], weeks: '4 semaines', skills: ['6e.pc.etats-matiere', '6e.pc.melanges', '6e.pc.mouvement-vitesse', '6e.pc.energie-sources'],
    title: 'Matière, mouvement, énergie et information',
    comp: 'Décrire les états et la constitution de la matière ; caractériser un mouvement et calculer une vitesse ; identifier différentes formes d’énergie et leurs conversions.',
    enjeu: 'Comprendre les propriétés physiques du monde matériel à travers la démarche expérimentale et les mesures instrumentales.',
    eval: 'Évaluation expérimentale sur les mélanges, les calculs de vitesse et les bilans d’énergie.',
    pre: 'États de l’eau et circuits électriques de base du Cycle 3 (CM1-CM2).',
    voc: 'masse, volume, état physique, mélange homogène, hétérogène, dissolution, trajectoire, vitesse, énergie cinétique, énergie renouvelable',
    allo: 'Schémas d’expériences fléchés pas à pas, lexique illustré du matériel de laboratoire.',
    mat: 'Éprouvettes graduées, balances électroniques, chronomètres, rails de guidage, thermomètres.',
    competences: [
      ['Distinguer masse et volume', 'Mesurer une masse en grammes et un volume en millilitres.'],
      ['Séparer les constituants d’un mélange', 'Mettre en œuvre décantation, filtration et évaporation.'],
      ['Caractériser un mouvement', 'Définir la trajectoire (rectiligne, circulaire) et calculer la vitesse moyenne v = d / t.'],
      ['Identifier les conversions d’énergie', 'Reconnaître les sources (vent, soleil, uranium) et les formes (thermique, électrique, cinétique).']
    ],
    notions: ['Conservation de la masse lors d’un changement d’état', 'Mélanges homogènes et hétérogènes', 'Vitesse v = d / t', 'Chaîne énergétique'],
    seances: [
      z(1, 'Les états de la matière et la conservation de la masse', 55,
        ['Caractériser solide, liquide et gaz au niveau macroscopique.', 'Vérifier expérimentalement que la masse se conserve lors d’un changement d’état.'],
        'Glaçons, balances de précision, béchers fermés pour éviter l’évaporation.',
        [['Questionnement', 10, 'Quand un glaçon fond dans un verre fermé, le liquide pèse-t-il plus lourd, moins lourd ou pareil ?'], ['Expérience', 20, 'Peser le glaçon solide, attendre la fusion complète, peser l’eau liquide obtenue.'], ['Résultat', 15, 'La masse est rigoureusement identique (ex : 45,2 g avant et après).'], ['Trace', 10, 'Bilan sur la conservation de la matière et les changements d’état.']],
        ['Schéma de la balance avec affichage numérique avant / après.', 'Expliquer pourquoi une bouteille d’eau pleine éclate au congélateur (le volume augmente mais la masse ne change pas).'],
        'Critère : énoncé clair de la loi de conservation de la masse.', 'Schéma expérimental de la fusion de la glace.',
        'La matière change de forme et de volume lors d’un changement d’état, mais le nombre de particules reste le même : la masse ne change pas.',
        [D('La **masse** mesure la quantité de matière contenue dans un objet (en grammes ou kilogrammes).', 'La masse'),
          K(['Solide : forme propre, saisissable avec les doigts.', 'Liquide : prend la forme du récipient, surface libre horizontale.', 'Gaz : compressible, occupe tout le volume disponible.', 'Lors d’un changement d’état, la masse se conserve.'])],
        [Q('Un glaçon de 50 g fond entièrement dans un bocal hermétiquement fermé. Quelle est la masse de l’eau liquide obtenue ?', ['40 g', '50 g', '60 g', '0 g'], 1, 'La masse se conserve toujours lors d’un changement d’état.'),
          Q('Quel état de la matière possède une forme propre qu’on peut saisir avec les doigts ?', ['L’état gazeux', 'L’état solide', 'L’état liquide', 'Le vide'], 1, 'Les solides ont une forme propre définie.')],
        [['Fusion', 'Passage de l’état solide à l’état liquide par apport de chaleur.']]),
      z(2, 'Mélanges et techniques de séparation', 55,
        ['Distinguer mélange homogène (un seul constituant visible) et hétérogène (plusieurs constituants visibles).', 'Mettre en œuvre filtration, décantation et évaporation.'],
        'Eau, sable, huile, sel, entonnoirs, filtres à café, éprouvettes.',
        [['Observation', 10, 'Mélanger eau + sable puis eau + sel : observer à l’œil nu.'], ['Expérimentation', 20, 'Atelier décantation du sable, filtration de l’eau trouble, récupération du sel par évaporation.'], ['Structuration', 15, 'Vocabulaire : soluble, dissolution, solution saturée.'], ['Trace', 10, 'Schémas légendés de la filtration et de la décantation.']],
        ['Schéma fléché du montage de filtration (bécher, entonnoir, filtre, filtrat).', 'Expliquer comment les marais salants produisent le sel de table.'],
        'Critère : schémas d’expériences conformes aux règles de dessin scientifique.', 'Fiche de synthèse « Séparer les mélanges ».',
        'Un mélange hétérogène laisse voir au moins deux constituants à l’œil nu ; un mélange homogène n’en montre qu’un seul. On sépare les mélanges par décantation, filtration ou vaporisation.',
        [T(['Technique', 'Principe', 'Ce que l’on sépare'], [['Décantation', 'Laisser reposer pour que les constituants les plus lourds tombent au fond', 'Eau et terre / Eau et huile'], ['Filtration', 'Faire passer à travers un filtre qui retient les particules solides', 'Eau boueuse → eau limpide'], ['Évaporation', 'Chauffer pour faire évaporer l’eau et récupérer le solide dissous', 'Eau salée → cristaux de sel']], 'Les techniques de séparation de mélanges')],
        [Q('L’eau salée limpide est un mélange :', ['Hétérogène', 'Homogène', 'Solide', 'Gazeux'], 1, 'On ne distingue pas le sel de l’eau à l’œil nu.'),
          Q('Quelle méthode permet de récupérer le sel dissous dans l’eau de mer ?', ['La filtration', 'L’évaporation de l’eau', 'La décantation', 'Le tamisage'], 1, 'L’eau s’évapore sous la chaleur du soleil et laisse le sel cristallisé.')],
        [['Filtrat', 'Liquide limpide recueilli après une filtration.']]),
      z(3, 'Caractériser un mouvement et calculer une vitesse', 55,
        ['Identifier la trajectoire d’un objet en mouvement (rectiligne ou circulaire).', 'Appliquer la formule de la vitesse moyenne v = d / t avec les bonnes unités.'],
        'Voiturettes à friction, chronomètres, mètres rubans.',
        [['Observation', 10, 'Vidéo d’un train en ligne droite et d’une grande roue : décrire les trajectoires.'], ['Mesure', 20, 'Mesurer la distance d (en mètres) et le temps t (en secondes) d’une voiturette.'], ['Calcul', 15, 'Calculer la vitesse : v = d ÷ t en m/s, puis convertir en km/h (× 3,6).'], ['Trace', 10, 'Formule de la vitesse et types de mouvements.']],
        ['Formule v = d / t inscrite dans un triangle mémo.', 'Calculer la vitesse d’un marcheur qui fait 100 m en 50 secondes (2 m/s = 7,2 km/h).'],
        'Critère : calcul exact avec mention obligatoire de l’unité (m/s ou km/h).', 'Fiche de cours « Mouvement et vitesse ».',
        'Le mouvement d’un objet est défini par sa trajectoire (la ligne suivie par ses positions successives) et par l’évolution de sa vitesse au cours du temps.',
        [R('Formule de la vitesse moyenne', ['v = d / t', 'v : vitesse (en m/s ou en km/h)', 'd : distance parcourue (en m ou en km)', 't : durée du déplacement (en s ou en h)']),
          K(['Trajectoire rectiligne : le mouvement suit une ligne droite.', 'Trajectoire circulaire : le mouvement suit un cercle.', 'Mouvement uniforme : la vitesse reste constante.'])],
        [Q('Un coureur parcourt 200 mètres en 25 secondes. Quelle est sa vitesse moyenne ?', ['8 m/s', '5 m/s', '10 m/s', '50 m/s'], 0, '200 ÷ 25 = 8 mètres par seconde.'),
          Q('Si une voiture roule à une vitesse constante de 80 km/h en ligne droite, son mouvement est :', ['Rectiligne ralenti', 'Rectiligne uniforme', 'Circulaire accéléré', 'Immobile'], 1, 'Trajectoire en ligne droite et vitesse constante = rectiligne uniforme.')],
        [['Trajectoire', 'Ligne continue formée par l’ensemble des positions successives d’un corps en mouvement.']]),
      z(4, 'Sources et conversions d’énergie', 55,
        ['Distinguer sources d’énergie renouvelables et non renouvelables (fossiles).', 'Construire une chaîne simple de conversion énergétique.'],
        'Petite éolienne de démonstration, cellule photovoltaïque, dynamo de vélo.',
        [['Situation', 10, 'D’où vient l’électricité qui allume la lampe ?'], ['Manipulation', 20, 'Faire tourner la manivelle d’une dynamo : énergie musculaire → mécanique → électrique → lumineuse et thermique.'], ['Classement', 15, 'Classer les sources : solaire, vent, eau, biomasse (renouvelables) vs charbon, pétrole, gaz, uranium (non renouvelables).'], ['Trace', 10, 'Schéma d’une chaîne énergétique.']],
        ['Diagramme d’énergie avec flèches étiquetées (source → convertisseur → énergie utile + pertes).', 'Analyser l’impact des énergies fossiles sur les gaz à effet de serre.'],
        'Critère : identification correcte de la source et des formes d’énergie converties.', 'Schéma d’une chaîne énergétique.',
        'L’énergie ne se crée pas de rien : elle est captée à partir d’une source naturelle, puis convertie par un dispositif technique en une forme utile pour l’humain.',
        [T(['Source d’énergie', 'Type', 'Forme d’énergie produite par le convertisseur'], [['Soleil', 'Renouvelable', 'Énergie lumineuse convertie en électricité (panneau solaire)'], ['Vent', 'Renouvelable', 'Énergie mécanique convertie en électricité (éolienne)'], ['Pétrole / Carburant', 'Non renouvelable (fossile)', 'Énergie chimique convertie en mouvement et chaleur (moteur)'], ['Eau des barrages', 'Renouvelable', 'Énergie hydraulique convertie en électricité (turbine)']], 'Sources et conversions d’énergie')],
        [Q('Laquelle de ces sources d’énergie est renouvelable ?', ['Le charbon', 'Le vent', 'Le pétrole', 'Le gaz naturel'], 1, 'Le vent est inépuisable à l’échelle humaine.'),
          Q('Dans une lampe de poche, quelle conversion d’énergie s’opère ?', ['Énergie chimique (pile) → énergie électrique → lumineuse', 'Énergie nucléaire → vent', 'Énergie solaire → charbon', 'Mouvement → son'], 0, 'La pile chimique fournit l’électricité qui illumine l’ampoule.')],
        [['Énergie renouvelable', 'Énergie qui se renouvelle naturellement assez vite pour être considérée comme inépuisable.']])
    ],
    ex: [
      X('Un cycliste roule pendant 2 heures et parcourt 36 kilomètres. Quelle est sa vitesse moyenne ?', '18 km/h', 'v = d / t = 36 ÷ 2.', '18 km/h (kilomètres par heure).', ['16 km/h', '18 km/h', '36 km/h', '72 km/h']),
      X('Par quel procédé peut-on séparer l’eau et le sable ?', 'la filtration', 'Le filtre retient les grains de sable solides.', 'La filtration (ou la décantation).', ['l’évaporation', 'la filtration', 'la fusion', 'la distillation']),
      X('Quelle est la formule liant la vitesse (v), la distance (d) et le temps (t) ?', 'v = d / t', 'Vitesse égale distance divisée par le temps.', 'v = d / t.', ['v = d × t', 'v = d / t', 'v = t / d', 'v = d + t'])
    ],
    cards: [
      ['Que devient la masse de l’eau quand elle gèle ?', 'Elle reste rigoureusement identique (conservation de la masse).'],
      ['Qu’est-ce qu’un mélange homogène ?', 'Un mélange dont on ne peut pas distinguer les différents constituants à l’œil nu.'],
      ['Comment calcule-t-on la vitesse moyenne d’un mobile ?', 'En divisant la distance parcourue par la durée du trajet : v = d / t.'],
      ['Cite deux sources d’énergie renouvelables.', 'Le vent (éolien) et le soleil (solaire photovoltaïque ou thermique).'],
      ['Quelle est la différence entre décantation et filtration ?', 'La décantation laisse déposer les particules au fond ; la filtration retient les solides sur un filtre.']
    ],
    exam: {
      title: 'Évaluation S1 : Matière, mouvements et énergies', mins: 50,
      parts: [
        ['Masse et états physiques', 'Expliquer la conservation de la masse', 5, 'On fait fondre 150 g de cire solide dans un récipient fermé. Quelle sera la masse de la cire liquide obtenue ? Justifie ta réponse par une loi physique.', 'La masse sera exactement de 150 g, car la masse se conserve toujours lors d’un changement d’état physique (le nombre de particules reste identique).'],
        ['Mélanges et séparations', 'Identifier les méthodes de purification', 5, 'Un élève a mélangé de l’eau, de l’huile, du sable et du sel. Décris les étapes successives pour séparer chacun de ces quatre constituants.', '1. Laisser reposer et décanter pour retirer l’huile en surface et le sable au fond. 2. Filtrer le liquide pour retirer les derniers grains de sable. 3. Chauffer pour faire évaporer l’eau et récupérer les cristaux de sel.'],
        ['Calcul de vitesse et mouvement', 'Appliquer v = d / t', 5, 'Un guépard court à la vitesse constante de 30 m/s pendant 5 secondes. Quelle distance parcourt-il en mètres ? Quelle est la nature de son mouvement s’il court en ligne droite ?', 'Distance d = v × t = 30 × 5 = 150 mètres. Mouvement rectiligne uniforme (trajectoire en ligne droite et vitesse constante).'],
        ['Chaîne énergétique', 'Analyser les conversions d’énergie', 5, 'Complète la chaîne énergétique d’une éolienne : indique la source, le convertisseur et les formes d’énergie reçue et produite.', 'Source : vent (énergie cinétique de l’air) → Convertisseur : turbine et alternateur de l’éolienne → Forme utile produite : énergie électrique (+ pertes thermiques).']
      ],
      rubric: [['Rigueur scientifique sur la conservation', 5], ['Logique des étapes de séparation', 5], ['Exactitude du calcul de vitesse et formule', 5], ['Compréhension de la chaîne énergétique', 5]]
    }
  });

  /* ======================================================================== S2 */
  B.add({
    id: 'S2', disc: 'sc', tri: [2], weeks: '4 semaines', skills: ['6e.svt.classer-vivant', '6e.svt.besoins-vivants', '6e.svt.peuplement-milieux'],
    title: 'Le vivant, sa diversité et ses fonctions',
    comp: 'Classer les organismes vivants selon leurs liens de parenté (groupes emboîtés) ; identifier les besoins des végétaux chlorophylliens et des animaux ; comprendre l’alimentation humaine.',
    enjeu: 'Comprendre l’unité fondamentale du monde vivant (la cellule) et les interactions écologiques et nutritionnelles.',
    eval: 'Contrôle sur la classification emboîtée, les expériences de germination et les équilibres alimentaires.',
    pre: 'Les animaux et végétaux du Cycle 3 CM1-CM2.',
    voc: 'cellule, organisme, classification emboîtée, caractère partagé, photosynthèse, germination, nutriment, chaîne alimentaire',
    allo: 'Clés de détermination illustrées d’animaux et plantes, schémas de graines légendés en couleurs.',
    mat: 'Microscopes ou loupes binoculaires, graines de haricot germées, affiches de classification emboîtée.',
    competences: [
      ['Observer la cellule au microscope', 'Reconnaître le noyau, la membrane et le cytoplasme.'],
      ['Classer dans des groupes emboîtés', 'Regrouper les êtres vivants sur la base de ce qu’ils ont (caractères partagés) et non de ce qu’ils n’ont pas.'],
      ['Démontrer les besoins des plantes', 'Interpréter des expériences avec témoin (eau, lumière, sels minéraux).'],
      ['Comprendre la nutrition humaine', 'Équilibrer un menu selon les groupes d’aliments (bâtisseurs, énergétiques, protecteurs).']
    ],
    notions: ['L’unité du vivant : la cellule', 'Classification phylogénétique en groupes emboîtés', 'Autotrophie des végétaux chlorophylliens', 'L’équilibre alimentaire humain'],
    seances: [
      z(1, 'L’unité du vivant : tous formés de cellules', 55,
        ['Observer des cellules végétales (oignon) et animales au microscope.', 'Identifier les trois éléments constitutifs : membrane, cytoplasme, noyau.'],
        'Épiderme d’oignon rouge, microscopes optiques, lames et lamelles.',
        [['Observation', 10, 'Que partagent une fougère, un escargot et un humain ?'], ['Microscopie', 20, 'Réaliser une préparation microscopique d’épiderme d’oignon et observer au grossissement ×100 et ×400.'], ['Dessin d’observation', 15, 'Dessiner une cellule avec titre, légende et échelle.'], ['Trace', 10, 'Définition de la cellule comme brique élémentaire du vivant.']],
        ['Lame déjà préparée avec mise au point guidée.', 'Comparer un être unicellulaire (paramécie) et un être pluricellulaire.'],
        'Critère : dessin d’observation soigné avec légende (membrane, cytoplasme, noyau).', 'Schéma légendé d’une cellule.',
        'Tous les êtres vivants de notre planète, du brin d’herbe à la baleine bleue, sont constitués d’une ou de plusieurs cellules.',
        [D('La **cellule** est la plus petite unité structurelle et fonctionnelle vivante commune à tous les êtres vivants.', 'La cellule'),
          L(['La membrane plasmique : entoure et protège la cellule.', 'Le cytoplasme : liquide gélatineux où se déroulent les réactions vitales.', 'Le noyau : contient l’information génétique indispensable.'])],
        [Q('Quels sont les trois éléments principaux d’une cellule animale ou végétale ?', ['Racine, tige, feuille', 'Membrane, cytoplasme, noyau', 'Os, muscle, sang', 'Écorce, sève, fleur'], 1, 'Toute cellule possède une membrane, du cytoplasme et un noyau.'),
          Q('Comment appelle-t-on un être vivant composé d’une seule cellule ?', ['Pluricellulaire', 'Unicellulaire', 'Invertébré', 'Mammifère'], 1, 'Uni = un seul (ex : levure, bactérie).')],
        [['Cytoplasme', 'Substance liquide ou gélatineuse occupant l’intérieur de la cellule.']]),
      z(2, 'Classer les êtres vivants : les groupes emboîtés', 55,
        ['Classer des organismes vivants en utilisant les caractères partagés (attributs).', 'Construire un arbre de parenté ou des boîtes emboîtées sans utiliser de critères négatifs.'],
        'Cartes espèces : mésange, renard, carpe, criquet, grenouille.',
        [['Principe scientifique', 10, 'On classe les êtres vivants par ce qu’ils possèdent en commun, jamais par ce qu’ils n’ont pas (le mot « invertébré » n’est pas scientifique !).'], ['Matrice de caractères', 20, 'Remplir un tableau : yeux et bouche, squelette interne, 4 membres, poils, plumes.'], ['Emboîtement', 15, 'Dessiner les boîtes emboîtées des vertébrés, tétrapodes, mammifères.'], ['Trace', 10, 'Classification emboîtée de référence.']],
        ['Matrice avec symboles cochés à l’avance.', 'Placer une espèce fossile (Archaeopteryx) dans la classification.'],
        'Critère : aucun groupe fondé sur une absence de caractère.', 'Schéma des groupes emboîtés.',
        'La classification moderne regroupe les êtres vivants dans des boîtes emboîtées selon les attributs anatomiques qu’ils partagent, traduisant leur degré de parenté.',
        [T(['Organisme', 'Yeux et bouche', 'Squelette osseux interne', '4 membres (tétrapode)', 'Poils et mamelles'], [['Escargot', 'Oui', 'Non', 'Non', 'Non'], ['Carpe', 'Oui', 'Oui', 'Non', 'Non'], ['Grenouille', 'Oui', 'Oui', 'Oui', 'Non'], ['Chat', 'Oui', 'Oui', 'Oui', 'Oui']], 'Matrice des attributs anatomiques partagés')],
        [Q('Sur quoi repose la classification scientifique moderne des êtres vivants ?', ['Sur leur milieu de vie (aquatique/terrestre)', 'Sur les caractères anatomiques partagés qu’ils possèdent', 'Sur leur utilité pour l’homme', 'Sur leur couleur'], 1, 'Elle repose sur les attributs partagés témoignant d’ancêtres communs.'),
          Q('Pourquoi le groupe des « invertébrés » n’est-il plus utilisé dans la classification actuelle ?', ['Parce qu’il n’y a plus d’insectes', 'Parce qu’il définit les animaux par ce qu’ils n’ont pas (pas de vertèbres)', 'Parce que c’est trop compliqué', 'Parce que tous les animaux ont des os'], 1, 'Une classification rigoureuse ne regroupe que sur des présences de caractères.')],
        [['Caractère partagé', 'Attribut anatomique ou génétique présent chez plusieurs espèces issues d’un même ancêtre.']]),
      z(3, 'Les besoins nutritifs des végétaux chlorophylliens', 55,
        ['Concevoir et interpréter des expériences avec témoin sur les besoins des plantes vertes.', 'Identifier le rôle de l’eau, des sels minéraux, du dioxyde de carbone et de la lumière.'],
        'Plants de haricots cultivés en différentes conditions (sans lumière, sans eau, sans minéraux).',
        [['Démarche expérimentale', 10, 'De quoi a besoin une graine pour germer et grandir ?'], ['Analyse des résultats', 20, 'Comparer le lot témoin (avec tout) et les lots privés d’un seul élément (lumière, eau, CO₂).'], ['Photosynthèse', 15, 'Les plantes vertes fabriquent leur propre matière organique à partir de matière minérale grâce à la lumière.'], ['Trace', 10, 'Bilan sur les besoins des producteurs primaires.']],
        ['Tableau comparatif des lots de plantes avec photos.', 'Expliquer pourquoi les plantes sont indispensables à la vie sur Terre (producteurs primaires).'],
        'Critère : rôle du lot témoin clairement expliqué.', 'Schéma des besoins de la plante chlorophyllienne.',
        'Les végétaux verts (chlorophylliens) sont des producteurs primaires : ils fabriquent leur propre matière organique uniquement à partir d’eau, de sels minéraux, de CO₂ et de lumière.',
        [R('Besoins des végétaux verts', ['Eau + Sels minéraux puisés dans le sol par les racines.', 'Dioxyde de carbone (CO₂) capté dans l’air par les feuilles.', 'Lumière solaire captée par la chlorophylle.', 'Rejet de dioxygène (O₂) lors de la photosynthèse.'])],
        [Q('De quoi une plante verte a-t-elle besoin pour fabriquer sa propre matière ?', ['De viande et de lait', 'D’eau, de sels minéraux, de dioxyde de carbone et de lumière', 'Uniquement de terreau sans lumière', 'De sucre en poudre'], 1, 'Ce sont les besoins minéraux de base des végétaux chlorophylliens.'),
          Q('À quoi sert le lot témoin dans une expérience scientifique ?', ['À rien', 'À servir de point de comparaison où aucun élément ne manque', 'À faire joli', 'À jeter à la poubelle'], 1, 'Le témoin permet d’isoler la cause d’un phénomène.')],
        [['Chlorophylle', 'Pigment vert des végétaux captant l’énergie lumineuse pour la photosynthèse.']]),
      z(4, 'L’alimentation humaine et l’équilibre nutritionnel', 55,
        ['Classer les aliments en familles fonctionnelles (bâtisseurs, énergétiques, protecteurs).', 'Composer un repas équilibré et comprendre les conséquences des carences et excès.'],
        'Emballages alimentaires avec étiquettes nutritionnelles (protéines, glucides, lipides, vitamines).',
        [['Observation', 10, 'Analyser la composition d’un paquet de biscuits et d’une brique de lait.'], ['Classification des aliments', 20, 'Familles : viandes/poissons/œufs (protéines), féculents et sucres (glucides), graisses (lipides), fruits et légumes (vitamines/fibres).'], ['Composition de menu', 15, 'Élaborer un repas complet pour un collégien sportif.'], ['Trace', 10, 'Pyramide de l’équilibre alimentaire.']],
        ['Codes couleur pour chaque groupe alimentaire.', 'Analyser l’impact du grignotage et des boissons sucrées sur la santé dentaire et le surpoids.'],
        'Critère : présence d’au moins un aliment de chaque grand groupe dans le menu proposé.', 'Fiche de synthèse « Bien manger pour bien grandir ».',
        'Une alimentation équilibrée apporte quotidiennement les aliments bâtisseurs pour grandir, les aliments énergétiques pour bouger et les aliments protecteurs pour être en bonne santé.',
        [T(['Famille d’aliments', 'Apport principal', 'Rôle dans l’organisme'], [['Viandes, poissons, œufs, produits laitiers', 'Protéines et calcium', 'Bâtisseurs : construisent les muscles et les os'], ['Féculents (pain, pâtes, riz, pommes de terre)', 'Glucides lents', 'Énergétiques : carburant de longue durée'], ['Fruits et légumes frais', 'Vitamines, minéraux et fibres', 'Protecteurs : régulent le transit et défendent l’organisme'], ['Matières grasses (huiles, beurre)', 'Lipides', 'Énergétiques de réserve et structure des cellules']], 'Les grandes familles alimentaires')],
        [Q('Quel groupe d’aliments est indispensable pour construire les muscles et le squelette en pleine croissance ?', ['Les sodas', 'Les viandes, poissons, œufs et produits laitiers (protéines/calcium)', 'Les bonbons', 'Les chips'], 1, 'Ce sont les aliments bâtisseurs.'),
          Q('Pourquoi est-il recommandé de consommer des fruits et légumes à chaque repas ?', ['Pour leur apport en vitamines, minéraux et fibres protectrices', 'Parce qu’ils contiennent beaucoup de graisse', 'Pour remplacer l’eau', 'Pour ne pas dormir'], 0, 'Ce sont les protecteurs de l’organisme.')],
        [['Nutriment', 'Molécule issue de la digestion des aliments directement assimilable par l’organisme.']])
    ],
    ex: [
      X('Quelle structure biologique commune délimite toute cellule vivante ?', 'la membrane plasmique', 'L’enveloppe externe de la cellule.', 'La membrane plasmique (ou membrane cellulaire).', ['la paroi osseuse', 'la membrane plasmique', 'le noyau', 'la chlorophylle']),
      X('Les végétaux verts sont appelés « producteurs primaires » parce que :', 'ils fabriquent leur matière organique à partir de matière minérale', 'Ils ne mangent pas d’autres êtres vivants.', 'Ils fabriquent leur matière organique à partir d’eau, de sels minéraux, de CO₂ et de lumière.', ['ils mangent des insectes', 'ils fabriquent leur matière organique à partir de matière minérale', 'ils vivent très longtemps', 'ils bougent vite']),
      X('Quel nutriment essentiel apportent principalement le pain, le riz et les pâtes ?', 'les glucides', 'Source majeure d’énergie pour l’organisme.', 'Les glucides (énergie lente).', ['les lipides', 'les glucides', 'les vitamines', 'le calcium'])
    ],
    cards: [
      ['Qu’est-ce qu’une cellule ?', 'La plus petite unité vivante autonome qui compose tous les êtres vivants.'],
      ['Sur quoi se base la classification en groupes emboîtés ?', 'Sur les attributs et caractères physiques partagés entre les organismes.'],
      ['De quoi a besoin une plante chlorophyllienne pour vivre ?', 'D’eau, de sels minéraux, de dioxyde de carbone et de lumière.'],
      ['Quels sont les rôles respectifs des aliments bâtisseurs et protecteurs ?', 'Les bâtisseurs (protéines) construisent le corps ; les protecteurs (vitamines/fibres) le protègent des maladies.'],
      ['Qu’est-ce qu’un être pluricellulaire ?', 'Un organisme composé de plusieurs cellules spécialisées (ex : les animaux et les végétaux).']
    ],
    exam: {
      title: 'Évaluation S2 : Diversité et fonctions du vivant', mins: 50,
      parts: [
        ['Observation cellulaire', 'Connaître la cellule', 5, 'Fais un schéma légendé d’une cellule avec ses trois éléments fondamentaux et donne son rôle dans le monde vivant.', 'Schéma soigné comportant membrane plasmique, cytoplasme et noyau ; phrase explicative indiquant que la cellule est la brique de base de tout être vivant.'],
        ['Classification emboîtée', 'Classer des espèces', 5, 'À partir d’une liste d’animaux (aigle, renard, lézard, truite), construis les boîtes emboîtées des vertébrés, tétrapodes, amniotes et oiseaux.', 'Boîtes correctement emboîtées respectant la présence des attributs (squelette interne, 4 membres, plumes, poils).'],
        ['Besoins des végétaux', 'Analyser une démarche expérimentale', 5, 'Explique pourquoi une plante verte placée dans une cloche sans dioxyde de carbone dépérit même si elle a de l’eau et de la lumière.', 'Le dioxyde de carbone est indispensable à la photosynthèse pour fabriquer la matière organique de la plante ; sans lui, la plante ne peut pas croître et finit par mourir.'],
        ['Équilibre alimentaire', 'Composer et justifier un repas', 5, 'Compose un menu équilibré pour le déjeuner en justifiant la présence de chaque aliment selon sa famille nutritionnelle.', 'Entrée de crudités (protecteurs), plat avec viande/poisson (bâtisseur) et féculents (énergétique), produit laitier (calcium) et fruit (vitamines).']
      ],
      rubric: [['Exactitude du schéma cellulaire', 5], ['Rigueur de la classification emboîtée', 5], ['Compréhension des mécanismes végétaux', 5], ['Justification nutritionnelle du menu', 5]]
    }
  });

  /* ======================================================================== S3 */
  B.add({
    id: 'S3', disc: 'sc', tri: [3], weeks: '4 semaines', skills: ['6e.pc.circuits', '6e.ma.algorithmique'],
    title: 'Matériaux et objets techniques',
    comp: 'Identifier les principales familles de matériaux et leurs propriétés ; comprendre le fonctionnement d’un objet technique ; concevoir un circuit électrique simple ; s’initier aux algorithmes et à la programmation par blocs.',
    enjeu: 'Comprendre comment l’être humain conçoit, fabrique et programme les objets pour répondre à ses besoins en préservant les ressources.',
    eval: 'Contrôle sur les familles de matériaux, le schéma normalisé d’un circuit électrique et un organigramme d’algorithme.',
    pre: 'Notion de conducteur et isolant de CM2.',
    voc: 'matériau, objet technique, fonction d’usage, circuit électrique, interrupteur, dipôle, conducteur, isolant, algorithme, capteur',
    allo: 'Symboles électriques normalisés illustrés avec photos réelles des composants, blocs d’algorithmes en couleur.',
    mat: 'Piles plates 4,5 V, lampes, interrupteurs, fils de connexion crocodiles, échantillons de matériaux (cuivre, fer, bois, plastique, verre).',
    competences: [
      ['Classer les matériaux', 'Distinguer métaux, plastiques, céramiques et organiques selon leurs propriétés (densité, conductivité).'],
      ['Analyser un objet technique', 'Distinguer fonction d’usage (à quoi ça sert ?) et fonction d’estime (pourquoi il plaît ?).'],
      ['Réaliser et schématiser un circuit', 'Utiliser les symboles normalisés de la pile, de la lampe et de l’interrupteur.'],
      ['Programmer un algorithme simple', 'Écrire une séquence d’instructions (avancer, tourner, répéter, si... alors).']
    ],
    notions: ['Familles de matériaux et recyclage', 'Schéma électrique normalisé', 'Circuit en boucle fermée et court-circuit', 'Algorithmique et capteurs/actionneurs'],
    seances: [
      z(1, 'Les familles de matériaux et leurs propriétés', 55,
        ['Classer les matériaux en 4 grandes familles : métalliques, organiques, céramiques et plastiques.', 'Tester expérimentalement la conductivité électrique, la densité et l’attraction par l’aimant.'],
        'Échantillons numérotés de différents matériaux, testeur de conductivité avec lampe, aimants, récipient d’eau.',
        [['Questionnement', 10, 'En quoi est fabriqué un vélo moderne ? (cadre en aluminium ou carbone, pneus en caoutchouc, selle en plastique). Pourquoi ces choix ?'], ['Démarche de test', 20, 'Tester sur 5 échantillons : flotter sur l’eau, attiré par l’aimant, conducteur électrique.'], ['Classification', 15, 'Ranger dans les 4 familles de matériaux.'], ['Trace', 10, 'Tableau des familles de matériaux et recyclage.']],
        ['Guide de tri avec arbre de décision (Flotte ? Métal ? Plastique ?).', 'Étudier les logos de recyclage sous les bouteilles en plastique (PET, PEHD).'],
        'Critère : 4 matériaux identifiés avec leurs propriétés caractéristiques.', 'Tableau des 4 familles de matériaux.',
        'Les objets techniques sont fabriqués avec des matériaux choisis pour leurs propriétés physiques (légèreté, solidité, conductivité), leur coût et leur impact environnemental.',
        [T(['Famille de matériaux', 'Origine', 'Exemples', 'Propriétés typiques'], [['Matériaux métalliques', 'Minerais extraits de la Terre', 'Fer, acier, aluminium, cuivre', 'Bons conducteurs d’électricité et de chaleur, solides'], ['Matériaux organiques', 'Êtres vivants (végétal ou animal)', 'Bois, coton, cuir, laine, papier', 'Isolants thermiques, légers, renouvelables'], ['Matériaux plastiques (polymères)', 'Issus principalement du pétrole', 'PVC, polyéthylène, polystyrène', 'Légers, isolants, facilement moulables'], ['Céramiques et verres', 'Roches, argiles et sables fondus', 'Porcelaine, brique, verre', 'Très durs mais cassants, résistants à la chaleur']], 'Les 4 grandes familles de matériaux')],
        [Q('À quelle famille de matériaux appartient le cuivre d’un fil électrique ?', ['Matériaux plastiques', 'Matériaux métalliques', 'Matériaux organiques', 'Céramiques'], 1, 'Le cuivre est un métal très bon conducteur électrique.'),
          Q('Pourquoi utilise-t-on du bois pour le manche d’une casserole ?', ['Parce qu’il est lourd', 'Parce que c’est un excellent isolant thermique qui évite de se brûler', 'Parce qu’il fond facilement', 'Pour conduire l’électricité'], 1, 'Le bois ne transmet pas la chaleur de la casserole.')],
        [['Matériau', 'Matière d’origine naturelle ou artificielle utilisée pour fabriquer des objets.']]),
      z(2, 'Le circuit électrique simple et ses symboles', 55,
        ['Réaliser un circuit électrique en boucle simple permettant d’allumer une lampe.', 'Tracer le schéma normalisé au crayon et à la règle avec les symboles conventionnels.'],
        'Piles plates, lampes sur douille, interrupteurs, fils de connexion.',
        [['Manipulation', 10, 'Allumer la lampe avec la pile et deux fils : besoin d’une boucle fermée reliant les deux bornes de la pile.'], ['L’interrupteur', 15, 'Insérer un interrupteur : ouvert (le courant ne passe pas), fermé (la boucle est continue).'], ['Schématisation', 20, 'Apprendre les 4 symboles normalisés et tracer un rectangle au crayon et à la règle.'], ['Trace', 10, 'Fiche des symboles électriques normalisés.']],
        ['Symboles en autocollants pour aider au tracé avant le dessin à la règle.', 'Identifier un court-circuit de la pile (fil direct entre les deux bornes : danger d’échauffement).'],
        'Critère : schéma tracé à la règle en forme de rectangle propre avec symboles conformes.', 'Schéma électrique normalisé légendé.',
        'Un circuit électrique fonctionne uniquement si tous les dipôles sont reliés en une boucle fermée continue entre les deux bornes du générateur.',
        [T(['Composant', 'Rôle dans le circuit', 'Symbole normalisé'], [['Générateur (pile)', 'Fournit l’énergie électrique', 'Deux traits parallèles (un long fin +, un court épais −)'], ['Lampe', 'Convertit l’électricité en lumière', 'Un cercle avec une croix à l’intérieur'], ['Interrupteur ouvert', 'Interrompt le passage du courant', 'Un pont levé'], ['Interrupteur fermé', 'Laisse passer le courant', 'Un trait continu avec deux points'], ['Fils de connexion', 'Relient les dipôles', 'Des segments droits à la règle']], 'Symboles électriques normalisés')],
        [Q('Dans un circuit électrique, que se passe-t-il lorsque l’interrupteur est ouvert ?', ['La lampe s’allume plus fort', 'Le circuit est coupé et la lampe s’éteint', 'La pile explose', 'Rien ne change'], 1, 'L’interrupteur ouvert empêche la fermeture de la boucle.'),
          Q('Pourquoi trace-t-on les schémas électriques sous forme de rectangles à la règle ?', ['C’est une convention internationale pour assurer clarté et lisibilité', 'Parce que les piles sont toujours rectangulaires', 'Pour économiser l’encre', 'C’est obligatoire en mathématiques'], 0, 'La schématisation universelle permet d’être comprise par tous les ingénieurs.')],
        [['Dipôle', 'Composant électrique comportant deux bornes de connexion.']]),
      z(3, 'Conducteurs, isolants et sécurité électrique', 55,
        ['Tester et classer des matériaux en conducteurs et isolants électriques.', 'Comprendre les règles de sécurité face au courant du secteur (230 V).'],
        'Circuit testeur avec lampe témoin, pinces crocodiles, objets divers (clou, gomme, mine de crayon, règle plastique).',
        [['Expérience', 10, 'Insérer différents objets dans la boucle ouverte du circuit testeur : la lampe brille-t-elle ?'], ['Classement', 20, 'Conducteurs (métaux, graphite de crayon, eau salée) vs Isolants (plastique, verre, bois sec, caoutchouc).'], ['Sécurité domestique', 15, 'Le corps humain est conducteur car composé d’eau salée : danger mortel d’électrocution avec les prises 230 V.'], ['Trace', 10, 'Bilan conducteurs/isolants et règles d’or de sécurité.']],
        ['Tableau à deux colonnes avec feutre vert (conducteur) et rouge (isolant).', 'Expliquer pourquoi les fils électriques sont recouverts d’une gaine en plastique.'],
        'Critère : distinction nette entre conducteur et isolant et connaissance du risque secteur.', 'Fiche réflexe sécurité électrique.',
        'Les conducteurs laissent circuler le courant électrique (tous les métaux), tandis que les isolants s’opposent à son passage et protègent les utilisateurs.',
        [W('Le corps humain est conducteur d’électricité ! Ne jamais manipuler d’appareil électrique branché sur le secteur avec les mains mouillées ou près de l’eau (danger d’électrocution).'),
          K(['Une pile de 4,5 V ne présente aucun danger d’électrocution, mais la prise de la maison (230 V) peut être mortelle.', 'Le plastique autour des fils sert d’isolant protecteur.'])],
        [Q('Parmi ces objets, lequel est un bon conducteur électrique ?', ['Une règle en plastique', 'Un clou en fer', 'Un bouchon en liège', 'Une gomme'], 1, 'Le fer est un métal conducteur.'),
          Q('Pourquoi le corps humain est-il conducteur d’électricité ?', ['Parce qu’il a des os', 'Parce qu’il est composé à 65 % d’eau contenant des sels minéraux', 'Parce qu’il a des cheveux', 'Il n’est pas conducteur'], 1, 'L’eau salée du corps permet le passage du courant électrique.')],
        [['Électrocution', 'Décès provoqué par le passage d’un courant électrique dans le corps humain.']]),
      z(4, 'Algorithmes et objets programmables', 55,
        ['Comprendre la structure d’un algorithme : séquence ordonnée d’instructions.', 'Piloter un objet virtuel ou un robot à l’aide d’instructions logiques simples (avancer, tourner, si... alors).'],
        'Logiciel de programmation par blocs (type Scratch ou robot suiveur de ligne).',
        [['Découverte', 10, 'Qu’est-ce qu’une recette de cuisine ou une notice Lego ? Une suite d’actions ordonnées sans ambiguïté : un algorithme !'], ['Jeu du robot aveugle', 15, 'Un élève guide son camarade aux yeux bandés uniquement avec des ordres précis : Avancer de 3 pas, Tourner à droite de 90°.'], ['Programmation par blocs', 20, 'Créer un programme pour faire tracer un carré ou éviter un obstacle à un lutin.'], ['Trace', 10, 'Définition d’un algorithme et des structures de boucle.']],
        ['Cartes flèches physiques pour composer le parcours avant de coder.', 'Intégrer une condition : « Si obstacle détecté, alors tourner à gauche ».'],
        'Critère : programme fonctionnel sans bloc inutile permettant de réaliser la tâche.', 'Fiche de cours « Algorithmique et programmation ».',
        'Un algorithme est une suite d’instructions précises et ordonnées qui permet à une machine de résoudre un problème ou d’accomplir une tâche automatiquement.',
        [D('Un **algorithme** est une méthode pas à pas pour résoudre un problème ou piloter une machine.', 'Algorithme'),
          L(['Instruction simple : avancer de 50 pas, allumer la LED.', 'Boucle de répétition : répéter 4 fois [avancer, tourner 90°] pour faire un carré.', 'Condition : Si capteur activé alors déclencher l’alarme.'])],
        [Q('Qu’est-ce qu’un algorithme en informatique ?', ['Un virus dangereux', 'Une suite d’instructions ordonnées pour accomplir une tâche', 'Un écran d’ordinateur', 'Un jeu vidéo payant'], 1, 'C’est la logique de programmation de base.'),
          Q('Pour faire faire un tour complet sur lui-même à un robot, de quel angle doit-il tourner ?', ['90°', '180°', '360°', '45°'], 2, 'Un tour complet correspond à un angle de 360°.')],
        [['Capteur', 'Dispositif technique qui détecte un signal physique (lumière, contact, distance) et le transmet au système.']])
    ],
    ex: [
      X('À quelle grande famille de matériaux appartient le polystyrène ?', 'les matières plastiques', 'C’est un polymère issu de la chimie du pétrole.', 'Les matières plastiques (polymères).', ['les métaux', 'les matières plastiques', 'les céramiques', 'les matières organiques']),
      X('Quel est le rôle d’un interrupteur dans un circuit électrique ?', 'ouvrir ou fermer le circuit', 'Il commande le passage du courant.', 'Ouvrir ou fermer la boucle du circuit électrique.'),
      X('Dans un algorithme, comment appelle-t-on une instruction qui se répète plusieurs fois ?', 'une boucle', 'Pense à « répéter 10 fois ».', 'Une boucle (de répétition).', ['une variable', 'une boucle', 'un capteur', 'un court-circuit'])
    ],
    cards: [
      ['Quelles sont les 4 grandes familles de matériaux ?', 'Les matériaux métalliques, organiques, plastiques et les céramiques/verres.'],
      ['Quelle est la condition obligatoire pour qu’un circuit électrique fonctionne ?', 'Il doit former une boucle continue fermée entre les deux bornes du générateur.'],
      ['Cite deux matériaux conducteurs et deux matériaux isolants.', 'Conducteurs : fer, cuivre ; Isolants : plastique, bois sec (ou verre).'],
      ['Qu’est-ce qu’un capteur dans un objet technique ?', 'Un élément qui recueille une information sur son environnement (température, obstacle, lumière).'],
      ['Pourquoi ne doit-on jamais toucher une prise électrique avec les mains humides ?', 'Parce que l’eau salée conduit le courant et fait risquer une électrocution mortelle avec le 230 V.']
    ],
    exam: {
      title: 'Évaluation S3 : Matériaux, électricité et algorithmes', mins: 50,
      parts: [
        ['Familles de matériaux et propriétés', 'Classer et justifier le choix des matériaux', 5, 'Pour concevoir une gourde d’alpinisme isotherme, on utilise un corps en inox et un bouchon en plastique vissé avec joint silicone. Indique la famille de chaque matériau et justifie ce choix.', 'Inox : métallique (solide, ne casse pas lors des chocs) ; Plastique/silicone : plastique/polymère (léger, isolant thermique pour garder la boisson fraîche ou chaude, assure l’étanchéité).'],
        ['Schéma électrique normalisé', 'Tracer un circuit conforme', 5, 'Trace à la règle le schéma normalisé d’un circuit comprenant une pile, un interrupteur fermé et deux lampes qui brillent toutes les deux.', 'Schéma tracé à la règle en rectangle propre avec symboles conformes de la pile (+/-), de l’interrupteur fermé et des deux lampes reliées en série.'],
        ['Sécurité électrique et conductivité', 'Distinguer conducteur et isolant', 5, 'Explique pourquoi les pinces d’électricien possèdent des poignées recouvertes d’un caoutchouc épais. Que se passerait-il si elles étaient en métal nu ?', 'Le caoutchouc est un excellent isolant électrique qui protège l’électricien du passage du courant. Si les poignées étaient en métal (conducteur), le courant traverserait les mains et causerait une électrisation ou une électrocution.'],
        ['Algorithme et programmation', 'Écrire une séquence d’instructions', 5, 'Écris sous forme d’algorithme les instructions permettant à un robot de tracer un triangle équilatéral de 10 cm de côté (utilise une boucle de répétition et des angles de rotation).', 'Répéter 3 fois : [Avancer de 10 cm ; Tourner à gauche de 120°]. (3 × 120° = 360° pour refermer le triangle).']
      ],
      rubric: [['Pertinence du choix des matériaux', 5], ['Rigueur du schéma électrique normalisé', 5], ['Connaissance des règles de sécurité électrique', 5], ['Logique algorithmique et boucle de répétition', 5]]
    }
  });

  /* ======================================================================== S4 */
  B.add({
    id: 'S4', disc: 'sc', tri: [3], weeks: '4 semaines', skills: ['6e.svt.terre-environnement'],
    title: 'La planète Terre, l’environnement et l’activité humaine',
    comp: 'Situer la Terre dans le système solaire et expliquer les conditions qui ont permis l’apparition de la vie ; distinguer météo et climat ; comprendre les risques naturels et l’impact humain sur la biodiversité.',
    enjeu: 'Développer une conscience écologique éclairée par la science sur le réchauffement climatique et la gestion durable des ressources.',
    eval: 'Contrôle sur le système solaire, l’effet de serre, les aléas naturels et la protection des écosystèmes.',
    pre: 'Notion de saisons et de météo de CM2.',
    voc: 'planète rocheuse, système solaire, atmosphère, effet de serre, météorologie, climat, séisme, volcan, biodiversité, écosystème',
    allo: 'Maquettes illustrées du système solaire, schémas bilingues du cycle de l’eau et de l’effet de serre.',
    mat: 'Globes terrestres, lampes torches (modélisation jour/nuit et saisons), sismogrammes simplifiés, cartes climatiques.',
    competences: [
      ['Situer la Terre', 'Connaître l’ordre des 8 planètes et la zone d’habitabilité (eau liquide).'],
      ['Distinguer météo et climat', 'Météo = temps à court terme ; Climat = moyennes sur plusieurs décennies.'],
      ['Comprendre l’effet de serre', 'Expliquer le rôle protecteur naturel et l’amplification par les activités humaines.'],
      ['Agir pour la biodiversité', 'Identifier des actions concrètes d’atténuation et de préservation des milieux.']
    ],
    notions: ['La Terre planète singulière du système solaire', 'Météorologie vs Climatologie', 'L’effet de serre naturel et additionnel', 'Risques naturels et aménagement du territoire'],
    seances: [
      z(1, 'La Terre dans le système solaire : une planète singulière', 55,
        ['Situer la Terre parmi les huit planètes du système solaire.', 'Identifier les conditions ayant permis la vie : distance idéale au Soleil, eau liquide et atmosphère protectrice.'],
        'Poster du système solaire, maquette des planètes à l’échelle.',
        [['Observation', 10, 'Pourquoi la vie n’a-t-elle pas fleuri sur Mercure ou Vénus comme sur Terre ?'], ['Les 8 planètes', 20, '4 planètes rocheuses (Mercure, Vénus, Terre, Mars) et 4 géantes gazeuses (Jupiter, Saturne, Uranus, Neptune).'], ['La zone habitable', 15, 'Distance de 150 millions de km : température moyenne de +15 °C permettant l’eau à l’état liquide.'], ['Trace', 10, 'Frise des planètes et caractéristiques de la Terre.']],
        ['Mnémonique des planètes : « Me Voici Tout Mouillé, Je Suis Un Nageur ». Découverte de la zone habitable.', 'Comparer l’atmosphère dense et étouffante de Vénus avec celle de la Terre.'],
        'Critère : 8 planètes nommées dans l’ordre et explication de l’eau liquide.', 'Schéma du système solaire.',
        'La Terre est la seule planète connue abritant la vie grâce à sa distance au Soleil qui permet la présence d’eau liquide et à son atmosphère riche en dioxygène.',
        [T(['Catégorie', 'Planètes concernées', 'Caractéristiques'], [['Planètes rocheuses (telluriques)', 'Mercure, Vénus, Terre, Mars', 'Petites, denses, surface solide rocheuse'], ['Planètes géantes gazeuses', 'Jupiter, Saturne, Uranus, Neptune', 'Très grandes, composées d’hydrogène et d’hélium, sans sol solide']], 'Les deux familles de planètes du système solaire'),
          K(['La Terre est la 3e planète en partant du Soleil (150 millions de km).', 'Température moyenne à la surface de la Terre : environ +15 °C (sans effet de serre, il ferait −18 °C !).'])],
        [Q('Combien de planètes orbitent autour du Soleil dans notre système solaire ?', ['7 planètes', '8 planètes', '9 planètes', '12 planètes'], 1, '8 planètes depuis que Pluton a été reclassée en planète naine.'),
          Q('Quelle condition fondamentale a permis l’éclosion de la vie sur Terre ?', ['La présence d’eau liquide et une atmosphère protectrice', 'L’absence totale de vent', 'La couleur bleue du ciel', 'Le fait que la Terre soit immobile'], 0, 'L’eau liquide est le solvant universel indispensable à la chimie du vivant.')],
        [['Atmosphère', 'Couche de gaz entourant une planète retenue par la gravité.']]),
      z(2, 'Météorologie et climatologie : comprendre le temps et le climat', 55,
        ['Distinguer nettement un bulletin météorologique et les zones climatiques de la Terre.', 'Comprendre le fonctionnement des saisons grâce à l’inclinaison de l’axe terrestre.'],
        'Cartes météo du jour, cartes des climats mondiaux, globe avec axe incliné à 23,5° éclairé par une lampe torche.',
        [['Débat', 10, '« Aujourd’hui il pleut et il fait froid : le climat se refroidit-il ? » Réponse : non, c’est de la météo !'], ['Différence essentielle', 20, 'Météo = temps qu’il fait au jour le jour sur une zone locale ; Climat = moyennes de température et précipitations sur 30 ans sur une vaste région.'], ['Les saisons', 15, 'Modélisation : l’inclinaison de l’axe terrestre fait que les rayons solaires chauffent plus ou moins directement selon la période de l’année.'], ['Trace', 10, 'Tableau comparatif Météo vs Climat et schéma des saisons.']],
        ['Globe manipulé par les élèves avec lampe torche fixe (le Soleil).', 'Identifier les trois grandes zones climatiques : polaire, tempérée, intertropicale.'],
        'Critère : distinction rigoureuse entre court terme (météo) et long terme (climat).', 'Tableau comparatif Météorologie / Climatologie.',
        'La météorologie étudie le temps à court terme sur un lieu précis, tandis que la climatologie étudie les moyennes de grandeurs atmosphériques sur au moins 30 ans.',
        [T(['Critère', 'Météorologie', 'Climatologie'], [['Échelle de temps', 'Heures, jours, semaine', 'Au moins 30 ans, siècles'], ['Échelle d’espace', 'Ville, département, région locale', 'Pays, continent, planète entière'], ['Exemple d’information', '« Demain il fera 18 °C et des averses à Lyon »', '« Le climat méditerranéen a des étés chauds et secs »']], 'Météo vs Climat')],
        [Q('Si un présentateur annonce de la neige demain à Paris, de quoi s’agit-il ?', ['De climatologie', 'De météorologie', 'D’astronomie', 'D’archéologie'], 1, 'C’est une prévision météo à très court terme.'),
          Q('Pourquoi y a-t-il des saisons sur Terre ?', ['Parce que la Terre se rapproche puis s’éloigne du Soleil', 'Parce que l’axe de rotation de la Terre est incliné par rapport à son orbite', 'À cause de la Lune', 'À cause des nuages'], 1, 'L’inclinaison de 23,5° fait varier l’angle des rayons du Soleil au cours de l’année.')],
        [['Climat', 'Ensemble des moyennes de grandeurs atmosphériques (température, pluie, vent) observées sur au moins 30 ans.']]),
      z(3, 'L’effet de serre et le changement climatique', 55,
        ['Comprendre le mécanisme physique de l’effet de serre naturel.', 'Identifier comment les activités humaines amplifient ce phénomène par l’émission de gaz à effet de serre (CO₂, méthane).'],
        'Deux bocaux transparents au soleil : l’un ouvert, l’autre fermé avec thermomètre à l’intérieur.',
        [['Expérience', 10, 'Observer la température sous le bocal fermé au soleil : la chaleur reste piégée (effet de serre).'], ['Schéma de principe', 20, 'Les rayons solaires chauffent le sol ; le sol réémet des rayons infrarouges captés par les gaz à effet de serre.'], ['L’effet de serre additionnel', 15, 'Combustion du pétrole, du charbon, déforestation : augmentation rapide du CO₂ et hausse de la température mondiale.'], ['Trace', 10, 'Schéma du bilan radiatif et conséquences climatiques.']],
        ['Schéma fléché en 4 étapes numérotées.', 'Relever les conséquences : fonte des glaciers, montée du niveau marin, canicules plus fréquentes.'],
        'Critère : explication que l’effet de serre naturel est bénéfique, mais que son excès humain est dangereux.', 'Schéma de l’effet de serre.',
        'L’effet de serre naturel est indispensable à la vie en maintenant la Terre à +15 °C ; cependant, les activités humaines émettent trop de CO₂, ce qui dérègle le climat global.',
        [K(['1. Sans effet de serre naturel, la température moyenne de la Terre serait de −18 °C (gel généralisé).', '2. Les activités humaines (transports, usines, chauffage) brûlent des énergies fossiles et libèrent d’immenses quantités de CO₂.', '3. L’effet de serre renforcé retient trop de chaleur : c’est le réchauffement climatique contemporain.'])],
        [Q('Quel gaz est le principal responsable de l’amplification de l’effet de serre par les activités humaines ?', ['Le dioxygène', 'Le dioxyde de carbone (CO₂)', 'L’azote', 'L’hélium'], 1, 'Le CO₂ issu de la combustion du pétrole, charbon et gaz.'),
          Q('Que se passerait-il sur Terre sans aucun effet de serre naturel ?', ['Il ferait 50 °C partout', 'La température moyenne serait glaciale (−18 °C)', 'Rien ne changerait', 'Il n’y aurait plus de nuit'], 1, 'L’effet de serre naturel est une couverture protectrice vitale.')],
        [['Effet de serre', 'Phénomène naturel par lequel des gaz atmosphériques retiennent une partie de la chaleur émise par le sol.']]),
      z(4, 'Risques naturels et préservation de la biodiversité', 55,
        ['Identifier les risques géologiques majeurs (séismes, tsunamis, volcans) et les moyens de prévention.', 'Comprendre l’importance de préserver les écosystèmes et agir à son échelle.'],
        'Carte mondiale des zones sismiques et volcaniques, photos d’aménagements parasismiques.',
        [['Étude de cas', 10, 'Pourquoi un séisme de même magnitude fait-il beaucoup moins de victimes au Japon qu’en Haïti ? (bâtiments parasismiques, éducation aux réflexes).'], ['Aléa et vulnérabilité', 20, 'Risque = Aléa (l’événement naturel) × Vulnérabilité (les constructions et la population).'], ['Protection de la biodiversité', 15, 'Corridors écologiques, réserves naturelles, recyclage des déchets.'], ['Trace', 10, 'Bilan sur la gestion des risques et les gestes éco-citoyens.']],
        ['Schéma de la formule du risque : Risque = Aléa × Vulnérabilité.', 'Imaginer une affiche pour la fête de la nature au collège.'],
        'Critère : distinction claire entre aléa (naturel) et risque (lié aux installations humaines).', 'Fiche réflexe « Risques naturels et écologie ».',
        'On ne peut pas empêcher un séisme ou une éruption (l’aléa), mais on peut réduire le risque en construisant des bâtiments solides et en protégeant les écosystèmes vivants.',
        [R('Définition du risque naturel', ['Risque = Aléa × Vulnérabilité', 'Aléa : probabilité qu’un phénomène dangereux se produise.', 'Vulnérabilité : fragilité des populations et des biens installés dans la zone.']),
          L(['Prévention : construction parasismique, digues anti-inondation, plans d’évacuation.', 'Préservation de la biodiversité : réduire l’usage des pesticides, restaurer les haies et les forêts, recycler les plastiques.'])],
        [Q('Que peut-on faire pour limiter les victimes lors d’un tremblement de terre ?', ['Arrêter le séisme', 'Construire des bâtiments aux normes parasismiques et éduquer la population', 'Courir dans la rue sans regarder', 'Rien du tout'], 1, 'La prévention et l’ingénierie réduisent considérablement la vulnérabilité.'),
          Q('Comment appelle-t-on la variété de toutes les formes de vie sur Terre ?', ['La météo', 'La biodiversité', 'L’atmosphère', 'La lithosphère'], 1, 'Bio = vivant ; diversité = variété des espèces et écosystèmes.')],
        [['Biodiversité', 'Ensemble de la diversité des organismes vivants, de leurs gènes et des écosystèmes qu’ils forment.']])
    ],
    ex: [
      X('Quelle est la 3e planète la plus proche du Soleil dans le système solaire ?', 'la Terre', 'Notre planète bleue.', 'La Terre (à 150 millions de kilomètres du Soleil).', ['Mercure', 'Vénus', 'la Terre', 'Mars']),
      X('Quelle est la température moyenne globale à la surface de la Terre grâce à l’effet de serre naturel ?', 'environ +15 °C', 'Sans lui, il ferait -18 °C.', 'Environ +15 °C.', ['-18 °C', '0 °C', 'environ +15 °C', '30 °C']),
      X('Quelle est la différence fondamentale entre météo et climat ?', 'la météo est à court terme, le climat sur 30 ans', 'Pense à l’échelle de temps.', 'La météo est à court terme (jours), le climat est une moyenne sur au moins 30 ans.')
    ],
    cards: [
      ['Combien de planètes compte notre système solaire ?', '8 planètes (4 telluriques et 4 gazeuses).'],
      ['Pourquoi l’effet de serre naturel est-il indispensable à la vie ?', 'Parce qu’il maintient une température moyenne clémente de +15 °C au lieu de −18 °C.'],
      ['Quelle est la différence entre météorologie et climatologie ?', 'La météo prévoit le temps à court terme (jours) ; le climat étudie les moyennes sur plusieurs décennies.'],
      ['Qu’est-ce que la biodiversité ?', 'La diversité de tous les êtres vivants et des milieux naturels de la planète.'],
      ['Quelle formule relie le risque naturel, l’aléa et la vulnérabilité ?', 'Risque = Aléa (danger naturel) × Vulnérabilité (fragilité des installations humaines).']
    ],
    exam: {
      title: 'Évaluation S4 : La Terre, le climat et les risques naturels', mins: 50,
      parts: [
        ['La Terre dans le système solaire', 'Expliquer la singularité terrestre', 5, 'Nomme les 4 planètes telluriques du système solaire et explique pourquoi la Terre est la seule à abriter la vie développée.', 'Mercure, Vénus, Terre, Mars. La Terre est située dans la zone habitable à une distance idéale du Soleil, ce qui permet à l’eau de rester liquide et à une atmosphère protectrice de se maintenir.'],
        ['Météo versus climat', 'Distinguer les échelles d’analyse', 5, 'Indique pour chacune des deux affirmations s’il s’agit de météo ou de climat en justifiant : (1) « L’été 2024 a été le plus pluvieux à Brest depuis 50 ans » ; (2) « Demain après-midi, un orage éclatera sur Nice ».', '(1) Climat (analyse statistique sur 50 ans) ; (2) Météo (événement ponctuel local à court terme).'],
        ['Effet de serre et activités humaines', 'Expliquer le réchauffement global', 5, 'Fais un schéma ou explique en quatre étapes le mécanisme de l’effet de serre. Pourquoi les activités humaines provoquent-elles un réchauffement climatique ?', 'Les rayons solaires chauffent le sol ; le sol réémet des infrarouges ; les gaz à effet de serre absorbent ces infrarouges et renvoient de la chaleur vers le sol. Les activités humaines brûlent du pétrole et du gaz, rejetant un excès massif de CO₂ qui piège trop de chaleur.'],
        ['Risques naturels et biodiversité', 'Analyser les moyens de prévention', 5, 'Définis les termes aléa et vulnérabilité lors d’une inondation. Cite deux mesures d’aménagement pour réduire le risque pour les habitants.', 'Aléa : la crue du fleuve liée aux fortes pluies. Vulnérabilité : les habitations construites en zone inondable. Mesures : interdire de bâtir en zone inondable, construire des bassins de rétention et des digues, préserver les zones humides naturelles.']
      ],
      rubric: [['Connaissance du système solaire', 5], ['Distinction rigoureuse météo/climat', 5], ['Explication claire de l’effet de serre', 5], ['Compréhension du risque et de la prévention', 5]]
    }
  });

})(typeof window !== 'undefined' ? window : globalThis);
