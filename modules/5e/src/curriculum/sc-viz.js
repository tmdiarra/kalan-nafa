/* 5e physique-chimie, SVT et technologie : une illustration interactive accessible et deux défis ludiques pour chacune des
   42 séances. Loaded after sc.js. Widgets come from the CM2 science pack (modules/cm2/src/viz-sc.js) and viz.js. */
(function (root) {
  'use strict';
  var C = root.KN_CURRICULUM;
  var HELP = {
    water: 'on chauffe minute par minute avec un gros bouton ; l’état de l’eau est dit en mots et montré par une image ; la courbe se trace toute seule.',
    massbal: 'la balance affiche la masse avant et après : on voit que rien ne se perd, sans calcul.',
    separate: 'on peut essayer toutes les techniques sans risque ; chaque essai est expliqué en une phrase.',
    sort: 'un élément à la fois, deux à quatre choix seulement, et l’explication s’affiche après chaque réponse.',
    seq: 'une étape à la fois, avec une image, un titre court et une phrase ; on peut revenir en arrière et écouter.',
    eprouvette: 'le niveau de l’eau monte vraiment ; la soustraction est écrite pour l’élève.',
    circuit: 'on manipule le circuit sans danger ; la lampe s’allume ou non, et la phrase explique pourquoi.',
    chain: 'l’élève construit la chaîne en touchant les images ; chaque flèche fausse est expliquée.',
    key: 'une seule question oui / non à la fois ; le chemin suivi reste écrit.',
    layers: 'une couche à la fois, avec une comparaison concrète.',
    plate: 'les familles d’aliments sont comptées pour l’élève ; ce qui manque est écrit.',
    heart: 'le cœur bat à l’écran au rythme choisi ; le trajet du sang se suit étape par étape.',
    day: 'la journée est dessinée comme une barre de 24 h ; chaque repère santé est écrit en clair.',
    chart: 'les barres se lisent en nombres et la moyenne est tracée : pas de calcul de tête.',
    greenhouse: 'trois situations seulement, avec la température annoncée en mots ; modèle simplifié et dit comme tel.',
    timeline: 'une échelle familière (une journée de 24 h) rend les durées immenses compréhensibles.',
    robotsense: 'le robot avance une étape à la fois ; le capteur et le programme sont affichés en même temps.',
    cond: 'le chemin suivi par le programme s’allume en couleur.'
  };
  function find(code) {
    for (var i = 0; i < C.sequences.length; i++) for (var j = 0; j < C.sequences[i].chapters.length; j++) if (C.sequences[i].chapters[j].code === code) return C.sequences[i].chapters[j];
    throw new Error('sc-viz 5e: séance inconnue ' + code);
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

  /* ---------------------------------------------------------------- P1 Laboratoire */
  aug('P1.1', V('sort', 'Geste sûr ou dangereux ?', { cats: ['Sûr', 'Dangereux'], items: [['Porter des lunettes de protection.', 0], ['Goûter un liquide incolore pour savoir si c’est de l’eau.', 1, 'Ne jamais goûter : même incolore, un produit peut être toxique.'], ['Attacher ses cheveux longs.', 0], ['Sentir un flacon en mettant le nez dessus.', 1, 'On rabat l’odeur avec la main.'], ['Lire l’étiquette avant d’utiliser un produit.', 0], ['Courir dans le laboratoire.', 1]] }),
    J('Le détective des étiquettes', 'Un flacon porte une flamme et une main rongée. Que dois-tu éviter ?', 'Toute flamme (inflammable) et le contact avec la peau (corrosif).'),
    J('Le bon réflexe', 'Un camarade renverse un liquide sur sa main. Que fais-tu en premier ?', 'Prévenir l’adulte immédiatement ; rincer abondamment à l’eau si l’adulte le demande.'));
  aug('P1.2', V('seq', 'Les étapes de la démarche scientifique', { stages: [['❓', 'Question', 'Le sel fait-il fondre la glace plus vite ?'], ['💡', 'Hypothèse', 'Je pense que oui, car on sale les routes en hiver.'], ['🧪', 'Protocole', 'Deux glaçons identiques : un avec du sel, un sans sel (le témoin). On ne change qu’un seul facteur.'], ['⏱️', 'Résultats', 'Le glaçon salé fond en 6 minutes, le témoin en 11 minutes.'], ['✅', 'Conclusion', 'L’hypothèse est validée : le sel accélère la fonte.']] }),
    J('Le témoin oublié', 'Mia met une plante au soleil et conclut qu’elle pousse grâce au soleil. Que lui manque-t-il ?', 'Une plante témoin identique à l’ombre, pour comparer.'),
    J('Trop de changements', 'Pour tester l’effet de l’engrais, Noé met une plante avec engrais au soleil et une sans engrais à l’ombre. Où est l’erreur ?', 'Il change deux facteurs à la fois (engrais et lumière).'));
  aug('P1.3', V('eprouvette', 'L’éprouvette et le déplacement d’eau'),
    J('La couronne du roi', 'Archimède plonge une couronne dans l’eau : le niveau monte de 50 mL à 90 mL. Quel est son volume ?', '40 mL, soit 40 cm³.'),
    J('Le bon œil', 'Pourquoi faut-il placer l’œil à hauteur du liquide pour lire l’éprouvette ?', 'Sinon on lit trop haut ou trop bas (erreur de parallaxe).'));
  aug('P1.4', V('massbal', 'La balance : peser avant et après'),
    J('La tare oubliée', 'Sans faire la tare, Sami lit 230 g pour de l’eau dans un bécher de 80 g. Quelle est la masse de l’eau ?', '150 g.'),
    J('Lourd ou volumineux ?', 'Un kilo de plumes ou un kilo de plomb : lequel est le plus lourd ?', 'Aucun : 1 kg = 1 kg. Les plumes prennent juste plus de place.'));

  /* ---------------------------------------------------------------- P2 États de la matière */
  aug('P2.1', V('sort', 'Solide, liquide ou gaz ?', { cats: ['Solide', 'Liquide', 'Gaz'], items: [['Le sable', 0, 'Un solide divisé : chaque grain a sa forme.'], ['Le miel', 1], ['L’air d’un ballon', 2], ['La farine', 0], ['Le lait', 1], ['La vapeur d’eau', 2, 'Invisible !'], ['Un glaçon', 0]] }),
    J('Le ballon mystère', 'On ne voit pas l’air. Comment prouver qu’il occupe de la place ?', 'Un verre retourné enfoncé dans l’eau ne se remplit pas : l’air prend la place.'),
    J('La surface plane', 'On penche un verre d’eau. La surface de l’eau penche-t-elle ?', 'Non : elle reste horizontale.'));
  aug('P2.2', V('sort', 'Quel changement d’état ?', { cats: ['Fusion', 'Solidification', 'Vaporisation', 'Liquéfaction'], items: [['Un glaçon fond au soleil.', 0], ['L’eau gèle au congélateur.', 1], ['Le linge sèche.', 2], ['De la buée sur un miroir.', 3, 'La vapeur devient liquide sur la surface froide.'], ['Le chocolat fond dans la bouche.', 0], ['La lave refroidit et devient roche.', 1]] }),
    J('La fumée de la bouilloire', 'La « fumée » blanche au-dessus d’une bouilloire est-elle de la vapeur ?', 'Non : la vapeur est invisible ; c’est de l’eau liquide en fines gouttes (liquéfaction).'),
    J('Le verre froid', 'Pourquoi un verre sorti du réfrigérateur se couvre-t-il de gouttes ?', 'La vapeur d’eau de l’air se liquéfie au contact du verre froid.'));
  aug('P2.3', V('water', 'Chauffer et refroidir l’eau : les paliers'),
    J('Les pâtes de Johannesburg', 'Pourquoi les pâtes cuisent-elles un peu moins vite à Johannesburg qu’à Durban ?', 'En altitude, l’eau bout vers 95 °C au lieu de 100 °C.'),
    J('Le palier', 'On chauffe de la glace à 0 °C pendant 3 minutes. Le thermomètre affiche toujours 0 °C. Le chauffage est-il en panne ?', 'Non : c’est le palier de fusion ; la chaleur sert à faire fondre la glace.'));
  aug('P2.4', V('massbal', 'La masse se conserve'),
    J('La bouteille éclatée', 'Pourquoi ne faut-il pas mettre une bouteille en verre pleine d’eau au congélateur ?', 'L’eau augmente de volume en gelant : la bouteille peut éclater.'),
    J('L’iceberg', 'Pourquoi la glace flotte-t-elle sur l’eau ?', 'À masse égale, elle prend plus de place : elle est moins dense que l’eau liquide.'));
  aug('P2.5', V('seq', 'Les particules, du solide au gaz', { stages: [['🧊', 'Solide', 'Les particules sont serrées, rangées en ordre ; elles vibrent sur place.'], ['💧', 'Liquide', 'Les particules restent serrées mais en désordre ; elles glissent les unes sur les autres.'], ['☁️', 'Gaz', 'Les particules sont très espacées et bougent dans tous les sens.'], ['💉', 'Compression', 'Dans une seringue bouchée, on rapproche les particules du gaz : c’est possible car elles sont espacées.']] }),
    J('Le parfum', 'Pourquoi sent-on un parfum ouvert à l’autre bout de la pièce ?', 'Les particules de gaz se dispersent dans tout l’espace.'),
    J('Le ballon au soleil', 'Un ballon gonflé laissé au soleil grossit. Pourquoi ?', 'Les particules d’air, chauffées, s’agitent davantage et s’écartent.'));

  /* ---------------------------------------------------------------- P3 Mélanges */
  aug('P3.1', V('sort', 'Homogène ou hétérogène ?', { cats: ['Homogène', 'Hétérogène'], items: [['Eau sucrée', 0], ['Eau + huile', 1, 'Deux couches : non miscibles.'], ['Eau boueuse', 1], ['Sirop dilué', 0], ['Jus d’orange avec pulpe', 1], ['Eau salée', 0]] }),
    J('La vinaigrette', 'Pourquoi faut-il secouer une vinaigrette avant de la servir ?', 'Huile et vinaigre ne sont pas miscibles : ils se séparent.'),
    J('Le lait', 'Le lait paraît homogène. Au microscope, on voit des gouttelettes. Alors ?', 'Il est hétérogène à l’échelle microscopique.'));
  aug('P3.2', V('massbal', 'Dissoudre du sucre'),
    J('La limite', 'On ajoute du sel dans un verre d’eau ; à partir d’un moment, le sel reste au fond. Comment appelle-t-on la solution ?', 'Une solution saturée.'),
    J('Le thé', 'Le sucre se dissout-il plus vite dans le thé chaud ou dans le thé glacé ?', 'Dans le thé chaud.'));
  aug('P3.3', V('massbal', 'La balance de la dissolution'),
    J('Le calcul', '300 g d’eau + 25 g de sel. Masse de la solution ?', '325 g.'),
    J('Le sucre disparu ?', 'Comment prouver que le sucre est encore dans l’eau sans la goûter ?', 'La masse n’a pas changé ; en faisant évaporer l’eau, on récupère le sucre.'));
  aug('P3.4', V('separate', 'Séparer un mélange'),
    J('L’eau de mer', 'Peut-on obtenir de l’eau potable à partir d’eau de mer avec un filtre à café ?', 'Non : le sel est dissous ; il faut une distillation (ou le dessalement).'),
    J('Le test', 'Le sulfate de cuivre anhydre devient bleu au contact du jus d’orange. Pourquoi ?', 'Le jus d’orange contient de l’eau.'));

  /* ---------------------------------------------------------------- P4 Circuit électrique */
  aug('P4.1', V('circuit', 'Le circuit simple et l’interrupteur', { mode: 'simple' }),
    J('La lampe de poche', 'Ta lampe de poche ne marche pas. Cite trois causes possibles.', 'Pile usée, lampe grillée, mauvais contact (circuit ouvert).'),
    J('Le circuit fermé', 'Pourquoi faut-il relier les deux bornes de la pile pour que la lampe s’allume ?', 'Le courant ne circule que dans une boucle fermée.'));
  aug('P4.2', V('circuit', 'En série ou en dérivation ?', { mode: 'serie' }),
    J('La guirlande', 'Une ampoule grillée éteint toute la guirlande. Comment sont branchées les ampoules ?', 'En série.'),
    J('La maison', 'Pourquoi peut-on éteindre la télévision sans éteindre le réfrigérateur ?', 'Les appareils sont en dérivation.'));
  aug('P4.3', V('circuit', 'Le testeur de matériaux', { mode: 'simple' }),
    J('Le crayon', 'La mine de crayon allume-t-elle la lampe du testeur ? Et le bois du crayon ?', 'La mine (graphite) oui, le bois non.'),
    J('La gaine', 'Pourquoi les fils électriques ont-ils une gaine en plastique ?', 'Le plastique est isolant : il protège des contacts.'));
  aug('P4.4', V('sort', 'Danger ou pas ?', { cats: ['Danger', 'Sans danger'], items: [['Toucher une prise avec un objet métallique.', 0, 'Le secteur (230 V) peut tuer.'], ['Faire une expérience avec une pile de 4,5 V.', 1], ['Utiliser un sèche-cheveux dans la baignoire.', 0], ['Brancher une multiprise sur une autre multiprise.', 0, 'Surcharge : risque d’incendie.'], ['Débrancher en tirant sur la prise, pas sur le fil.', 1]] }),
    J('Le court-circuit', 'Un fil relie directement les deux bornes d’une pile. Que risque-t-on ?', 'Le fil et la pile chauffent : risque de brûlure ou d’incendie.'),
    J('Le disjoncteur', 'À quoi sert le disjoncteur d’une maison ?', 'À couper le courant en cas de surcharge ou de court-circuit.'));

  /* ---------------------------------------------------------------- S1 Respiration et milieux */
  aug('S1.1', V('sort', 'Où vit-il ?', { cats: ['Ombre et humidité', 'Soleil et sécheresse'], items: [['La mousse', 0], ['Le cactus', 1], ['Le cloporte', 0, 'Il fuit la lumière.'], ['Le lézard', 1, 'Il a besoin de chaleur.'], ['La fougère', 0]] }),
    J('L’expérience des cloportes', 'Comment montrer que les cloportes préfèrent l’humidité ?', 'Une boîte avec un côté sec et un côté humide : on compte les cloportes de chaque côté après 10 minutes.'),
    J('Le jardin', 'Pourquoi ne pousse-t-il pas d’herbe sous un grand arbre ?', 'Elle manque de lumière (et d’eau).'));
  aug('S1.2', V('seq', 'Les échanges gazeux de la respiration', { stages: [['🌬️', 'Inspiration', 'L’air entre : il contient environ 21 % de dioxygène.'], ['🫁', 'Échanges', 'Le dioxygène passe dans le sang ; le dioxyde de carbone en sort.'], ['💨', 'Expiration', 'L’air rejeté contient moins de dioxygène (environ 16 %) et plus de dioxyde de carbone.'], ['🧪', 'Le test', 'Souffler dans l’eau de chaux : elle se trouble, preuve du dioxyde de carbone.']] }),
    J('L’enceinte fermée', 'On met des grillons dans un bocal fermé avec une sonde. Le dioxygène passe de 21 % à 18 %. Conclusion ?', 'Les grillons ont consommé du dioxygène : ils respirent.'),
    J('Les graines', 'Les graines en germination troublent l’eau de chaux. Que prouve-t-on ?', 'Elles rejettent du dioxyde de carbone : elles respirent.'));
  aug('S1.3', V('sort', 'Quel organe respiratoire ?', { cats: ['Poumons', 'Branchies', 'Trachées'], items: [['Le requin', 1], ['Le dauphin', 0, 'C’est un mammifère : il remonte respirer.'], ['La sauterelle', 2], ['Le têtard', 1, 'Adulte, la grenouille aura des poumons.'], ['L’humain', 0], ['La fourmi', 2]] }),
    J('Le poisson hors de l’eau', 'Pourquoi un poisson meurt-il hors de l’eau alors que l’air contient du dioxygène ?', 'Ses branchies s’affaissent et se dessèchent : elles ne peuvent plus capter le dioxygène.'),
    J('La baleine', 'Une baleine peut rester une heure sous l’eau. Respire-t-elle sous l’eau ?', 'Non : elle retient sa respiration et remonte respirer avec ses poumons.'));
  aug('S1.4', V('sort', 'Respiration ou photosynthèse ?', { cats: ['Respiration', 'Photosynthèse'], items: [['Consomme du dioxygène', 0], ['Produit du dioxygène', 1], ['A lieu jour et nuit', 0], ['A lieu seulement à la lumière', 1], ['Rejette du dioxyde de carbone', 0]] }),
    J('La plante dans la chambre', 'Une plante respire-t-elle la nuit ?', 'Oui, la respiration est permanente ; la photosynthèse s’arrête dans le noir.'),
    J('Les stomates', 'Où se trouvent surtout les stomates d’une feuille ?', 'Sur la face inférieure.'));
  aug('S1.5', V('chain', 'Qui mange qui ? Construire une chaîne alimentaire'),
    J('La rivière polluée', 'Dans une rivière, le dioxygène passe de 9 à 3 mg/L après une usine. Que deviennent les truites ?', 'Elles disparaissent : elles ont besoin de beaucoup de dioxygène.'),
    J('Les solutions', 'Propose deux actions pour protéger une rivière.', 'Traiter les eaux usées (station d’épuration) et limiter les engrais.'));

  /* ---------------------------------------------------------------- S2 Corps et effort */
  aug('S2.1', V('chart', 'Mon rythme cardiaque avant, pendant et après l’effort', { cats: [['Repos', 70], ['Effort', 150], ['+1 min', 120], ['+3 min', 85]], max: 180 }),
    J('Le pouls', 'Tu comptes 18 battements en 15 secondes. Quel est ton rythme cardiaque par minute ?', '72 battements par minute (18 × 4).'),
    J('La récupération', 'Deux élèves ont 150 battements/min après l’effort. Une minute après, l’un est à 100, l’autre à 130. Qui récupère le mieux ?', 'Celui qui est à 100.'));
  aug('S2.2', V('seq', 'Ce dont le muscle a besoin', { stages: [['🍞', 'Nutriments', 'Le glucose, issu de la digestion, arrive par le sang.'], ['🌬️', 'Dioxygène', 'Le dioxygène, pris dans les poumons, arrive aussi par le sang.'], ['💪', 'Énergie', 'Le muscle utilise glucose et dioxygène pour produire l’énergie du mouvement.'], ['💨', 'Déchets', 'Il rejette du dioxyde de carbone (et de la chaleur), emportés par le sang.']] }),
    J('Pourquoi on a chaud', 'Pourquoi a-t-on chaud et transpire-t-on pendant le sport ?', 'Les muscles produisent de la chaleur ; la transpiration rafraîchit le corps.'),
    J('Le marathonien', 'Pourquoi un marathonien mange-t-il des pâtes la veille de la course ?', 'Pour faire des réserves de glucides (énergie pour les muscles).'));
  aug('S2.3', V('heart', 'Le cœur et la circulation'),
    J('Le trajet', 'Remets dans l’ordre : poumons, cœur, organes, cœur.', 'Cœur → poumons → cœur → organes (puis retour au cœur).'),
    J('Le sang bleu ?', 'Les veines paraissent bleues sous la peau. Le sang y est-il bleu ?', 'Non : il est rouge sombre ; c’est la peau qui donne cette couleur.'));
  aug('S2.4', V('seq', 'Le voyage d’une bouchée', { stages: [['👄', 'La bouche', 'Les dents broient ; la salive commence à transformer l’amidon.'], ['⬇️', 'L’œsophage', 'Il conduit les aliments jusqu’à l’estomac.'], ['🫃', 'L’estomac', 'Il brasse les aliments avec le suc gastrique.'], ['🌀', 'L’intestin grêle', 'La digestion se termine ; les nutriments passent dans le sang (absorption).'], ['🚽', 'Le gros intestin', 'Les déchets non digérés sont éliminés.']] }),
    J('Le pain qui devient sucré', 'Pourquoi un morceau de pain mâché longtemps devient-il sucré ?', 'La salive transforme l’amidon en sucre.'),
    J('La grande surface', 'L’intestin grêle a une surface d’environ 200 m² grâce à ses replis. À quoi cela sert-il ?', 'À absorber beaucoup de nutriments rapidement.'));
  aug('S2.5', V('day', 'Ma journée en bonne santé'),
    J('Le calcul du sommeil', 'Tu te couches à 22 h 30 et te lèves à 6 h 30. Combien d’heures dors-tu ? Est-ce assez ?', '8 heures : c’est un peu juste à 12 ans (9 heures conseillées).'),
    J('Le dopage', 'Pourquoi le dopage est-il interdit dans le sport ?', 'C’est de la triche et il est dangereux pour la santé (cœur notamment).'));

  /* ---------------------------------------------------------------- S3 Paysages et risques */
  aug('S3.1', V('seq', 'De la roche au sable de la plage', { stages: [['⛰️', 'Érosion', 'La pluie, le gel et le vent usent la roche de la montagne.'], ['🌊', 'Transport', 'Les rivières emportent les particules.'], ['🏖️', 'Sédimentation', 'Les particules se déposent quand l’eau ralentit : sable, galets, boue.'], ['🪨', 'Nouvelle roche', 'Après des millions d’années, les sédiments tassés forment une roche sédimentaire.']] }),
    J('Les galets ronds', 'Pourquoi les galets d’une rivière sont-ils ronds ?', 'Ils s’usent en roulant et en se cognant pendant leur transport.'),
    J('La pente', 'Sur une pente plantée d’herbe ou une pente nue, où l’érosion est-elle la plus forte ?', 'Sur la pente nue : les racines retiennent le sol.'));
  aug('S3.2', V('sort', 'Quelle roche ?', { cats: ['Calcaire', 'Granite', 'Argile', 'Grès'], items: [['Fait des bulles avec une goutte d’acide.', 0, 'Le calcaire libère du dioxyde de carbone.'], ['Montre des cristaux de trois couleurs (quartz, mica, feldspath).', 1], ['Ne laisse pas passer l’eau et se modèle quand elle est mouillée.', 2], ['Grains de sable soudés, raye le verre.', 3], ['Contient souvent des fossiles de coquillages.', 0]] }),
    J('Le test de l’acide', 'Une goutte d’acide sur une roche fait des bulles. Quelle roche ?', 'Du calcaire.'),
    J('La roche des trottoirs', 'Quelle roche à gros cristaux visibles sert souvent pour les bordures de trottoir ?', 'Le granite.'));
  aug('S3.3', V('timeline', 'L’histoire de la Terre en 24 heures'),
    J('Le mille-feuille', 'Dans une falaise, une couche contient des fossiles de poissons, celle du dessus des fossiles de feuilles. Qu’est-ce qui a changé ?', 'Le milieu : il y avait d’abord la mer, puis la terre ferme.'),
    J('Le plus vieux', 'Dans une pile de journaux jamais rangée, où est le plus ancien ? Quel principe cela illustre-t-il ?', 'En bas : c’est le principe de superposition.'));
  aug('S3.4', V('sort', 'Aléa, enjeu ou prévention ?', { cats: ['Aléa', 'Enjeu', 'Prévention'], items: [['Une crue de rivière', 0], ['Une école au bord de la rivière', 1], ['Interdire de construire en zone inondable', 2], ['Un séisme', 0], ['Les habitants d’une ville', 1], ['Des exercices d’évacuation', 2]] }),
    J('Le désert', 'Un séisme dans un désert sans habitants est-il un risque majeur ?', 'Non : l’aléa existe mais il n’y a presque pas d’enjeux.'),
    J('Les maisons parasismiques', 'Au Japon, beaucoup de bâtiments résistent aux séismes. Est-ce une mesure de prévention ou de prévision ?', 'De prévention (construire autrement).'));

  /* ---------------------------------------------------------------- T1 Objets techniques */
  aug('T1.1', V('sort', 'Besoin ou solution ?', { cats: ['Besoin', 'Solution technique'], items: [['Se déplacer en ville', 0], ['Un vélo', 1], ['Boire de l’eau fraîche', 0], ['Une gourde isotherme', 1], ['S’éclairer la nuit', 0], ['Une lampe frontale', 1]] }),
    J('La bête à cornes', 'Complète pour un parapluie : à qui rend-il service ? Sur quoi agit-il ? Dans quel but ?', 'À l’utilisateur ; sur la pluie ; pour le protéger et rester sec.'),
    J('Deux objets, un besoin', 'Cite deux objets qui répondent au besoin « connaître l’heure ».', 'Une montre, un téléphone (ou une horloge).'));
  aug('T1.2', V('seq', 'Les fonctions de la lampe de poche', { stages: [['🔋', 'Fournir l’énergie', 'Solution : les piles.'], ['🔘', 'Commander', 'Solution : l’interrupteur ouvre ou ferme le circuit.'], ['〰️', 'Transmettre', 'Solution : lamelles métalliques et fils conducteurs.'], ['💡', 'Éclairer', 'Solution : la DEL transforme l’énergie électrique en lumière.'], ['🛡️', 'Protéger', 'Solution : le boîtier en plastique.']] }),
    J('La lampe sans pile', 'Propose une autre solution pour « fournir l’énergie » d’une lampe.', 'Une dynamo à manivelle ou un petit panneau solaire.'),
    J('Le vélo', 'Quelle solution technique assure la fonction « freiner » sur un vélo ?', 'Les freins (patins ou disques) commandés par les leviers.'));
  aug('T1.3', V('sort', 'Contrainte mesurable ?', { cats: ['Mesurable', 'Pas mesurable'], items: [['Masse inférieure à 200 g', 0], ['Il doit être joli', 1, 'Chacun a son avis.'], ['Coût de moins de 2 €', 0], ['Il doit plaire aux jeunes', 1], ['Tenir un téléphone de 8 cm de large', 0]] }),
    J('Le cahier des charges du cartable', 'Écris deux contraintes mesurables pour un cartable.', 'Masse à vide inférieure à 1 kg ; contenir un classeur A4 (21 × 29,7 cm).'),
    J('Le client', 'Qui rédige souvent le cahier des charges : le client ou le vendeur ?', 'Le client (ou le concepteur avec le client).'));
  aug('T1.4', V('sort', 'Quelle famille de matériaux ?', { cats: ['Métal', 'Organique', 'Céramique / verre'], items: [['L’aluminium d’une canette', 0], ['Le bois d’une chaise', 1], ['Le verre d’une bouteille', 2], ['Le plastique d’une règle', 1, 'Les plastiques sont des matériaux organiques (issus du pétrole).'], ['L’acier d’un vélo', 0], ['La porcelaine d’une tasse', 2]] }),
    J('Le bon choix', 'Pour un dessous-de-plat qui reçoit une casserole brûlante, quel matériau éviter ?', 'Le plastique (il fond) ; choisir le liège, la céramique ou le bois.'),
    J('Le recyclage', 'Quel matériau d’emballage se recycle presque à l’infini ?', 'Le verre (et l’aluminium).'));
  aug('T1.5', V('seq', 'Le cycle de vie d’une canette', { stages: [['⛏️', 'Extraction', 'On extrait la bauxite pour fabriquer l’aluminium.'], ['🏭', 'Fabrication', 'L’aluminium est laminé et embouti en canette.'], ['🚚', 'Transport', 'Les canettes sont remplies et livrées.'], ['🥤', 'Utilisation', 'Quelques minutes seulement !'], ['♻️', 'Fin de vie', 'Triée, elle est refondue pour faire une nouvelle canette.']] }),
    J('Le plus long', 'Quelle étape du cycle de vie d’une canette est la plus courte ?', 'L’utilisation.'),
    J('Réparer', 'Pourquoi réparer un téléphone plutôt que d’en racheter un ?', 'On économise matières premières et énergie et on produit moins de déchets.'));
  aug('T1.6', V('sort', 'Fonction d’usage ou fonction technique ?', { cats: ['Fonction d’usage', 'Fonction technique'], items: [['Assembler des feuilles (agrafeuse)', 0], ['Guider l’agrafe', 1], ['Tailler un crayon (taille-crayon)', 0], ['Maintenir la lame', 1], ['Transporter des affaires (sac)', 0]] }),
    J('L’objet mystère', 'Fonction d’usage : « couper du papier ». Deux solutions possibles ?', 'Des ciseaux, un cutter (ou un massicot).'),
    J('L’amélioration', 'Propose une amélioration d’une agrafeuse.', 'Une fenêtre pour voir le nombre d’agrafes restantes (ou un dégrafeur intégré).'));

  /* ---------------------------------------------------------------- T2 Objets connectés */
  aug('T2.1', V('sort', 'Capteur ou actionneur ?', { cats: ['Capteur', 'Actionneur'], items: [['Détecteur de présence', 0], ['Moteur de la porte', 1], ['Thermomètre électronique', 0], ['Haut-parleur', 1], ['Capteur de luminosité', 0], ['DEL', 1]] }),
    J('La porte du supermarché', 'Décris la chaîne d’information d’une porte automatique.', 'Détecteur de présence (acquérir) → carte électronique (traiter) → moteur (agir).'),
    J('Le thermostat', 'Dans un radiateur avec thermostat, quel est le capteur ?', 'La sonde de température.'));
  aug('T2.2', V('cond', 'Le test de l’algorigramme', { n: 30, th: 50, labels: ['« Lumière éteinte »', '« Lumière allumée »'] }, 'le chemin suivi par le programme s’allume en couleur. Ici : si la luminosité dépasse le seuil, on éteint ; sinon, on allume.'),
    J('Le losange', 'Dans un algorigramme, combien de sorties a un losange de test ?', 'Deux : oui et non.'),
    J('L’arrosage', 'Écris l’algorithme d’un arrosage automatique.', 'Répéter : si le sol est sec alors ouvrir la vanne sinon la fermer.'));
  aug('T2.3', V('robotsense', 'Le robot et son capteur de distance'),
    J('Le seuil', 'Un éclairage s’allume si la luminosité est inférieure à 50. Il fait 70. Que se passe-t-il ?', 'La lampe reste éteinte.'),
    J('Toujours en éveil', 'Pourquoi le programme d’une alarme contient-il une boucle « répéter indéfiniment » ?', 'Pour surveiller le capteur en permanence.'));
  aug('T2.4', V('seq', 'Le voyage d’une vidéo sur internet', { stages: [['📱', 'La demande', 'Ton téléphone (le client) demande une vidéo.'], ['📶', 'Le réseau', 'La demande passe par la box ou l’antenne, puis par des routeurs.'], ['🖥️', 'Le serveur', 'Le serveur trouve la vidéo et la découpe en petits paquets.'], ['📦', 'Les paquets', 'Chaque paquet porte l’adresse IP de ton téléphone.'], ['▶️', 'La lecture', 'Le téléphone rassemble les paquets dans l’ordre : la vidéo démarre.']] }),
    J('L’adresse', 'À quoi ressemble une adresse IP ? Pourquoi en faut-il une ?', 'Par exemple 192.168.1.12 ; elle identifie l’appareil pour lui envoyer les données.'),
    J('Les paquets perdus', 'Un paquet se perd en route. Que se passe-t-il ?', 'Il est renvoyé : la vidéo peut ralentir un instant.'));
  aug('T2.5', V('sort', 'Donnée personnelle ou pas ?', { cats: ['Personnelle', 'Pas personnelle'], items: [['Mon adresse', 0], ['La météo de demain', 1], ['Ma photo', 0], ['Ma position GPS', 0], ['La capitale du Mexique', 1], ['Mon numéro de téléphone', 0]] }),
    J('Le mot de passe', 'Classe du plus faible au plus solide : « 123456 », « Lea2013 », « Girafe!Violet-27-Nuage ».', '123456, puis Lea2013, puis Girafe!Violet-27-Nuage.'),
    J('La photo de groupe', 'Peux-tu publier une photo de tes amis sans leur demander ?', 'Non : il faut leur accord (droit à l’image).'));
})(typeof window !== 'undefined' ? window : globalThis);
