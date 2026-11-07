/* 3e physique-chimie, SVT et technologie : une illustration interactive accessible et deux défis ludiques pour chacune des
   36 séances. Loaded after sc.js. Widgets: CM2 science pack (viz-sc.js), viz.js and the cycle 4 pack (viz-c4.js). */
(function (root) {
  'use strict';
  var C = root.KN_CURRICULUM;
  var HELP = {
    sort: 'un élément à la fois, deux à quatre choix seulement, et l’explication s’affiche après chaque réponse.',
    seq: 'une étape à la fois, avec une image, un titre court et une phrase ; on peut revenir en arrière et écouter.',
    chart: 'les barres se lisent en nombres : pas de lecture fine d’un graphique.',
    ohm: 'la tension et la résistance se règlent avec de gros boutons ; la puissance est calculée et écrite pour l’élève.',
    motion: 'la trajectoire se dessine point par point, à intervalles de temps égaux : l’écart entre les points montre la vitesse.',
    func: 'la courbe et le tableau de valeurs sont liés : on déplace x avec un gros bouton.',
    greenhouse: 'trois situations seulement, avec la température annoncée en mots ; modèle simplifié et dit comme tel.',
    climate: 'deux climats côte à côte, avec les valeurs écrites : on compare sans lire finement les courbes.',
    timeline: 'une échelle familière (une journée de 24 h) rend les durées immenses compréhensibles.',
    heart: 'le cœur bat à l’écran au rythme choisi ; le trajet du sang se suit étape par étape.',
    day: 'la journée est dessinée comme une barre de 24 h ; chaque repère santé est écrit en clair.',
    robotsense: 'le robot avance une étape à la fois ; le capteur et le programme sont affichés en même temps.',
    cond: 'le chemin suivi par le programme s’allume en couleur.',
    layers: 'une couche à la fois, avec une comparaison concrète.'
  };
  function find(code) {
    for (var i = 0; i < C.sequences.length; i++) for (var j = 0; j < C.sequences[i].chapters.length; j++) if (C.sequences[i].chapters[j].code === code) return C.sequences[i].chapters[j];
    throw new Error('sc-viz 3e: séance inconnue ' + code);
  }
  function V(k, title, p, help) { return { t: 'viz', k: k, title: title, p: p || {}, help: help || HELP[k], icon: '🔬', helpLabel: 'Repère accessibilité' }; }
  function J(title, x, s) { return { t: 'jeu', title: title, x: x, s: s }; }
  function aug(code, viz, j1, j2) {
    var c = find(code);
    viz.id = 'viz-' + code;
    c.blocks.splice(1, 0, viz);
    c.blocks.push(j1, j2);
    c.fiche.viz = viz.title + '. ' + viz.help.charAt(0).toUpperCase() + viz.help.slice(1);
  }

  /* ---------------------------------------------------------------- P1 Atomes et ions */
  aug('P1.1', V('seq', 'Zoom dans la matière', { stages: [['🧂', 'Un grain de sel', 'Environ 1 mm : on le voit à l’œil nu.'], ['🔬', 'Les ions', 'Na⁺ et Cl⁻ rangés en cristal, environ 10⁻¹⁰ m.'], ['⚛️', 'L’atome', 'Un nuage d’électrons autour d’un noyau minuscule.'], ['🎯', 'Le noyau', 'Environ 100 000 fois plus petit que l’atome : protons et neutrons.'], ['🏟️', 'Comparaison', 'Si l’atome était un stade, le noyau serait une bille au centre.']], loop: false }),
    J('Compter les particules', 'L’atome de fer a Z = 26. Combien de protons et d’électrons ?', '26 protons et 26 électrons.'),
    J('Le vide', 'Pourquoi dit-on que la matière est surtout faite de vide ?', 'Le noyau est 100 000 fois plus petit que l’atome : entre le noyau et les électrons, il n’y a rien.'));
  aug('P1.2', V('sort', 'Cation ou anion ?', { cats: ['Cation (+)', 'Anion (−)'], items: [['Na⁺', 0, 'Il a perdu un électron.'], ['Cl⁻', 1, 'Il a gagné un électron.'], ['Cu²⁺', 0, 'Deux électrons perdus.'], ['HO⁻', 1, 'Ion hydroxyde, chargé négativement.'], ['Fe³⁺', 0, 'Trois électrons perdus.']] }),
    J('Les électrons de l’ion', 'Le magnésium (Z = 12) forme Mg²⁺. Combien d’électrons a l’ion ?', '12 − 2 = 10 électrons.'),
    J('Neutre ?', 'Pourquoi le sel NaCl est-il électriquement neutre ?', 'Il contient autant d’ions Na⁺ que d’ions Cl⁻ : les charges se compensent.'));
  aug('P1.3', V('sort', 'Quel ion révèle ce test ?', { cats: ['Cu²⁺', 'Fe²⁺', 'Fe³⁺', 'Cl⁻'], items: [['Soude → précipité bleu', 0, 'Hydroxyde de cuivre.'], ['Soude → précipité vert', 1, 'Hydroxyde de fer II.'], ['Soude → précipité rouille', 2, 'Hydroxyde de fer III.'], ['Nitrate d’argent → précipité blanc qui noircit', 3, 'Chlorure d’argent.']] }),
    J('L’enquête', 'Une eau minérale donne un précipité blanc avec le nitrate d’argent. Que contient-elle ?', 'Des ions chlorure Cl⁻.'),
    J('La sécurité', 'Pourquoi porter des lunettes pour utiliser la soude ?', 'La soude est corrosive : une projection peut brûler les yeux.'));

  /* ---------------------------------------------------------------- P2 Acides et bases */
  aug('P2.1', V('chart', 'Le pH de produits du quotidien', { cats: [['Citron', 2], ['Vinaigre', 3], ['Eau', 7], ['Savon', 9], ['Javel', 12]], max: 14 }),
    J('Le chou rouge', 'Le jus de chou rouge devient rouge dans le vinaigre et vert dans la lessive. Pourquoi ?', 'C’est un indicateur coloré : rouge en milieu acide, vert en milieu basique.'),
    J('La dilution', 'On ajoute beaucoup d’eau à du jus de citron. Le pH monte ou descend ?', 'Il monte vers 7 (moins acide).'));
  aug('P2.2', V('seq', 'Le fer dans l’acide', { stages: [['🧪', 'Mélange', 'Acide chlorhydrique + poudre de fer.'], ['🫧', 'Effervescence', 'Des bulles se forment : un gaz se dégage.'], ['💥', 'Test du gaz', 'Une flamme approchée fait « pop » : c’est du dihydrogène H₂.'], ['🟢', 'Test des ions', 'Avec la soude : précipité vert, des ions Fe²⁺ se sont formés.'], ['✍️', 'Équation', 'Fe + 2 H⁺ → Fe²⁺ + H₂.']], loop: false }),
    J('Le pH pendant la réaction', 'Pendant la réaction, le pH de la solution augmente. Pourquoi ?', 'Les ions H⁺ sont consommés : la solution devient moins acide.'),
    J('La conservation', 'Vérifie que l’équation Fe + 2 H⁺ → Fe²⁺ + H₂ est équilibrée (atomes et charges).', '1 Fe et 2 H de chaque côté ; charges : 2+ à gauche et 2+ à droite.'));
  aug('P2.3', V('sort', 'Que signifie ce pictogramme ?', { cats: ['Corrosif', 'Inflammable', 'Toxique'], items: [['Main et surface rongées', 0, 'Brûle la peau et les matériaux.'], ['Flamme', 1, 'Peut prendre feu.'], ['Tête de mort', 2, 'Danger mortel.'], ['Déboucheur de canalisation', 0, 'Produit très basique, corrosif.'], ['Alcool à brûler', 1, 'Très inflammable.']] }),
    J('Le bon geste', 'Pour diluer un acide concentré, verse-t-on l’eau dans l’acide ou l’acide dans l’eau ?', 'L’acide dans l’eau, lentement : sinon, risque de projections.'),
    J('Le mélange interdit', 'Pourquoi ne faut-il jamais mélanger eau de Javel et détartrant ?', 'Le mélange libère du dichlore, un gaz toxique.'));

  /* ---------------------------------------------------------------- P3 Forces et gravitation */
  aug('P3.1', V('sort', 'Contact ou à distance ?', { cats: ['Action de contact', 'Action à distance'], items: [['La main qui pousse une porte', 0, 'Contact direct.'], ['La Terre qui attire la Lune', 1, 'Gravitation.'], ['Un aimant qui attire un trombone', 1, 'Magnétisme.'], ['Le sol qui soutient un livre', 0, 'Contact.'], ['Le Soleil qui attire la Terre', 1, 'Gravitation.']] }),
    J('L’échelle', 'Avec 1 cm pour 5 N, quelle longueur pour une force de 20 N ?', '4 cm.'),
    J('L’équilibre', 'Une lampe suspendue est immobile. Que peut-on dire des forces qui s’exercent sur elle ?', 'Elles se compensent : poids vers le bas, tension du fil vers le haut, même valeur.'));
  aug('P3.2', V('func', 'Une relation de proportionnalité : P = g × m', { a: 2, linear: true }),
    J('Sur Mars', 'Un astronaute de 80 kg sur Mars (g = 3,7 N/kg) : poids ?', '80 × 3,7 = 296 N.'),
    J('Balance ou dynamomètre ?', 'Sur la Lune, la balance de cuisine indiquerait-elle la masse ou le poids ?', 'Une balance à plateaux indique la masse (identique) ; un pèse-personne électronique, qui mesure une force, afficherait une valeur fausse (6 fois moins).'));
  aug('P3.3', V('motion', 'Trajectoires et vitesse'),
    J('La pomme de Newton', 'Pourquoi une pomme tombe-t-elle vers le sol ?', 'La Terre l’attire : c’est la gravitation (son poids).'),
    J('Plus loin, moins fort', 'Un satellite s’éloigne de la Terre. La force d’attraction augmente ou diminue ?', 'Elle diminue avec la distance.'));

  /* ---------------------------------------------------------------- P4 Énergie */
  aug('P4.1', V('seq', 'La chaîne énergétique d’une centrale thermique', { stages: [['⛏️', 'Réservoir', 'Charbon ou gaz : énergie chimique.'], ['🔥', 'Combustion', 'L’énergie chimique devient thermique (vapeur d’eau).'], ['🌀', 'Turbine', 'La vapeur fait tourner la turbine : énergie mécanique.'], ['⚡', 'Alternateur', 'L’énergie mécanique devient électrique.'], ['♨️', 'Pertes', 'Une grande partie part en chaleur dans l’environnement.']], loop: false }),
    J('Le rendement', 'Une centrale reçoit 100 MJ et fournit 35 MJ d’électricité. Énergie perdue ?', '65 MJ, surtout sous forme thermique.'),
    J('La lampe', 'Une lampe LED convertit mieux l’électricité en lumière qu’une ampoule à filament. Pourquoi chauffe-t-elle moins ?', 'Elle perd moins d’énergie sous forme thermique.'));
  aug('P4.2', V('func', 'Ec = ½ m v² : l’effet de la vitesse', { a: 1, b: 0, square: true }),
    J('Doubler la vitesse', 'Une voiture passe de 50 à 100 km/h. Par combien son énergie cinétique est-elle multipliée ?', 'Par 4 (2²).'),
    J('Le cycliste', 'Cycliste et vélo : 75 kg, à 8 m/s. Ec ?', '½ × 75 × 64 = 2 400 J.'));
  aug('P4.3', V('sort', 'Renouvelable ou non ?', { cats: ['Renouvelable', 'Non renouvelable'], items: [['Soleil', 0, 'Inépuisable à notre échelle.'], ['Charbon', 1, 'Fossile, met des millions d’années à se former.'], ['Vent', 0, 'Se renouvelle sans cesse.'], ['Uranium', 1, 'Minerai épuisable.'], ['Biomasse (bois)', 0, 'Renouvelable si l’on replante.'], ['Gaz naturel', 1, 'Fossile.']] }),
    J('Le mix', 'L’Afrique du Sud produit environ 80 % de son électricité avec du charbon. Quel problème ?', 'Fortes émissions de CO₂ et ressource épuisable.'),
    J('Le stockage', 'Pourquoi faut-il stocker l’électricité solaire ?', 'Le soleil ne brille pas la nuit : il faut des batteries pour l’utiliser plus tard.'));

  /* ---------------------------------------------------------------- P5 Puissance et énergie électriques */
  aug('P5.1', V('ohm', 'Tension, intensité et puissance', { U: 12, R: 100, power: true }),
    J('Le grille-pain', 'Un grille-pain de 920 W fonctionne sous 230 V. Intensité ?', '920 ÷ 230 = 4 A.'),
    J('La plaque', 'Que signifie « 230 V – 60 W » sur une lampe ?', 'Sous 230 V, elle reçoit une puissance de 60 W.'));
  aug('P5.2', V('chart', 'Consommation annuelle (kWh)', { cats: [['Frigo', 300], ['Lave-linge', 200], ['TV', 150], ['Box', 100], ['LED', 30]], max: 320 }),
    J('La box', 'Une box Internet de 15 W reste allumée toute l’année. Énergie consommée ?', '0,015 × 8 760 h ≈ 131 kWh.'),
    J('Le coût', 'À 0,25 €/kWh, combien coûtent 131 kWh ?', 'Environ 33 €.'));
  aug('P5.3', V('cond', 'Le disjoncteur', { n: 20, th: 16, labels: ['« Disjoncteur : courant coupé »', '« Fonctionnement normal »'] }),
    J('La surcharge', 'Un radiateur de 2 300 W et un four de 2 300 W sur une prise de 16 A (230 V) : danger ?', '4 600 ÷ 230 = 20 A > 16 A : surintensité, le disjoncteur coupe.'),
    J('Le bon réflexe', 'Une personne est électrisée. Que faire en premier ?', 'Couper le courant sans la toucher, puis appeler les secours (15 ou 112).'));

  /* ---------------------------------------------------------------- P6 Signaux */
  aug('P6.1', V('sort', 'Infrason, son audible ou ultrason ?', { cats: ['Infrason', 'Audible', 'Ultrason'], items: [['10 Hz', 0, 'Moins de 20 Hz.'], ['440 Hz (le la)', 1, 'Entre 20 Hz et 20 000 Hz.'], ['40 000 Hz (chauve-souris)', 2, 'Plus de 20 000 Hz.'], ['15 000 Hz', 1, 'Encore audible (surtout jeune).'], ['Échographie (3 MHz)', 2, 'Ultrasons médicaux.']] }),
    J('L’orage', 'Le tonnerre arrive 6 s après l’éclair. Distance de l’orage ?', '340 × 6 ≈ 2 000 m (2 km).'),
    J('Le concert', 'Pourquoi ne pas rester près des enceintes à 110 dB ?', 'Au-delà de 85 dB, l’oreille peut être abîmée de façon irréversible.'));
  aug('P6.2', V('seq', 'Le temps de trajet de la lumière', { stages: [['💡', 'Dans la classe', '10 m : 0,000 000 03 s, c’est instantané pour nous.'], ['🌙', 'La Lune', '384 000 km : environ 1,3 s.'], ['☀️', 'Le Soleil', '150 millions de km : environ 8 min 20 s.'], ['⭐', 'Proxima du Centaure', 'Environ 4,2 années-lumière.'], ['🌌', 'Andromède', 'Environ 2,5 millions d’années-lumière : on voit la galaxie telle qu’elle était avant l’apparition d’Homo sapiens.']], loop: false }),
    J('Regarder le passé', 'La lumière d’une étoile située à 100 années-lumière est partie quand ?', 'Il y a 100 ans : on voit l’étoile telle qu’elle était alors.'),
    J('La fibre optique', 'Dans une fibre, la lumière va à environ 200 000 km/s. Temps pour 1 000 km ?', '1 000 ÷ 200 000 = 0,005 s (5 ms).'));

  /* ---------------------------------------------------------------- S1 Génétique */
  aug('S1.1', V('seq', 'De la cellule à l’ADN', { stages: [['🧍', 'Le corps', 'Environ 30 000 milliards de cellules.'], ['🟣', 'Le noyau', 'Chaque cellule contient un noyau.'], ['🧬', 'Les chromosomes', '46 chromosomes, rangés en 23 paires.'], ['🪢', 'L’ADN', 'Chaque chromosome est une longue molécule d’ADN enroulée.'], ['📜', 'Les gènes', 'Portions d’ADN qui portent les informations d’un caractère.']], loop: false }),
    J('L’extraction', 'Dans l’expérience d’extraction d’ADN, à quoi sert le liquide vaisselle ?', 'À détruire les membranes des cellules et du noyau pour libérer l’ADN.'),
    J('Le caryotype', 'Combien de chromosomes dans un spermatozoïde ? Dans une cellule de peau ?', '23 ; 46.'));
  aug('S1.2', V('sort', 'Gène, allèle ou caractère ?', { cats: ['Gène', 'Allèle', 'Caractère'], items: [['Le gène du groupe sanguin', 0, 'Portion d’ADN qui gouverne le groupe sanguin.'], ['La version « A »', 1, 'Une version du gène.'], ['Avoir le groupe O', 2, 'Le caractère visible ou mesurable.'], ['La version « O »', 1, 'Allèle récessif.'], ['La couleur des yeux', 2, 'Caractère.']] }),
    J('Le croisement', 'Père (A, O) × mère (O, O). Groupes possibles des enfants ?', 'A (allèles A, O) ou O (allèles O, O).'),
    J('La mutation', 'Qu’est-ce qu’une mutation ?', 'Une modification de l’ADN qui peut créer un nouvel allèle.'));
  aug('S1.3', V('seq', 'La mitose pas à pas', { stages: [['🔁', 'Copie', 'L’ADN est dupliqué : chaque chromosome a deux chromatides identiques.'], ['📏', 'Alignement', 'Les chromosomes se placent au milieu de la cellule.'], ['↔️', 'Séparation', 'Les chromatides se séparent vers les deux pôles.'], ['👯', 'Deux cellules', 'Deux cellules filles identiques, à 46 chromosomes.']], loop: false }),
    J('La croissance', 'Une cellule se divise toutes les 24 h. Combien de cellules après 5 jours ?', '2⁵ = 32 cellules.'),
    J('Le cancer', 'Que se passe-t-il quand des cellules se divisent sans contrôle ?', 'Elles forment une tumeur (cancer possible).'));
  aug('S1.4', V('seq', 'Méiose et fécondation', { stages: [['🧬', '46 chromosomes', 'Cellule à l’origine des gamètes.'], ['✂️', 'Méiose', 'Un chromosome de chaque paire, au hasard : gamètes à 23 chromosomes.'], ['🎲', 'Hasard', 'Plus de 8 millions de combinaisons par parent.'], ['💞', 'Fécondation', 'Ovule (23) + spermatozoïde (23) = cellule-œuf (46).'], ['🌟', 'Unique', 'Chaque enfant a une combinaison nouvelle (sauf vrais jumeaux).']], loop: false }),
    J('Le nombre de gamètes', 'Combien de gamètes différents si une espèce a 3 paires de chromosomes ?', '2³ = 8.'),
    J('Les jumeaux', 'Pourquoi de vrais jumeaux ont-ils le même ADN ?', 'Ils viennent de la même cellule-œuf qui s’est séparée en deux.'));

  /* ---------------------------------------------------------------- S2 Évolution */
  aug('S2.1', V('sort', 'Quel caractère partagé ?', { cats: ['Vertébrés', 'Tétrapodes (4 membres)', 'Mammifères (poils, mamelles)'], items: [['Requin', 0, 'Squelette interne avec vertèbres, mais pas de membres.'], ['Grenouille', 1, 'Vertèbres et quatre membres.'], ['Chauve-souris', 2, 'Poils et mamelles.'], ['Lézard', 1, 'Quatre membres, pas de poils.'], ['Dauphin', 2, 'Mammifère : il allaite ses petits.']] }),
    J('Le dauphin', 'Le dauphin ressemble au requin mais est plus proche de la vache. Pourquoi ?', 'Il partage avec elle des caractères de mammifère (mamelles, poils à la naissance, poumons).'),
    J('Le plus proche', 'Qui est le plus proche de l’humain : le chimpanzé ou le gorille ?', 'Le chimpanzé (ancêtre commun le plus récent, environ 7 millions d’années).'));
  aug('S2.2', V('seq', 'La sélection naturelle des phalènes', { stages: [['🦋', 'Avant 1850', 'Troncs clairs : les papillons clairs sont camouflés.'], ['🏭', 'Industrie', 'La suie noircit les troncs.'], ['🐦', 'Prédation', 'Les oiseaux voient et mangent surtout les papillons clairs.'], ['🧬', 'Reproduction', 'Les sombres survivent et transmettent leur allèle.'], ['📈', 'Résultat', 'Les papillons sombres deviennent majoritaires.']], loop: false }),
    J('Les antibiotiques', 'Pourquoi l’abus d’antibiotiques favorise-t-il les bactéries résistantes ?', 'Les bactéries sensibles meurent, les rares résistantes survivent et se multiplient.'),
    J('Lamarck ou Darwin ?', 'La girafe a-t-elle un long cou « parce qu’elle s’est étirée » ?', 'Non : les girafes au cou plus long, apparues par hasard, ont mieux survécu et ont eu plus de descendants (Darwin).'));
  aug('S2.3', V('timeline', 'L’histoire de la Terre en 24 heures'),
    J('Les ancêtres', 'Range : Homo sapiens, Lucy, ancêtre commun avec le chimpanzé.', 'Ancêtre commun (≈ 7 Ma), Lucy (3,2 Ma), Homo sapiens (≈ 300 000 ans).'),
    J('Le berceau', 'Sur quel continent ont été trouvés les plus anciens fossiles d’Homo sapiens ?', 'En Afrique.'));

  /* ---------------------------------------------------------------- S3 Système nerveux */
  aug('S3.1', V('seq', 'Le trajet d’un réflexe', { stages: [['🔥', 'Stimulus', 'La main touche une plaque brûlante.'], ['🖐️', 'Récepteur', 'Les récepteurs de la peau captent la chaleur.'], ['➡️', 'Nerf sensitif', 'Le message nerveux part vers la moelle épinière.'], ['🧠', 'Centre', 'La moelle épinière répond aussitôt, sans attendre le cerveau.'], ['💪', 'Effecteur', 'Le nerf moteur fait contracter le muscle : la main se retire.']], loop: false }),
    J('Le temps de réaction', 'Une règle lâchée est rattrapée après 20 cm de chute (≈ 0,2 s). Que mesure-t-on ?', 'Le temps de réaction : trajet récepteur → cerveau → muscle.'),
    J('Volontaire ou réflexe ?', 'Cligner des yeux quand un objet approche : volontaire ou réflexe ?', 'Réflexe.'));
  aug('S3.2', V('cond', 'L’alcool et les réflexes', { n: 5, th: 2, labels: ['« Ne pas conduire »', '« Réflexes normaux »'] }),
    J('La distance', 'À 90 km/h (25 m/s), un temps de réaction de 1 s au lieu de 0,6 s : distance supplémentaire ?', '25 × 0,4 = 10 m.'),
    J('L’addiction', 'Qu’est-ce qu’une addiction ?', 'Un besoin irrésistible de consommer une substance ou de répéter un comportement, malgré les dégâts.'));
  aug('S3.3', V('day', 'Ma journée en bonne santé'),
    J('Le sommeil', 'Un élève se couche à 23 h 30 et se lève à 6 h 30. A-t-il assez dormi ?', '7 h : non, il lui faudrait 8 à 10 h.'),
    J('Les écrans', 'Pourquoi éteindre les écrans 1 h avant de dormir ?', 'Leur lumière retarde la mélatonine, l’hormone du sommeil.'));

  /* ---------------------------------------------------------------- S4 Climat et ressources */
  aug('S4.1', V('greenhouse', 'L’effet de serre'),
    J('Météo ou climat ?', '« Demain, il pleuvra à Durban » : météo ou climat ?', 'Météo (le temps d’un jour).'),
    J('Les chiffres', 'CO₂ : 280 ppm en 1850, 420 ppm aujourd’hui. Augmentation en pourcentage ?', '140 ÷ 280 = 0,5 : + 50 %.'));
  aug('S4.2', V('chart', 'Empreinte carbone moyenne par habitant (t CO₂/an)', { cats: [['États-Unis', 15], ['Afrique du Sud', 7], ['France', 5], ['Inde', 2], ['Mali', 0.2]], max: 16 }),
    J('Le transport', 'Un aller-retour Paris-Johannesburg en avion émet environ 3 t de CO₂. Combien de temps d’empreinte moyenne d’un Indien ?', 'Environ un an et demi (3 ÷ 2).'),
    J('Les gestes', 'Cite trois gestes pour réduire son empreinte carbone.', 'Vélo ou transports en commun, moins de viande, moins de gaspillage (éteindre les appareils).'));
  aug('S4.3', V('climate', 'Le climat de Johannesburg et de Paris'),
    J('Day Zero', 'Pendant la crise du Cap (2018), chaque habitant avait droit à 50 L d’eau par jour. Combien pour une famille de 4 en une semaine ?', '50 × 4 × 7 = 1 400 L.'),
    J('Atténuer ou s’adapter ?', 'Planter des arbres en ville pour avoir moins chaud pendant les canicules : atténuation ou adaptation ?', 'Adaptation (et un peu d’atténuation car les arbres stockent du CO₂).'));

  /* ---------------------------------------------------------------- T1 Conception */
  aug('T1.1', V('sort', 'Fonction ou contrainte ?', { cats: ['Fonction', 'Contrainte'], items: [['Tenir un téléphone incliné', 0, 'Ce que l’objet doit faire.'], ['Coûter moins de 3 €', 1, 'Limite à respecter.'], ['Être recyclable', 1, 'Contrainte environnementale.'], ['Laisser passer le câble de charge', 0, 'Service rendu.'], ['Mesurer moins de 10 cm', 1, 'Contrainte de dimension.']] }),
    J('La bête à cornes', 'Pour une gourde : à qui rend-elle service, sur quoi agit-elle, dans quel but ?', 'À l’utilisateur ; sur l’eau ; pour la transporter et boire.'),
    J('Le critère', 'Transforme « être léger » en critère mesurable.', 'Masse inférieure à 200 g (par exemple).'));
  aug('T1.2', V('seq', 'Du croquis au prototype', { stages: [['✏️', 'Croquis', 'Trois idées dessinées à main levée.'], ['📊', 'Choix', 'Note de chaque idée sur les critères.'], ['🖥️', 'CAO', 'Modélisation 3D avec les cotes.'], ['🖨️', 'Prototype', 'Impression 3D ou découpe.'], ['🔍', 'Test', 'Vérifier le cahier des charges, améliorer.']], loop: false }),
    J('L’impression', 'Une pièce de 30 g est imprimée en PLA à 25 € le kg. Coût de la matière ?', '0,03 × 25 = 0,75 €.'),
    J('L’amélioration', 'Le support bascule pendant le test. Que modifier ?', 'Élargir la base ou abaisser le centre de gravité.'));
  aug('T1.3', V('chart', 'Impact d’un objet selon les étapes (%)', { cats: [['Matières', 40], ['Fabrication', 25], ['Transport', 15], ['Usage', 10], ['Fin de vie', 10]], max: 50 }),
    J('Le transport', 'Un objet fabriqué localement plutôt qu’à 10 000 km : quelle étape s’améliore ?', 'Le transport.'),
    J('La réparation', 'Pourquoi un téléphone réparable est-il plus écologique ?', 'Il dure plus longtemps : on fabrique moins de téléphones neufs (étape matières et fabrication).'));

  /* ---------------------------------------------------------------- T2 Réseaux */
  aug('T2.1', V('seq', 'Le voyage d’une requête', { stages: [['💻', 'Client', 'Ton navigateur demande une page.'], ['📦', 'Paquets', 'La demande est découpée en paquets avec l’adresse IP du serveur.'], ['🔀', 'Routeurs', 'De routeur en routeur, chaque paquet trouve son chemin.'], ['🗄️', 'Serveur', 'Le serveur envoie la page, elle aussi en paquets.'], ['🧩', 'Réassemblage', 'Le navigateur remet les paquets dans l’ordre et affiche la page.']], loop: false }),
    J('L’adresse', 'À quoi ressemble une adresse IPv4 ?', 'Quatre nombres de 0 à 255 séparés par des points, comme 192.168.1.10.'),
    J('Le câble sous-marin', 'Pourquoi la plupart des données entre continents passent-elles par des câbles sous-marins ?', 'Ils transportent d’énormes quantités de données très vite (fibre optique), plus que les satellites.'));
  aug('T2.2', V('robotsense', 'Le robot et son capteur de distance'),
    J('L’alarme', 'Écris l’algorithme : si la porte s’ouvre, l’émetteur envoie « intrusion » et le récepteur allume une LED.', 'Émetteur : si porte ouverte alors envoyer « intrusion ». Récepteur : quand message = « intrusion » alors allumer LED.'),
    J('Le canal', 'Deux groupes utilisent le même canal radio. Quel problème ?', 'Les messages se mélangent : chaque groupe doit choisir un canal différent.'));
  aug('T2.3', V('sort', 'Bon ou mauvais réflexe ?', { cats: ['Bon réflexe', 'Mauvais réflexe'], items: [['Une phrase de passe longue et unique', 0, 'Difficile à deviner.'], ['Le même mot de passe partout', 1, 'Un piratage ouvre tous les comptes.'], ['Vérifier le cadenas https', 0, 'Connexion chiffrée.'], ['Publier sa localisation en direct', 1, 'Révèle où l’on se trouve.'], ['Activer la double authentification', 0, 'Protection supplémentaire.']] }),
    J('La robustesse', 'Quel mot de passe est le plus sûr : « soleil », « S0leil! » ou « MonChatMangeDesCarottesLeMardi » ?', 'La longue phrase de passe : beaucoup plus de combinaisons.'),
    J('Le RGPD', 'Cite un droit que te donne le RGPD.', 'Le droit d’accéder à ses données (ou de les faire effacer, de les rectifier).'));
})(typeof window !== 'undefined' ? window : globalThis);
