/* CM1 : sujets d’évaluation complets, pour la classe et pour l’impression. Loaded last. For each sequence, every part of the
   evaluation (same order, same points as in the sequence file) gets the real task given to pupils and its answer key. */
(function (root) {
  'use strict';
  var C = root.KN_CURRICULUM;
  function E(id, parts) {
    var s = C.sequences.filter(function (x) { return x.id === id; })[0];
    if (!s || !s.examen) throw new Error('exams CM1: pas d’évaluation pour ' + id);
    if (s.examen.parts.length !== parts.length) throw new Error('exams CM1: ' + id + ' a ' + s.examen.parts.length + ' parties');
    s.examen.parts.forEach(function (p, i) { p.task = parts[i][0]; p.corr = parts[i][1]; });
  }

  var CONTE = 'Texte : « Il était une fois un meunier si pauvre qu’il ne laissa à son plus jeune fils qu’un chat. Le garçon pleurait : “Que vais-je devenir ?” Le chat lui dit : “Donnez-moi un sac et une paire de bottes, et vous verrez.” Grâce à ses ruses, le chat trompa un ogre, le changea en souris et le mangea. Le jeune homme devint le marquis de Carabas et épousa la fille du roi. »';
  E('F1', [
    [CONTE + ' (1) Qui sont les personnages ? (2) Que reçoit le plus jeune fils ? (3) Comment se termine l’histoire ? Cite le texte.', '(1) Le meunier, son plus jeune fils, le chat, l’ogre, le roi et sa fille. (2) Un chat. (3) Il épouse la fille du roi : « épousa la fille du roi ».'],
    ['Au début, que ressent le jeune fils ? Cite l’indice qui le montre.', 'Il est triste et inquiet : « Le garçon pleurait », « Que vais-je devenir ? ».'],
    ['Remets dans l’ordre et nomme les étapes : le chat trompe l’ogre / le meunier meurt / le fils épouse la princesse / le chat demande des bottes / le fils est triste.', 'Situation initiale : le meunier meurt ; problème : le fils est triste (pauvre) ; aventures : le chat demande des bottes, le chat trompe l’ogre ; fin : le fils épouse la princesse.'],
    ['« Un renard affamé voit des raisins trop hauts. Il dit : “Ils sont trop verts, bons pour des goujats.” » Reformule la morale de cette fable.', 'Quand on ne peut pas avoir quelque chose, on fait semblant de ne pas en vouloir (on se console en le critiquant).']]);
  E('F2', [
    ['Donne l’infinitif et le groupe : nous finissons, ils prennent, tu chantes, elle va, vous criez, je grandis.', 'finir (2e), prendre (3e), chanter (1er), aller (3e), crier (1er), grandir (2e).'],
    ['Conjugue au présent puis au futur, à la personne indiquée : être (nous), avoir (ils), aller (tu), chanter (je).', 'Nous sommes / serons ; ils ont / auront ; tu vas / iras ; je chante / chanterai.'],
    ['Mets à l’imparfait : « Le soir, les enfants jouent dans la cour. Le chien court après la balle. Nous regardons le ciel. Il fait beau. Tu ris. »', 'Les enfants jouaient ; le chien courait ; nous regardions ; il faisait beau ; tu riais.'],
    ['Mets au passé composé : (1) Je mange une pomme. (2) Elles partent tôt. (3) Tu finis ton travail. (4) Nous allons au parc. (5) Il voit un film. (6) Léa arrive à l’heure.', '(1) J’ai mangé. (2) Elles sont parties. (3) Tu as fini. (4) Nous sommes allé(e)s. (5) Il a vu. (6) Léa est arrivée.']]);
  E('F3', [
    ['Donne le type : (1) Ferme la porte. (2) Quelle heure est-il ? (3) Le chat dort. (4) Quel beau temps ! Puis mets (3) et (1) à la forme négative.', '(1) injonctive (2) interrogative (3) déclarative (4) exclamative. Le chat ne dort pas. Ne ferme pas la porte.'],
    ['Donne la classe des mots soulignés : « Le **petit** chien **aboie** **souvent** devant **la** **maison**. »', 'petit : adjectif ; aboie : verbe ; souvent : adverbe ; la : déterminant ; maison : nom.'],
    ['Souligne le verbe et encadre le sujet : (1) Les oiseaux chantent. (2) Demain, ma sœur part. (3) Dans la forêt vivent des loups. (4) Tu lis. (5) Le maître et les élèves sortent.', 'Sujets : les oiseaux ; ma sœur ; des loups (sujet inversé) ; tu ; le maître et les élèves. Verbes : chantent, part, vivent, lis, sortent.'],
    ['Repère le COD et les compléments de phrase : (1) Léo mange une pomme dans la cour. (2) Le soir, nous regardons un film. (3) Elle range ses livres. (4) Au marché, papa achète des fruits.', 'COD : une pomme ; un film ; ses livres ; des fruits. Compléments de phrase : dans la cour ; le soir ; au marché.']]);
  E('F4', [
    ['Écris le plan de ton histoire : situation de départ, problème, aventures, solution, fin (une ligne chacun).', 'Cinq étapes présentes et cohérentes avec le début imposé.'],
    ['Écris un récit de 10 à 12 lignes qui commence par « Ce jour-là, la porte du grenier était ouverte… ».', 'Récit au passé (imparfait et passé simple ou passé composé), qui suit le plan ; personnages et lieu décrits ; une fin claire.'],
    ['Relis-toi avec la grille : majuscules, points, accords sujet-verbe. Corrige au moins trois erreurs.', 'Phrases commencent par une majuscule et finissent par un point ; verbes accordés.'],
    ['Présentation : un paragraphe par étape, écriture lisible, titre.', 'Paragraphes visibles, texte propre, titre présent.']]);
  E('F5', [
    ['Récite le poème appris en classe, avec expression.', 'Texte su sans erreur ; voix audible ; pauses aux fins de vers ; ton adapté.'],
    ['Poème : « Le soleil est rond / Comme un gros ballon / Il chauffe la plaine / Et sèche la fontaine. » Compte les vers et les strophes, souligne les rimes.', '4 vers, 1 strophe ; rimes : rond / ballon, plaine / fontaine.'],
    ['Écris quatre vers sur le modèle « Si j’étais… » (par exemple « Si j’étais un nuage… »).', 'Quatre vers commençant par « Si j’étais », avec au moins une rime et une image.']]);
  E('F6', [
    ['Dans ton manuel de sciences, utilise le sommaire et l’index pour trouver : la page sur les volcans et la définition du mot « fossile ».', 'Le sommaire donne le chapitre et la page ; l’index renvoie à la page du mot « fossile ».'],
    ['Texte : « Les abeilles vivent en colonie dans une ruche. La reine pond les œufs. Les ouvrières récoltent le nectar des fleurs et fabriquent le miel. Les faux bourdons sont les mâles. » (1) Où vivent les abeilles ? (2) Qui pond ? (3) Que font les ouvrières ? (4) Qui sont les faux bourdons ?', '(1) Dans une ruche, en colonie. (2) La reine. (3) Elles récoltent le nectar et fabriquent le miel. (4) Les mâles.'],
    ['Prends des notes sur ce texte : seulement les mots importants, sous forme de liste.', 'Exemple : ruche ; reine → œufs ; ouvrières → nectar, miel ; faux bourdons = mâles.'],
    ['Rédige une fiche « Les abeilles » de cinq lignes à partir de tes notes.', 'Phrases complètes reprenant les quatre informations, avec un titre.']]);
  E('F7', [
    ['Dictée : « Les enfants sont partis tôt ce matin. Ils ont marché longtemps sur le chemin. À midi, ils se sont arrêtés près d’une rivière. Leurs sacs étaient lourds, mais ils étaient heureux. Le soleil brillait et les oiseaux chantaient. »', 'Accords : partis, arrêtés (avec être, au pluriel) ; leurs sacs ; lourds, heureux ; brillait, chantaient ; homophones : ont, sont, et.'],
    ['Mets au pluriel : un cheval blanc ; le beau jardin ; mon nouveau jeu. Mets au féminin : un acteur célèbre ; un ami gentil.', 'des chevaux blancs ; les beaux jardins ; mes nouveaux jeux ; une actrice célèbre ; une amie gentille.'],
    ['Accorde le verbe au présent : (1) Les filles (jouer) au ballon. (2) Mon frère et moi (aller) à la piscine. (3) Tu (finir) tes devoirs. (4) Les chats de la voisine (dormir).', 'jouent ; allons ; finis ; dorment.'],
    ['Complète avec a/à, et/est, son/sont, on/ont : (1) Il … parti … l’école. (2) Mes amis … là. (3) … a gagné ! (4) Ils … faim. (5) Le ciel … bleu … gris. (6) Il prend … sac.', '(1) est, à (2) sont (3) On (4) ont (5) est, et (6) son.']]);
  E('F8', [
    ['Trie en deux familles : terre, chanter, terrain, chanson, enterrer, chanteur. Puis décompose : redire, lavage, impossible, jardinier.', 'Famille de terre : terre, terrain, enterrer. Famille de chant : chanter, chanson, chanteur. re + dire ; lav + age ; im + possible ; jardin + ier.'],
    ['Remplace « dire » par des synonymes : « Il dit bonjour. Elle dit un secret. Il dit son poème. » Donne le contraire de : grand, ouvrir, gentil, monter.', 'Il salue ; elle chuchote (confie) un secret ; il récite son poème. Petit, fermer, méchant, descendre.'],
    ['Explique : « avoir un chat dans la gorge », « tomber dans les pommes », « poser un lapin ». Cherche « bavard » et « mélancolique » dans le dictionnaire et recopie une définition.', 'Être enroué ; s’évanouir ; ne pas venir à un rendez-vous. Définitions recopiées du dictionnaire.'],
    ['Présente le roman lu en classe : titre, auteur, personnage principal, début de l’histoire, ton avis justifié.', 'Les cinq éléments présents ; avis appuyé sur une raison.']]);

  E('M1', [
    ['Écris en chiffres : soixante-douze mille quatre cent cinq ; trois cent mille vingt. Écris en lettres : 84 200 ; 507 060.', '72 405 ; 300 020 ; quatre-vingt-quatre mille deux cents ; cinq cent sept mille soixante.'],
    ['Dans 638 457 : quel est le chiffre des milliers ? le nombre de milliers ? le chiffre des centaines ? le nombre de centaines ?', '8 ; 638 ; 4 ; 6 384.'],
    ['Range dans l’ordre croissant : 405 210 ; 450 120 ; 45 012 ; 450 012 ; 405 120 ; 54 210.', '45 012 < 54 210 < 405 120 < 405 210 < 450 012 < 450 120.'],
    ['Encadre 72 485 entre deux milliers ; arrondis 38 700 au millier ; arrondis 527 800 à la dizaine de mille ; place 25 000 et 75 000 sur une droite de 0 à 100 000.', '72 000 < 72 485 < 73 000 ; 39 000 ; 530 000 ; 25 000 au quart, 75 000 aux trois quarts.']]);
  E('M2', [
    ['Calcule de tête : 398 + 245 ; 1 000 − 375 ; 650 + 350 ; 2 000 − 1 250 ; 99 + 467 ; 840 − 199.', '643 ; 625 ; 1 000 ; 750 ; 566 ; 641.'],
    ['Pose et calcule : 4 528 + 3 694 ; 7 004 − 2 658 ; 12 345 + 8 765 ; 10 000 − 4 728.', '8 222 ; 4 346 ; 21 110 ; 5 272.'],
    ['Un car a 52 places. 18 élèves de CM1, 23 de CM2 et 4 adultes montent. Combien de places restent libres ?', '18 + 23 + 4 = 45 ; 52 − 45 = 7 places libres.'],
    ['Diagramme des fruits préférés : mangue 8, pomme 5, banane 7, orange 4. Quel est le fruit préféré ? Combien d’élèves ont répondu ? Combien d’élèves de plus pour la mangue que pour l’orange ?', 'La mangue ; 24 élèves ; 4 de plus.']]);
  E('M3', [
    ['Calcule : 7 × 8 ; 6 × 9 ; 8 × 8 ; 9 × 7 ; 6 × 7 ; 4 × 9 ; 8 × 6 ; 7 × 7 ; 9 × 9 ; 5 × 8.', '56 ; 54 ; 64 ; 63 ; 42 ; 36 ; 48 ; 49 ; 81 ; 40.'],
    ['Calcule : 45 × 10 ; 63 × 100 ; 7 × 1 000 ; 30 × 7 ; 40 × 60 ; 250 × 4.', '450 ; 6 300 ; 7 000 ; 210 ; 2 400 ; 1 000.'],
    ['Pose et calcule : 324 × 6 ; 43 × 26 ; 205 × 34.', '1 944 ; 1 118 ; 6 970.'],
    ['(1) Une boîte contient 24 crayons. Combien de crayons dans 15 boîtes ? (2) Le billet de musée coûte 35 R. Combien pour 28 élèves ?', '(1) 360 crayons. (2) 980 R.']]);
  E('M4', [
    ['(1) 38 bonbons partagés entre 5 enfants : combien chacun ? combien en reste-t-il ? (2) 29 billes rangées par paquets de 4 : combien de paquets complets ?', '(1) 7 chacun, reste 3. (2) 7 paquets (reste 1).'],
    ['Calcule le quotient et le reste : 58 ÷ 7 ; 45 ÷ 6. Pose : 856 ÷ 4. Écris l’égalité de la division de 58 par 7.', '8 reste 2 ; 7 reste 3 ; 214 reste 0 ; 58 = (7 × 8) + 2.'],
    ['Parmi 142, 355, 600, 503, 1 230, 87 : lesquels sont divisibles par 2 ? par 5 ? par 10 ?', 'Par 2 : 142, 600, 1 230 ; par 5 : 355, 600, 1 230 ; par 10 : 600, 1 230.'],
    ['Complète le tableau (crêpes → œufs) : 4 → 2 ; 8 → … ; 2 → … ; 12 → … Puis : 3 cahiers coûtent 18 R ; combien coûtent 7 cahiers ?', '4 ; 1 ; 6. 6 R le cahier : 42 R.']]);
  E('M5', [
    ['Dessine et colorie : 3/4 d’un rectangle, 2/5 d’une bande, 1/2 d’un disque, 5/8 d’une bande. Écris en lettres 3/4 et 2/5.', 'Parts égales respectées. Trois quarts ; deux cinquièmes.'],
    ['Sur une droite graduée de 0 à 2 partagée en quarts, place 1/4, 3/4, 4/4, 5/4 et 7/4.', '4/4 = 1 ; 5/4 et 7/4 entre 1 et 2.'],
    ['Compare avec < , > ou = : 3/8 … 5/8 ; 7/4 … 1 ; 1/3 … 1/5 ; 6/6 … 1 ; 2/3 … 1.', '< ; > ; > ; = ; <.'],
    ['Complète : 1/10 = …/100 ; 3/10 = …/100. Décompose 127/100 et 235/100.', '10 ; 30 ; 1 + 2/10 + 7/100 ; 2 + 3/10 + 5/100.']]);
  E('M6', [
    ['Écris avec une virgule : 45/10 ; 347/100 ; 7/100 ; 1 205/100.', '4,5 ; 3,47 ; 0,07 ; 12,05.'],
    ['Décompose : 3,45 ; 5,08 ; 12,7.', '3 + 4/10 + 5/100 ; 5 + 8/100 ; 12 + 7/10.'],
    ['Range dans l’ordre croissant : 2,8 ; 2,15 ; 2,08 ; 2,5 ; 2,51 ; 2,1.', '2,08 < 2,1 < 2,15 < 2,5 < 2,51 < 2,8.'],
    ['Pose et calcule : 15,6 + 4,75 ; 20 − 7,35. Problème : un sandwich coûte 32,50 R et un jus 12,75 R. Tu paies avec un billet de 50 R. Combien te rend-on ?', '20,35 ; 12,65. 45,25 R dépensés ; on rend 4,75 R.']]);
  E('M7', [
    ['Convertis : 3 m 45 cm = … cm ; 2,5 km = … m ; 250 cm = … m ; 4 m 7 cm = … cm ; 3 500 m = … km.', '345 cm ; 2 500 m ; 2,5 m ; 407 cm ; 3,5 km.'],
    ['Convertis : 2 kg = … g ; 2,5 kg = … g ; 1 500 g = … kg ; 1 L = … cL ; 1,5 L = … cL.', '2 000 g ; 2 500 g ; 1,5 kg ; 100 cL ; 150 cL.'],
    ['Calcule la durée : de 9 h 45 à 11 h 20 ; de 14 h à 15 h 45 ; de 10 h 40 à 12 h 15.', '1 h 35 min ; 1 h 45 min ; 1 h 35 min.'],
    ['Un ruban mesure 2 m. On en coupe 35 cm puis 80 cm. Quelle longueur reste-t-il ? Réponds en cm puis en m.', '200 − 115 = 85 cm, soit 0,85 m.']]);
  E('M8', [
    ['Trace une droite (d). Trace une droite perpendiculaire à (d) passant par un point A, puis une droite parallèle à (d) passant par un point B.', 'Angle droit vérifié à l’équerre ; parallèle construite avec deux perpendiculaires ou règle et équerre.'],
    ['Construis un rectangle de 6 cm sur 4 cm, puis un cercle de centre O et de rayon 3 cm. Quel est le diamètre du cercle ?', 'Angles droits et longueurs exacts au millimètre ; diamètre 6 cm.'],
    ['Classe ces angles : 30°, 90°, 120°, 45°, 150°, angle d’un coin de feuille.', 'Aigus : 30°, 45° ; droits : 90°, le coin de feuille ; obtus : 120°, 150°.'],
    ['Sur quadrillage, complète la figure par symétrie (axe vertical) ; indique combien d’axes ont un carré, un rectangle, un triangle équilatéral.', 'Chaque point reporté à la même distance de l’axe ; 4 ; 2 ; 3.']]);
  E('M9', [
    ['Calcule le périmètre : carré de 5 cm de côté ; rectangle de 12 cm sur 5 cm ; triangle de côtés 3 cm, 4 cm, 5 cm.', '20 cm ; 34 cm ; 12 cm.'],
    ['Calcule l’aire : rectangle de 6 cm sur 4 cm ; carré de 8 cm de côté ; figure de 12 carreaux de 1 cm² sur quadrillage.', '24 cm² ; 64 cm² ; 12 cm².'],
    ['(1) Pour entourer un jardin de grillage, calcule-t-on le périmètre ou l’aire ? (2) Un jardin carré a un périmètre de 36 m : quel est son côté ? quelle est son aire ?', '(1) Le périmètre. (2) 9 m ; 81 m².'],
    ['Donne le nombre de faces, d’arêtes et de sommets du cube et du pavé droit. Six carrés alignés forment-ils un patron de cube ? Pourquoi ?', 'Cube et pavé : 6 faces, 12 arêtes, 8 sommets. Non : en pliant, deux faces se superposent et il manque des faces.']]);

  E('S1', [
    ['Complète le schéma avec : fusion, solidification, évaporation, condensation. À quelle température la glace fond-elle ? L’eau bout-elle (au niveau de la mer) ?', 'Solide → liquide : fusion ; liquide → solide : solidification ; liquide → gaz : évaporation ; gaz → liquide : condensation. 0 °C ; 100 °C.'],
    ['Se dissout ou ne se dissout pas dans l’eau : sel, sable, sucre, huile, cailloux.', 'Se dissolvent : sel, sucre. Ne se dissolvent pas : sable, huile, cailloux.'],
    ['Décris en trois étapes comment rendre limpide une eau boueuse.', 'Laisser reposer (décantation), verser doucement dans un filtre (filtration), récupérer l’eau claire (qui n’est pas forcément potable).'],
    ['On enfonce un verre retourné dans une bassine : l’intérieur reste sec. Explique.', 'Le verre est plein d’air ; l’air occupe la place et empêche l’eau d’entrer : l’air est de la matière.']]);
  E('S2', [
    ['Classe dans le tableau (vertébré / invertébré ; poils, plumes, 6 pattes, 8 pattes) : chat, pigeon, escargot, araignée, papillon, baleine, truite, chauve-souris.', 'Vertébrés : chat, pigeon, baleine, truite, chauve-souris (poils : chat, baleine, chauve-souris ; plumes : pigeon). Invertébrés : escargot, araignée (8 pattes), papillon (6 pattes).'],
    ['Remets dans l’ordre le cycle du papillon et celui de la grenouille.', 'Œuf → chenille → chrysalide → papillon ; œuf → têtard → grenouille.'],
    ['Pot A : graines + coton humide au chaud. Pot B : graines + coton sec au chaud. Seules les graines du pot A germent. Que conclus-tu ?', 'L’eau est nécessaire à la germination (le pot B sert de témoin).'],
    ['Définis : vertébré, métamorphose, germination, mammifère.', 'Animal à squelette interne ; changement complet de forme ; développement de la graine en plantule ; animal à poils qui allaite ses petits.']]);
  E('S3', [
    ['Classe dans les familles : riz, carotte, yaourt, poulet, pain, mangue, fromage, sardine, huile, bonbons.', 'Féculents : riz, pain ; fruits et légumes : carotte, mangue ; produits laitiers : yaourt, fromage ; viande, poisson, œufs : poulet, sardine ; matières grasses : huile ; produits sucrés : bonbons.'],
    ['Menu : frites, chips, soda, glace. Corrige-le pour qu’il soit équilibré et explique.', 'Exemple : salade, poulet et riz, yaourt, fruit, eau ; on ajoute légumes et protéines, on limite gras et sucre, on boit de l’eau.'],
    ['Légende le tube digestif : bouche, œsophage, estomac, intestin grêle, gros intestin. Où les aliments passent-ils dans le sang ?', 'Ordre de haut en bas ; dans l’intestin grêle.'],
    ['Donne deux conseils pour être en bonne santé et justifie-les.', 'Exemples : dormir environ 10 h (le corps récupère) ; se brosser les dents deux fois par jour (contre les caries) ; bouger une heure par jour.']]);
  E('S4', [
    ['Classe : soleil, charbon, vent, pétrole, eau d’un barrage, gaz.', 'Renouvelables : soleil, vent, eau ; non renouvelables : charbon, pétrole, gaz.'],
    ['Dessine le schéma normalisé d’un circuit avec une pile, une lampe et un interrupteur fermé. Que se passe-t-il si on ouvre l’interrupteur ?', 'Boucle fermée pile – interrupteur – lampe ; interrupteur ouvert : circuit ouvert, la lampe s’éteint.'],
    ['Conducteur ou isolant : clé en fer, règle en plastique, mine de crayon, bois, papier d’aluminium, verre.', 'Conducteurs : clé, mine de crayon, aluminium ; isolants : plastique, bois, verre.'],
    ['Cite trois dangers de l’électricité à la maison.', 'Objet dans une prise ; appareil électrique près de l’eau ; fil abîmé (ou multiprises surchargées).']]);
  E('S5', [
    ['Pour chaque objet, donne le besoin : lampe de poche, vélo, téléphone.', 'S’éclairer ; se déplacer ; communiquer à distance.'],
    ['Pourquoi : le manche d’une casserole est en bois ou en plastique ? les lames de ciseaux sont en métal ? une vitre est en verre ?', 'Isolant de la chaleur ; dur et coupant ; transparent.'],
    ['Range du plus ancien au plus récent : DEL, bougie, ampoule électrique, lampe à huile.', 'Bougie, lampe à huile, ampoule électrique, DEL.'],
    ['Écris la fiche de fabrication d’un pantin articulé : matériel, outils et quatre étapes.', 'Carton, attaches parisiennes ; ciseaux, perforatrice ; lire, découper, percer, assembler, tester.']]);
  E('S6', [
    ['Range les planètes en partant du Soleil : Terre, Mars, Mercure, Vénus. Le Soleil est-il une étoile ou une planète ? Et la Lune ?', 'Mercure, Vénus, Terre, Mars. Le Soleil est une étoile ; la Lune un satellite.'],
    ['Dessine la Terre éclairée par le Soleil et colorie la zone de nuit. Écris une phrase pour expliquer le jour et la nuit.', 'La moitié opposée au Soleil est dans la nuit ; la Terre tourne sur elle-même en 24 heures.'],
    ['En décembre, quelle saison à Paris ? à Johannesburg ? Qu’est-ce qui cause les saisons ?', 'Hiver à Paris ; été à Johannesburg ; l’inclinaison de l’axe de la Terre pendant sa révolution autour du Soleil.'],
    ['Avec une lampe et un globe, on montre le jour et la nuit. Cite une chose que la maquette ne montre pas bien.', 'Les distances et les tailles réelles (le Soleil est bien plus grand et plus loin).']]);

  E('H1', [
    ['Place sur la frise : Alésia (52 av. J.-C.) ; l’an 1 ; la construction du pont du Gard (vers 50 apr. J.-C.) ; aujourd’hui.', 'Alésia avant l’an 1 ; le pont du Gard juste après ; aujourd’hui à droite.'],
    ['Définis : oppidum, druide, Gallo-Romains.', 'Ville gauloise fortifiée ; prêtre et savant gaulois ; Gaulois qui ont adopté le mode de vie romain.'],
    ['Photo du pont du Gard : qu’est-ce que ce monument ? À quoi servait-il ? Qui l’a construit ?', 'Un aqueduc ; à transporter l’eau jusqu’à la ville de Nîmes ; les Romains.'],
    ['Raconte en cinq lignes la bataille d’Alésia.', 'En 52 av. J.-C., Jules César assiège Vercingétorix dans Alésia ; les Gaulois sont affamés ; Vercingétorix se rend ; la Gaule devient romaine.']]);
  E('H2', [
    ['Place sur la frise : Charlemagne empereur (800) ; baptême de Clovis (vers 496) ; Louis IX (XIIIe siècle).', 'Clovis, puis Charlemagne, puis Louis IX.'],
    ['Définis : seigneur, corvée, donjon.', 'Noble qui domine une seigneurie ; travail gratuit dû au seigneur ; tour principale du château fort.'],
    ['Enluminure des moissons : décris ce que font les personnages et explique ce qu’elle montre de la société.', 'Les paysans moissonnent près du château ; ils travaillent la terre du seigneur qui les protège.'],
    ['Raconte en cinq lignes qui était Charlemagne.', 'Roi des Francs couronné empereur par le pape à Rome en 800 ; il agrandit son empire et développe les écoles.']]);
  E('H3', [
    ['Place sur la frise : 1789 ; 1515 ; 1598 ; le règne de Louis XIV (1661-1715).', '1515 (Marignan), 1598 (édit de Nantes), Louis XIV, 1789.'],
    ['Définis : Renaissance, tolérance, monarchie absolue.', 'Renouveau des arts et des sciences ; accepter des croyances différentes ; le roi a tous les pouvoirs.'],
    ['Portrait de Louis XIV par Rigaud : relève trois symboles du pouvoir et explique-les.', 'Couronne (le roi), sceptre (le commandement), épée (la guerre et la justice), manteau à fleurs de lys (la monarchie française).'],
    ['Raconte en cinq lignes l’édit de Nantes ou le 14 juillet 1789.', 'Henri IV met fin aux guerres de religion en 1598 et permet aux protestants de pratiquer leur culte ; ou le peuple de Paris prend la Bastille le 14 juillet 1789.']]);
  E('G1', [
    ['Sur le plan du quartier, décris l’itinéraire de l’école au parc avec les points cardinaux ; explique deux symboles de la légende.', 'Itinéraire avec nord, sud, est, ouest ; symboles expliqués (par exemple croix = hôpital, vert = parc).'],
    ['Range du plus petit au plus grand : Afrique du Sud, Gauteng, mon quartier, Afrique, Johannesburg.', 'Mon quartier, Johannesburg, Gauteng, Afrique du Sud, Afrique.'],
    ['Photo de Johannesburg : décris le premier plan et l’arrière-plan ; centre-ville ou quartier résidentiel ?', 'Description par plans ; tours et bureaux : centre ; maisons et jardins : quartier résidentiel.'],
    ['Réalise le croquis du quartier de l’école : titre, légende (habitations, école, parc, routes), couleurs.', 'Titre et légende présents ; couleurs logiques ; tracé soigné.']]);
  E('G2', [
    ['Classe les photos de logements : immeuble, maison individuelle, ferme, logement de township. Où trouve-t-on surtout chacun ?', 'Immeuble : centre-ville ; maison : périphérie ; ferme : campagne ; township : quartiers à la périphérie des villes.'],
    ['Classe ces métiers par secteur : agriculteur, mineur, enseignante, ouvrier, médecin, éleveur.', 'Agriculture : agriculteur, éleveur ; industrie : mineur, ouvrier ; services : enseignante, médecin.'],
    ['Donne un avantage et un inconvénient de la voiture et des transports en commun.', 'Voiture : pratique / pollue et embouteillages ; transports en commun : polluent moins / horaires fixes.'],
    ['Décris ta ville en cinq lignes : logement, travail, déplacements, loisirs.', 'Quatre thèmes abordés avec des exemples précis.']]);
  E('G3', [
    ['Lis les étiquettes : bananes (Mozambique), thé (Kenya), téléphone (Chine), pommes (Cap-Occidental). Quels produits sont importés ? Lequel est local ?', 'Importés : bananes, thé, téléphone ; local : pommes.'],
    ['Remets dans l’ordre le circuit de l’eau : robinet, station d’épuration, barrage, usine de traitement, rivière.', 'Barrage, usine de traitement, robinet, station d’épuration, rivière.'],
    ['Propose trois gestes pour consommer de façon responsable.', 'Fermer le robinet ; trier ses déchets ; acheter local ou réparer au lieu de jeter.'],
    ['Pourquoi faut-il consommer de façon responsable ? Réponds en cinq lignes.', 'Les ressources (eau, énergie) sont limitées ; les déchets et le transport polluent ; on protège la planète et les générations futures.']]);

  E('L1', [
    ['Écoute (lue par l’enseignant) : « Hello! My name is Sam. I am nine years old. I live in Durban. I have got one brother and two sisters. » Note : le nom, l’âge, la ville, la famille.', 'Sam ; 9 ans ; Durban ; un frère, deux sœurs.'],
    ['Écris en chiffres les nombres dictés : thirteen, thirty, forty-five, seventy, one hundred.', '13 ; 30 ; 45 ; 70 ; 100.'],
    ['Complète : (1) I … ten years old. (2) She … got a dog. (3) They … my friends. (4) He … my brother.', '(1) am (2) has (3) are (4) is.'],
    ['Présente-toi en 30 secondes : nom, âge, ville, famille.', 'Quatre informations avec My name is…, I am…, I live in…, I have got….']]);
  E('L2', [
    ['Écoute : « I get up at seven o’clock. I go to school at half past seven. I have lunch at twelve. I go to bed at eight. » Note les heures de chaque action.', '7 h ; 7 h 30 ; 12 h ; 20 h.'],
    ['Écris en anglais : 9 h ; 7 h 30 ; 3 h 15 ; 4 h 45.', 'nine o’clock ; half past seven ; quarter past three ; quarter to five.'],
    ['Complète avec there is / there are, puis mets à la 3e personne : (1) … a park. (2) … two shops. (3) I play football → He … (4) I go to school → She …', '(1) There is (2) There are (3) plays football (4) goes to school.'],
    ['Décris ta ville en cinq phrases (there is / there are).', 'Phrases correctes avec lieux de la ville.']]);
})(typeof window !== 'undefined' ? window : globalThis);
