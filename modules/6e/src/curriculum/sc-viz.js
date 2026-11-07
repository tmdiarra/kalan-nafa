/* 6e sciences et technologie : illustrations interactives et défis ludiques pour S1 à S4 (16 séances). */
(function (root) {
  'use strict';
  var C = root.KN_CURRICULUM;
  var HELP = {
    water: 'L’animation montre les changements d’état de l’eau en fonction de la température avec conservation des molécules.',
    separate: 'Le schéma animé détaille le montage de filtration et le dépôt des particules lourdes en décantation.',
    motion: 'La trajectoire et la vitesse se visualisent sur une piste chronométrée pas à pas.',
    chain: 'La chaîne d’énergie identifie clairement la source, le convertisseur et les flux d’énergie utile et dissipée.',
    key: 'La clé de détermination interactive permet de cocher les attributs observés pour trouver le groupe emboîté.',
    circuit: 'Le circuit virtuel permet d’ouvrir et fermer l’interrupteur pour observer la circulation du courant.',
    robotsense: 'Le robot virtuel réagit à la détection d’obstacle selon les blocs du programme.',
    climate: 'Le modèle global montre l’impact de l’effet de serre et de l’inclinaison de l’axe terrestre sur les climats.',
    greenhouse: 'Le simulateur montre les rayons infrarouges renvoyés vers le sol par les gaz à effet de serre.',
    layers: 'La coupe montre les couches de la Terre, les plaques et les zones de séismes et de volcans.',
    timeline: 'La frise chronologique déroule les grandes étapes géologiques de la Terre.',
    sort: 'La manipulation permet de classer les éléments selon des critères scientifiques précis.'
  };

  function find(code) {
    for (var i = 0; i < C.sequences.length; i++) {
      for (var j = 0; j < C.sequences[i].chapters.length; j++) {
        if (C.sequences[i].chapters[j].code === code) return C.sequences[i].chapters[j];
      }
    }
    throw new Error('sc-viz 6e: séance inconnue ' + code);
  }

  function V(k, title, p, help) {
    return { t: 'viz', k: k, title: title, p: p || {}, help: help || HELP[k] || 'Illustration scientifique interactive.' };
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

  /* ---------------- S1 Matière, mouvement, énergie ---------------- */
  aug('S1.1', V('water', 'Les trois états de l’eau et leur masse', { temp: 0 }),
    J('Le glaçon qui fond', 'Un glaçon de 30 g fond entièrement dans un verre fermé. Combien pèse l’eau liquide obtenue ?', 'Exactement 30 g (la masse se conserve toujours lors d’un changement d’état).'),
    J('Le gaz invisible', 'L’air qui nous entoure est-il fait de matière ? Pèse-t-il quelque chose ?', 'Oui, 1 litre d’air pèse environ 1,2 gramme dans les conditions normales.'));

  aug('S1.2', V('separate', 'Filtration et décantation', { mixture: 'mud' }),
    J('L’eau de mer', 'Comment récupérer le sel dissous dans l’eau de mer ?', 'En faisant chauffer ou évaporer l’eau : l’eau s’évapore en vapeur et le sel reste sous forme solide.'),
    J('Le café filtre', 'Le marc de café reste dans le papier filtre tandis que le liquide noir passe à travers. De quelle technique s’agit-il ?', 'La filtration (le liquide recueilli est le filtrat).'));

  aug('S1.3', V('motion', 'Trajectoire et vitesse', { d: 100, t: 10 }),
    J('La vitesse du marcheur', 'Un promeneur fait 6 kilomètres en 1 heure et demie (1,5 h). Quelle est sa vitesse moyenne ?', '6 ÷ 1,5 = 4 km/h.'),
    J('Le manège', 'Quelle est la trajectoire d’une nacelle de grande roue ?', 'Une trajectoire circulaire.'));

  aug('S1.4', V('chain', 'La chaîne énergétique', { source: 'wind' }),
    J('L’ampoule chaude', 'Pourquoi une vieille ampoule à filament chauffe-t-elle autant ?', 'Parce qu’une partie de l’énergie électrique est convertie en chaleur (énergie thermique perdue).'),
    J('Renouvelable ou pas ?', 'Le soleil, le vent, le pétrole et le charbon : quels sont les deux fossiles ?', 'Le pétrole et le charbon (issus de débris organiques enfouis il y a des millions d’années).'));

  /* ---------------- S2 Le vivant et sa diversité ---------------- */
  aug('S2.1', V('key', 'La cellule au microscope', { mode: 'cell' }),
    J('Les trois parties', 'Quels sont les trois constituants indispensables d’une cellule vivante ?', 'La membrane plasmique, le cytoplasme et le noyau.'),
    J('La taille d’une cellule', 'En quelle unité mesure-t-on généralement la taille d’une cellule ?', 'En micromètres (μm), soit un millième de millimètre !'));

  aug('S2.2', V('key', 'La classification emboîtée', { mode: 'nested' }),
    J('Qui est plus proche ?', 'Le requin a des fentes branchiales et un squelette de cartilage ; le dauphin a des poils et allaite ses petits. Qui est le plus proche de l’humain ?', 'Le dauphin (c’est un mammifère comme nous !).'),
    J('L’intrus anatomique', 'Pourquoi le mot « poisson » n’est-il plus un groupe scientifique valide ?', 'Parce qu’il regroupe des animaux sans tenir compte de tous leurs descendants (les tétrapodes terrestres descendent aussi de vertébrés aquatiques).'));

  aug('S2.3', V('water', 'Les besoins de la plante chlorophyllienne', { mode: 'plant' }),
    J('Sans lumière', 'Que devient une plante verte enfermée dans le noir complet pendant deux semaines ?', 'Elle jaunit, s’étiole et finit par mourir car elle ne peut pas réaliser la photosynthèse.'),
    J('Le souffle végétal', 'Quel gaz les plantes vertes absorbent-elles pour fabriquer leur matière organique ?', 'Le dioxyde de carbone (CO₂).'));

  aug('S2.4', V('sort', 'L’équilibre dans l’assiette', { cats: ['Bâtisseurs', 'Énergétiques', 'Protecteurs'], items: [['Poisson', 0, 'Riche en protéines pour les muscles.'], ['Pain complet', 1, 'Glucides lents pour l’énergie.'], ['Pomme', 2, 'Vitamines et fibres pour la santé.']] }),
    J('Le bon goûter', 'Lequel est le plus équilibré : un paquet de bonbons ou une pomme avec un morceau de pain et deux carrés de chocolat ?', 'La pomme et le pain au chocolat (fibres, vitamines et sucres lents).'),
    J('Les os solides', 'Quel minéral apporté par les produits laitiers est indispensable à la croissance des os ?', 'Le calcium.'));

  /* ---------------- S3 Matériaux et objets techniques ---------------- */
  aug('S3.1', V('sort', 'Le tri des matériaux', { cats: ['Métaux', 'Plastiques', 'Organiques', 'Céramiques'], items: [['Fil de cuivre', 0, 'Le cuivre est un métal conducteur.'], ['Bouteille PVC', 1, 'Plastique issu de la pétrochimie.'], ['Manche en bois', 2, 'Matière issue du vivant.'], ['Brique en terre', 3, 'Céramique de roche cuite.']] }),
    J('La canette en métal', 'Comment trier automatiquement les canettes en acier des canettes en aluminium dans un centre de recyclage ?', 'Avec un électroaimant : l’acier (contenant du fer) est attiré par l’aimant, l’aluminium ne l’est pas !'),
    J('L’isolant de toiture', 'Pourquoi utilise-t-on de la laine de roche ou de la laine de verre sous les toits ?', 'Parce que ce sont d’excellents isolants thermiques qui empêchent la chaleur de s’échapper l’hiver.'));

  aug('S3.2', V('circuit', 'Le circuit électrique en boucle fermée', { mode: 'simple' }),
    J('L’ampoule grillée', 'Dans une guirlande où les lampes sont branchées en série, si une lampe grille, que font les autres ?', 'Toutes les autres s’éteignent car la boucle est rompue !'),
    J('La borne de la pile', 'Comment reconnaît-on la borne positive d’une pile plate ?', 'C’est la grande lame fine (marquée d’un signe +).'));

  aug('S3.3', V('circuit', 'Conducteur ou isolant ?', { mode: 'mat' }),
    J('La mine de crayon', 'La mine d’un crayon à papier (en graphite de carbone) conduit-elle le courant ?', 'Oui ! Le graphite est l’un des rares matériaux non métalliques à conduire l’électricité.'),
    J('Le danger de l’eau', 'Pourquoi est-il strictement interdit d’utiliser un sèche-cheveux dans la baignoire ?', 'L’eau du bain contient des sels minéraux qui la rendent conductrice : risque mortel d’électrocution en 230 V.'));

  aug('S3.4', V('robotsense', 'Le robot éviteur d’obstacles', {}),
    J('La boucle infinie', 'Dans un programme, que fait le bloc « répéter indéfiniment » ?', 'Il exécute les instructions en continu sans jamais s’arrêter.'),
    J('Le capteur ultrason', 'Comment le capteur d’un robot mesure-t-il la distance d’un mur ?', 'Il émet un son inaudible (ultrason) et mesure le temps que met l’écho à revenir.'));

  /* ---------------- S4 La Terre et l’environnement ---------------- */
  aug('S4.1', V('timeline', 'L’histoire de la Terre dans le système solaire', {}),
    J('La planète rouge', 'Quelle est la 4e planète du système solaire, souvent explorée par des robots ?', 'La planète Mars.'),
    J('La zone habitable', 'Pourquoi la Terre a-t-elle de l’eau liquide alors que Vénus n’a que de la vapeur et Mars de la glace ?', 'Parce que la Terre est à la distance parfaite du Soleil pour avoir une température moyenne de +15 °C.'));

  aug('S4.2', V('climate', 'Le diagramme ombrothermique du climat', {}),
    J('L’été en Australie', 'Quand c’est l’hiver en France (décembre), quelle saison est-ce en Australie (hémisphère Sud) ?', 'C’est l’été ! (les hémisphères ont des saisons inversées).'),
    J('Le temps qu’il fait', '« Il fait 22 °C avec du vent ce matin à Marseille ». Est-ce de la météo ou du climat ?', 'De la météorologie (observation instantanée à court terme).'));

  aug('S4.3', V('greenhouse', 'Le simulateur de l’effet de serre', {}),
    J('La couverture invisible', 'Quels rayons émis par le sol terrestre chauffé sont piégés par les gaz à effet de serre ?', 'Les rayons infrarouges (la chaleur).'),
    J('L’arbre champion', 'Comment les forêts aident-elles à lutter contre le réchauffement climatique ?', 'En absorbant le CO₂ de l’air lors de la photosynthèse et en stockant le carbone dans le bois des troncs.'));

  aug('S4.4', V('layers', 'La structure interne de la Terre et les risques', {}),
    J('Le bâtiment parasismique', 'Comment les ingénieurs protègent-ils les gratte-ciels contre les tremblements de terre ?', 'En les montant sur des amortisseurs en caoutchouc et en leur donnant une structure flexible qui oscille sans casser.'),
    J('Le geste éco-citoyen', 'Pourquoi trier ses déchets recyclables (plastique, verre, carton) est-il utile pour la planète ?', 'Parce que recycler évite d’extraire de nouvelles matières premières et économise beaucoup d’énergie.'));

})(typeof window !== 'undefined' ? window : globalThis);
