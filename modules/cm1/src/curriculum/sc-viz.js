/* CM1 sciences et technologie : une illustration interactive accessible et deux défis ludiques pour chacune des 24 séances.
   Loaded after sc.js. Widgets come from the CM2 science pack (modules/cm2/src/viz-sc.js) and viz.js. */
(function (root) {
  'use strict';
  var C = root.KN_CURRICULUM;
  var HELP = {
    water: 'on chauffe minute par minute avec un gros bouton ; l’état de l’eau est dit en mots et montré par une image ; la courbe se trace toute seule.',
    massbal: 'la balance affiche la masse avant et après : on voit que rien ne se perd, sans calcul.',
    separate: 'on peut essayer toutes les techniques sans risque ; chaque essai est expliqué en une phrase.',
    sort: 'un élément à la fois, deux à quatre choix seulement, et l’explication s’affiche après chaque réponse.',
    seq: 'une étape à la fois, avec une image, un titre court et une phrase ; on peut revenir en arrière et écouter.',
    circuit: 'on manipule le circuit sans danger ; la lampe s’allume ou non, et la phrase explique pourquoi.',
    key: 'une seule question oui / non à la fois ; le chemin suivi reste écrit.',
    plate: 'les familles d’aliments sont comptées pour l’élève ; ce qui manque est écrit.',
    day: 'la journée est dessinée comme une barre de 24 h ; chaque repère santé est écrit en clair.',
    timeline: 'une échelle familière (une journée de 24 h) rend les durées immenses compréhensibles.',
    climate: 'on touche un mois pour lire sa pluie et sa température en mots ; deux villes à comparer.'
  };
  function find(code) {
    for (var i = 0; i < C.sequences.length; i++) for (var j = 0; j < C.sequences[i].chapters.length; j++) if (C.sequences[i].chapters[j].code === code) return C.sequences[i].chapters[j];
    throw new Error('sc-viz CM1: séance inconnue ' + code);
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

  /* ---------------------------------------------------------------- S1 Matière */
  aug('S1.1', V('water', 'Chauffer et refroidir l’eau'),
    J('Le glaçon voyageur', 'Un glaçon posé au soleil devient une flaque, puis la flaque disparaît. Nomme les deux changements d’état.', 'Fusion (solide → liquide), puis évaporation (liquide → gaz).'),
    J('La fumée de la casserole', 'La « fumée » blanche au-dessus d’une casserole est-elle de la vapeur ?', 'Non : la vapeur est invisible ; ce sont de minuscules gouttes d’eau.'));
  aug('S1.2', V('massbal', 'La balance de la dissolution'),
    J('Le sucre disparu', 'Le sucre a « disparu » dans l’eau. Comment prouver qu’il est encore là, sans goûter ?', 'La balance indique la même masse ; si on fait évaporer l’eau, on retrouve le sucre.'),
    J('Le sable têtu', 'Pourquoi le sable reste-t-il au fond du verre ?', 'Il ne se dissout pas dans l’eau.'));
  aug('S1.3', V('separate', 'Séparer un mélange'),
    J('L’eau de la rivière', 'L’eau est claire après filtration. Peut-on la boire ?', 'Pas forcément : elle peut contenir des microbes invisibles.'),
    J('Le filtre à café', 'Peut-on séparer le sel de l’eau salée avec un filtre ?', 'Non : le sel est dissous ; il faut faire évaporer l’eau.'));
  aug('S1.4', V('sort', 'Preuve que l’air existe ?', { cats: ['Oui, c’est une preuve', 'Non'], items: [['Un ballon se gonfle quand on souffle dedans.', 0], ['On sent le vent sur son visage.', 0], ['Un verre retourné enfoncé dans l’eau reste sec.', 0, 'L’air occupe la place.'], ['On voit l’air à l’œil nu.', 1, 'L’air est invisible.'], ['On peut comprimer l’air d’une seringue bouchée.', 0]] }),
    J('La bouteille vide', 'Une bouteille « vide » est-elle vraiment vide ?', 'Non, elle est pleine d’air.'),
    J('Le parachute', 'Pourquoi un parachute ralentit-il la chute ?', 'L’air freine la grande toile : l’air est de la matière.'));

  /* ---------------------------------------------------------------- S2 Vivant */
  aug('S2.1', V('key', 'La clé de détermination'),
    J('L’intrus', 'Chat, baleine, chauve-souris, pigeon : qui n’est pas un mammifère ?', 'Le pigeon (il a des plumes).'),
    J('Ce qu’on a, pas ce qu’on fait', 'L’autruche ne vole pas. Est-ce quand même un oiseau ?', 'Oui : elle a des plumes.'));
  aug('S2.2', V('seq', 'La métamorphose de la grenouille', { loop: true, stages: [['🥚', 'L’œuf', 'La grenouille pond des centaines d’œufs dans l’eau.'], ['🐟', 'Le têtard', 'Il vit dans l’eau et respire avec des branchies.'], ['🦵', 'Les pattes', 'Les pattes arrière, puis avant, apparaissent ; la queue raccourcit.'], ['🐸', 'La grenouille', 'L’adulte vit dans l’eau et sur terre et respire avec des poumons.']] }),
    J('Le papillon', 'Remets dans l’ordre : papillon, chenille, œuf, chrysalide.', 'œuf, chenille, chrysalide, papillon.'),
    J('Le poussin', 'Le poussin ressemble-t-il à la poule ? Y a-t-il métamorphose ?', 'Oui, il lui ressemble : pas de métamorphose.'));
  aug('S2.3', V('seq', 'De la graine à la plante', { stages: [['🫘', 'La graine', 'Elle contient une petite plante (la plantule) et des réserves.'], ['💧', 'La germination', 'Avec de l’eau, de l’air et de la chaleur, la graine gonfle et la racine sort.'], ['🌱', 'La tige', 'La tige sort de terre et les premières feuilles apparaissent.'], ['🌿', 'La croissance', 'La plante a maintenant besoin de lumière pour grandir.'], ['🌸', 'La fleur', 'La fleur donne un fruit qui contient de nouvelles graines.']] }),
    J('Le haricot dans le placard', 'Un haricot germe-t-il dans le noir ?', 'Oui, la germination n’a pas besoin de lumière ; mais ensuite la plante pousse mal sans lumière.'),
    J('Le témoin', 'Pour prouver que l’eau est nécessaire, que doit-on comparer ?', 'Deux graines identiques, l’une avec de l’eau, l’autre sans (tout le reste pareil).'));
  aug('S2.4', V('sort', 'Vertébré ou invertébré ?', { cats: ['Vertébré', 'Invertébré'], items: [['Le chat', 0], ['L’escargot', 1, 'Il a une coquille mais pas de squelette interne.'], ['La truite', 0], ['L’araignée', 1], ['La grenouille', 0], ['Le papillon', 1]] }),
    J('Les pattes', 'Un animal a 8 pattes. Est-ce un insecte ?', 'Non, c’est une araignée (les insectes ont 6 pattes).'),
    J('La baleine', 'La baleine vit dans l’eau. Est-ce un poisson ?', 'Non, un mammifère : elle allaite ses petits et respire avec des poumons.'));

  /* ---------------------------------------------------------------- S3 Alimentation */
  aug('S3.1', V('sort', 'Dans quelle famille ?', { cats: ['Féculents', 'Fruits et légumes', 'Produits laitiers', 'Viande, poisson, œufs'], items: [['Le riz', 0], ['La carotte', 1], ['Le yaourt', 2], ['La sardine', 3], ['Le pap (bouillie de maïs)', 0], ['La mangue', 1]] }),
    J('Le petit-déjeuner', 'Pain, lait, orange : quelles familles ?', 'Féculent, produit laitier, fruit.'),
    J('Le détective des étiquettes', 'Où lit-on la composition d’un aliment ?', 'Sur l’étiquette de l’emballage.'));
  aug('S3.2', V('plate', 'Compose un repas équilibré'),
    J('Le menu à corriger', 'Frites, chips, soda, glace : que changer ?', 'Remplacer par un légume, un féculent, une protéine, un laitage et de l’eau.'),
    J('La boisson', 'Quelle est la meilleure boisson à table ?', 'L’eau.'));
  aug('S3.3', V('seq', 'Le voyage d’une bouchée', { stages: [['👄', 'La bouche', 'Les dents mâchent, la salive commence à transformer les aliments.'], ['⬇️', 'L’œsophage', 'Un tuyau conduit les aliments jusqu’à l’estomac.'], ['🫃', 'L’estomac', 'Il brasse les aliments.'], ['🌀', 'L’intestin grêle', 'Les aliments transformés passent dans le sang.'], ['🚽', 'Le gros intestin', 'Les déchets sont éliminés.']] }),
    J('Le pain sucré', 'Pourquoi un morceau de pain mâché longtemps devient-il sucré ?', 'La salive transforme l’amidon du pain en sucre.'),
    J('Le tuyau', 'Comment s’appelle le tuyau entre la bouche et l’estomac ?', 'L’œsophage.'));
  aug('S3.4', V('day', 'Ma journée en bonne santé'),
    J('Le calcul du sommeil', 'Je me couche à 20 h 30 et me lève à 6 h 30. Combien d’heures je dors ?', '10 heures : c’est bien pour mon âge.'),
    J('Les dents', 'Combien de fois par jour faut-il se brosser les dents ?', 'Au moins deux fois, deux minutes.'));

  /* ---------------------------------------------------------------- S4 Énergie et circuits */
  aug('S4.1', V('sort', 'Renouvelable ou non ?', { cats: ['Renouvelable', 'Non renouvelable'], items: [['Le soleil', 0], ['Le charbon', 1, 'Il s’est formé en millions d’années : les réserves s’épuisent.'], ['Le vent', 0], ['Le pétrole', 1], ['L’eau d’un barrage', 0], ['Le gaz', 1]] }),
    J('Les panneaux solaires', 'Pourquoi met-on des panneaux solaires sur les toits en Afrique du Sud ?', 'Le soleil est très présent et c’est une énergie renouvelable.'),
    J('Économiser', 'Cite deux gestes pour économiser l’énergie à la maison.', 'Éteindre les lumières, débrancher les appareils en veille.'));
  aug('S4.2', V('circuit', 'Le circuit et l’interrupteur', { mode: 'simple' }),
    J('La lampe qui ne s’allume pas', 'Ta lampe ne s’allume pas. Cite trois causes possibles.', 'Pile vide, lampe grillée, fil mal branché.'),
    J('La boucle', 'Pourquoi faut-il relier les deux bornes de la pile ?', 'Le courant ne circule que dans un circuit fermé.'));
  aug('S4.3', V('circuit', 'Le testeur de matériaux', { mode: 'simple' }),
    J('La clé et la gomme', 'La clé allume-t-elle la lampe du testeur ? Et la gomme ?', 'La clé (métal) oui ; la gomme non.'),
    J('Le fil électrique', 'Un fil électrique est en cuivre recouvert de plastique. Pourquoi ?', 'Le cuivre conduit le courant, le plastique protège (isolant).'));
  aug('S4.4', V('sort', 'Danger ou pas ?', { cats: ['Danger', 'Sans danger'], items: [['Mettre un objet dans une prise', 0, 'Le courant de la prise (230 V) peut tuer.'], ['Faire une expérience avec une pile de 4,5 V', 1], ['Utiliser un sèche-cheveux dans la baignoire', 0], ['Toucher un fil abîmé', 0], ['Débrancher une prise en tenant la prise, pas le fil', 1]] }),
    J('L’affiche', 'Écris une règle de sécurité pour l’électricité.', 'Par exemple : « Jamais d’appareil électrique près de l’eau. »'),
    J('Les mains mouillées', 'Pourquoi ne faut-il pas toucher un interrupteur avec les mains mouillées ?', 'L’eau conduit le courant : risque d’électrocution.'));

  /* ---------------------------------------------------------------- S5 Objets techniques */
  aug('S5.1', V('sort', 'Quel besoin ?', { cats: ['S’éclairer', 'Se déplacer', 'Communiquer'], items: [['Une lampe de poche', 0], ['Un vélo', 1], ['Un téléphone', 2], ['Une bougie', 0], ['Une trottinette', 1], ['Une lettre', 2]] }),
    J('L’objet mystère', 'Il a deux lames et sert à couper du papier. Qui est-il ?', 'Une paire de ciseaux.'),
    J('Le bon matériau', 'Pourquoi un manche de casserole n’est-il pas en métal ?', 'Il chaufferait : on se brûlerait.'));
  aug('S5.2', V('seq', 'L’histoire de l’éclairage', { stages: [['🔥', 'Le feu', 'Les premiers humains s’éclairent avec le feu.'], ['🕯️', 'La bougie', 'Pendant des siècles, on utilise bougies et lampes à huile.'], ['💡', 'L’ampoule', 'Vers 1880, l’ampoule électrique se répand.'], ['🔆', 'La DEL', 'Aujourd’hui, les DEL éclairent longtemps en consommant peu.']] }),
    J('Le plus ancien', 'Range du plus ancien au plus récent : DEL, bougie, ampoule.', 'Bougie, ampoule, DEL.'),
    J('Le téléphone de demain', 'Imagine une fonction pour le téléphone du futur.', 'Réponse libre (par exemple : se recharger avec la lumière).'));
  aug('S5.3', V('seq', 'Fabriquer un pantin articulé', { stages: [['📄', 'Lire la fiche', 'Je lis toute la fiche : matériel, outils, étapes.'], ['✂️', 'Découper', 'Je découpe le corps, les bras et les jambes dans le carton.'], ['📍', 'Percer', 'Un adulte m’aide à percer les trous aux articulations.'], ['🔩', 'Assembler', 'J’assemble avec des attaches parisiennes.'], ['✅', 'Tester', 'Je vérifie que les bras et les jambes bougent.']] }),
    J('La bonne étape', 'Que fais-tu avant de commencer à découper ?', 'Je lis toute la fiche de fabrication.'),
    J('L’articulation', 'Pourquoi utiliser une attache parisienne plutôt que de la colle ?', 'Elle permet de faire tourner la pièce : c’est une articulation.'));
  aug('S5.4', V('sort', 'De quoi est-il fait ?', { cats: ['Métal', 'Plastique', 'Bois', 'Verre'], items: [['Les lames de ciseaux', 0], ['Une règle d’écolier transparente', 1], ['Un crayon à papier', 2], ['Une bouteille de jus', 3], ['Une canette', 0]] }),
    J('Le choix', 'Pourquoi les vitres sont-elles en verre ?', 'Le verre est transparent et dur.'),
    J('Le recyclage', 'Quel matériau peut-on recycler presque à l’infini ?', 'Le verre (et l’aluminium).'));

  /* ---------------------------------------------------------------- S6 Terre et système solaire */
  aug('S6.1', V('sort', 'Étoile, planète ou satellite ?', { cats: ['Étoile', 'Planète', 'Satellite'], items: [['Le Soleil', 0], ['La Terre', 1], ['La Lune', 2], ['Mars', 1], ['Jupiter', 1]] }),
    J('La phrase magique', 'Invente une phrase dont les mots commencent comme les planètes : Me, Vé, Te, Ma, Ju, Sa, U, Ne.', 'Réponse libre, par exemple : « Mon Vélo Te Mène Jusqu’à Sa Une Nuit. »'),
    J('La lumière de la Lune', 'La Lune brille-t-elle par elle-même ?', 'Non : elle renvoie la lumière du Soleil.'));
  aug('S6.2', V('seq', 'Une journée de rotation', { loop: true, stages: [['🌅', 'Le matin', 'Johannesburg arrive du côté éclairé par le Soleil.'], ['☀️', 'Midi', 'Johannesburg est face au Soleil.'], ['🌇', 'Le soir', 'Johannesburg passe du côté sombre.'], ['🌙', 'La nuit', 'Johannesburg est du côté non éclairé. La Terre a fait un tour en 24 heures.']] }),
    J('Sydney', 'Quand il est midi à Johannesburg, fait-il jour ou nuit à Sydney (Australie) ?', 'Il fait déjà nuit (environ 20 h) : Sydney est plus à l’est.'),
    J('Qui tourne ?', 'Le Soleil tourne-t-il autour de la Terre chaque jour ?', 'Non : c’est la Terre qui tourne sur elle-même.'));
  aug('S6.3', V('climate', 'Le climat de Johannesburg et de Paris'),
    J('Noël au soleil', 'Pourquoi Noël est-il en été à Johannesburg ?', 'Johannesburg est dans l’hémisphère Sud : les saisons sont inversées.'),
    J('Juillet', 'En juillet, quelle saison à Paris ? À Johannesburg ?', 'L’été à Paris ; l’hiver à Johannesburg.'));
  aug('S6.4', V('sort', 'Rotation, révolution ou inclinaison ?', { cats: ['Rotation (24 h)', 'Révolution (1 an)', 'Inclinaison de l’axe'], items: [['L’alternance du jour et de la nuit', 0], ['La durée d’une année', 1], ['Les saisons', 2, 'Avec la révolution, l’inclinaison crée les saisons.'], ['Le Soleil semble se lever à l’est', 0], ['Les saisons inversées entre Paris et Johannesburg', 2]] }),
    J('Les tours', 'Combien de tours la Terre fait-elle sur elle-même en une semaine ?', '7 tours.'),
    J('L’année', 'Combien de temps la Terre met-elle pour faire le tour du Soleil ?', 'Un an, environ 365 jours.'));
})(typeof window !== 'undefined' ? window : globalThis);
