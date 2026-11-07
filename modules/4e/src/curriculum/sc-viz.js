/* 4e physique-chimie, SVT et technologie : une illustration interactive accessible et deux défis ludiques pour chacune des
   32 séances. Loaded after sc.js. Widgets: CM2 science pack (viz-sc.js), viz.js and the cycle 4 pack (viz-c4.js: ohm). */
(function (root) {
  'use strict';
  var C = root.KN_CURRICULUM;
  var HELP = {
    sort: 'un élément à la fois, deux à quatre choix seulement, et l’explication s’affiche après chaque réponse.',
    seq: 'une étape à la fois, avec une image, un titre court et une phrase ; on peut revenir en arrière et écouter.',
    chart: 'les barres se lisent en nombres : pas de lecture fine d’un graphique.',
    massbal: 'la balance affiche la masse avant et après : on voit que rien ne se perd, sans calcul.',
    separate: 'on peut essayer toutes les techniques sans risque ; chaque essai est expliqué en une phrase.',
    circuit: 'on manipule le circuit sans danger ; la lampe s’allume ou non, et la phrase explique pourquoi.',
    ohm: 'la tension et la résistance se règlent avec de gros boutons ; l’ampèremètre affiche la valeur et les points se placent tout seuls sur le graphique.',
    motion: 'la trajectoire se dessine point par point, à intervalles de temps égaux : l’écart entre les points montre la vitesse.',
    layers: 'une couche à la fois, avec une comparaison concrète.',
    heart: 'le cœur bat à l’écran au rythme choisi ; le trajet du sang se suit étape par étape.',
    plate: 'les familles d’aliments sont comptées pour l’élève ; ce qui manque est écrit.',
    robotsense: 'le robot avance une étape à la fois ; le capteur et le programme sont affichés en même temps.',
    cond: 'le chemin suivi par le programme s’allume en couleur.',
    timeline: 'une échelle familière (une journée de 24 h) rend les durées immenses compréhensibles.'
  };
  function find(code) {
    for (var i = 0; i < C.sequences.length; i++) for (var j = 0; j < C.sequences[i].chapters.length; j++) if (C.sequences[i].chapters[j].code === code) return C.sequences[i].chapters[j];
    throw new Error('sc-viz 4e: séance inconnue ' + code);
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

  /* ---------------------------------------------------------------- P1 Air, atomes, molécules */
  aug('P1.1', V('chart', 'La composition de l’air', { cats: [['Diazote', 78], ['Dioxygène', 21], ['Autres gaz', 1]], max: 100 }),
    J('Le litre d’air', 'Quel volume de dioxygène contient 1 L d’air ? Et 10 L ?', 'Environ 0,2 L (un cinquième) ; environ 2 L pour 10 L.'),
    J('La masse de l’air', '1 L d’air a une masse d’environ 1,2 g. Masse de l’air d’une salle de 150 m³ ?', '150 m³ = 150 000 L ; 150 000 × 1,2 = 180 000 g = 180 kg.'));
  aug('P1.2', V('sort', 'Atome ou molécule ?', { cats: ['Atome', 'Molécule'], items: [['O', 0, 'Un seul atome d’oxygène.'], ['O₂', 1, 'Deux atomes d’oxygène liés : molécule de dioxygène.'], ['H₂O', 1, '2 atomes d’hydrogène et 1 d’oxygène.'], ['C', 0, 'Atome de carbone.'], ['CO₂', 1, '1 carbone et 2 oxygènes.']] }),
    J('Compter les atomes', 'Combien d’atomes dans une molécule de glucose C₆H₁₂O₆ ?', '6 + 12 + 6 = 24 atomes.'),
    J('La formule', 'Une molécule contient 1 atome de carbone et 4 atomes d’hydrogène. Formule ?', 'CH₄ (méthane).'));
  aug('P1.3', V('sort', 'Corps pur ou mélange ?', { cats: ['Corps pur', 'Mélange'], items: [['Eau distillée', 0, 'Une seule espèce chimique : H₂O.'], ['Air', 1, 'Diazote, dioxygène, autres gaz.'], ['Eau salée', 1, 'Eau et sel dissous.'], ['Dioxygène', 0, 'Uniquement des molécules O₂.'], ['Eau minérale', 1, 'Eau et sels minéraux.']] }),
    J('Le test', 'Comment savoir si un liquide incolore est de l’eau pure ?', 'Mesurer sa température d’ébullition (100 °C) et de solidification (0 °C) : un palier net indique un corps pur.'),
    J('Le modèle', 'Dessine, en modèle moléculaire, de l’eau pure puis de l’eau avec du dioxygène dissous.', 'Pure : uniquement des molécules H₂O identiques ; mélange : H₂O et quelques O₂.'));

  /* ---------------------------------------------------------------- P2 Combustions */
  aug('P2.1', V('sort', 'Transformation chimique ou physique ?', { cats: ['Chimique', 'Physique'], items: [['Le bois brûle', 0, 'De nouvelles espèces apparaissent : CO₂, eau.'], ['La glace fond', 1, 'L’eau reste de l’eau : changement d’état.'], ['Le fer rouille', 0, 'Formation d’oxyde de fer.'], ['Le sucre se dissout', 1, 'Le sucre est toujours là, dispersé.'], ['Le gâteau cuit', 0, 'De nouvelles substances se forment.']] }),
    J('Réactifs et produits', 'Combustion du carbone : réactifs ? produit ?', 'Réactifs : carbone et dioxygène ; produit : dioxyde de carbone.'),
    J('Le test du CO₂', 'Quel test met en évidence le dioxyde de carbone ?', 'L’eau de chaux se trouble en blanc.'));
  aug('P2.2', V('massbal', 'La masse se conserve'),
    J('Équilibrer', 'Équilibre : CH₄ + O₂ → CO₂ + H₂O.', 'CH₄ + 2 O₂ → CO₂ + 2 H₂O.'),
    J('La masse', '12 g de carbone brûlent avec 32 g de dioxygène. Masse de CO₂ formée ?', '12 + 32 = 44 g (conservation de la masse).'));
  aug('P2.3', V('seq', 'Le triangle du feu', { stages: [['🪵', 'Combustible', 'Bois, gaz, papier : ce qui brûle.'], ['💨', 'Comburant', 'Le dioxygène de l’air.'], ['🔥', 'Énergie d’activation', 'Une flamme, une étincelle, la chaleur.'], ['🧯', 'Éteindre', 'Supprimer un des trois côtés du triangle : couvrir, refroidir, couper le gaz.'], ['⚠️', 'Danger', 'Combustion incomplète : monoxyde de carbone (CO), gaz toxique et inodore.']], loop: false }),
    J('La couverture', 'Pourquoi une couverture anti-feu éteint-elle une poêle en feu ?', 'Elle prive le feu de dioxygène (comburant).'),
    J('Le détecteur', 'Pourquoi installer un détecteur de monoxyde de carbone près d’une chaudière ?', 'Une combustion incomplète produit du CO, gaz toxique qu’on ne sent pas.'));

  /* ---------------------------------------------------------------- P3 Électricité */
  aug('P3.1', V('circuit', 'Brancher les appareils de mesure', { mode: 'simple' }),
    J('Le branchement', 'Comment branche-t-on un voltmètre ? Un ampèremètre ?', 'Voltmètre en dérivation (aux bornes du dipôle) ; ampèremètre en série.'),
    J('Les unités', 'Unités de la tension et de l’intensité ?', 'Tension : volt (V) ; intensité : ampère (A).'));
  aug('P3.2', V('circuit', 'Le circuit en série', { mode: 'serie' }),
    J('L’unicité de l’intensité', 'Dans un circuit en série, l’ampèremètre indique 0,2 A près de la pile. Combien près de la lampe ?', '0,2 A : l’intensité est la même partout dans un circuit en série.'),
    J('L’additivité', 'Pile 6 V, deux lampes en série ; tension aux bornes de L1 : 3,5 V. Et L2 ?', '6 − 3,5 = 2,5 V.'));
  aug('P3.3', V('sort', 'Série ou dérivation ?', { cats: ['Loi du circuit en série', 'Loi du circuit en dérivation'], items: [['La même intensité partout', 0, 'Une seule boucle.'], ['La même tension aux bornes de chaque branche', 1, 'Les branches sont reliées aux mêmes points.'], ['I = I₁ + I₂', 1, 'L’intensité se partage entre les branches.'], ['U = U₁ + U₂', 0, 'La tension se partage entre les dipôles.'], ['Les prises d’une maison', 1, 'Chaque appareil reçoit 230 V.']] }),
    J('La loi des nœuds', 'Branche principale : 0,5 A ; branche 1 : 0,3 A. Intensité dans la branche 2 ?', '0,5 − 0,3 = 0,2 A.'),
    J('La maison', 'Pourquoi les appareils de la maison sont-ils branchés en dérivation ?', 'Chacun reçoit la même tension (230 V) et fonctionne même si un autre est éteint.'));
  aug('P3.4', V('ohm', 'La loi d’Ohm', { U: 6, R: 100 }),
    J('Calculer I', 'U = 9 V, R = 300 Ω. Intensité ?', 'I = U ÷ R = 9 ÷ 300 = 0,03 A = 30 mA.'),
    J('Calculer R', 'Une résistance traversée par 0,05 A a une tension de 5 V à ses bornes. Valeur de R ?', 'R = U ÷ I = 5 ÷ 0,05 = 100 Ω.'));

  /* ---------------------------------------------------------------- P4 Lumière */
  aug('P4.1', V('sort', 'Source primaire ou objet diffusant ?', { cats: ['Source primaire', 'Objet diffusant'], items: [['Le Soleil', 0, 'Il produit sa propre lumière.'], ['La Lune', 1, 'Elle renvoie la lumière du Soleil.'], ['Une lampe allumée', 0, 'Elle produit de la lumière.'], ['Une feuille de papier', 1, 'Elle diffuse la lumière reçue.'], ['Une flamme', 0, 'Elle produit de la lumière.']] }),
    J('Voir un objet', 'Pourquoi ne voit-on pas un livre dans une pièce totalement noire ?', 'Il ne reçoit pas de lumière, donc n’en diffuse pas vers nos yeux.'),
    J('La propagation', 'Comment se propage la lumière dans un milieu homogène ?', 'En ligne droite (modèle du rayon lumineux).'));
  aug('P4.2', V('seq', 'La lumière voyage', { stages: [['☀️', 'Départ du Soleil', 'Vitesse de la lumière : environ 300 000 km/s.'], ['🌍', 'Arrivée sur Terre', '150 millions de km : environ 8 minutes 20 secondes.'], ['⭐', 'Proxima du Centaure', 'Sa lumière met environ 4,2 ans : elle est à 4,2 années-lumière.'], ['🔭', 'Regarder loin', 'Regarder loin, c’est voir le passé : on voit l’étoile telle qu’elle était.']], loop: false }),
    J('L’orage', 'On voit l’éclair, puis on entend le tonnerre 3 s plus tard. Distance de l’orage (son : 340 m/s) ?', '340 × 3 = 1 020 m, environ 1 km (la lumière arrive presque instantanément).'),
    J('La Lune', 'La Lune est à 384 000 km. Combien de temps met sa lumière pour nous parvenir ?', '384 000 ÷ 300 000 ≈ 1,3 s.'));

  /* ---------------------------------------------------------------- P5 Mouvements et forces */
  aug('P5.1', V('motion', 'Trajectoire et vitesse'),
    J('Le référentiel', 'Dans un train, un voyageur assis est-il immobile ?', 'Immobile par rapport au train, en mouvement par rapport au quai : cela dépend du référentiel.'),
    J('La chronophotographie', 'Sur une chronophotographie, les points sont de plus en plus espacés. Nature du mouvement ?', 'Mouvement accéléré.'));
  aug('P5.2', V('sort', 'Quelle action mécanique ?', { cats: ['Action de contact', 'Action à distance'], items: [['Le pied qui frappe le ballon', 0, 'Contact direct.'], ['La Terre qui attire une pomme', 1, 'Le poids agit à distance.'], ['Un aimant qui attire un clou', 1, 'Action magnétique à distance.'], ['La corde qui tire un seau', 0, 'Contact.'], ['Le vent sur une voile', 0, 'L’air touche la voile.']] }),
    J('Le diagramme', 'Un livre posé sur une table : quelles actions s’exercent sur lui ?', 'Le poids (Terre, à distance) et l’action de la table (contact), qui se compensent.'),
    J('Le freinage', 'Pourquoi un vélo finit-il par s’arrêter quand on ne pédale plus ?', 'Les frottements (sol, air) s’opposent au mouvement et diminuent la vitesse.'));

  /* ---------------------------------------------------------------- S1 Géologie */
  aug('S1.1', V('seq', 'D’où vient un séisme ?', { stages: [['🪨', 'Contraintes', 'Les roches subissent des forces et se déforment lentement.'], ['💥', 'Rupture', 'Les roches cassent le long d’une faille, au foyer.'], ['〰️', 'Ondes sismiques', 'Les ondes partent du foyer dans toutes les directions.'], ['📍', 'Épicentre', 'Point de la surface à la verticale du foyer : les secousses y sont les plus fortes.'], ['📈', 'Sismogramme', 'Le sismographe enregistre les ondes ; la magnitude mesure l’énergie libérée.']], loop: false }),
    J('L’épicentre', 'Différence entre foyer et épicentre ?', 'Le foyer est en profondeur, là où la roche casse ; l’épicentre est en surface, à la verticale.'),
    J('La carte', 'Sur une carte mondiale, où se trouvent la plupart des séismes ?', 'Le long de bandes étroites : les limites des plaques lithosphériques.'));
  aug('S1.2', V('layers', 'À l’intérieur de la Terre'),
    J('Effusif ou explosif ?', 'Une lave très fluide qui coule loin : quel type d’éruption ?', 'Effusive (lave fluide, peu de gaz piégés).'),
    J('Les plaques', 'Que se passe-t-il au niveau d’une dorsale océanique ?', 'Deux plaques s’écartent ; du magma remonte et forme une nouvelle lithosphère.'));
  aug('S1.3', V('sort', 'Aléa, enjeu ou prévention ?', { cats: ['Aléa', 'Enjeu', 'Prévention'], items: [['Un séisme de magnitude 7', 0, 'Le phénomène naturel.'], ['Une ville de 2 millions d’habitants', 1, 'Personnes et biens exposés.'], ['Des normes de construction parasismique', 2, 'On réduit la vulnérabilité.'], ['Des exercices d’évacuation', 2, 'On apprend les bons gestes.'], ['Un volcan actif', 0, 'Le phénomène possible.']] }),
    J('Le risque', 'Un séisme dans un désert inhabité est-il un risque majeur ?', 'Non : il y a un aléa mais pas d’enjeu humain ; risque = aléa × enjeux.'),
    J('Les bons gestes', 'Que faire pendant un séisme à l’intérieur ?', 'S’abriter sous une table solide, loin des fenêtres, puis évacuer calmement après les secousses.'));

  /* ---------------------------------------------------------------- S2 Reproduction */
  aug('S2.1', V('seq', 'La puberté', { stages: [['🧠', 'Le cerveau', 'Vers 10-14 ans, l’hypophyse envoie des messages hormonaux.'], ['⚗️', 'Les hormones', 'Les testicules produisent la testostérone, les ovaires les œstrogènes.'], ['🧍', 'Les transformations', 'Pilosité, voix, seins, croissance : les caractères sexuels secondaires.'], ['🔁', 'Le fonctionnement', 'Production de spermatozoïdes en continu ; cycles menstruels d’environ 28 jours.']], loop: false }),
    J('Le même âge ?', 'La puberté commence-t-elle au même âge chez tout le monde ?', 'Non : elle varie selon les personnes, entre environ 9 et 15 ans.'),
    J('Le cycle', 'Un cycle commence le 3 mars et dure 28 jours. Vers quelle date a lieu l’ovulation ?', 'Vers le 14e jour : autour du 16 mars.'));
  aug('S2.2', V('seq', 'De la fécondation à la naissance', { stages: [['🧬', 'Fécondation', 'Un spermatozoïde et un ovule s’unissent : une cellule-œuf.'], ['🔬', 'Divisions', 'La cellule-œuf se divise et devient un embryon.'], ['🏠', 'Nidation', 'L’embryon s’implante dans la paroi de l’utérus.'], ['🤰', 'Grossesse', 'L’embryon puis le fœtus se développe pendant environ 9 mois ; le placenta assure les échanges.'], ['👶', 'Naissance', 'Accouchement.']], loop: false }),
    J('Le placenta', 'Quel est le rôle du placenta ?', 'Échanges entre la mère et le fœtus : nutriments et dioxygène vers le fœtus, déchets vers la mère.'),
    J('L’alcool', 'Pourquoi l’alcool est-il interdit pendant la grossesse ?', 'Il traverse le placenta et peut gravement nuire au développement du fœtus.'));
  aug('S2.3', V('sort', 'Que protège ce moyen ?', { cats: ['Grossesse seulement', 'Grossesse et IST'], items: [['Le préservatif', 1, 'Seul moyen qui protège aussi des IST.'], ['La pilule', 0, 'Hormonal : pas de protection contre les IST.'], ['Le stérilet', 0, 'Pas de protection contre les IST.'], ['L’implant', 0, 'Hormonal.']] }),
    J('Le dépistage', 'Où peut-on se faire dépister gratuitement et anonymement ?', 'Dans un centre de dépistage (CeGIDD en France) ou auprès de l’infirmière scolaire pour être orienté.'),
    J('Vrai ou faux', 'On peut être porteur d’une IST sans symptôme.', 'Vrai : d’où l’importance du préservatif et du dépistage.'));

  /* ---------------------------------------------------------------- S3 Immunité */
  aug('S3.1', V('sort', 'Bactérie, virus ou champignon ?', { cats: ['Bactérie', 'Virus', 'Champignon'], items: [['Salmonelle', 0, 'Bactérie responsable d’intoxications alimentaires.'], ['Virus de la grippe', 1, 'Il se multiplie dans nos cellules.'], ['Levure du pain', 2, 'Champignon microscopique utile.'], ['Lactobacille du yaourt', 0, 'Bactérie utile.'], ['VIH', 1, 'Virus qui s’attaque au système immunitaire.']] }),
    J('La multiplication', 'Une bactérie se divise toutes les 20 min. Combien de bactéries après 2 h ?', '6 divisions : 2⁶ = 64 bactéries.'),
    J('Les utiles', 'Cite deux microorganismes utiles.', 'Les levures (pain) et les bactéries du yaourt (ou de l’intestin).'));
  aug('S3.2', V('seq', 'Les défenses de l’organisme', { stages: [['🧱', 'Barrières', 'Peau et muqueuses empêchent l’entrée des microbes.'], ['🔥', 'Réaction inflammatoire', 'Rougeur, chaleur, gonflement : les phagocytes arrivent.'], ['🍽️', 'Phagocytose', 'Les phagocytes ingèrent et digèrent les microbes.'], ['🎯', 'Anticorps', 'Les lymphocytes B produisent des anticorps spécifiques.'], ['🧠', 'Mémoire', 'Des lymphocytes mémoire réagissent plus vite au 2e contact.']], loop: false }),
    J('La plaie', 'Pourquoi faut-il désinfecter une plaie ?', 'La barrière de la peau est rompue ; on élimine les microbes avant qu’ils ne se multiplient.'),
    J('Spécifique', 'Un anticorps contre la rougeole protège-t-il contre la grippe ?', 'Non : un anticorps est spécifique d’un seul antigène.'));
  aug('S3.3', V('sort', 'Vaccin ou antibiotique ?', { cats: ['Vaccin', 'Antibiotique', 'Aucun des deux'], items: [['Prévenir la rougeole', 0, 'Le vaccin prépare la mémoire immunitaire.'], ['Soigner une angine bactérienne', 1, 'L’antibiotique tue les bactéries.'], ['Soigner un rhume (virus)', 2, 'Les antibiotiques n’agissent pas sur les virus.'], ['Prévenir le tétanos', 0, 'Vaccin obligatoire.'], ['Soigner une infection urinaire bactérienne', 1, 'Antibiotique prescrit par un médecin.']] }),
    J('Le slogan', 'Pourquoi « les antibiotiques, c’est pas automatique » ?', 'Inutiles contre les virus, et leur abus rend les bactéries résistantes.'),
    J('La couverture vaccinale', 'Pourquoi vacciner une grande partie de la population protège-t-il aussi les non-vaccinés ?', 'Le microbe circule moins : c’est l’immunité collective.'));

  /* ---------------------------------------------------------------- S4 Nutrition */
  aug('S4.1', V('seq', 'Le voyage d’un repas', { stages: [['👄', 'Bouche', 'Mastication et salive : début de la digestion de l’amidon.'], ['🫃', 'Estomac', 'Brassage et suc gastrique.'], ['🧪', 'Intestin grêle', 'Les enzymes transforment les aliments en nutriments.'], ['🩸', 'Absorption', 'Les nutriments passent dans le sang à travers la paroi de l’intestin (villosités).'], ['🚽', 'Gros intestin', 'Ce qui n’est pas digéré forme les excréments.']], loop: false }),
    J('L’enzyme', 'Que fait l’amylase de la salive ?', 'Elle transforme l’amidon en sucres plus simples.'),
    J('La surface', 'Pourquoi l’intestin grêle a-t-il une très grande surface (environ 200 m²) ?', 'Les villosités augmentent la surface d’échange : l’absorption est plus efficace.'));
  aug('S4.2', V('heart', 'Le cœur et la circulation'),
    J('Les échanges', 'Au niveau des poumons, que gagne et que perd le sang ?', 'Il gagne du dioxygène et perd du dioxyde de carbone.'),
    J('Le rein', 'Quel est le rôle des reins ?', 'Filtrer le sang et éliminer les déchets (urée) dans l’urine.'));
  aug('S4.3', V('plate', 'Compose un repas équilibré'),
    J('L’effort', 'Pendant un effort, pourquoi le rythme cardiaque augmente-t-il ?', 'Les muscles ont besoin de plus de dioxygène et de nutriments : le sang circule plus vite.'),
    J('Le schéma bilan', 'Quels organes apportent aux cellules nutriments et dioxygène ?', 'Intestin (nutriments), poumons (dioxygène), cœur et vaisseaux (transport).'));

  /* ---------------------------------------------------------------- T1 Systèmes techniques */
  aug('T1.1', V('sort', 'Chaîne d’énergie ou d’information ?', { cats: ['Chaîne d’information', 'Chaîne d’énergie'], items: [['Le capteur de lumière', 0, 'Acquérir une information.'], ['La carte programmable', 0, 'Traiter l’information.'], ['La batterie', 1, 'Alimenter : stocker l’énergie.'], ['Le moteur', 1, 'Convertir l’énergie électrique en énergie mécanique.'], ['L’écran', 0, 'Communiquer.']] }),
    J('Le portail', 'Pour un portail automatique, cite un élément de chaque chaîne.', 'Information : télécommande, capteur ; énergie : moteur, alimentation secteur.'),
    J('Les fonctions', 'Dans quel ordre : convertir, alimenter, transmettre, distribuer ?', 'Alimenter → distribuer → convertir → transmettre.'));
  aug('T1.2', V('seq', 'Modéliser en 3D', { stages: [['✏️', 'Esquisse', 'Dessiner le profil en 2D avec les cotes.'], ['⬆️', 'Extrusion', 'Donner une épaisseur au profil.'], ['🕳️', 'Enlèvement', 'Percer, creuser, arrondir.'], ['📏', 'Contrôle', 'Vérifier les dimensions et l’assemblage.'], ['🖨️', 'Impression', 'Exporter vers l’imprimante 3D.']], loop: false }),
    J('L’échelle', 'Une maquette au 1/20 d’une table de 1,6 m mesure combien ?', '160 ÷ 20 = 8 cm.'),
    J('Les cotes', 'Pourquoi coter un dessin technique ?', 'Pour que la pièce soit fabriquée aux bonnes dimensions par n’importe qui.'));
  aug('T1.3', V('chart', 'Comparer deux solutions', { cats: [['Coût', 6], ['Solidité', 8], ['Écologie', 5], ['Facilité', 7]], max: 10 }),
    J('Le cahier des charges', 'Qu’est-ce qu’un cahier des charges ?', 'Le document qui fixe les fonctions et les contraintes que l’objet doit respecter.'),
    J('Le matériau', 'Pour un objet d’extérieur léger et durable : bois, aluminium ou carton ?', 'L’aluminium (léger, ne rouille pas) ; le carton ne résiste pas à la pluie.'));

  /* ---------------------------------------------------------------- T2 Objet connecté */
  aug('T2.1', V('robotsense', 'Le robot et son capteur de distance'),
    J('Le seuil', 'Le robot doit s’arrêter à moins de 20 cm d’un obstacle. Écris la condition.', 'Si distance < 20 alors arrêter les moteurs, sinon avancer.'),
    J('Les capteurs', 'Cite trois capteurs d’un smartphone.', 'Luminosité, accéléromètre, micro (ou GPS, empreinte).'));
  aug('T2.2', V('cond', 'Envoyer une alerte', { n: 32, th: 30, labels: ['« Envoyer l’alerte chaleur »', '« Ne rien envoyer »'] }),
    J('Le réseau', 'Comment une station météo connectée transmet-elle ses mesures ?', 'Par un réseau (Wi-Fi, radio) vers un serveur, puis vers l’application.'),
    J('Les données', 'Une mesure par minute pendant une journée : combien de mesures ?', '60 × 24 = 1 440 mesures.'));
  aug('T2.3', V('seq', 'Le projet d’objet connecté', { stages: [['📋', 'Besoin', 'Arroser une plante quand la terre est sèche.'], ['🌡️', 'Capteur', 'Capteur d’humidité du sol.'], ['💻', 'Programme', 'Si humidité < seuil alors activer la pompe.'], ['🚿', 'Actionneur', 'La pompe arrose.'], ['📱', 'Communication', 'Une notification informe l’utilisateur.']], loop: false }),
    J('Améliorer', 'Comment éviter que la pompe ne s’allume et s’éteigne sans arrêt ?', 'Arroser pendant une durée fixe puis attendre avant de mesurer à nouveau (ou deux seuils).'),
    J('La vie privée', 'Pourquoi faut-il se méfier des données envoyées par un objet connecté ?', 'Elles peuvent révéler des informations personnelles : il faut savoir qui les reçoit et les protéger.'));
})(typeof window !== 'undefined' ? window : globalThis);
