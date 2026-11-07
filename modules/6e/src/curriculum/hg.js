/* 6e Histoire-géographie et EMC H1 à H3, G1 à G3, C1. */
(function (root) {
  'use strict';
  var B = root.C6B, z = B.z, D = B.D, R = B.R, K = B.K, W = B.W, M = B.M, E = B.E, P = B.P, L = B.L, T = B.T, Q = B.Q, X = B.X;

  /* ======================================================================== H1 */
  B.add({
    id: 'H1', disc: 'hg', tri: [1], weeks: '4 semaines', skills: ['6e.hg.hist-humanite'],
    title: 'La longue histoire de l’humanité et des migrations',
    comp: 'Identifier les grandes étapes de l’évolution des hominidés ; caractériser le mode de vie des chasseurs-cueilleurs du Paléolithique puis la révolution néolithique.',
    enjeu: 'Comprendre l’origine africaine commune de l’humanité et le passage décisif de la prédation nomade à l’agriculture sédentaire.',
    eval: 'Contrôle sur la frise chronologique de la Préhistoire, la grotte Chauvet/Lascaux et les premiers villages néolithiques.',
    pre: 'Repères chronologiques de base (millénaires avant J.-C., avant/après notre ère).',
    voc: 'hominidé, Paléolithique, Néolithique, nomade, sédentaire, chasseur-cueilleur, agriculture, élevage, art pariétal, mégalithe',
    allo: 'Frise chronologique illustrée avec repères en couleurs, cartes des migrations depuis l’Afrique.',
    mat: 'Reconstitutions d’outils en silex taillé et poli, fac-similés de peintures rupestres, cartes archéologiques.',
    competences: [
      ['Se repérer dans le temps préhistorique', 'Distinguer Paléolithique (âge de la pierre taillée) et Néolithique (âge de la pierre polie).'],
      ['Décrire le mode de vie paléolithique', 'Expliquer le nomadisme, la maîtrise du feu et l’art rupestre.'],
      ['Expliquer la révolution néolithique', 'Comprendre les conséquences de l’agriculture, de l’élevage et de la sédentarisation.'],
      ['Analyser un document archéologique', 'Décrire une peinture pariétale ou un outil néolithique.']
    ],
    notions: ['L’Afrique, berceau de l’humanité', 'La maîtrise du feu et la chasse', 'L’art pariétal (Lascaux, Chauvet)', 'La révolution néolithique'],
    seances: [
      z(1, 'Les origines de l’humanité et les premières migrations', 55,
        ['Comprendre que le genre Homo est apparu en Afrique avant de peupler toute la planète.', 'Distinguer les premières espèces d’hominidés (Homo habilis, Homo erectus, Homo sapiens).'],
        'Carte mondiale des migrations préhistoriques depuis l’Afrique orientale.',
        [['Lancement', 10, 'Où ont été trouvés les plus anciens fossiles humains ? En Afrique (« berceau de l’humanité »).'], ['Étude de documents', 20, 'Analyser la carte des migrations humaines à pied vers l’Europe, l’Asie puis les Amériques.'], ['Frise', 15, 'Placer les grandes dates : apparition d’Homo sapiens il y a 300 000 ans.'], ['Trace', 10, 'Frise et résumé sur le berceau africain.']],
        ['Carte à flèches simplifiée avec une couleur par vague migratoire.', 'Expliquer comment les hommes ont pu traverser le détroit de Béring à pied lors des glaciations.'],
        'Critère : identification de l’Afrique comme origine et notion de migration nomade.', 'Frise des hominidés et carte des migrations.',
        'L’humanité est née en Afrique il y a plusieurs millions d’années ; par vagues migratoires successives, les hominidés ont peuplé l’ensemble des continents.',
        [D('Un **hominidé** est un membre de la famille biologique comprenant les humains actuels et les espèces humaines fossiles apparentées.', 'Hominidé'),
          L(['Homo habilis (vers 2,5 millions d’années) : fabrique les premiers outils en pierre.', 'Homo erectus (vers 1,8 million d’années) : maîtrise le feu vers −400 000 ans.', 'Homo sapiens (vers −300 000 ans) : notre espèce, qui invente l’art et peuple toute la Terre.'])],
        [Q('Sur quel continent sont apparus les plus anciens ancêtres de l’homme ?', ['En Europe', 'En Afrique', 'En Amérique', 'En Océanie'], 1, 'L’Afrique est surnommée le berceau de l’humanité.'),
          Q('Quelle avancée majeure a été accomplie vers 400 000 avant notre ère ?', ['L’invention de l’écriture', 'La maîtrise du feu', 'L’agriculture', 'Le téléphone portable'], 1, 'Le feu a permis de cuire la viande, se réchauffer et éloigner les bêtes fauves.')],
        [['Paléolithique', 'Période de la Préhistoire caractérisée par les chasseurs-cueilleurs nomades et la pierre taillée.']]),
      z(2, 'Vivre au Paléolithique : chasser, tailler et peindre', 55,
        ['Décrire la vie quotidienne des chasseurs-cueilleurs nomades.', 'Comprendre la fonction de l’art pariétal dans les grottes ornées (Lascaux, Chauvet).'],
        'Photos des peintures de la grotte Chauvet (−36 000 ans) et de Lascaux (−18 000 ans).',
        [['Observation', 10, 'Pourquoi les hommes du Paléolithique peignaient-ils des bisons, lions et chevaux au fond des grottes obscures ?'], ['Analyse d’images', 20, 'Pigments naturels (charbon de bois, ocre), techniques de soufflage, respect du relief de la roche.'], ['Mode de vie', 15, 'Habitations en tentes de peaux, nomadisme suivant le gibier, outils en silex et os.'], ['Trace', 10, 'Bilan sur l’art et la vie au Paléolithique.']],
        ['Fiche avec silhouette de bison à colorier aux pigments naturels virtuels.', 'Expliquer pourquoi on ne trouve presque aucun portrait humain dans les grottes.'],
        'Critère : description cohérente du nomadisme et respect du vocabulaire archéologique.', 'Fiche de synthèse « L’art et la vie des chasseurs-cueilleurs ».',
        'Les humains du Paléolithique étaient des nomades vivant de la chasse, de la pêche et de la cueillette ; ils ont laissé des témoignages artistiques sublimes au fond des grottes.',
        [D('L’**art pariétal** désigne les peintures, gravures et sculptures réalisées sur les parois rocheuses des grottes préhistoriques.', 'Art pariétal'),
          K(['Les hommes préhistoriques ne vivaient pas au fond des grottes sombres, mais à l’entrée sous des abris sous roche ou sous des tentes de peaux.', 'Ils utilisaient des propulseurs pour lancer leurs sagaies avec une grande force.'])],
        [Q('Comment les hommes du Paléolithique se nourrissaient-ils ?', ['En achetant au marché', 'Par la chasse, la pêche et la cueillette de baies sauvages', 'En cultivant du blé', 'En élevant des vaches'], 1, 'Ils prélevaient directement ce que la nature offrait sans cultiver.'),
          Q('Dans quel type d’endroit trouve-t-on les chefs-d’œuvre de l’art pariétal ?', ['Dans des pyramides', 'Sur les parois profondes des grottes ornées', 'Dans des églises', 'Sur des tablettes d’argile'], 1, 'Comme à Chauvet ou Lascaux.')],
        [['Nomade', 'Personne qui n’a pas d’habitation fixe et se déplace pour assurer sa subsistance.']]),
      z(3, 'La révolution néolithique : paysans et premiers villages', 55,
        ['Comprendre le passage historique de la prédation nomade à la production agricole sédentaire vers 10 000 avant J.-C.', 'Identifier les conséquences : élevage, céramique, défrichage et hiérarchie sociale.'],
        'Carte du Croissant fertile, maquette d’un village néolithique (Mallaha, Jéricho).',
        [['Comparaison', 10, 'Comparer les outils du Paléolithique (pierre taillée) et du Néolithique (pierre polie, faucille, meule à grains).'], ['Étude du Croissant fertile', 20, 'Vers −10 000 au Proche-Orient : domestication du blé, de l’orge, du mouton et du porc.'], ['Le village', 15, 'Maisons durables en briques de terre ou bois, stockage des récoltes dans des poteries, sédentarisation.'], ['Trace', 10, 'Tableau comparatif Paléolithique / Néolithique.']],
        ['Schéma avant/après : le nomade suit le troupeau / le paysan cultive son champ.', 'Expliquer pourquoi la population humaine a fortement augmenté au Néolithique.'],
        'Critère : compréhension que l’agriculture crée la sédentarité et transforme le paysage.', 'Tableau synthétique de la révolution néolithique.',
        'Au Néolithique, les humains inventent l’agriculture et l’élevage : devenus sédentaires, ils construisent des villages permanents et transforment profondément la nature.',
        [T(['Critère', 'Au Paléolithique (Âge de la pierre taillée)', 'Au Néolithique (Âge de la pierre polie)'], [['Alimentation', 'Chasse, pêche, cueillette sauvage', 'Agriculture (céréales) et élevage (bétail)'], ['Habitat', 'Nomade (campements de tentes, abris)', 'Sédentaire (villages permanents de maisons en dur)'], ['Outils majeurs', 'Bifaces en silex taillé, harpons en os', 'Haches en pierre polie, faucilles, meules, poteries'], ['Impact sur la nature', 'Très faible prélèvement naturel', 'Défrichage des forêts, modification des espèces animales']], 'La révolution néolithique')],
        [Q('Où a commencé la révolution néolithique vers 10 000 avant notre ère ?', ['Dans le Croissant fertile (Proche-Orient)', 'En Australie', 'En Amérique du Nord', 'Au pôle Sud'], 0, 'Dans la région allant de l’Égypte à la Mésopotamie.'),
          Q('Que signifie devenir « sédentaire » ?', ['Voyager sans cesse', 'Avoir un habitat fixe et durable au même endroit', 'Ne manger que de la viande', 'Vivre seul dans une grotte'], 1, 'Les paysans s’installent près de leurs champs et de leurs bêtes.')],
        [['Sédentaire', 'Qui vit en permanence au même endroit dans un habitat durable.']])
    ],
    ex: [
      X('À quelle période de la Préhistoire les humains ont-ils commencé à cultiver la terre et élever des animaux ?', 'au Néolithique', 'Pense à la pierre polie et aux premiers villages.', 'Au Néolithique (vers 10 000 avant J.-C.).', ['au Paléolithique', 'au Néolithique', 'au Moyen Âge', 'à l’Antiquité']),
      X('Quel continent est considéré scientifiquement comme le berceau de l’humanité ?', 'l’Afrique', 'Origine commune de toutes les espèces humaines.', 'L’Afrique.', ['l’Europe', 'l’Asie', 'l’Afrique', 'l’Amérique']),
      X('Quel outil néolithique a permis de défricher les forêts pour créer des champs ?', 'la hache en pierre polie', 'Outil emmanché très solide.', 'La hache en pierre polie.', ['le biface taillé', 'la hache en pierre polie', 'la sagaie', 'l’aiguille en os'])
    ],
    cards: [
      ['Pourquoi dit-on que l’Afrique est le berceau de l’humanité ?', 'Parce que les plus anciens fossiles d’hominidés et d’Homo sapiens y ont été découverts.'],
      ['Quelle est la principale différence de mode de vie entre Paléolithique et Néolithique ?', 'Au Paléolithique l’homme est chasseur-cueilleur nomade ; au Néolithique il devient agriculteur-éleveur sédentaire.'],
      ['Qu’est-ce que l’art pariétal ?', 'Les peintures et gravures réalisées sur les parois des grottes préhistoriques (Chauvet, Lascaux).'],
      ['Qu’a permis la maîtrise du feu vers −400 000 ans ?', 'De cuire les aliments, de se chauffer, d’éclairer la nuit et d’éloigner les prédateurs.'],
      ['Où se situe le Croissant fertile ?', 'Au Proche-Orient, entre le Nil, le Tigre et l’Euphrate.']
    ],
    exam: {
      title: 'Évaluation H1 : La longue histoire de l’humanité', mins: 50,
      parts: [
        ['Repères chronologiques', 'Se repérer dans la Préhistoire', 5, 'Place sur une frise les repères suivants : apparition d’Homo sapiens (−300 000), maîtrise du feu (−400 000), début du Néolithique (−10 000), peintures de Lascaux (−18 000).', 'Frise ordonnée chronologiquement avec respect de l’échelle de temps et de l’ère avant notre ère.'],
        ['Le Paléolithique et l’art', 'Analyser un document pariétal', 5, 'Décris la fresque des chevaux de la grotte Chauvet : quels animaux sont représentés ? Quels pigments et techniques les artistes ont-ils utilisés ?', 'Représentation de chevaux, rhinocéros, lions avec du charbon de bois et de l’ocre ; utilisation du relief de la paroi pour donner du volume et estompe au doigt.'],
        ['La révolution néolithique', 'Expliquer le changement de mode de vie', 5, 'Explique pourquoi le passage du nomadisme à la sédentarité a totalement transformé la vie des êtres humains (cite au moins trois changements majeurs).', '1. Agriculture et élevage garantissant une alimentation stockable ; 2. Construction de maisons et premiers villages durables ; 3. Nouvelles techniques (poterie, tissage, haches polies pour défricher).'],
        ['Vocabulaire historique', 'Définir les notions clés', 5, 'Définis précisément les mots suivants : nomade, sédentaire, art pariétal, hominidé.', 'Définitions complètes et rigoureuses conformes au cours.']
      ],
      rubric: [['Exactitude de la frise chronologique', 5], ['Qualité de la description artistique', 5], ['Compréhension des causes et conséquences du Néolithique', 5], ['Précision du vocabulaire historique', 5]]
    }
  });

  /* ======================================================================== H2 */
  B.add({
    id: 'H2', disc: 'hg', tri: [1], weeks: '3 semaines', skills: ['6e.hg.hist-recits-fondateurs'],
    title: 'Premiers États, premières écritures en Orient ancien',
    comp: 'Comprendre la naissance des premiers États organisés et l’invention de l’écriture en Mésopotamie et en Égypte au IIIe millénaire avant J.-C.',
    enjeu: 'Comprendre pourquoi l’écriture est née des besoins d’administration des récoltes et du pouvoir des rois et des dieux.',
    eval: 'Contrôle sur la carte du Croissant fertile, les écritures (cunéiforme, hiéroglyphes) et le rôle du pharaon.',
    pre: 'Notion de sédentarité et de village néolithique (H1).',
    voc: 'cité-État, pharaon, écriture cunéiforme, hiéroglyphes, scribe, papyrus, argile, ziggourat, polythéiste',
    allo: 'Tableau comparatif illustré des tablettes cunéiformes et des rouleaux de papyrus égyptiens.',
    mat: 'Argile à modeler pour tester les calames cunéiformes, photos de bas-reliefs égyptiens et mésopotamiens.',
    competences: [
      ['Situer dans l’espace et le temps', 'Placer la Mésopotamie (Tigre, Euphrate) et l’Égypte (Nil) vers 3 500 avant J.-C.'],
      ['Expliquer la naissance de l’écriture', 'Démontrer le passage des pictogrammes comptables aux écritures cunéiformes et hiéroglyphiques.'],
      ['Décrire le pouvoir royal', 'Analyser le rôle du roi ou du pharaon (chef politique, guerrier et religieux).'],
      ['Comprendre la religion polythéiste', 'Identifier les croyances aux nombreux dieux et la vie après la mort.']
    ],
    notions: ['Les premières cités-États mésopotamiennes', 'Le royaume d’Égypte unifié par Pharaon', 'L’écriture cunéiforme et les hiéroglyphes', 'Le rôle des scribes'],
    seances: [
      z(1, 'Les premières cités-États de Mésopotamie', 55,
        ['Situer la Mésopotamie entre le Tigre et l’Euphrate.', 'Découvrir l’organisation d’une cité-État indépendante (Uruk, Ur) avec son roi, ses remparts et son temple.'],
        'Carte de Mésopotamie, reconstitution de la cité d’Uruk au IIIe millénaire av. J.-C.',
        [['Localisation', 10, 'Que signifie « Mésopotamie » en grec ? Le pays « entre les fleuves » (le Tigre et l’Euphrate).'], ['Analyse de plan', 20, 'Plan de la cité d’Ur : le palais royal, la ziggourat (temple élevé), les remparts et les campagnes environnantes.'], ['Le roi', 15, 'Le roi gouverne au nom des dieux, protège le peuple et organise l’irrigation.'], ['Trace', 10, 'Définition d’une cité-État et schéma de la cité.']],
        ['Plan d’Ur simplifié avec légende en couleur (palais, temple, maisons, remparts).', 'Expliquer pourquoi les canaux d’irrigation étaient vitaux dans cette région sèche.'],
        'Critère : définition exacte d’une cité-État (un territoire gouverné par une seule ville).', 'Fiche de cours « Les cités-États de Mésopotamie ».',
        'Au IIIe millénaire av. J.-C., les premières cités-États naissent en Mésopotamie : chaque cité est un petit État indépendant dirigé par un roi et protégé par un dieu protecteur.',
        [D('Une **cité-État** est un petit État indépendant composé d’une ville fortifiée et des campagnes fertiles qui l’entourent.', 'Cité-État'),
          D('Une **ziggourat** est une tour à étages en briques consacrée à la divinité protectrice de la cité en Mésopotamie.', 'Ziggourat')],
        [Q('Entre quels grands fleuves la Mésopotamie se situe-t-elle ?', ['Le Rhin et le Danube', 'Le Tigre et l’Euphrate', 'Le Nil et la Seine', 'L’Amazone et le Mississippi'], 1, 'Ces deux fleuves assuraient la fertilité par l’irrigation.'),
          Q('Comment s’appelle la tour religieuse à étages des cités mésopotamiennes ?', ['Une pyramide', 'Une ziggourat', 'Un obélisque', 'Un phare'], 1, 'La ziggourat servait de lien entre le ciel des dieux et la terre.')],
        [['Polythéiste', 'Qui croit en plusieurs dieux (par opposition à monothéiste).']]),
      z(2, 'L’invention de l’écriture : des pictogrammes aux alphabets', 55,
        ['Comprendre pourquoi l’écriture a été inventée vers 3 300 avant J.-C. (compter les récoltes, fixer les lois, transmettre le savoir).', 'Distinguer écriture cunéiforme sur argile et hiéroglyphes égyptiens.'],
        'Tablettes d’argile avec écriture cunéiforme, calames de roseau taillé, papyrus de scribe.',
        [['Situation', 10, 'Comment se rappeler de la quantité de sacs de grains dans les greniers du roi sans rien oublier ? Besoin d’une trace écrite !'], ['Évolution', 20, 'Du dessin simplifié (pictogramme) aux signes en forme de clous (cunéiforme) imprimés dans l’argile fraîche.'], ['Les hiéroglyphes', 15, 'En Égypte, les « lettres sacrées » peintes ou sculptées sur les temples et papyrus.'], ['Trace', 10, 'Tableau comparatif des deux écritures de l’Orient ancien.']],
        ['Atelier d’écriture de quelques signes cunéiformes dans de la pâte à modeler.', 'Expliquer le pouvoir considérable des scribes, les seuls à savoir lire et écrire.'],
        'Critère : identification des supports (argile vs papyrus) et de l’utilité administrative de l’écrit.', 'Tableau des premières écritures.',
        'L’écriture naît vers 3 300 avant J.-C. en Mésopotamie pour compter les richesses des rois et des temples, avant de permettre de graver les premières lois et les grands mythes.',
        [T(['Écriture', 'Région', 'Support d’écriture', 'Instrument'], [['Cunéiforme (« en forme de clou »)', 'Mésopotamie', 'Tablette d’argile fraîche séchée au soleil', 'Calame (tige de roseau biseautée)'], ['Hiéroglyphes (« écriture sacrée »)', 'Égypte', 'Papyrus, murs des tombeaux et temples', 'Pinceau ou burin pour sculpter la pierre']], 'Les deux écritures du IIIe millénaire av. J.-C.')],
        [Q('Vers quelle date approximative l’écriture a-t-elle été inventée ?', ['Vers 10 000 avant J.-C.', 'Vers 3 300 avant J.-C.', 'En l’an 1 000 après J.-C.', 'Au siècle dernier'], 1, 'Vers la fin du IVe millénaire avant notre ère en Mésopotamie.'),
          Q('Comment s’appelait le spécialiste qui maîtrisait la lecture et l’écriture dans l’Antiquité ?', ['Le soldat', 'Le scribe', 'L’architecte', 'L’esclave'], 1, 'Les scribes formaient une élite administrative respectée.')],
        [['Cunéiforme', 'Écriture mésopotamienne constituée de signes en forme de coins ou de clous.']]),
      z(3, 'L’Égypte des pharaons : un royaume uni par le Nil', 55,
        ['Découvrir le rôle du fleuve Nil dans la vie de l’Égypte antique (le limon fertilisant).', 'Comprendre le statut divin du pharaon, maître des deux terres, et la construction des pyramides.'],
        'Fresques funéraires égyptiennes, photos des pyramides de Gizeh, statues de Ramsès II.',
        [['Le Nil nourricier', 10, 'Hérodote disait : « L’Égypte est un don du Nil ». Les crues annuelles déposent le limon noir fertilisant.'], ['Le Pharaon', 20, 'Considéré comme le fils des dieux (Rê/Horus), garant de l’ordre du monde (Maât), chef des armées et bâtisseur.'], ['Les pyramides', 15, 'Tombeaux monumentaux destinés à assurer le passage du pharaon dans l’au-delà éternel.'], ['Trace', 10, 'Fiche de synthèse sur l’Égypte des pharaons.']],
        ['Schéma légendé des insignes de pharaon (le némès, la barbe postiche, le sceptre et le fouet).', 'Décrire les étapes de la momification pour préserver le corps.'],
        'Critère : compréhension du lien entre pouvoir politique et croyance religieuse en Égypte.', 'Fiche de cours sur Pharaon et les dieux.',
        'En Égypte, le pharaon règne sur un puissant État unifié le long du Nil ; roi-dieu, il assure la prospérité du royaume et fait édifier de gigantesques pyramides pour son repos éternel.',
        [K(['Le Nil irrigue la bande fertile entre deux déserts arides.', 'Le pharaon porte la double couronne (le pschent), symbole de l’union de la Haute et de la Basse-Égypte.', 'Les Égyptiens sont polythéistes et croient au jugement de l’âme (la pesée du cœur) pour accéder au royaume d’Osiris.'])],
        [Q('Quel fleuve indispensable traverse toute l’Égypte antique ?', ['Le Tigre', 'Le Nil', 'L’Euphrate', 'Le Jourdain'], 1, 'Le Nil est la source unique d’eau et de fertilité du pays.'),
          Q('Pourquoi les pharaons faisaient-ils construire des pyramides géantes ?', ['Pour stocker du blé', 'Pour servir de tombeaux royaux monumentaux et assurer leur vie éternelle', 'Pour observer les étoiles', 'Pour faire du sport'], 1, 'Les pyramides comme Kheops étaient les tombeaux des rois divins.')],
        [['Scribe', 'Fonctionnaire de l’Antiquité chargé de rédiger les documents administratifs, légaux et religieux.']])
    ],
    ex: [
      X('Sur quel support écrivait-on l’écriture cunéiforme en Mésopotamie ?', 'sur des tablettes d’argile fraîche', 'Pense à la matière façonnable avec un calame.', 'Sur des tablettes d’argile fraîche (séchées ensuite au soleil).', ['sur du papier de bois', 'sur des tablettes d’argile fraîche', 'sur des feuilles de palmier', 'sur des vitres']),
      X('Comment se nomme le roi d’Égypte considéré comme un dieu vivant ?', 'le pharaon', 'Souverain portant la double couronne.', 'Le pharaon.', ['l’empereur', 'le pharaon', 'le consul', 'le sultan']),
      X('Quel nom donne-t-on au dépôt fertile noir laissé par les crues du Nil ?', 'le limon', 'Matière très riche en nutriments minéraux.', 'Le limon.', ['le sable', 'le limon', 'le calcaire', 'le basalte'])
    ],
    cards: [
      ['Quand et où est née la première écriture de l’histoire ?', 'Vers 3 300 avant J.-C. en Mésopotamie (Croissant fertile).'],
      ['Qu’est-ce qu’une cité-État ?', 'Un petit territoire indépendant formé d’une ville fortifiée et de ses campagnes environnantes.'],
      ['Pourquoi les humains ont-ils inventé l’écriture ?', 'Pour compter et gérer les récoltes, enregistrer les lois et prélever les impôts.'],
      ['Qu’est-ce qu’un scribe ?', 'Une personne instruite sachant lire, écrire et compter dans l’Antiquité.'],
      ['Que symbolise la double couronne du pharaon (le pschent) ?', 'L’union de la Haute et de la Basse-Égypte sous un seul pouvoir souverain.']
    ],
    exam: {
      title: 'Évaluation H2 : Premiers États et premières écritures', mins: 50,
      parts: [
        ['Carte et repères géographiques', 'Localiser l’Orient ancien', 5, 'Sur la carte du Croissant fertile, replace le Nil, le Tigre, l’Euphrate, la mer Méditerranée, l’Égypte et la Mésopotamie.', 'Carte légendée sans erreur de placement des trois grands fleuves et des deux civilisations.'],
        ['L’invention de l’écriture', 'Comparer cunéiforme et hiéroglyphes', 5, 'Remplis le tableau comparatif entre l’écriture cunéiforme et les hiéroglyphes (région, support, instrument et utilisation principale).', 'Tableau complet : Mésopotamie/Égypte, tablette d’argile/papyrus-pierre, calame/pinceau-burin, comptabilité et lois/religion et État.'],
        ['Le rôle du pharaon en Égypte', 'Analyser le pouvoir royal', 5, 'À partir d’une statue ou fresque de Pharaon, décris ses insignes de pouvoir et explique en quoi il est un roi-dieu pour les Égyptiens.', 'Reconnaissance de la barbe postiche, du némès, du fouet et sceptre ; explication de son statut de fils d’Horus garantissant l’ordre divin Maât et les crues du Nil.'],
        ['Vocabulaire de l’Orient ancien', 'Maîtriser les notions historiques', 5, 'Définis avec précision : cité-État, ziggourat, scribe, polythéisme.', 'Définitions complètes et rigoureuses conformes au cours.']
      ],
      rubric: [['Précision de la localisation cartographique', 5], ['Rigueur du comparatif des écritures', 5], ['Explication claire du pouvoir pharaonique', 5], ['Maîtrise du lexique historique', 5]]
    }
  });

  /* ======================================================================== H3 */
  B.add({
    id: 'H3', disc: 'hg', tri: [2], weeks: '4 semaines', skills: ['6e.hg.hist-recits-fondateurs', '6e.hg.hist-empire-romain'],
    title: 'Le monde des cités grecques et l’Empire romain',
    comp: 'Comprendre l’univers des cités grecques unies par une culture commune (mythes d’Homère, sanctuaires panhelléniques) et divisées politiquement ; analyser la démocratie athénienne ; comprendre l’expansion de Rome et la paix romaine.',
    enjeu: 'Découvrir les racines antiques de notre démocratie politique et de notre patrimoine culturel et juridique méditerranéen.',
    eval: 'Contrôle sur la démocratie athénienne (citoyenneté), les jeux olympiques antiques et la romanisation de l’Empire.',
    pre: 'Notion de cité-État et de polythéisme (H2).',
    voc: 'cité, citoyen, démocratie, ecclésia, ostracisme, panhellénique, sanctuaire, agora, empire, romanisation, pax romana',
    allo: 'Schémas illustrés des institutions athéniennes, cartes de l’Empire romain autour de la Méditerranée.',
    mat: 'Reconstitutions du Parthénon d’Athènes, plans du sanctuaire d’Olympie, maquettes d’amphithéâtres et aqueducs romains.',
    competences: [
      ['Caractériser le monde grec', 'Expliquer ce qui unit les Grecs (langue, dieux, Iliade et Odyssée) malgré leurs rivalités.'],
      ['Expliquer le fonctionnement de la démocratie athénienne', 'Identifier qui vote à l’Ecclésia et les exclus de la citoyenneté (femmes, métèques, esclaves).'],
      ['Décrire un sanctuaire panhellénique', 'Expliquer le déroulement et la signification religieuse des Jeux olympiques antiques.'],
      ['Comprendre la romanisation', 'Montrer comment les peuples conquis adoptent la langue latine, les thermes, le droit et les monuments romains.']
    ],
    notions: ['L’unité culturelle du monde grec', 'La démocratie à Athènes au Ve siècle av. J.-C.', 'Les Jeux olympiques d’Olympie', 'L’Empire romain et la romanisation'],
    seances: [
      z(1, 'Ce qui unit les Grecs : dieux, mythes et sanctuaires', 55,
        ['Comprendre que les Grecs sont divisés en cités rivales mais partagent une même langue, les poèmes d’Homère et les mêmes dieux.', 'Découvrir les sanctuaires panhelléniques comme Olympie ou Delphes.'],
        'Carte de la Grèce antique et des colonies en Méditerranée, extraits de l’Iliade.',
        [['Questionnement', 10, 'Athènes et Sparte se faisaient la guerre, alors pourquoi disait-on qu’ils étaient tous « Grecs » (Hellènes) ?'], ['Étude des liens', 20, 'La langue commune, la croyance aux 12 dieux de l’Olympe, les héros d’Homère connus de tous.'], ['Les Jeux d’Olympie', 15, 'Tous les 4 ans, la trêve sacrée : des athlètes de toutes les cités s’affrontent en l’honneur de Zeus.'], ['Trace', 10, 'Fiche de synthèse « L’identité commune des Grecs ».']],
        ['Carte des sanctuaires panhelléniques avec vignettes des épreuves olympiques (course, lutte, char).', 'Raconter la vie d’un athlète couronné d’olivier.'],
        'Critère : distinction claire entre division politique et unité culturelle.', 'Fiche de cours sur le monde grec.',
        'Bien que divisés en centaines de cités indépendantes et souvent rivales, les Grecs ont conscience d’appartenir à un même peuple par leur langue, leurs mythes et leurs sanctuaires communs.',
        [D('Un **sanctuaire panhellénique** (du grec *pan*, tout, et *Hellên*, grec) est un lieu sacré commun à toutes les cités grecques.', 'Sanctuaire panhellénique'),
          K(['Les poèmes d’Homère (l’Iliade et l’Odyssée) étaient appris par cœur par tous les écoliers grecs.', 'La trêve sacrée olympique arrêtait toutes les guerres pendant les Jeux.'])],
        [Q('Qu’est-ce qui unissait profondément tous les Grecs de l’Antiquité ?', ['Un même roi tout-puissant', 'Une même langue, les mythes d’Homère et la religion polythéiste', 'Une même monnaie unique', 'Une armée commune'], 1, 'Ils partageaient la culture hellénique.'),
          Q('En l’honneur de quel dieu les Jeux olympiques antiques étaient-ils célébrés à Olympie ?', ['Apollon', 'Zeus', 'Poséidon', 'Athéna'], 1, 'Zeus était le roi des dieux de l’Olympe.')],
        [['Panhellénique', 'Qui concerne l’ensemble des cités et des peuples grecs.']]),
      z(2, 'Athènes au Ve siècle av. J.-C. : inventer la démocratie', 55,
        ['Comprendre les principes de la démocratie athénienne : vote des lois à l’Ecclésia par les citoyens.', 'Identifier les limites de la citoyenneté athénienne (exclusion des femmes, métèques et esclaves).'],
        'Reconstitution de la colline de la Pnyx, jetons de vote en bronze, clepsydre.',
        [['Observation', 10, 'Que signifie « démocratie » ? Démos (le peuple) et Kratos (le pouvoir).'], ['Le fonctionnement', 20, 'Les citoyens débattent et votent à main levée les lois, la paix et la guerre sur la Pnyx.'], ['Qui est citoyen ?', 15, 'Seuls les hommes libres nés de parents athéniens ayant fait leur service militaire (environ 15 % de la population !).'], ['Trace', 10, 'Schéma des institutions athéniennes et des exclus.']],
        ['Schéma circulaire de la population d’Athènes montrant la petite part des citoyens face aux exclus.', 'Expliquer le rôle de l’ostracisme (bannir un tyran potentiel).'],
        'Critère : distinction entre les droits des citoyens et la réalité des exclus.', 'Schéma de la démocratie athénienne.',
        'Athènes a inventé la première démocratie de l’histoire où les citoyens votent directement les lois ; cependant, cette citoyenneté reste un privilège très fermé.',
        [D('La **démocratie** est un régime politique dans lequel le pouvoir appartient à l’ensemble des citoyens.', 'Démocratie'),
          T(['Groupe de population', 'Statut à Athènes', 'Droits politiques'], [['Citoyens (hommes libres nés d’Athéniens)', 'Environ 40 000 personnes', 'Votent les lois, jugent, peuvent être magistrats'], ['Femmes et enfants de citoyens', 'Sous l’autorité du père ou du mari', 'Aucun droit politique, transmettent la citoyenneté'], ['Métèques (étrangers grecs)', 'Artisans et commerçants libres', 'Aucun droit politique, paient un impôt spécial'], ['Esclaves', 'Considérés comme des biens achetés', 'Aucun droit, aucune liberté, travail forcé']], 'La société athénienne au Ve siècle av. J.-C.')],
        [Q('Où les citoyens athéniens se réunissaient-ils pour débattre et voter les lois ?', ['Au stade', 'Sur la colline de la Pnyx (l’Ecclésia)', 'Dans un café', 'Au port'], 1, 'L’assemblée des citoyens s’appelait l’Ecclésia.'),
          Q('Quelle part approximative de la population totale possédait le statut de citoyen à Athènes ?', ['100 % (tout le monde)', 'Environ 15 % seulement', '50 %', '1 %'], 1, 'Les femmes, métèques et esclaves en étaient totalement exclus.')],
        [['Ecclésia', 'Assemblée de tous les citoyens athéniens réunis sur la colline de la Pnyx.']]),
      z(3, 'L’Empire romain : conquêtes, empereur et « Pax Romana »', 55,
        ['Comprendre la fondation de l’Empire romain par Auguste (27 av. J.-C.).', 'Situer l’immense empire autour de la mer Méditerranée (« Mare Nostrum ») et la paix romaine.'],
        'Carte de l’Empire romain à son apogée sous l’empereur Trajan (IIe siècle ap. J.-C.).',
        [['Localisation', 10, 'L’Empire romain entoure entièrement la mer Méditerranée, de la Bretagne (Angleterre) à l’Égypte.'], ['L’Empereur', 15, 'Auguste concentre tous les pouvoirs : chef politique, chef suprême des légions romaines, grand pontife religieux.'], ['La Pax Romana', 20, 'Pendant deux siècles, la paix favorise le commerce maritime et la sécurité des voies romaines.'], ['Trace', 10, 'Carte de l’Empire romain et définition de la Pax Romana.']],
        ['Carte à colorier avec les légions stationnées sur le Rhin et le Danube (le limes, frontière fortifiée).', 'Calculer le temps pour aller de Rome à Alexandrie grâce aux voies romaines.'],
        'Critère : compréhension que l’Empire unit des dizaines de peuples différents sous une autorité centrale.', 'Fiche de cours sur l’Empire romain.',
        'À partir du règne d’Auguste, Rome domine un immense empire autour de la Méditerranée ; la paix romaine (Pax Romana) permet un essor économique et culturel sans précédent.',
        [D('La **Pax Romana** (la paix romaine) est la longue période de prospérité et de sécurité intérieure vécue par l’Empire romain aux Ier et IIe siècles.', 'Pax Romana'),
          K(['L’empereur porte le titre d’Imperator (chef militaire) et d’Auguste (vénéré comme un dieu).', 'Le limes est la frontière fortifiée défendue par les légions contre les peuples barbares.'])],
        [Q('Qui fut le tout premier empereur de Rome en 27 avant notre ère ?', ['Jules César', 'Auguste (Octave)', 'Néron', 'Alexandre le Grand'], 1, 'Auguste, petit-neveu de Jules César, fonde le régime impérial.'),
          Q('Comment les Romains appelaient-ils la mer Méditerranée entièrement conquise ?', ['L’océan inconnu', 'Mare Nostrum (« Notre Mer »)', 'Le lac bleu', 'La mer Noire'], 1, 'Leurs provinces encerclaient complètement le bassin méditerranéen.')],
        [['Limes', 'Frontière fortifiée de l’Empire romain gardée par les soldats des légions.']]),
      z(4, 'La romanisation : vivre à la romaine dans les provinces', 55,
        ['Comprendre comment les peuples conquis (comme les Gaulois) adoptent le mode de vie romain.', 'Identifier les monuments typiques de la ville romaine : forum, thermes, arènes, aqueducs.'],
        'Photos des arènes de Nîmes, du Pont du Gard, de la Maison Carrée.',
        [['Observation', 10, 'Pourquoi trouve-t-on des théâtres et des arènes romaines à Nîmes, Arles ou Paris ?'], ['Les vecteurs de romanisation', 20, 'L’apprentissage du latin, le droit romain, les dieux gréco-romains et le confort des thermes publics.'], ['L’aqueduc', 15, 'Étude du Pont du Gard : transporter l’eau fraîche de source sur 50 km pour alimenter fontaines et bains.'], ['Trace', 10, 'Schéma d’une ville gallo-romaine et définition de la romanisation.']],
        ['Plan d’une ville romaine avec les deux axes principaux : Cardo (nord-sud) et Decumanus (est-ouest).', 'Expliquer l’octroi de la citoyenneté romaine à tous les hommes libres de l’Empire par l’édit de Caracalla (212 ap. J.-C.).'],
        'Critère : identification des monuments romains et de leur fonction sociale et d’hygiène.', 'Fiche de synthèse « La romanisation des provinces ».',
        'La romanisation est l’adoption par les peuples conquis de la langue latine, des coutumes, des lois et de l’urbanisme des Romains, faisant d’eux des Gallo-Romains.',
        [D('La **romanisation** est la diffusion de la civilisation et du mode de vie des Romains dans les provinces conquises.', 'Romanisation'),
          T(['Monument romain', 'Fonction', 'Exemple en France'], [['Aqueduc (Pont du Gard)', 'Apporter l’eau courante de source à la ville', 'Pont du Gard (Nîmes)'], ['Amphithéâtre (Arènes)', 'Combats de gladiateurs et chasses d’animaux', 'Arènes de Nîmes et d’Arles'], ['Théâtre antique', 'Pièces de comédie et tragédie', 'Théâtre antique d’Orange'], ['Thermes publics', 'Bains chauds, hygiène, sport et rencontres', 'Thermes de Cluny à Paris']], 'Les monuments romains dans les provinces')],
        [Q('À quoi servait le Pont du Gard construit par les Romains ?', ['À faire passer des trains', 'À transporter l’eau potable jusqu’à la ville de Nîmes (aqueduc)', 'À bloquer les ennemis', 'À loger l’empereur'], 1, 'C’est un aqueduc d’une remarquable précision technique.'),
          Q('Qu’appelle-t-on la « romanisation » ?', ['L’obligation de s’habiller en blanc', 'L’adoption volontaire et progressive du mode de vie et de la culture de Rome par les peuples conquis', 'La destruction de toutes les villes', 'L’apprentissage exclusif de l’équitation'], 1, 'Les élites provinciales sont fières de devenir romaines.')],
        [['Romanisation', 'Adoption du mode de vie, de la langue latine et de la culture de Rome par les populations conquises.']])
    ],
    ex: [
      X('À Athènes, quel groupe de la population avait le droit de voter à l’Ecclésia ?', 'les citoyens uniquement', 'Les hommes libres nés de père et mère athéniens.', 'Les citoyens (hommes libres).', ['tous les habitants', 'les citoyens uniquement', 'les femmes et les hommes', 'les marchands étrangers']),
      X('Quel empereur a fondé l’Empire romain en 27 avant notre ère ?', 'Auguste', 'Premier empereur romain.', 'Auguste.', ['Jules César', 'Auguste', 'Néron', 'Constantin']),
      X('Quel monument romain permettait d’amener l’eau de source jusqu’aux fontaines de la ville ?', 'l’aqueduc', 'Pense au Pont du Gard.', 'L’aqueduc.', ['le forum', 'l’aqueduc', 'l’amphithéâtre', 'le cirque'])
    ],
    cards: [
      ['Qu’est-ce qui unissait tous les Grecs malgré leurs guerres ?', 'La langue grecque, les poèmes d’Homère, la religion polythéiste et les sanctuaires panhelléniques.'],
      ['Qui était exclu de la citoyenneté dans la démocratie athénienne ?', 'Les femmes, les enfants, les métèques (étrangers) et les esclaves.'],
      ['Qu’est-ce que la Pax Romana ?', 'La longue période de paix et de sécurité intérieure assurée par l’Empire romain aux Ier et IIe siècles.'],
      ['Qu’appelle-t-on la romanisation ?', 'L’adoption par les peuples conquis de la culture, de la langue latine et du mode de vie de Rome.'],
      ['À quoi servait le forum dans une cité romaine ?', 'C’était la place publique centrale où se tenaient les affaires politiques, religieuses et commerciales.']
    ],
    exam: {
      title: 'Évaluation H3 : Monde grec et Empire romain', mins: 50,
      parts: [
        ['L’unité du monde grec', 'Expliquer la culture commune', 5, 'Explique ce qu’était un sanctuaire panhellénique comme Olympie et quel rôle jouaient les mythes d’Homère pour tous les Grecs.', 'Un sanctuaire ouvert à tous les Grecs où se déroulaient des concours sportifs et religieux sous trêve sacrée ; les poèmes d’Homère servaient de socle éducatif commun célébrant les héros et dieux partagés.'],
        ['La démocratie athénienne', 'Analyser les droits et exclusions', 5, 'Présente les institutions de la démocratie athénienne (l’Ecclésia). Montre pourquoi cette démocratie était très imparfaite et réservée à une minorité.', 'Les citoyens votent les lois sur la Pnyx ; mais les femmes, les métèques (étrangers) et les esclaves sont totalement privés de droits civiques, représentant plus de 80 % de la population totale.'],
        ['L’Empire romain et la paix romaine', 'Comprendre le gouvernement impérial', 5, 'Comment l’empereur Auguste gouverne-t-il l’immense empire ? Qu’appelle-t-on la Pax Romana ?', 'Auguste concentre les pouvoirs politique, militaire et religieux ; la Pax Romana est la période de stabilité et de prospérité commerciale protégée par les légions sur les frontières (le limes).'],
        ['La romanisation et ses traces', 'Identifier les monuments romains', 5, 'Décris deux monuments romains encore visibles en France (Gaule) et explique leur rôle dans la vie quotidienne des habitants.', 'L’aqueduc (Pont du Gard) qui amène l’eau potable aux thermes et fontaines publiques ; l’amphithéâtre (arènes de Nîmes) pour les spectacles de gladiateurs et les rassemblements de la foule.']
      ],
      rubric: [['Compréhension du monde panhellénique', 5], ['Rigueur sur la citoyenneté athénienne', 5], ['Connaissance des structures de l’Empire romain', 5], ['Précision des exemples de romanisation', 5]]
    }
  });

  /* ======================================================================== G1 */
  B.add({
    id: 'G1', disc: 'hg', tri: [2], weeks: '3 semaines', skills: ['6e.hg.geo-metropole'],
    title: 'Habiter une métropole mondiale',
    comp: 'Comprendre ce qu’est une métropole ; identifier les fonctions urbaines et comparer la vie dans une métropole d’un pays développé et d’un pays émergent.',
    enjeu: 'Comprendre le phénomène mondial d’urbanisation et les défis de transport, de logement et de ségrégation spatiale.',
    eval: 'Étude de cas comparée entre une métropole développée (Tokyo ou New York) et une métropole en développement (Mumbai ou Lagos).',
    pre: 'Les paysages urbains et ruraux de CM1-CM2.',
    voc: 'métropole, urbanisation, centre des affaires (CBD), bidonville, étalement urbain, ségrégation spatiale, transport en commun',
    allo: 'Cartes comparatives des densités urbaines, schémas bilingues du centre vers la périphérie.',
    mat: 'Photographies aériennes de New York et Mumbai, cartes de réseaux de métro, vidéos sur les mégapoles.',
    competences: [
      ['Définir une métropole', 'Identifier une grande ville qui concentre population, activités et fonctions de commandement.'],
      ['Comparer deux métropoles mondiales', 'Opposer gratte-ciels modernes et quartiers précaires auto-construits.'],
      ['Identifier les mobilités quotidiennes', 'Analyser les réseaux de transport et les embouteillages.'],
      ['Comprendre les inégalités urbaines', 'Repérer la ségrégation sociospatiale dans la ville.']
    ],
    notions: ['La métropolisation du monde', 'Centre vs Périphérie', 'Les bidonvilles et l’accès aux services essentiels', 'La ville durable et les transports doux'],
    seances: [
      z(1, 'Découvrir une métropole d’un pays développé : New York ou Tokyo', 55,
        ['Caractériser une grande métropole mondiale d’un pays riche.', 'Identifier le quartier d’affaires (CBD), les gratte-ciels et les flux de transports intenses.'],
        'Photos du quartier de Manhattan à New York, carte des lignes de métro.',
        [['Observation', 10, 'Pourquoi les immeubles de Manhattan sont-ils si hauts et étroits ? Le manque d’espace et le prix élevé du sol.'], ['Fonctions urbaines', 20, 'Fonction économique (Bourse de Wall Street), culturelle (Broadway, musées), résidentielle et commerciale.'], ['Transports', 15, 'Des millions de banlieusards qui empruntent le métro et le train tous les matins (les migrations pendulaires).'], ['Trace', 10, 'Définition d’une métropole et schéma du centre urbain.']],
        ['Schéma concentrique du centre d’affaires vers les banlieues résidentielles.', 'Calculer le temps moyen de transport quotidien d’un habitant de banlieue.'],
        'Critère : identification des fonctions de commandement de la métropole.', 'Schéma d’une métropole occidentale.',
        'Une métropole est une très grande ville qui concentre des millions d’habitants et exerce un pouvoir économique, financier et culturel sur une vaste région.',
        [D('Une **métropole** est une ville principale qui concentre de la population et des fonctions de commandement (politiques, économiques, culturelles).', 'Métropole'),
          D('Le **CBD** (Central Business District) est le quartier des affaires caractérisé par ses gratte-ciels de bureaux et de banques.', 'CBD')],
        [Q('Qu’est-ce qui caractérise visuellement le quartier d’affaires d’une grande métropole comme New York ?', ['Des champs de blé', 'Des gratte-ciels très hauts', 'Des petites maisons de pêcheurs', 'Une forêt dense'], 1, 'Les tours de bureaux forment la skyline du quartier d’affaires.'),
          Q('Que désigne l’expression « migrations pendulaires » ?', ['Le voyage des oiseaux en hiver', 'Les déplacements quotidiens domicile-travail le matin et le soir', 'Les vacances d’été', 'Le déménagement définitif'], 1, 'Ce sont les flux quotidiens rythmés comme le balancier d’une pendule.')],
        [['Urbanisation', 'Croissance des villes et augmentation du pourcentage de la population mondiale vivant en ville.']]),
      z(2, 'Vivre dans une métropole d’un pays émergent : Mumbai', 55,
        ['Découvrir les contrastes saisissants d’une mégapole indienne (Mumbai).', 'Analyser la coexistence des quartiers modernes et des immenses bidonvilles (Dharavi).'],
        'Photos aériennes de Mumbai où se côtoient immeubles luxueux et toits de tôle de Dharavi.',
        [['Constat visuel', 10, 'Observer la frontière nette entre les résidences fermées sécurisées et les ruelles du bidonville.'], ['Conditions de vie', 20, 'L’accès à l’eau potable, à l’électricité, au ramassage des ordures et aux sanitaires dans un bidonville.'], ['Activité humaine', 15, 'L’économie informelle et la solidarité : recyclage du plastique, ateliers de cuir et poterie à Dharavi.'], ['Trace', 10, 'Tableau des contrastes et inégalités sociospatiales.']],
        ['Tableau à deux colonnes : quartiers aisés vs bidonville.', 'Expliquer comment les habitants de Dharavi inventent des solutions de recyclage ingénieuses.'],
        'Critère : compréhension que la croissance trop rapide des villes crée des pénuries d’équipements.', 'Fiche d’étude de cas « Mumbai, métropole des contrastes ».',
        'Dans les métropoles des pays émergents, l’exode rural massif entraîne une croissance urbaine incontrôlée marquée par d’immenses bidonvilles dépourvus de services de base.',
        [D('Un **bidonville** est un quartier précaire construit avec des matériaux de récupération, dépourvu d’équipements publics légaux (eau, égouts).', 'Bidonville'),
          T(['Quartier aisé (Marine Drive)', 'Bidonville (Dharavi)'], [['Immeubles climatisés, tours de luxe', 'Habitations exiguës en tôles et bâches'], ['Eau courante, hôpitaux privés', 'Un point d’eau pour 100 familles, ruelles étroites'], ['Emplois de bureau, banques', 'Petits métiers informels, tri des déchets']], 'Les contrastes de Mumbai')],
        [Q('Comment s’appelle l’immense bidonville situé en plein cœur de Mumbai en Inde ?', ['Manhattan', 'Dharavi', 'Favela', 'Brooklyn'], 1, 'Dharavi compte près d’un million d’habitants sur un espace très réduit.'),
          Q('Quel problème majeur rencontrent les habitants des bidonvilles au quotidien ?', ['Le manque d’eau potable, d’égouts et d’électricité légale', 'Trop de musées gratuits', 'Des autoroutes trop larges', 'L’absence de commerces'], 0, 'Les services urbains de base font cruellement défaut.')],
        [['Ségrégation spatiale', 'Séparation nette dans l’espace urbain entre les groupes sociaux riches et pauvres.']]),
      z(3, 'Aménager la ville de demain : les défis de la ville durable', 55,
        ['Identifier les grands défis des métropoles : pollution de l’air, gestion des déchets et transports.', 'Découvrir les solutions de l’éco-quartier et des transports collectifs propres.'],
        'Exemples d’éco-quartiers (Fribourg en Allemagne, quartier Confluence à Lyon, tramways modernes).',
        [['Les problèmes', 10, 'Embouteillages monstres, nuages de pollution (smog), montagnes d’ordures ménagères.'], ['Les solutions', 20, 'Favoriser les transports en commun (tram, bus électrique, métro) et les pistes cyclables ; isoler les bâtiments.'], ['La nature en ville', 15, 'Toits végétalisés, parcs urbains pour réduire les îlots de chaleur estivaux.'], ['Trace', 10, 'Schéma de la ville durable de demain.']],
        ['Dessin d’un carrefour urbain réaménagé avec pistes cyclables et espaces verts.', 'Proposer une idée concrète pour améliorer son propre quartier.'],
        'Critère : identification d’au moins deux solutions d’aménagement écologique.', 'Schéma de la ville durable.',
        'Pour rester agréables à vivre, les métropoles doivent devenir des « villes durables » qui réduisent leur pollution, économisent l’énergie et facilitent les transports propres.',
        [K(['Développer les transports doux (marche, vélo) et les transports collectifs électriques.', 'Créer des espaces verts pour rafraîchir l’air lors des canicules urbaines.', 'Trier et recycler les déchets pour limiter l’enfouissement et l’incinération.'])],
        [Q('Qu’est-ce qu’un « éco-quartier » ?', ['Un quartier réservé aux voitures', 'Un quartier conçu pour minimiser son impact écologique et favoriser le vivre-ensemble', 'Un quartier très pollué', 'Un centre commercial géant'], 1, 'Il privilégie les énergies renouvelables et les mobilités douces.'),
          Q('Quel mode de transport est à la fois écologique et efficace pour désengorger une métropole ?', ['La voiture individuelle diesel', 'Le tramway et le métro', 'L’avion privé', 'Le camion'], 1, 'Les transports en commun transportent des milliers de passagers sans polluer l’air local.')],
        [['Ville durable', 'Ville qui répond aux besoins actuels de ses habitants sans compromettre l’avenir écologique des générations futures.']])
    ],
    ex: [
      X('Comment appelle-t-on le quartier d’affaires d’une métropole mondiale, dominé par les gratte-ciels ?', 'le CBD', 'Central Business District en anglais.', 'Le CBD (Central Business District).', ['la banlieue', 'le CBD', 'le bidonville', 'l’éco-quartier']),
      X('Quel nom donne-t-on aux quartiers d’habitations précaires faites de matériaux de récupération ?', 'un bidonville', 'Pense à Dharavi en Inde.', 'Un bidonville (ou favela au Brésil).', ['un lotissement', 'un bidonville', 'un centre historique', 'une zone industrielle']),
      X('Quelle est la tendance mondiale majeure de la population humaine depuis un siècle ?', 'l’urbanisation', 'Plus d’un humain sur deux vit désormais en ville.', 'L’urbanisation (la majorité de la population mondiale vit en ville).')
    ],
    cards: [
      ['Qu’est-ce qu’une métropole ?', 'Une grande ville qui concentre population, activités économiques et fonctions de commandement.'],
      ['Quelle proportion de la population mondiale vit aujourd’hui en ville ?', 'Plus de 55 % (plus d’un être humain sur deux).'],
      ['Qu’est-ce qu’un bidonville ?', 'Un quartier insalubre et surpeuplé construit sans autorisation avec des matériaux de récupération.'],
      ['Qu’appelle-t-on les migrations pendulaires ?', 'Les allers-retours quotidiens des habitants entre leur domicile et leur lieu de travail.'],
      ['Qu’est-ce qu’une ville durable ?', 'Une ville qui concilie qualité de vie, justice sociale et protection de l’environnement.']
    ],
    exam: {
      title: 'Évaluation G1 : Les métropoles et leurs défis', mins: 50,
      parts: [
        ['Définition et caractéristiques', 'Identifier les fonctions d’une métropole', 5, 'Donne la définition d’une métropole et cite trois fonctions de commandement qu’on y trouve obligatoirement.', 'Grande ville concentrant population et pouvoirs ; fonctions politique (ministères, ambassades), économique/financière (banques, Bourse, sièges d’entreprises), culturelle (universités, musées).'],
        ['Étude comparative', 'Comparer New York et Mumbai', 5, 'À l’aide de deux photographies (Manhattan et Dharavi), relève les contrastes majeurs de paysage, d’habitat et de conditions de vie entre ces deux quartiers.', 'Manhattan : gratte-ciels modernes, richesses, voirie et réseaux complets ; Dharavi : baraques de tôle, surpeuplement extrême, pénurie d’eau et de sanitaires, économie informelle.'],
        ['Les mobilités urbaines', 'Analyser les transports métropolitains', 5, 'Explique pourquoi les transports sont un défi colossal dans une métropole et présente deux solutions mises en place dans les villes durables.', 'L’étalement urbain sépare les lieux de travail et d’habitat, provoquant embouteillages et pollution ; solutions : développement massif du tramway/métro et création de réseaux continus de pistes cyclables sécurisées.'],
        ['Vocabulaire géographique', 'Maîtriser les notions d’urbanisme', 5, 'Définis précisément les termes suivants : urbanisation, CBD, bidonville, ségrégation spatiale.', 'Définitions complètes et rigoureuses conformes au cours.']
      ],
      rubric: [['Rigueur de la définition de métropole', 5], ['Pertinence de l’analyse comparative', 5], ['Compréhension des enjeux de transports', 5], ['Maîtrise du lexique géographique', 5]]
    }
  });

  /* ======================================================================== G2 */
  B.add({
    id: 'G2', disc: 'hg', tri: [3], weeks: '3 semaines', skills: ['6e.hg.geo-faible-densite'],
    title: 'Habiter des espaces à fortes contraintes',
    comp: 'Comprendre comment les sociétés humaines habitent et s’adaptent à des milieux naturels difficiles (froid extrême, aridité des déserts, haute altitude, forêts denses).',
    enjeu: 'Comprendre que la contrainte naturelle n’est pas un obstacle absolu et que l’ingéniosité des hommes peut la transformer en ressource.',
    eval: 'Étude de cas sur un espace à contraintes (le Groenland ou le désert du Sahara) : contraintes, adaptations et activités.',
    pre: 'Les zones climatiques mondiales de 6e (S4/G1).',
    voc: 'contrainte naturelle, aridité, froid, pente, altitude, isolement, nomadisme, oasis, tourisme, ressource',
    allo: 'Cartes mondiales des zones de faible densité avec pictogrammes des contraintes (flocon, soleil brûlant, montagne).',
    mat: 'Photographies de villages inuits sur pilotis, d’oasis sahariennes irriguées, de cultures en terrasses en Asie.',
    competences: [
      ['Identifier une contrainte naturelle', 'Reconnaître le froid, l’aridité, le relief abrupt ou la forêt dense.'],
      ['Expliquer l’adaptation des sociétés', 'Montrer comment l’habitat, les vêtements et les techniques s’ajustent au milieu.'],
      ['Comprendre la transformation en ressource', 'Montrer comment le tourisme ou l’exploitation minière valorisent ces espaces.'],
      ['Localiser les déserts humains', 'Situer les grands espaces de très faible densité sur un planisphère.']
    ],
    notions: ['Les grands types de contraintes naturelles', 'Vivre dans le froid polaire (Inuits du Groenland)', 'Vivre dans le désert chaud (Sahara)', 'De la contrainte à la ressource'],
    seances: [
      z(1, 'Les espaces à fortes contraintes : le froid et l’aridité', 55,
        ['Localiser les grands espaces froids et les déserts chauds sur le planisphère.', 'Identifier les contraintes physiques : températures extrêmes, absence d’eau douce, pergélisol.'],
        'Planisphère mondial des densités de population et des climats extrêmes.',
        [['Observation', 10, 'Pourquoi certaines régions immenses du globe comptent-elles moins de 2 habitants par km² ?'], ['Le froid polaire', 20, 'Groenland, Sibérie, Antarctique : sol gelé en profondeur (permafrost), nuit polaire, végétation rare (toundra).'], ['L’aridité chaude', 15, 'Sahara, désert d’Atacama : manque d’eau, chaleur caniculaire, sécheresse permanente.'], ['Trace', 10, 'Carte des espaces à contraintes et définitions.']],
        ['Cartes avec repères visuels des tropiques et des cercles polaires.', 'Expliquer comment les Inuits construisent des maisons sur pilotis pour ne pas faire fondre le sol gelé.'],
        'Critère : localisation des déserts chauds et froids sur la carte du monde.', 'Planisphère des espaces à contraintes.',
        'Une contrainte naturelle est un élément de la nature (relief, climat, végétation) qui rend l’installation humaine difficile et explique les très faibles densités de population.',
        [D('Une **contrainte naturelle** est un élément du milieu naturel (froid, pente, aridité) qui rend difficile l’installation et les activités humaines.', 'Contrainte naturelle'),
          T(['Espace à contrainte', 'Exemples mondiaux', 'Contraintes majeures'], [['Milieux froids et polaires', 'Groenland, Nord canadien, Sibérie', 'Températures glacières (−40 °C), sol gelé, nuit polaire'], ['Déserts chauds et arides', 'Sahara, Arabie, désert d’Atacama', 'Manque d’eau absolu, canicule, tempêtes de sable'], ['Hautes montagnes', 'Himalaya, Andes, Alpes', 'Pente abrupte, froid, manque d’oxygène, risque d’avalanche'], ['Forêts denses équatoriales', 'Amazonie, bassin du Congo', 'Humidité étouffante, végétation impénétrable, moustiques']], 'Les 4 grands types d’espaces à contraintes')],
        [Q('Qu’est-ce qui caractérise un milieu aride ?', ['Trop de neige', 'Un manque sévère et presque total d’eau douce et de précipitations', 'Une forêt trop dense', 'Des inondations constantes'], 1, 'L’aridité est le manque durable d’eau.'),
          Q('Pourquoi les maisons modernes en Arctique sont-elles souvent construites sur des pilotis en acier ?', ['Pour se cacher des ours', 'Pour éviter que la chaleur du bâtiment ne fasse fondre le sol gelé (pergélisol)', 'Pour faire joli', 'Parce qu’il n’y a pas de terre'], 1, 'Le dégel du pergélisol ferait s’enfoncer la maison.')],
        [['Pergélisol (permafrost)', 'Sol gelé en permanence dans les régions polaires et de haute montagne.']]),
      z(2, 'S’adapter pour vivre : l’oasis et la culture en terrasses', 55,
        ['Analyser comment les hommes surmontent les contraintes par des techniques traditionnelles ingénieuses.', 'Étudier l’écosystème de l’oasis et les terrasses de montagne.'],
        'Schéma en coupe d’une oasis saharienne à trois étages de végétation et photos de rizières en terrasses au Vietnam.',
        [['L’oasis saharienne', 15, 'L’eau captée dans les nappes souterraines irrigue un étagement protecteur : palmiers dattiers en haut (ombrage), arbres fruitiers au milieu, légumes et céréales au sol.'], ['La pente en montagne', 20, 'Comment cultiver sur une pente raide ? Les hommes sculptent la montagne en marches d’escalier (terrasses) retenues par des murets de pierre.'], ['Nomadisme pastoral', 10, 'Déplacer les troupeaux de chameaux ou de rennes pour trouver les pâturages rares.'], ['Trace', 10, 'Schémas légendés de l’oasis et de la terrasse.']],
        ['Schéma à colorier des 3 étages de l’oasis (palmier, grenadier, blé).', 'Expliquer pourquoi les terrasses empêchent l’érosion des terres par la pluie.'],
        'Critère : explication claire du fonctionnement de l’oasis et du rôle de l’étagement.', 'Fiche de synthèse « L’ingéniosité des sociétés traditionnelles ».',
        'Grâce à des siècles d’expérience, les sociétés traditionnelles ont su dompter les contraintes : l’oasis crée un microclimat fertile au désert et les terrasses transforment la pente en sol nourricier.',
        [E('L’oasis à trois étages', ['Étage supérieur : les hauts palmiers dattiers créent un parasol d’ombre et réduisent l’évaporation.', 'Étage intermédiaire : orangers, figuiers et grenadiers poussent à l’abri du vent brûlant.', 'Étage inférieur : céréales, menthe et légumes sont irrigués au goutte-à-goutte par des canaux (seguias).'])],
        [Q('Quel est le rôle indispensable du palmier dattier dans une oasis ?', ['Il sert d’échelle', 'Il protège les autres cultures du soleil brûlant grâce à son ombrage', 'Il apporte de la neige', 'Il chasse les animaux'], 1, 'Il crée le microclimat protecteur de l’oasis.'),
          Q('Pourquoi les paysans asiatiques construisent-ils des terrasses sur les pentes des montagnes ?', ['Pour retenir la terre, l’eau et rendre la pente cultivable', 'Pour faire des courses de vélo', 'Pour bronzer', 'Pour surveiller la plaine'], 0, 'Les murets horizontaux empêchent le ravinement du sol.')],
        [['Oasis', 'Zone de végétation isolée dans un désert rendue fertile par la présence d’eau souterraine.']]),
      z(3, 'De la contrainte à la ressource : le tourisme et les mines', 55,
        ['Comprendre comment les espaces à contraintes deviennent aujourd’hui des espaces très attractifs.', 'Analyser les stations de ski en haute montagne, le tourisme d’aventure et l’exploitation du pétrole et des minerais.'],
        'Photos des stations de ski des Alpes, mines à ciel ouvert en Sibérie ou au Chili, fermes solaires géantes dans le désert.',
        [['Débat', 10, 'La neige et le froid sont-ils toujours des contraintes ? Pour un skieur, c’est une formidable ressource de loisir !'], ['Le tourisme d’hiver', 20, 'Aménagement des vallées alpines : pistes, remontées mécaniques, hôtels qui créent des milliers d’emplois.'], ['Richesses du sous-sol', 15, 'Pétrole et gaz en Sibérie ou dans le golfe Persique, cuivre au désert d’Atacama.'], ['Trace', 10, 'Bilan sur la valorisation moderne des espaces extrêmes.']],
        ['Tableau comparatif : contrainte d’hier → ressource d’aujourd’hui.', 'Discuter des risques écologiques du tourisme de masse en montagne (bétonnage, manque d’eau).'],
        'Critère : compréhension que la technique transforme la contrainte naturelle en atout économique.', 'Fiche bilan « Quand la contrainte devient ressource ».',
        'Grâce aux progrès techniques modernes, les espaces difficiles d’accès sont aujourd’hui convoités pour leurs minerais précieux, l’énergie solaire et le tourisme de loisir.',
        [T(['Espace difficile', 'Contrainte historique', 'Ressource moderne exploitée'], [['Haute montagne alpine', 'Froid glacial, pente raide et isolement', 'Sports d’hiver (ski), randonnée, hydroélectricité'], ['Désert du Sahara', 'Chaleur écrasante et aridité', 'Pétrole, gaz naturel, fermes solaires géantes'], ['Milieu arctique / Sibérie', 'Sol gelé et blizzard', 'Gaz naturel, mines de nickel, nouvelles routes maritimes']], 'Transformer les contraintes en atouts')],
        [Q('Quelle activité économique majeure a transformé les montagnes alpines autrefois pauvres et isolées ?', ['La culture de bananes', 'Le tourisme des sports d’hiver (stations de ski)', 'L’industrie automobile', 'La pêche en mer'], 1, 'La neige est devenue « l’or blanc » de l’économie montagnarde.'),
          Q('Quelle ressource énergétique moderne peut-on installer massivement dans les déserts chauds ?', ['Des centrales à charbon', 'D’immenses fermes de panneaux solaires photovoltaïques', 'Des moulins à eau', 'Des usines de glace'], 1, 'L’ensoleillement quasi permanent est une source d’énergie propre inépuisable.')],
        [['Ressource', 'Élément naturel (eau, soleil, pétrole, paysage) valorisé et exploité par les sociétés humaines.']])
    ],
    ex: [
      X('Quel aménagement permet de cultiver sur les pentes abruptes des montagnes sans que la terre ne glisse ?', 'les terrasses', 'Pense aux marches d’escalier.', 'Les terrasses (cultures en terrasses).', ['les autoroutes', 'les terrasses', 'les barrages', 'les tunnels']),
      X('Comment appelle-t-on un sol gelé en permanence dans les zones polaires ?', 'le pergélisol', 'Ou permafrost en anglais.', 'Le pergélisol (ou permafrost).', ['l’oasis', 'le pergélisol', 'l’humus', 'le calcaire']),
      X('Laquelle de ces régions est un désert chaud d’une extrême aridité ?', 'le Sahara', 'Le plus grand désert chaud au monde.', 'Le Sahara (en Afrique du Nord).', ['la Sibérie', 'le Groenland', 'le Sahara', 'l’Himalaya'])
    ],
    cards: [
      ['Qu’est-ce qu’une contrainte naturelle ?', 'Un obstacle naturel (climat, relief, manque d’eau) qui complique la vie et les activités humaines.'],
      ['Comment les hommes ont-ils transformé la haute montagne en ressource ?', 'En développant le tourisme des sports d’hiver, la randonnée et l’hydroélectricité.'],
      ['Quel est le principe d’une oasis dans le désert ?', 'Une zone de cultures étagées (palmiers, fruitiers, légumes) permise par l’eau souterraine.'],
      ['Pourquoi les régions de grand froid ont-elles de très faibles densités de population ?', 'À cause des températures extrêmes, du sol gelé (pergélisol) et de l’absence de cultures possibles.'],
      ['Qu’est-ce que la culture en terrasses ?', 'L’aménagement des pentes en gradins horizontaux retenus par des murets de pierre pour retenir la terre et l’eau.']
    ],
    exam: {
      title: 'Évaluation G2 : Vivre dans les espaces à fortes contraintes', mins: 50,
      parts: [
        ['Localisation mondiale', 'Situer les grands espaces à contraintes', 5, 'Sur un planisphère muet, localise le Sahara, l’Himalaya, le Groenland et l’Amazonie. Indique pour chacun la contrainte naturelle majeure.', 'Localisation exacte des 4 zones avec attribution correcte de la contrainte (aridité, pente/altitude, froid polaire, forêt dense/humidité).'],
        ['Adaptation traditionnelle', 'Décrire le fonctionnement d’une oasis', 5, 'Fais un schéma ou décris en détail l’étagement des cultures dans une oasis saharienne. Pourquoi le palmier est-il indispensable ?', 'Description des 3 étages (palmiers dattiers, arbres fruitiers, cultures basses) ; le palmier fait de l’ombre, limite l’évaporation et protège du vent.'],
        ['La transformation en ressource', 'Expliquer la valorisation moderne', 5, 'Prends l’exemple d’une station de ski en haute montagne ou d’une exploitation pétrolière dans le désert : montre comment la technique transforme la contrainte en atout économique.', 'Exemple développé (ex : la neige jadis obstacle devient support des sports d’hiver générant tourisme, emplois et hôtels grâce aux remontées mécaniques).'],
        ['Vocabulaire de géographie', 'Définir les notions clés', 5, 'Définis avec précision : contrainte naturelle, pergélisol, oasis, ressource.', 'Définitions complètes et rigoureuses conformes au cours.']
      ],
      rubric: [['Précision de la carte mondiale', 5], ['Compréhension des adaptations humaines', 5], ['Analyse de la notion de ressource', 5], ['Maîtrise du vocabulaire géographique', 5]]
    }
  });

  /* ======================================================================== G3 */
  B.add({
    id: 'G3', disc: 'hg', tri: [3], weeks: '3 semaines', skills: ['6e.hg.geo-littoraux', '6e.hg.geo-monde-habite'],
    title: 'Habiter les littoraux et répartition de la population mondiale',
    comp: 'Comprendre l’attractivité des littoraux (tourisme, commerce maritime) et leurs pressions écologiques ; localiser les grands foyers de peuplement et les déserts humains sur la planète.',
    enjeu: 'Comprendre pourquoi l’humanité se concentre majoritairement au bord des mers et identifier les grands contrastes de peuplement de la Terre.',
    eval: 'Contrôle sur la carte des 3 grands foyers de peuplement mondiaux et étude d’un littoral transformé.',
    pre: 'Notion de littoral et de densité de population (CM1-CM2).',
    voc: 'littoral, littoralisation, port de commerce, conteneur, station balnéaire, tourisme de masse, foyer de peuplement, densité',
    allo: 'Planisphère des densités avec code couleur tricolore (fortement peuplé, moyennement peuplé, vide).',
    mat: 'Photos de ports géants (Shanghai, Rotterdam) et de stations balnéaires (La Grande-Motte, Cancún), planisphère des densités.',
    competences: [
      ['Comprendre la littoralisation', 'Expliquer pourquoi les hommes et les activités économiques se concentrent sur les côtes.'],
      ['Distinguer les types de littoraux', 'Différencier un littoral touristique balnéaire et un grand littoral industrialo-portuaire.'],
      ['Localiser les grands foyers de peuplement', 'Placer l’Asie du Sud, l’Asie de l’Est et l’Europe sur un planisphère.'],
      ['Identifier les facteurs de peuplement', 'Comprendre les raisons historiques, climatiques et économiques de la répartition humaine.']
    ],
    notions: ['Le phénomène de littoralisation', 'Les littoraux touristiques vs industrialo-portuaires', 'Les trois grands foyers de peuplement', 'Les déserts humains'],
    seances: [
      z(1, 'Habiter un littoral touristique ou industrialo-portuaire', 55,
        ['Caractériser les deux grandes fonctions des littoraux habités.', 'Comparer une station balnéaire vouée au tourisme et une zone industrialo-portuaire mondiale.'],
        'Photos comparatives de la station balnéaire de La Grande-Motte et du port de conteneurs de Rotterdam.',
        [['Observation', 10, 'Pourquoi plus de la moitié des habitants de la Terre vivent-ils à moins de 60 km des côtes ?'], ['Le littoral touristique', 20, 'Plages, hôtels géants, marinas, décuplement de la population l’été et bétonnage des côtes.'], ['Le littoral portuaire', 15, 'Porte-conteneurs géants, usines de raffinage, zones logistiques mondiales reliant les continents.'], ['Trace', 10, 'Tableau comparatif des deux types de littoraux.']],
        ['Croquis simple d’un littoral avec zone portuaire et front de mer balnéaire.', 'Identifier les conflits d’usage entre pêcheurs, touristes et industriels pour l’accès à la mer.'],
        'Critère : distinction nette entre tourisme balnéaire et commerce maritime.', 'Tableau des activités littorales.',
        'La littoralisation est la concentration croissante des populations et des activités économiques sur les côtes maritimes, moteurs de l’économie mondiale.',
        [D('La **littoralisation** est le processus de concentration des hommes, des villes et des activités économiques au bord de la mer.', 'Littoralisation'),
          T(['Type de littoral', 'Activités dominantes', 'Aménagements caractéristiques'], [['Littoral touristique (ex : Côte d’Azur, Cancún)', 'Baignade, nautisme, hôtellerie, restauration', 'Digue de promenade, hôtels en front de mer, marinas de plaisance'], ['Littoral industrialo-portuaire (ex : Rotterdam, Shanghai)', 'Commerce international, raffinage, logistique', 'Terminaux à conteneurs, quais géants, grues portiques, voies ferrées']], 'Deux manières d’habiter le bord de mer')],
        [Q('Que désigne le mot « conteneur » dans le commerce maritime mondial ?', ['Une poubelle de plage', 'Une grande boîte métallique standardisée pour transporter les marchandises par cargo', 'Un poisson d’élevage', 'Un phare'], 1, 'Les conteneurs ont révolutionné les échanges mondiaux.'),
          Q('Quel est le principal impact négatif du tourisme de masse sur les côtes maritimes ?', ['L’absence totale de commerces', 'La bétonisation des paysages naturels et la pollution des eaux de baignade', 'Trop de poissons dans l’eau', 'Le froid en été'], 1, 'L’urbanisation excessive fragilise les écosystèmes marins.')],
        [['Conteneur', 'Grande boîte métallique standardisée permettant de charger facilement des marchandises sur les navires, trains et camions.']]),
      z(2, 'Où sont les hommes sur la Terre ? Les grands foyers de peuplement', 55,
        ['Localiser les trois foyers majeurs de peuplement de la planète qui regroupent plus de la moitié de l’humanité.', 'Identifier les foyers secondaires.'],
        'Planisphère de la densité de population mondiale.',
        [['Lecture de carte', 10, 'Où vit l’humanité sur la Terre ? Des zones très sombres (très denses) et des zones presque blanches (vides).'], ['Les 3 foyers majeurs', 20, '1. Asie du Sud (Inde, Pakistan, Bangladesh : 1,9 milliard) ; 2. Asie de l’Est (Chine, Japon : 1,6 milliard) ; 3. Europe (750 millions).'], ['Les foyers secondaires', 15, 'Golfe de Guinée, Nord-Est américain, Sud-Est brésilien, Asie du Sud-Est.'], ['Trace', 10, 'Carte à compléter des foyers de peuplement.']],
        ['Planisphère avec contours des 3 grands foyers pré-tracés à colorier en rouge.', 'Calculer combien de personnes sur 10 vivent sur le continent asiatique (environ 6 sur 10 !).'],
        'Critère : localisation exacte sans confusion des trois grands foyers majeurs.', 'Planisphère des foyers de peuplement.',
        'La population mondiale (plus de 8 milliards d’humains) est très inégalement répartie : plus de la moitié de l’humanité vit dans trois grands foyers de peuplement.',
        [T(['Foyer de peuplement', 'Nombre d’habitants', 'Pays principaux'], [['Asie du Sud', 'Environ 1,9 milliard', 'Inde, Pakistan, Bangladesh'], ['Asie de l’Est', 'Environ 1,6 milliard', 'Chine, Japon, Corée du Sud'], ['Europe', 'Environ 750 millions', 'Allemagne, France, Royaume-Uni, Italie']], 'Les 3 foyers de peuplement majeurs de la Terre'),
          D('La **densité de population** est le nombre moyen d’habitants par kilomètre carré (hab./km²).', 'Densité de population')],
        [Q('Quel est le continent le plus peuplé de la planète, abritant près de 60 % des humains ?', ['L’Océanie', 'L’Asie', 'L’Europe', 'L’Amérique'], 1, 'L’Asie du Sud et de l’Est concentre plus de 3,5 milliards d’habitants.'),
          Q('Comment calcule-t-on la densité de population d’un pays ?', ['En multipliant la surface par deux', 'En divisant le nombre total d’habitants par la superficie en km²', 'En comptant les voitures', 'Au hasard'], 1, 'Elle s’exprime en nombre d’habitants par km².')],
        [['Foyer de peuplement', 'Région du monde qui concentre une population très nombreuse sur un espace restreint.']]),
      z(3, 'Pourquoi cette inégale répartition ? Histoire et contraintes', 55,
        ['Expliquer les facteurs de l’inégale répartition des humains sur la Terre.', 'Combiner facteurs naturels (climat tempéré, plaines fertiles) et facteurs historiques (ancienneté du peuplement, riziculture).'],
        'Cartes superposées des reliefs, des fleuves et de l’histoire de l’agriculture néolithique.',
        [['Questionnement', 10, 'Pourquoi l’Asie est-elle si peuplée depuis des millénaires ?'], ['L’agriculture irriguée', 20, 'La riziculture asiatique demande beaucoup de bras et nourrit de très nombreuses personnes sur peu d’espace.'], ['Le rôle des fleuves et des côtes', 15, 'Les vallées fluviales (Gange, Nil, Yangtsé) et les littoraux ont toujours attiré les villes et le commerce.'], ['Trace', 10, 'Schéma des causes de la répartition de la population.']],
        ['Schéma logique : Climat favorable + Plaine fertile + Fleuve = Forte concentration humaine.', 'Expliquer pourquoi les déserts et les hautes montagnes sont restés des déserts humains.'],
        'Critère : mention conjointe des raisons naturelles et des raisons historiques.', 'Fiche de synthèse « Expliquer la répartition des hommes ».',
        'L’inégale répartition des hommes s’explique par l’histoire ancienne de l’agriculture (riziculture asiatique), par le climat tempéré et par l’attrait des fleuves et des côtes maritimes.',
        [K(['Facteurs favorables : climat tempéré ou tropical humide, plaines côtières, grands fleuves navigables.', 'Facteurs répulsifs : froid polaire, aridité extrême, pente des hautes montagnes, forêts denses.', 'L’histoire compte autant que la nature : les foyers de peuplement actuels étaient déjà les plus peuplés il y a 2 000 ans !'])],
        [Q('Quelle culture agricole traditionnelle a permis de nourrir de très fortes densités humaines en Asie ?', ['La culture du maïs', 'La riziculture irriguée', 'La culture des pommes de terre', 'L’élevage de chevaux'], 1, 'Le riz permet plusieurs récoltes par an et produit beaucoup de calories.'),
          Q('Pourquoi les rives des grands fleuves comme le Gange ou le Nil sont-elles très peuplées ?', ['Pour la pêche uniquement', 'Pour l’eau douce indispensable à l’irrigation, la boisson et le transport', 'Parce qu’il n’y a pas de moustiques', 'C’est un hasard'], 1, 'L’eau douce est la condition première de la sédentarisation.')],
        [['Riziculture', 'Culture du riz, particulièrement productive lorsqu’elle est irriguée en terrasses ou en plaines inondables.']])
    ],
    ex: [
      X('Quel est le processus qui attire de plus en plus les populations et les activités économiques vers les bords de mer ?', 'la littoralisation', 'Pense au mot littoral.', 'La littoralisation.', ['l’exode rural', 'la littoralisation', 'la désertification', 'la déforestation']),
      X('Nomme les deux foyers de peuplement les plus peuplés au monde situés sur le continent asiatique.', 'l’Asie du Sud et l’Asie de l’Est', 'Inde et Chine.', 'L’Asie du Sud et l’Asie de l’Est (plus de 3,5 milliards d’habitants à eux deux).'),
      X('En quelle unité mesure-t-on la densité de population ?', 'en habitants par kilomètre carré', 'Nombre d’habitants par km².', 'En habitants par kilomètre carré (hab./km²).', ['en kilomètres', 'en habitants par kilomètre carré', 'en pourcentages', 'en mètres cubes'])
    ],
    cards: [
      ['Qu’est-ce que la littoralisation ?', 'La concentration des populations et des activités économiques sur les côtes maritimes.'],
      ['Quels sont les trois grands foyers majeurs de peuplement de la planète ?', 'L’Asie du Sud, l’Asie de l’Est et l’Europe.'],
      ['Qu’est-ce qu’une zone industrialo-portuaire ?', 'Un grand port de commerce équipé de quais pour porte-conteneurs et d’usines chimiques ou logistiques.'],
      ['Qu’est-ce que la densité de population ?', 'Le nombre moyen d’habitants vivant sur un kilomètre carré (hab./km²).'],
      ['Pourquoi l’Asie du Sud et de l’Est sont-elles si peuplées ?', 'En raison d’un peuplement historique très ancien favorisé par la riziculture irriguée très nourricière.']
    ],
    exam: {
      title: 'Évaluation G3 : Littoraux et population mondiale', mins: 50,
      parts: [
        ['Carte des foyers de peuplement', 'Localiser la population sur le planisphère', 5, 'Sur le planisphère mondial, colorie et nomme les trois grands foyers de peuplement de la planète ainsi que deux déserts humains (vides de population).', 'Planisphère complété sans erreur : Asie du Sud, Asie de l’Est, Europe ; déserts : Sahara, Groenland/Sibérie.'],
        ['Le phénomène de littoralisation', 'Analyser l’attractivité des côtes', 5, 'Explique pourquoi les hommes et les activités économiques se concentrent massivement sur les côtes maritimes depuis un siècle.', 'Commerce mondial facilité par les porte-conteneurs (ports géants), attrait du cadre de vie et climat agréable, développement massif du tourisme balnéaire.'],
        ['Étude d’un littoral transformé', 'Distinguer les aménagements', 5, 'À partir d’une photographie d’une station balnéaire ou d’un grand port, décris les aménagements réalisés par l’homme et leurs conséquences écologiques.', 'Description des digues, marinas, quais artificiels ou résidences en front de mer ; conséquences : bétonnage de la côte, recul des dunes naturelles, pollution marine.'],
        ['Vocabulaire démographique', 'Maîtriser les notions géographiques', 5, 'Définis avec précision les termes suivants : littoralisation, foyer de peuplement, densité de population, conteneur.', 'Définitions complètes et rigoureuses conformes au cours.']
      ],
      rubric: [['Précision de la carte de peuplement', 5], ['Explication des causes de la littoralisation', 5], ['Pertinence de l’analyse des aménagements', 5], ['Exactitude du vocabulaire géographique', 5]]
    }
  });

  /* ======================================================================== C1 */
  B.add({
    id: 'C1', disc: 'hg', tri: [1], weeks: '4 semaines', skills: ['6e.hg.hist-recits-fondateurs'],
    title: 'EMC : Laïcité, règles collectives et citoyenneté au collège',
    comp: 'Comprendre le rôle du règlement intérieur du collège ; s’approprier les valeurs républicaines de la laïcité ; refuser toutes les formes de discrimination et de harcèlement ; s’engager comme délégué ou éco-délégué.',
    enjeu: 'Apprendre à vivre ensemble dans le respect mutuel au sein de la communauté scolaire et devenir un citoyen éclairé.',
    eval: 'Contrôle sur la charte de la laïcité à l’école, les règles du collège et la prévention du harcèlement.',
    pre: 'Les règles de vie de l’école primaire et les symboles républicains (CM2).',
    voc: 'règlement intérieur, laïcité, égalité, discrimination, harcèlement, empathie, délégué, démocratie scolaire, neutralité',
    allo: 'Charte de la laïcité simplifiée et illustrée, affiches de sensibilisation contre le harcèlement.',
    mat: 'Le carnet de correspondance (règlement intérieur), Charte de la laïcité à l’école, bulletins de vote pour l’élection des délégués.',
    competences: [
      ['Comprendre la règle de droit au collège', 'Identifier les droits et les devoirs de l’élève dans le règlement intérieur.'],
      ['Expliquer le principe de laïcité', 'Comprendre la liberté de conscience et la neutralité de l’école publique.'],
      ['Lutter contre le harcèlement et les discriminations', 'Identifier le cyberharcèlement et savoir à qui s’adresser (numéro 3018, adultes du collège).'],
      ['Participer à la vie démocratique du collège', 'Comprendre le rôle des délégués de classe et des éco-délégués.']
    ],
    notions: ['Le règlement intérieur : droits et devoirs', 'La charte de la laïcité à l’école', 'Le respect d’autrui et le refus du harcèlement', 'L’engagement citoyen au collège'],
    seances: [
      z(1, 'Le règlement intérieur du collège : droits et devoirs', 55,
        ['Comprendre pourquoi des règles sont indispensables à la vie collective.', 'Distinguer les droits (être respecté, apprendre, s’exprimer) et les devoirs (assiduité, respect des personnes et du matériel).'],
        'Carnet de correspondance des élèves, extraits du règlement intérieur.',
        [['Débat d’entrée', 10, 'Que se passerait-il dans un collège où il n’y aurait aucune règle écrite ? (La loi du plus fort, le désordre).'], ['Étude de cas', 20, 'Analyser le carnet : pourquoi les téléphones portables sont-ils interdits pendant les cours et les récréations ? (loi de 2018 pour protéger l’attention et la convivialité).'], ['Droits et devoirs', 15, 'Tableau à deux colonnes : pour chaque droit d’un élève correspond un devoir envers les autres.'], ['Trace', 10, 'Bilan sur la règle de droit protectrice.']],
        ['Tableau pré-rempli avec étiquettes « Droit » ou « Devoir » à coller.', 'Distinguer une punition scolaire (donnée par un enseignant) et une sanction disciplinaire (prononcée par le chef d’établissement).'],
        'Critère : distinction nette entre droit protecteur et devoir civique.', 'Fiche de synthèse « Le règlement intérieur ».',
        'Le règlement intérieur n’est pas fait pour punir, mais pour protéger la sécurité de tous, garantir de bonnes conditions de travail et apprendre le respect mutuel.',
        [T(['Droits des collégiens', 'Devoirs correspondants'], [['Droit d’apprendre dans le calme', 'Devoir de respecter le cours et de ne pas bavarder'], ['Droit à la sécurité physique et morale', 'Devoir de ne jamais commettre de violence ni d’insulte'], ['Droit d’être écouté et aidé', 'Devoir d’écouter les camarades et les enseignants'], ['Droit d’utiliser les équipements du collège', 'Devoir de respecter et prendre soin du matériel commun']], 'Droits et devoirs des élèves')],
        [Q('À quoi sert principalement le règlement intérieur du collège ?', ['À empêcher les élèves d’avoir des loisirs', 'À fixer des règles communes pour garantir la sécurité et le respect de tous', 'À faire peur aux élèves', 'À remplacer les cours'], 1, 'C’est la loi commune de l’établissement.'),
          Q('Quel est le devoir fondamental d’un élève au collège ?', ['Arriver à l’heure, respecter les personnes et travailler avec sérieux', 'Jouer à la console', 'Ne jamais parler', 'Venir quand il en a envie'], 0, 'L’assiduité et le respect d’autrui sont obligatoires.')],
        [['Règlement intérieur', 'Document officiel voté par le conseil d’administration qui fixe les règles de vie dans le collège.']]),
      z(2, 'La laïcité à l’école : liberté, égalité, neutralité', 55,
        ['Comprendre le principe fondamental de la laïcité républicaine.', 'Analyser les articles clés de la Charte de la laïcité à l’école.'],
        'Affiche de la Charte de la laïcité à l’école (15 articles), affichée dans toutes les classes.',
        [['Questionnement', 10, 'La laïcité est-elle contre les religions ? Non ! Elle garantit la liberté de croire ou de ne pas croire.'], ['Étude de la Charte', 20, 'Article 3 (la laïcité garantit la liberté de conscience), Article 6 (l’école protège contre tout prosélytisme), Article 14 (neutralité des signes religieux ostensibles).'], ['Débat', 15, 'Pourquoi les enseignants et les élèves doivent-ils respecter la neutralité religieuse dans l’école publique ?'], ['Trace', 10, 'Définition de la laïcité et synthèse des 3 piliers.']],
        ['Charte de la laïcité expliquée avec des mots simples pour chaque article.', 'Trouver un slogan personnel illustrant la fraternité laïque.'],
        'Critère : compréhension que la laïcité rassemble tous les élèves sans distinction.', 'Fiche de cours « La laïcité républicaine ».',
        'La laïcité est un principe fondamental de la République française qui permet à chacun d’avoir ses convictions religieuses ou philosophiques tout en préservant l’espace commun de l’école de toute pression.',
        [D('La **laïcité** est le principe républicain qui sépare l’État et les religions, garantissant la liberté de conscience et la neutralité des services publics.', 'Laïcité'),
          K(['Liberté : chacun est libre de croire en un dieu, en plusieurs dieux ou de ne pas croire (athéisme).', 'Égalité : aucun citoyen n’est avantagé ou discriminé en raison de sa religion.', 'Fraternité : l’école publique est un lieu neutre où tous les élèves apprennent ensemble sans afficher de signe religieux ostensible.'])],
        [Q('Que garantit le principe républicain de laïcité à chaque élève ?', ['L’obligation d’avoir une religion', 'La liberté de croire ou de ne pas croire dans le respect des autres', 'L’interdiction de penser', 'L’obligation de porter un uniforme'], 1, 'La laïcité est garante de la liberté absolue de conscience.'),
          Q('Pourquoi l’école publique est-elle un lieu neutre sans signes religieux visibles ?', ['Parce qu’on n’aime pas la religion', 'Pour que tous les élèves se sentent égaux et accueillis sans distinction d’origine ou de croyance', 'Pour faire des économies', 'C’est une punition'], 1, 'La neutralité préserve la sérénité des apprentissages.')],
        [['Liberté de conscience', 'Droit fondamental pour chaque être humain de choisir librement ses croyances ou de refuser toute religion.']]),
      z(3, 'Refuser le harcèlement et les discriminations', 55,
        ['Identifier les mécanismes du harcèlement et du cyberharcèlement (répétition, isolement, rapport de force).', 'Développer l’empathie et connaître les numéros d’aide (3018, 3020) et les adultes référents du collège.'],
        'Clips vidéo de la campagne nationale « Non au harcèlement », affiches.',
        [['Définition en 3 points', 10, 'Pour qu’il y ait harcèlement : 1. Violence verbale, physique ou psychologique. 2. Répétition dans le temps. 3. Volonté de nuire à une victime isolée.'], ['Le rôle des témoins', 20, 'Pourquoi les spectateurs ont-ils le pouvoir d’arrêter le harcèlement en brisant la loi du silence ?'], ['Le cyberharcèlement', 15, 'Moqueries et insultes sur les réseaux sociaux : le harcèlement continue à la maison, 24 h sur 24. C’est un délit puni par la loi.'], ['Trace', 10, 'Numéros d’urgence (3018) et démarches de signalement.']],
        ['Schéma triangulaire : auteur / cible (victime) / témoins actifs ou passifs.', 'Rédiger une phrase pour soutenir un camarade mis à l’écart à la récréation.'],
        'Critère : connaissance du numéro 3018 et des personnes ressources dans l’établissement (CPE, infirmière, professeur principal).', 'Fiche réflexe « Stop au harcèlement ».',
        'Le harcèlement est une violence répétée qui blesse profondément ; ne pas intervenir ou rire fait de nous des complices. Il faut toujours en parler à un adulte de confiance.',
        [W('Le harcèlement scolaire et le cyberharcèlement sont des délits punis par la loi (amendes et peines de prison pour les auteurs) !'),
          K(['Victime ou témoin ? Un seul réflexe : composer le numéro d’aide gratuit et confidentiel 3018 (ou 3020).', 'Au collège, parlez-en immédiatement à un adulte : CPE, infirmière scolaire, professeur principal, surveillants ou chef d’établissement.'])],
        [Q('Quels sont les trois critères qui définissent le harcèlement scolaire ?', ['Une dispute ponctuelle entre amis', 'Une violence, la répétition dans le temps et l’isolement de la victime', 'Une mauvaise note', 'Un retard en cours'], 1, 'La répétition de la violence contre une personne vulnérable crée le harcèlement.'),
          Q('Quel est le numéro vert gratuit pour signaler une situation de harcèlement ou de cyberharcèlement ?', ['Le 15', 'Le 18', 'Le 3018 (ou 3020)', 'Le 112'], 2, 'C’est le numéro d’écoute national gratuit et anonyme.')],
        [['Cyberharcèlement', 'Harcèlement commis en ligne via les réseaux sociaux, messageries instantanées ou jeux vidéo.']])
    ],
    ex: [
      X('Quel principe républicain garantit la liberté de croire ou de ne pas croire dans le respect de tous ?', 'la laïcité', 'Principe fondamental de la République française.', 'La laïcité.', ['la monarchie', 'la laïcité', 'la censure', 'l’autonomie']),
      X('Que doit faire un élève témoin d’une situation de harcèlement dans la cour de récréation ?', 'prévenir immédiatement un adulte du collège', 'Rompre la loi du silence est le premier devoir.', 'Prévenir immédiatement un adulte du collège (CPE, enseignant, surveillant).', ['filmer avec son téléphone', 'prévenir immédiatement un adulte du collège', 'encourager les moqueries', 'ne rien faire']),
      X('Quel est le numéro national gratuit d’aide contre le harcèlement et les violences numériques ?', 'le 3018', 'Numéro court d’urgence.', 'Le 3018 (ou 3020).', ['le 17', 'le 3018', 'le 15', 'le 114'])
    ],
    cards: [
      ['Qu’est-ce que le règlement intérieur d’un collège ?', 'L’ensemble des droits et des devoirs qui régissent la vie collective pour la sécurité et le respect de tous.'],
      ['Qu’est-ce que la laïcité à l’école ?', 'Un principe qui garantit la liberté de conscience et la neutralité religieuse de l’école publique.'],
      ['Quelles sont les trois caractéristiques du harcèlement scolaire ?', 'La violence (verbale, physique, psychologique), la répétition et l’isolement de la victime.'],
      ['Que permet le statut de délégué de classe ?', 'De représenter ses camarades lors des conseils de classe et de dialoguer avec les adultes du collège.'],
      ['Quel est le numéro d’appel gratuit contre le cyberharcèlement ?', 'Le 3018.']
    ],
    exam: {
      title: 'Évaluation C1 : Laïcité, règles et citoyenneté', mins: 50,
      parts: [
        ['Le règlement intérieur', 'Distinguer droits et devoirs', 5, 'Cite deux droits et deux devoirs fondamentaux d’un collégien inscrits au règlement intérieur. Explique pourquoi les devoirs sont nécessaires.', 'Droits : droit d’apprendre dans le calme, d’être respecté et protégé ; Devoirs : assiduité, ponctualité, respect du matériel et refus de toute violence. Les devoirs permettent à chacun d’exercer ses droits en toute sécurité.'],
        ['La Charte de la laïcité', 'Expliquer les principes laïques', 5, 'Explique pourquoi la laïcité n’interdit pas d’avoir une religion, mais pourquoi l’école publique doit rester neutre (cite un article de la Charte).', 'La laïcité garantit la liberté de conscience de chacun (chacun croit ou ne croit pas) ; la neutralité de l’école (art. 14) permet d’accueillir tous les élèves à égalité sans distinction ni prosélytisme.'],
        ['Lutte contre le harcèlement', 'Identifier et réagir face au harcèlement', 5, 'Un camarade reçoit tous les soirs des messages d’insultes sur un groupe de messagerie de classe. De quoi s’agit-il ? Quels conseils lui donnes-tu et à qui t’adresser ?', 'Il s’agit de cyberharcèlement (délit pénal). Conseils : ne pas répondre, faire des captures d’écran des preuves, bloquer les auteurs, appeler le 3018 et alerter immédiatement la CPE ou l’infirmière du collège.'],
        ['Citoyenneté et engagement', 'Comprendre le rôle des délégués', 5, 'Présente les missions des délégués de classe au collège (préparation du conseil de classe, représentation, écoute des camarades).', 'Le délégué recueille les avis de la classe, participe au conseil de classe pour défendre l’intérêt des élèves, sert de médiateur avec l’équipe pédagogique et participe à la démocratie scolaire.']
      ],
      rubric: [['Clarté de la distinction droits/devoirs', 5], ['Compréhension des valeurs de la laïcité', 5], ['Pertinence de la réaction face au harcèlement', 5], ['Connaissance du rôle des délégués', 5]]
    }
  });

})(typeof window !== 'undefined' ? window : globalThis);
