/* CM2 sciences et technologie : une illustration interactive accessible et deux défis ludiques pour chacune des 24 séances.
   Loaded after sc.js. Widgets are defined in modules/cm2/src/viz-sc.js (science pack) and viz.js. Same insertion rules as
   ma-viz.js: the illustration after the first lesson block, the games at the end, a line in the teacher fiche. */
(function (root) {
  'use strict';
  var C = root.KN_CURRICULUM;
  var HELP = {
    water: 'on chauffe minute par minute avec un gros bouton ; l’état de l’eau est dit en mots et montré par une image ; la courbe se trace toute seule.',
    massbal: 'la balance affiche la masse avant et après : on voit que rien ne se perd, sans calcul.',
    separate: 'on peut essayer toutes les techniques sans risque ; chaque essai est expliqué en une phrase.',
    sort: 'un élément à la fois, deux ou trois choix seulement, et l’explication s’affiche après chaque réponse.',
    seq: 'une étape à la fois, avec une image, un titre court et une phrase ; on peut revenir en arrière et écouter.',
    eprouvette: 'le niveau de l’eau monte vraiment ; la soustraction est écrite pour l’élève.',
    circuit: 'on manipule le circuit sans danger ; la lampe s’allume ou non, et la phrase explique pourquoi.',
    motion: 'les positions successives de l’objet sont numérotées ; la vitesse est calculée et écrite.',
    chain: 'l’élève construit la chaîne en touchant les images ; chaque flèche fausse est expliquée.',
    key: 'une seule question oui / non à la fois ; le chemin suivi reste écrit.',
    timeline: 'une échelle familière (une journée de 24 h) rend les durées immenses compréhensibles.',
    climate: 'on touche un mois pour lire sa pluie et sa température en mots ; deux villes à comparer.',
    greenhouse: 'trois situations seulement, avec la température annoncée en mots ; modèle simplifié et dit comme tel.',
    layers: 'une couche à la fois, avec une comparaison concrète (la pêche).',
    plate: 'les familles d’aliments sont comptées pour l’élève ; ce qui manque est écrit.',
    heart: 'le cœur bat à l’écran au rythme choisi ; le trajet du sang se suit étape par étape.',
    day: 'la journée est dessinée comme une barre de 24 h ; chaque repère santé est écrit en clair.',
    robotsense: 'le robot avance une étape à la fois ; le capteur et le programme sont affichés en même temps.'
  };
  function find(code) {
    for (var i = 0; i < C.sequences.length; i++) for (var j = 0; j < C.sequences[i].chapters.length; j++) if (C.sequences[i].chapters[j].code === code) return C.sequences[i].chapters[j];
    throw new Error('sc-viz: séance inconnue ' + code);
  }
  function V(k, title, p, help) { return { t: 'viz', k: k, title: title, p: p || {}, icon: '🔬', helpLabel: 'Repère accessibilité', help: help || HELP[k] }; }
  function J(title, x, s) { return { t: 'jeu', title: title, x: x, s: s }; }
  function aug(code, viz, j1, j2) {
    var c = find(code);
    viz.id = 'viz-' + code;
    c.blocks.splice(1, 0, viz);
    c.blocks.push(j1, j2);
    c.fiche.viz = viz.title + '. ' + viz.help.charAt(0).toUpperCase() + viz.help.slice(1);
  }

  /* ---------------------------------------------------------------- S1 La matière */
  aug('S1.1', V('water', 'Chauffer et refroidir l’eau'),
    J('La course des glaçons', 'Pose un glaçon sur une assiette en métal et un autre sur une assiette en plastique. Lequel fond le plus vite ?', 'Celui sur le métal : le métal conduit mieux la chaleur de la pièce vers le glaçon (même s’il paraît plus froid au toucher).'),
    J('Devinette', 'Je suis de l’eau, je suis partout dans l’air, mais personne ne peut me voir. Qui suis-je ?', 'La vapeur d’eau (un gaz invisible).'));
  aug('S1.2', V('massbal', 'La balance de la dissolution'),
    J('Le sucre a-t-il disparu ?', 'Sans balance, comment prouver que le sucre est encore dans l’eau ?', 'En goûtant (c’est sucré), ou en laissant l’eau s’évaporer : le sucre réapparaît au fond.'),
    J('Le bocal de glaçons', 'Un bocal fermé contient 500 g de glaçons. Ils fondent. Combien pèse l’eau obtenue ?', '500 g : la masse se conserve lors d’un changement d’état.'));
  aug('S1.3', V('separate', 'Séparer un mélange'),
    J('Le défi du détective', 'On a mélangé du sable, du sel et des trombones en fer. Comment récupérer chaque constituant ?', 'Un aimant attire les trombones ; on ajoute de l’eau pour dissoudre le sel ; on filtre pour retenir le sable ; on fait évaporer l’eau pour récupérer le sel.'),
    J('Vrai ou faux ?', 'L’eau du robinet, bien claire, est de l’eau pure.', 'Faux : elle contient des sels minéraux dissous. C’est un mélange homogène.'));
  aug('S1.4', V('seq', 'Le cycle de l’eau', { loop: true, stages: [['☀️', 'Évaporation', 'La chaleur du Soleil transforme l’eau des océans, des lacs et des rivières en vapeur.'], ['☁️', 'Condensation', 'En altitude, la vapeur se refroidit et forme de fines gouttelettes : les nuages.'], ['🌧️', 'Précipitations', 'Les gouttes grossissent et tombent : pluie, neige ou grêle.'], ['🏞️', 'Ruissellement et infiltration', 'L’eau coule dans les rivières ou s’infiltre dans le sol, puis rejoint la mer.']] }),
    J('Mon cycle de l’eau dans un bol', 'Verse de l’eau chaude dans un bol, couvre-le de film transparent et pose un glaçon dessus. Que se passe-t-il au bout de 10 minutes ?', 'Des gouttes se forment sous le film (condensation) puis retombent dans le bol (comme la pluie).'),
    J('L’eau des dinosaures', 'Vrai ou faux : l’eau que tu bois a peut-être déjà été bue par un dinosaure.', 'Vrai ! L’eau circule sans cesse dans le cycle ; la quantité d’eau sur Terre reste à peu près la même depuis très longtemps.'));
  aug('S1.5', V('eprouvette', 'L’éprouvette et la balance'),
    J('La question piège', 'Qu’est-ce qui est le plus lourd : un kilo de plumes ou un kilo de cailloux ?', 'Aucun : les deux pèsent 1 kg ! Mais les plumes prennent beaucoup plus de place (plus de volume).'),
    J('La bague de la reine', 'Comment mesurer le volume d’une bague, sans règle ?', 'On la plonge dans une éprouvette d’eau : le volume de la bague est la différence entre le niveau après et le niveau avant.'));
  aug('S1.6', V('sort', 'Quel changement d’état ?', { cats: ['Fusion', 'Solidification', 'Évaporation', 'Condensation'], items: [['Un glaçon fond au soleil.', 0], ['De l’eau gèle au congélateur.', 1], ['Le linge sèche sur le fil.', 2, 'L’eau du linge devient vapeur.'], ['De la buée se forme sur un miroir de salle de bain.', 3, 'La vapeur se refroidit sur le miroir.'], ['Une flaque disparaît après la pluie.', 2], ['La neige fond au printemps.', 0], ['Des gouttes apparaissent sur une bouteille sortie du frigo.', 3, 'La vapeur de l’air se condense sur la bouteille froide.']] }),
    J('Le mime des particules', 'Jouez les particules de matière : comment vous placez-vous pour être un solide, un liquide, un gaz ?', 'Solide : serrés et presque immobiles. Liquide : proches mais on glisse les uns contre les autres. Gaz : éloignés, on bouge dans toute la salle.'),
    J('Les lunettes embuées', 'En hiver, pourquoi les lunettes se couvrent-elles de buée quand on entre dans une pièce chaude ?', 'La vapeur d’eau de l’air chaud se condense en gouttelettes sur les verres encore froids.'));

  /* ---------------------------------------------------------------- S2 Énergie et circuits */
  aug('S2.1', V('circuit', 'Le circuit et le testeur de matériaux', { mode: 'simple' }),
    J('Le jeu électrique', 'Avec une pile, une lampe et des bandes de papier aluminium, on fabrique un jeu de questions-réponses : la lampe s’allume quand on touche la bonne réponse. Pourquoi ?', 'Le papier aluminium conduit le courant : quand les deux fils touchent la bonne paire, le circuit est fermé et la lampe s’allume.'),
    J('Le manteau des fils', 'Pourquoi les fils électriques sont-ils entourés de plastique ?', 'Le plastique est un isolant : il nous protège du courant et évite les courts-circuits.'));
  aug('S2.2', V('sort', 'Renouvelable ou fossile ?', { cats: ['Renouvelable', 'Fossile'], items: [['Le soleil', 0], ['Le charbon', 1, 'Il s’est formé en millions d’années : les réserves s’épuisent.'], ['Le vent', 0], ['Le pétrole', 1], ['L’eau d’un barrage', 0], ['Le gaz naturel', 1], ['Le bois (biomasse)', 0, 'Il repousse si l’on replante les arbres.']] }),
    J('Le détective de l’énergie', 'Choisis 5 objets de ta maison. Quelle énergie les fait fonctionner ?', 'Exemples : lampe (électricité), voiture (essence, issue du pétrole), réchaud (gaz), lampe solaire du jardin (soleil), vélo (énergie de tes muscles).'),
    J('Devinette', 'Je ne coûte rien, je souffle fort et je fais tourner de grandes hélices blanches. Qui suis-je ?', 'Le vent (énergie éolienne).'));
  aug('S2.3', V('motion', 'Trajectoires et vitesse'),
    J('La course des voitures en papier', 'Ta voiture en papier parcourt 2 m en 4 secondes. Quelle est sa vitesse ?', '2 ÷ 4 = 0,5 m/s.'),
    J('La Lune', 'Quelle trajectoire décrit la Lune autour de la Terre ?', 'Une trajectoire presque circulaire (en un peu plus de 27 jours).'));
  aug('S2.4', V('circuit', 'En série ou en dérivation ?', { mode: 'serie' }),
    J('La guirlande', 'Sur une vieille guirlande, une seule ampoule grille et toute la guirlande s’éteint. Comment sont montées les ampoules ?', 'En série : il n’y a qu’une boucle, coupée par l’ampoule grillée.'),
    J('La maison', 'Quand tu éteins la lampe de la cuisine, le réfrigérateur s’arrête-t-il ? Pourquoi ?', 'Non : les appareils de la maison sont montés en dérivation, chacun a sa propre boucle.'));

  /* ---------------------------------------------------------------- S3 Le vivant */
  aug('S3.1', V('chain', 'Construis une chaîne alimentaire de la savane'),
    J('Le jeu de la ficelle', 'Chaque élève joue un être vivant de la savane ; on relie par une ficelle ceux qui se mangent. Que se passe-t-il si le zèbre disparaît ?', 'Le lion a moins à manger et l’herbe pousse davantage : tout le réseau est déséquilibré.'),
    J('Devinette', 'Je ne mange personne : je fabrique ma nourriture avec la lumière du Soleil, l’eau et l’air. Qui suis-je ?', 'Une plante, un producteur.'));
  aug('S3.2', V('sort', 'Menace ou protection ?', { cats: ['Menace', 'Protection'], items: [['Le braconnage des rhinocéros', 0], ['Créer un parc national', 1], ['Détruire la savane pour construire', 0], ['Réintroduire une espèce disparue d’une région', 1], ['La pollution des rivières', 0], ['Planter des espèces locales', 1], ['Introduire une plante invasive', 0, 'Elle prend la place des plantes locales du fynbos.']] }),
    J('Les « Big Five »', 'Quels sont les cinq grands animaux que les visiteurs veulent voir dans un safari ?', 'Le lion, le léopard, l’éléphant, le rhinocéros et le buffle.'),
    J('Le trésor du Cap', 'Vrai ou faux : la région du Cap compte des milliers de plantes qui n’existent nulle part ailleurs.', 'Vrai : le fynbos abrite des milliers d’espèces, dont une grande partie ne pousse nulle part ailleurs au monde.'));
  aug('S3.3', V('key', 'La clé de détermination'),
    J('L’intrus', 'Chat, baleine, requin, chauve-souris : qui est l’intrus ?', 'Le requin : c’est un poisson ; les trois autres sont des mammifères (poils, allaitement).'),
    J('Le manchot du Cap', 'Le manchot du Cap ne vole pas et nage très bien. Est-ce un oiseau ?', 'Oui : il a des plumes, c’est un oiseau (on classe selon ce que l’animal possède, pas selon ce qu’il fait).'));
  aug('S3.4', V('timeline', 'L’histoire de la vie sur Terre'),
    J('Fabrique un fossile', 'Presse un coquillage dans de la pâte à modeler, retire-le, puis coule du plâtre dans le creux. Qu’obtiens-tu ?', 'Un moulage de la coquille, comme un fossile qui garde l’empreinte d’un être vivant dans la roche.'),
    J('Humains et dinosaures', 'Les premiers humains ont-ils vu des dinosaures vivants ?', 'Non : les dinosaures (sauf les oiseaux, leurs descendants) ont disparu il y a environ 66 millions d’années ; nos premiers ancêtres sont apparus il y a environ 7 millions d’années.'));

  /* ---------------------------------------------------------------- S4 Terre et climat */
  aug('S4.1', V('climate', 'Le climat de Johannesburg et de Paris'),
    J('Météo ou climat ?', '« Demain, il y aura de l’orage à Johannesburg. » « À Johannesburg, les hivers sont secs. » Laquelle parle de météo, laquelle de climat ?', 'La première parle de météo (un jour précis), la seconde de climat (une moyenne sur de nombreuses années).'),
    J('Le pluviomètre maison', 'Avec une bouteille coupée et une règle, comment mesurer la pluie tombée ?', 'On place la bouteille dehors et on mesure en millimètres la hauteur d’eau recueillie : 1 mm de pluie = 1 mm d’eau dans le récipient à bords droits.'));
  aug('S4.2', V('greenhouse', 'L’effet de serre'),
    J('L’expérience des bocaux', 'Pose deux thermomètres au soleil, l’un dans un bocal fermé, l’autre à l’air libre. Que constates-tu après 20 minutes ?', 'Le thermomètre du bocal indique une température plus élevée : la chaleur est retenue, comme avec l’effet de serre.'),
    J('Trois gestes', 'Trouve trois gestes pour émettre moins de dioxyde de carbone à l’école.', 'Exemples : éteindre les lumières, venir à pied ou à vélo, éviter le gaspillage (papier, nourriture), trier les déchets.'));
  aug('S4.3', V('layers', 'À l’intérieur de la Terre'),
    J('L’œuf dur', 'Coupe un œuf dur en deux. À quelles couches de la Terre font penser la coquille, le blanc et le jaune ?', 'La coquille = la croûte (fine), le blanc = le manteau, le jaune = le noyau.'),
    J('Les petits séismes de Johannesburg', 'Johannesburg ressent parfois de petites secousses. À quoi peuvent-elles être liées ?', 'Surtout à l’activité des mines d’or, très profondes, qui fragilisent les roches. La ville n’est pas au bord d’une plaque.'));

  /* ---------------------------------------------------------------- S5 Corps humain et santé */
  aug('S5.1', V('plate', 'Compose un repas équilibré'),
    J('Le goûter équilibré', 'Compose un goûter avec trois familles d’aliments différentes.', 'Exemple : une pomme (fruit), un yaourt (produit laitier) et une tranche de pain (féculent), avec de l’eau.'),
    J('Vrai ou faux ?', 'Un jus de fruits peut remplacer l’eau toute la journée.', 'Faux : un jus contient beaucoup de sucre. La seule boisson indispensable est l’eau.'));
  aug('S5.2', V('seq', 'Le voyage d’une bouchée', { stages: [['👄', 'La bouche', 'Les dents broient les aliments ; la salive commence à les transformer.'], ['⬇️', 'L’œsophage', 'Un tuyau qui conduit les aliments jusqu’à l’estomac.'], ['🫃', 'L’estomac', 'Il brasse les aliments avec des sucs digestifs.'], ['🌀', 'L’intestin grêle', 'Long de 6 à 7 mètres : les nutriments traversent sa paroi et passent dans le sang (absorption).'], ['🔚', 'Le gros intestin', 'Il récupère l’eau ; les restes forment les excréments.']] }),
    J('La ficelle de 7 mètres', 'Déroule une ficelle de 7 m dans la classe. Que représente-t-elle ? Comment tient-elle dans le ventre ?', 'La longueur de l’intestin grêle (6 à 7 m). Il tient dans le ventre car il est très replié.'),
    J('Bien mâcher', 'Mâche longtemps un morceau de pain. Que remarques-tu ? Pourquoi faut-il bien mâcher ?', 'Il devient un peu sucré : la salive commence la digestion. Bien mâcher aide l’estomac et l’intestin.'));
  aug('S5.3', V('heart', 'Le cœur et la circulation'),
    J('Le pouls des sauts', 'Prends ton pouls au repos (15 secondes × 4), puis après 30 sauts. Compare.', 'Après l’effort, le cœur bat plus vite : les muscles ont besoin de plus d’oxygène.'),
    J('Le calcul du cœur', 'Au repos, ton cœur bat environ 80 fois par minute. Combien de battements en une heure ?', '80 × 60 = 4 800 battements.'));
  aug('S5.4', V('day', 'Ma journée en bonne santé'),
    J('Combien d’heures ?', 'Tu te couches à 21 h et tu te lèves à 6 h 30. Combien d’heures dors-tu ? Est-ce assez ?', '9 h 30 : c’est dans les 9 à 11 h conseillées.'),
    J('La routine du soir', 'Invente une routine du soir sans écran pour bien t’endormir.', 'Exemple : douche, brossage des dents, préparer son sac, lire un livre, lumière éteinte à la même heure.'));

  /* ---------------------------------------------------------------- S6 Objets techniques */
  aug('S6.1', V('sort', 'Contrainte mesurable ou non ?', { cats: ['Mesurable', 'Pas mesurable'], items: [['Le robot s’arrête à moins de 5 cm d’un obstacle.', 0], ['Le robot est joli.', 1, 'Chacun a son avis : on ne peut pas le mesurer.'], ['Il parcourt 1 m en moins de 30 s.', 0], ['Il est rapide.', 1, 'Combien rapide ? Il faut un chiffre.'], ['Il tient dans une boîte de 20 cm × 20 cm.', 0], ['Il coûte moins de 200 R.', 0], ['Il plaît aux enfants.', 1]] }),
    J('Le sac à goûter', 'Écris trois contraintes mesurables pour un sac à goûter.', 'Exemples : il porte au moins 500 g ; il mesure moins de 30 cm ; il se lave à 40 °C.'),
    J('Le besoin du parapluie', 'À qui le parapluie rend-il service ? Sur quoi agit-il ? Dans quel but ?', 'À une personne, sur la pluie, pour rester au sec.'));
  aug('S6.2', V('robotsense', 'Le robot et son capteur de distance'),
    J('Le robot humain', 'Un élève aux yeux bandés est le « robot ». Un camarade le guide hors d’un labyrinthe de chaises avec seulement : avancer, tourner à droite, tourner à gauche. Quelle instruction manque-t-il pour éviter les chocs ?', 'Une condition : « si obstacle devant alors tourner », grâce à un « capteur » (par exemple tendre la main).'),
    J('L’aspirateur robot', 'Comment un aspirateur robot évite-t-il les murs ?', 'Grâce à des capteurs (de distance ou de choc) et à un programme avec des conditions.'));
  aug('S6.3', V('sort', 'Bonne pratique de présentation ?', { cats: ['À faire', 'À éviter'], items: [['Regarder le public.', 0], ['Lire tout son texte sans lever les yeux.', 1], ['Montrer le robot en fonctionnement.', 0], ['Parler très vite pour finir tôt.', 1], ['Dire ce qui n’a pas marché et comment l’améliorer.', 0, 'C’est la démarche d’un ingénieur !'], ['Laisser un seul membre du groupe parler.', 1]] }),
    J('La publicité de 30 secondes', 'Présente ton robot comme dans une publicité de 30 secondes.', 'Exemple : son nom, à quoi il sert, ce qu’il sait faire (démonstration), une phrase qui donne envie.'),
    J('Les questions du public', 'Prépare deux questions que le public pourrait te poser, avec tes réponses.', 'Exemples : « Que fait-il s’il y a un mur ? » ; « Qu’amélioreriez-vous ? ».'));
})(typeof window !== 'undefined' ? window : globalThis);
