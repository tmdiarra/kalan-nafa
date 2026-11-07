/* 6e Langue vivante (L1), Arts (A1) et EPS (E1). */
(function (root) {
  'use strict';
  var B = root.C6B, z = B.z, D = B.D, R = B.R, K = B.K, W = B.W, M = B.M, E = B.E, P = B.P, L = B.L, T = B.T, Q = B.Q, X = B.X;

  /* ======================================================================== L1 */
  B.add({
    id: 'L1', disc: 'lv', tri: [1, 2, 3], weeks: 'Année', skills: ['6e.an.an-comprendre-oral', '6e.an.an-comprendre-ecrit', '6e.an.an-present', '6e.an.an-vocabulaire', '6e.an.an-parler-ecrire'],
    title: 'Anglais : communication du quotidien et vie au collège',
    comp: 'Comprendre et s’exprimer en anglais au niveau A1/A2 du CECRL : saluer, se présenter, parler de sa famille, de son collège et de ses routines quotidiennes.',
    enjeu: 'Découvrir la langue et la culture des pays anglophones (Royaume-Uni, États-Unis, Australie) à travers des situations réelles de communication.',
    eval: 'Évaluation des compétences orales (écoute et prise de parole en continu) et écrites (fiche d’identité et court paragraphe descriptif).',
    pre: 'Notions d’anglais du Cycle 2-3 (nombres, couleurs, consignes simples).',
    voc: 'greetings, classroom, family, routine, breakfast, hobby, timetable, uniform, nationality',
    allo: 'Supports visuels flashcards bilingues avec prononciation audio, gestes associés aux consignes.',
    mat: 'Flashcards de vocabulaire, enregistrements de locuteurs natifs anglophones, cartes du monde anglophone.',
    competences: [
      ['Saluer et se présenter', 'Dire son nom, son âge, sa nationalité et où l’on habite.'],
      ['Comprendre les consignes de classe', 'Open your book, sit down, raise your hand, listen.'],
      ['Décrire sa famille et ses animaux', 'Utiliser « have got » et le génitif (’s) de possession.'],
      ['Parler de sa journée au collège', 'Employer le présent simple pour décrire ses habitudes et ses goûts (like / love / hate).']
    ],
    notions: ['Les pronoms personnels et l’auxiliaire be au présent', 'Have got et l’expression de la possession', 'Le présent simple et la 3e personne en -s', 'La culture des collèges britanniques (uniforme, timetable)'],
    seances: [
      z(1, 'Hello! Nice to meet you : se présenter en anglais', 55,
        ['Saluer de façon formelle et informelle (Good morning / Hi).', 'Poser des questions sur l’identité et y répondre (What’s your name? How old are you? Where are you from?).'],
        'Badges d’identité de collégiens de Londres, New York et Sydney.',
        [['Warm-up', 10, 'Écoute d’un dialogue d’accueil en Angleterre. Repérer les formules de salutation.'], ['Pair-work', 20, 'Jeu de rôle à deux : échanger son identité avec son voisin.'], ['Grammar focus', 15, 'Conjugaison de be au présent (I am, you are, he/she is).'], ['Trace', 10, 'Fiche de présentation personnelle rédigée.']],
        ['Dialogue à trous guidé : « My name is... I am ... years old ». Prononciation des sons th [θ/ð].', 'Présenter une célébrité anglophone à la 3e personne (He is... / She is...).'],
        'Critère : prononciation intelligible et emploi correct des pronoms et de be.', 'Fiche outil « Introducing myself ».',
        'Pour faire connaissance en anglais, on utilise des formules rituelles polies et le verbe be au présent.',
        [T(['Question', 'Réponse modèle', 'Signification'], [['What is your name?', 'My name is Lucas (or I’m Lucas).', 'Comment tu t’appelles ?'], ['How old are you?', 'I am eleven years old.', 'Quel âge as-tu ?'], ['Where are you from?', 'I am from France / I live in Paris.', 'D’où viens-tu ?']], 'Les questions clés de présentation')],
        [Q('Quelle est la réponse correcte à la question « How old are you? » ?', ['I am fine, thank you', 'I am eleven years old', 'My name is Sarah', 'Yes, I do'], 1, 'On donne son âge avec le verbe be en anglais.'),
          Q('Comment dit-on poliment « Ravi de vous rencontrer » en anglais ?', ['Goodbye', 'Nice to meet you', 'Good night', 'Please'], 1, 'Formule d’accueil rituelle.')],
        [['Greeting', 'Salutation en anglais (Hello, Good morning, Hi).']]),
      z(2, 'In the classroom : consignes et matériel scolaire', 55,
        ['Comprendre et utiliser le vocabulaire de la classe et des fournitures scolaires.', 'Réagir immédiatement aux consignes orales du professeur (Listen, quiet, write, open).'],
        'Flashcards des fournitures (pencil case, ruler, notebook, rubber, scissors).',
        [['Simon says', 10, 'Jeu d’écoute et d’action physique rapide (Stand up, touch your book, raise your hand).'], ['Vocabulary', 20, 'Nommer les objets de sa trousse et de son sac à dos (What have you got in your schoolbag?).'], ['Demandes polies', 15, 'Can I borrow a pen, please? / May I go to the board?'], ['Trace', 10, 'Tableau des fournitures et expressions utiles.']],
        ['Vignettes illustrées des objets avec nom en anglais sous rabat.', 'Créer une charte des 5 règles d’or de la classe en anglais.'],
        'Critère : réaction sans erreur à 5 consignes orales données en anglais.', 'Fiche « Classroom English ».',
        'Le cours d’anglais se déroule en immersion : on apprend à demander la parole, emprunter du matériel et comprendre les consignes dans la langue cible.',
        [L(['Listen carefully (Écoutez attentivement)', 'Open your workbook at page 12 (Ouvrez votre cahier d’activités)', 'Raise your hand before speaking (Levez la main avant de parler)', 'Can I have a tissue, please? (Puis-je avoir un mouchoir, s’il vous plaît ?)', 'I don’t understand (Je ne comprends pas)'])],
        [Q('Que signifie la consigne « Open your copybook » ?', ['Ferme ton livre', 'Ouvre ton cahier', 'Range tes affaires', 'Écris au tableau'], 1, 'Copybook ou notebook désigne le cahier d’exercices.'),
          Q('Comment demande-t-on poliment à un camarade de nous prêter une règle ?', ['Give me your ruler', 'Can you lend me a ruler, please?', 'Where is the ruler?', 'No ruler'], 1, 'L’auxiliaire can et le mot please marquent la politesse.')],
        [['Classroom English', 'Ensemble des expressions usuelles employées pour communiquer pendant le cours d’anglais.']]),
      z(3, 'Meet my family : la famille et les animaux de compagnie', 55,
        ['Nommer les membres de la famille (mother, father, brother, sister, grandparents).', 'Exprimer la possession avec have got et le génitif ’s (This is Peter’s dog).'],
        'Arbre généalogique illustré d’une famille britannique type.',
        [['Family tree', 10, 'Observation de l’arbre généalogique des Simpson ou de la famille royale britannique.'], ['Grammar focus', 20, 'L’expression de la possession : I have got two sisters / My father’s car (la voiture de mon père).'], ['Speaking', 15, 'Chaque élève présente un membre de sa famille avec son prénom et son animal.'], ['Trace', 10, 'Schéma de l’arbre généalogique et règle du génitif.']],
        ['Arbre généalogique pré-rempli avec étiquettes magnétiques.', 'Décrire un animal imaginaire avec plusieurs têtes ou ailes en utilisant have got.'],
        'Critère : emploi correct de have got et placement exact de l’apostrophe du génitif.', 'Fiche outil « Family and Possession ».',
        'Pour parler de sa famille et de ses animaux en anglais, on utilise l’auxiliaire have got et le génitif ’s qui relie le possesseur à ce qu’il possède.',
        [R('Le génitif de possession (’s)', ['Possesseur + ’s + objet possédé', 'Exemple : Tom’s cat = Le chat de Tom.', 'My sister’s bedroom = La chambre de ma sœur.']),
          T(['Pronom', 'Have got au présent', 'Exemple'], [['I / You / We / They', 'have got (ou ’ve got)', 'I have got a dog.'], ['He / She / It', 'has got (ou ’s got)', 'She has got two brothers.']], 'Conjugaison de have got')],
        [Q('Comment traduit-on « Le vélo de Brian » en anglais ?', ['The bike of Brian', 'Brian’s bike', 'Brian have bike', 'Bike Brian'], 1, 'On place d’abord le propriétaire avec ’s : Brian’s bike.'),
          Q('Complète avec la bonne forme : « She (...) got a lovely cat. »', ['have', 'has', 'is', 'are'], 1, 'À la 3e personne du singulier (he, she, it), on utilise has got.')],
        [['Génitif', 'Marque grammaticale de possession en anglais notée avec une apostrophe et un s (’s).']]),
      z(4, 'My daily routine : ma journée de collégien', 55,
        ['Décrire sa routine quotidienne (I wake up, I have breakfast, I go to school).', 'Découvrir la vie dans un collège en Angleterre (le port de l’uniforme, la timetable, les clubs après la classe).'],
        'Vidéo d’un élève de 6e (Year 7) à Londres présentant sa journée d’école.',
        [['Écoute active', 10, 'Relever les heures clés de la journée : 7:30 wake up / 8:45 school starts.'], ['Routine en images', 20, 'Ordonner les activités quotidiennes avec connecteurs chronologiques (First, then, after that).'], ['Le présent simple', 15, 'Règle de la 3e personne : on ajoute un « -s » au verbe (He plays, she eats).'], ['Trace', 10, 'Paragraphe modèle « A typical school day ».']],
        ['Horloge visuelle associée aux vignettes d’activités.', 'Comparer sa journée de collégien français avec celle d’un collégien britannique (uniforme, lunchbox).'],
        'Critère : rédaction d’au moins 4 phrases cohérentes au présent simple avec connecteurs.', 'Fiche « Daily Routine ».',
        'Pour raconter ses habitudes quotidiennes en anglais, on emploie le présent simple en n’oubliant pas d’ajouter un « s » au verbe à la 3e personne du singulier.',
        [T(['Moment', 'Action en anglais', 'Traduction'], [['Morning (Matin)', 'I wake up and I brush my teeth.', 'Je me réveille et je me brosse les dents.'], ['8:00 am', 'I have breakfast (cereal, toast).', 'Je prends mon petit déjeuner.'], ['8:30 am', 'I go to school by bus.', 'Je vais au collège en bus.'], ['Afternoon', 'Lessons finish at 3:30 pm, then I play football.', 'Les cours finissent à 15 h 30, puis je joue au foot.']], 'Une journée d’école britannique')],
        [Q('Quelle lettre doit-on impérativement ajouter au verbe au présent simple avec He ou She ?', ['Un « -d »', 'Un « -s »', 'Un « -ing »', 'Rien du tout'], 1, 'Exemple : He plays football, she likes music.'),
          Q('Que portent traditionnellement les élèves dans la quasi-totalité des collèges au Royaume-Uni ?', ['Des vêtements de ski', 'Un uniforme scolaire aux couleurs de l’école', 'Un costume de déguisement', 'Leur pyjama'], 1, 'L’uniforme scolaire (school uniform) est une tradition très vivante.')],
        [['Routine', 'Ensemble des habitudes et activités répétées quotidiennement.']])
    ],
    ex: [
      X('Choisis la bonne forme : « My brother (...) football every Saturday. »', 'plays', 'Ajoute un -s à la 3e personne du singulier.', 'plays (he plays).', ['play', 'plays', 'playing', 'is play']),
      X('Comment dit-on en anglais : « Je n’ai pas de sœur » ?', 'I haven’t got a sister', 'Forme négative de have got.', 'I haven’t got a sister (or I don’t have a sister).', ['I am not a sister', 'I haven’t got a sister', 'I no have sister', 'I has not sister']),
      X('Traduire en anglais : « Le chien de Lucy »', 'Lucy’s dog', 'Utilise le génitif ’s de possession.', 'Lucy’s dog.', ['The dog of Lucy', 'Lucy’s dog', 'Dog Lucy', 'Lucy has dog'])
    ],
    cards: [
      ['Comment demande-t-on son nom à quelqu’un en anglais ?', 'What is your name?'],
      ['Comment dit-on « J’ai onze ans » en anglais ?', 'I am eleven years old (avec le verbe be).'],
      ['Quelle est la règle pour la 3e personne du singulier au présent simple ?', 'On ajoute un « -s » à la fin de la base verbale (he works, she reads).'],
      ['Que signifie l’expression « have got » ?', 'Avoir, posséder (I have got = j’ai).'],
      ['Qu’est-ce que le « school uniform » au Royaume-Uni ?', 'L’uniforme obligatoire porté par les collégiens composé généralement d’une veste, d’une chemise et d’une cravate.']
    ],
    exam: {
      title: 'Évaluation L1 : Anglais – Identité, famille et collège', mins: 50,
      parts: [
        ['Listening comprehension', 'Comprendre un enregistrement oral', 5, 'Écoute la présentation d’un élève de Year 7 à Manchester et complète sa fiche (nom, âge, membres de la famille, animaux, sport préféré).', 'Fiche complétée sans erreur avec les informations factuelles relevées.'],
        ['Grammar and vocabulary', 'Maîtriser be, have got et le génitif', 5, 'Complète avec be ou have got : (1) She (...) 11 years old ; (2) They (...) a big dog ; (3) Traduis : « Le cartable de Mark ».', '(1) is ; (2) have got ; (3) Mark’s schoolbag.'],
        ['Reading comprehension', 'Lire un court texte sur un collège britannique', 5, 'Lis le témoignage d’Amy sur son école et réponds en anglais par des phrases courtes aux 3 questions posées.', 'Réponses courtes bien formulées reprenant les éléments textuels avec grammaire correcte.'],
        ['Writing expression', 'Rédiger sa présentation personnelle', 5, 'Rédige en anglais un paragraphe de six lignes pour te présenter à ton correspondant (nom, âge, ville, description de ta famille et de tes deux activités du week-end).', 'Paragraphe soigné, emploi correct du présent simple et des connecteurs, vocabulaire riche et orthographe maîtrisée.']
      ],
      rubric: [['Exactitude de la compréhension de l’oral', 5], ['Maîtrise grammaticale (be, have got, génitif)', 5], ['Compréhension du texte écrit', 5], ['Richesse et correction de la production écrite', 5]]
    }
  });

  /* ======================================================================== A1 */
  B.add({
    id: 'A1', disc: 'art', tri: [1, 2, 3], weeks: 'Année', skills: ['6e.fr.vocabulaire'],
    title: 'Arts plastiques et éducation musicale : formes, couleurs et voix',
    comp: 'Explorer les matières, les outils et les couleurs en arts plastiques ; expérimenter les rythmes, les timbres et la voix en éducation musicale.',
    enjeu: 'Développer sa créativité et sa sensibilité artistique à travers la pratique plastique et l’écoute musicale guidée.',
    eval: 'Réalisation d’une production plastique originale et participation expressive à un chant choral.',
    pre: 'Pratiques artistiques et chorale de l’école élémentaire.',
    voc: 'nuance, matière, texture, cadrage, point de vue, pulsation, tempo, nuance musicale, timbre, mélodie, polyphonie',
    allo: 'Cercle chromatique bilingue en couleurs, partitions imagées avec graphisme du rythme.',
    mat: 'Papiers de différentes textures, gouaches, pinceaux, pastels, instruments de percussions, enregistrements musicaux variés.',
    competences: [
      ['Expérimenter les mélanges de couleurs', 'Créer des nuances à partir des trois couleurs primaires.'],
      ['Explorer le cadrage et l’espace', 'Varier les points de vue (plongée, contre-plongée, gros plan).'],
      ['Maintenir une pulsation régulière', 'Frapper dans les mains ou sur un tambourin au tempo demandé.'],
      ['Chanter en chœur avec justesse', 'Écouter les autres voix et respecter le rythme et les nuances (piano, forte).']
    ],
    notions: ['Couleurs primaires et secondaires', 'Le cadrage et la composition', 'Pulsation, tempo et nuances sonores', 'Le timbre des instruments et des voix'],
    seances: [
      z(1, 'La couleur et la matière en arts plastiques', 55,
        ['Comprendre le cercle chromatique : couleurs primaires, secondaires et complémentaires.', 'Créer des textures et des matières avec différents outils (brosse, éponge, raclette).'],
        'Tubes de gouache (cyan, magenta, jaune), feuilles à dessin épaisses, éponges.',
        [['Le cercle magique', 10, 'Obtenir toutes les couleurs à partir des 3 primaires : cyan + jaune = vert, magenta + jaune = orange, cyan + magenta = violet.'], ['Atelier matière', 25, 'Créer un camaïeu de bleu ou de vert en variant la texture (frotté, gratté, tamponné).'], ['Mise en valeur', 10, 'Observer comment deux couleurs complémentaires (bleu et orange) se renforcent mutuellement.'], ['Bilan', 10, 'Trace écrite sur les mélanges chromatiques.']],
        ['Palette guidée avec doses égales pour les mélanges.', 'Créer un contraste chaud/froid sur un même dessin.'],
        'Critère : cercle chromatique exact sans mélange boueux.', 'Fiche outil « Le cercle chromatique et les nuances ».',
        'À partir des trois couleurs primaires fondamentales, l’artiste compose une infinité de nuances et de contrastes émotionnels.',
        [T(['Couleur primaire 1', 'Couleur primaire 2', 'Couleur secondaire obtenue'], [['Cyan (bleu pur)', 'Jaune primaire', 'Vert'], ['Magenta (rouge pur)', 'Jaune primaire', 'Orange'], ['Cyan', 'Magenta', 'Violet']], 'Les mélanges secondaires')],
        [Q('Quelles sont les trois couleurs primaires que l’on ne peut pas fabriquer par mélange ?', ['Vert, orange, violet', 'Cyan, magenta, jaune', 'Noir, blanc, gris', 'Rouge, vert, bleu'], 1, 'Ce sont les couleurs de base de la synthèse soustractive.'),
          Q('Quelle couleur obtient-on en mélangeant du cyan et du jaune ?', ['Du violet', 'Du vert', 'Du marron', 'De l’orange'], 1, 'Cyan + jaune donne le vert.')],
        [['Cercle chromatique', 'Représentation ordonnée des couleurs pures et de leurs dégradés.']]),
      z(2, 'Le point de vue et le cadrage dans l’image', 55,
        ['Comprendre comment l’artiste ou le photographe choisit son point de vue.', 'Expérimenter le gros plan, le plan d’ensemble, la vue en plongée (du haut) et contre-plongée (du bas).'],
        'Cadres de visée en carton découpé, reproductions de tableaux célèbres.',
        [['Manipulation du cadre', 15, 'Regarder un même objet à travers le cadre cartonné en s’approchant (gros plan) ou en s’éloignant (plan large).'], ['Plongée et contre-plongée', 15, 'Plongée : écrase le sujet, le fait paraître vulnérable. Contre-plongée : grandit le sujet, le rend puissant ou menaçant.'], ['Dessin d’application', 15, 'Dessiner un personnage vu en contre-plongée impressionnante.'], ['Synthèse', 10, 'Trace écrite sur les effets de cadrage.']],
        ['Gabarit avec lignes de fuite tracées.', 'Photographier un objet sous trois cadrages différents avec une tablette.'],
        'Critère : compréhension de l’effet psychologique produit par le cadrage choisi.', 'Fiche de cours « Cadrages et points de vue ».',
        'Le cadrage n’est pas neutre : choisir un gros plan isole une émotion, tandis qu’une vue en contre-plongée confère de la grandeur héroïque au personnage.',
        [L(['Plan d’ensemble : montre le décor et l’immensité de l’espace.', 'Plan moyen : montre le personnage de la tête aux pieds.', 'Gros plan : isole un visage ou un détail pour susciter l’émotion.', 'Vue en plongée : regard du haut vers le bas (impression de petitesse).', 'Vue en contre-plongée : regard du bas vers le haut (impression de puissance).'])],
        [Q('Comment appelle-t-on une vue prise du bas vers le haut qui donne une impression de puissance ?', ['Une plongée', 'Une contre-plongée', 'Un panoramique', 'Un gros plan'], 1, 'La contre-plongée grandit le sujet représenté.'),
          Q('À quoi sert un gros plan au cinéma ou en peinture ?', ['À montrer tout le paysage lointain', 'À isoler un visage pour faire ressentir une émotion intime', 'À cacher la couleur', 'À aller plus vite'], 1, 'Il concentre toute l’attention sur le détail expressif.')],
        [['Contre-plongée', 'Prise de vue du bas vers le haut qui magnifie le sujet.']]),
      z(3, 'Rythme, pulsation et voix en musique', 55,
        ['Ressentir et maintenir la pulsation régulière d’un morceau musical.', 'Distinguer tempo (vitesse), nuances (piano, forte) et timbre des instruments et des voix.'],
        'Claves, tambourins, extraits musicaux du Carnaval des animaux de Saint-Saëns.',
        [['Échauffement vocal', 10, 'Posture, respiration abdominale et vocalises en chœur.'], ['La pulsation', 20, 'Frapper la pulsation régulière au métronome, puis varier le tempo (largo, allegro, presto).'], ['Écoute analytique', 15, 'Reconnaître le timbre des familles d’instruments (cordes, bois, cuivres, percussions).'], ['Trace', 10, 'Tableau des paramètres sonores.']],
        ['Taper la pulsation sur les cuisses avec repère visuel.', 'Inventer une cellule rythmique simple à répéter en boucle (ostinato).'],
        'Critère : maintien d’une pulsation rigoureusement régulière sans accélérer.', 'Fiche d’écoute « Les paramètres du son ».',
        'La musique repose sur la pulsation battue régulièrement comme un cœur, sur laquelle se déploient les rythmes, les mélodies et les timbres colorés des instruments.',
        [T(['Paramètre musical', 'Définition', 'Exemples de vocabulaire'], [['Pulsation', 'Battement régulier sous-jacent à la musique', 'Le tic-tac d’une horloge'], ['Tempo', 'Vitesse de la pulsation', 'Lent (largo), modéré (moderato), rapide (allegro)'], ['Nuance', 'Intensité sonore (volume)', 'Très doux (pianissimo), fort (forte), crescendo'], ['Timbre', 'Couleur sonore propre à chaque voix ou instrument', 'Voix d’enfant, violon, trompette, clarinette']], 'Les 4 grands paramètres du monde musical')],
        [Q('Comment appelle-t-on le battement régulier qui sert de repère temporel à la musique ?', ['La mélodie', 'La pulsation', 'Le silence', 'La partition'], 1, 'La pulsation est le cœur régulier du morceau.'),
          Q('Que signifie le mot italien « forte » sur une partition musicale ?', ['Jouer très lentement', 'Jouer fort avec puissance sonore', 'Arrêter de jouer', 'Chanter doucement'], 1, 'Forte indique une nuance sonore intense.')],
        [['Pulsation', 'Battement régulier et continu qui scande le temps musical.']])
    ],
    ex: [
      X('Quelles sont les trois couleurs primaires en arts plastiques ?', 'cyan, magenta, jaune', 'Les trois couleurs de base pures.', 'Cyan, magenta et jaune.', ['rouge, vert, bleu', 'cyan, magenta, jaune', 'noir, blanc, gris', 'orange, vert, violet']),
      X('Comment appelle-t-on une prise de vue où l’observateur regarde le sujet du haut vers le bas ?', 'une vue en plongée', 'Comme un oiseau qui plonge son regard.', 'Une vue en plongée.', ['une vue en contre-plongée', 'une vue en plongée', 'un plan moyen', 'un gros plan']),
      X('En musique, quel terme désigne la vitesse de la pulsation ?', 'le tempo', 'Pense à allegro ou presto.', 'Le tempo.', ['le timbre', 'le tempo', 'la nuance', 'la portée'])
    ],
    cards: [
      ['Qu’est-ce qu’une couleur secondaire ?', 'Une couleur obtenue en mélangeant deux couleurs primaires en proportions égales (orange, vert, violet).'],
      ['Quel effet produit une vue en contre-plongée ?', 'Elle donne une impression de puissance, de hauteur et de domination au sujet représenté.'],
      ['Qu’est-ce que la pulsation en musique ?', 'Le battement régulier comme une horloge qui rythme le temps musical.'],
      ['Que signifie le terme « crescendo » en musique ?', 'Augmenter progressivement l’intensité sonore (jouer de plus en plus fort).'],
      ['Qu’est-ce que le timbre d’un instrument ?', 'L’identité sonore unique et la couleur propre à chaque instrument ou voix.']
    ],
    exam: {
      title: 'Évaluation A1 : Arts plastiques et éducation musicale', mins: 50,
      parts: [
        ['Théorie des couleurs', 'Maîtriser le cercle chromatique', 5, 'Nomme les trois couleurs primaires et explique comment obtenir du vert, du violet et de l’orange. Qu’est-ce qu’une couleur complémentaire ?', 'Primaires : cyan, magenta, jaune ; vert = cyan + jaune ; violet = cyan + magenta ; orange = magenta + jaune ; couleurs complémentaires opposées sur le cercle renforçant leur éclat mutuel.'],
        ['Analyse d’un cadrage', 'Expliquer l’effet d’un point de vue', 5, 'À partir d’une œuvre peinte ou d’une affiche, analyse le choix du cadrage (plan large ou gros plan, plongée ou contre-plongée) et explique l’effet produit sur le spectateur.', 'Analyse précise justifiant comment la plongée écrase le personnage ou comment le gros plan focalise l’attention sur l’émotion.'],
        ['Paramètres sonores musicaux', 'Distinguer tempo, nuance et timbre', 5, 'Définis les termes tempo, nuance et timbre musical avec un exemple précis pour chacun.', 'Définitions complètes : tempo = vitesse (allegro), nuance = intensité (piano/forte), timbre = couleur de la voix ou de l’instrument (trompette vs violon).'],
        ['Écoute et analyse d’extrait', 'Identifier les familles d’instruments', 5, 'À l’écoute d’un extrait d’orchestre symphonique, identifie deux familles d’instruments présentes et décris l’évolution de la nuance (crescendo ou decrescendo).', 'Identification correcte des cordes et des cuivres, repérage précis de l’augmentation du volume sonore (crescendo).']
      ],
      rubric: [['Exactitude des mélanges de couleurs', 5], ['Pertinence de l’analyse du cadrage', 5], ['Rigueur des définitions musicales', 5], ['Précision de l’écoute instrumentale', 5]]
    }
  });

  /* ======================================================================== E1 */
  B.add({
    id: 'E1', disc: 'eps', tri: [1, 2, 3], weeks: 'Année', skills: ['6e.fr.vocabulaire'],
    title: 'EPS : performance, natation sécurisée et coopération sportive',
    comp: 'Gérer son effort en course de durée (demi-fond) ; valider l’attestation du savoir-nager en sécurité (ASNS) ; coopérer et s’opposer dans les jeux collectifs en respectant l’arbitrage.',
    enjeu: 'Développer sa condition physique, apprendre la natation sécurisée et faire l’expérience du fair-play et du respect des règles collectives.',
    eval: 'Épreuve de demi-fond avec régularité d’allure, validation du test nautique ASNS et comportement d’arbitrage.',
    pre: 'Pratique motrice du Cycle 3 CM1-CM2.',
    voc: 'allure, régularité, fréquence cardiaque, échauffement, savoir-nager, flottaison, propulsion, fair-play, arbitre, coopération',
    allo: 'Parcours matérialisés par des cônes de couleur, fiches d’observation simplifiées avec pictogrammes.',
    mat: 'Chronomètres, dossards de couleur, plots de balisage, bassin de natation, ballons de handball et de basket.',
    competences: [
      ['Gérer son allure de course', 'Courir à vitesse régulière sans s’arrêter pendant 12 minutes.'],
      ['Maîtriser le savoir-nager (ASNS)', 'Enchaîner entrée dans l’eau, immersion, flottaison et nage ventrale/dorsale sur 50 mètres sans reprise d’appui.'],
      ['Coopérer dans les sports collectifs', 'Faire circuler le ballon, se démarquer et respecter les décisions de l’arbitre.'],
      ['Assurer le rôle d’arbitre et d’observateur', 'Appliquer le règlement officiel avec impartialité et calme.']
    ],
    notions: ['La gestion de l’effort et le cardio', 'L’attestation du savoir-nager en sécurité', 'Les règles fondamentales des jeux collectifs', 'L’éthique sportive et le fair-play'],
    seances: [
      z(1, 'Course de demi-fond : trouver et réguler son allure', 55,
        ['Courir à une allure régulière adaptée à ses capacités sans s’essouffler prématurément.', 'Mesurer sa fréquence cardiaque au poignet ou au cou.'],
        'Piste de 200 m balisée par plots tous les 50 m, chronomètres, fiches d’allure.',
        [['Échauffement guidé', 10, 'Mobilisation articulaire progressive et montées de genoux pour préparer le cœur.'], ['Contrat d’allure', 20, 'Courir 3 séries de 4 minutes à vitesse constante : viser le même nombre de tours à chaque série.'], ['Prise de pouls', 15, 'Compter ses pulsations sur 15 secondes (× 4) à l’arrêt et après 2 minutes de récupération.'], ['Trace', 10, 'Graphique personnel de régularité de course.']],
        ['Courir en binôme : l’un court, l’autre chronomètre et note les temps de passage.', 'Calculer sa vitesse moyenne de course en km/h.'],
        'Critère : écart inférieur à 5 secondes entre les différents tours de piste.', 'Fiche de suivi de demi-fond.',
        'La course de demi-fond exige de ne pas partir trop vite : la victoire sur soi-même réside dans la maîtrise d’une allure constante et économique.',
        [D('L’**allure** est la vitesse de déplacement choisie par le coureur, mesurée en kilomètres par heure ou en temps par tour de piste.', 'Allure'),
          K(['Un départ trop rapide entraîne une accumulation d’acide lactique et oblige à marcher.', 'Une respiration rythmée (2 temps d’inspiration, 2 temps d’expiration) prévient le point de côté.'])],
        [Q('Que doit faire un coureur intelligent au début d’une course de demi-fond de 10 minutes ?', ['Sprinter de toutes ses forces pour être premier tout de suite', 'Partir à une allure régulière et modérée qu’il peut maintenir jusqu’au bout', 'Marcher les mains dans les poches', 'Faire des zigzags'], 1, 'Partir à son rythme évite l’épuisement précoce.'),
          Q('Pourquoi s’échauffe-t-on avant un effort sportif ?', ['Pour perdre du temps', 'Pour augmenter la température des muscles et protéger les articulations des blessures', 'Pour transpirer avant la douche', 'C’est une punition'], 1, 'L’échauffement prépare le système cardiaque et musculaire.')],
        [['Fréquence cardiaque', 'Nombre de battements du cœur par minute (bpm), qui augmente pendant l’effort physique.']]),
      z(2, 'Le savoir-nager en sécurité : flottaison et propulsion aquatique', 55,
        ['Valider le parcours officiel de l’Attestation du Savoir-Nager en Sécurité (ASNS).', 'Enchaîner entrée dans l’eau sans aide, passage sous un obstacle, flottaison dorsale (étoile de mer) et nage continue.'],
        'Bassin nautique avec ligne de nage, perches et bouées de sauvetage.',
        [['Entrée dans l’eau', 10, 'Sauter en grande profondeur sans reprise d’appui et remonter calmement en soufflant sous l’eau.'], ['L’obstacle', 20, 'S’immerger totalement pour franchir un cerceau sous-marin à 1 m de profondeur.'], ['Flottaison de sécurité', 15, 'Maintenir une position d’étoile de mer sur le dos pendant 10 secondes sans bouger.'], ['Trace', 10, 'Carnet d’évaluation du savoir-nager.']],
        ['Flotteur ceinture ou planche d’aide pour stabiliser la flottaison dorsale.', 'Nager 50 mètres en alternant nage ventrale (crawl/brasse) et nage dorsale.'],
        'Critère : réussite du parcours continu sans toucher le fond ni le bord.', 'Grille nationale d’évaluation ASNS.',
        'Savoir nager en sécurité signifie être capable de tomber à l’eau habillé ou sans appui, de s’orienter sous l’eau et de flotter paisiblement sur le dos pour respirer sans paniquer.',
        [R('Parcours ASNS (Attestation du Savoir-Nager en Sécurité)', ['1. Entrée dans l’eau en grande profondeur (chute ou saut).', '2. Immersion totale sous un tapis flottant.', '3. Surplace vertical puis flottaison sur le dos pendant 10 secondes.', '4. Parcours de 50 m sans reprise d’appui au bord.'])],
        [Q('Que doit-on faire en priorité si l’on tombe accidentellement dans une eau profonde ?', ['Agiter les bras dans tous les sens en criant', 'Se mettre sur le dos en position d’étoile de mer pour respirer calmement sans se fatiguer', 'Nager le plus vite possible vers le large', 'Couler au fond'], 1, 'La flottaison dorsale permet de récupérer son souffle sans dépense d’énergie.'),
          Q('Pourquoi faut-il souffler dans l’eau par le nez ou la bouche quand on nage ?', ['Pour faire des bulles amusantes', 'Pour vider les poumons et pouvoir inspirer vite dès que la tête sort de l’eau', 'Pour boire de l’eau', 'Pour nager plus lourd'], 1, 'L’expiration aquatique est la clé de la respiration en natation.')],
        [['ASNS', 'Attestation du Savoir-Nager en Sécurité, diplôme officiel validé au collège.']]),
      z(3, 'Sports collectifs : jouer ensemble et respecter l’arbitrage', 55,
        ['Participer à un jeu collectif (handball, basket ou ultimate) en se démarquant dans l’espace libre.', 'Assurer le rôle d’arbitre impartial et appliquer les règles du fair-play.'],
        'Ballons adaptés, chasubles de deux couleurs, sifflets d’arbitre.',
        [['Situation de jeu', 10, 'Match à 4 contre 4 avec interdiction de dribbler : obligation de faire circuler le ballon par des passes.'], ['Démarquage', 20, 'Créer des lignes de passe en se déplaçant dans les espaces libres en avant du porteur.'], ['L’arbitrage', 15, 'Deux élèves arbitrent le match avec sifflet : siffler les fautes, expliquer la décision calmement.'], ['Trace', 10, 'Fiche réflexe de l’esprit sportif et de l’arbitrage.']],
        ['Zone de sécurité autour du porteur de balle pour éviter les contacts brusques.', 'Tenir la feuille de marque et de score de la rencontre.'],
        'Critère : attitude fair-play, respect absolu des décisions arbitrales et passes efficaces.', 'Charte du jeune arbitre et du joueur.',
        'Dans un sport collectif, le plaisir de jouer repose sur la coopération d’équipe et sur le respect rigoureux des règles et des décisions de l’arbitre.',
        [K(['Le porteur du ballon a besoin d’aides : il faut bouger sans ballon pour lui offrir des solutions de passe.', 'L’arbitre fait partie intégrante du jeu : on ne conteste jamais un coup de sifflet.', 'Le fair-play signifie respecter ses adversaires dans la victoire comme dans la défaite.'])],
        [Q('Que doit faire un joueur qui n’a pas le ballon en sport collectif pour aider son équipe ?', ['S’asseoir par terre', 'Se démarquer dans un espace libre pour proposer une solution de passe', 'Crier sur le gardien', 'Courir vers son propre camp'], 1, 'Le démarquage actif crée les opportunités collectives.'),
          Q('Quelle attitude résume parfaitement le « fair-play » sportif ?', ['Se moquer des perdants', 'Féliciter loyalement l’adversaire et accepter les décisions de l’arbitre sans discuter', 'Quitter le terrain quand on perd', 'Tricher sans se faire voir'], 1, 'La loyauté et le respect d’autrui sont l’âme du sport.')],
        [['Fair-play', 'Conduite loyale, respectueuse et honnête dans la pratique d’un sport.']])
    ],
    ex: [
      X('En course de demi-fond, quel est le meilleur moyen de réussir son contrat de temps ?', 'maintenir une allure de course régulière', 'Courir au même rythme tout au long du parcours.', 'Maintenir une allure de course régulière sans partir trop vite.', ['sprinter dès le départ', 'maintenir une allure de course régulière', 's’arrêter tous les 100 mètres', 'marcher vite']),
      X('Que signifie le sigle ASNS en natation scolaire ?', 'Attestation du Savoir-Nager en Sécurité', 'Diplôme de sécurité aquatique.', 'Attestation du Savoir-Nager en Sécurité.', ['Association Sportive Nationale Scolaire', 'Attestation du Savoir-Nager en Sécurité', 'Action Sportive et Nautique Simple', 'Apprentissage Sans Nager Seul']),
      X('En sport collectif, quel joueur a le devoir de faire respecter les règles avec impartialité ?', 'l’arbitre', 'Muni d’un sifflet.', 'L’arbitre.', ['le capitaine', 'l’arbitre', 'le gardien', 'le spectateur'])
    ],
    cards: [
      ['Qu’est-ce que la régularité d’allure en course de demi-fond ?', 'La capacité à courir au même rythme constant sur chaque tour sans s’épuiser.'],
      ['Pourquoi la flottaison dorsale est-elle essentielle en natation de sécurité ?', 'Parce qu’elle permet de respirer facilement et de récupérer des forces sans risquer de couler.'],
      ['Qu’est-ce que le démarquage en sport collectif ?', 'Le fait de se déplacer hors de portée des défenseurs pour recevoir la balle dans l’espace libre.'],
      ['Que doit faire un joueur sanctionné par l’arbitre ?', 'Accepter la décision sans contestation ni geste d’humeur avec fair-play.'],
      ['Pourquoi s’échauffe-t-on avant une séance d’EPS ?', 'Pour faire monter la température corporelle, accélérer le rythme cardiaque et prévenir les déchirures musculaires.']
    ],
    exam: {
      title: 'Évaluation E1 : Demi-fond, natation et sports collectifs', mins: 50,
      parts: [
        ['Gestion de l’effort et cardio', 'Réguler son allure de course', 5, 'Explique pourquoi un coureur qui part à toute vitesse sur 1 500 mètres échoue presque toujours. Comment mesure-t-on sa fréquence cardiaque ?', 'Le départ en sprint entraîne un épuisement rapide en oxygène et la fabrication de toxines musculaires ; on mesure sa fréquence cardiaque en comptant les pulsations au poignet sur 15 s et en multipliant par 4.'],
        ['Sécurité aquatique ASNS', 'Détailler les étapes du savoir-nager', 5, 'Décris les compétences validées par le test du savoir-nager en sécurité (chute, immersion, flottaison dorsale, parcours de 50 m).', 'Entrée dans l’eau sans appui, passage sous un obstacle, flottaison dorsale en étoile de mer pendant 10 s pour respirer et parcours de 50 m sans reprise d’appui au bord.'],
        ['Coopération et tactique collective', 'Analyser le démarquage', 5, 'Dans un match de handball ou de basket, explique ce que signifie « se démarquer » et pourquoi le porteur de balle a besoin d’au moins deux solutions d’aide.', 'Se démarquer consiste à fuir le marquage du défenseur vers un espace libre ; le porteur a besoin d’une solution courte de sécurité et d’une solution vers l’avant pour faire progresser le jeu.'],
        ['Règles et fair-play', 'Comprendre le rôle de l’arbitre', 5, 'Définis le fair-play et cite deux règles incontournables d’un jeune arbitre officiel pendant un match au collège.', 'Le fair-play est l’esprit de loyauté et de respect mutuel ; l’arbitre doit être impartial (neutre) et expliquer calmement son coup de sifflet avec clarté sans se laisser influencer par les joueurs.']
      ],
      rubric: [['Compréhension physiologique de l’allure', 5], ['Connaissance des règles du savoir-nager', 5], ['Maîtrise tactique du jeu collectif', 5], ['Respect des valeurs d’arbitrage et fair-play', 5]]
    }
  });

})(typeof window !== 'undefined' ? window : globalThis);
