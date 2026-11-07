/* CE2 Autres disciplines : EMC C1-C2, Anglais L1-L2, Arts A1-A2, EPS E1-E2, EVAR V1. */
(function (root) {
  'use strict';
  var B = root.CE2B, z = B.z, D = B.D, R = B.R, K = B.K, W = B.W, M = B.M, E = B.E, P = B.P, L = B.L, T = B.T, Q = B.Q, X = B.X;
  var LRUB = [['Compréhension orale', 6], ['Expression orale et prononciation', 6], ['Vocabulaire et structures', 5], ['Participation active', 3]];

  /* ======================================================================== C1 */
  B.add({
    id: 'C1', disc: 'emc', tri: [1], weeks: '2 séances', skills: [],
    title: 'Vivre ensemble : les règles de la classe et le conseil d’élèves',
    comp: 'Comprendre le sens des règles communes ; participer de manière constructive au conseil d’élèves ; refuser toute forme de harcèlement.',
    enjeu: 'Faire l’apprentissage de la citoyenneté active et de la responsabilité collective à l’école.',
    eval: 'Participation au débat démocratique et respect de la charte de vie de classe.',
    pre: 'Règles de cour du CE1.',
    voc: 'règle, droit, devoir, respect, conseil d’élèves, responsabilité, harcèlement, écoute, vote',
    allo: 'Règles illustrées avec pictogrammes bienveillants.',
    mat: 'Boîte à idées du conseil, charte de vie de classe affichée.',
    competences: [['Règles', 'Distinguer droit et devoir.'], ['Conseil', 'Proposer, débattre et voter.'], ['Empathie', 'Refuser le harcèlement.']],
    notions: ['Droits et devoirs', 'Le conseil de classe', 'La lutte contre le harcèlement'],
    seances: [
      z(1, 'Droits et devoirs : construire la charte de classe', 45,
        ['Comprendre qu’à chaque droit correspond un devoir équivalent.', 'Élaborer ensemble les règles pour travailler dans le calme et la sécurité.'],
        'Grandes affiches pour la charte.',
        [['Brainstorming', 10, 'De quoi avons-nous besoin pour bien apprendre ensemble ? De calme, de respect, d’aide.'], ['Droits et devoirs', 20, 'J’ai le droit de m’exprimer / J’ai le devoir d’écouter sans couper la parole. J’ai le droit d’utiliser le matériel / J’ai le devoir d’en prendre soin.'], ['Mise en forme', 10, 'Rédiger les 5 engagements clés au présent.'], ['Trace', 5, 'Signature de la charte par tous les élèves.']],
        ['Phrases courtes illustrées par un dessin.', 'Désigner les métiers et responsabilités de la classe.'],
        'Critère : distinction nette entre droit (ce qui m’est garanti) et devoir (ce que je dois respecter).', 'Charte affichée.',
        'La règle n’est pas une punition : elle protège chacun d’entre nous et garantit à tous le droit d’apprendre en sécurité dans le respect mutuel.',
        [T(['Mon droit', 'Mon devoir équivalent'], [['J’ai le droit de me tromper et d’apprendre', 'J’ai le devoir de ne pas me moquer des autres'], ['J’ai le droit d’être écouté', 'J’ai le devoir d’écouter quand quelqu’un parle'], ['J’ai le droit de jouer en sécurité', 'J’ai le devoir de ne pas bousculer ni frapper']], 'Droits et devoirs à l’école')],
        [Q('À quoi servent les règles de vie dans une école ?', ['À punir les élèves pour s’amuser', 'À permettre à tous de vivre et d’apprendre ensemble en sécurité', 'À faire du bruit', 'À rien du tout'], 1, 'Les règles protègent la liberté et la sécurité de chacun.'),
          Q('Face à un camarade qui fait une erreur en classe, quelle est l’attitude juste ?', ['Se moquer de lui', 'L’encourager avec bienveillance car se tromper fait partie de l’apprentissage', 'L’insulter', 'Sortir de la classe'], 1, 'L’erreur est normale dans l’apprentissage.')]),
      z(2, 'Le conseil d’élèves et le refus du harcèlement', 45,
        ['Participer à une réunion démocratique d’élèves présidée à tour de rôle.', 'Identifier les signaux du harcèlement et savoir alerter un adulte.'],
        'Boîte à messages (félicitations, problèmes, propositions).',
        [['Ouverture du conseil', 10, 'Rappel des règles d’or : on parle quand on a le bâton de parole, on ne juge pas les personnes.'], ['Dépouillement', 15, 'Résoudre un conflit de récréation par la discussion et le compromis.'], ['Alerter', 10, 'Que faire si un élève est toujours rejeté ou moqué ? Briser le silence et prévenir un adulte tout de suite.'], ['Trace', 10, 'Compte rendu du conseil affiché.']],
        ['Fiche à cocher pour demander la parole.', 'Jeu de rôle sur la médiation entre camarades.'],
        'Critère : participation calme sans hausser la voix, respect de la parole d’autrui.', 'Règlement du conseil.',
        'Le conseil d’élèves permet d’exprimer ses idées et de régler pacifiquement les conflits ; face au harcèlement, garder le silence est dangereux : il faut toujours en parler.',
        [R('Les trois règles du conseil d’élèves', ['1. On lève la main et on attend son tour pour parler.', '2. On écoute sans interrompre et on respecte les avis différents.', '3. On cherche ensemble des solutions justes pour la classe.'])],
        [Q('Que doit-on faire si l’on voit un camarade seul et triste qui se fait embêter tous les jours ?', ['Regarder et rigoler', 'Aller lui parler et prévenir immédiatement un adulte de confiance', 'L’ignorer', 'L’embêter aussi'], 1, 'Il faut toujours aider et alerter un adulte.'),
          Q('Qui anime et régule la parole pendant le conseil d’élèves ?', ['Le plus fort de la classe', 'Le président de séance désigné avec le bâton de parole', 'Tout le monde crie ensemble', 'Personne'], 1, 'Le président donne la parole équitablement.')])
    ],
    ex: [
      X('À l’école, les règles servent à...', 'protéger chacun et bien vivre ensemble', 'Elles garantissent le respect et la sécurité.', 'protéger chacun et bien vivre ensemble.', ['punir sans raison', 'protéger chacun et bien vivre ensemble', 'empêcher de respirer']),
      X('Si quelqu’un se fait insulter ou bousculer régulièrement, c’est...', 'du harcèlement', 'Le harcèlement est une violence répétée.', 'du harcèlement.', ['un jeu amusant', 'du harcèlement', 'normal']),
      X('Dans le conseil d’élèves, comment prend-on une décision collective ?', 'Par le vote démocratique', 'La majorité l’emporte après discussion.', 'Par le vote démocratique.', ['Par la force', 'Par le vote démocratique', 'Au hasard']),
      X('Quel est le devoir qui correspond au droit d’avoir du matériel en classe ?', 'En prendre soin et le ranger', 'Le matériel doit être respecté.', 'En prendre soin et le ranger.', ['Le casser', 'En prendre soin et le ranger', 'Le cacher']),
      X('Quel numéro vert gratuit permet de signaler le harcèlement à l’école ?', 'Le 3018 (ou 3020)', 'Numéro d’écoute national gratuit et anonyme.', 'Le 3018 (ou 3020).', ['Le 15', 'Le 18', 'Le 3018 (ou 3020)'])
    ],
    cards: [['Droit', 'Ce qui m’est accordé et garanti par la loi.'], ['Devoir', 'Ce que j’ai l’obligation morale et citoyenne de faire pour autrui.'], ['Conseil d’élèves', 'Réunion démocratique de classe pour débattre et améliorer la vie commune.'], ['Harcèlement', 'Violence répétée (mots, gestes, rejets) interdite par la loi.'], ['Empathie', 'Capacité à se mettre à la place d’un camarade pour comprendre ce qu’il ressent.']],
    exam: { title: 'Évaluation C1 · Vivre ensemble et conseil d’élèves', mins: 30, parts: [
      ['1. Droits et devoirs', 'Associer par paires', 5, 'Relie chaque droit au devoir qui lui correspond : droit de s’exprimer, droit d’utiliser les jeux de cour, droit d’apprendre à son rythme.', 'Droit de s’exprimer ↔ Devoir d’écouter ; Droit aux jeux ↔ Devoir de partager et prêter ; Droit d’apprendre ↔ Devoir de ne pas perturber la classe.'],
      ['2. Le conseil de classe', 'Règles du débat', 5, 'Cite 2 rôles importants lors d’un conseil d’élèves (ex. président, secrétaire) et explique comment on résout un désaccord.', 'Président qui distribue la parole, secrétaire qui note. On résout le conflit par le dialogue puis par un vote à main levée.'],
      ['3. Refus du harcèlement', 'Savoir réagir', 5, 'Explique la différence entre une dispute passagère et une situation de harcèlement. Que doit faire un témoin ?', 'La dispute est ponctuelle et équilibrée ; le harcèlement est répété, méchant et vise une victime isolée. Le témoin doit refuser de rire, réconforter et prévenir un adulte.'],
      ['4. Charte citoyenne', 'Rédiger un engagement', 5, 'Écris une règle d’or personnelle que tu t’engages à respecter pour que la classe soit agréable toute l’année.', 'Phrase personnelle bienveillante, correcte et réaliste.']] }
  });

  /* ======================================================================== C2 */
  B.add({
    id: 'C2', disc: 'emc', tri: [2], weeks: '2 séances', skills: [],
    title: 'Les symboles de la République française et la laïcité',
    comp: 'Identifier les symboles républicains (drapeau tricolore, devise, Marianne, hymne national, 14 juillet) ; comprendre le principe de laïcité à l’école.',
    enjeu: 'Comprendre ce qui unit tous les citoyens dans la communauté républicaine.',
    eval: 'Identification des symboles républicains et explication de la devise.',
    pre: 'Symboles vus au CE1.',
    voc: 'République, drapeau tricolore, devise, Liberté, Égalité, Fraternité, Marianne, Marseillaise, 14 juillet, laïcité',
    allo: 'Photographies couleur des symboles officiels affichés en mairie et sur les monuments.',
    mat: 'Drapeau français, buste de Marianne, enregistrement de La Marseillaise, Charte de la laïcité expliquée aux enfants.',
    competences: [['Symboles', 'Drapeau, Marianne, hymne, fête nationale.'], ['Devise', 'Liberté, Égalité, Fraternité.'], ['Laïcité', 'Vivre ensemble avec ses croyances.']],
    notions: ['Les symboles républicains', 'La devise de la France', 'La laïcité à l’école'],
    seances: [
      z(1, 'Les symboles de la République française', 45,
        ['Reconnaître le drapeau tricolore (bleu, blanc, rouge), Marianne, le 14 juillet et La Marseillaise.', 'Comprendre la signification de la devise : Liberté, Égalité, Fraternité.'],
        'Visuels des symboles, pièces de monnaie et timbres avec Marianne.',
        [['Observation', 10, 'Où voit-on le drapeau et la devise ? Sur le fronton de la mairie et de l’école publique.'], ['La devise', 20, 'Liberté (agir sans nuire à autrui), Égalité (mêmes droits pour tous devant la loi), Fraternité (solidarité et entraide entre citoyens).'], ['Marianne et hymne', 10, 'Le bonnet phrygien de Marianne (symbole d’émancipation) et l’hymne composé par Rouget de Lisle.'], ['Trace', 5, 'Fiche des symboles de la République.']],
        ['Colorier le drapeau dans l’ordre exact (bleu à la hampe, blanc au milieu, rouge au vent).', 'Trouver Marianne sur les timbres-poste et pièces d’euros.'],
        'Critère : 4 symboles identifiés sans confusion avec d’autres pays.', 'Fiche symboles.',
        'La France est une République démocratique dont les symboles unissent tous les citoyens : le drapeau tricolore, la devise « Liberté, Égalité, Fraternité », Marianne et La Marseillaise.',
        [L(['Le drapeau tricolore : bleu, blanc, rouge.', 'La devise : Liberté, Égalité, Fraternité.', 'Marianne : le visage de la République coiffée du bonnet phrygien.', 'La Marseillaise : l’hymne national.', 'La fête nationale : le 14 juillet (défilé et feux d’artifice).'])],
        [Q('Dans quel ordre se trouvent les couleurs du drapeau français en partant de la gauche ?', ['Rouge, blanc, bleu', 'Bleu, blanc, rouge', 'Blanc, bleu, rouge', 'Bleu, rouge, blanc'], 1, 'Bleu contre le mât, blanc au centre, rouge flottant au vent.'),
          Q('Que signifie le mot « Fraternité » dans notre devise républicaine ?', ['Se battre les uns contre les autres', 'Se considérer et s’entraider comme des frères et sœurs', 'Avoir beaucoup d’argent', 'Partir en vacances'], 1, 'C’est la solidarité et l’entraide entre tous les citoyens.')]),
      z(2, 'La laïcité à l’école républicaine', 45,
        ['Comprendre que la laïcité garantit la liberté de croire ou de ne pas croire.', 'Savoir que l’école publique est un lieu neutre où chacun est accueilli sans discrimination.'],
        'Charte de la laïcité à l’école illustrée.',
        [['Situation problème', 10, 'Deux élèves ont des religions différentes ou n’en ont pas : comment peuvent-ils vivre ensemble en paix ?'], ['La liberté de conscience', 15, 'Chacun est libre de penser et de croire ce qu’il souhaite dans sa vie privée.'], ['Le rôle de l’école', 10, 'À l’école publique, on apprend les mêmes savoirs communs sans qu’aucune religion ne s’impose aux autres.'], ['Trace', 10, 'Les articles clés de la Charte de la laïcité.']],
        ['Expliquer la laïcité avec la métaphore du terrain de sport neutre.', 'Dessiner l’arbre de la laïcité avec des mains de toutes les couleurs.'],
        'Critère : compréhension que la laïcité rassemble et protège la liberté de chacun.', 'Fiche laïcité.',
        'La laïcité à l’école garantit à chaque élève la liberté de conscience : elle permet à des enfants de toutes origines et croyances d’apprendre ensemble dans la fraternité.',
        [R('Les principes de la laïcité républicaine', ['1. Liberté de conscience : chacun est libre de croire ou de ne pas croire.', '2. Égalité : tous les élèves sont traités de la même manière, sans distinction.', '3. Neutralité de l’école publique : les croyances religieuses relèvent de la sphère privée.', '4. Fraternité : apprendre ensemble à devenir des citoyens éclairés.'])],
        [Q('Que garantit le principe de laïcité en France ?', ['L’obligation d’avoir une religion', 'La liberté pour chacun de croire ou de ne pas croire, dans le respect des lois', 'L’interdiction de penser', 'L’obligation de chanter tous les matins'], 1, 'La laïcité protège la liberté de conscience de chaque citoyen.'),
          Q('À l’école publique laïque, comment sont accueillis les élèves ?', ['Selon leur richesse', 'Tous de manière égale, quelle que soit leur origine ou religion', 'Seulement les garçons', 'Selon leurs notes'], 1, 'L’école publique est ouverte à tous sans distinction.')])
    ],
    ex: [
      X('Quelle est la devise officielle de la République française ?', 'Liberté, Égalité, Fraternité', 'Gravée sur les frontons des mairies et écoles.', 'Liberté, Égalité, Fraternité.', ['Travail, Famille, Patrie', 'Liberté, Égalité, Fraternité', 'Un pour tous, tous pour un']),
      X('Quelle est la date de la fête nationale en France ?', 'Le 14 juillet', 'Commémore la Fête de la Fédération de 1790.', 'Le 14 juillet.', ['Le 1er janvier', 'Le 8 mai', 'Le 14 juillet', 'Le 11 novembre']),
      X('Quel personnage féminin symbolise la République française sur les timbres et bustes ?', 'Marianne', 'Elle porte le bonnet phrygien de la liberté.', 'Marianne.', ['Jeanne d’Arc', 'Marianne', 'Marie Curie']),
      X('Quel est le titre de l’hymne national français ?', 'La Marseillaise', 'Chant patriotique composé par Rouget de Lisle.', 'La Marseillaise.', ['La Marseillaise', 'L’Hymne à la joie', 'Le Chant du départ']),
      X('La laïcité à l’école publique permet...', 'à tous les élèves d’apprendre ensemble dans le respect', 'Elle garantit la liberté et l’égalité de chacun.', 'à tous les élèves d’apprendre ensemble dans le respect.', ['d’imposer sa religion aux autres', 'à tous les élèves d’apprendre ensemble dans le respect', 'de refuser les cours'])
    ],
    cards: [['Drapeau tricolore', 'Bleu, blanc, rouge.'], ['Devise', 'Liberté, Égalité, Fraternité.'], ['Marianne', 'Allégorie de la République coiffée du bonnet phrygien.'], ['14 juillet', 'Fête nationale commémorant l’union républicaine.'], ['Laïcité', 'Liberté de conscience et neutralité de l’école publique pour vivre ensemble.']],
    exam: { title: 'Évaluation C2 · Symboles de la République et laïcité', mins: 30, parts: [
      ['1. Les symboles', 'Nommer et décrire', 6, 'Cite 4 symboles officiels de la République française et précise où on peut les voir dans ta commune.', 'Drapeau (mairie, école), Marianne (buste en mairie, timbre), Devise (fronton), La Marseillaise (cérémonies).'],
      ['2. La devise', 'Expliquer les trois mots', 6, 'Explique ce que signifie chacun des trois mots de la devise française : Liberté, Égalité, Fraternité.', 'Liberté : pouvoir agir sans nuire aux autres ; Égalité : mêmes droits devant la loi ; Fraternité : solidarité et entraide entre tous.'],
      ['3. La fête nationale', 'Date et célébration', 4, 'Quelle est la date de la fête nationale française et que fait-on ce jour-là pour la célébrer ?', 'Le 14 juillet. Défilés militaires, bals populaires, feux d’artifice dans les communes.'],
      ['4. La laïcité', 'Comprendre la charte', 4, 'Pourquoi la laïcité est-elle essentielle pour que tous les élèves de la classe s’entendent bien ?', 'Elle empêche qu’une croyance s’impose aux autres, garantit que chacun est respecté et permet de vivre ensemble en paix.']] }
  });

  /* ======================================================================== L1 */
  B.add({
    id: 'L1', disc: 'lv', tri: [1, 2], weeks: '3 semaines', skills: ['an.an-comprendre', 'an.an-parler'],
    title: 'Hello! Greetings, numbers, colours and feelings',
    comp: 'Saluer, se présenter (nom, âge), exprimer son humeur, compter jusqu’à 20 et nommer les couleurs usuelles en anglais.',
    enjeu: 'Oser s’exprimer avec plaisir dans une autre langue avec une intonation naturelle.',
    eval: 'Mini-dialogue de présentation orale en binôme et identification des couleurs/nombres.',
    pre: 'Chants d’anglais du CE1.',
    voc: 'hello, good morning, goodbye, name, how old, feelings, numbers 1-20, colours (red, blue, green, yellow, orange, purple, black, white)',
    allo: 'Flashcards illustrées avec graphie phonétique simplifiée.',
    mat: 'Peluche mascotte anglophone, flashcards nombres et couleurs, chanson audio.',
    competences: [['Saluer', 'Hello, goodbye, how are you?'], ['Se présenter', 'My name is..., I am 8 years old.'], ['Nombres et couleurs', 'Count to 20, rainbow colours.']],
    notions: ['Greetings and introductions', 'Numbers 1 to 20', 'Colours and feelings'],
    seances: [
      z(1, 'Greetings and introducing myself : What’s your name?', 45,
        ['Saluer selon le moment de la journée (Hello, Good morning, Goodbye).', 'Poser la question du prénom et y répondre : What’s your name? / My name is...'],
        'Mascotte puppet (Bobby the Bear).',
        [['Warm up', 10, 'Bobby salue la classe : « Hello! Good morning everyone! » Chanson Hello song.'], ['Dialogue pair work', 20, 'Faire circuler la balle en cercle : « Hello, what’s your name? » → « My name is Sarah. What’s your name? »'], ['Feelings', 10, 'How are you today? I’m happy 😊, I’m fine 👍, I’m tired 🥱.'], ['Trace', 5, 'Bulle de dialogue à compléter dans le cahier.']],
        ['Aide phonétique avec gestes associés aux émotions.', 'Ajouter l’âge : I am 8 years old.'],
        'Critère : prononciation claire du « My name is... » sans hésitation.', 'Flashcards greetings.',
        'En anglais, pour faire connaissance, on salue poliment et on donne son prénom : « Hello! My name is Leo. How are you today? — I am fine, thank you! »',
        [T(['English', 'Français', 'Prononciation repère'], [['Hello / Hi', 'Bonjour / Salut', '[hè-lo / haï]'], ['Good morning', 'Bonjour (le matin)', '[goud mor-ning]'], ['What’s your name?', 'Comment tu t’appelles ?', '[ouots ior nèym]'], ['My name is...', 'Je m’appelle...', '[maï nèym iz]'], ['Goodbye / Bye', 'Au revoir', '[goud-baï]']], 'Greetings and names')],
        [Q('Comment demande-t-on poliment son prénom à un nouvel ami en anglais ?', ['How old are you?', 'What’s your name?', 'Where do you live?', 'Goodbye!'], 1, '« What’s your name? » signifie « Quel est ton nom ? ».'),
          Q('Que répond-on à la question « How are you? » quand on est de bonne humeur ?', ['I am 8.', 'I’m happy, thank you!', 'My name is John.', 'No, thank you.'], 1, '« I am happy » exprime la joie.')]),
      z(2, 'Numbers from 1 to 20 and age : How old are you?', 45,
        ['Compter avec assurance jusqu’à 20 en anglais.', 'Demander et dire son âge : How old are you? / I am eight (years old).'],
        'Cartes chiffres 1 à 20, dés à jouer.',
        [['Warm up counting', 10, 'Compter en rythme en tapant dans les mains de 1 à 10, puis de 11 à 20.'], ['Focus teens', 15, 'Bien insister sur le son « -teen » (thirteen, fourteen, fifteen... twenty).'], ['Jeu de l’âge', 10, 'Chacun tire une carte d’anniversaire : « How old are you? — I’m nine! »'], ['Trace', 10, 'Écriture des nombres en lettres de 1 à 12.']],
        ['Bande numérique affichée avec lettres.', 'Jeu du bingo des nombres de 1 à 20.'],
        'Critère : reconnaissance orale des nombres 11 (eleven), 12 (twelve) et 20 (twenty).', 'Grille de loto.',
        'Les nombres de 13 à 19 se terminent tous par « -teen » : thirteen, fourteen, fifteen... Pour dire son âge, on utilise le verbe to be : « I am 8 years old ».',
        [L(['1: one, 2: two, 3: three, 4: four, 5: five', '6: six, 7: seven, 8: eight, 9: nine, 10: ten', '11: eleven, 12: twelve, 13: thirteen, 14: fourteen, 15: fifteen', '16: sixteen, 17: seventeen, 18: eighteen, 19: nineteen, 20: twenty'])],
        [Q('Comment s’écrit le nombre 12 en anglais ?', ['Ten', 'Eleven', 'Twelve', 'Twenty'], 2, 'Twelve est le nombre 12.'),
          Q('Comment dit-on « J’ai 8 ans » en anglais ?', ['I have 8 years.', 'I am 8 years old.', 'My 8 years.', 'I 8 old.'], 1, 'En anglais, on utilise le verbe être : « I am 8 ».')]),
      z(3, 'Colours, rainbow and classroom objects ; evaluation', 45,
        ['Nommer les 8 couleurs de base (red, blue, yellow, green, orange, purple, pink, brown, black, white).', 'Décrire la couleur d’un objet : It is a blue pen.'],
        'Matériel de classe de toutes les couleurs, flashcards, fiche d’évaluation L1.',
        [['The rainbow song', 10, 'Chanter « Red and yellow and pink and green, purple and orange and blue... ».'], ['Simon says colours', 10, '« Touch something yellow! Touch something green! » Déplacement actif dans la classe.'], ['Évaluation', 20, 'Fiche orale et écrite L1.'], ['Bilan', 5, 'Correction.']],
        ['Palette de peinture avec noms écrits.', 'Devinettes : « I spy with my little eye something red... ».'],
        'Barème de l’évaluation L1 (sur 20).', 'Copie.',
        'En anglais, l’adjectif de couleur se place TOUJOURS avant le nom de l’objet : on dit « a green book » et non pas « a book green » !',
        [R('Les couleurs indispensables', ['Red (rouge), Blue (bleu), Yellow (jaune), Green (vert)', 'Orange (orange), Purple (violet), Pink (rose), Brown (marron)', 'Black (noir), White (blanc), Grey (gris)', 'Règle d’or : « a red apple » (l’adjectif se place avant !).'])],
        [Q('Quelle est la couleur obtenue en mélangeant « blue » et « yellow » ?', ['Red', 'Purple', 'Green', 'Black'], 2, 'Blue + yellow = green (vert).'),
          Q('Comment dit-on « un crayon rouge » en anglais ?', ['A pencil red', 'A red pencil', 'A pencil is red', 'Pencil red a'], 1, 'L’adjectif de couleur se place avant le nom : « a red pencil ».')])
    ],
    ex: [
      X('Comment salue-t-on le matin en anglais ?', 'Good morning', 'Formule polie du matin.', 'Good morning.', ['Good night', 'Good morning', 'Goodbye']),
      X('Quel est le nombre qui vient juste après « ten » ?', 'Eleven', '10 (ten) puis 11 (eleven).', 'Eleven (11).', ['Nine', 'Eleven', 'Twelve', 'Twenty']),
      X('Quelle est la bonne réponse à « What’s your name? » ?', 'My name is Tom', 'On donne son prénom.', 'My name is Tom.', ['I am 8', 'My name is Tom', 'Yes, please']),
      X('Quelle couleur signifie « yellow » en français ?', 'Jaune', 'Comme le soleil.', 'Jaune.', ['Rouge', 'Bleu', 'Jaune', 'Vert']),
      X('Comment traduit-on « I am happy » ?', 'Je suis content', 'Ou heureux.', 'Je suis content (ou heureux).', ['Je suis triste', 'Je suis content', 'J’ai faim'])
    ],
    cards: [['Hello / Goodbye', 'Bonjour / Au revoir.'], ['What’s your name?', 'Comment t’appelles-tu ? → My name is...'], ['How old are you?', 'Quel âge as-tu ? → I am ... years old.'], ['Rainbow colours', 'Red, orange, yellow, green, blue, purple.'], ['Adjectif de couleur', 'Toujours placé avant le nom (a green bag).']],
    exam: { title: 'Évaluation L1 · Greetings, numbers and colours', mins: 30, rubric: LRUB, parts: [
      ['1. Compréhension orale', 'Écouter et cocher', 5, 'L’enseignant dit 5 phrases (ex. « I am nine », « Touch a red book »). Coche la bonne image correspondante.', '5 correspondances orales réussies.'],
      ['2. Nombres en lettres', 'Écriture et calcul', 5, 'Écris les nombres en chiffres : seven, twelve, fifteen, eighteen, twenty. Calcule : three + four = ...', '7, 12, 15, 18, 20. 3 + 4 = 7 (seven).'],
      ['3. Couleurs et objets', 'Ordre des mots', 5, 'Remets les mots dans le bon ordre : [ruler / a / yellow] ; [blue / bag / a]. Colorie les ballons de la couleur demandée.', '« A yellow ruler » ; « a blue bag ». Coloriage exact des ballons.'],
      ['4. Production orale', 'Mini-dialogue', 5, 'En binôme devant l’enseignant, salue ton camarade, demande son nom et son âge, puis réponds à ses questions.', 'Prononciation intelligible, respect de la structure interrogative et bienveillance.']] }
  });

  /* ======================================================================== L2 */
  B.add({
    id: 'L2', disc: 'lv', tri: [3], weeks: '3 semaines', skills: ['an.an-comprendre', 'an.an-parler'],
    title: 'Family, pets and preferences: I like / I don’t like',
    comp: 'Nommer les membres de sa famille et ses animaux de compagnie (pets) ; exprimer ses goûts alimentaires et de loisirs (I like / I don’t like).',
    enjeu: 'Parler de soi et de son univers familier pour échanger avec autrui en anglais.',
    eval: 'Présentation de son arbre de famille ou de son animal préféré et expression de ses goûts.',
    pre: 'L1.',
    voc: 'family, mother (mum), father (dad), brother, sister, baby, pets (dog, cat, rabbit, fish, bird, hamster), like, don’t like, food (apples, bananas, pizza, cheese)',
    allo: 'Flashcards plastifiées grand format avec symboles 👍 (I like) et 👎 (I don’t like).',
    mat: 'Arbre généalogique modèle, peluches d’animaux, flashcards aliments.',
    competences: [['Family', 'Mum, dad, brother, sister.'], ['Pets', 'Dog, cat, rabbit, bird.'], ['Preferences', 'I like / I don’t like...']],
    notions: ['Family members', 'Pets and animals', 'Likes and dislikes (I like / I don’t like)'],
    seances: [
      z(1, 'Meet my family: father, mother, brother, sister', 45,
        ['Identifier les membres proches de la famille en anglais.', 'Présenter quelqu’un avec la structure : « This is my mother », « This is my brother ». :'],
        'Photos de familles variées, flashcards famille royale ou famille Simpson.',
        [['Warm up', 10, 'Chanson du doigt de la famille : « Finger family song (Daddy finger, Mummy finger...) ».'], ['Vocabulaire', 15, 'Father/Dad, Mother/Mum, Brother, Sister, Baby, Grandfather/Grandpa, Grandmother/Grandma.'], ['Présentation', 10, 'Montrer une photo : « This is my sister. Her name is Emma. »'], ['Trace', 10, 'Dessin de sa famille légendé en anglais.']],
        ['Arbre généalogique guidé avec étiquettes autocollantes.', 'Ajouter les animaux de la famille.'],
        'Critère : 4 membres de la famille correctement nommés sans confusion frère/sœur.', 'Arbre familial.',
        'Pour présenter un membre de sa famille en anglais, on utilise la formule magique : « This is my father », « This is my sister ».',
        [T(['English', 'Français', 'Forme familière'], [['Mother', 'Mère', 'Mum / Mummy'], ['Father', 'Père', 'Dad / Daddy'], ['Brother', 'Frère', 'Bro'], ['Sister', 'Sœur', 'Sis'], ['Grandmother', 'Grand-mère', 'Grandma'], ['Grandfather', 'Grand-père', 'Grandpa']], 'Family members')],
        [Q('Comment dit-on « mon frère » en anglais ?', ['My sister', 'My brother', 'My father', 'My baby'], 1, 'Brother signifie frère (sister signifie sœur).'),
          Q('Quelle phrase utilise-t-on pour présenter sa mère à un ami ?', ['This is my mother.', 'I am my mother.', 'What is my mother?', 'Goodbye mother!'], 0, '« This is my mother » signifie « Voici ma mère ».')]),
      z(2, 'Pets: Have you got a pet? Dog, cat and rabbit', 45,
        ['Nommer les animaux de compagnie usuels (dog, cat, rabbit, fish, bird, hamster).', 'Dire si on a un animal : « I have got a cat », « I haven’t got a pet ». :'],
        'Peluches d’animaux familiers, flashcards pets.',
        [['Devinettes sonores', 10, 'Écouter des bruits d’animaux : « Woof woof! → It’s a dog! Miaow! → It’s a cat! ».'], ['Structures', 15, '« Have you got a pet? » → « Yes, I have got a rabbit! » ou « No, I haven’t got a pet ». :'], ['Mini-sondage', 10, 'Interroger 3 camarades de classe et noter les réponses au tableau.'], ['Trace', 10, 'Fiche des animaux de compagnie.']],
        ['Cartes illustrées animaux avec noms en anglais.', 'Décrire son animal : « A big brown dog », « a little white cat ». :'],
        'Critère : prononciation correcte du vocabulaire des animaux.', 'Tableau du sondage.',
        'Un animal de compagnie se dit « a pet » en anglais ; pour dire ce que l’on possède, on utilise « I have got » (J’ai).',
        [R('Les animaux de compagnie (Pets)', ['A dog (un chien), a cat (un chat), a rabbit (un lapin)', 'A fish (un poisson), a bird (un oiseau), a hamster (un hamster)', 'Structure : « I have got a dog » (J’ai un chien).'])],
        [Q('Comment traduit-on « un chat » en anglais ?', ['A dog', 'A cat', 'A bird', 'A horse'], 1, 'Cat signifie chat.'),
          Q('Que signifie « I have got a rabbit » ?', ['J’aime les lapins', 'J’ai un lapin', 'Je suis un lapin', 'Où est le lapin ?'], 1, '« I have got » exprime la possession.')]),
      z(3, 'Likes and dislikes: I like / I don’t like ; evaluation', 45,
        ['Exprimer ce qu’on aime (I like 👍) et ce qu’on n’aime pas (I don’t like 👎).', 'Parler d’aliments et de sports.'],
        'Flashcards nourriture (pizza, cheese, chocolate, salad, apples) et sports (football, tennis, swimming), fiche d’évaluation L2.',
        [['Warm up', 10, 'Jeu du pouce levé / baissé : l’enseignant montre une pizza : « I like pizza! »'], ['Pratique orale', 10, 'À deux : « Do you like apples? — Yes, I do! / No, I don’t! »'], ['Évaluation', 20, 'Fiche L2.'], ['Bilan', 5, 'Correction.']],
        ['Pictogrammes clairs pour I like / I don’t like.', 'Rédiger son profil secret : « My favourite animal is... I like... ».'],
        'Barème de l’évaluation L2 (sur 20).', 'Copie.',
        'Pour exprimer ses goûts en anglais, on utilise « I like... » avec le sourire 👍 et « I don’t like... » quand on n’aime pas 👎.',
        [M('Exprimer ses préférences', ['👍 J’aime : « I like chocolate », « I like football ».', '👎 Je n’aime pas : « I don’t like salad », « I don’t like spiders ».', '❓ Question : « Do you like apples? » → « Yes, I do / No, I don’t ».'])],
        [Q('Comment dit-on « Je n’aime pas le fromage » en anglais ?', ['I like cheese', 'I don’t like cheese', 'Cheese is bad', 'No cheese'], 1, '« I don’t like cheese » est la formule correcte.'),
          Q('Que répond-on à « Do you like swimming? » quand on adore nager ?', ['No, I don’t.', 'Yes, I do!', 'I am swimming.', 'Goodbye!'], 1, '« Yes, I do! » confirme qu’on aime.')])
    ],
    ex: [
      X('Comment dit-on « ma mère » en anglais ?', 'My mother', 'Ou My mum.', 'My mother (ou My mum).', ['My father', 'My mother', 'My sister']),
      X('Quel animal est « a dog » ?', 'Un chien', 'Le meilleur ami de l’homme.', 'Un chien.', ['Un chat', 'Un chien', 'Un poisson', 'Un oiseau']),
      X('Comment traduit-on « I like apples » ?', 'J’aime les pommes', 'Expression du goût positif.', 'J’aime les pommes.', ['Je déteste les pommes', 'J’aime les pommes', 'J’ai deux pommes']),
      X('Que signifie « I have got a sister » ?', 'J’ai une sœur', 'Possession familiale.', 'J’ai une sœur.', ['Je suis une sœur', 'J’ai une sœur', 'Où est ma sœur ?']),
      X('Quel mot anglais désigne les animaux de compagnie de la maison ?', 'Pets', 'Comme le chien ou le chat.', 'Pets.', ['Wild animals', 'Pets', 'Farm animals'])
    ],
    cards: [['Father / Mother', 'Père / Mère (Dad / Mum).'], ['Brother / Sister', 'Frère / Sœur.'], ['Pets', 'Animaux familiers (dog, cat, rabbit, bird, fish).'], ['I have got...', 'J’ai / Je possède...'], ['I like / I don’t like', 'J’aime 👍 / Je n’aime pas 👎.']],
    exam: { title: 'Évaluation L2 · Family, pets and preferences', mins: 30, rubric: LRUB, parts: [
      ['1. Compréhension orale', 'Écouter et relier', 5, 'Écoute les 4 phrases enregistrées et relie chaque personnage à son animal de compagnie (cat, dog, rabbit, fish).', '4 associations exactes réussies.'],
      ['2. Membres de la famille', 'Compléter l’arbre', 5, 'Écris les bons mots sous chaque personnage de l’arbre familial : mother, father, brother, sister, grandfather.', 'Orthographe exacte des 5 termes familiaux.'],
      ['3. Préférences', 'I like / I don’t like', 5, 'Regarde les symboles 👍 et 👎 et complète les phrases avec « I like » ou « I don’t like » pour les pommes, le football et le fromage.', 'Structure correcte avec sujet et négation si besoin.'],
      ['4. Présentation orale', 'Mon univers', 5, 'Présente-toi en 3 phrases simples : donne ton nom/âge, dis si tu as un animal et dis une chose que tu aimes.', 'Fluidité, lexique approprié, plaisir de communiquer.']] }
  });

  /* ======================================================================== A1 */
  B.add({
    id: 'A1', disc: 'art', tri: [1, 2], weeks: '2 séances', skills: [],
    title: 'Arts plastiques : couleurs, mélanges et textures',
    comp: 'Expérimenter les mélanges chromatiques (primaires, secondaires, nuances chaudes et froides) ; explorer des matières et des textures variées.',
    enjeu: 'Développer son imagination créatrice et sa sensibilité aux effets de matière.',
    eval: 'Production plastique personnelle avec contraste de couleurs et textures.',
    pre: 'Peinture au doigt et pinceau du CE1.',
    voc: 'couleurs primaires (cyan, magenta, jaune), couleurs secondaires (vert, orange, violet), nuance, texture, collage, matière, chaud, froid',
    allo: 'Palette avec doses prédosées de peinture pour éviter le gaspillage.',
    mat: 'Gouaches, pinceaux brosses, éponges, cartons ondulés, papier de verre, ciseaux.',
    competences: [['Cercle chromatique', 'Mélanger les primaires.'], ['Couleurs chaudes/froides', 'Créer une ambiance.'], ['Textures', 'Frotter, gratter, coller.']],
    notions: ['Le cercle chromatique', 'Couleurs chaudes et froides', 'Les textures et matières'],
    seances: [
      z(1, 'Les mélanges de couleurs : le cercle magique des peintres', 45,
        ['Reconnaître les 3 couleurs primaires que l’on ne peut pas fabriquer par mélange.', 'Obtenir les couleurs secondaires par mélange deux à deux.'],
        'Gouache cyan, magenta, jaune ; palettes plastiques.',
        [['Expérience magique', 10, 'Que se passe-t-il si l’on mélange du jaune et du cyan ? Du vert apparaît comme par enchantement !'], ['Les trois mélanges', 20, 'Cyan + jaune = vert. Magenta + jaune = orange. Cyan + magenta = violet. Nuancer avec plus ou moins d’une couleur.'], ['Application', 10, 'Peindre sa fleur aux 6 pétales chromatiques.'], ['Trace', 5, 'Cercle chromatique personnel séché.']],
        ['Rincer son pinceau entre chaque couleur pour ne pas salir les pots.', 'Créer un dégradé du clair au foncé avec une pointe de blanc ou noir.'],
        'Critère : 3 couleurs secondaires pures obtenues sans mélange terne.', 'Cercle chromatique.',
        'À partir des trois couleurs primaires (cyan, magenta, jaune), on fabrique toutes les couleurs du monde en les mélangeant deux à deux.',
        [T(['Couleur primaire 1', 'Couleur primaire 2', 'Couleur secondaire'], [['Cyan (bleu pur)', 'Jaune primaire', 'Vert'], ['Magenta (rouge pur)', 'Jaune primaire', 'Orange'], ['Cyan', 'Magenta', 'Violet']], 'Les mélanges secondaires')],
        [Q('Quelles sont les trois couleurs primaires fondamentales en peinture ?', ['Vert, rouge, bleu', 'Cyan, magenta, jaune', 'Noir, blanc, gris', 'Orange, violet, marron'], 1, 'Ce sont les 3 couleurs de base de la synthèse soustractive.'),
          Q('Quelle couleur obtient-on en mélangeant du magenta et du jaune ?', ['Du vert', 'Du violet', 'De l’orange', 'Du marron'], 2, 'Magenta + jaune donne l’orange.')]),
      z(2, 'Textures et matières : le tableau tactile et expressif', 45,
        ['Explorer des matières différentes (papier froissé, carton, tissu, sable) et des outils variés (brosse, éponge).', 'Créer un contraste entre couleurs chaudes et froides.'],
        'Chutes de tissus, papier bulles, ficelle, colle blanche.',
        [['Découverte tactile', 10, 'Toucher les yeux fermés : doux, rugueux, piquant, lisse, bosselé.'], ['Technique du frottage', 15, 'Poser une feuille sur une feuille d’arbre ou une pièce de monnaie et frotter à la craie grasse.'], ['Composition', 15, 'Assembler un collage expressif : un soleil chaud sur une mer froide et texturée.'], ['Trace', 5, 'Exposition éphémère et regard sur les œuvres de la classe.']],
        ['Gabarits pré-découpés pour les élèves en difficulté motrice.', 'Ajouter du sable fin dans la peinture pour faire du relief.'],
        'Critère : variété d’au moins 3 matières distinctes sur la feuille.', 'Tableau exposé.',
        'L’artiste ne se contente pas de dessiner : il fait ressentir des émotions en mariant les textures rugueuses ou douces avec les couleurs chaudes ou froides.',
        [R('Couleurs chaudes et couleurs froides', ['Couleurs chaudes (soleil, feu, énergie) : rouge, orange, jaune.', 'Couleurs froides (eau, glace, calme) : bleu, vert, violet.', 'Le contraste entre chaud et froid attire le regard et donne de la profondeur.'])],
        [Q('Parmi ces couleurs, laquelle est une couleur chaude qui évoque le soleil ?', ['Le bleu nuit', 'Le jaune éclatant', 'Le vert forêt', 'Le gris'], 1, 'Le jaune et l’orange sont des couleurs chaudes.'),
          Q('Comment appelle-t-on la technique artistique consistant à coller différents matériaux sur un support ?', ['Le collage', 'La sculpture', 'La gravure', 'Le tissage'], 0, 'Le collage combine matières et images.')])
    ],
    ex: [
      X('Combien y a-t-il de couleurs primaires que l’on ne peut pas créer par mélange ?', '3', 'Cyan, magenta et jaune.', '3 couleurs primaires.', ['2', '3', '4', '7']),
      X('Quelle couleur obtient-on en mélangeant du cyan et du jaune ?', 'Du vert', 'Mélange de bleu cyan et jaune.', 'Du vert.', ['Du violet', 'Du vert', 'De l’orange']),
      X('Le bleu et le vert sont considérés comme des couleurs...', 'froides', 'Elles évoquent l’eau, la nature et la glace.', 'froides.', ['chaudes', 'froides', 'invisibles']),
      X('Quelle sensation au toucher donne du papier de verre ?', 'Rugueuse', 'Une texture rêche et granuleuse.', 'Rugueuse.', ['Douce', 'Lisse', 'Rugueuse']),
      X('Quel outil permet de tamponner de la peinture pour donner une texture mouchetée ?', 'L’éponge', 'Ou un coton.', 'L’éponge.', ['La règle', 'L’éponge', 'Le compas'])
    ],
    cards: [['Couleurs primaires', 'Cyan, magenta, jaune.'], ['Couleurs secondaires', 'Vert, orange, violet.'], ['Couleurs chaudes', 'Jaune, orange, rouge (chaleur, lumière).'], ['Couleurs froides', 'Bleu, vert, violet (calme, fraîcheur).'], ['Texture', 'Aspect de la matière au toucher (lisse, rugueux, bosselé).']],
    exam: { title: 'Évaluation A1 · Couleurs et textures en arts', mins: 30, parts: [
      ['1. Les mélanges', 'Cercle chromatique', 5, 'Indique quelle couleur secondaire on obtient pour chaque mélange : cyan + jaune = ... ; magenta + jaune = ... ; cyan + magenta = ...', 'Vert ; Orange ; Violet (5 points).'],
      ['2. Chaud et froid', 'Ambiance de couleur', 5, 'Classe ces couleurs dans le tableau (chaudes ou froides) : bleu glacier, rouge vif, jaune soleil, vert pré, orange feu.', 'Chaudes : rouge, jaune, orange. Froides : bleu, vert.'],
      ['3. Vocabulaire des textures', 'Toucher et matière', 5, 'Associe chaque matière à son adjectif de texture : papier de verre (rugueux), miroir (lisse), coton (doux), écorce d’arbre (bosselée).', '4 correspondances exactes.'],
      ['4. Production plastique', 'Sensibilité artistique', 5, 'Sur ta feuille, réalise une composition combinant un dessin au feutre, un frottage à la craie grasse et un collage de matière.', 'Soin de la réalisation, diversité des techniques employées, créativité.']] }
  });

  /* ======================================================================== A2 */
  B.add({
    id: 'A2', disc: 'art', tri: [2, 3], weeks: '2 séances', skills: [],
    title: 'Éducation musicale : pulsation, chant et familles d’instruments',
    comp: 'Maintenir une pulsation régulière corporelle et vocale ; chanter en chœur avec justesse ; identifier les familles d’instruments (cordes, vents, percussions).',
    enjeu: 'Partager le plaisir de chanter ensemble et affiner son écoute musicale.',
    eval: 'Participation expressive au chant collectif et reconnaissance auditive des familles d’instruments.',
    pre: 'Comptines et percussions corporelles du CE1.',
    voc: 'pulsation, tempo, nuance, piano, forte, chant choral, famille d’instruments, cordes, vents (bois, cuivres), percussions',
    allo: 'Gestes de direction clairs pour démarrer et arrêter le chant ensemble.',
    mat: 'Instruments de percussion de classe (claves, maracas, tambourins), extraits musicaux variés (ex. Pierre et le Loup de Prokofiev).',
    competences: [['Pulsation', 'Battre le tempo régulier.'], ['Chant choral', 'Chanter à l’unisson en chœur.'], ['Instruments', 'Cordes, vents, percussions.']],
    notions: ['La pulsation et le tempo', 'Les nuances (piano, forte)', 'Les familles d’instruments'],
    seances: [
      z(1, 'La pulsation, le tempo et les nuances : le cœur de la musique', 45,
        ['Ressentir la pulsation comme le battement de cœur régulier d’un morceau.', 'Varier le tempo (lent, rapide) et les nuances (piano = doux, forte = fort).'],
        'Métronome mécanique, tambourin.',
        [['Échauffement corporel', 10, 'Frapper la pulsation dans les mains, puis sur les cuisses, puis sur les pieds sans accélérer.'], ['Le jeu du chef d’orchestre', 20, 'Quand le chef lève les bras, on chante fort (forte). Quand il s’accroupit, on murmure (piano). Arrêt net sur le geste fermé.'], ['Chant d’application', 10, 'Apprendre un couplet et le refrain en respectant les départs communs.'], ['Trace', 5, 'Notions de pulsation et nuances dans le cahier d’arts.']],
        ['Taper la pulsation avec un instrument doux (claves en bois).', 'Ajouter un ostinato rythmique simple (court motif répété).'],
        'Critère : maintien d’une pulsation régulière sans dévier du groupe.', 'Chant appris.',
        'La pulsation est le battement régulier qui donne son tempo à la musique ; les nuances (piano et forte) apportent de l’émotion et de la vie au chant.',
        [T(['Terme musical', 'Signification', 'Geste associé'], [['Pulsation', 'Battement régulier continu', 'Pas réguliers ou battement de cœur'], ['Tempo', 'Vitesse du morceau (lent, modéré, rapide)', 'Vitesse de balancement du métronome'], ['Piano (p)', 'Doux, tout bas', 'Doigt sur la bouche ou geste bas'], ['Forte (f)', 'Fort, avec puissance', 'Bras grands ouverts']], 'Les paramètres du son')],
        [Q('À quoi ressemble la pulsation dans un morceau musical ?', ['À un orage imprévisible', 'Au battement régulier d’un cœur ou d’une horloge', 'À une voiture qui freine', 'À rien de régulier'], 1, 'La pulsation est un repère temporel constant et régulier.'),
          Q('Que signifie l’indication « piano » sur une partition musicale ?', ['Jouer sur un piano uniquement', 'Jouer ou chanter doucement', 'Chanter très fort en criant', 'Arrêter la musique'], 1, 'Piano signifie doux en italien.')]),
      z(2, 'Les familles d’instruments : cordes, vents et percussions', 45,
        ['Classer les instruments selon leur mode de production du son.', 'Reconnaître le timbre des instruments dans Pierre et le Loup.'],
        'Extraits audio de Pierre et le Loup (flûte/oiseau, hautbois/canard, clarinette/chat, cor/loup, cordes/Pierre).',
        [['Écoute aveugle', 10, 'Fermer les yeux : comment est produit le son de cet instrument ? On frotte une corde, on souffle dans un tuyau ou on tape ?'], ['Les trois familles', 20, '1. Cordes (frottées comme le violon, pincées comme la guitare, frappées comme le piano). 2. Vents (flûte, trompette, clarinette). 3. Percussions (tambour, xylophone, cymbales).'], ['Quiz Pierre et le Loup', 10, 'Associer le personnage à son instrument.'], ['Trace', 5, 'Arbre des familles d’instruments.']],
        ['Vignettes d’instruments avec code couleur par famille.', 'Manipuler de vraies percussions pour ressentir les vibrations.'],
        'Critère : 4 instruments sur 5 classés dans la bonne famille.', 'Fiche instruments.',
        'On classe les instruments en trois grandes familles selon la manière dont ils vibrent : les instruments à cordes, les instruments à vent et les percussions.',
        [L(['Famille des cordes : violon, violoncelle, guitare, harpe, piano.', 'Famille des vents : flûte traversière, clarinette, trompette, saxophone, trombone.', 'Famille des percussions : tambour, batterie, triangle, xylophone, timbales.'])],
        [Q('Dans quelle famille classe-t-on la trompette et la flûte ?', ['La famille des cordes', 'La famille des vents', 'La famille des percussions', 'La famille des claviers'], 1, 'On souffle dedans pour faire vibrer la colonne d’air.'),
          Q('Quel instrument de la famille des cordes représente le courageux Pierre dans le conte musical ?', ['Le violon et les cordes frottées', 'Le cor d’harmonie', 'Les timbales', 'La flûte'], 0, 'Le quatuor à cordes joue le thème joyeux de Pierre.')])
    ],
    ex: [
      X('Comment appelle-t-on le battement régulier sur lequel repose un morceau de musique ?', 'La pulsation', 'Comme le tic-tac d’une horloge.', 'La pulsation.', ['Le refrain', 'La pulsation', 'Le silence']),
      X('Que signifie chanter « forte » en musique ?', 'Chanter fort', 'Avec puissance vocale sans crier.', 'Chanter fort.', ['Chanter tout bas', 'Chanter fort', 'Chanter vite']),
      X('À quelle famille d’instruments appartient le violon ?', 'Les cordes', 'Ses cordes sont frottées avec un archet.', 'Les cordes.', ['Les cordes', 'Les vents', 'Les percussions']),
      X('Quel instrument à percussion est composé de lames de bois accordées que l’on frappe ?', 'Le xylophone', 'Frappé avec des mailloches.', 'Le xylophone.', ['La trompette', 'Le violoncelle', 'Le xylophone']),
      X('Dans un chant choral, que signifie chanter « à l’unisson » ?', 'Chanter tous la même mélodie ensemble', 'Toutes les voix réunies sur le même air.', 'Chanter tous la même mélodie ensemble.', ['Chanter chacun une chanson différente', 'Chanter tous la même mélodie ensemble', 'Faire du silence'])
    ],
    cards: [['Pulsation', 'Battement régulier de base de la musique.'], ['Tempo', 'Vitesse d’interprétation d’un morceau (lent, allegro).'], ['Nuance', 'Intensité sonore : piano (doux), forte (puissant).'], ['Famille des cordes', 'Violon, guitare, harpe, violoncelle.'], ['Famille des vents', 'Flûte, clarinette, trompette, trombone.']],
    exam: { title: 'Évaluation A2 · Pulsation, chant et instruments', mins: 30, parts: [
      ['1. Le rythme et les nuances', 'Vocabulaire musical', 5, 'Explique la différence entre le tempo et la nuance d’un morceau de musique. Donne la signification de piano et forte.', 'Le tempo est la vitesse ; la nuance est le volume (puissance). Piano = doux ; Forte = fort.'],
      ['2. Les familles d’instruments', 'Classification', 6, 'Classe ces 6 instruments dans la bonne famille (cordes, vents, percussions) : flûte, guitare, tambour, trompette, violoncelle, triangle.', 'Cordes : guitare, violoncelle ; Vents : flûte, trompette ; Percussions : tambour, triangle.'],
      ['3. Écoute analytique', 'Reconnaissance auditive', 4, 'À l’écoute de deux extraits musicaux, indique pour chacun : le tempo (lent ou rapide) et la famille d’instruments principale.', 'Identification correcte du tempo et du timbre dominant.'],
      ['4. Pratique chorale', 'Chanter en chœur', 5, 'Participation au chant collectif de la classe : posture droite, justesse, écoute des autres et respect des silences.', 'Évaluation continue de la posture, du regard et de l’engagement expressif.']] }
  });

  /* ======================================================================== E1 */
  B.add({
    id: 'E1', disc: 'eps', tri: [1, 2], weeks: '2 séances', skills: [],
    title: 'EPS : course de régularité, sauts et lancers',
    comp: 'Gérer son effort en course de durée (régularité d’allure sans s’arrêter) ; mesurer et améliorer ses performances en saut et lancer.',
    enjeu: 'Développer ses capacités motrices, son endurance cardio-respiratoire et son goût de l’effort personnel.',
    eval: 'Contrat de course de régularité (10 minutes) et épreuves athlétiques mesurées.',
    pre: 'Course et jeux de poursuite du CE1.',
    voc: 'endurance, allure régulière, fréquence cardiaque, souffle, échauffement, impulsion, réception, saut en longueur, lancer de précision',
    allo: 'Parcours balisé tous les 25 mètres avec repères visuels colorés.',
    mat: 'Chronomètres, dossards, plots, fiches de contrat de course, vortex ou balles lestées, fosse de saut.',
    competences: [['Course de durée', 'Réguler son allure sur 10 min.'], ['Sauts', 'Enchaîner course d’élan et impulsion.'], ['Lancers', 'Lancer loin et précis à bras cassé.']],
    notions: ['L’allure régulière et le souffle', 'L’échauffement indispensable', 'Sauter et lancer avec précision'],
    seances: [
      z(1, 'Course longue : trouver et tenir son allure de régularité', 45,
        ['Courir à vitesse modérée constante sans s’essouffler ni s’arrêter pendant 8 à 10 minutes.', 'Ressentir son rythme respiratoire et prendre son pouls.'],
        'Piste circulaire balisée, chronomètre, tableau des tours.',
        [['Échauffement guidé', 10, 'Course lente, talons-fesses, montées de genoux et mobilisation articulaire (chevilles, genoux).'], ['Contrat d’allure', 20, 'Courir en binôme : le coureur doit faire chaque tour dans le même temps (l’observateur note le temps au tour).'], ['Retour au calme', 10, 'Marche lente, étirements doux et prise de pouls au poignet.'], ['Trace', 5, 'Graphique de régularité dans le carnet d’EPS.']],
        ['Courir avec un camarade lièvre au même rythme.', 'Tester la respiration 2 temps inspire / 2 temps expire.'],
        'Critère : écart inférieur à 5 secondes entre les différents tours de piste.', 'Fiche contrat coureur.',
        'En course d’endurance, le secret pour réussir est de ne jamais partir trop vite : on doit courir à une allure où l’on est capable de parler sans être essoufflé.',
        [M('Les trois clés de la course longue', ['1. Départ calme : ne jamais sprinter au signal sonore.', '2. Respiration rythmée : souffler régulièrement par la bouche.', '3. Foulée souple : bras fléchis à 90°, regard droit devant soi.'])],
        [Q('Que doit faire un coureur au début d’une course de durée de 10 minutes ?', ['Partir en sprintant le plus vite possible', 'Partir à une allure modérée et régulière qu’il peut garder jusqu’au bout', 'S’asseoir par terre', 'Fermer les yeux'], 1, 'Partir à son rythme évite l’asphyxie et le point de côté.'),
          Q('Pourquoi s’échauffe-t-on obligatoirement avant toute séance de sport ?', ['Pour perdre du temps', 'Pour préparer le cœur et éviter les blessures musculaires', 'Pour avoir très soif', 'C’est une punition'], 1, 'L’échauffement fait monter la température des muscles.')]),
      z(2, 'Sauter loin et lancer précis : le biathlon athlétique', 45,
        ['Prendre une course d’élan étalonnée et frapper la planche d’appel d’un seul pied pour sauter loin.', 'Lancer un vortex ou une balle à bras cassé au-dessus de l’épaule.'],
        'Fosse de saut ou tapis de réception, vortex en mousse, ruban métreur.',
        [['Échauffement spécifique', 10, 'Sautillements à cloche-pied et lancers légers pour chauffer les épaules.'], ['Atelier saut en longueur', 15, 'Course d’élan de 8 foulées, impulsion sur un pied sans mordre et réception pieds joints amortie.'], ['Atelier lancer de vortex', 15, 'Placement de profil, bras cassé haut, transfert du poids vers l’avant pour lancer loin dans le couloir.'], ['Trace', 5, 'Fiche de performance individuelle.']],
        ['Zone d’appel élargie (zone de 50 cm) pour sécuriser l’impulsion.', 'Lancer avec élan de 3 pas.'],
        'Critère : impulsion sur un pied et réception équilibrée sans chute en arrière.', 'Fiche athlétisme.',
        'En saut comme en lancer, l’énergie vient de la vitesse de la course d’élan transmise vers l’avant et vers le haut avec un geste bien coordonné.',
        [R('Les principes du saut et du lancer', ['Saut : course d’élan progressive, appel puissant sur un seul pied, réception souple sur deux pieds fléchis.', 'Lancer : profil face à la cible, le projectile part au-dessus de l’épaule (bras cassé), accompagnement du geste jusqu’au bout.'])],
        [Q('Sur combien de pieds prend-on l’appel pour un saut en longueur en athlétisme ?', ['Sur un seul pied d’appel', 'Sur les deux pieds joints', 'Sur les genoux', 'Sur les mains'], 0, 'L’impulsion se prend sur un seul pied d’appel.'),
          Q('Comment doit être le bras au moment de projeter un vortex ou une balle de lancer ?', ['Sous la hanche comme à la pétanque', 'Bras cassé avec la main au-dessus du niveau de l’épaule', 'Bras complètement mou', 'Les deux mains ensemble'], 1, 'Le lancer athlétique se fait au-dessus de l’épaule.')])
    ],
    ex: [
      X('En course de durée, quelle allure doit-on viser ?', 'Une allure régulière et modérée', 'Une vitesse constante économique.', 'Une allure régulière et modérée.', ['Un sprint maximal', 'Une allure régulière et modérée', 'Marcher tout le temps']),
      X('Que se passe-t-il au niveau du cœur pendant un effort sportif ?', 'Il bat plus vite pour envoyer de l’oxygène aux muscles', 'La fréquence cardiaque augmente.', 'Il bat plus vite pour oxygéner les muscles.', ['Il s’arrête', 'Il bat plus vite pour envoyer de l’oxygène aux muscles', 'Il ne change pas']),
      X('Comment doit-on amortir la réception d’un saut pour protéger ses genoux et son dos ?', 'En fléchissant souplement les jambes', 'Comme un ressort.', 'En fléchissant souplement les jambes.', ['En restant raide comme un piquet', 'En fléchissant souplement les jambes', 'En tombant sur le dos']),
      X('À quel endroit du corps prend-on facilement son pouls après une course ?', 'Au poignet ou au cou', 'Où passe l’artère.', 'Au poignet ou sur le côté du cou.', ['Au genou', 'Au poignet ou au cou', 'Sur le ventre']),
      X('Le fair-play en athlétisme consiste à...', 'encourager ses camarades et respecter les juges', 'Respect et esprit d’équipe.', 'encourager ses camarades et respecter les juges.', ['tricher sur les marques', 'encourager ses camarades et respecter les juges', 'se moquer du dernier'])
    ],
    cards: [['Allure régulière', 'Vitesse constante économique en course de durée.'], ['Fréquence cardiaque', 'Nombre de pulsations du cœur par minute (augmente à l’effort).'], ['Échauffement', 'Préparation indispensable du système cardiaque et musculaire.'], ['Impulsion', 'Poussée explosive sur le pied d’appel pour sauter.'], ['Bras cassé', 'Position haute de la main au-dessus de l’épaule pour lancer loin.']],
    exam: { title: 'Évaluation E1 · Course de régularité et athlétisme', mins: 30, parts: [
      ['1. Gestion de l’effort', 'Régularité de course', 6, 'Contrat de course de 10 minutes : courir sans marcher en maintenant des temps au tour réguliers (moins de 5 secondes d’écart).', 'Validation du contrat de régularité et absence d’arrêt.'],
      ['2. Saut en longueur', 'Technique de saut', 5, 'Enchaîner course d’élan, impulsion sur un pied sans mordre et réception deux pieds équilibrée.', 'Coordination globale du saut et maîtrise de la réception.'],
      ['3. Lancer à bras cassé', 'Trajectoire et distance', 5, 'Effectuer 3 lancers de vortex dans un couloir balisé en respectant la posture de profil et le bras haut.', 'Position du corps, armé du bras et trajectoire haute du projectile.'],
      ['4. Connaissances santé', 'Le corps en mouvement', 4, 'Cite 2 effets de l’effort physique sur ton corps (cœur, respiration, transpiration) et explique pourquoi il faut boire de l’eau après le sport.', 'Augmentation du rythme cardiaque, essoufflement, sueur. Boire pour réhydrater le corps et éviter les crampes.']] }
  });

  /* ======================================================================== E2 */
  B.add({
    id: 'E2', disc: 'eps', tri: [2, 3], weeks: '2 séances', skills: [],
    title: 'EPS : jeux collectifs, démarquage et fair-play',
    comp: 'S’organiser collectivement dans un jeu de ballon (handball, basket, ultimate) ; faire des passes et se démarquer ; respecter l’arbitrage.',
    enjeu: 'Expérimenter la coopération au sein d’une équipe et vivre les valeurs du fair-play.',
    eval: 'Comportement de jeu collectif (passes, démarquage) et respect des règles d’arbitrage.',
    pre: 'Jeux de passes du CE1.',
    voc: 'jeu collectif, passe, réception, démarquage, espace libre, attaquant, défenseur, cible, arbitre, faute, fair-play',
    allo: 'Chasubles de couleurs contrastées et zone interdite au gardien matérialisée.',
    mat: 'Ballons souples taille 1, chasubles deux couleurs, plots, sifflet.',
    competences: [['Se démarquer', 'Appel de balle dans l’espace libre.'], ['Faire circuler', 'Passes précises vers l’avant.'], ['Arbitrer', 'Siffler et expliquer la faute.']],
    notions: ['Attaquant et défenseur', 'Le démarquage efficace', 'Le respect de l’arbitre et le fair-play'],
    seances: [
      z(1, 'La passe à 10 et la circulation de balle sans dribble', 45,
        ['Conserver le ballon en équipe en faisant circuler la balle par des passes rapides.', 'Interdire le dribble pour obliger à la coopération et au démarquage.'],
        'Terrain délimité par des plots, ballons souples.',
        [['Échauffement passes', 10, 'Passes à deux en mouvement : passe de poitrine, passe avec rebond.'], ['La passe à 10', 20, 'Deux équipes de 4 : l’équipe qui réussit 10 passes consécutives sans interception marque 1 point. Interdiction de dribbler et de toucher le porteur de balle.'], ['Débriefing', 10, 'Pourquoi certaines équipes perdent-elles la balle ? Parce que les joueurs restent statiques sans bouger !'], ['Trace', 5, 'Règle d’or du démarquage.']],
        ['Zone protégée de 1 mètre autour du porteur de balle.', 'Autoriser 1 dribble de dégagement pour les élèves hésitants.'],
        'Critère : faire au moins 3 passes vers des partenaires différents sans garder la balle plus de 5 secondes.', 'Fiche de match.',
        'Dans un sport collectif, le joueur sans ballon a un rôle essentiel : il doit courir dans un espace libre pour offrir une solution de passe à son camarade.',
        [M('Comment se démarquer en jeu collectif', ['1. Ne pas rester collé au défenseur adverse.', '2. Changer brusquement de direction vers un espace vide.', '3. Tendre les deux mains vers le porteur pour demander le ballon.', '4. Être prêt à attraper des deux mains.'])],
        [Q('Que doit faire un joueur qui n’a pas le ballon pour aider son équipe à attaquer ?', ['Attendre sans bouger les bras croisés', 'Courir dans un espace libre pour proposer une solution de passe (se démarquer)', 'Crier sur le gardien', 'Sortir du terrain'], 1, 'Le démarquage crée les lignes de passe.'),
          Q('Pourquoi est-il interdit d’arracher le ballon des mains du porteur en jeu scolaire ?', ['Pour ne pas se fatiguer', 'Pour respecter la sécurité et éviter les gestes brusques et violents', 'C’est permis', 'Pour faire durer le jeu'], 1, 'La sécurité et le respect de l’intégrité physique sont primordiaux.')]),
      z(2, 'Le match avec cibles et le rôle d’arbitre', 45,
        ['Participer à un tournoi à 4 contre 4 avec cibles (zones d’en-but ou mini-cages).', 'Assurer à tour de rôle le rôle d’arbitre et respecter loyalement ses décisions.'],
        'Chasubles, sifflet, feuille de score.',
        [['Briefing d’arbitrage', 10, 'Rappel des fautes : contact corporel, marcher (plus de 3 pas avec le ballon), sortie de touche. L’arbitre siffle fort et montre la direction.'], ['Tournoi court', 20, 'Matchs de 5 minutes : deux équipes jouent, deux élèves arbitrent avec l’enseignant.'], ['Cérémonie du fair-play', 10, 'Se serrer la main à la fin du match et féliciter les adversaires.'], ['Trace', 5, 'Charte du jeune joueur et du jeune arbitre.']],
        ['Deux arbitres de touche pour aider l’arbitre central.', 'Attribuer des points de fair-play en plus des buts marqués.'],
        'Critère : acceptation immédiate du coup de sifflet sans contestation ni geste d’énervement.', 'Feuille de tournoi.',
        'Le sport est une école de respect : on joue pour gagner loyalement, on accepte les décisions de l’arbitre avec calme, et on respecte ses adversaires dans la victoire comme dans la défaite.',
        [R('Les trois piliers du fair-play', ['1. Respect des règles : jouer honnêtement sans tricher.', '2. Respect de l’arbitre : ne jamais contester une décision (l’arbitre a toujours le dernier mot).', '3. Respect des autres : féliciter le vainqueur et encourager le vaincu avec dignité.'])],
        [Q('Quelle est la première chose que font les équipes à la fin d’une rencontre sportive ?', ['Se disputer', 'Se serrer la main et se féliciter loyalement', 'Jeter les maillots par terre', 'Pleurer'], 1, 'La poignée de main scelle le respect mutuel.'),
          Q('Qui a le droit de siffler une faute pendant le match ?', ['Tous les spectateurs', 'L’arbitre officiel de la rencontre', 'Les parents au bord du terrain', 'Le capitaine fâché'], 1, 'Seul l’arbitre détient l’autorité sur le terrain.')])
    ],
    ex: [
      X('En sport collectif, que signifie le terme « démarquage » ?', 'Se déplacer dans un espace libre pour recevoir la passe', 'Échapper au marquage adverse.', 'Se déplacer dans un espace libre pour recevoir la passe.', ['Rester assis', 'Se déplacer dans un espace libre pour recevoir la passe', 'Tirer tout de suite']),
      X('Si l’arbitre siffle contre ton équipe, quelle doit être ton attitude ?', 'Accepter la décision calmement et donner le ballon', 'C’est la règle du fair-play.', 'Accepter la décision calmement et donner le ballon.', ['Crier sur l’arbitre', 'Accepter la décision calmement et donner le ballon', 'Quitter le terrain']),
      X('Quelle est la meilleure façon de progresser vers le camp adverse sans dribbler ?', 'Faire circuler le ballon par des passes rapides en avançant', 'Le jeu de passes collectives.', 'Faire circuler le ballon par des passes rapides en avançant.', ['Garder le ballon seul', 'Faire circuler le ballon par des passes rapides en avançant', 'Reculer']),
      X('Combien de joueurs composent chaque équipe dans un match de handball classique ?', '7 joueurs', '6 joueurs de champ et 1 gardien.', '7 joueurs (avec le gardien).', ['3 joueurs', '7 joueurs', '11 joueurs', '15 joueurs']),
      X('Le fair-play signifie...', 'le respect loyal de l’adversaire, des règles et de l’arbitre', 'La beauté de l’esprit sportif.', 'le respect loyal de l’adversaire, des règles et de l’arbitre.', ['gagner par tous les moyens', 'le respect loyal de l’adversaire, des règles et de l’arbitre', 'tricher discrètement'])
    ],
    cards: [['Démarquage', 'Appel de balle dynamique dans l’espace libre sans défenseur.'], ['Passe décisive', 'Passe précise qui permet à un partenaire de marquer.'], ['Arbitre', 'Garant impartial des règles du jeu et de la sécurité.'], ['Fair-play', 'Comportement loyal, courtois et respectueux dans le sport.'], ['Esprit d’équipe', 'Coopérer solidairement pour le plaisir du jeu collectif.']],
    exam: { title: 'Évaluation E2 · Jeux collectifs, démarquage et arbitrage', mins: 30, parts: [
      ['1. Les rôles en jeu collectif', 'Attaquant et défenseur', 5, 'Explique la différence de rôle entre un attaquant (équipe qui a la balle) et un défenseur (équipe qui n’a pas la balle).', 'L’attaquant cherche à conserver la balle et marquer en se démarquant ; le défenseur cherche à gêner les passes et récupérer la balle sans faute.'],
      ['2. Choix tactique', 'Résoudre une situation', 5, 'Tu es porteur de balle, deux défenseurs te bloquent le chemin droit. Un partenaire est seul sur le côté. Que fais-tu et pourquoi ?', 'Faire la passe immédiate au partenaire démarqué dans l’espace libre pour continuer l’attaque.'],
      ['3. Le rôle d’arbitre', 'Connaissance des fautes', 5, 'Cite 3 fautes fondamentales en jeu de ballon d’école (ex. contact violent, sortie de terrain, marcher) et explique le geste de l’arbitre.', 'Siffler fermement, lever la main et indiquer la direction de la remise en jeu pour l’autre équipe.'],
      ['4. Comportement fair-play', 'Évaluation en situation', 5, 'Observation pendant le tournoi : respect des règles, esprit de passe, absence de reproches aux camarades, poignée de main finale.', 'Attitude positive, constructive et solidaire sur et en dehors du terrain.']] }
  });

  /* ======================================================================== V1 */
  B.add({
    id: 'V1', disc: 'evar', tri: [1, 2, 3], weeks: '2 séances', skills: [],
    title: 'Vie affective et relationnelle : respect de soi, intimité et émotions',
    comp: 'Identifier et nommer ses émotions ; comprendre la notion d’intimité corporelle et le droit de dire « non » ; promouvoir l’égalité entre filles et garçons.',
    enjeu: 'Développer l’estime de soi, apprendre à poser ses limites et construire des relations respectueuses sans stéréotypes.',
    eval: 'Participation aux échanges guidés et identification des situations de respect corporel.',
    pre: 'Émotions et règles de politesse du CE1.',
    voc: 'intimité, consentement, dire non, secret, confiance, émotion, égalité filles-garçons, respect, limite personnelle',
    allo: 'Boîte à questions anonymes pour exprimer ses interrogations sans gêne.',
    mat: 'Albums jeunesse thématiques, affiche des parties privées du corps, roue des émotions.',
    competences: [['Mon corps', 'Connaître son intimité et ses limites.'], ['Dire non', 'Refuser un geste qui met mal à l’aise.'], ['Égalité', 'Dépasser les stéréotypes filles/garçons.']],
    notions: ['Mon corps m’appartient', 'Les secrets qui pèsent et la confiance', 'L’égalité entre filles et garçons'],
    seances: [
      z(1, 'Mon corps m’appartient : intimité et droit de dire non', 45,
        ['Comprendre que chaque personne a droit au respect de son corps et de son intimité.', 'Savoir que les parties intimes sont couvertes par le maillot de bain et ne doivent pas être touchées.'],
        'Schéma corporel avec règle du maillot de bain (swimsuit rule).',
        [['Cercle de parole', 10, 'La bulle personnelle : chacun a un espace invisible autour de soi que personne ne doit franchir sans son accord.'], ['La règle du maillot', 20, 'Les parties cachées par le maillot de bain sont intimes : personne n’a le droit de les toucher, ni de les regarder, ni de les prendre en photo. Exception : médecin en présence des parents.'], ['Oser dire non', 10, 'Si un geste ou une parole met mal à l’aise : 1. Dire NON fermement. 2. Partir. 3. Le dire tout de suite à un adulte de confiance.'], ['Trace', 5, 'Règle des trois étapes de protection dans le cahier.']],
        ['Rassurer les élèves : ce n’est jamais la faute de l’enfant.', 'Distinguer les bons secrets (surprise d’anniversaire) et les mauvais secrets (qui font mal au ventre).'],
        'Critère : compréhension que mon corps m’appartient et que j’ai toujours le droit de refuser un contact gênant.', 'Fiche réflexe.',
        'Ton corps t’appartient entièrement : tu as le droit de refuser un bisou ou un câlin si tu n’en as pas envie, et personne n’a le droit de toucher ton intimité.',
        [R('Les trois gestes qui protègent', ['1. Je dis NON clairement et fort si un geste me met mal à l’aise.', '2. Je m’éloigne immédiatement de la personne.', '3. J’en parle à un adulte de confiance (parents, enseignant, infirmière) jusqu’à être écouté et protégé.'])],
        [Q('Qui est le seul propriétaire de ton corps ?', ['Mes amis', 'Moi-même : mon corps m’appartient', 'N’importe quel adulte', 'Personne'], 1, 'Chacun est le seul maître de son corps.'),
          Q('Que doit-on faire si un adulte ou un enfant demande de garder un secret qui met mal à l’aise ou fait peur ?', ['Garder le secret pour toujours', 'Briser le secret et en parler tout de suite à un adulte de confiance', 'Se cacher', 'Pleurer seul'], 1, 'Un secret qui fait du mal ne doit JAMAIS être gardé.')]),
      z(2, 'Filles et garçons : égaux en droits, en jeux et en talents', 45,
        ['Identifier et déconstruire les stéréotypes de genre (métiers, couleurs, sports, émotions).', 'Comprendre que filles et garçons ont exactement la même valeur et les mêmes droits.'],
        'Images de femmes scientifiques/astronautes et d’hommes cuisiniers/soignants.',
        [['Le grand débat', 10, '« Est-ce que le rose est réservé aux filles et le foot aux garçons ? » Échange d’idées libre.'], ['Histoire et réalité', 15, 'Tous les métiers et tous les sports sont accessibles aux filles comme aux garçons selon leurs goûts et leurs talents.'], ['Les émotions', 10, 'Un garçon a le droit de pleurer ou d’avoir peur ; une fille a le droit de diriger et d’être courageuse.'], ['Trace', 10, 'Affiche collective : « Filles et garçons, tous capables ! »']],
        ['Exemples concrets de champions et championnes dans tous les domaines.', 'Partage équitable de l’espace dans la cour de récréation.'],
        'Critère : rejet des phrases stéréotypées (« jeu de fille », « métier de garçon »).', 'Affiche égalité.',
        'Filles et garçons ont les mêmes droits, les mêmes capacités et les mêmes libertés : chacun peut pratiquer le sport qu’il aime, exprimer ses émotions et choisir son futur métier.',
        [T(['Stéréotype faux', 'Réalité républicaine'], [['« Les garçons ne pleurent jamais »', 'Les garçons comme les filles ressentent de la tristesse et pleurer soulage.'], ['« Les filles sont moins fortes en maths ou en sport »', 'Les filles et les garçons réussissent aussi bien dans toutes les matières.'], ['« Certains métiers sont réservés aux hommes »', 'Tous les métiers sont ouverts à tous les talents sans distinction.']], 'L’égalité filles-garçons')],
        [Q('Une fille a-t-elle le droit de jouer au football et de devenir astronaute ?', ['Non, c’est interdit', 'Oui, absolument : tous les sports et métiers sont ouverts aux filles comme aux garçons', 'Seulement le dimanche', 'Non, c’est pour les garçons'], 1, 'L’égalité permet à chacun de réaliser ses rêves.'),
          Q('Un garçon a-t-il le droit d’exprimer sa tristesse en pleurant quand il a de la peine ?', ['Non, un garçon doit être dur comme la pierre', 'Oui, les émotions sont naturelles pour tous les êtres humains', 'C’est interdit par la loi', 'Seulement la nuit'], 1, 'Exprimer ses émotions est normal et sain pour tous.')])
    ],
    ex: [
      X('À qui appartient ton corps ?', 'À moi-même', 'Chaque personne est propriétaire de son corps.', 'À moi-même.', ['Aux autres', 'À moi-même', 'À personne']),
      X('Quelle partie du corps est protégée par la « règle du maillot de bain » ?', 'Les parties intimes', 'Elles ne doivent pas être touchées ni montrées.', 'Les parties intimes.', ['Les mains', 'Les pieds', 'Les parties intimes', 'Les cheveux']),
      X('Que doit-on faire face à un mauvais secret qui fait mal au ventre ou fait peur ?', 'En parler à un adulte de confiance', 'Ne jamais garder un secret dangereux.', 'En parler à un adulte de confiance.', ['Le garder pour soi', 'En parler à un adulte de confiance', 'L’écrire sur un mur']),
      X('Les filles et les garçons ont-ils les mêmes droits devant la loi ?', 'Oui, absolument égaux', 'C’est le principe républicain d’égalité.', 'Oui, ils sont absolument égaux.', ['Oui, absolument égaux', 'Non, les garçons ont plus de droits', 'Non, les filles ont plus de droits']),
      X('A-t-on le droit de refuser un bisou si on n’en a pas envie ?', 'Oui, toujours', 'Chacun a le droit de fixer ses limites corporelles.', 'Oui, on a toujours le droit de dire non.', ['Non, c’est impoli', 'Oui, toujours', 'Seulement aux inconnus'])
    ],
    cards: [['Mon corps m’appartient', 'J’ai le droit de refuser un contact physique gênant.'], ['Règle du maillot', 'Les parties intimes sont privées et protégées.'], ['Mauvais secret', 'Un secret qui fait peur ou mal au ventre doit toujours être partagé avec un adulte.'], ['Adulte de confiance', 'Parent, maître, maîtresse, infirmière, médecin.'], ['Égalité filles-garçons', 'Mêmes droits, mêmes talents, même respect mutuel.']],
    exam: { title: 'Évaluation V1 · Respect de soi, intimité et égalité', mins: 30, parts: [
      ['1. Mon corps et mes limites', 'Savoir dire non', 5, 'Explique ce que tu fais si quelqu’un veut te forcer à faire un câlin ou à toucher ton intimité.', 'Dire non fermement, partir et en parler immédiatement à un adulte de confiance.'],
      ['2. Bons et mauvais secrets', 'Distinguer', 5, 'Donne un exemple de bon secret (ex. surprise d’anniversaire) et un exemple de mauvais secret qu’il faut toujours révéler.', 'Bon secret : fête ou cadeau qui réjouit tout le monde. Mauvais secret : geste ou menace qui fait peur et rend triste.'],
      ['3. Égalité filles-garçons', 'Déconstruire les idées reçues', 5, 'Réponds à la phrase : « La danse est une activité réservée aux filles. » Que peux-tu expliquer pour montrer que c’est faux ?', 'La danse est un art et un sport très athlétique pratiqué par de grands danseurs masculins : chacun choisit son activité selon sa passion.'],
      ['4. Le respect en récréation', 'Partage de l’espace', 5, 'Comment la cour de récréation doit-elle être partagée pour que filles et garçons puissent tous jouer sereinement ?', 'Laisser de la place pour le ballon au centre, mais aussi pour les jeux calmes, la marelle, la course et la discussion pour tous équitablement.']] }
  });

})(typeof window !== 'undefined' ? window : globalThis);
