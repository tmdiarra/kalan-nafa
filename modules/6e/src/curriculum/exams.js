/* 6e : sujets d’évaluation complets et corrigés pour la classe et l'impression. Loaded last. */
(function (root) {
  'use strict';
  var C = root.KN_CURRICULUM;
  function E(id, parts) {
    var s = C.sequences.filter(function (x) { return x.id === id; })[0];
    if (!s || !s.examen) throw new Error('exams 6e: pas d’évaluation pour ' + id);
    if (s.examen.parts.length !== parts.length) throw new Error('exams 6e: ' + id + ' a ' + s.examen.parts.length + ' parties');
    s.examen.parts.forEach(function (p, i) { p.task = parts[i][0]; p.corr = parts[i][1]; });
  }

  /* ---------------- Français F1 à F7 ---------------- */
  E('F1', [
    ['Texte : Hésiode raconte le combat d’Héraclès contre l’Hydre de Lerne. Pourquoi le combat est-il si périlleux pour le héros ? Relève deux caractéristiques monstrueuses précises.', 'L’Hydre possède de multiples têtes venimeuses : lorsqu’Héraclès en tranche une, deux nouvelles têtes repoussent immédiatement ; de plus, son haleine exhale un poison mortel qui asphyxie quiconque l’approche.'],
    ['Relève dans le texte une comparaison saisissante et deux expansions du nom qualifiant la créature.', 'Comparaison : « semblable à un serpent furieux dressé vers le ciel » ; expansions du nom : « le monstre aux cent têtes immortelles », « son venin destructeur ».'],
    ['Donne la classe grammaticale des mots soulignés et justifie l’accord du groupe nominal « ces bêtes terrifiantes ».', 'ces : déterminant démonstratif masculin/féminin pluriel ; bêtes : nom commun féminin pluriel ; terrifiantes : adjectif qualificatif féminin pluriel accordé avec le nom bêtes.'],
    ['En six à huit lignes, rédige le portrait descriptif de l’apparition d’un monstre aquatique hybride en utilisant le champ lexical de la peur et deux comparaisons.', 'Texte descriptif fluide : créature combinant écailles de poisson et tentacules gluants, yeux phosphorescents brillant comme des braises, souffle fétide, syntaxe riche et orthographe soignée.']
  ]);

  E('F2', [
    ['D’après l’extrait du Popol Vuh maya, pourquoi les dieux créateurs détruisent-ils les hommes de bois qu’ils avaient façonnés ? Justifie par une citation.', 'Les hommes de bois ne possédaient ni cœur ni pensée vivante ; ils marchaient sans but et ne savaient ni louer ni remercier leurs créateurs, ce qui provoqua la colère des dieux qui envoyèrent un déluge de résine.'],
    ['Donne l’étymologie et la définition exacte du mot « cosmogonie », puis emploie-le dans une phrase personnelle.', 'Cosmos (l’univers ordonné) et gonos (la naissance en grec) : récit mythologique expliquant la création du monde. Exemple : « Les récits de la Genèse et du Popol Vuh sont deux cosmogonies majeures de l’humanité. »'],
    ['Dans la phrase « Le dieu bienveillant pétrit l’argile humide avec patience », donne la classe grammaticale de chaque mot souligné.', 'Le : déterminant défini ; dieu : nom commun masculin ; bienveillant : adjectif qualificatif ; pétrit : verbe conjugué au présent ; argile : nom commun ; humide : adjectif qualificatif.'],
    ['Rédige en huit lignes un court récit étiologique expliquant de manière poétique pourquoi la chouette ne sort que la nuit et fuit le soleil.', 'Récit étiologique complet : situation initiale mythologique, mésaventure ou vol de lumière auprès du soleil, punition des oiseaux du jour et formule finale explicative « Et c’est depuis ce temps que la chouette ne chasse que sous les étoiles ».']
  ]);

  E('F3', [
    ['Dans l’extrait proposé (Renart et Tiécelin le corbeau), comment Renart pousse-t-il le corbeau à lâcher son fromage ? Relève deux ruses précises.', 'Renart s’adresse au corbeau avec une extrême déférence en flattant la blancheur supposée de son plumage et en affirmant qu’il n’existe nulle part de voix plus mélodieuse au monde ; piqué dans son orgueil, le corbeau ouvre son bec pour chanter et fait choir le fromage.'],
    ['Relève dans le texte un comique de parole et un comique de geste, puis explique l’effet produit sur le lecteur.', 'Comique de parole : louanges grotesques et démesurées de Renart ; comique de geste : Tiécelin qui gonfle son jabot, balance le cou d’un air important et perd l’équilibre. L’effet est de susciter le rire aux dépens du vaniteux puni par sa bêtise.'],
    ['Dans la phrase « Le corbeau paraît ridicule lorsque le renard savoure son repas », analyse la fonction syntaxique exacte des groupes soulignés.', 'Le corbeau : sujet du verbe paraît ; ridicule : attribut du sujet le corbeau (verbe d’état paraître) ; le renard : sujet du verbe savoure ; son repas : complément d’objet direct (COD) de savoure.'],
    ['Rédige une courte scène théâtrale de dix répliques où un chat rusé convainc un chien naïf de lui céder son os, avec au moins trois didascalies expressives.', 'Scène de théâtre bien disposée (noms en majuscules, didascalies en italique précisant les mimiques), dialogue percutant montrant la ruse de la flatterie et dénouement comique réussi.']
  ]);

  E('F4', [
    ['Lis l’extrait du conte « L’Oiseau d’or » des frères Grimm. Quelle est la mission du jeune prince et quel animal lui sert d’adjuvant fidèle ?', 'Le jeune prince a pour mission de capturer et rapporter au roi son père l’oiseau merveilleux aux plumes d’or étincelantes ; un renard parlant doué de sagesse magique lui sert d’adjuvant et de protecteur providentiel.'],
    ['Relève le conseil donné par le renard et explique les conséquences fâcheuses lorsque le héros désobéit à la règle féerique.', 'Le renard avait expressément ordonné de placer l’oiseau dans la modeste cage de bois et non dans la cage d’or sculpté ; le prince désobéit par convoitise, l’oiseau pousse un cri d’alarme et les gardes du palais le jettent en prison.'],
    ['Accorde les groupes nominaux entre parenthèses : « Dans cette forêt (sombre et inconnu), vivait un (vieux enchanteur) aux (parole mystérieux). »', '« Dans cette forêt sombre et inconnue, vivait un vieil enchanteur aux paroles mystérieuses. » (accords réguliers au féminin singulier, masculin singulier euphonique et féminin pluriel).'],
    ['En huit à dix lignes, raconte comment un jeune héros franchit un gouffre infranchissable grâce à un objet magique reçu d’une vieille mendiante.', 'Récit respectant les codes du merveilleux : rappel de la règle d’or de l’objet magique (tapis, fiole ou plume), description sensorielle du gouffre béant, usage de l’objet et dénouement heureux conforme à la morale.']
  ]);

  E('F5', [
    ['D’après l’extrait de Vendredi ou la vie sauvage de Michel Tournier, comment Robinson réagit-il à l’explosion de la grotte provoquée par Vendredi ? Quel tournant prend leur vie ?', 'L’explosion détruit tous les symboles de l’autorité rigide de Robinson (ses registres comptables, ses vêtements de peau et sa forteresse) ; loin d’en vouloir à Vendredi, il se sent délivré d’un fardeau inutile et choisit d’adopter le mode de vie naturel et libre de son compagnon.'],
    ['Relève dans le texte quatre mots appartenant au champ lexical de la nature sauvage et deux verbes de mouvement intense.', 'Nature sauvage : récif, crique, palétuvier, houle écumante ; verbes de mouvement : bondir, s’élancer, fendre les flots, escalader.'],
    ['Conjugue les verbes entre parenthèses aux temps convenables du passé : « Tandis que le soleil (décliner) sur la mer, Robinson (apercevoir) soudain une voile blanche. »', '« Tandis que le soleil déclinait (imparfait d’arrière-plan continu) sur la mer, Robinson aperçut (passé simple d’action soudaine de premier plan) soudain une voile blanche. »'],
    ['Rédige une page de journal intime de dix lignes où un jeune explorateur naufragé raconte sa première nuit passée seul dans un arbre de la forêt tropicale.', 'Présentation avec date complète en haut de page, emploi de la première personne du singulier « je », évocation des bruits nocturnes angoissants, de la peur des fauves et de l’espoir du lever du jour.']
  ]);

  E('F6', [
    ['Dans la strophe de Victor Hugo proposée, compte précisément les syllabes de chaque vers en appliquant la règle du « e » muet, donne leur nom et indique le schéma de rimes.', 'Chaque vers compte exactement 12 syllabes (alexandrins réguliers avec césure à l’hémistiche) ; les rimes sont disposées selon le schéma croisé ABAB avec alternance de rimes féminines et masculines.'],
    ['Relève dans le poème une métaphore poétique et une personnification de la nature, puis analyse l’émotion suscitée chez le lecteur.', 'Personnification du vent qui gémit de douleur dans les branchages ; métaphore comparant la canopée de la forêt à une voûte de cathédrale sombre. Ces images confèrent un caractère mystique et solennel à la nature.'],
    ['Définis avec précision les trois notions de poésie suivantes : une strophe, un alexandrin et un calligramme.', 'Une strophe est un groupe de vers séparé par des blancs typographiques ; un alexandrin est un vers de douze syllabes ; un calligramme est un poème dont la disposition visuelle des mots compose un dessin en lien avec le thème.'],
    ['Écris deux haïkus originaux (5 / 7 / 5 syllabes) sur le thème du vent d’automne ou de la mer agitée en intégrant une métaphore poétique.', 'Deux haïkus respectant scrupuleusement la métrique 5-7-5 syllabes avec présence d’un terme saisonnier évocateur et d’une métaphore expressive sans mot de comparaison.']
  ]);

  E('F7', [
    ['Dans la phrase « Le jeune archer décocha une flèche argentée vers la cible lointaine », donne la nature et la fonction précises des groupes soulignés.', 'Le jeune archer : groupe nominal, sujet du verbe décocha ; une flèche argentée : groupe nominal, complément d’objet direct (COD) de décocha ; vers la cible lointaine : groupe prépositionnel, complément circonstanciel de lieu.'],
    ['Conjugue au passé simple : il (venir), ils (prendre), elle (être), ils (vouloir), elle (chanter), ils (finir).', 'Il vint (terminaison en -int) ; ils prirent (terminaison en -irent) ; elle fut (terminaison en -ut) ; ils voulurent (terminaison en -urent) ; elle chanta (terminaison en -a) ; ils finirent (terminaison en -irent).'],
    ['Justifie l’emploi des temps du passé dans la phrase : « La pluie ruisselait sur les toits lorsque soudain un cavalier surgit dans la cour du château. »', 'Ruisselait est à l’imparfait car il décrit l’arrière-plan, le décor et une action non délimitée dans le temps ; surgit est au passé simple car il exprime une action soudaine, ponctuelle et de premier plan qui fait basculer le récit.'],
    ['Dictée d’un texte de 40 mots comportant des accords inversés et des accords dans le groupe nominal complexe.', 'Texte fidèlement orthographié : accords sujet-verbe inversés respectés (« Résonnent dans la vallée les trompettes du roi »), pluriels et féminins des adjectifs épithètes correctement marqués.']
  ]);

  /* ---------------- Mathématiques M1 à M8 ---------------- */
  E('M1', [
    ['Écris en chiffres avec les espaces réglementaires : (1) Douze millions quatre cent mille trois cents ; (2) Trois milliards cinquante millions.', '(1) 12 400 300 ; (2) 3 050 000 000 (les séparations de trois chiffres à partir de la droite sont obligatoires).'],
    ['Dans le nombre 84 509 230 : quel est le chiffre des centaines de mille ? Quel est le nombre total de milliers ?', 'Le chiffre des centaines de mille est 5 ; le nombre total de milliers est 84 509 (car 84 509 230 = 84 509 × 1 000 + 230).'],
    ['Donne la décomposition canonique de 4 080 300 et recompose le nombre : (6 × 10 000 000) + (9 × 100 000) + (4 × 10).', 'Décomposition : (4 × 1 000 000) + (8 × 10 000) + (3 × 100) ; Recomposition : 60 900 040.'],
    ['Range par ordre croissant les nombres suivants : 4 502 000 ; 4 500 999 ; 4 520 000 ; 4 099 999. Encadre 4 502 000 à la centaine de mille près.', 'Rangement : 4 099 999 < 4 500 999 < 4 502 000 < 4 520 000. Encadrement à la centaine de mille : 4 500 000 < 4 502 000 < 4 600 000.']
  ]);

  E('M2', [
    ['Donne l’écriture décimale à virgule de : (1) 45/100 ; (2) 3 + 8/10 ; (3) 12 045/1 000. Écris le nombre 7,08 sous la forme d’une fraction décimale.', '(1) 0,45 ; (2) 3,8 ; (3) 12,045 ; Écriture fractionnaire : 7,08 = 708/100.'],
    ['Sur une demi-droite graduée d’origine 0 où l’unité mesure 10 cm, donne l’abscisse des points A (à 2,4 cm de 0) et B (au milieu de 1 et 2).', 'L’abscisse de A est 0,24 ; l’abscisse de B est 1,5 (ou 3/2). Le point C d’abscisse 0,75 se place exactement à 7,5 cm de l’origine 0.'],
    ['Range par ordre décroissant les décimaux suivants : 8,4 ; 8,395 ; 8,41 ; 8,09 ; 8,405.', '8,41 > 8,405 > 8,4 > 8,395 > 8,09 (on compare les dixièmes, puis les centièmes, puis les millièmes en ajoutant des zéros si besoin).'],
    ['Encadre le nombre 14,83 à l’unité près puis au dixième près. Trouve deux nombres décimaux compris entre 5,6 et 5,7.', 'À l’unité près : 14 < 14,83 < 15 ; Au dixième près : 14,8 < 14,83 < 14,9 ; Intercalation : 5,62 et 5,68 (car 5,60 < 5,62 < 5,68 < 5,70).']
  ]);

  E('M3', [
    ['Calcule mentalement en donnant le résultat sans poser l’opération : (1) 3,4 × 100 ; (2) 45,6 ÷ 10 ; (3) 0,08 × 1 000 ; (4) 12 ÷ 100 ; (5) 1 − 0,42.', '(1) 340 ; (2) 4,56 ; (3) 80 ; (4) 0,12 ; (5) 0,58.'],
    ['Pose et effectue les opérations en alignant parfaitement les virgules : A = 145,8 + 39,45 et B = 80,4 − 27,65.', 'A = 185,25 (alignement des dixièmes et centièmes) ; B = 52,75 (en écrivant 80,40 pour poser la soustraction).'],
    ['Pose et effectue la multiplication décimale : C = 24,5 × 3,6.', 'On effectue 245 × 36 = 8 820 ; les deux facteurs comptant chacun 1 décimale, on place 2 décimales au produit : C = 88,20 = 88,2.'],
    ['Un artisan achète 3 rouleaux de câble à 14,50 € l’unité et un lot d’outils à 42,80 €. Il paie avec un billet de 100 €. Combien d’argent lui rend-on ?', 'Coût des câbles : 3 × 14,50 = 43,50 € ; Total des achats : 43,50 + 42,80 = 86,30 € ; Monnaie rendue : 100 − 86,30 = 13,70 €.']
  ]);

  E('M4', [
    ['Pose et effectue la division euclidienne de 194 par 7. Écris l’égalité euclidienne fondamentale associée et vérifie la condition sur le reste.', '194 divisé par 7 : quotient entier = 27, reste = 5. Égalité : 194 = (7 × 27) + 5. La condition fondamentale 5 < 7 est bien vérifiée.'],
    ['Indique pour chacun des nombres 450, 729 et 1 035 s’il est divisible par 2, 3, 5, 9 et 10 en justifiant par le critère adéquat.', '450 : div. par 2 (pair), 5 et 10 (finit par 0), 3 et 9 (somme 9). 729 : div. par 3 et 9 (somme 18). 1 035 : div. par 5 (finit par 5), 3 et 9 (somme 9).'],
    ['Pose et effectue la division décimale de 51 par 6 jusqu’à obtenir un reste nul.', '51 ÷ 6 : quotient entier 8, on pose la virgule et on abaisse le zéro des dixièmes ; dans 30 il va 5 fois. Résultat exact : 8,5 (reste nul).'],
    ['Un ruban de 10 mètres est découpé en 7 morceaux de même longueur. Calcule la valeur approchée d’un morceau arrondie au centimètre près.', '10 ÷ 7 ≈ 1,4285... mètres. Arrondi au centième de mètre (au centimètre près) : 1,43 mètre (soit 143 centimètres par morceau).']
  ]);

  E('M5', [
    ['Colorie les 3/8 d’un rectangle partagé en 16 carreaux égaux. Quelle fraction d’heure représentent 45 minutes ? Simplifie cette fraction au maximum.', '3/8 de 16 carreaux = (16 ÷ 8) × 3 = 6 carreaux à colorier. 45 min / 60 min = 45/60 = 3/4 d’heure (trois quarts d’heure).'],
    ['Complète les égalités de fractions : (1) 4/5 = .../25 ; (2) 18/24 = 3/... Simplifie la fraction 35/42 au maximum.', '(1) 20/25 (multiplication haut et bas par 5) ; (2) 3/4 (division haut et bas par 6) ; 35/42 = 5/6 (en divisant haut et bas par 7).'],
    ['Calcule sans calculatrice : (1) Les 3/5 de 45 kg ; (2) Les 2/3 de 90 € ; (3) Les 7/10 de 500 mètres.', '(1) 45 ÷ 5 = 9, puis 9 × 3 = 27 kg ; (2) 90 ÷ 3 = 30, puis 30 × 2 = 60 € ; (3) 500 ÷ 10 = 50, puis 50 × 7 = 350 mètres.'],
    ['Dans un collège de 600 élèves, 2/5 des élèves mangent à la cantine, 1/3 rentre chez soi et le reste participe à un club de sport. Combien d’élèves font du sport ?', 'Demi-pensionnaires : 600 × 2/5 = 240 élèves ; Externes : 600 × 1/3 = 200 élèves ; Élèves au sport : 600 − (240 + 200) = 160 élèves.']
  ]);

  E('M6', [
    ['Pour préparer des crêpes pour 4 personnes, il faut 250 g de farine et 3 œufs. Remplis le tableau pour 6 personnes et pour 10 personnes.', 'Pour 1 personne : 62,5 g de farine et 0,75 œuf. Pour 6 personnes : 375 g de farine et 4,5 œufs (5 œufs). Pour 10 personnes : 625 g de farine et 7,5 œufs (8 œufs).'],
    ['Une automobile consomme 24 litres de carburant pour parcourir 400 kilomètres à vitesse constante. Combien consomme-t-elle pour 100 km ? Pour 250 km ?', 'Consommation pour 100 km : 24 ÷ 4 = 6 litres. Consommation pour 250 km : 2,5 × 6 = 15 litres (ou 6 × 2 + 3 = 15 litres).'],
    ['Un vélo affiché à 320 € bénéficie d’une remise exceptionnelle de 15 % pendant les soldes. Calcule le montant de la remise en euros et le prix final payé.', 'Montant de la remise : (320 × 15) ÷ 100 = 48 €. Prix final après remise : 320 − 48 = 272 €.'],
    ['Sur une carte de randonnée à l’échelle 1/25 000, le trajet entre deux châteaux mesure 12 cm. Quelle est la distance réelle sur le terrain en kilomètres ?', 'Distance réelle = 12 × 25 000 cm = 300 000 cm. En mètres : 300 000 ÷ 100 = 3 000 m = 3 kilomètres.']
  ]);

  E('M7', [
    ['Calcule : (1) Le périmètre d’un carré de côté 7,5 cm ; (2) Le périmètre d’un rectangle de longueur 14 cm et largeur 8,5 cm.', '(1) Périmètre carré = 4 × 7,5 = 30 cm ; (2) Périmètre rectangle = 2 × (14 + 8,5) = 2 × 22,5 = 45 cm.'],
    ['Calcule l’aire d’un rectangle de 15 m de long sur 6 m de large et celle d’un triangle rectangle de côtés 8 cm et 5 cm. Convertis 4,5 m² en dm².', 'Aire rectangle = 15 × 6 = 90 m² ; Aire triangle rectangle = (8 × 5) ÷ 2 = 20 cm² ; Conversion : 4,5 m² = 450 dm² (2 colonnes par unité).'],
    ['Un vol Paris-Rome décolle à 9 h 45 et se pose à 12 h 20. Quelle est la durée exacte du vol ? S’il avait 35 minutes de retard au départ, à quelle heure arriverait-il ?', 'Durée du vol : de 9 h 45 à 10 h 00 (15 min) + 2 h 20 = 2 h 35 min. Nouvel horaire d’arrivée avec 35 min de retard : 12 h 20 + 35 min = 12 h 55.'],
    ['Un aquarium rectangulaire mesure 60 cm de long, 40 cm de large et 30 cm de haut. Calcule son volume en cm³, puis en dm³. Combien de litres d’eau contient-il à ras bord ?', 'Volume = 60 × 40 × 30 = 72 000 cm³ = 72 dm³. Comme 1 dm³ = 1 litre, l’aquarium peut contenir 72 litres d’eau au maximum.']
  ]);

  E('M8', [
    ['Trace une droite (d) et un point A extérieur. Construis à la règle et à l’équerre la droite (d1) perpendiculaire à (d) passant par A et la droite (d2) parallèle à (d) passant par A.', 'Tracés aux instruments rigoureux au crayon fin, symbole d’angle droit codé sur (d1), parallélisme parfait entre (d) et (d2).'],
    ['Construis au compas un triangle ABC tel que AB = 7 cm, AC = 5 cm et BC = 4 cm. Indique sa nature géométrique.', 'Base [AB] de 7 cm tracée à la règle, arcs de cercle de 5 cm et 4 cm tracés au compas se croisant en C. C’est un triangle quelconque (ou scalène).'],
    ['Trace un triangle et une droite (d) extérieure. Construis le symétrique de ce triangle par rapport à la droite (d) en laissant apparents les traits de construction.', 'Perpendiculaires à l’axe tracées et prolongées, reports des longueurs égaux au compas de chaque côté de l’axe, figure symétrique fermée et codée.'],
    ['Dessine en perspective cavalière un pavé droit en représentant les arêtes cachées en pointillés. Indique son nombre de sommets, d’arêtes et de faces.', 'Dessin en perspective respectant les fuyantes obliques et les arêtes cachées en pointillés ; le pavé droit compte 8 sommets, 12 arêtes et 6 faces rectangulaires.']
  ]);

  /* ---------------- Sciences S1 à S4 ---------------- */
  E('S1', [
    ['On fait fondre un bloc de cire solide de 150 g dans un récipient étanche hermétiquement clos. Quelle sera la masse de la cire liquide obtenue ? Justifie.', 'La masse sera exactement de 150 g, car lors d’un changement d’état physique la masse se conserve rigoureusement (le nombre de molécules reste le même).'],
    ['Un élève a mélangé de l’eau, de l’huile, du sable et du sel. Décris les étapes successives pour séparer chacun de ces quatre constituants.', '1. Laisser reposer et décanter pour retirer l’huile en surface et le sable au fond ; 2. Filtrer pour retenir les dernières impuretés solides ; 3. Chauffer pour évaporer l’eau et récupérer les cristaux de sel.'],
    ['Un guépard court à la vitesse constante de 30 m/s pendant 5 secondes en ligne droite. Quelle distance parcourt-il en mètres ? Quelle est la nature de son mouvement ?', 'Distance d = v × t = 30 × 5 = 150 mètres. Le mouvement est rectiligne uniforme (trajectoire en ligne droite et vitesse constante).'],
    ['Construis la chaîne énergétique d’une éolienne en indiquant la source naturelle, le convertisseur et les formes d’énergie reçue et produite.', 'Source : vent (énergie cinétique du vent) → Convertisseur : turbine et alternateur de l’éolienne → Énergie utile produite : énergie électrique (+ pertes d’énergie thermique).']
  ]);

  E('S2', [
    ['Fais un dessin légendé d’une cellule avec ses trois éléments fondamentaux et donne son rôle dans le monde vivant.', 'Dessin soigné légendé avec membrane plasmique, cytoplasme et noyau ; la cellule est la plus petite unité vivante commune à tous les êtres vivants de la Terre.'],
    ['À partir d’une liste d’animaux (aigle, renard, lézard, truite), construis les boîtes emboîtées des vertébrés, tétrapodes, amniotes et oiseaux.', 'Boîtes emboîtées rigoureusement ordonnées selon les attributs anatomiques partagés (squelette interne osseux, 4 membres, œuf à coquille, plumes).'],
    ['Explique pourquoi une plante verte placée sous une cloche privée de dioxyde de carbone dépérit même si elle dispose d’eau et de lumière.', 'Le dioxyde de carbone est indispensable à la photosynthèse pour fabriquer la matière organique végétale ; sans lui, la plante ne peut rien synthétiser et finit par mourir.'],
    ['Compose un menu de déjeuner équilibré en justifiant la présence de chaque aliment selon sa famille nutritionnelle.', 'Entrée : carottes râpées (protecteurs/vitamines) ; Plat : pavé de saumon (bâtisseur/protéines) avec riz complet (énergétique/glucides) ; Dessert : yaourt nature (calcium) et pomme (fibres).']
  ]);

  E('S3', [
    ['Pour concevoir une gourde d’alpinisme, on associe un corps en inox et un bouchon en plastique étanche. Indique la famille de chaque matériau et justifie.', 'Inox : matériau métallique (très résistant aux chocs et solide) ; Bouchon plastique/silicone : matériau plastique/polymère (léger, isolant thermique et étanche).'],
    ['Trace à la règle le schéma normalisé d’un circuit électrique comprenant une pile, un interrupteur fermé et deux lampes branchées en série.', 'Schéma tracé à la règle en rectangle propre avec les symboles conformes de la pile (+ et −), de l’interrupteur fermé et des deux lampes branchées dans la même boucle.'],
    ['Explique pourquoi les pinces d’électricien possèdent des manches recouverts d’un plastique épais. Que se passerait-il s’ils étaient en métal nu ?', 'Le plastique est un excellent isolant électrique qui empêche le courant d’atteindre le corps de l’artisan ; en métal nu (conducteur), le courant causerait une électrocution mortelle.'],
    ['Écris sous forme d’algorithme les instructions permettant à un robot de tracer un triangle équilatéral de 10 cm de côté en utilisant une boucle de répétition.', 'Répéter 3 fois : [Avancer de 10 cm ; Tourner à gauche de 120°]. Les trois rotations de 120° forment les 360° nécessaires pour fermer la figure.']
  ]);

  E('S4', [
    ['Nomme les 4 planètes telluriques du système solaire et explique pourquoi la Terre est la seule à abriter la vie développée.', 'Mercure, Vénus, Terre, Mars. La Terre est située dans la zone habitable à une distance idéale du Soleil, ce qui permet à l’eau de rester liquide et à une atmosphère protectrice de se maintenir.'],
    ['Indique pour chacune des deux affirmations s’il s’agit de météo ou de climat en justifiant : (1) « L’été 2024 a été le plus pluvieux à Brest depuis 50 ans » ; (2) « Demain après-midi, un orage éclatera sur Nice ».', '(1) Climat (analyse statistique sur 50 ans) ; (2) Météo (événement ponctuel local à court terme).'],
    ['Fais un schéma ou explique en quatre étapes le mécanisme de l’effet de serre. Pourquoi les activités humaines provoquent-elles un réchauffement climatique ?', 'Les rayons solaires chauffent le sol ; le sol réémet des infrarouges ; les gaz à effet de serre absorbent ces infrarouges et renvoient de la chaleur vers le sol. Les activités humaines brûlent du pétrole et du gaz, rejetant un excès massif de CO₂ qui piège trop de chaleur.'],
    ['Définis les termes aléa et vulnérabilité lors d’une inondation. Cite deux mesures d’aménagement pour réduire le risque pour les habitants.', 'Aléa : la crue du fleuve liée aux fortes pluies. Vulnérabilité : les habitations construites en zone inondable. Mesures : interdire de bâtir en zone inondable, construire des bassins de rétention et des digues, préserver les zones humides naturelles.']
  ]);

  /* ---------------- HG, EMC, LV, Arts, EPS ---------------- */
  E('H1', [
    ['Place sur une frise chronologique les repères suivants : apparition d’Homo sapiens (−300 000), maîtrise du feu (−400 000), début du Néolithique (−10 000), grottes de Lascaux (−18 000).', 'Frise ordonnée chronologiquement de gauche à droite avec respect des millénaires avant notre ère.'],
    ['Décris la fresque des chevaux de la grotte Chauvet : quels animaux sont représentés ? Quels pigments et techniques les artistes ont-ils utilisés ?', 'Représentation de chevaux, rhinocéros, lions avec du charbon de bois et de l’ocre ; utilisation du relief de la roche pour donner du volume et estompe au doigt.'],
    ['Explique pourquoi le passage du nomadisme à la sédentarité au Néolithique a totalement transformé la vie des êtres humains (cite au moins trois changements majeurs).', '1. Agriculture et élevage garantissant une alimentation stockable ; 2. Construction de maisons et premiers villages durables ; 3. Nouvelles techniques (poterie, tissage, haches polies pour défricher).'],
    ['Définis avec précision les termes suivants : nomade, sédentaire, art pariétal, hominidé.', 'Nomade : qui se déplace sans habitat fixe ; Sédentaire : qui a un habitat fixe permanent ; Art pariétal : peintures/gravures sur les parois des grottes ; Hominidé : famille regroupant les espèces humaines fossiles et actuelles.']
  ]);

  E('H2', [
    ['Sur une carte du Croissant fertile, replace le Nil, le Tigre, l’Euphrate, la mer Méditerranée, l’Égypte et la Mésopotamie.', 'Carte légendée sans erreur de placement des trois grands fleuves et des deux civilisations.'],
    ['Remplis le tableau comparatif entre l’écriture cunéiforme et les hiéroglyphes (région, support, instrument et utilisation principale).', 'Mésopotamie/Égypte, tablette d’argile/papyrus-pierre, calame/pinceau-burin, comptabilité et lois/religion et État.'],
    ['À partir d’une statue ou fresque de Pharaon, décris ses insignes de pouvoir et explique en quoi il est un roi-dieu pour les Égyptiens.', 'Reconnaissance de la barbe postiche, du némès, du fouet et sceptre ; explication de son statut de fils d’Horus garantissant l’ordre divin Maât et les crues du Nil.'],
    ['Définis avec précision : cité-État, ziggourat, scribe, polythéisme.', 'Cité-État : petit État indépendant formé d’une ville et de sa campagne ; Ziggourat : tour à étages mésopotamienne ; Scribe : spécialiste de l’écriture ; Polythéisme : croyance en plusieurs dieux.']
  ]);

  E('H3', [
    ['Explique ce qu’était un sanctuaire panhellénique comme Olympie et quel rôle jouaient les mythes d’Homère pour tous les Grecs.', 'Un sanctuaire ouvert à tous les Grecs où se déroulaient des concours sportifs et religieux sous trêve sacrée ; les poèmes d’Homère servaient de socle éducatif commun célébrant les héros et dieux partagés.'],
    ['Présente les institutions de la démocratie athénienne (l’Ecclésia). Montre pourquoi cette démocratie était très imparfaite et réservée à une minorité.', 'Les citoyens votent les lois sur la Pnyx ; mais les femmes, les métèques (étrangers) et les esclaves sont totalement privés de droits civiques, représentant plus de 80 % de la population totale.'],
    ['Comment l’empereur Auguste gouverne-t-il l’immense empire ? Qu’appelle-t-on la Pax Romana ?', 'Auguste concentre les pouvoirs politique, militaire et religieux ; la Pax Romana est la période de stabilité et de prospérité commerciale protégée par les légions sur les frontières (le limes).'],
    ['Décris deux monuments romains encore visibles en France (Gaule) et explique leur rôle dans la vie quotidienne des habitants.', 'L’aqueduc (Pont du Gard) qui amène l’eau potable aux thermes et fontaines publiques ; l’amphithéâtre (arènes de Nîmes) pour les spectacles de gladiateurs et les rassemblements de la foule.']
  ]);

  E('G1', [
    ['Donne la définition d’une métropole et cite trois fonctions de commandement qu’on y trouve obligatoirement.', 'Grande ville concentrant population et pouvoirs ; fonctions politique (ministères, ambassades), économique/financière (banques, Bourse, sièges d’entreprises), culturelle (universités, musées).'],
    ['À l’aide de deux photographies (Manhattan et Dharavi), relève les contrastes majeurs de paysage, d’habitat et de conditions de vie entre ces deux quartiers.', 'Manhattan : gratte-ciels modernes, richesses, voirie et réseaux complets ; Dharavi : baraques de tôle, surpeuplement extrême, pénurie d’eau et de sanitaires, économie informelle.'],
    ['Explique pourquoi les transports sont un défi colossal dans une métropole et présente deux solutions mises en place dans les villes durables.', 'L’étalement urbain sépare les lieux de travail et d’habitat, provoquant embouteillages et pollution ; solutions : développement massif du tramway/métro et création de réseaux continus de pistes cyclables sécurisées.'],
    ['Définis précisément les termes suivants : urbanisation, CBD, bidonville, ségrégation spatiale.', 'Urbanisation : croissance des villes ; CBD : quartier des affaires avec gratte-ciels ; Bidonville : quartier précaire sans services de base ; Ségrégation spatiale : séparation géographique des riches et des pauvres.']
  ]);

  E('G2', [
    ['Sur un planisphère muet, localise le Sahara, l’Himalaya, le Groenland et l’Amazonie. Indique pour chacun la contrainte naturelle majeure.', 'Localisation exacte des 4 zones avec attribution correcte de la contrainte (aridité, pente/altitude, froid polaire, forêt dense/humidité).'],
    ['Fais un schéma ou décris en détail l’étagement des cultures dans une oasis saharienne. Pourquoi le palmier est-il indispensable ?', 'Description des 3 étages (palmiers dattiers, arbres fruitiers, cultures basses) ; le palmier fait de l’ombre, limite l’évaporation et protège du vent.'],
    ['Prends l’exemple d’une station de ski en haute montagne ou d’une exploitation pétrolière dans le désert : montre comment la technique transforme la contrainte en atout économique.', 'Exemple développé (ex : la neige jadis obstacle devient support des sports d’hiver générant tourisme, emplois et hôtels grâce aux remontées mécaniques).'],
    ['Définis avec précision : contrainte naturelle, pergélisol, oasis, ressource.', 'Contrainte : élément naturel rendant l’habitat difficile ; Pergélisol : sol gelé en permanence ; Oasis : zone fertile dans le désert ; Ressource : élément naturel exploité par l’homme.']
  ]);

  E('G3', [
    ['Sur le planisphère mondial, colorie et nomme les trois grands foyers de peuplement de la planète ainsi que deux déserts humains (vides de population).', 'Planisphère complété sans erreur : Asie du Sud, Asie de l’Est, Europe ; déserts : Sahara, Groenland/Sibérie.'],
    ['Explique pourquoi les hommes et les activités économiques se concentrent massivement sur les côtes maritimes depuis un siècle.', 'Commerce mondial facilité par les porte-conteneurs (ports géants), attrait du cadre de vie et climat agréable, développement massif du tourisme balnéaire.'],
    ['À partir d’une photographie d’une station balnéaire ou d’un grand port, décris les aménagements réalisés par l’homme et leurs conséquences écologiques.', 'Description des digues, marinas, quais artificiels ou résidences en front de mer ; conséquences : bétonnage de la côte, recul des dunes naturelles, pollution marine.'],
    ['Définis avec précision les termes suivants : littoralisation, foyer de peuplement, densité de population, conteneur.', 'Littoralisation : concentration sur les côtes ; Foyer : zone de très forte concentration humaine ; Densité : habitants par km² ; Conteneur : boîte métallique standardisée pour cargo.']
  ]);

  E('C1', [
    ['Cite deux droits et deux devoirs fondamentaux d’un collégien inscrits au règlement intérieur. Explique pourquoi les devoirs sont nécessaires.', 'Droits : droit d’apprendre dans le calme, d’être respecté et protégé ; Devoirs : assiduité, ponctualité, respect du matériel et refus de toute violence. Les devoirs permettent à chacun d’exercer ses droits en toute sécurité.'],
    ['Explique pourquoi la laïcité n’interdit pas d’avoir une religion, mais pourquoi l’école publique doit rester neutre (cite un article de la Charte).', 'La laïcité garantit la liberté de conscience de chacun (chacun croit ou ne croit pas) ; la neutralité de l’école (art. 14) permet d’accueillir tous les élèves à égalité sans distinction ni prosélytisme.'],
    ['Un camarade reçoit tous les soirs des messages d’insultes sur un groupe de messagerie de classe. De quoi s’agit-il ? Quels conseils lui donnes-tu et à qui t’adresser ?', 'Il s’agit de cyberharcèlement (délit pénal). Conseils : ne pas répondre, faire des captures d’écran des preuves, bloquer les auteurs, appeler le 3018 et alerter immédiatement la CPE ou l’infirmière du collège.'],
    ['Présente les missions des délégués de classe au collège (préparation du conseil de classe, représentation, écoute des camarades).', 'Le délégué recueille les avis de la classe, participe au conseil de classe pour défendre l’intérêt des élèves, sert de médiateur avec l’équipe pédagogique et participe à la démocratie scolaire.']
  ]);

  E('L1', [
    ['Écoute la présentation d’un élève de Year 7 à Manchester et complète sa fiche (nom, âge, membres de la famille, animaux, sport préféré).', 'Fiche complétée sans erreur avec les informations factuelles relevées.'],
    ['Complète avec be ou have got : (1) She (...) 11 years old ; (2) They (...) a big dog ; (3) Traduis : « Le cartable de Mark ».', '(1) is ; (2) have got ; (3) Mark’s schoolbag.'],
    ['Lis le témoignage d’Amy sur son école et réponds en anglais par des phrases courtes aux 3 questions posées.', 'Réponses courtes bien formulées reprenant les éléments textuels avec grammaire correcte.'],
    ['Rédige en anglais un paragraphe de six lignes pour te présenter à ton correspondant (nom, âge, ville, description de ta famille et de tes deux activités du week-end).', 'Paragraphe soigné, emploi correct du présent simple et des connecteurs, vocabulaire riche et orthographe maîtrisée.']
  ]);

  E('A1', [
    ['Nomme les trois couleurs primaires et explique comment obtenir du vert, du violet et de l’orange. Qu’est-ce qu’une couleur complémentaire ?', 'Primaires : cyan, magenta, jaune ; vert = cyan + jaune ; violet = cyan + magenta ; orange = magenta + jaune ; couleurs complémentaires opposées sur le cercle renforçant leur éclat mutuel.'],
    ['À partir d’une œuvre peinte ou d’une affiche, analyse le choix du cadrage (plan large ou gros plan, plongée ou contre-plongée) et explique l’effet produit sur le spectateur.', 'Analyse précise justifiant comment la plongée écrase le personnage ou comment le gros plan focalise l’attention sur l’émotion.'],
    ['Définis les termes tempo, nuance et timbre musical avec un exemple précis pour chacun.', 'Définitions complètes : tempo = vitesse (allegro), nuance = intensité (piano/forte), timbre = couleur de la voix ou de l’instrument (trompette vs violon).'],
    ['À l’écoute d’un extrait d’orchestre symphonique, identifie deux familles d’instruments présentes et décris l’évolution de la nuance (crescendo ou decrescendo).', 'Identification correcte des cordes et des cuivres, repérage précis de l’augmentation du volume sonore (crescendo).']
  ]);

  E('E1', [
    ['Explique pourquoi un coureur qui part à toute vitesse sur 1 500 mètres échoue presque toujours. Comment mesure-t-on sa fréquence cardiaque ?', 'Le départ en sprint entraîne un épuisement rapide en oxygène et la fabrication de toxines musculaires ; on mesure sa fréquence cardiaque en comptant les pulsations au poignet sur 15 s et en multipliant par 4.'],
    ['Décris les compétences validées par le test du savoir-nager en sécurité (chute, immersion, flottaison dorsale, parcours de 50 m).', 'Entrée dans l’eau sans appui, passage sous un obstacle, flottaison dorsale en étoile de mer pendant 10 s pour respirer et parcours de 50 m sans reprise d’appui au bord.'],
    ['Dans un match de handball ou de basket, explique ce que signifie « se démarquer » et pourquoi le porteur de balle a besoin d’au moins deux solutions d’aide.', 'Se démarquer consiste à fuir le marquage du défenseur vers un espace libre ; le porteur a besoin d’une solution courte de sécurité et d’une solution vers l’avant pour faire progresser le jeu.'],
    ['Définis le fair-play et cite deux règles incontournables d’un jeune arbitre officiel pendant un match au collège.', 'Le fair-play est l’esprit de loyauté et de respect mutuel ; l’arbitre doit être impartial (neutre) et expliquer calmement son coup de sifflet avec clarté sans se laisser influencer par les joueurs.']
  ]);

})(typeof window !== 'undefined' ? window : globalThis);
