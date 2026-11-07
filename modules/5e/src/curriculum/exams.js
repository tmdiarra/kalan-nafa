/* 5e : sujets d’évaluation complets, pour la classe et pour l’impression. Loaded last. For each sequence, every part of the
   evaluation (same order, same points as in the sequence file) gets the real task given to pupils and its answer key. */
(function (root) {
  'use strict';
  var C = root.KN_CURRICULUM;
  function E(id, parts) {
    var s = C.sequences.filter(function (x) { return x.id === id; })[0];
    if (!s || !s.examen) throw new Error('exams 5e: pas d’évaluation pour ' + id);
    if (s.examen.parts.length !== parts.length) throw new Error('exams 5e: ' + id + ' a ' + s.examen.parts.length + ' parties');
    s.examen.parts.forEach(function (p, i) { p.task = parts[i][0]; p.corr = parts[i][1]; });
  }

  var ROBINSON = 'Texte (d’après Defoe, *Robinson Crusoé*) : « La tempête avait brisé notre navire. Je nageai longtemps, poussé par les vagues, et je fus enfin jeté sur une plage déserte. Je me levai, je regardai autour de moi : personne. J’étais seul, trempé, sans arme ni nourriture. La nuit tombait ; je grimpai dans un arbre pour échapper aux bêtes sauvages. »';
  E('F1', [
    [ROBINSON + ' (1) Où se trouve le narrateur ? (2) Que lui est-il arrivé ? (3) Que fait-il à la fin ? Justifie par des citations.', '(1) Sur une plage déserte (une île). (2) Son navire a fait naufrage dans une tempête. (3) Il grimpe dans un arbre pour échapper aux bêtes sauvages.'],
    ['Qui raconte ? Quel type de narrateur ? Justifie.', 'Robinson lui-même : narrateur personnage (interne), pronoms « je », « notre ».'],
    ['Explique l’emploi de « avait brisé », « nageai », « tombait », « grimpai ».', 'Plus-que-parfait : action antérieure ; passé simple (nageai, grimpai) : actions de premier plan ; imparfait (tombait) : arrière-plan, décor.'],
    ['Écris la suite (dix lignes) : le lendemain, Robinson explore l’île. Une péripétie doit survenir.', 'Suite cohérente à la 1re personne, au passé (imparfait / passé simple), avec une péripétie et sa résolution.']]);
  E('F2', [
    ['Définis la chanson de geste et le roman de chevalerie ; donne un exemple de chacun.', 'Chanson de geste : poème chanté des exploits guerriers (*La Chanson de Roland*). Roman de chevalerie : récit des quêtes de chevaliers (*Perceval*, *Yvain*, Chrétien de Troyes).'],
    ['Texte : « Yvain entendit un cri. Dans une clairière, un serpent crachant du feu serrait un lion par la queue. Yvain hésita : lequel aider ? Il choisit le lion, car il est noble. D’un coup d’épée, il trancha le serpent. Le lion, libéré, se coucha à ses pieds et ne le quitta plus. » (1) Quelle épreuve Yvain rencontre-t-il ? (2) Quel choix fait-il et pourquoi ? (3) Quelle est la conséquence ?', '(1) Un serpent attaque un lion. (2) Il aide le lion, « car il est noble ». (3) Le lion devient son compagnon fidèle.'],
    ['Quelle valeur chevaleresque Yvain montre-t-il ? Justifie.', 'La protection des faibles et la prouesse (il risque sa vie face au serpent).'],
    ['Écris le portrait physique et moral d’un héros (médiéval ou d’aujourd’hui) en 12 lignes, avec une comparaison.', 'Portrait organisé (présentation, physique, moral par des actions), une comparaison avec « comme », vocabulaire précis.']]);
  E('F3', [
    ['Extrait : « GÉRONTE. — Que diable allait-il faire dans cette galère ? SCAPIN, *à part*. — Il ne sait plus quoi dire. » Repère une réplique, une didascalie, un aparté. Qu’est-ce qu’une tirade ?', 'Réplique : « Que diable… » ; didascalie : *à part* ; aparté : la réplique de Scapin ; tirade : longue réplique.'],
    ['Dans *Les Fourberies de Scapin*, qui s’oppose à qui ? Quel est le rôle de Scapin ?', 'Les pères (Argante, Géronte) s’opposent aux fils (Octave, Léandre) qui se sont mariés en secret ; Scapin, valet rusé, aide les fils par ses ruses.'],
    ['Nomme trois procédés comiques de la pièce et donne un exemple pour chacun.', 'Comique de geste (coups de bâton dans le sac), de répétition (« Que diable allait-il faire dans cette galère ? »), de caractère (avarice de Géronte), de situation (Géronte caché dans le sac).'],
    ['Écris une scène de comédie (10 répliques) entre un enfant et un parent à propos d’un bulletin scolaire, avec au moins trois didascalies.', 'Présentation théâtrale (noms en majuscules, didascalies en italique ou entre parenthèses), conflit, au moins un procédé comique.']]);
  E('F4', [
    ['Extrait A : « Le vaisseau quitta l’orbite de Mars à la vitesse de la lumière. » Extrait B : « Le magicien leva son bâton et le dragon s’endormit. » Quel genre pour chacun ? Justifie.', 'A : science-fiction (vaisseau, technique) ; B : fantasy (magicien, dragon, magie).'],
    ['Poème : « La mer chante sous la lune, / Elle berce les bateaux ; / Le vent court de dune en dune / Et caresse les roseaux. » Combien de vers et de strophes ? Relève les rimes et deux personnifications.', '4 vers, 1 strophe ; rimes lune / dune, bateaux / roseaux ; personnifications : la mer chante, berce ; le vent court, caresse.'],
    ['L’être humain a-t-il le droit de transformer la nature comme il veut ? Donne ton avis en cinq lignes avec un argument et un exemple.', 'Avis clair, un argument (protéger la biodiversité, répondre à nos besoins…) et un exemple précis (déforestation, *L’Homme qui plantait des arbres*).'],
    ['Décris un monde imaginaire en 15 lignes : lieux, habitants, une coutume ; utilise les cinq sens et une comparaison.', 'Description organisée dans l’espace, champ lexical cohérent, expansions du nom, une figure de style.']]);
  E('F5', [
    ['Donne la classe des mots soulignés : « Le **vieux** chevalier **partit** **rapidement** **vers** la forêt **mais** il **la** **trouva** **sombre**. »', 'vieux : adjectif ; partit : verbe ; rapidement : adverbe ; vers : préposition ; mais : conjonction de coordination ; la : pronom ; trouva : verbe ; sombre : adjectif.'],
    ['Donne la fonction des groupes soulignés : (1) **Le roi** offre **une épée** **au chevalier**. (2) La princesse semble **inquiète**. (3) Il parle **de son voyage**. (4) Les loups deviennent **dangereux**.', '(1) sujet ; COD ; COI (complément second). (2) attribut du sujet. (3) COI. (4) attribut du sujet.'],
    ['Relève les CC et donne leur sens : « À l’aube, le chevalier partit avec prudence vers le château pour sauver la reine. »', 'À l’aube : temps ; avec prudence : manière ; vers le château : lieu ; pour sauver la reine : but.'],
    ['Combien de propositions ? Comment sont-elles reliées ? (1) Il pleuvait, nous restâmes. (2) Je pense qu’il viendra. (3) Il entra et il sourit.', '(1) 2, juxtaposées. (2) 2, subordination. (3) 2, coordonnées.']]);
  E('F6', [
    ['Conjugue au passé simple : chanter (nous), finir (ils), être (je), avoir (elle), venir (ils), prendre (tu), faire (il), aller (vous), voir (je), dire (nous), courir (elles), pouvoir (il).', 'chantâmes, finirent, fus, eut, vinrent, pris, fit, allâtes, vis, dîmes, coururent, put.'],
    ['Conjugue au plus-que-parfait puis au passé antérieur : voir (il), partir (elles).', 'il avait vu / il eut vu ; elles étaient parties / elles furent parties.'],
    ['Justifie le temps : « Chaque soir, il lisait. Soudain, un cri retentit. Le vent soufflait. Il se leva. »', 'lisait : habitude (imparfait) ; retentit : action soudaine (passé simple) ; soufflait : décor (imparfait) ; se leva : action de premier plan (passé simple).'],
    ['Transpose au passé : « Le soleil brille. Le bateau quitte le port. Les marins chantent. Soudain, une vague géante apparaît. Le capitaine crie. »', 'Le soleil brillait. Le bateau quitta le port. Les marins chantaient. Soudain, une vague géante apparut. Le capitaine cria.']]);
  E('F7', [
    ['Dictée : « Les chevaliers, que la foule admirait, sont partis à l’aube. Leurs armures brillantes étincelaient sous le soleil. Ils ont traversé des forêts sombres et des rivières glacées. Le soir, épuisés, ils se sont arrêtés près d’un château où une princesse les attendait. »', 'Accords : admirait (sujet la foule), partis, arrêtés (être), brillantes, sombres, glacées, épuisés ; homophones : ont, sont, où ; leurs armures.'],
    ['Accorde : (1) des robes (orange) ; (2) des princesses (élégant) et (fier) ; (3) Dans la forêt (vivre) des loups. (4) Les enfants que je (voir) (jouer).', '(1) orange (2) élégantes et fières (3) vivent (4) vois, jouent.'],
    ['Complète : (1) Il … parti … l’aube. (2) … amis l’attendent (les siens). (3) Il … blessé. (4) Elle veut parl… ; elle a parl… .', '(1) est, à (2) Ses (3) s’est (4) parler ; parlé.'],
    ['Corrige les quatre erreurs : « Les enfant qu’il voie joue dans la cour et ils sont fatiguer. »', 'Les enfants qu’il voit jouent dans la cour et ils sont fatigués.']]);

  E('M1', [
    ['Calcule en écrivant les étapes : A = 20 − 3 × 4 + 6 ; B = 18 − 6 ÷ 2 ; C = 5 + 4 × 3 − 2 ; D = 30 ÷ 5 × 2.', 'A = 14 ; B = 15 ; C = 15 ; D = 12.'],
    ['Calcule : E = 5 × (8 − 2 × 3) ; F = (7 + 3) × 2 ; G = 4 × (9 − 2 × 3). Place des parenthèses pour que 2 + 3 × 4 − 1 = 19.', 'E = 10 ; F = 20 ; G = 12 ; (2 + 3) × 4 − 1 = 19.'],
    ['Traduis puis calcule : (1) la somme de 12 et du produit de 3 par 5 ; (2) le produit de 6 par la somme de 2 et 5.', '(1) 12 + 3 × 5 = 27 ; (2) 6 × (2 + 5) = 42.'],
    ['Pour aligner n carrés, il faut 3n + 1 allumettes. Combien pour 10 ? pour 50 ? Développe 4(x + 3) et 6(a + 4). Calcule de tête 7 × 102.', '31 ; 151 ; 4x + 12 ; 6a + 24 ; 714.']]);
  E('M2', [
    ['Sur une droite graduée de −5 à 5, place A(−3), B(2), C(−4,5), D(0,5). Donne l’abscisse d’un point E situé deux unités à gauche de B.', 'E a pour abscisse 0.'],
    ['Range dans l’ordre croissant : 3 ; −5 ; 0 ; −1,5 ; 2 ; −8.', '−8 < −5 < −1,5 < 0 < 2 < 3.'],
    ['Calcule : (−4) + (−6) ; (−8) + (+3) ; (+5) + (−9) ; (+2) − (+9) ; (−3) − (−8) ; (+4) − (−6). Il fait −6 °C la nuit et 9 °C le jour : quel écart ?', '−10 ; −5 ; −4 ; −7 ; 5 ; 10 ; écart 15 °C.'],
    ['Dans un repère, place A(3 ; 2), B(−4 ; 1), C(−2 ; −3), D(4 ; −1). Donne les coordonnées de l’origine.', 'Placement correct dans les quatre zones ; O(0 ; 0).']]);
  E('M3', [
    ['Simplifie : 12/18 ; 15/25 ; 18/24 ; 36/48.', '2/3 ; 3/5 ; 3/4 ; 3/4.'],
    ['Compare : 3/4 et 5/8 ; 5/6 et 7/12. Range : 1/2 ; 2/3 ; 5/6.', '3/4 > 5/8 ; 5/6 > 7/12 ; 1/2 < 2/3 < 5/6.'],
    ['Calcule et simplifie : 2/7 + 3/7 ; 1/2 + 1/6 ; 3/4 − 1/8 ; 1/3 + 1/6 ; les 3/5 de 45 ; 7/4 en décimal.', '5/7 ; 2/3 ; 5/8 ; 1/2 ; 27 ; 1,75.'],
    ['(1) Un réservoir de 60 L est plein aux 2/3 : combien de litres ? (2) Léa dépense 1/4 de son argent puis 1/3 : quelle fraction lui reste-t-il ?', '(1) 40 L. (2) 1/4 + 1/3 = 7/12 ; il reste 5/12.']]);
  E('M4', [
    ['Ces tableaux sont-ils de proportionnalité ? (1) 2 → 6 ; 5 → 15 ; 8 → 24. (2) 3 → 9 ; 5 → 15 ; 8 → 25. Justifie.', '(1) Oui, coefficient 3. (2) Non : 8 × 3 = 24 ≠ 25.'],
    ['(1) 5 stylos coûtent 4 € : prix de 15 stylos ? (2) Recette pour 4 : 200 g de farine ; pour 6 ? (3) 3 cahiers coûtent 6 € : prix de 7 cahiers ?', '(1) 12 €. (2) 300 g. (3) 14 €.'],
    ['Calcule : 30 % de 70 ; 25 % de 60 ; un jean à 45 € soldé à −20 % : nouveau prix ?', '21 ; 15 ; 36 €.'],
    ['Carte au 1/25 000 : 4 cm sur la carte = ? km. Carte au 1/200 000 : deux villes à 6 cm, distance réelle ? Plan au 1/100 : 3 cm = ? m.', '1 km ; 12 km ; 3 m.']]);
  E('M5', [
    ['Sondage : foot 12, basket 6, natation 7 (25 élèves). Complète le tableau des fréquences en %.', 'Foot 48 % ; basket 24 % ; natation 28 % ; total 100 %.'],
    ['Calcule la moyenne de 12 ; 15 ; 9 ; 14. Moyenne de 10 (coefficient 1) et 16 (coefficient 2) ?', '12,5 ; 14.'],
    ['Calcule les angles du diagramme circulaire pour les données du sondage, puis trace-le.', 'Foot ≈ 173° ; basket ≈ 86° ; natation ≈ 101° (total 360°).'],
    ['(1) Probabilité d’obtenir un nombre pair avec un dé. (2) Sac de 3 billes rouges et 5 bleues : P(rouge) ? (3) Cite un événement impossible avec un dé.', '(1) 1/2. (2) 3/8. (3) Obtenir 7.']]);
  E('M6', [
    ['Sur quadrillage, construis le symétrique du triangle ABC par rapport au point O (figure fournie).', 'Chaque sommet image à la même distance de O, de l’autre côté (O milieu de [AA’], [BB’], [CC’]).'],
    ['Sur papier blanc, construis au compas le symétrique d’un triangle ABC et d’un cercle de centre I, rayon 2 cm, par rapport à O.', 'Constructions précises ; le cercle image a pour centre I’ et rayon 2 cm.'],
    ['AB = 5 cm, l’angle ABC = 70°. Sans mesurer, que valent A’B’ et l’angle A’B’C’ ? Que dire de (AB) et (A’B’) ?', '5 cm ; 70° (conservation) ; elles sont parallèles.'],
    ['Lesquelles ont un centre de symétrie : lettres S, A, N, E ; carré, triangle équilatéral, parallélogramme, cercle ?', 'S, N ; carré, parallélogramme, cercle.']]);
  E('M7', [
    ['Triangle constructible ? (1) 3, 4, 8 cm (2) 5, 6, 10 cm (3) 2, 3, 5 cm. Justifie.', '(1) Non : 8 > 7. (2) Oui : 10 < 11. (3) Points alignés : 5 = 2 + 3.'],
    ['Construis ABC avec AB = 6 cm, AC = 4 cm, BC = 5 cm ; puis DEF avec DE = 5 cm, angle D = 40°, angle E = 60°.', 'Constructions au compas et au rapporteur, précises au mm et au degré.'],
    ['Calcule : (1) Â = 45°, B̂ = 65°, Ĉ ? (2) Triangle isocèle d’angle principal 40° : angles de la base ? (3) Triangle rectangle avec un angle de 35° : l’autre angle aigu ?', '(1) 70°. (2) 70° et 70°. (3) 55°.'],
    ['Deux droites (d) et (d’) sont coupées par une sécante ; deux angles alternes-internes mesurent 72° et 72°. Rédige la démonstration : que peut-on dire de (d) et (d’) ?', 'Je sais que les angles alternes-internes sont égaux ; or si deux droites coupées par une sécante forment des angles alternes-internes égaux, elles sont parallèles ; donc (d) // (d’).']]);
  E('M8', [
    ['Complète : dans un parallélogramme, les côtés opposés sont … et …, les angles opposés sont …, les diagonales …', 'parallèles et de même longueur ; égaux ; se coupent en leur milieu.'],
    ['Construis ABCD parallélogramme avec AB = 5 cm, BC = 3 cm, angle B = 110° ; puis un losange dont les diagonales mesurent 6 cm et 4 cm.', 'Constructions exactes ; pour le losange, diagonales perpendiculaires de même milieu.'],
    ['ABCD est un parallélogramme avec Â = 110° et AB = 7 cm. Calcule B̂, Ĉ, D̂ et CD.', 'B̂ = 70°, Ĉ = 110°, D̂ = 70°, CD = 7 cm.'],
    ['ABCD est un parallélogramme dont les diagonales sont perpendiculaires. Démontre sa nature. Même question si ses diagonales ont la même longueur.', 'Losange (diagonales perpendiculaires) ; rectangle (diagonales de même longueur).']]);
  E('M9', [
    ['Calcule l’aire : triangle de base 8 cm et hauteur 5 cm ; parallélogramme de base 6 cm et hauteur 4 cm ; triangle rectangle de côtés de l’angle droit 3 cm et 4 cm.', '20 cm² ; 24 cm² ; 6 cm².'],
    ['Cercle de rayon 4 cm (π ≈ 3,14) : périmètre ? Disque de rayon 10 cm : aire ?', '≈ 25,12 cm ; ≈ 314 cm².'],
    ['Volume : prisme de base 15 cm² et hauteur 8 cm ; cylindre de rayon 3 cm et hauteur 10 cm. Convertis le second en litres.', '120 cm³ ; ≈ 282,6 cm³ ≈ 0,28 L.'],
    ['Un aquarium (pavé) mesure 50 cm × 30 cm × 40 cm. Combien de litres d’eau peut-il contenir ?', '60 000 cm³ = 60 dm³ = 60 L.']]);
  E('M10', [
    ['Que fait ce programme : « mettre x à 2 ; répéter 3 fois : mettre x à x × 2 ; dire x » ?', 'Il dit 16 (2 → 4 → 8 → 16).'],
    ['Écris un programme qui trace un triangle équilatéral de côté 100, puis un hexagone régulier.', 'Répéter 3 fois : avancer de 100, tourner de 120° ; répéter 6 fois : avancer, tourner de 60°.'],
    ['Écris un programme de quiz : demander 7 × 8, dire « Bravo » si la réponse est 56, sinon « Non, c’est 56 ».', 'demander ; si réponse = 56 alors dire « Bravo » sinon dire « Non, c’est 56 ».'],
    ['Décris un mini-jeu avec une variable « score » : initialisation, augmentation, condition de fin.', 'mettre score à 0 au départ ; ajouter 1 à chaque réussite ; si score = 10 alors dire « Gagné » et arrêter.']]);

  E('P1', [
    ['Donne la signification de ces pictogrammes : flamme, main rongée, tête de mort, point d’exclamation.', 'Inflammable ; corrosif ; toxique ; irritant ou nocif.'],
    ['Question : le sucre se dissout-il plus vite dans l’eau chaude ? Écris une hypothèse et un protocole avec une expérience témoin.', 'Hypothèse argumentée ; deux verres identiques, même quantité de sucre et d’eau, seule la température change ; mesurer le temps de dissolution.'],
    ['Une éprouvette contient 50 mL d’eau. On y plonge un caillou : le niveau monte à 68 mL. Volume du caillou en mL et en cm³ ? Comment lit-on le niveau ?', '18 mL = 18 cm³ ; au bas du ménisque, l’œil à hauteur du liquide.'],
    ['Écris le protocole pour peser 100 mL d’huile avec un bécher. Convertis : 2,5 kg en g ; 3 400 g en kg ; 0,75 L en mL.', 'Poser le bécher vide, appuyer sur « tare », verser l’huile, lire. 2 500 g ; 3,4 kg ; 750 mL.']]);
  E('P2', [
    ['Complète : forme propre, volume propre, compressible pour le solide, le liquide, le gaz.', 'Solide : oui, oui, non ; liquide : non (prend la forme du récipient), oui, non ; gaz : non, non, oui.'],
    ['Nomme : glace → eau ; eau → vapeur ; vapeur → eau ; eau → glace.', 'Fusion ; vaporisation ; liquéfaction (condensation) ; solidification.'],
    ['Courbe : la température de la glace pilée chauffée monte de −10 °C à 0 °C, reste à 0 °C pendant 4 min, puis monte. Interprète le palier. À quelle température l’eau bout-elle à Johannesburg ?', 'Palier de fusion : la glace fond à température constante (corps pur) ; vers 95 °C (altitude).'],
    ['Dessine les particules d’un solide, d’un liquide et d’un gaz. Explique pourquoi on peut comprimer l’air d’une seringue mais pas l’eau.', 'Solide serré et ordonné ; liquide serré et désordonné ; gaz espacé. Les particules du gaz sont espacées : on peut les rapprocher.']]);
  E('P3', [
    ['Classe : eau sucrée, eau + huile, eau boueuse, sirop, eau salée. Homogène ou hétérogène ?', 'Homogènes : eau sucrée, sirop, eau salée ; hétérogènes : eau + huile, eau boueuse.'],
    ['Légende le schéma de l’eau salée : soluté, solvant, solution. Quand la solution est-elle saturée ?', 'Soluté : sel ; solvant : eau ; solution : eau salée ; saturée quand le sel ne se dissout plus.'],
    ['On mélange 500 g d’eau et 50 g de sel. Masse de la solution ? Justifie.', '550 g : la masse se conserve lors d’une dissolution.'],
    ['Propose un protocole pour obtenir de l’eau limpide puis de l’eau pure à partir d’eau boueuse et salée. Comment vérifier qu’un liquide contient de l’eau ?', 'Décantation, filtration (eau limpide mais salée), distillation (eau pure) ; sulfate de cuivre anhydre blanc qui devient bleu.']]);
  E('P4', [
    ['Schématise un circuit avec une pile, un interrupteur, une lampe et un moteur en série.', 'Symboles normalisés en une seule boucle.'],
    ['Deux lampes en série, puis deux lampes en dérivation : que se passe-t-il quand on dévisse une lampe ? Pourquoi les prises d’une maison sont-elles en dérivation ?', 'Série : tout s’éteint ; dérivation : l’autre reste allumée ; pour que chaque appareil fonctionne indépendamment.'],
    ['Conducteur ou isolant : cuivre, plastique, mine de crayon, verre, eau salée, bois sec.', 'Conducteurs : cuivre, mine, eau salée ; isolants : plastique, verre, bois sec.'],
    ['Explique ce qu’est un court-circuit et cite trois règles de sécurité avec le secteur.', 'Bornes reliées par un fil sans dipôle : échauffement, risque d’incendie. Ne jamais toucher une prise ou un fil dénudé, pas d’appareil près de l’eau, expériences avec des piles seulement.']]);
  E('S1', [
    ['Relevé : zone ombragée et humide (mousses : 12, cloportes : 8) ; zone ensoleillée et sèche (mousses : 0, cloportes : 1). Quel facteur explique la répartition ?', 'L’humidité et la lumière : mousses et cloportes préfèrent l’ombre et l’humidité.'],
    ['Des grillons sont placés dans un bocal fermé avec une sonde : le dioxygène passe de 21 % à 18 % en une heure. Interprète. Quel témoin faut-il ? Comment montrer le rejet de dioxyde de carbone ?', 'Les grillons consomment du dioxygène : ils respirent ; témoin : bocal identique sans grillons ; l’eau de chaux se trouble.'],
    ['Associe l’organe respiratoire : poisson, sauterelle, humain, dauphin.', 'Branchies ; trachées ; poumons ; poumons.'],
    ['En aval d’une usine, le dioxygène dissous d’une rivière passe de 9 à 3 mg/L et les truites disparaissent. Explique et propose une solution.', 'Moins de dioxygène, les espèces exigeantes ne peuvent plus respirer ; traiter les rejets (station d’épuration).']]);
  E('S2', [
    ['Rythme cardiaque : repos 70, effort 150, 1 min après 120, 3 min après 85. Trace le graphique et décris l’évolution.', 'Hausse pendant l’effort puis retour progressif vers le repos (récupération).'],
    ['Explique pourquoi le cœur et la respiration accélèrent pendant l’effort.', 'Les muscles consomment plus de dioxygène et de glucose ; le sang doit les apporter plus vite et emporter le dioxyde de carbone.'],
    ['Complète le trajet du sang : cœur → … → cœur → … → cœur. Où le sang se charge-t-il en dioxygène ?', 'Cœur → poumons → cœur → organes → cœur ; dans les poumons.'],
    ['Donne trois conseils d’hygiène de vie pour un collégien et justifie-les.', 'Dormir 9 h environ ; bouger 60 min par jour ; manger varié (pas de tabac ni dopage) ; justifications.']]);
  E('S3', [
    ['Photo d’un canyon : explique sa formation en trois étapes.', 'Érosion de la roche par l’eau, transport des particules, sédimentation plus loin.'],
    ['On arrose un relief de sable avec et sans mousse. Que montre l’expérience ? Cite une limite du modèle.', 'La végétation freine l’érosion ; limite : la durée et les matériaux ne sont pas réalistes.'],
    ['Utilise les tests pour identifier : une roche fait effervescence à l’acide ; une roche imperméable et malléable ; une roche à cristaux de trois couleurs.', 'Calcaire ; argile ; granite.'],
    ['Inondation dans une ville au bord d’un fleuve : identifie l’aléa, les enjeux et propose deux mesures de prévention.', 'Aléa : la crue ; enjeux : habitants, maisons, écoles ; interdire de construire en zone inondable, digues, surveillance et alerte.']]);
  E('T1', [
    ['Fais la bête à cornes d’une gourde : à qui rend-elle service ? sur quoi agit-elle ? dans quel but ?', 'À l’utilisateur ; sur l’eau ; pour la transporter et boire.'],
    ['Lampe de poche : associe chaque fonction technique à sa solution (fournir l’énergie, commander, éclairer, protéger).', 'Piles ; interrupteur ; DEL ; boîtier.'],
    ['Quel matériau pour un porte-téléphone léger et recyclable ? Justifie avec deux propriétés. Rends mesurable : « il doit être léger ».', 'Carton ou aluminium (léger, recyclable) ; masse inférieure à 200 g.'],
    ['Décris le cycle de vie d’une canette et propose une fin de vie responsable.', 'Extraction (bauxite), fabrication, transport, utilisation, fin de vie : tri et recyclage.']]);
  E('T2', [
    ['Porte automatique : identifie le capteur, le traitement et l’actionneur.', 'Détecteur de présence ; carte électronique (programme) ; moteur.'],
    ['Complète l’algorigramme d’un éclairage automatique : début, lire la luminosité, test, allumer ou éteindre, boucle.', 'Losange « luminosité < seuil ? » : oui → allumer ; non → éteindre ; retour à la lecture.'],
    ['Écris le programme correspondant avec une boucle et une condition.', 'répéter indéfiniment : si luminosité < 50 alors allumer la DEL sinon éteindre la DEL.'],
    ['Quand tu regardes une vidéo en ligne, qui est le client, qui est le serveur ? À quoi sert l’adresse IP ? Donne deux conseils pour protéger tes données.', 'Client : ton appareil ; serveur : l’ordinateur qui stocke la vidéo ; l’adresse IP identifie l’appareil ; mot de passe long et unique, ne pas partager sa position.']]);

  E('H1', [
    ['Place sur une frise : 622, 800, 1099, 1258, et indique l’événement.', '622 Hégire ; 800 couronnement de Charlemagne ; 1099 prise de Jérusalem ; 1258 prise de Bagdad par les Mongols.'],
    ['Définis : calife, croisade, chrétienté.', 'Successeur de Mahomet ; expédition militaire vers Jérusalem à l’appel du pape ; ensemble des peuples chrétiens.'],
    ['Document : mosaïque de Justinien (Ravenne, VIe siècle). Présente-le (nature, date, lieu) et explique ce qu’il montre du pouvoir de l’empereur.', 'Mosaïque byzantine ; l’empereur, auréolé, entouré d’évêques et de soldats : pouvoir politique et religieux réunis.'],
    ['Paragraphe argumenté : montre que chrétiens et musulmans ont eu des contacts variés entre le VIIe et le XIIIe siècle.', 'Introduction ; contacts pacifiques (commerce, traductions à Tolède, chiffres arabes) ; contacts guerriers (croisades, Reconquista) ; conclusion.']]);
  E('H2', [
    ['Place sur une frise : 987, 1214, 1337-1453, 1429.', 'Hugues Capet ; Bouvines ; guerre de Cent Ans ; Jeanne d’Arc fait sacrer Charles VII.'],
    ['Définis : seigneurie, dîme, commune, vassal.', 'Territoire d’un seigneur ; impôt dû à l’Église ; ville qui s’administre grâce à une charte ; homme lié à un seigneur par un serment.'],
    ['Enluminure des *Très Riches Heures du duc de Berry* (mois de juin) : présente, décris, interprète.', 'Manuscrit du XVe siècle ; paysans qui fauchent devant un château ; montre le travail des paysans et la domination du seigneur.'],
    ['Paragraphe : comment le roi de France renforce-t-il son pouvoir entre le XIe et le XVe siècle ?', 'Agrandissement du domaine royal (Bouvines), impôts, armée permanente, justice et administration ; exemples datés.']]);
  E('H3', [
    ['Place sur une frise : 1492, 1517, 1598, 1661-1715.', 'Colomb en Amérique ; Luther ; édit de Nantes ; règne personnel de Louis XIV.'],
    ['Définis : humanisme, Réforme, monarchie absolue.', 'L’humain au centre, retour aux textes antiques ; naissance du protestantisme ; le roi a tous les pouvoirs, de droit divin.'],
    ['Portrait de Louis XIV par Rigaud (1701) : relève et explique trois symboles du pouvoir.', 'Couronne et sceptre (royauté), épée (guerre, justice), manteau fleurdelisé (monarchie française), pose majestueuse.'],
    ['Paragraphe : comment Louis XIV montre-t-il son pouvoir ?', 'Portraits, Versailles et la cour, contrôle de la noblesse, pouvoir absolu de droit divin.']]);
  E('G1', [
    ['Graphique : 1 milliard d’humains en 1800, 2,5 en 1950, 6 en 2000, 8 en 2022. Décris l’évolution avec des chiffres.', 'Croissance très forte, surtout depuis 1950 : la population a été multipliée par 8 en deux siècles.'],
    ['Explique les quatre étapes de la transition démographique et place le Niger et le Japon.', 'Natalité et mortalité fortes ; baisse de la mortalité ; baisse de la natalité ; les deux faibles. Niger : étape 2 ; Japon : étape 4 (vieillissement).'],
    ['Que mesure l’IDH ? Montre les inégalités à l’échelle mondiale et à l’échelle de Johannesburg.', 'Santé, éducation, revenu ; pays riches / pays pauvres ; Sandton / Alexandra.'],
    ['Réalise le croquis des grands foyers de peuplement du monde (titre, légende, figurés).', 'Asie de l’Est, Asie du Sud, Europe en foncé ; déserts peu peuplés en clair ; titre et légende.']]);
  E('G2', [
    ['Classe : charbon, soleil, vent, pétrole, gaz, eau. Pourquoi l’Afrique du Sud développe-t-elle les énergies renouvelables ?', 'Fossiles : charbon, pétrole, gaz ; renouvelables : soleil, vent, eau. Pour réduire la pollution et les délestages, le charbon s’épuisant.'],
    ['Le Cap, 2018 : quelles sont les causes de la crise de l’eau ? Quelles mesures ont été prises ?', 'Sécheresse, croissance de la population ; restrictions à 50 L par jour, réparations des fuites, économies.'],
    ['Où la faim touche-t-elle le plus de personnes ? Pourquoi peut-on parler de gaspillage alimentaire ?', 'Afrique subsaharienne et Asie du Sud ; environ un tiers de la nourriture est perdue ou gaspillée.'],
    ['Paragraphe : comment gérer durablement une ressource ? Utilise l’exemple de l’eau ou de l’énergie.', 'Définition du développement durable ; exemples de solutions (économies, renouvelables, recyclage de l’eau).']]);
  E('G3', [
    ['Courbe des températures : +1,2 °C depuis 1850. Quelles en sont les causes ? Cite deux effets.', 'Gaz à effet de serre des activités humaines (charbon, pétrole, déforestation) ; vagues de chaleur, sécheresses, montée des eaux.'],
    ['Pour le Bangladesh et le Sahel, donne l’effet principal du changement climatique et la vulnérabilité des populations.', 'Bangladesh : inondations, montée des eaux ; Sahel : sécheresses ; populations pauvres, peu de moyens de protection.'],
    ['Explosion de l’usine AZF (Toulouse, 2001) : identifie l’aléa, les enjeux et deux mesures de prévention.', 'Explosion industrielle ; habitants et bâtiments proches ; éloigner les habitations, plans d’alerte et d’évacuation.'],
    ['Classe en atténuation ou adaptation : panneaux solaires, digue, vélo, cultures résistantes à la sécheresse, isolation des maisons, arbres en ville.', 'Atténuation : panneaux solaires, vélo, isolation ; adaptation : digue, cultures résistantes, arbres en ville.']]);

  E('L1', [
    ['Écoute (lue par l’enseignant) : « My name is Kate. I live in London. I always get up at seven. I go to school by bus. Right now, I am eating my lunch. » Note : ville, heure du lever, moyen de transport, ce qu’elle fait maintenant.', 'Londres ; 7 h ; en bus ; elle déjeune.'],
    ['Présent simple ou be + -ing : (1) She (go) to school by bus. (2) Look! The cat (sleep). (3) Every Sunday I (visit) my grandparents. (4) They (play) football now.', '(1) goes (2) is sleeping (3) visit (4) are playing.'],
    ['Traduis : se réveiller, emploi du temps, uniforme, toujours, jamais.', 'wake up ; timetable ; uniform ; always ; never.'],
    ['Présente ta journée d’école en une minute (routine, horaires, matières).', 'Présent simple, adverbes de fréquence, heures, prononciation compréhensible.']]);
  E('L2', [
    ['Texte : « Nelson Mandela was born in 1918. He fought against apartheid and spent 27 years in prison. He became President of South Africa in 1994. » (1) When was he born? (2) How many years in prison? (3) When did he become President?', '(1) In 1918. (2) 27 years. (3) In 1994.'],
    ['Mets au prétérit : help, live, go, take, become, see.', 'helped, lived, went, took, became, saw.'],
    ['Pose la question puis mets à la forme négative : « He went to London. »', 'Did he go to London? He didn’t go to London.'],
    ['Raconte en huit phrases la vie d’un héros (réel ou légendaire) avec first, then, after that, finally.', 'Prétérit correct, connecteurs, faits précis.']]);
  E('L3', [
    ['Écoute : « ¡Hola! Me llamo Lucía. Tengo doce años. Vivo en Madrid. Tengo un hermano. » Note : nom, âge, ville, famille.', 'Lucía ; 12 ans ; Madrid ; un frère.'],
    ['Écris en chiffres : quince, veinte, doce, treinta y uno.', '15 ; 20 ; 12 ; 31.'],
    ['Traduis : le père, la mère, le frère, la sœur, les grands-parents.', 'el padre, la madre, el hermano, la hermana, los abuelos.'],
    ['Présente-toi et ta famille en cinq phrases à l’oral.', 'Me llamo…, Tengo… años, Vivo en…, mi familia ; prononciation compréhensible.']]);
  E('L4', [
    ['Écoute : « Me gusta el fútbol. Me encantan los videojuegos. No me gustan las matemáticas. » Note ce qu’il aime, adore, n’aime pas.', 'Aime le football ; adore les jeux vidéo ; n’aime pas les maths.'],
    ['Complète avec gusta ou gustan : (1) Me … la música. (2) Me … los perros. (3) No me … el café. (4) Me … las ciencias.', 'gusta ; gustan ; gusta ; gustan.'],
    ['Écris en espagnol : il est 10 heures ; il est une heure ; la récréation ; les mathématiques.', 'Son las diez ; es la una ; el recreo ; las matemáticas.'],
    ['Dialogue à deux : demande et dis ta matière préférée et l’heure du début des cours.', '¿Qué asignatura te gusta? — Me gusta… ; ¿A qué hora empiezan las clases? — A las…']]);
  E('A1', [
    ['Réalise un portrait déformé ou abstrait (format A4, technique au choix) à partir d’une photo de toi ou d’un camarade.', 'Projet mené jusqu’au bout, écart volontaire avec la ressemblance, choix plastiques cohérents.'],
    ['Présente ton travail en une minute : intention, choix, difficultés.', 'Vocabulaire du cours, explication des choix.'],
    ['Cite une œuvre étudiée (artiste, titre) et explique son lien avec ton travail.', 'Par exemple Picasso (cubisme) ou Magritte, *La Trahison des images*.'],
    ['Emploie trois mots du cours pour décrire ta production.', 'Représentation, cadrage, point de vue, déformation, abstraction.']]);
})(typeof window !== 'undefined' ? window : globalThis);
