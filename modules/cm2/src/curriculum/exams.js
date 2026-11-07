/* CM2 : compléments des évaluations, pour la classe et pour l’impression. Loaded last. For each part (same order and points as
   in the sequence files), [task, corrigé]: a null task keeps the existing one; a task is replaced only when the original refers
   to a support that was not given (dictée, extrait, poème, document). Every part gets an answer key or success criteria. */
(function (root) {
  'use strict';
  var C = root.KN_CURRICULUM;
  function E(id, parts) {
    var s = C.sequences.filter(function (x) { return x.id === id; })[0];
    if (!s || !s.examen) throw new Error('exams CM2: pas d’évaluation pour ' + id);
    if (s.examen.parts.length !== parts.length) throw new Error('exams CM2: ' + id + ' a ' + s.examen.parts.length + ' parties');
    s.examen.parts.forEach(function (p, i) { if (parts[i][0]) p.task = parts[i][0]; if (parts[i][1] && !p.corr) p.corr = parts[i][1]; });
  }

  E('F1', [
    ['Texte : « Le vent hurlait. Tom serra contre lui la vieille boussole de son grand-père et regarda la forêt noire. Il avait promis de rapporter de l’eau du puits avant la nuit. Ses jambes tremblaient, mais il avança. Derrière un arbre, deux yeux jaunes brillaient. Tom respira profondément et continua son chemin en chantant. » (1) Que doit faire Tom ? (2) Quel objet emporte-t-il ? (3) Que voit-il derrière un arbre ? Réponds par des phrases en citant le texte.', '(1) Rapporter de l’eau du puits avant la nuit. (2) La vieille boussole de son grand-père. (3) Deux yeux jaunes qui brillent.'],
    [null, 'Il a peur : « ses jambes tremblaient », « respira profondément » ; il est courageux : « il avança », « continua son chemin en chantant ».'],
    [null, 'Narrateur externe : « Tom », « il » (pas de « je »). Résumé : Tom doit aller chercher de l’eau dans la forêt. Il a peur. Il voit des yeux mais continue courageusement.'],
    [null, 'Avis clair (oui ou non) appuyé sur deux éléments du texte (sa promesse, son courage / le danger).']]);
  E('F2', [
    ['Dictée : « Ce soir-là, il pleuvait sur la ville. Les enfants rentraient de l’école quand un chien perdu les suivit. Ils l’emmenèrent chez eux. Leur mère a souri et elle a préparé un panier. Le chien s’est endormi tout de suite. »', 'Imparfait : pleuvait, rentraient ; passé simple : suivit, emmenèrent ; passé composé : a souri, a préparé, s’est endormi ; leur mère ; les suivit.'],
    [null, null],
    ['Complète au passé composé et accorde : (1) Elles (partir) tôt. (2) Nous (manger) des pommes. (3) La lettre (arriver). (4) Ils (finir) leurs devoirs. (5) Léa (tomber). (6) Vous (prendre) le bus. (7) Les filles (venir). (8) Tu (voir) le film.', '(1) sont parties (2) avons mangé (3) est arrivée (4) ont fini (5) est tombée (6) avez pris (7) sont venues (8) as vu.'],
    ['Réécris au passé : « Le soleil se lève. Les oiseaux chantent. Soudain, un bruit retentit. Le chat bondit et disparaît dans les buissons. Marie sort et regarde le jardin. Tout est calme. Elle rit. Elle rentre. »', 'se levait, chantaient (imparfait : décor) ; retentit, bondit, disparut, sortit, regarda (passé simple) ; tout était calme ; elle rit ; elle rentra.']]);
  E('F3', [
    [null, 'Les cinq étapes du schéma narratif, cohérentes avec le début imposé.'],
    [null, 'Récit de 15 à 20 lignes, au passé, avec péripéties, dialogue et fin ; vocabulaire précis.'],
    [null, 'Temps du récit et accords vérifiés ; trois corrections soulignées.'],
    [null, 'Paragraphes, dialogue avec tirets et guillemets, écriture lisible.']]);
  E('F4', [
    [null, 'Texte su ; diction claire ; respect de la ponctuation et des fins de vers ; expression.'],
    ['Poème : « Le matin, la rosée brille / Comme des perles sur les fleurs ; / Le soleil doucement s’habille / De mille et mille couleurs. » Compte les vers et les strophes, donne le schéma des rimes et relève une comparaison.', '4 vers, 1 strophe ; rimes croisées ABAB (brille / s’habille, fleurs / couleurs) ; comparaison : « comme des perles ».'],
    [null, 'Haïku : 3 vers de 5, 7 et 5 syllabes ; ou acrostiche dont les initiales forment le mot ; thème de la saison respecté.'],
    [null, 'Quatre répliques précédées du nom du personnage ; deux didascalies ; jeu audible.']]);
  E('F5', [
    ['Documentaire : « Les volcans (titre). Comment naît une éruption ? (intertitre) Sous la croûte terrestre, la roche fondue, le magma, monte par une cheminée. Quand la pression est trop forte, il jaillit : c’est la lave. Où trouve-t-on des volcans ? (intertitre) Surtout au bord des plaques, comme autour de l’océan Pacifique. Légende de la photo : l’Etna, en Italie, en 2021. » Nomme le titre, les intertitres et la légende ; où trouves-tu le nom du magma, l’endroit des volcans, le nom d’un volcan ?', 'Titre « Les volcans » ; deux intertitres ; légende de la photo. Magma : 1er paragraphe ; localisation : 2e paragraphe ; l’Etna : la légende.'],
    [null, 'Mots-clés : magma, cheminée, pression, lave ; bord des plaques, Pacifique.'],
    [null, 'Texte de 6 à 8 lignes qui explique l’éruption (magma, pression, lave) avec trois connecteurs (d’abord, puis, donc, car…).'],
    [null, 'Indices de fiabilité : auteur ou site connu, date, sources citées ; cohérence avec d’autres documents.']]);
  E('F6', [
    ['Dictée : « Hier soir, les enfants que nous avons rencontrés au parc sont rentrés tard. Ils étaient fatigués mais heureux : ils avaient joué toute la journée. Leur mère les attendait sur le pas de la porte. Elle leur a servi une soupe chaude et des tartines grillées. Puis chacun est allé se coucher sans discuter. Dehors, la pluie tombait doucement sur les toits. »', 'Accords : rencontrés, rentrés, fatigués, heureux, grillées ; leur / les ; a servi ; est allé ; tombait.'],
    ['Indique le nombre de propositions et le lien : (1) Il pleut, je reste. (2) Je reste car il pleut. (3) Je reste parce qu’il pleut. (4) Le chien aboie.', '(1) 2, juxtaposées (2) 2, coordonnées (3) 2, subordonnée (4) 1, phrase simple.'],
    ['Souligne les fonctions : (1) Le chat mange la souris. (2) Ma sœur parle à son amie. (3) Le soir, nous lisons dans le salon. (4) Le ciel devient gris. (5) Les élèves écoutent la maîtresse.', '(1) sujet le chat, COD la souris (2) COI à son amie (3) CC le soir, dans le salon (4) attribut gris (5) sujet les élèves, COD la maîtresse.'],
    ['Complète : (1) Il … (a/à) faim. (2) Ils … (son/sont) partis. (3) Les fleurs sont (arroser). (4) Elle a (chanter). (5) … (Ces/Ses) livres sont à lui. (6) On … (ont/on) gagné. (7) Il … (est/et) grand … (est/et) fort. (8) Où … (ou/où) vas-tu ? (9) Les filles sont (arriver). (10) Il faut (manger).', 'a ; sont ; arrosées ; chanté ; Ses ; On a ; est, et ; Où ; arrivées ; manger.']]);
  E('F7', [
    [null, 'Réponses justifiées par des citations de l’œuvre étudiée.'],
    [null, 'Nom de l’auteur, siècle ou date de l’œuvre, un fait sur sa vie ou son époque.'],
    [null, 'Thèse claire, deux arguments avec exemples tirés de l’œuvre, conclusion.'],
    [null, 'Accords et ponctuation corrects, au moins trois connecteurs différents.']]);
  E('F8', [
    ['Trie en deux champs lexicaux : vague, sapin, écume, mousse, marée, clairière, sable, branche. Donne deux sens du mot « feuille ».', 'Mer : vague, écume, marée, sable ; forêt : sapin, mousse, clairière, branche. Feuille d’arbre ; feuille de papier.'],
    ['Décompose : impossible, relire, chanteur, déplacer, lavage. Donne trois mots de la famille de « port ».', 'im + possible ; re + lire ; chant + eur ; dé + plac + er ; lav + age. Porter, transport, portable (déporter, portail).'],
    ['Réécris en langage courant puis soutenu : « Salut ! T’as vu le prof ? Il est trop cool. »', 'Courant : « Bonjour, as-tu vu le professeur ? Il est très sympathique. » Soutenu : « Bonjour, avez-vous aperçu le professeur ? Il est fort aimable. »'],
    ['(1) Fonction de « au marché » dans « Il va au marché ». (2) Mets au passé simple : « Il prend son sac. » (3) Accorde : « Les filles sont (parti). » (4) Complète : « Il … allé … l’école. »', '(1) CC de lieu (2) Il prit son sac. (3) parties (4) est, à.']]);

  E('M3', [[null, '1/4 et 3/4 avant 1 ; 5/4 juste après 1 ; 9/4 entre 2 et 3 (2 + 1/4).'], [null, null], [null, null], [null, null]]);
  E('M6', [['Lequel est un tableau de proportionnalité ? (A) 2 → 10 ; 3 → 15 ; 5 → 25. (B) 1 → 3 ; 2 → 5 ; 3 → 7. (C) 4 → 8 ; 6 → 13 ; 8 → 16. Justifie.', 'A : on multiplie toujours par 5. B et C : pas de coefficient commun.'], [null, null], [null, null], [null, null]]);
  E('M7', [[null, 'Chaque sommet image à la même distance de l’axe, sur la perpendiculaire à l’axe ; vérification au calque.'], [null, null],
    ['Complète faces / arêtes / sommets pour le cube et le pavé droit. Parmi la croix, six carrés en ligne et un rectangle de 2 × 3 carrés, lesquels sont des patrons de cube ?', 'Cube et pavé : 6, 12, 8. Seule la croix est un patron de cube.'],
    ['Le robot part de (0 ; 0) : 3 pas à droite, 2 en haut, 1 à gauche, 3 en haut. Quelles sont ses coordonnées d’arrivée ?', '(2 ; 5).']]);
  E('M8', [['Couleurs préférées de 20 élèves : bleu, rouge, bleu, vert, bleu, jaune, rouge, bleu, vert, bleu, rouge, jaune, bleu, vert, rouge, bleu, bleu, vert, rouge, bleu. Range-les dans un tableau d’effectifs.', 'Bleu 9 ; rouge 5 ; vert 4 ; jaune 2 ; total 20.'],
    [null, 'Diagramme en bâtons avec titre, axes nommés, graduation régulière, hauteurs 9, 5, 4, 2.'], [null, null], [null, null]]);
  E('S1', [[null, 'Fusion (0 °C), solidification (0 °C), vaporisation / ébullition (100 °C au niveau de la mer, environ 95 °C à Johannesburg), condensation.'], [null, null], [null, null],
    [null, 'Évaporation (le Soleil chauffe l’eau), condensation (nuages), précipitations (pluie, neige), ruissellement et infiltration vers les rivières et la mer.']]);
  E('S2', [[null, 'Série : une seule boucle ; dérivation : deux boucles ; symboles normalisés.'],
    ['Classe : cuivre, plastique, aluminium, bois, fer, verre.', 'Conducteurs : cuivre, aluminium, fer ; isolants : plastique, bois, verre.'],
    ['Classe : soleil, charbon, vent, pétrole, eau des barrages, gaz ; donne un inconvénient des énergies fossiles.', 'Renouvelables : soleil, vent, eau ; fossiles : charbon, pétrole, gaz. Elles s’épuisent et rejettent du CO₂.'], [null, null]]);
  E('S3', [['À partir de : herbe, zèbre, gazelle, lion, guépard, termite, construis un réseau trophique et indique les rôles.', 'Herbe (producteur) → zèbre, gazelle, termite (consommateurs primaires) → lion, guépard (consommateurs secondaires).'],
    [null, 'Identification correcte en suivant les questions oui / non de la clé.'],
    [null, 'Par exemple le rhinocéros blanc : braconnage pour sa corne ; protection dans les parcs nationaux, surveillance, lutte contre le trafic.'],
    [null, 'Un fossile est un reste ou une trace d’être vivant conservé dans la roche ; il montre que des espèces ont existé et que la vie a évolué.']]);
  E('S4', [['Diagramme de Johannesburg (environ : janvier 125 mm et 21 °C ; juin 8 mm et 11 °C) : mois le plus pluvieux ? le plus chaud ? quand est la saison sèche ?', 'Le plus pluvieux et le plus chaud : janvier (été austral) ; saison sèche : l’hiver, de mai à août.'],
    [null, 'Le Soleil chauffe la Terre ; les gaz à effet de serre retiennent une partie de la chaleur ; plus il y en a, plus la Terre se réchauffe.'],
    ['Classe : panneaux solaires, digue, vélo, arbres en ville, isolation des maisons, récupérer l’eau de pluie.', 'Atténuation : panneaux solaires, vélo, isolation ; adaptation : digue, arbres en ville, récupérer l’eau de pluie.'],
    [null, 'Croûte, manteau, noyau ; les séismes se produisent surtout à la limite des plaques.']]);
  E('S5', [[null, 'Chaque repas contient des légumes ou fruits, un féculent, une source de protéines, un produit laitier, de l’eau ; peu de sucre et de gras.'],
    [null, 'Bouche, œsophage, estomac, intestin grêle, gros intestin ; les nutriments passent dans le sang au niveau de l’intestin grêle.'],
    [null, 'Le cœur pompe le sang qui apporte dioxygène et nutriments aux organes ; le pouls augmente pendant l’effort puis redescend.'],
    [null, 'Dormir environ 10 h, bouger chaque jour, se laver les mains et les dents, limiter les écrans : chacune justifiée.']]);
  E('S6', [[null, 'Une phrase claire : à qui rend-il service, sur quoi agit-il, dans quel but.'], [null, 'Trois contraintes avec une valeur et une unité (par exemple : s’arrêter à moins de 5 cm d’un obstacle).'],
    [null, 'Répéter : si distance < seuil alors reculer et tourner sinon avancer ; explication du capteur et du seuil.'], [null, 'Présentation claire ; chaque contrainte vérifiée par un test.']]);
  E('H1', [[null, '1789 Révolution ; 1792 Ire République ; 1848 suffrage universel masculin ; 1870 IIIe République ; 1882 lois Ferry ; 1905 séparation des Églises et de l’État ; 1944 droit de vote des femmes.'],
    [null, 'École gratuite, laïque, obligatoire ; vote réservé aux hommes riches, puis suffrage universel masculin (1848), puis droit de vote des femmes (1944).'],
    [null, 'Photographie d’une classe vers 1900 ; élèves en blouse, séparés filles / garçons, maître sévère ; montre l’école de la IIIe République.'],
    [null, 'Drapeau tricolore, Marseillaise, devise « Liberté, Égalité, Fraternité », Marianne, 14 juillet : sens expliqué.']]);
  E('H2', [[null, 'Le charbon alimente la machine à vapeur (usines, trains, bateaux) ; à la fin du siècle : électricité et pétrole.'],
    [null, 'Mineurs (parfois enfants), au fond de la mine, fin du XIXe siècle ; travail dangereux, sale, long et mal payé.'],
    [null, 'Les paysans partent travailler en ville ; mécanisation, chemins de fer, nouveaux engrais.'],
    [null, 'Récit au passé : longues journées à l’usine, bruit, salaire faible, logement pauvre, dimanche de repos.']]);
  E('H3', [[null, '1914-1918 ; 11 novembre 1918 ; 1939-1945 ; 8 mai 1945 ; 1957 traité de Rome ; 1992 Maastricht ; 2002 l’euro en pièces et billets.'],
    [null, 'Tranchées : boue, froid, rats, bombardements, peur ; la Résistance : des Français qui luttaient contre l’occupation allemande.'],
    [null, 'Pour honorer les soldats de la commune morts pendant les guerres.'],
    [null, 'Après deux guerres, pour garder la paix et coopérer ; étapes : CECA, traité de Rome (1957), Union européenne, euro.']]);
  E('G1', [[null, 'Johannesburg : voiture, minibus-taxis, Gautrain ; Paris : métro, bus, RER, vélo ; comparaison argumentée.'], [null, 'Deux nœuds (gare, aéroport) nommés ; trajet tracé.'],
    [null, 'Du plus au moins émetteur : avion, voiture, bus, vélo ; solutions : transports en commun, covoiturage, vélo.'],
    [null, 'Ensemble de lignes reliées ; grand centre de correspondances ; déplacement sans moteur ; partager une voiture.']]);
  E('G2', [[null, 'Ordinateur → box → réseau → câble sous-marin → centre de données → destinataire, en quelques fractions de seconde.'],
    [null, 'Très connectées : Europe, Amérique du Nord, Asie de l’Est ; peu : Afrique subsaharienne ; causes : coût, manque d’infrastructures, régions isolées.'],
    [null, 'Mot de passe solide, ne pas partager ses données, vérifier les sources, demander l’accord avant de publier une photo.'],
    [null, 'Bâtiment de serveurs qui stockent les données ; câble au fond des océans qui transporte Internet ; informations qui identifient une personne.']]);
  E('G3', [[null, 'Rafraîchir la ville, abriter la biodiversité, améliorer la santé et la détente.'], [null, 'Tri → collecte → centre de tri → usine de recyclage → nouveaux objets.'],
    [null, 'Titre, légende organisée (logements, transports doux, espaces verts, énergies renouvelables), couleurs logiques.'], [null, 'Trois choix justifiés (panneaux solaires, pistes cyclables, jardins partagés…).']]);
  E('C1', [[null, 'Chaque situation reliée à liberté, égalité, fraternité ou laïcité, avec une justification.'], [null, 'Deux généralisations repérées et expliquées comme fausses (on ne peut pas juger tout un groupe).'],
    [null, 'Règles formulées positivement (« Je… ») et justifiées.'], [null, 'Récit de son rôle et de ce qu’il a apporté aux autres.']]);
  E('C2', [[null, 'Législatif (Parlement : vote les lois), exécutif (gouvernement : les applique), judiciaire (juges) ; projet de loi, débat, vote par les deux assemblées, promulgation.'],
    [null, 'Qui a publié ? quand ? quelles preuves ? d’autres sources le confirment-elles ?'],
    [null, 'Ne pas répondre, garder des preuves (captures), bloquer, en parler à un adulte, appeler une ligne d’aide.'],
    [null, 'Points communs : élections, constitution ; différences : président élu directement en France, par le Parlement en Afrique du Sud ; langues officielles.']]);
  E('L1', [['Écoute (lue par l’enseignant) : « Hi! I’m Leo. I’m ten. I live in Cape Town. I’ve got a sister. I like football. » Coche : nom, âge, ville, famille, goût.', 'Leo ; 10 ans ; Le Cap ; une sœur ; le football.'],
    [null, 'Cinq phrases correctes : My name is…, I am…, I live in…, I have got…, I like….'],
    [null, 'Questions et réponses de base : Can I have…, please? How much is it? Thank you.'],
    [null, 'Trois phrases au présent simple (I get up at…, I go to school…).']]);
  E('L2', [[null, 'Images remises dans l’ordre de la légende écoutée.'], [null, 'Cinq phrases avec Once upon a time, then, finally ; vocabulaire de la légende.'],
    [null, 'Angleterre (Londres), Écosse (Édimbourg), pays de Galles (Cardiff), Irlande du Nord (Belfast).'], [null, 'Carte postale de quatre phrases : salutation, lieu, activité, formule de fin.']]);
  E('E1', [[null, 'Départ réactif au signal, course en ligne droite jusqu’après la ligne ; temps relevé.'], [null, 'Course d’élan, appel sur un pied dans la zone, meilleure performance mesurée.'],
    [null, 'Lancer à bras cassé sans franchir la ligne, meilleure performance mesurée.'], [null, 'Rôles de chronométreur et de juge bien tenus ; progrès calculé.']]);
  E('E2', [[null, 'Se démarque, réussit ses passes, participe à la progression vers la cible.'], [null, 'Se replace entre l’adversaire et son but ; récupère des ballons sans faute.'],
    [null, 'Décisions justes, signalées par le geste et la voix.'], [null, 'Respect des règles, des adversaires et de l’arbitre ; entraide.']]);
  E('E3', [[null, 'Chorégraphie présentée sans arrêt, début et fin marqués.'], [null, 'Trois à cinq éléments enchaînés, maîtrisés et sécurisés.'],
    [null, 'Unisson ou canon tenus sur la musique.'], [null, 'Fiche remplie avec une observation précise et un conseil positif.']]);
})(typeof window !== 'undefined' ? window : globalThis);
