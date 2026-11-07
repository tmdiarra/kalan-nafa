    const SUBJECTS = {
      FR: { code: 'FR', name: 'Français', color: '#2563eb', light: '#dbeafe', targetMin: 55, weekendMin: 40, coeff: 3, icon: '📘' },
      MA: { code: 'MA', name: 'Mathématiques', color: '#dc2626', light: '#fee2e2', targetMin: 55, weekendMin: 40, coeff: 3, icon: '📐' },
      PH: { code: 'PH', name: 'Physique', color: '#7c3aed', light: '#ede9fe', targetMin: 40, weekendMin: 25, coeff: 1.5, icon: '⚡' },
      CH: { code: 'CH', name: 'Chimie', color: '#059669', light: '#d1fae5', targetMin: 40, weekendMin: 25, coeff: 1.5, icon: '🧪' },
      QZ: { code: 'QZ', name: 'Quiz Transversal', color: '#d97706', light: '#fef3c7', targetMin: 20, weekendMin: 20, coeff: 1, icon: '🎯' }
    };

    /* Référentiel des compétences officielles du Trimestre 1 par matière */
    const COMPETENCIES_REF = {
      FR: [
        { id: 'FR_C1', label: 'Identifier les classes grammaticales (mots variables et invariables)' },
        { id: 'FR_C2', label: 'Analyser les fonctions grammaticales (Sujet, COD, COI, Attribut, CC)' },
        { id: 'FR_C3', label: 'Maîtriser les temps du récit (Imparfait, Passé simple) et les accords' },
        { id: 'FR_C4', label: 'Comprendre et interpréter un texte littéraire (Récit, Humain & Nature / Autrui)' },
        { id: 'FR_C5', label: 'Rédiger et améliorer un texte narratif/descriptif cohérent et pratiquer l\'oral' }
      ],
      MA: [
        { id: 'MA_C1', label: 'Respecter les priorités opératoires dans un enchaînement de calculs' },
        { id: 'MA_C2', label: 'Repérer, comparer, additionner et soustraire des nombres relatifs' },
        { id: 'MA_C3', label: 'Comparer, simplifier, additionner, soustraire et multiplier des fractions' },
        { id: 'MA_C4', label: 'Construire et raisonner avec la symétrie centrale (demi-tour)' },
        { id: 'MA_C5', label: 'Utiliser l\'inégalité triangulaire et la somme des angles d\'un triangle (180°)' }
      ],
      CH: [
        { id: 'CH_C1', label: 'Caractériser les trois états de la matière et les changements d\'état' },
        { id: 'CH_C2', label: 'Interpréter et légender le modèle particulaire (solide, liquide, gaz)' },
        { id: 'CH_C3', label: 'Distinguer mélanges homogènes/hétérogènes et choisir une méthode de séparation' },
        { id: 'CH_C4', label: 'Comprendre la dissolution, la solubilité et la conservation de la masse' },
        { id: 'CH_C5', label: 'Identifier les propriétés physiques de l\'air et des gaz' }
      ],
      PH: [
        { id: 'PH_C1', label: 'Connaître et appliquer les règles et pictogrammes de sécurité au laboratoire' },
        { id: 'PH_C2', label: 'Mesurer le volume d\'un liquide (ménisque) et d\'un solide (déplacement d\'eau)' },
        { id: 'PH_C3', label: 'Mesurer une masse avec la balance (protocole de tare) et distinguer masse/volume' },
        { id: 'PH_C4', label: 'Convertir les unités de masse (kg, g, mg) et de volume (m³, dm³, cm³, L, mL)' },
        { id: 'PH_C5', label: 'Mettre en œuvre la démarche scientifique (hypothèse, protocole, mesure, conclusion)' }
      ]
    };

    /* Calendrier détaillé des 14 jours (fil conducteur, ordre alterné, rappels de cours) */
    const DAYS_PLAN = [
      {
        day: 1, type: 'DIAG', isWeekend: false,
        theme: 'Cap sur le Gauteng : Évaluation Diagnostique des 4 matières',
        order: ['FR', 'MA', 'CH', 'PH', 'QZ'],
        FR: {
          topic: 'Diagnostic : Récit de voyage, classes de mots et temps du récit',
          comp: 'FR_C1',
          course: `<strong>Rappel de cours (Diagnostic T1) :</strong> En 5e, l'étude du récit s'appuie sur deux grands questionnements : <em>« L'être humain est-il maître de la nature ? »</em> et <em>« Avec autrui : familles, amis, réseaux »</em>. Dans un récit au passé, l'<strong>imparfait</strong> plante le décor et décrit les habitudes (arrière-plan), tandis que le <strong>passé simple</strong> exprime les actions soudaines qui font avancer l'histoire (premier plan).`,
          schema: `[Récit au passé] ──► Arrière-plan / Description = IMPARFAIT (-ais, -ait, -ions, -iez, -aient)\n                 ──► Action soudaine / Premier plan = PASSÉ SIMPLE (-ai/-is/-us, -a/-it/-ut, -èrent/-irent/-urent)`,
          memo: `💡 Astuce Mémo : Pour trouver la classe grammaticale (nature) d'un mot, regarde-le dans le dictionnaire (nom, verbe, adjectif, déterminant, adverbe...). Sa fonction dépend de son rôle dans la phrase !`,
          dictation: `À l'aube, les voyageurs traversèrent la savane silencieuse. Le vent agitait les hautes herbes dorées et les éléphants marchaient calmement vers le point d'eau.`
        },
        MA: {
          topic: 'Diagnostic : Priorités opératoires, relatifs, fractions et géométrie',
          comp: 'MA_C1',
          course: `<strong>Rappel de cours (Diagnostic T1) :</strong> Dans un calcul sans parenthèses, les <strong>multiplications et divisions</strong> sont prioritaires sur les additions et soustractions. S'il y a des parenthèses, on commence toujours par les calculs situés à l'intérieur des parenthèses les plus internes.`,
          schema: `Priorité 1 : ( Parenthèses )  ──►  Priorité 2 : × et ÷  ──►  Priorité 3 : + et - (de gauche à droite)`,
          memo: `💡 Astuce Mémo : Retiens le mot <strong>PMAS</strong> : Parenthèses → Multiplications/Divisions → Additions/Soustractions.`
        },
        CH: {
          topic: 'Diagnostic : États de la matière, mélanges et sécurité',
          comp: 'CH_C1',
          course: `<strong>Rappel de cours (Diagnostic Chimie T1) :</strong> La matière existe sous trois états physiques : <strong>solide</strong> (forme propre et volume propre), <strong>liquide</strong> (pas de forme propre, prend la forme du récipient, surface libre plane et horizontale au repos) et <strong>gazeux</strong> (ni forme propre, ni volume propre : il occupe tout l'espace disponible).`,
          schema: `SOLIDE (forme propre)  ◄──Fusion / Solidification──►  LIQUIDE (surface libre horizontale)  ◄──Vaporisation / Liquéfaction──►  GAZ (compressible)`,
          memo: `💡 Astuce Mémo : La buée ou le brouillard ne sont PAS des gaz, ce sont de minuscules gouttelettes d'eau à l'état liquide !`,
          experiment: `<strong>Expérience Maison (10 min) :</strong> Prends trois verres transparents : mets un glaçon dans le premier, de l'eau dans le deuxième, et incline doucement le deuxième verre. Observe comment la surface libre de l'eau reste toujours horizontale !`
        },
        PH: {
          topic: 'Diagnostic : Sécurité au laboratoire, verrerie et unités (masse/volume)',
          comp: 'PH_C1',
          course: `<strong>Rappel de cours (Diagnostic Physique T1) :</strong> Au laboratoire de physique-chimie, la sécurité est prioritaire : blouse en coton boutonnée, lunettes de protection, cheveux attachés. La <strong>masse</strong> (quantité de matière) se mesure avec une <strong>balance</strong> en kilogramme ($kg$) ou gramme ($g$). Le <strong>volume</strong> (espace occupé) se mesure avec une <strong>éprouvette graduée</strong> en litre ($L$) ou millilitre ($mL$).`,
          schema: `Grandeur : MASSE (m)    ──► Instrument : Balance            ──► Unité légale : kilogramme (kg) / usuelle : gramme (g)\nGrandeur : VOLUME (V)   ──► Instrument : Éprouvette graduée ──► Unité légale : mètre cube (m³) / usuelle : litre (L), mL`,
          memo: `💡 Astuce Mémo : $1\\text{ L} = 1\\text{ dm}^3 = 1000\\text{ mL} = 1000\\text{ cm}^3$, donc $1\\text{ mL} = 1\\text{ cm}^3$ exactement !`,
          experiment: `<strong>Observation Maison :</strong> Regarde les étiquettes d'une bouteille d'eau ($1,5\\text{ L}$ ou $500\\text{ mL}$) et d'un paquet de farine ($1\\text{ kg}$). Repère bien quelles étiquettes indiquent un volume et lesquelles indiquent une masse.`
        }
      },
      {
        day: 2, type: 'REV', isWeekend: false,
        theme: 'Fil conducteur : L’Eau, les Fleuves et les Mesures de Volume',
        order: ['MA', 'FR', 'PH', 'CH', 'QZ'],
        FR: {
          topic: 'Classes grammaticales (natures) et écriture descriptive d’un paysage aquatique',
          comp: 'FR_C1',
          course: `<strong>Rappel de cours :</strong> On distingue 5 classes de mots <strong>variables</strong> (Nom, Déterminant, Adjectif qualificatif, Pronom, Verbe) et 4 classes de mots <strong>invariables</strong> (Adverbe, Préposition, Conjonction de coordination, Conjonction de subordination - plus les interjections).`,
          schema: `MOTS VARIABLES (changent en genre/nombre/personne) : Nom | Déterminant | Adjectif | Pronom | Verbe\nMOTS INVARIABLES (s'écrivent toujours pareil)     : Adverbe | Préposition (à, dans, par, pour, en, vers...) | Conjonction (mais, ou, et, donc, or, ni, car)`,
          memo: `💡 Astuce Mémo : Phrase magique des prépositions : « Adam part pour Anvers avec cent sous sûrs, entre derrière chez Decoster » (à, dans, par, pour, en, vers, avec, sans, sous, sur, entre, derrière, chez, de, contre).`,
          dictation: `Le fleuve tumultueux bondissait entre les rochers noirs. Soudain, une pirogue apparut sous le pont de pierre.`
        },
        MA: {
          topic: 'Priorités opératoires : calculs avec et sans parenthèses',
          comp: 'MA_C1',
          course: `<strong>Rappel de cours :</strong><br>1. Sans parenthèses : on effectue d'abord les multiplications et les divisions. S'il n'y a que des additions et soustractions, on calcule de <strong>gauche à droite</strong>.<br>2. Un trait de fraction joue le rôle de parenthèses : $\\frac{12 + 8}{5} = (12 + 8) \\div 5 = 20 \\div 5 = 4$.`,
          schema: `A = 25 - 4 × 3 + 2\nA = 25 -  12   + 2   (multiplication prioritaire)\nA =   13       + 2   (de gauche à droite : 25 - 12 d'abord !)\nA = 15`,
          memo: `💡 Astuce Mémo : Ne tombe jamais dans le piège de calculer $12 + 2$ avant $25 - 12$ ! Quand il ne reste que des $+$ et des $-$, on lit comme en français : de gauche à droite.`
        },
        CH: {
          topic: 'Les 3 états physiques de l’eau et leurs propriétés macroscopiques',
          comp: 'CH_C1',
          course: `<strong>Rappel de cours :</strong><br>• <strong>Solide compact</strong> (glaçon, caillou) : possède une forme propre, on peut le saisir.<br>• <strong>Solide divisé</strong> (sable, farine, sel en poudre) : chaque grain a une forme propre, mais l'ensemble prend la forme du récipient ; sa surface libre n'est pas plane (elle forme un tas).<br>• <strong>Liquide</strong> : coule, prend la forme du récipient, surface libre plane et horizontale au repos.`,
          schema: `[Verre penché contenant un liquide] ──► La surface libre reste TOUJOURS horizontale (parallèle à la table) !`,
          memo: `💡 Astuce Mémo : Pour tracer la surface libre d'un liquide au repos, utilise toujours ta règle parallèlement au sol (ou au bas de ta feuille), même si le verre est penché !`,
          experiment: `<strong>Expérience Maison :</strong> Verse deux cuillères de sucre en poudre dans une assiette : tu observes un petit monticule (surface non plane = solide divisé). Verse ensuite un peu d'eau dans un verre : la surface est parfaitement plate et horizontale.`
        },
        PH: {
          topic: 'Mesurer le volume d’un liquide : éprouvette graduée et ménisque',
          comp: 'PH_C2',
          course: `<strong>Rappel de cours :</strong> Dans une éprouvette graduée, la surface de l'eau est légèrement courbée sur les bords : c'est le <strong>ménisque</strong>. Pour lire sans erreur de parallaxe :<br>1. Poser l'éprouvette sur une table plane.<br>2. Déterminer la valeur d'une petite division.<br>3. Placer son œil à la hauteur du <strong>bas du ménisque</strong>.`,
          schema: `Paroi  |\\          /| Paroi\n       | \\________/ |  ◄─── Bas du ménisque ─── 👁️ Œil bien en face (horizontalement)\n       |            |`,
          memo: `💡 Astuce Mémo : Pour trouver la valeur d'une petite graduation, calcule la différence entre deux grandes graduations consécutives (ex. $20 - 10 = 10\\text{ mL}$) et divise par le nombre d'intervalles entre elles (ex. $10 \\div 5 = 2\\text{ mL}$ par trait).`,
          experiment: `<strong>TP Maison :</strong> Prends un verre doseur en cuisine, pose-le sur le plan de travail, remplis-le d'eau et baisse-toi pour mettre tes yeux exactement au niveau de la surface de l'eau.`
        }
      },
      {
        day: 3, type: 'REV', isWeekend: false,
        theme: 'Fil conducteur : Sommets du Drakensberg, Températures et Nombres Relatifs',
        order: ['FR', 'MA', 'CH', 'PH', 'QZ'],
        FR: {
          topic: 'Le système des temps du récit : Imparfait et Passé simple',
          comp: 'FR_C3',
          course: `<strong>Rappel de cours :</strong><br>• <strong>Imparfait</strong> : terminaisons identiques pour tous les groupes : <em>-ais, -ais, -ait, -ions, -iez, -aient</em>.<br>• <strong>Passé simple</strong> : 1er groupe (et <em>aller</em>) en <em>-ai, -as, -a, -âmes, -âtes, -èrent</em> ; 2e groupe et nombreux verbes du 3e groupe en <em>-is, -is, -it, -îmes, -îtes, -irent</em> ; autres verbes du 3e groupe en <em>-us, -us, -ut, -ûmes, -ûtes, -urent</em> (et <em>venir/tenir</em> en <em>-ins, -ins, -int, -înmes, -întes, -inrent</em>).`,
          schema: `Imparfait (durée, décor) : "La neige recouvrait (-ait) le sommet..."\nPassé simple (action soudaine) : "...quand soudain un aigle surgit (-it) des nuages."`,
          memo: `💡 Astuce Mémo : À la 1re personne du singulier, ne confonds pas <em>je marchai</em> (passé simple = action unique) et <em>je marchais</em> (imparfait = habitude ou description).`,
          dictation: `Le froid glacial enveloppait les montagnes du Drakensberg. Brusquement, nos guides aperçurent un refuge derrière la crête rocheuse.`
        },
        MA: {
          topic: 'Nombres relatifs (1) : repérage sur une droite graduée et comparaison',
          comp: 'MA_C2',
          course: `<strong>Rappel de cours :</strong> Un nombre relatif est formé d'un signe ($+$ ou $-$) et d'une <strong>distance à zéro</strong>. Deux nombres de même distance à zéro mais de signes contraires sont dits <strong>opposés</strong> (ex. $-4,5$ et $+4,5$).<br>• Tout nombre négatif est inférieur à tout nombre positif.<br>• Si deux nombres sont négatifs, le plus petit est celui qui a la plus grande distance à zéro (ex. $-8 < -3$ car il fait plus froid à $-8^\\circ\\text{C}$ qu'à $-3^\\circ\\text{C}$).`,
          schema: `◄──────┼──────┼──────┼──────┼──────┼──────┼──────►\n      -5     -3      0     +2     +3     +5\n   (-5 < -3)        Origine     (+2 < +5)`,
          memo: `💡 Astuce Mémo : Pense au thermomètre ou aux étages d'un ascenseur : $-12$ est plus bas que $-4$, donc $-12 < -4$.`
        },
        CH: {
          topic: 'Les changements d’état de la matière et leur vocabulaire précis',
          comp: 'CH_C1',
          course: `<strong>Rappel de cours :</strong> Le passage d'un état physique à un autre s'appelle un changement d'état :<br>• Solide $\\rightarrow$ Liquide : <strong>Fusion</strong> | Liquide $\\rightarrow$ Solide : <strong>Solidification</strong>.<br>• Liquide $\\rightarrow$ Gaz : <strong>Vaporisation</strong> (par ébullition ou évaporation) | Gaz $\\rightarrow$ Liquide : <strong>Liquéfaction</strong> (ou condensation liquide).<br>Pour l'eau pure à pression normale, la fusion et la solidification se font à un palier de température de $0^\\circ\\text{C}$, et l'ébullition à $100^\\circ\\text{C}$.`,
          schema: `SOLIDE ──Fusion (0°C)──► LIQUIDE ──Vaporisation (100°C)──► GAZ\nSOLIDE ◄─Solidification── LIQUIDE ◄─Liquéfaction──────────── GAZ`,
          memo: `💡 Astuce Mémo : Attention, en chimie, un glaçon qui fond ne « dissout » pas : il subit une <strong>fusion</strong> ! La dissolution nécessite deux substances (ex. du sel dans de l'eau).`,
          experiment: `<strong>Expérience Maison :</strong> Sors un glaçon du congélateur et pose-le dans une coupelle : tu observes la fusion. Respire sur un miroir froid : la vapeur d'eau (gaz) de ton souffle subit une liquéfaction et forme de la buée (liquide).`
        },
        PH: {
          topic: 'Mesure de température, lecture d’échelles et démarche scientifique',
          comp: 'PH_C5',
          course: `<strong>Rappel de cours :</strong> La démarche scientifique suit 4 étapes rigoureuses :<br>1. <strong>Problème / Observation</strong> (Que cherche-t-on à comprendre ?)<br>2. <strong>Hypothèse</strong> (Proposition de réponse commençant par « Je suppose que... »)<br>3. <strong>Expérience / Mesures</strong> (Protocole, schémas, tableau de mesures avec unités)<br>4. <strong>Interprétation et Conclusion</strong> (Validation ou rejet de l'hypothèse).`,
          schema: `Observation ──► Hypothèse ("Je pense que...") ──► Expérience (Mesures en °C, g, mL) ──► Conclusion`,
          memo: `💡 Astuce Mémo : Sur un thermomètre à liquide, certaines graduations descendent sous $0^\\circ\\text{C}$ : attention à compter de $0$ vers le bas pour les températures négatives !`,
          experiment: `<strong>Protocole Maison :</strong> Formule une hypothèse : « Un glaçon fond-il plus vite dans un verre d'eau froide ou posé dans une assiette sèche à l'air libre ? » Fais le test avec deux glaçons identiques et chronomètre !`
        }
      },
      {
        day: 4, type: 'REV', isWeekend: false,
        theme: 'Fil conducteur : Architecture, Symétrie Centrale et Modèle Particulaire',
        order: ['MA', 'FR', 'PH', 'CH', 'QZ'],
        FR: {
          topic: 'Les fonctions essentielles dans la phrase : Sujet, COD, COI, Attribut du sujet',
          comp: 'FR_C2',
          course: `<strong>Rappel de cours :</strong><br>• Le <strong>Sujet</strong> commande l'accord du verbe (<em>Qui est-ce qui ?</em>).<br>• Le <strong>COD</strong> (Complément d'Objet Direct) complète un verbe d'action directement sans préposition.<br>• Le <strong>COI</strong> est relié au verbe par une préposition (<em>à, de...</em>).<br>• L'<strong>Attribut du sujet</strong> exprime une caractéristique du sujet par l'intermédiaire d'un <strong>verbe d'état</strong> (<em>être, paraître, sembler, devenir, rester, demeurer, avoir l'air</em>).`,
          schema: `Verbe d'action + Qui/Quoi ? ──► COD ("L'architecte dessine [un pont].")\nVerbe d'état + Caractéristique du sujet ──► Attribut du sujet ("Ce pont semble [solide].")`,
          memo: `💡 Astuce Mémo : Ne confonds jamais COD et Attribut du sujet ! Avec un verbe d'état (être, sembler, devenir...), le groupe qui suit est TOUJOURS attribut du sujet (il désigne la même personne ou chose que le sujet).`,
          dictation: `Les colonnes de ce bâtiment paraissent immenses. Les visiteurs admirent la symétrie parfaite de la façade.`
        },
        MA: {
          topic: 'Symétrie centrale : symétrique d’un point, d’un segment, d’une figure',
          comp: 'MA_C4',
          course: `<strong>Rappel de cours :</strong> Deux figures sont symétriques par rapport à un point $O$ si elles se superposent en effectuant un <strong>demi-tour</strong> ($180^\\circ$) autour de $O$.<br><strong>Définition mathématique :</strong> Dire que le point $A'$ est le symétrique du point $A$ par rapport au centre $O$ signifie que le point <strong>$O$ est le milieu du segment $[AA']$</strong>.<br><strong>Propriétés de conservation :</strong> La symétrie centrale conserve les longueurs, l'alignement, les mesures d'angles et les aires. Le symétrique d'une droite est une droite parallèle.`,
          schema: `A ●───────────────● O ───────────────● A'\n        //                  //\n(AO = OA' et les points A, O, A' sont alignés : O est le milieu de [AA'])`,
          memo: `💡 Astuce Mémo : Dans un exercice de démonstration, dès qu'on te dit « $A'$ est le symétrique de $A$ par rapport à $O$ », écris immédiatement : « Donc $O$ est le milieu de $[AA']$ ».`
        },
        CH: {
          topic: 'Le modèle particulaire de la matière (solide, liquide, gaz)',
          comp: 'CH_C2',
          course: `<strong>Rappel de cours :</strong> Toute matière est constituée de particules infiniment petites, indéformables et identiques pour un corps pur :<br>• <strong>État solide</strong> : particules très proches (<strong>compact</strong>), liées entre elles et rangées régulièrement (<strong>ordonné</strong>).<br>• <strong>État liquide</strong> : particules très proches (<strong>compact</strong>), mais peu liées qui glissent les unes sur les autres (<strong>désordonné</strong>).<br>• <strong>État gazeux</strong> : particules très éloignées (<strong>dispersé</strong>) et agitées en tous sens (<strong>désordonné</strong>).`,
          schema: `SOLIDE : [○○○○]\n         [○○○○] (Compact & Ordonné)  │  LIQUIDE : [○ ○○○] (Compact & Désordonné)  │  GAZ : [○    ○] (Dispersé & Désordonné)`,
          memo: `💡 Astuce Mémo : Lors d'un changement d'état, les particules ne grossissent JAMAIS et leur nombre ne change PAS : c'est uniquement leur organisation (espacement et ordre) qui change !`,
          experiment: `<strong>Modélisation Maison :</strong> Dans une petite boîte plate, range 15 billes ou grains de maïs bien alignés et serrés (état solide). Secoue légèrement la boîte en la gardant penchée (état liquide). Enlève la moitié des billes et secoue fort (état gazeux).`
        },
        PH: {
          topic: 'Mesurer la masse : balance électronique, fonction Tare et conversions',
          comp: 'PH_C3',
          course: `<strong>Rappel de cours :</strong> Pour peser un liquide ou une poudre, on ne les pose jamais directement sur le plateau de la balance :<br>1. Allumer la balance et vérifier qu'elle affiche $0\\text{ g}$.<br>2. Poser le récipient vide (bécher ou coupelle) sur le plateau.<br>3. Appuyer sur le bouton <strong>TARE</strong> : l'affichage revient à $0\\text{ g}$ (la masse du récipient est soustraite automatiquement).<br>4. Verser la substance et lire directement sa masse.`,
          schema: `Tableau de conversion des masses :\n|  t  |  q  |  .  |  kg  |  hg  | dag |  g  |  dg  |  cg  |  mg  |\n                                1     0     0     0   (1 kg = 1000 g)`,
          memo: `💡 Astuce Mémo : Si tu oublies d'appuyer sur TARE, tu dois faire une soustraction : $\\text{Masse du liquide} = \\text{Masse totale} - \\text{Masse du récipient vide}$.`,
          experiment: `<strong>TP Maison :</strong> Sur la balance de cuisine, pèse un verre vide, note sa masse, appuie sur TARE, puis verse de l'eau dedans pour vérifier le fonctionnement de la tare.`
        }
      },
      {
        day: 5, type: 'REV', isWeekend: false,
        theme: 'Fil conducteur : Recettes, Dosages, Fractions et Mélanges',
        order: ['FR', 'MA', 'CH', 'PH', 'QZ'],
        FR: {
          topic: 'Accords complexes dans le groupe nominal et accords sujet-verbe',
          comp: 'FR_C3',
          course: `<strong>Rappel de cours :</strong><br>• Dans le groupe nominal (GN), le déterminant et tous les adjectifs qualificatifs s'accordent en <strong>genre</strong> et en <strong>nombre</strong> avec le nom noyau.<br>• Le verbe s'accorde toujours avec son <strong>sujet</strong>, même si le sujet est inversé (<em>Dans la vallée serpentent deux rivières</em>) ou séparé du verbe par un pronom écran (<em>Je les écoute</em> $\\rightarrow$ le sujet est <em>Je</em>, pas <em>les</em> !).`,
          schema: `Méfiez-vous du pronom écran : "Les oiseaux que le voyageur observait..."\nQui est-ce qui observait ? ──► "le voyageur" (singulier) ──► observait (-ait) !`,
          memo: `💡 Astuce Mémo : Quand un nom a un complément du nom (« Une troupe d'éléphants traverse la plaine »), cherche bien le chef du groupe sujet (*Une troupe* = singulier) !`,
          dictation: `Les nombreuses espèces d'oiseaux que nous observions près du lac offraient un spectacle merveilleux.`
        },
        MA: {
          topic: 'Fractions (1) : égalité de fractions, simplification et comparaison',
          comp: 'MA_C3',
          course: `<strong>Rappel de cours :</strong> La valeur d'une fraction ne change pas si l'on multiplie ou si l'on divise son numérateur et son dénominateur par un <strong>même nombre non nul</strong> :<br>$$\\frac{a}{b} = \\frac{a \\times k}{b \\times k} = \\frac{a \\div k}{b \\div k}$$<br>Pour comparer deux fractions, on les réduit au même dénominateur (ou on les compare au nombre $1$).`,
          schema: `Comparer 3/4 et 11/12 :\nOn met sur 12 : 3/4 = (3 × 3) / (4 × 3) = 9/12.\nComme 9 < 11, on conclut que 3/4 < 11/12.`,
          memo: `💡 Astuce Mémo : Une fraction dont le numérateur est plus petit que le dénominateur (ex. $\\frac{5}{7}$) est inférieure à $1$. Si le numérateur est plus grand (ex. $\\frac{9}{7}$), elle est supérieure à $1$ !`
        },
        CH: {
          topic: 'Mélanges homogènes et hétérogènes : décantation et filtration',
          comp: 'CH_C3',
          course: `<strong>Rappel de cours :</strong><br>• <strong>Mélange hétérogène</strong> : on peut distinguer au moins deux constituants à l'œil nu après agitation (ex. eau boueuse, eau + huile).<br>• <strong>Mélange homogène</strong> : on ne distingue pas les différents constituants à l'œil nu (ex. eau salée, sirop de menthe à l'eau).<br>• <strong>Décantation</strong> : on laisse reposer un mélange hétérogène pour que les particules lourdes tombent au fond.<br>• <strong>Filtration</strong> : on fait passer le mélange à travers un filtre qui retient les particules solides et laisse passer le <strong>filtrat</strong> (liquide homogène).`,
          schema: `Mélange hétérogène (eau + terre) ──► [Décantation : repos] ──► [Filtration : entonnoir + filtre] ──► Filtrat limpide (homogène)`,
          memo: `💡 Astuce Mémo : Une eau limpide (transparente) obtenue après filtration n'est PAS forcément pure : elle contient encore des substances dissoutes (c'est un mélange homogène) !`,
          experiment: `<strong>TP Maison :</strong> Mélange de l'eau et une cuillère de marc de café ou de terre. Laisse reposer 5 minutes (décantation), puis verse doucement à travers un filtre à café posé sur un verre (filtration).`
        },
        PH: {
          topic: 'Mesurer le volume d’un solide par déplacement d’eau',
          comp: 'PH_C2',
          course: `<strong>Rappel de cours :</strong> Pour mesurer le volume d'un solide de forme quelconque (caillou, bille, clé) qui coule et ne se dissout pas dans l'eau :<br>1. Verser un volume initial d'eau $V_1$ dans une éprouvette graduée.<br>2. Plonger délicatement le solide dans l'éprouvette inclinée (sans éclabousser).<br>3. Lire le nouveau volume total $V_2$.<br>4. Calculer le volume du solide : $V_{\\text{solide}} = V_2 - V_1$.`,
          schema: `Éprouvette seule : V₁ = 50 mL  ──►  Éprouvette + Caillou : V₂ = 68 mL\nVolume du caillou : V = V₂ - V₁ = 68 - 50 = 18 mL = 18 cm³`,
          memo: `💡 Astuce Mémo : Comme il s'agit d'un solide, on exprime souvent le résultat final en $\\text{cm}^3$ en utilisant l'égalité $1\\text{ mL} = 1\\text{ cm}^3$.`,
          experiment: `<strong>TP Maison :</strong> Dans un verre doseur rempli à $200\\text{ mL}$, plonge une pomme de terre moyenne et mesure de combien le niveau d'eau monte !`
        }
      },
      {
        day: 6, type: 'WE', isWeekend: true,
        theme: 'Samedi Ludique (2h30) : Sciences et Lettres au Jardin',
        order: ['MA', 'FR', 'CH', 'PH', 'QZ'],
        FR: {
          topic: 'Atelier d’écriture créative et d’oral : Seul face à la nature sauvage',
          comp: 'FR_C5',
          course: `<strong>Atelier Week-end :</strong> Aujourd'hui, tu mobilises tes acquis de la semaine dans un défi d'écriture courte et de mise en voix expressive. Un bon lecteur à voix haute respecte la ponctuation, articule et fait varier son intonation pour captiver son auditoire.`,
          schema: `Grille d'oral : 1. Articulation claire │ 2. Pauses aux virgules et aux points │ 3. Intonation vivante │ 4. Rythme maîtrisé`,
          memo: `💡 Astuce Mémo : Lis d'abord le texte dans ta tête pour repérer les mots difficiles avant d'enregistrer ta voix.`,
          dictation: `Sous les grands acacias, le silence régnait. Seul le chant lointain d'un oiseau troublait la paix du soir.`
        },
        MA: {
          topic: 'Défi Calcul Mental Chronométré & Pavages Symétriques sur Canevas',
          comp: 'MA_C4',
          course: `<strong>Atelier Week-end :</strong> Entraînement intensif au calcul mental rapide (priorités opératoires et fractions simples) et construction interactive de figures symétriques sur la grille géométrique.`,
          schema: `Astuce de symétrie sur quadrillage : Compte les carreaux horizontalement et verticalement du point A jusqu'au centre O, puis reporte exactement le même déplacement de l'autre côté de O !`,
          memo: `💡 Astuce Mémo : Si tu te déplaces de « 3 carreaux à droite et 2 carreaux vers le bas » pour aller de $A$ à $O$, refais « 3 carreaux à droite et 2 carreaux vers le bas » à partir de $O$ pour placer $A'$.`
        },
        CH: {
          topic: 'Expérience ludique : La chromatographie des feutres à l’eau',
          comp: 'CH_C3',
          course: `<strong>Atelier Week-end :</strong> L'encre d'un feutre noir ou vert est-elle un corps pur ou un mélange homogène de plusieurs colorants ? La <strong>chromatographie</strong> permet de séparer les colorants d'un mélange homogène grâce à leur vitesse de migration différente sur un papier filtre.`,
          schema: `Bande de filtre à café + point de feutre à 2 cm du bas ──► Tremper juste le bas dans 1 cm d'eau ──► L'eau monte et sépare les couleurs !`,
          memo: `💡 Astuce Mémo : Le point de feutre ne doit jamais tremper directement dans l'eau du fond du verre, sinon l'encre se dilue dans l'eau au lieu de monter sur le papier !`,
          experiment: `<strong>Défi Maison :</strong> Découpe une bande de filtre à café (ou d'essuie-tout épais). Dessine un gros point avec un feutre noir ou marron lavable à $2\\text{ cm}$ du bas. Fais tremper le bas de la bande dans un fond d'eau et observe les couleurs apparaître !`
        },
        PH: {
          topic: 'Défi Métrologie en Cuisine : Verres doseurs et conversions rapides',
          comp: 'PH_C4',
          course: `<strong>Atelier Week-end :</strong> En physique comme en pâtisserie, savoir convertir instantanément entre litres, millilitres, centilitres et décilitres est indispensable.`,
          schema: `|   L   |  dL   |  cL   |  mL   |\n    1       0       0       0     (1 L = 10 dL = 100 cL = 1000 mL)\n    0   ,   2       5       0     (0,25 L = 2,5 dL = 25 cL = 250 mL)`,
          memo: `💡 Astuce Mémo : Une canette standard contient $33\\text{ cL}$, soit $330\\text{ mL}$ ou $0,33\\text{ L}$. Un quart de litre vaut $25\\text{ cL} = 250\\text{ mL}$.`,
          experiment: `<strong>Jeu Maison :</strong> Sans regarder les graduations, essaie de verser exactement $150\\text{ g}$ d'eau dans un verre, puis vérifie sur la balance de cuisine à combien de grammes près tu es tombé !`
        }
      },
      {
        day: 7, type: 'EVAL1', isWeekend: false,
        theme: 'Jour 7 : Évaluation Intermédiaire de Mi-Parcours (Notée sur 20)',
        order: ['FR', 'MA', 'CH', 'PH', 'QZ'],
        FR: {
          topic: 'Évaluation Intermédiaire Français (Notée sur 20)',
          comp: 'FR_C3',
          course: `<strong>Consignes d'évaluation (30 min d'épreuve + 25 min de correction accompagnée) :</strong> Réponds sans aide extérieure aux questions ci-dessous et réalise la dictée et le mini-exercice d'écriture. Ta note sur 20 sera calculée automatiquement.`,
          schema: `Barème : Exercices & Grammaire (8 pts) + Mini-évaluation notée (8 pts) + Dictée & Écriture (4 pts) = 20 points`,
          memo: `💡 Relis toujours tes accords sujet-verbe et les terminaisons de l'imparfait / passé simple avant de valider.`,
          dictation: `Pendant que la pluie frappait les vitres du train, les passagers contemplaient les collines verdoyantes. Soudain, le convoi ralentit devant la gare.`
        },
        MA: {
          topic: 'Évaluation Intermédiaire Mathématiques (Notée sur 20)',
          comp: 'MA_C2',
          course: `<strong>Consignes d'évaluation (30 min d'épreuve + 25 min de correction accompagnée) :</strong> Cette évaluation porte sur les priorités opératoires, la comparaison des nombres relatifs, l'égalité de fractions et la symétrie centrale.`,
          schema: `Barème : Exercices gradués ★/★★/★★★ (10 pts) + Mini-contrôle chronométré (10 pts) = 20 points`,
          memo: `💡 Écris tes étapes intermédiaires sur ton brouillon avant de saisir ta réponse finale.`
        },
        CH: {
          topic: 'Évaluation Intermédiaire Chimie (Notée sur 20)',
          comp: 'CH_C2',
          course: `<strong>Consignes d'évaluation (25 min d'épreuve + 15 min de correction) :</strong> Contrôle des connaissances sur les états de la matière, les changements d'état, le modèle particulaire et la séparation des mélanges hétérogènes.`,
          schema: `Barème : Exercices d'application (10 pts) + QCM de contrôle (10 pts) = 20 points`,
          memo: `💡 Utilise le vocabulaire scientifique exact : fusion, solidification, vaporisation, liquéfaction, filtrat, résidu.`,
          experiment: `<strong>Auto-vérification expérimentale :</strong> Schématise sur ton cahier un dispositif de filtration complet avec ses 4 légendes (mélange hétérogène, filtre + entonnoir, résidu, filtrat).`
        },
        PH: {
          topic: 'Évaluation Intermédiaire Physique (Notée sur 20)',
          comp: 'PH_C2',
          course: `<strong>Consignes d'évaluation (25 min d'épreuve + 15 min de correction) :</strong> Contrôle sur la sécurité au laboratoire, la lecture d'une éprouvette graduée, l'utilisation de la balance (tare), le déplacement d'eau et les conversions d'unités.`,
          schema: `Barème : Exercices de calcul et protocole (10 pts) + QCM de contrôle (10 pts) = 20 points`,
          memo: `💡 N'oublie jamais de vérifier que les volumes sont exprimés dans la même unité avant de les soustraire !`,
          experiment: `<strong>Vérification pratique :</strong> Explique à voix haute à l'un de tes parents pourquoi on lit le bas du ménisque et à quoi sert le bouton Tare.`
        }
      },
      {
        day: 8, type: 'REV', isWeekend: false,
        theme: 'Fil conducteur : Océans, Profondeurs, Addition de Relatifs et Solutions',
        order: ['MA', 'FR', 'PH', 'CH', 'QZ'],
        FR: {
          topic: 'Les compléments circonstanciels (Temps, Lieu, Manière, Cause, Moyen)',
          comp: 'FR_C2',
          course: `<strong>Rappel de cours :</strong> Contrairement aux compléments d'objet (COD/COI) qui sont essentiels, les <strong>compléments circonstanciels (CC)</strong> sont <strong>déplaçables</strong> et <strong>supprimables</strong>. Ils précisent les circonstances de l'action :<br>• <strong>CC de Lieu (CCL)</strong> : <em>Où ?</em> | <strong>CC de Temps (CCT)</strong> : <em>Quand ?</em><br>• <strong>CC de Manière (CCM)</strong> : <em>Comment ?</em> | <strong>CC de Moyen</strong> : <em>Avec quoi ?</em> | <strong>CC de Cause</strong> : <em>Pourquoi ?</em>`,
          schema: `[À l'aube (CCT)], le sous-marin plonge [lentement (CCM)] [dans la fosse océanique (CCL)].`,
          memo: `💡 Astuce Mémo : Attention aux verbes de déplacement comme <em>aller</em> ou <em>habiter</em> : dans « J'habite à Johannesburg », on ne peut pas supprimer « à Johannesburg » !`,
          dictation: `Au fond du lagon, avec une grande prudence, les plongeurs photographiaient les récifs coralliens.`
        },
        MA: {
          topic: 'Nombres relatifs (2) : Additionner deux nombres relatifs',
          comp: 'MA_C2',
          course: `<strong>Rappel de cours :</strong><br>• <strong>Règle 1 (Même signe) :</strong> Pour additionner deux nombres relatifs de même signe, on garde le signe commun et on <strong>additionne</strong> leurs distances à zéro. Ex : $(-7) + (-5) = -12$.<br>• <strong>Règle 2 (Signes contraires) :</strong> Pour additionner deux nombres relatifs de signes contraires, on prend le signe de celui qui a la <strong>plus grande distance à zéro</strong> et on <strong>soustrait</strong> la petite distance à zéro de la grande. Ex : $(-9) + (+4) = -5$ ; $(-3) + (+11) = +8$.`,
          schema: `Même signe : (-6) + (-4) = -(6 + 4) = -10\nSignes contraires : (-8) + (+3) = -(8 - 3) = -5  (car 8 > 3, le signe "-" l'emporte !)`,
          memo: `💡 Astuce Mémo : Pense à un jeu vidéo : $(+4)$ = tu gagnes $4$ points ; $(-9)$ = tu perds $9$ points. Au bilan, tu as perdu $5$ points, soit $(-5)$ !`
        },
        CH: {
          topic: 'Dissolution, solutions aqueuses, soluté, solvant et saturation',
          comp: 'CH_C4',
          course: `<strong>Rappel de cours :</strong> Lorsqu'on dissout du sel dans de l'eau :<br>• L'eau est le <strong>solvant</strong> (constituant majoritaire qui dissout).<br>• Le sel est le <strong>soluté</strong> (substance dissoute).<br>• Le mélange homogène obtenu est une <strong>solution aqueuse</strong>.<br>• Si l'on ajoute trop de sel et qu'il ne peut plus se dissoudre après agitation, la solution est <strong>saturée</strong> (le mélange devient hétérogène).`,
          schema: `SOLUTÉ (sel solide) + SOLVANT (eau liquide) ──Dissolution──► SOLUTION AQUEUSE (eau salée homogène)`,
          memo: `💡 Astuce Mémo : La limite de masse de soluté que l'on peut dissoudre dans $1\\text{ L}$ d'eau s'appelle la <strong>solubilité</strong> (environ $360\\text{ g/L}$ pour le sel à $20^\\circ\\text{C}$).`,
          experiment: `<strong>TP Maison :</strong> Dans un petit verre d'eau ($100\\text{ mL}$), ajoute une demi-cuillère de sel et remue : tout se dissout (solution non saturée). Ajoute ensuite 5 grosses cuillères de sel et remue : du sel reste au fond (solution saturée) !`
        },
        PH: {
          topic: 'Conservation de la masse lors d’une dissolution et d’un changement d’état',
          comp: 'PH_C3',
          course: `<strong>Rappel de cours :</strong> Lors d'un changement d'état (ex. fusion d'un glaçon) ou d'une dissolution (ex. sucre dans l'eau), <strong>la masse totale se conserve</strong> car le nombre total de particules reste strictement identique :<br>$$m_{\\text{solution}} = m_{\\text{solvant}} + m_{\\text{soluté}}$$<br>Exemple : $100\\text{ g}$ d'eau + $15\\text{ g}$ de sucre dissous donnent exactement $115\\text{ g}$ d'eau sucrée !`,
          schema: `Avant dissolution : Balance = 100 g (eau) + 12 g (sel) = 112 g\nAprès dissolution : Balance = 112 g (eau salée) ──► CONSERVATION DE LA MASSE !`,
          memo: `💡 Astuce Mémo : Même si le sel « disparaît à l'œil nu » dans l'eau, ses particules sont toujours là : sa masse ne disparaît JAMAIS !`,
          experiment: `<strong>TP Maison :</strong> Sur la balance de cuisine, pose un verre d'eau et un morceau de sucre à côté sur le plateau. Note la masse totale. Mets le sucre dans l'eau, remue jusqu'à dissolution complète et repose le verre : la masse est identique !`
        }
      },
      {
        day: 9, type: 'REV', isWeekend: false,
        theme: 'Fil conducteur : Cartographie, Angles des Triangles et Distillation',
        order: ['FR', 'MA', 'CH', 'PH', 'QZ'],
        FR: {
          topic: 'Phrase simple et phrase complexe (juxtaposition, coordination, subordination)',
          comp: 'FR_C2',
          course: `<strong>Rappel de cours :</strong><br>• Une <strong>phrase simple</strong> contient un seul verbe conjugué (une seule proposition).<br>• Une <strong>phrase complexe</strong> contient au moins deux verbes conjugués (autant de propositions que de verbes conjugués).<br>• Les propositions peuvent être reliées par <strong>juxtaposition</strong> (virgule, point-virgule, deux-points), par <strong>coordination</strong> (<em>mais, ou, et, donc, or, ni, car</em>) ou par <strong>subordination</strong> (<em>que, qui, quand, parce que, comme...</em>).`,
          schema: `1 verbe conjugué = Phrase simple\n2+ verbes conjugués = Phrase complexe ──► [, ; :] Juxtaposition │ [mais, ou, et...] Coordination │ [qui, que, quand...] Subordination`,
          memo: `💡 Astuce Mémo : Commence toujours par souligner les verbes conjugués dans la phrase pour compter le nombre de propositions !`,
          dictation: `Le cartographe trace une route sur son parchemin, mais la tempête approche rapidement car le vent tourne au sud.`
        },
        MA: {
          topic: 'Triangles (1) : Somme des angles d’un triangle et triangles particuliers',
          comp: 'MA_C5',
          course: `<strong>Rappel de cours :</strong> Dans <strong>tout triangle</strong>, la somme des mesures des trois angles est toujours égale à <strong>$180^\\circ$</strong> :<br>$$\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ$$<br>• <strong>Triangle rectangle</strong> : possède un angle droit ($90^\\circ$).<br>• <strong>Triangle isocèle</strong> : possède deux côtés de même longueur ; ses deux angles à la base ont la <strong>même mesure</strong>.<br>• <strong>Triangle équilatéral</strong> : possède trois côtés de même longueur et trois angles de <strong>$60^\\circ$</strong> chacun.`,
          schema: `Dans le triangle ABC : Â + B̂ + Ĉ = 180°\nSi Â = 50° et B̂ = 70°, alors Ĉ = 180° - (50° + 70°) = 180° - 120° = 60°.`,
          memo: `💡 Astuce Mémo : Dans un triangle isocèle en $A$, le sommet principal est $A$, donc ce sont les angles $\\widehat{B}$ et $\\widehat{C}$ qui sont égaux !`
        },
        CH: {
          topic: 'Séparer les constituants d’un mélange homogène : évaporation et distillation',
          comp: 'CH_C3',
          course: `<strong>Rappel de cours :</strong> La filtration ne permet PAS de séparer le sel dissous dans l'eau salée (car le sel passe à travers le filtre). Pour récupérer le soluté ou le solvant :<br>• <strong>Vaporisation (évaporation/ébullition)</strong> : on chauffe l'eau salée ; l'eau se vaporise et on récupère les cristaux de sel au fond.<br>• <strong>Distillation</strong> : c'est une vaporisation suivie d'une <strong>liquéfaction</strong> dans un réfrigérant. Le liquide recueilli à la sortie s'appelle le <strong>distillat</strong> (eau quasi pure).`,
          schema: `Eau salée ──[Chauffage : Vaporisation]──► Vapeur d'eau ──[Réfrigérant : Liquéfaction]──► Distillat (Eau pure)`,
          memo: `💡 Astuce Mémo : C'est par évaporation de l'eau de mer grâce au Soleil et au vent que l'on récolte le sel dans les marais salants !`,
          experiment: `<strong>Observation Maison :</strong> Verse deux cuillères à soupe d'eau très salée dans une petite soucoupe plate et pose-la au soleil sur le rebord d'une fenêtre : quand l'eau s'est évaporée, observe les cristaux blancs de sel !`
        },
        PH: {
          topic: 'Masse et volume de l’eau : relation physique et proportionnalité',
          comp: 'PH_C4',
          course: `<strong>Rappel de cours :</strong> À température ambiante ($20^\\circ\\text{C}$), la masse de $1\\text{ litre}$ ($1000\\text{ mL}$) d'eau liquide pure est égale à <strong>$1\\text{ kilogramme}$</strong> ($1000\\text{ g}$).<br>Par conséquent, pour l'eau liquide : <strong>$1\\text{ mL}$ d'eau a une masse de $1\\text{ g}$</strong>.<br>Attention : cette égalité numérique n'est vraie que pour l'eau ! $1\\text{ L}$ d'huile ne pèse qu'environ $900\\text{ g}$.`,
          schema: `Pour l'EAU LIQUIDE pure :\n1 L (1 dm³)  ◄────►  1 kg (1000 g)\n1 mL (1 cm³) ◄────►  1 g`,
          memo: `💡 Astuce Mémo : Si tu connais le volume d'eau en $\\text{mL}$ (ex. $250\\text{ mL}$), tu connais immédiatement sa masse en grammes ($250\\text{ g}$) !`,
          experiment: `<strong>Vérification Maison :</strong> Pèse exactement $200\\text{ mL}$ d'eau mesurés au verre doseur sur ta balance de cuisine (après avoir fait la tare du verre) : tu trouves environ $200\\text{ g}$.`
        }
      },
      {
        day: 10, type: 'REV', isWeekend: false,
        theme: 'Fil conducteur : Expéditions dans le Karoo, Soustraction de Relatifs et Gaz',
        order: ['MA', 'FR', 'PH', 'CH', 'QZ'],
        FR: {
          topic: 'Lexique, champ lexical de la nature et figures de style (comparaison, métaphore)',
          comp: 'FR_C4',
          course: `<strong>Rappel de cours :</strong><br>• Un <strong>champ lexical</strong> est l'ensemble des mots (noms, verbes, adjectifs) qui se rapportent à un même thème ou une même idée.<br>• Une <strong>comparaison</strong> rapproche deux éléments à l'aide d'un outil de comparaison (<em>comme, tel que, semblable à, pareil à, ressembler à</em>).<br>• Une <strong>métaphore</strong> rapproche deux éléments directement, <strong>sans outil de comparaison</strong> (ex. <em>Ce désert est un océan de sable</em>).`,
          schema: `"Le soleil brillait COMME un disque d'or" ──► Comparaison (outil : "comme")\n"Un disque d'or brûlait dans le ciel"     ──► Métaphore (sans outil de comparaison)`,
          memo: `💡 Astuce Mémo : Comparaison = 3 éléments (comparé + comparant + outil). Métaphore = pas d'outil comparatif !`,
          dictation: `Le désert du Karoo s'étendait à l'infini comme une mer immobile. À l'horizon, les collines semblaient toucher les nuages.`
        },
        MA: {
          topic: 'Nombres relatifs (3) : Soustraction de relatifs et introduction à la multiplication',
          comp: 'MA_C2',
          course: `<strong>Rappel de cours :</strong><br>• <strong>Règle d'or de la soustraction :</strong> Soustraire un nombre relatif revient à <strong>ajouter son opposé</strong> !<br>Exemples :<br>$$(+5) - (+8) = (+5) + (-8) = -3$$<br>$$(-4) - (-9) = (-4) + (+9) = +5$$<br>• <strong>Multiplication introduite :</strong> Le produit de deux nombres de même signe est positif ; le produit de deux nombres de signes contraires est négatif.`,
          schema: `A = (-7) - (-10)\nOn transforme la soustraction en addition de l'opposé de (-10), qui est (+10) :\nA = (-7) + (+10) = +3`,
          memo: `💡 Astuce Mémo : Deux signes « moins » qui se suivent dans $- (-9)$ se transforment en $+ (+9)$ !`
        },
        CH: {
          topic: 'L’air et les propriétés physiques des gaz',
          comp: 'CH_C5',
          course: `<strong>Rappel de cours :</strong> L'air qui nous entoure est un <strong>mélange homogène de gaz</strong> (environ $78\\%$ de diazote et $21\\%$ de dioxygène, plus $1\\%$ d'autres gaz).<br>• Un gaz est <strong>compressible</strong> (son volume peut diminuer quand on le comprime) et <strong>expansible</strong> (il occupe tout le volume disponible).<br>• L'air possède une <strong>masse</strong> : à pression et température ambiantes, $1\\text{ L}$ d'air pèse environ <strong>$1,2\\text{ g}$</strong>.`,
          schema: `Composition de l'air sec : [███████████████ 78% Diazote] + [████ 21% Dioxygène] + [1% Autres gaz]`,
          memo: `💡 Astuce Mémo : Pourquoi un gaz est-il compressible alors qu'un liquide ne l'est pas ? Parce que dans un gaz, les particules sont très éloignées les unes des autres (état dispersé) !`,
          experiment: `<strong>Expérience de pensée / Maison :</strong> Un ballon de football bien gonflé est légèrement plus lourd qu'un ballon dégonflé (environ $5\\text{ g}$ de plus si on lui a ajouté $4\\text{ L}$ d'air).`
        },
        PH: {
          topic: 'Volume et compression d’un gaz dans une seringue : protocole et mesures',
          comp: 'PH_C5',
          course: `<strong>Rappel de cours :</strong> Lorsqu'on enferme un volume d'air dans une seringue en bouchant l'embout avec le doigt :<br>• Si l'on <strong>pousse le piston</strong> : le volume de l'air diminue, les particules se rapprochent et la pression augmente (compression).<br>• Si l'on <strong>tire le piston</strong> : le volume de l'air augmente, les particules s'éloignent et la pression diminue (expansion/détente).<br>• La masse de l'air enfermé ne change pas car aucune particule n'est entrée ni sortie !`,
          schema: `Piston poussé (embout bouché) : Volume V diminue ↘ │ Nombre de particules = constant │ Masse m = constante`,
          memo: `💡 Astuce Mémo : Si l'on remplit la seringue d'eau liquide au lieu d'air, il est impossible d'enfoncer le piston : un liquide est <strong>incompressible</strong>.`,
          experiment: `<strong>TP Maison (Sécurité) :</strong> Si tu as une seringue médicale en plastique <strong>sans aiguille</strong> (comme celles des sirops pour enfants), aspire de l'air, bouche le bout avec ton doigt et appuie sur le piston : tu sens l'élasticité de l'air comprimé !`
        }
      },
      {
        day: 11, type: 'REV', isWeekend: false,
        theme: 'Fil conducteur : Ponts, Inégalité Triangulaire et Variations de Volume',
        order: ['FR', 'MA', 'CH', 'PH', 'QZ'],
        FR: {
          topic: 'Rédaction narrative complète : schéma narratif et cohérence du texte',
          comp: 'FR_C5',
          course: `<strong>Rappel de cours :</strong> Pour réussir une rédaction narrative en 5e :<br>1. <strong>Situation initiale</strong> (à l'imparfait : qui ? où ? quand ?).<br>2. <strong>Élément perturbateur</strong> (introduit par <em>Soudain, Tout à coup, Un jour...</em> + passé simple).<br>3. <strong>Péripéties</strong> (actions, sentiments, courtes descriptions).<br>4. <strong>Dénouement et situation finale</strong>.<br>Soigne les reprises pronominales et lexicales pour éviter les répétitions !`,
          schema: `Situation initiale (Imparfait) ──► Élément perturbateur ("Soudain" + Passé simple) ──► Péripéties ──► Situation finale`,
          memo: `💡 Astuce Mémo : Fais un alinéa (retrait de deux carreaux) à chaque nouvelle étape du récit ou changement de lieu/temps.`,
          dictation: `Les ingénieurs vérifiaient la solidité de la passerelle suspendue. Tout à coup, une bourrasque violente fit vibrer les câbles d'acier.`
        },
        MA: {
          topic: 'Triangles (2) : Inégalité triangulaire et constructibilité d’un triangle',
          comp: 'MA_C5',
          course: `<strong>Rappel de cours (Inégalité triangulaire) :</strong> Dans un triangle, la longueur de chaque côté est inférieure à la somme des longueurs des deux autres côtés.<br><strong>Méthode pratique pour savoir si un triangle est constructible :</strong><br>On repère le <strong>plus grand côté</strong> et on le compare à la somme des deux plus petits :<br>• Si $\\text{Plus grand côté} < \\text{Somme des deux autres}$ : le triangle est <strong>constructible</strong>.<br>• Si $\\text{Plus grand côté} = \\text{Somme des deux autres}$ : les trois points sont <strong>alignés</strong> (triangle aplati).<br>• Si $\\text{Plus grand côté} > \\text{Somme des deux autres}$ : le triangle est <strong>impossible à construire</strong>.`,
          schema: `Peut-on construire ABC avec AB = 9 cm, BC = 4 cm, AC = 6 cm ?\nPlus grand côté : AB = 9 cm. Somme des deux autres : 4 + 6 = 10 cm.\nComme 9 < 10, le triangle ABC est constructible !`,
          memo: `💡 Astuce Mémo : Le chemin direct d'un point $A$ à un point $B$ est toujours plus court que le détour passant par un point $C$ : $AB \\leqslant AC + CB$.`
        },
        CH: {
          topic: 'Conservation de la masse et variation du volume lors de la solidification',
          comp: 'CH_C4',
          course: `<strong>Rappel de cours :</strong> Lorsque l'eau liquide gèle (solidification) :<br>• Sa <strong>masse ne change pas</strong> (conservation de la masse : le nombre de particules d'eau reste le même).<br>• Son <strong>volume augmente</strong> d'environ $9\\%$ (la glace occupe plus de place que l'eau liquide car les particules d'eau s'écartent légèrement pour former une structure cristalline régulière).`,
          schema: `100 mL d'eau liquide (masse = 100 g) ──Solidification au congélateur──► ~109 mL de glace (masse = TOUJOURS 100 g !)`,
          memo: `💡 Astuce Mémo : C'est pour cette raison qu'il ne faut jamais mettre une bouteille en verre remplie d'eau à ras bord au congélateur : en gelant, le volume de la glace augmente et fait éclater le verre !`,
          experiment: `<strong>Expérience Maison (avec accord parent) :</strong> Dans un petit gobelet en plastique souple, verse de l'eau à mi-hauteur et trace un trait au feutre au niveau de l'eau. Place-le au congélateur 4 heures : le haut du glaçon dépasse le trait !`
        },
        PH: {
          topic: 'Comparer des matériaux : masse à volume égal et flottabilité',
          comp: 'PH_C3',
          course: `<strong>Rappel de cours :</strong> Deux objets de même volume mais faits de matériaux différents n'ont pas la même masse :<br>• $1\\text{ L}$ d'eau pèse $1000\\text{ g}$.<br>• $1\\text{ L}$ d'huile végétale pèse environ $920\\text{ g}$ (moins lourd que l'eau à volume égal $\\rightarrow$ l'huile flotte sur l'eau).<br>• $1\\text{ cm}^3$ de fer pèse $7,8\\text{ g}$ (alors que $1\\text{ cm}^3$ d'eau pèse $1\\text{ g}$ $\\rightarrow$ le fer coule dans l'eau).`,
          schema: `[Verre : Eau + Huile] ──► L'huile surnage au-dessus de l'eau car à volume égal, sa masse est inférieure à celle de l'eau.`,
          memo: `💡 Astuce Mémo : À la question « Qu'est-ce qui est le plus lourd : $1\\text{ kg}$ de plomb ou $1\\text{ kg}$ de plumes ? », la réponse est qu'ils ont la <strong>même masse</strong> ($1\\text{ kg}$), mais le $1\\text{ kg}$ de plumes occupe un <strong>volume</strong> beaucoup plus grand !`,
          experiment: `<strong>TP Maison :</strong> Dans un petit verre d'eau, verse une cuillère à café d'huile de cuisine : observe les deux phases (mélange hétérogène) et vérifie que l'huile surnage.`
        }
      },
      {
        day: 12, type: 'WE', isWeekend: true,
        theme: 'Samedi Rallye des Explorateurs (2h30) : Opérations sur les Fractions & Enquêtes',
        order: ['MA', 'FR', 'CH', 'PH', 'QZ'],
        FR: {
          topic: 'Chasse aux fautes et maîtrise de la lecture expressive',
          comp: 'FR_C3',
          course: `<strong>Atelier Week-end :</strong> Aujourd'hui, tu joues le rôle du professeur correcteur ! Repérer et corriger des erreurs d'orthographe dans un texte est l'un des meilleurs entraînements pour ne plus les commettre en dictée ou en rédaction.`,
          schema: `Checklist relecture : 1. Majuscules/Points │ 2. Accords dans le GN (pluriels en -s/-x) │ 3. Sujet-Verbe │ 4. Homophones (a/à, et/est, son/sont, ce/se)`,
          memo: `💡 Astuce Mémo : Remplace mentalement « a » par « avait », « est » par « était », « sont » par « étaient ». Si la phrase garde son sens, c'est le verbe !`,
          dictation: `Ce matin-là, les explorateurs ont préparé leur matériel et sont partis à la découverte de la grotte secrète.`
        },
        MA: {
          topic: 'Fractions (2) : Additionner, soustraire et multiplier des fractions',
          comp: 'MA_C3',
          course: `<strong>Rappel de cours :</strong><br>• <strong>Addition / Soustraction :</strong> On ne peut additionner ou soustraire deux fractions que si elles ont le <strong>même dénominateur</strong>. On additionne alors les numérateurs et on <strong>garde le dénominateur commun</strong> : $\\frac{a}{d} + \\frac{b}{d} = \\frac{a+b}{d}$.<br>• <strong>Multiplication :</strong> Pas besoin de même dénominateur ! On multiplie les numérateurs entre eux et les dénominateurs entre eux : $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$.`,
          schema: `Addition : 2/7 + 3/7 = (2 + 3)/7 = 5/7   (NE JAMAIS additionner les dénominateurs !)\nMultiplication : 2/5 × 3/7 = (2 × 3)/(5 × 7) = 6/35`,
          memo: `💡 Astuce Mémo : Si un dénominateur est multiple de l'autre (ex. $\\frac{1}{3} + \\frac{2}{9}$), transforme d'abord $\\frac{1}{3}$ en $\\frac{3}{9}$, puis calcule $\\frac{3}{9} + \\frac{2}{9} = \\frac{5}{9}$.`
        },
        CH: {
          topic: 'Enquête au Laboratoire : Identifier des substances et schématiser un protocole',
          comp: 'CH_C3',
          course: `<strong>Atelier Week-end :</strong> En chimie, on identifie des mélanges et des corps purs grâce à des tests d'aspect, de solubilité et de changement d'état.`,
          schema: `Protocole de séparation complète d'une eau boueuse salée :\n1. Décantation ──► 2. Filtration (enlève la boue) ──► 3. Distillation ou Évaporation (sépare l'eau et le sel dissous)`,
          memo: `💡 Astuce Mémo : Sur un schéma de chimie, les traits de légende doivent toujours être tracés à la règle et horizontalement !`,
          experiment: `<strong>Défi Enquête Maison :</strong> Demande à un parent de préparer 3 petits verres d'eau contenant soit du sel, soit de la farine, soit de l'huile. Sans goûter (règle d'or de sécurité au labo : on ne goûte jamais !), identifie chaque verre par l'observation et l'agitation.`
        },
        PH: {
          topic: 'Chasse aux erreurs de comptes rendus et conversions $m^3 / dm^3 / cm^3$',
          comp: 'PH_C4',
          course: `<strong>Rappel de cours :</strong> Dans le tableau des volumes en mètres cubes ($m^3, dm^3, cm^3$), <strong>chaque unité comporte 3 colonnes</strong> (centaines, dizaines, unités) :<br>• $1\\text{ m}^3 = 1000\\text{ dm}^3 = 1000\\text{ L}$.<br>• $1\\text{ dm}^3 = 1\\text{ L} = 1000\\text{ cm}^3 = 1000\\text{ mL}$.`,
          schema: `|    m³    |    dm³   |    cm³   |\n| c  d  u  | c  d  u  | c  d  u  |\n|          |    L  dL | cL mL    |\n|       1  | 0  0  0  |          |  (1 m³ = 1000 dm³ = 1000 L)`,
          memo: `💡 Astuce Mémo : Place toujours le mot « Litre ($L$) » dans la colonne des unités de $\\text{dm}^3$, et le mot « $\\text{mL}$ » dans la colonne des unités de $\\text{cm}^3$ !`,
          experiment: `<strong>Défi Mesure :</strong> Mesure avec une règle la longueur, la largeur et la hauteur (en $\\text{cm}$) d'une brique de jus de fruit de $1\\text{ L}$. Multiplie ces trois nombres : tu trouves environ $1000\\text{ cm}^3$, soit $1\\text{ L}$ !`
        }
      },
      {
        day: 13, type: 'REV', isWeekend: false,
        theme: 'Jour 13 : Grande Révision Générale T1 & Pièges Classiques à Éviter',
        order: ['FR', 'MA', 'CH', 'PH', 'QZ'],
        FR: {
          topic: 'Synthèse Générale Français T1 : Grammaire, Conjugaison, Lecture et Rédaction',
          comp: 'FR_C2',
          course: `<strong>Fiche de Synthèse Finale Français T1 :</strong><br>1. <strong>Nature vs Fonction</strong> : « <em>le grand lion</em> » = Groupe Nominal (nature) ; il peut être Sujet ou COD selon la phrase (fonction).<br>2. <strong>Temps du récit</strong> : Imparfait (description, durée) / Passé simple (action soudaine de premier plan).<br>3. <strong>Terminaisons en [é]</strong> : remplace le verbe par un verbe du 3e groupe comme <em>mordre</em> ou <em>prendre</em> (<em>Il a mordu</em> $\\rightarrow$ participe passé en <strong>-é</strong> ; <em>Il va mordre</em> $\\rightarrow$ infinitif en <strong>-er</strong> ; <em>Il mordait</em> $\\rightarrow$ imparfait en <strong>-ait</strong>).`,
          schema: `Test infaillible [-é / -er / -ait] : Remplacer par PRENDRE ou MORDRE !\n"Il a (pris) mangé" │ "Il veut (prendre) manger" │ "Il (prenait) mangeait"`,
          memo: `💡 Astuce Mémo : Avec un verbe en <em>-ger</em> (manger, nager, voyager), n'oublie pas le <strong>e</strong> après le <strong>g</strong> devant <em>a</em> et <em>o</em> : <em>nous mangeons, il voyageait</em> !`,
          dictation: `En voyageant à travers la réserve naturelle, nous partagions des moments inoubliables et nous admirions la beauté sauvage du paysage.`
        },
        MA: {
          topic: 'Synthèse Générale Mathématiques T1 : Priorités, Relatifs, Fractions, Symétrie, Triangles',
          comp: 'MA_C1',
          course: `<strong>Fiche de Synthèse Finale Mathématiques T1 :</strong><br>• <strong>Priorités</strong> : Parenthèses $\\rightarrow \\times / \\div \\rightarrow + / -$ de gauche à droite.<br>• <strong>Relatifs</strong> : $(-a) + (-b) = -(a+b)$ ; soustraire un relatif = ajouter son opposé.<br>• <strong>Fractions</strong> : Même dénominateur obligatoire pour $+$ et $-$, mais pas pour $\\times$.<br>• <strong>Symétrie centrale</strong> : $A'$ symétrique de $A$ par rapport à $O \\iff O$ milieu de $[AA']$.<br>• <strong>Triangles</strong> : Somme des angles $= 180^\\circ$ ; Inégalité triangulaire (plus grand côté $<$ somme des deux autres).`,
          schema: `5 piliers du Trimestre 1 :\n[1. Priorités]  [2. Relatifs]  [3. Fractions]  [4. Symétrie centrale]  [5. Triangles (180° & Inégalité)]`,
          memo: `💡 Astuce Mémo : Dans toute question de géométrie (« Justifier que... »), structure ta réponse en 3 étapes : <strong>On sait que... Or (propriété du cours)... Donc...</strong>`
        },
        CH: {
          topic: 'Synthèse Générale Chimie T1 : Matière, Modèle Particulaire et Mélanges',
          comp: 'CH_C1',
          course: `<strong>Fiche de Synthèse Finale Chimie T1 :</strong><br>• <strong>3 états</strong> : Solide (compact, ordonné, forme propre), Liquide (compact, désordonné, surface libre plane et horizontale), Gaz (dispersé, désordonné, compressible).<br>• <strong>Changements d'état de l'eau pure</strong> : Fusion/Solidification à $0^\\circ\\text{C}$ ; Ébullition/Liquéfaction à $100^\\circ\\text{C}$.<br>• <strong>Séparations</strong> : Décantation et Filtration (mélanges hétérogènes) ; Évaporation et Distillation (mélanges homogènes).<br>• <strong>Dissolution & Changement d'état</strong> : Conservation de la masse.`,
          schema: `Mélange hétérogène ──► Filtration (Filtrat) │ Mélange homogène (Solution = Solvant + Soluté) ──► Distillation (Distillat)`,
          memo: `💡 Astuce Mémo : Relis bien la différence entre <strong>fusion</strong> (changement d'état solide $\\rightarrow$ liquide sous l'effet de la chaleur) et <strong>dissolution</strong> (mélange d'un soluté dans un solvant).`,
          experiment: `<strong>Révision active :</strong> Refais de mémoire sur une feuille blanche les 3 schémas du modèle particulaire (solide, liquide, gaz) en utilisant des petits ronds de même taille.`
        },
        PH: {
          topic: 'Synthèse Générale Physique T1 : Sécurité, Verrerie, Masse, Volume et Conversions',
          comp: 'PH_C4',
          course: `<strong>Fiche de Synthèse Finale Physique T1 :</strong><br>• <strong>Masse ($m$)</strong> : mesurée avec une balance (bouton Tare), unités $kg, g, mg$ ($1\\text{ kg} = 1000\\text{ g}$).<br>• <strong>Volume ($V$)</strong> : mesuré avec une éprouvette graduée (lecture au bas du ménisque) ou par déplacement d'eau ($V = V_2 - V_1$), unités $m^3, dm^3, cm^3, L, mL$.<br>• <strong>Correspondances clés</strong> : $1\\text{ L} = 1\\text{ dm}^3 = 1000\\text{ mL} = 1000\\text{ cm}^3$ et $1\\text{ mL} = 1\\text{ cm}^3$. Pour l'eau liquide : $1\\text{ L}$ pèse $1\\text{ kg}$ ($1\\text{ mL}$ pèse $1\\text{ g}$).`,
          schema: `Égalités fondamentales à connaître par cœur :\n1 L = 1 dm³ = 1000 mL = 1000 cm³  │  1 mL = 1 cm³  │  1 m³ = 1000 L  │  1 L d'eau = 1 kg`,
          memo: `💡 Astuce Mémo : Écris toujours l'unité à côté de chaque résultat numérique : en physique, un nombre sans unité perd la moitié des points !`,
          experiment: `<strong>Auto-test rapide :</strong> Entraîne-toi à convertir sans hésiter : $250\\text{ mL} = 0,25\\text{ L} = 250\\text{ cm}^3$ et $1,5\\text{ kg} = 1500\\text{ g}$.`
        }
      },
      {
        day: 14, type: 'EVAL2', isWeekend: false,
        theme: 'Jour 14 : Contrôle Bilan Final de Fin de Trimestre 1 (Noté sur 20 par matière)',
        order: ['MA', 'FR', 'PH', 'CH', 'QZ'],
        FR: {
          topic: 'Contrôle Final de Fin de Trimestre 1 – Français (Noté sur 20)',
          comp: 'FR_C4',
          course: `<strong>Contrôle Bilan de Fin de Trimestre 1 (Coefficients officiels) :</strong> Prends ton temps, applique toutes les méthodes vues pendant les 14 jours et relis soigneusement tes réponses avant de valider.`,
          schema: `Barème officiel J14 : Étude de la langue & Lecture (10 pts) + Contrôle QCM bilan (6 pts) + Dictée & Rédaction finale (4 pts) = 20 points`,
          memo: `💡 Courage ! Tu as révisé méthodiquement pendant deux semaines, fais-toi confiance.`,
          dictation: `Lorsque la nuit tomba sur le campement, les voyageurs allumèrent un grand feu. Les étoiles brillaient dans le ciel austral et chacun raconta ses souvenirs d'aventure.`
        },
        MA: {
          topic: 'Contrôle Final de Fin de Trimestre 1 – Mathématiques (Noté sur 20)',
          comp: 'MA_C3',
          course: `<strong>Contrôle Bilan de Fin de Trimestre 1 – Mathématiques :</strong> Ce sujet bilan évalue les 5 compétences du Trimestre 1 : priorités opératoires, opérations sur les nombres relatifs, calculs fractionnaires, symétrie centrale et géométrie du triangle.`,
          schema: `Barème officiel J14 : Problèmes et exercices gradués (10 pts) + QCM Bilan (10 pts) = 20 points`,
          memo: `💡 Vérifie le signe de chaque nombre relatif et pense à simplifier tes fractions quand c'est demandé.`
        },
        CH: {
          topic: 'Contrôle Final de Fin de Trimestre 1 – Chimie (Noté sur 20)',
          comp: 'CH_C4',
          course: `<strong>Contrôle Bilan de Fin de Trimestre 1 – Chimie :</strong> Évaluation finale sur l'organisation et les transformations de la matière (états, changements d'état, modèle particulaire, mélanges, solutions, conservation de la masse, air et gaz).`,
          schema: `Barème officiel J14 : Exercices de synthèse (10 pts) + QCM Bilan (10 pts) = 20 points`,
          memo: `💡 Relis attentivement les questions portant sur la conservation de la masse et le modèle particulaire.`,
          experiment: `<strong>Bilan expérimental :</strong> Rédige dans le journal de séance la conclusion générale sur ce que tu as préféré expérimenter pendant ces deux semaines.`
        },
        PH: {
          topic: 'Contrôle Final de Fin de Trimestre 1 – Physique (Noté sur 20)',
          comp: 'PH_C5',
          course: `<strong>Contrôle Bilan de Fin de Trimestre 1 – Physique :</strong> Évaluation finale sur la sécurité, la démarche scientifique, les mesures de masse et de volume, le déplacement d'eau et les conversions d'unités.`,
          schema: `Barème officiel J14 : Exercices de mesures et calculs (10 pts) + QCM Bilan (10 pts) = 20 points`,
          memo: `💡 Vérifie systématiquement la présence des unités et la cohérence de tes ordres de grandeur.`,
          experiment: `<strong>Bilan méthode :</strong> Assure-toi d'avoir complété ton journal de bord pour générer le Bilan Final des 14 jours dans l'Espace Parent.`
        }
      }
    ];

    /* ==========================================================================
       MODULE 2 : BANQUE DE 240 EXERCICES ORIGINAUX (60 PAR MATIÈRE) + MINI-QUIZ
       Chaque exercice contient : id, subj, day, level (1..3), type, comp, time,
       prompt, answer, accept (synonymes acceptés), solution, trap (erreur type).
       ========================================================================== */
    const RAW_EXERCISES = [
      /* ------------------- FRANÇAIS : 60 EXERCICES ORIGINAUX ------------------- */
      // Jour 1 (4 ex)
      { id:'FR_01', subj:'FR', day:1, level:1, type:'Identification', comp:'FR_C1', time:5, prompt:'Dans la phrase « Les éléphants traversent lentement la rivière », quelle est la classe grammaticale (nature) du mot « lentement » ?', answer:'adverbe', accept:['adverbe','un adverbe'], solution:'« Lentement » est un adverbe de manière (mot invariable formé sur l\'adjectif lent).', trap:'Ne confonds pas adjectif qualificatif (variable) et adverbe en -ment (invariable).' },
      { id:'FR_02', subj:'FR', day:1, level:2, type:'Conjugaison', comp:'FR_C3', time:6, prompt:'Conjugue le verbe « franchir » à la 3e personne du pluriel (ils) au passé simple de l’indicatif (écris uniquement le verbe conjugué).', answer:'franchirent', accept:['franchirent','ils franchirent'], solution:'« Franchir » est un verbe du 2e groupe : au passé simple, ses terminaisons sont -is, -is, -it, -îmes, -îtes, -irent → ils franchirent.', trap:'Erreur fréquente : écrire « franchissent » (qui est du présent ou du subjonctif imparfait sans accent).' },
      { id:'FR_03', subj:'FR', day:1, level:2, type:'Analyse', comp:'FR_C2', time:7, prompt:'Dans « Sur la colline poussaient de grands acacias », quel est le groupe nominal sujet du verbe « poussaient » ?', answer:'de grands acacias', accept:['de grands acacias','les grands acacias','acacias'], solution:'Qui est-ce qui poussaient sur la colline ? Ce sont « de grands acacias » (sujet inversé placé après le verbe).', trap:'Piège classique : croire que « Sur la colline » est le sujet parce qu\'il est placé en début de phrase (c\'est un CC de lieu).' },
      { id:'FR_04', subj:'FR', day:1, level:3, type:'Lecture', comp:'FR_C4', time:8, prompt:'Lecture : « Face au fleuve en crue, le vieux guide observa le courant, puis il renonça à traverser et inclina la tête devant la puissance de l’eau. » Ce passage illustre-t-il que l’humain domine la nature ou qu’il doit la respecter ? Réponds par un mot-clé : « domine » ou « respecter ».', answer:'respecter', accept:['respecter','respecte','il doit la respecter','humilité'], solution:'Le guide renonce à traverser et s\'incline devant la puissance du fleuve : le texte montre que l\'être humain n\'est pas maître absolu de la nature et doit la respecter.', trap:'Bien s\'appuyer sur les indices lexicaux du texte (« renonça », « inclina la tête », « puissance »).' },

      // Jour 2 (4 ex)
      { id:'FR_05', subj:'FR', day:2, level:1, type:'Nature', comp:'FR_C1', time:5, prompt:'Parmi les mots suivants : « voyage, rapide, sous, partir », lequel est une préposition ?', answer:'sous', accept:['sous'], solution:'« Sous » est une préposition (mot invariable). « Voyage » est un nom, « rapide » un adjectif, « partir » un verbe.', trap:'Retiens la liste « à, dans, par, pour, en, vers, avec, de, sans, sous, sur ».' },
      { id:'FR_06', subj:'FR', day:2, level:1, type:'Nature', comp:'FR_C1', time:5, prompt:'Dans « Cette eau limpide rafraîchit les marcheurs », quelle est la classe grammaticale du mot « Cette » ?', answer:'déterminant démonstratif', accept:['déterminant démonstratif','déterminant','determinant demonstratif'], solution:'« Cette » précède le nom « eau » et permet de le désigner : c\'est un déterminant démonstratif.', trap:'Ne confonds pas « cette » (déterminant démonstratif placé devant un nom) et « celle » (pronom démonstratif).' },
      { id:'FR_07', subj:'FR', day:2, level:2, type:'Transformation', comp:'FR_C1', time:7, prompt:'Forme l’adverbe de manière correspondant à l’adjectif « prudent ».', answer:'prudemment', accept:['prudemment'], solution:'Les adjectifs terminés par -ent forment leur adverbe en -emment (prononcé [aman]) : prudent → prudemment.', trap:'Erreur fréquente : écrire « prudamment » avec un a ou un seul m.' },
      { id:'FR_08', subj:'FR', day:2, level:3, type:'Analyse', comp:'FR_C1', time:8, prompt:'Dans la phrase « Les rapides du fleuve portent bien leur nom : l’eau y est très rapide », le mot « rapides » (le premier) est-il un nom ou un adjectif ?', answer:'nom', accept:['nom','un nom','nom commun'], solution:'Précédé du déterminant « Les », « rapides » est ici un nom commun masculin pluriel désignant la partie agitée d\'un cours d\'eau.', trap:'Un même mot peut changer de classe grammaticale selon son emploi (le second « rapide » est adjectif).' },

      // Jour 3 (4 ex)
      { id:'FR_09', subj:'FR', day:3, level:1, type:'Conjugaison', comp:'FR_C3', time:5, prompt:'Conjugue le verbe « observer » à la 1re personne du pluriel (nous) à l’imparfait de l’indicatif.', answer:'observions', accept:['observions','nous observions'], solution:'À l\'imparfait avec « nous », la terminaison est toujours -ions : nous observions.', trap:'Ne pas oublier le -i- de la terminaison -ions (sinon c\'est du présent : nous observons).' },
      { id:'FR_10', subj:'FR', day:3, level:2, type:'Conjugaison', comp:'FR_C3', time:6, prompt:'Conjugue le verbe « prendre » à la 3e personne du singulier (il) au passé simple.', answer:'prit', accept:['prit','il prit'], solution:'« Prendre » a son passé simple en -is, -is, -it, -îmes, -îtes, -irent : il prit.', trap:'Ne pas écrire « prena » ni « prendit ».' },
      { id:'FR_11', subj:'FR', day:3, level:2, type:'Valeur des temps', comp:'FR_C3', time:7, prompt:'Dans « La neige tombait doucement quand soudain un rocher se détacha », quelle est la valeur du passé simple « se détacha » : « description » ou « action de premier plan » ?', answer:'action de premier plan', accept:['action de premier plan','premier plan','action soudaine'], solution:'Introduit par « soudain », le passé simple « se détacha » exprime une action brève et soudaine de premier plan.', trap:'C\'est l\'imparfait « tombait » qui exprime l\'arrière-plan / la description.' },
      { id:'FR_12', subj:'FR', day:3, level:3, type:'Conjugaison', comp:'FR_C3', time:8, prompt:'Conjugue le verbe « venir » à la 3e personne du pluriel (ils) au passé simple.', answer:'vinrent', accept:['vinrent','ils vinrent'], solution:'Les verbes venir et tenir (et leurs composés) ont un passé simple en -ins, -ins, -int, -înmes, -întes, -inrent : ils vinrent.', trap:'Attention à ne pas confondre avec « ils virent » (verbe voir).' },

      // Jour 4 (4 ex)
      { id:'FR_13', subj:'FR', day:4, level:1, type:'Fonction', comp:'FR_C2', time:5, prompt:'Dans « L’architecte dessine les plans du pont », quelle est la fonction du groupe « les plans du pont » ? (Réponds par le sigle : COD, COI ou Attribut)', answer:'COD', accept:['cod','complément d\'objet direct','complement d\'objet direct'], solution:'L\'architecte dessine quoi ? → « les plans du pont ». C\'est un Complément d\'Objet Direct (COD) du verbe d\'action dessiner.', trap:'Vérifie toujours que le verbe n\'est pas un verbe d\'état avant de répondre COD.' },
      { id:'FR_14', subj:'FR', day:4, level:2, type:'Fonction', comp:'FR_C2', time:6, prompt:'Dans « Cette voûte de pierre paraît très ancienne », quelle est la fonction du groupe adjectival « très ancienne » ?', answer:'attribut du sujet', accept:['attribut du sujet','attribut'], solution:'« Paraître » est un verbe d\'état. Le groupe « très ancienne » caractérise le sujet « Cette voûte de pierre » : c\'est un attribut du sujet.', trap:'Ne jamais appeler COD le groupe qui suit un verbe d\'état (être, paraître, sembler, devenir, rester).' },
      { id:'FR_15', subj:'FR', day:4, level:2, type:'Fonction', comp:'FR_C2', time:7, prompt:'Dans « Le guide parle souvent de ses expéditions », quelle est la fonction de « de ses expéditions » ? (COD ou COI)', answer:'COI', accept:['coi','complément d\'objet indirect','complement d\'objet indirect'], solution:'Le guide parle de quoi ? → « de ses expéditions ». Le groupe est introduit par la préposition « de » : c\'est un COI.', trap:'Ne confonds pas COI (complète un verbe : parler de...) et complément du nom (complète un nom).' },
      { id:'FR_16', subj:'FR', day:4, level:3, type:'Analyse', comp:'FR_C2', time:8, prompt:'Dans « Les touristes leur posent des questions », quelle est la fonction du pronom « leur » ? (COD ou COI)', answer:'COI', accept:['coi','complément d\'objet indirect','cos'], solution:'Les touristes posent des questions à qui ? → « à eux » (« leur »). Le pronom « leur » est donc COI (ou COS).', trap:'Devant un verbe, « leur » est un pronom personnel COI (invariable, ne prend jamais de -s !).' },

      // Jour 5 (4 ex)
      { id:'FR_17', subj:'FR', day:5, level:1, type:'Orthographe', comp:'FR_C3', time:5, prompt:'Accorde correctement l’adjectif entre parenthèses : « Des eaux (clair) et (limpide) » (écris uniquement les deux adjectifs accordés séparés par « et »).', answer:'claires et limpides', accept:['claires et limpides'], solution:'« Eau » est un nom féminin. Au pluriel (« Des eaux »), on accorde au féminin pluriel : claires et limpides.', trap:'Attention au genre du nom « eau » (féminin : une eau claire).' },
      { id:'FR_18', subj:'FR', day:5, level:2, type:'Accord SV', comp:'FR_C3', time:6, prompt:'Conjugue le verbe entre parenthèses au présent : « Une foule de curieux (observer) le départ du navire. »', answer:'observe', accept:['observe'], solution:'Le noyau du groupe nominal sujet est « Une foule » (3e personne du singulier) → observe.', trap:'Ne pas accorder avec « curieux » qui n\'est que le complément du nom « foule ».' },
      { id:'FR_19', subj:'FR', day:5, level:2, type:'Accord SV', comp:'FR_C3', time:7, prompt:'Conjugue le verbe entre parenthèses à l’imparfait : « Les voyageurs les (écouter) avec attention. »', answer:'écoutaient', accept:['écoutaient','ecoutaient'], solution:'Qui est-ce qui écoutaient ? Ce sont « Les voyageurs » (3e personne du pluriel) → écoutaient.', trap:'Le pronom « les » est COD placé devant le verbe, mais le sujet reste « Les voyageurs ».' },
      { id:'FR_20', subj:'FR', day:5, level:3, type:'Orthographe', comp:'FR_C3', time:8, prompt:'Complète avec la bonne forme de « leur » ou « leurs » : « Les guides ont donné ___ conseils aux randonneurs, puis ils ___ ont souhaité bonne route. » (Écris les deux mots séparés par un espace).', answer:'leurs leur', accept:['leurs leur','leurs, leur'], solution:'Premier : déterminant possessif devant le nom pluriel « conseils » → leurs. Second : pronom personnel devant le verbe « ont souhaité » (invariable) → leur.', trap:'Devant un verbe, « leur » signifie « à eux » et ne prend JAMAIS de -s.' },

      // Jour 6 (4 ex)
      { id:'FR_21', subj:'FR', day:6, level:1, type:'Vocabulaire', comp:'FR_C4', time:5, prompt:'Quel préfixe ajoute-t-on à l’adjectif « lisible » pour former son antonyme (contraire) ?', answer:'il-', accept:['il','il-','illisible'], solution:'Devant un mot commençant par la lettre l, le préfixe privatif in- s\'assimile en il- : illisible (avec deux l).', trap:'Pense à doubler le l dans illisible, illégal, illettré.' },
      { id:'FR_22', subj:'FR', day:6, level:2, type:'Oral / Ponctuation', comp:'FR_C5', time:6, prompt:'Dans un dialogue de récit, quel signe de ponctuation place-t-on au début d’une nouvelle ligne pour indiquer qu’un personnage change de prise de parole ?', answer:'tiret', accept:['tiret','un tiret','le tiret','-'], solution:'Le tiret (—) marque le changement d\'interlocuteur à l\'intérieur d\'un dialogue.', trap:'Les guillemets encadrent l\'ensemble du dialogue, mais ce sont les tirets qui marquent chaque changement de personnage.' },
      { id:'FR_23', subj:'FR', day:6, level:2, type:'Lecture', comp:'FR_C4', time:7, prompt:'Dans « Robinson partagea son dernier pain avec Vendredi et lui sourit fraternellement », quel questionnement du programme de 5e est illustré : « nature » ou « autrui » ?', answer:'autrui', accept:['autrui','avec autrui','familles, amis, réseaux'], solution:'Le geste de partage et de fraternité entre Robinson et Vendredi illustre le questionnement « Avec autrui : familles, amis, réseaux ».', trap:'Bien repérer le thème de la relation à l\'autre.' },
      { id:'FR_24', subj:'FR', day:6, level:3, type:'Réécriture', comp:'FR_C5', time:8, prompt:'Réécris au pluriel : « Le cheval traverse le torrent glacial. »', answer:'Les chevaux traversent les torrents glaciaux.', accept:['les chevaux traversent les torrents glaciaux','les chevaux traversent les torrents glaciaux.'], solution:'Cheval → chevaux ; traverse → traversent ; torrent → torrents ; glacial → glaciaux (exception des adjectifs en -al).', trap:'Attention au pluriel de l\'adjectif « glacial » qui fait « glaciaux » au masculin pluriel (contrairement à fatal, naval, bancal).' },

      // Jour 7 - Évaluation Intermédiaire (5 ex)
      { id:'FR_25', subj:'FR', day:7, level:1, type:'Éval J7', comp:'FR_C1', time:5, prompt:'[Éval J7] Quelle est la classe grammaticale du mot « courageusement » ?', answer:'adverbe', accept:['adverbe','un adverbe'], solution:'« Courageusement » est un adverbe de manière (invariable).', trap:'Ne pas confondre avec l\'adjectif « courageux ».' },
      { id:'FR_26', subj:'FR', day:7, level:2, type:'Éval J7', comp:'FR_C3', time:6, prompt:'[Éval J7] Conjugue le verbe « apercevoir » à la 3e personne du singulier (elle) au passé simple.', answer:'aperçut', accept:['aperçut','elle aperçut'], solution:'Apercevoir se conjugue comme recevoir au passé simple (-çus, -çus, -çut, -çûmes, -çûtes, -çurent) : elle aperçut (avec une cédille sous le c devant u !).', trap:'Oublier la cédille devant la voyelle u changerait le son [s] en [k].' },
      { id:'FR_27', subj:'FR', day:7, level:2, type:'Éval J7', comp:'FR_C2', time:6, prompt:'[Éval J7] Dans « La forêt tropicale demeure mystérieuse », quelle est la fonction de l’adjectif « mystérieuse » ?', answer:'attribut du sujet', accept:['attribut du sujet','attribut'], solution:'« Demeurer » est un verbe d\'état : « mystérieuse » est donc attribut du sujet « La forêt tropicale ».', trap:'Retiens la liste complète des verbes d\'état : être, paraître, sembler, devenir, rester, demeurer, avoir l\'air.' },
      { id:'FR_28', subj:'FR', day:7, level:3, type:'Éval J7', comp:'FR_C3', time:6, prompt:'[Éval J7] Conjugue au présent : « Au loin (briller) les lumières de Johannesburg. »', answer:'brillent', accept:['brillent'], solution:'Sujet inversé : « les lumières de Johannesburg » (3e personne du pluriel) → brillent.', trap:'Toujours poser la question « Qu\'est-ce qui brille au loin ? ».' },
      { id:'FR_29', subj:'FR', day:7, level:3, type:'Éval J7', comp:'FR_C4', time:7, prompt:'[Éval J7] Dans « Tandis que la brume enveloppait la vallée, un cri retentit », quel verbe exprime l’action de premier plan ?', answer:'retentit', accept:['retentit'], solution:'« Retentit » (au passé simple) exprime l\'événement soudain de premier plan, alors que « enveloppait » (à l\'imparfait) décrit l\'arrière-plan.', trap:'Bien associer passé simple = premier plan.' },

      // Jour 8 (4 ex)
      { id:'FR_30', subj:'FR', day:8, level:1, type:'Fonction CC', comp:'FR_C2', time:5, prompt:'Dans « Dès le lever du soleil, la caravane quitte le campement », quelle est la fonction précise du groupe « Dès le lever du soleil » ? (CCT, CCL ou CCM)', answer:'CCT', accept:['cct','complément circonstanciel de temps','complement circonstanciel de temps'], solution:'Ce groupe répond à la question « Quand ? », il est déplaçable et supprimable : c\'est un Complément Circonstanciel de Temps (CCT).', trap:'Ne confonds pas CCT (Quand ?) et CCL (Où ?).' },
      { id:'FR_31', subj:'FR', day:8, level:2, type:'Fonction CC', comp:'FR_C2', time:6, prompt:'Dans « Le marin répare sa voile avec une grosse aiguille », le groupe « avec une grosse aiguille » est-il un CC de manière ou un CC de moyen ?', answer:'CC de moyen', accept:['cc de moyen','moyen','complément circonstanciel de moyen','complement circonstanciel de moyen'], solution:'Il répond à la question « Avec quoi / au moyen de quel objet ? » : c\'est un CC de moyen (l\'aiguille est un instrument concret).', trap:'« Avec courage » est un CC de manière (abstrait), mais « avec une aiguille / avec un marteau » est un CC de moyen.' },
      { id:'FR_32', subj:'FR', day:8, level:2, type:'Fonction CC', comp:'FR_C2', time:7, prompt:'Dans « Les explorateurs tremblaient de froid », quelle circonstance exprime le groupe « de froid » : lieu, temps ou cause ?', answer:'cause', accept:['cause','cc de cause','complément circonstanciel de cause'], solution:'Ils tremblaient « à cause du froid / pourquoi ? » : c\'est un complément circonstanciel de cause.', trap:'Toujours interroger le sens du groupe par rapport au verbe.' },
      { id:'FR_33', subj:'FR', day:8, level:3, type:'Distinction', comp:'FR_C2', time:8, prompt:'Dans « Marco Polo se rendit en Asie », peut-on supprimer « en Asie » sans rendre la phrase incorrecte ou changer complètement le sens du verbe « se rendre » ? (oui ou non)', answer:'non', accept:['non'], solution:'Avec un verbe de mouvement comme « aller » ou « se rendre », le complément de lieu est essentiel à la construction du verbe : on ne peut pas le supprimer.', trap:'Tous les compléments indiquant un lieu ne sont pas supprimables !' },

      // Jour 9 (4 ex)
      { id:'FR_34', subj:'FR', day:9, level:1, type:'Phrase complexe', comp:'FR_C2', time:5, prompt:'Combien y a-t-il de propositions dans la phrase : « Le vent souffle, les vagues grossissent et le navire tangue » ? (Réponds par un chiffre)', answer:'3', accept:['3','trois'], solution:'Il y a 3 verbes conjugués (souffle, grossissent, tangue), donc il y a 3 propositions.', trap:'Règle d\'or : 1 verbe conjugué = 1 proposition.' },
      { id:'FR_35', subj:'FR', day:9, level:2, type:'Reliage', comp:'FR_C2', time:6, prompt:'Dans « L’orage éclate : les randonneurs s’abritent sous la tente », les deux propositions sont-elles « juxtaposées », « coordonnées » ou « subordonnées » ?', answer:'juxtaposées', accept:['juxtaposées','juxtaposees','juxtaposition'], solution:'Les deux propositions sont séparées par un signe de ponctuation (les deux-points « : ») sans mot de liaison : elles sont juxtaposées.', trap:'La virgule, le point-virgule et les deux-points marquent la juxtaposition.' },
      { id:'FR_36', subj:'FR', day:9, level:2, type:'Reliage', comp:'FR_C2', time:7, prompt:'Dans « Le navigateur consulte sa boussole car le brouillard cache la côte », quelle est la classe grammaticale du mot « car » ?', answer:'conjonction de coordination', accept:['conjonction de coordination','conjonction'], solution:'« Car » fait partie de la liste « mais, ou, et, donc, or, ni, car » : c\'est une conjonction de coordination.', trap:'Ne confonds pas « car » (conjonction de coordination) et « parce que » (locution conjonctive de subordination).' },
      { id:'FR_37', subj:'FR', day:9, level:3, type:'Subordination', comp:'FR_C2', time:8, prompt:'Dans « Le guide qui connaît la montagne ouvre la marche », recopie exactement la proposition subordonnée relative.', answer:'qui connaît la montagne', accept:['qui connaît la montagne','qui connait la montagne'], solution:'La proposition subordonnée relative est introduite par le pronom relatif « qui » et complète le nom antécédent « Le guide » : « qui connaît la montagne ».', trap:'Ne prends pas le verbe « ouvre » qui est le verbe de la proposition principale (« Le guide ouvre la marche »).' },

      // Jour 10 (4 ex)
      { id:'FR_38', subj:'FR', day:10, level:1, type:'Lexique', comp:'FR_C4', time:5, prompt:'Dans « Ce navigateur a dévoré tous les récits d’exploration de la bibliothèque », le verbe « a dévoré » est-il employé au sens « propre » ou au sens « figuré » ?', answer:'figuré', accept:['figuré','figure','sens figuré'], solution:'On ne mange pas réellement des livres : « dévorer un livre » signifie le lire avec passion, c\'est le sens figuré.', trap:'Le sens propre est le sens premier, concret (« Le lion dévore sa proie »).' },
      { id:'FR_39', subj:'FR', day:10, level:2, type:'Figures de style', comp:'FR_C4', time:6, prompt:'Quelle figure de style reconnais-tu dans : « La cascade bondissait telle un ruban d’argent » ? (comparaison ou métaphore)', answer:'comparaison', accept:['comparaison','une comparaison'], solution:'Le rapprochement entre « la cascade » et « un ruban d\'argent » utilise l\'outil comparatif « telle » : c\'est une comparaison.', trap:'Repère bien les outils comparatifs : comme, tel, semblable à, pareil à, ressembler à.' },
      { id:'FR_40', subj:'FR', day:10, level:2, type:'Figures de style', comp:'FR_C4', time:7, prompt:'Quelle figure de style reconnais-tu dans : « Une forêt de mâts remplissait le port » ? (comparaison ou métaphore)', answer:'métaphore', accept:['métaphore','metaphore','une métaphore'], solution:'Les mâts nombreux des bateaux sont rapprochés d\'une « forêt » directement, sans aucun outil de comparaison : c\'est une métaphore.', trap:'Absence d\'outil de comparaison = métaphore.' },
      { id:'FR_41', subj:'FR', day:10, level:3, type:'Lexique', comp:'FR_C4', time:8, prompt:'Les mots « dune, oasis, aridité, mirage, sable, erg » forment le champ lexical de quel milieu naturel ?', answer:'désert', accept:['désert','le désert','desert','du désert'], solution:'Tous ces noms se rapportent au thème du désert : ils constituent le champ lexical du désert.', trap:'Ne confonds pas champ lexical (mots d\'un même thème) et famille de mots (mots partageant le même radical).' },

      // Jour 11 (4 ex)
      { id:'FR_42', subj:'FR', day:11, level:1, type:'Récit', comp:'FR_C5', time:5, prompt:'Comment appelle-t-on l’étape du schéma narratif qui vient bouleverser le calme de la situation initiale (souvent introduite par « Soudain » ou « Un jour ») ?', answer:'élément perturbateur', accept:['élément perturbateur','element perturbateur','l\'élément perturbateur','élément déclencheur'], solution:'C\'est l\'élément perturbateur (ou déclencheur) qui lance l\'action et les péripéties.', trap:'Ne pas confondre avec le dénouement (qui résout le problème à la fin).' },
      { id:'FR_43', subj:'FR', day:11, level:2, type:'Cohérence', comp:'FR_C5', time:6, prompt:'Dans « Thabo observa le léopard. Le félin se cachait dans les branches », quel procédé est utilisé avec « Le félin » pour éviter de répéter « le léopard » : « pronom » ou « substitut lexical » ?', answer:'substitut lexical', accept:['substitut lexical','reprise nominale','reprise lexicale'], solution:'Remplacer un nom par un synonyme ou un terme générique (« Le félin ») est une reprise nominale / un substitut lexical.', trap:'Un substitut pronominal utiliserait un pronom (« Il se cachait »).' },
      { id:'FR_44', subj:'FR', day:11, level:2, type:'Orthographe', comp:'FR_C3', time:7, prompt:'Conjugue le verbe « lancer » à la 1re personne du pluriel (nous) à l’imparfait.', answer:'lancions', accept:['lancions','nous lancions'], solution:'Devant la voyelle i, la lettre c se prononce déjà [s] : on n\'ajoute PAS de cédille → nous lancions.', trap:'Piège classique : mettre une cédille devant i ou e (la cédille ne se met que devant a, o, u : il lançait, nous lançons).' },
      { id:'FR_45', subj:'FR', day:11, level:3, type:'Orthographe', comp:'FR_C3', time:8, prompt:'Conjugue le verbe « plonger » à la 3e personne du singulier (il) au passé simple.', answer:'plongea', accept:['plongea','il plongea'], solution:'Devant la terminaison -a du passé simple, il faut ajouter un e après le g pour conserver le son [ʒ] : il plongea.', trap:'Écrire « il plonga » se prononcerait [plõga].' },

      // Jour 12 (4 ex)
      { id:'FR_46', subj:'FR', day:12, level:1, type:'Homophones', comp:'FR_C3', time:5, prompt:'Complète par « a » ou « à » : « Le voyageur ___ dressé sa tente ___ l’abri du vent. » (Écris les deux mots séparés par un espace).', answer:'a à', accept:['a à','a, à'], solution:'Premier : auxiliaire avoir (« avait dressé ») → a sans accent. Second : préposition → à avec accent grave.', trap:'Fais toujours le test de remplacement par « avait ».' },
      { id:'FR_47', subj:'FR', day:12, level:2, type:'Homophones', comp:'FR_C3', time:6, prompt:'Complète par « ce » ou « se » : « ___ matin, le soleil ___ lève derrière les collines. » (Écris les deux mots séparés par un espace).', answer:'Ce se', accept:['ce se','Ce, se'], solution:'Devant le nom « matin », c\'est le déterminant démonstratif « Ce ». Devant le verbe pronominal « se lève », c\'est le pronom réfléchi « se ».', trap:'Devant un verbe, c\'est toujours « se » (ou « s\' »).' },
      { id:'FR_48', subj:'FR', day:12, level:2, type:'Terminaisons [é]', comp:'FR_C3', time:7, prompt:'Complète la terminaison du verbe : « Les marins ont hiss___ la grand-voile pour profit___ du vent. » (Écris les deux verbes complets séparés par un espace).', answer:'hissé profiter', accept:['hissé profiter'], solution:'« ont mordu » → participe passé « hissé » ; « pour mordre » (après une préposition) → infinitif « profiter ».', trap:'Après une préposition (à, de, pour, sans, par), le verbe qui suit est TOUJOURS à l\'infinitif !' },
      { id:'FR_49', subj:'FR', day:12, level:3, type:'Chasse aux fautes', comp:'FR_C3', time:8, prompt:'Corrige le mot mal orthographié dans cette phrase : « Les chevals galopaient librement dans la plaine. » (Écris uniquement le mot corrigé).', answer:'chevaux', accept:['chevaux','les chevaux'], solution:'Les noms en -al font leur pluriel en -aux (sauf bal, carnaval, chacal, festival, récital, régal) : des chevaux.', trap:'Bien mémoriser la règle des noms en -al → -aux.' },

      // Jour 13 (5 ex)
      { id:'FR_50', subj:'FR', day:13, level:1, type:'Synthèse', comp:'FR_C1', time:5, prompt:'Dans « Nous avons admiré ces magnifiques paysages », quelle est la classe grammaticale de « magnifiques » ?', answer:'adjectif qualificatif', accept:['adjectif qualificatif','adjectif'], solution:'« Magnifiques » s\'accorde avec le nom « paysages » qu\'il qualifie : c\'est un adjectif qualificatif.', trap:'Ne confonds pas sa nature (adjectif qualificatif) et sa fonction (épithète du nom paysages).' },
      { id:'FR_51', subj:'FR', day:13, level:2, type:'Synthèse', comp:'FR_C2', time:6, prompt:'Dans « L’exploratrice raconte son voyage aux élèves », quelle est la fonction de « son voyage » ? (COD ou COI)', answer:'COD', accept:['cod','complément d\'objet direct'], solution:'Elle raconte quoi ? → « son voyage » (COD). « aux élèves » (à qui ?) est le COI / COS.', trap:'Poser la question « quoi ? » après un verbe d\'action donne le COD.' },
      { id:'FR_52', subj:'FR', day:13, level:2, type:'Synthèse', comp:'FR_C3', time:6, prompt:'Conjugue le verbe « pouvoir » à la 3e personne du singulier (il) au passé simple.', answer:'put', accept:['put','il put'], solution:'Le verbe « pouvoir » a un passé simple en -us, -us, -ut, -ûmes, -ûtes, -urent : il put.', trap:'Pas d\'accent circonflexe à la 3e personne du singulier du passé simple de l\'indicatif (il put, il sut, il dut).' },
      { id:'FR_53', subj:'FR', day:13, level:3, type:'Synthèse', comp:'FR_C3', time:7, prompt:'Conjugue le verbe « voir » à la 3e personne du pluriel (elles) au passé simple.', answer:'virent', accept:['virent','elles virent'], solution:'Le verbe « voir » fait au passé simple : je vis, tu vis, il vit, nous vîmes, vous vîtes, elles virent.', trap:'Ne pas confondre « elles virent » (voir) et « elles vinrent » (venir).' },
      { id:'FR_54', subj:'FR', day:13, level:3, type:'Synthèse', comp:'FR_C4', time:7, prompt:'Dans « Les étoiles veillaient sur les voyageurs endormis », attribuer une action humaine (« veillaient ») aux étoiles est une figure de style appelée une ... ?', answer:'personnification', accept:['personnification','une personnification','métaphore'], solution:'Attribuer des comportements ou des sentiments humains à un élément de la nature ou à un objet est une personnification (ou métaphore humanisante).', trap:'Repère le radical « personne » dans personnification.' },

      // Jour 14 - Contrôle Final (6 ex)
      { id:'FR_55', subj:'FR', day:14, level:1, type:'Contrôle J14', comp:'FR_C1', time:5, prompt:'[Contrôle J14] Dans « Ils marchèrent longtemps sans parler », quelle est la classe grammaticale du mot « sans » ?', answer:'préposition', accept:['préposition','preposition','une préposition'], solution:'« Sans » est une préposition introduisant ici l\'infinitif « parler ».', trap:'« Longtemps » est un adverbe, mais « sans » est une préposition.' },
      { id:'FR_56', subj:'FR', day:14, level:2, type:'Contrôle J14', comp:'FR_C2', time:6, prompt:'[Contrôle J14] Dans « Après trois heures de marche, les randonneurs semblaient épuisés », quelle est la fonction de « épuisés » ?', answer:'attribut du sujet', accept:['attribut du sujet','attribut'], solution:'« Sembler » est un verbe d\'état : l\'adjectif « épuisés » est donc attribut du sujet « les randonneurs ».', trap:'Toujours vérifier la nature du verbe (verbe d\'état → attribut du sujet).' },
      { id:'FR_57', subj:'FR', day:14, level:2, type:'Contrôle J14', comp:'FR_C3', time:6, prompt:'[Contrôle J14] Conjugue le verbe « commencer » à la 3e personne du singulier (il) au passé simple.', answer:'commença', accept:['commença','il commença'], solution:'Devant la terminaison -a du passé simple, le verbe en -cer prend une cédille pour garder le son [s] : il commença.', trap:'Ne jamais oublier la cédille sous le c devant a, o, u.' },
      { id:'FR_58', subj:'FR', day:14, level:2, type:'Contrôle J14', comp:'FR_C2', time:6, prompt:'[Contrôle J14] Dans « Près de la cascade, l’air frais revigore les marcheurs », quelle est la fonction du groupe « Près de la cascade » ? (CCT, CCL ou COD)', answer:'CCL', accept:['ccl','complément circonstanciel de lieu','complement circonstanciel de lieu'], solution:'Il répond à la question « Où ? », est déplaçable et supprimable : c\'est un Complément Circonstanciel de Lieu (CCL).', trap:'Bien distinguer le CCL en tête de phrase du sujet (« l\'air frais »).' },
      { id:'FR_59', subj:'FR', day:14, level:3, type:'Contrôle J14', comp:'FR_C3', time:7, prompt:'[Contrôle J14] Accorde correctement le verbe au présent : « C’est moi qui (porter) la boussole aujourd’hui. »', answer:'porte', accept:['porte'], solution:'Le pronom relatif « qui » a pour antécédent « moi » (1re personne du singulier) → qui porte.', trap:'Avec « C\'est moi qui... », on accorde à la 1re personne du singulier (je porte).' },
      { id:'FR_60', subj:'FR', day:14, level:3, type:'Contrôle J14', comp:'FR_C4', time:8, prompt:'[Contrôle J14] Dans « Le fleuve rugissait comme un lion en colère », quelle figure de style met en valeur la violence de la nature ?', answer:'comparaison', accept:['comparaison','une comparaison'], solution:'Le fleuve est comparé à « un lion en colère » grâce à l\'outil comparatif « comme » : c\'est une comparaison.', trap:'Présence de « comme » = comparaison.' },

      /* ------------------- MATHÉMATIQUES : 60 EXERCICES ORIGINAUX ------------------- */
      // Jour 1 (4 ex)
      { id:'MA_01', subj:'MA', day:1, level:1, type:'Calcul', comp:'MA_C1', time:4, prompt:'Calcule en respectant les priorités opératoires : A = 18 - 3 × 4.', answer:'6', accept:['6'], solution:'La multiplication est prioritaire : 3 × 4 = 12, puis A = 18 - 12 = 6.', trap:'Erreur classique : calculer 18 - 3 = 15 puis 15 × 4 = 60 (faux !).' },
      { id:'MA_02', subj:'MA', day:1, level:2, type:'Relatifs', comp:'MA_C2', time:5, prompt:'Quel est le plus petit des deux nombres relatifs suivants : -7 ou -2 ?', answer:'-7', accept:['-7'], solution:'Parmi deux nombres négatifs, le plus petit est celui qui a la plus grande distance à zéro : -7 < -2.', trap:'Ne pas se laisser piéger par 7 > 2 : sur la droite graduée, -7 est situé à gauche de -2.' },
      { id:'MA_03', subj:'MA', day:1, level:2, type:'Fractions', comp:'MA_C3', time:6, prompt:'Simplifie au maximum la fraction 15/20 (écris sous la forme a/b).', answer:'3/4', accept:['3/4'], solution:'15 et 20 sont tous deux divisibles par 5 : (15 ÷ 5) / (20 ÷ 5) = 3/4.', trap:'Diviser numérateur et dénominateur par le même diviseur commun (ici 5).' },
      { id:'MA_04', subj:'MA', day:1, level:3, type:'Géométrie', comp:'MA_C5', time:7, prompt:'Dans un triangle ABC, on sait que Â = 40° et B̂ = 80°. Quelle est la mesure (en degrés) de l’angle Ĉ ? (Écris uniquement le nombre).', answer:'60', accept:['60','60°'], solution:'La somme des angles d\'un triangle vaut 180° : Ĉ = 180° - (40° + 80°) = 180° - 120° = 60°.', trap:'Toujours soustraire de 180°.' },

      // Jour 2 (4 ex)
      { id:'MA_05', subj:'MA', day:2, level:1, type:'Priorités', comp:'MA_C1', time:4, prompt:'Calcule : B = 30 - 12 + 5.', answer:'23', accept:['23'], solution:'Quand il n\'y a que des additions et des soustractions, on calcule de gauche à droite : 30 - 12 = 18, puis 18 + 5 = 23.', trap:'Piège très fréquent : faire 12 + 5 = 17 puis 30 - 17 = 13 (faux !).' },
      { id:'MA_06', subj:'MA', day:2, level:2, type:'Priorités', comp:'MA_C1', time:5, prompt:'Calcule : C = 50 - (8 + 2 × 6).', answer:'30', accept:['30'], solution:'Dans la parenthèse, la multiplication est prioritaire : 2 × 6 = 12, puis 8 + 12 = 20, et enfin C = 50 - 20 = 30.', trap:'Même à l\'intérieur d\'une parenthèse, la multiplication reste prioritaire sur l\'addition !' },
      { id:'MA_07', subj:'MA', day:2, level:2, type:'Priorités', comp:'MA_C1', time:6, prompt:'Calcule le quotient : D = (24 + 16) / (13 - 5).', answer:'5', accept:['5'], solution:'Le trait de fraction joue le rôle de parenthèses : Numérateur = 24 + 16 = 40 ; Dénominateur = 13 - 5 = 8 ; D = 40 ÷ 8 = 5.', trap:'Calculer séparément le numérateur entier et le dénominateur entier avant de diviser.' },
      { id:'MA_08', subj:'MA', day:2, level:3, type:'Problème', comp:'MA_C1', time:8, prompt:'Thabo achète 3 cahiers à 25 Rands l’unité et 2 stylos à 10 Rands l’unité. Il paie avec un billet de 200 Rands. Combien lui rend-on (en Rands) ?', answer:'105', accept:['105','105 rands'], solution:'Expression : 200 - (3 × 25 + 2 × 10) = 200 - (75 + 20) = 200 - 95 = 105 Rands.', trap:'Bien regrouper le total des achats entre parenthèses avant de soustraire de 200.' },

      // Jour 3 (4 ex)
      { id:'MA_09', subj:'MA', day:3, level:1, type:'Relatifs', comp:'MA_C2', time:4, prompt:'Quel est l’opposé du nombre relatif -14,5 ?', answer:'14,5', accept:['14,5','+14,5','14.5','+14.5'], solution:'Deux nombres opposés ont la même distance à zéro mais des signes contraires : l\'opposé de -14,5 est +14,5 (ou 14,5).', trap:'La distance à zéro est toujours positive, et l\'opposé change le signe.' },
      { id:'MA_10', subj:'MA', day:3, level:2, type:'Relatifs', comp:'MA_C2', time:5, prompt:'Compare les nombres -4,8 et -4,25 en répondant uniquement par le symbole < ou > (dans l’ordre : -4,8 ___ -4,25).', answer:'<', accept:['<'], solution:'4,8 > 4,25 donc pour les nombres négatifs l\'ordre est inversé : -4,8 < -4,25.', trap:'Ne pas comparer 8 et 25 : 4,8 = 4,80, et comme 4,80 > 4,25, on a -4,80 < -4,25.' },
      { id:'MA_11', subj:'MA', day:3, level:2, type:'Droite graduée', comp:'MA_C2', time:6, prompt:'Sur une droite graduée, le point A a pour abscisse -3 et le point B a pour abscisse +5. Quelle est la distance entre A et B ?', answer:'8', accept:['8'], solution:'Pour aller de -3 à 0 il y a 3 unités, et de 0 à +5 il y a 5 unités : 3 + 5 = 8 unités.', trap:'Une distance est toujours un nombre positif !' },
      { id:'MA_12', subj:'MA', day:3, level:3, type:'Relatifs', comp:'MA_C2', time:7, prompt:'Quel est l’abscisse du milieu M du segment [AB] si A(-6) et B(+2) ?', answer:'-2', accept:['-2'], solution:'La distance entre -6 et +2 est 8 unités (la moitié est 4). En avançant de 4 unités depuis -6 (ou en reculant de 4 depuis +2), on arrive à -2.', trap:'On peut aussi calculer la moyenne des abscisses : (-6 + 2) ÷ 2 = -4 ÷ 2 = -2.' },

      // Jour 4 (4 ex)
      { id:'MA_13', subj:'MA', day:4, level:1, type:'Symétrie', comp:'MA_C4', time:4, prompt:'Si le point M’ est le symétrique du point M par rapport au point O, que représente le point O pour le segment [MM’] ? (Réponds par un mot : « milieu » ou « extrémité »).', answer:'milieu', accept:['milieu','le milieu'], solution:'Par définition de la symétrie centrale, le centre O est le milieu du segment [MM\'].', trap:'C\'est la propriété fondamentale à citer dans toutes les démonstrations de 5e.' },
      { id:'MA_14', subj:'MA', day:4, level:2, type:'Symétrie', comp:'MA_C4', time:5, prompt:'Le segment [AB] mesure 7,4 cm. Son symétrique par rapport à un point O est le segment [A’B’]. Quelle est la longueur (en cm) du segment [A’B’] ?', answer:'7,4', accept:['7,4','7.4','7,4 cm'], solution:'La symétrie centrale conserve les longueurs : A\'B\' = AB = 7,4 cm.', trap:'Ne jamais multiplier ou diviser par 2 : la figure symétrique a exactement les mêmes dimensions !' },
      { id:'MA_15', subj:'MA', day:4, level:2, type:'Symétrie', comp:'MA_C4', time:6, prompt:'Soit une droite (d) et un point O n’appartenant pas à (d). La droite (d’) est la symétrique de (d) par rapport à O. Que peut-on dire des droites (d) et (d’) ? (Réponds par : « parallèles » ou « perpendiculaires »).', answer:'parallèles', accept:['parallèles','paralleles','elles sont parallèles'], solution:'Propriété du cours : le symétrique d\'une droite par rapport à un point est une droite qui lui est parallèle.', trap:'Retenir cette propriété clé pour prouver que deux droites sont parallèles.' },
      { id:'MA_16', subj:'MA', day:4, level:3, type:'Symétrie', comp:'MA_C4', time:8, prompt:'Un triangle ABC a une aire de 15 cm² et un angle Â de 52°. Son symétrique par rapport à O est A’B’C’. Quelle est la somme de la valeur de l’aire de A’B’C’ (en cm²) et de la mesure de l’angle Â’ (en degrés) ? (Calcul : 15 + 52)', answer:'67', accept:['67'], solution:'La symétrie centrale conserve les aires (Aire = 15 cm²) et les mesures d\'angles (Â\' = 52°). On a bien 15 + 52 = 67.', trap:'Toutes les grandeurs géométriques (longueurs, angles, périmètres, aires) sont conservées.' },

      // Jour 5 (4 ex)
      { id:'MA_17', subj:'MA', day:5, level:1, type:'Fractions', comp:'MA_C3', time:4, prompt:'Complète l’égalité de fractions : 3/5 = ?/35 (écris uniquement le numérateur manquant).', answer:'21', accept:['21'], solution:'Pour passer de 5 à 35 au dénominateur, on multiplie par 7 (5 × 7 = 35). On multiplie donc le numérateur par 7 : 3 × 7 = 21.', trap:'Multiplier le numérateur et le dénominateur par le MÊME nombre.' },
      { id:'MA_18', subj:'MA', day:5, level:2, type:'Fractions', comp:'MA_C3', time:5, prompt:'Compare les fractions 7/8 et 9/7 sans même les mettre au même dénominateur : laquelle est la plus grande ? (Écris 7/8 ou 9/7).', answer:'9/7', accept:['9/7'], solution:'7/8 < 1 (car 7 < 8) alors que 9/7 > 1 (car 9 > 7). Donc 9/7 > 7/8 !', trap:'Astuce gain de temps : toujours regarder d\'abord si l\'une des fractions est inférieure à 1 et l\'autre supérieure à 1.' },
      { id:'MA_19', subj:'MA', day:5, level:2, type:'Fractions', comp:'MA_C3', time:6, prompt:'Parmi 5/6 et 19/24, quelle est la fraction la plus grande ? (Écris 5/6 ou 19/24).', answer:'5/6', accept:['5/6'], solution:'On met 5/6 sur le dénominateur 24 : 5/6 = (5 × 4)/(6 × 4) = 20/24. Or 20/24 > 19/24, donc 5/6 > 19/24.', trap:'Ne pas croire que 19/24 est plus grand juste parce que 19 et 24 sont de plus grands nombres.' },
      { id:'MA_20', subj:'MA', day:5, level:3, type:'Fractions', comp:'MA_C3', time:8, prompt:'Rend irréductible (simplifie au maximum) la fraction 42/56 (écris sous la forme a/b).', answer:'3/4', accept:['3/4'], solution:'42 = 14 × 3 et 56 = 14 × 4 (ou en divisant par 7 puis par 2) : 42/56 = 6/8 = 3/4.', trap:'Vérifie toujours si la fraction obtenue peut encore être simplifiée (6/8 se simplifie encore par 2).' },

      // Jour 6 (4 ex)
      { id:'MA_21', subj:'MA', day:6, level:1, type:'Calcul mental', comp:'MA_C1', time:4, prompt:'Calcul mental rapide : 7 + 8 × 5 = ?', answer:'47', accept:['47'], solution:'8 × 5 = 40, puis 7 + 40 = 47.', trap:'Priorité à la multiplication !' },
      { id:'MA_22', subj:'MA', day:6, level:2, type:'Fractions', comp:'MA_C3', time:5, prompt:'Prendre les 2/3 de 27 Rands, cela représente combien de Rands ?', answer:'18', accept:['18','18 rands'], solution:'(2/3) × 27 = (27 ÷ 3) × 2 = 9 × 2 = 18 Rands.', trap:'Pour prendre une fraction d\'une quantité, on divise par le dénominateur puis on multiplie par le numérateur.' },
      { id:'MA_23', subj:'MA', day:6, level:2, type:'Symétrie', comp:'MA_C4', time:6, prompt:'Parmi les lettres majuscules suivantes : « A, N, E, T », laquelle possède un centre de symétrie ?', answer:'N', accept:['N','la lettre N'], solution:'En faisant tourner la lettre N d\'un demi-tour (180°), elle se superpose exactement à elle-même : elle possède un centre de symétrie (comme S, Z, H, I, O, X).', trap:'A, E et T ont un axe de symétrie (pliage), mais pas de centre de symétrie (demi-tour) !' },
      { id:'MA_24', subj:'MA', day:6, level:3, type:'Problème', comp:'MA_C1', time:7, prompt:'En ajoutant le double de 9 et le quotient de 45 par 5, quel résultat obtient-on ?', answer:'27', accept:['27'], solution:'Le double de 9 est 2 × 9 = 18. Le quotient de 45 par 5 est 45 ÷ 5 = 9. La somme vaut 18 + 9 = 27.', trap:'Bien traduire le vocabulaire : somme (+), différence (-), produit (×), quotient (÷).' },

      // Jour 7 - Évaluation Intermédiaire (5 ex)
      { id:'MA_25', subj:'MA', day:7, level:1, type:'Éval J7', comp:'MA_C1', time:5, prompt:'[Éval J7] Calcule : E = 40 - 6 × (9 - 4).', answer:'10', accept:['10'], solution:'Parenthèse d\'abord : 9 - 4 = 5. Puis multiplication : 6 × 5 = 30. Enfin : 40 - 30 = 10.', trap:'Ne jamais faire 40 - 6 au début.' },
      { id:'MA_26', subj:'MA', day:7, level:2, type:'Éval J7', comp:'MA_C2', time:5, prompt:'[Éval J7] Range dans l’ordre croissant (du plus petit au plus grand, séparés par des espaces) : -2 ; -9 ; 0 ; -5.', answer:'-9 -5 -2 0', accept:['-9 -5 -2 0','-9 ; -5 ; -2 ; 0','-9 < -5 < -2 < 0'], solution:'Du plus petit au plus grand : -9 < -5 < -2 < 0.', trap:'Croissant = du plus petit au plus grand (-9 est le plus petit).' },
      { id:'MA_27', subj:'MA', day:7, level:2, type:'Éval J7', comp:'MA_C3', time:6, prompt:'[Éval J7] Simplifie au maximum la fraction 36/45 (sous la forme a/b).', answer:'4/5', accept:['4/5'], solution:'36 et 45 sont dans la table de 9 : (36 ÷ 9)/(45 ÷ 9) = 4/5.', trap:'Penser au critère de divisibilité par 9 (somme des chiffres = 9).' },
      { id:'MA_28', subj:'MA', day:7, level:2, type:'Éval J7', comp:'MA_C4', time:6, prompt:'[Éval J7] Si O est le milieu de [EF] et que EO = 4,5 cm, combien mesure le segment [EF] tout entier (en cm) ?', answer:'9', accept:['9','9 cm'], solution:'Puisque O est le milieu de [EF], on a EF = 2 × EO = 2 × 4,5 = 9 cm.', trap:'Ne pas confondre la demi-longueur EO et la longueur totale EF.' },
      { id:'MA_29', subj:'MA', day:7, level:3, type:'Éval J7', comp:'MA_C3', time:7, prompt:'[Éval J7] Dans une classe de 28 élèves, les 3/4 pratiquent un sport. Combien d’élèves pratiquent un sport ?', answer:'21', accept:['21','21 élèves'], solution:'(3/4) × 28 = (28 ÷ 4) × 3 = 7 × 3 = 21 élèves.', trap:'Diviser 28 par 4 (= 7) puis multiplier par 3 (= 21).' },

      // Jour 8 (4 ex)
      { id:'MA_30', subj:'MA', day:8, level:1, type:'Relatifs (+)', comp:'MA_C2', time:4, prompt:'Calcule la somme : (-8) + (-6).', answer:'-14', accept:['-14'], solution:'Deux nombres négatifs ont le même signe : on garde le signe - et on additionne les distances à zéro (8 + 6 = 14) → -14.', trap:'Ne pas confondre avec la règle des signes de la multiplication : additionner deux pertes donne une perte plus grande !' },
      { id:'MA_31', subj:'MA', day:8, level:2, type:'Relatifs (+)', comp:'MA_C2', time:5, prompt:'Calcule la somme : (-15) + (+9).', answer:'-6', accept:['-6'], solution:'Signes contraires : la plus grande distance à zéro est 15 (signe -), et on soustrait 15 - 9 = 6 → -6.', trap:'Bien regarder lequel des deux nombres a la plus grande distance à zéro pour trouver le signe du résultat.' },
      { id:'MA_32', subj:'MA', day:8, level:2, type:'Relatifs (+)', comp:'MA_C2', time:6, prompt:'Calcule la somme : (+13) + (-5) + (-13).', answer:'-5', accept:['-5'], solution:'Astuce : (+13) et (-13) sont opposés, leur somme vaut 0 ! Il reste donc directement -5.', trap:'Toujours repérer les nombres opposés dans une somme de plusieurs termes.' },
      { id:'MA_33', subj:'MA', day:8, level:3, type:'Problème Relatifs', comp:'MA_C2', time:7, prompt:'Un sous-marin se trouve à -120 m de profondeur. Il remonte de 45 m, puis redescend de 30 m. À quelle altitude/profondeur (nombre relatif en m) se trouve-t-il ?', answer:'-105', accept:['-105','-105 m'], solution:'Calcul : (-120) + (+45) + (-30) = (-75) + (-30) = -105 m.', trap:'Remonter = ajouter un nombre positif (+45) ; redescendre = ajouter un nombre négatif (-30).' },

      // Jour 9 (4 ex)
      { id:'MA_34', subj:'MA', day:9, level:1, type:'Angles Triangle', comp:'MA_C5', time:4, prompt:'Dans un triangle RST, R̂ = 90° et Ŝ = 35°. Combien mesure l’angle T̂ (en degrés) ?', answer:'55', accept:['55','55°'], solution:'T̂ = 180° - (90° + 35°) = 180° - 125° = 55° (dans un triangle rectangle, les deux angles aigus ont une somme de 90° : 90° - 35° = 55°).', trap:'Astuce triangle rectangle : les deux angles aigus sont complémentaires (somme = 90°).' },
      { id:'MA_35', subj:'MA', day:9, level:2, type:'Triangle isocèle', comp:'MA_C5', time:6, prompt:'Soit un triangle ABC isocèle en A tel que l’angle à la base B̂ mesure 65°. Combien mesure l’angle au sommet principal Â (en degrés) ?', answer:'50', accept:['50','50°'], solution:'Comme ABC est isocèle en A, les deux angles à la base sont égaux : Ĉ = B̂ = 65°. Donc Â = 180° - (65° + 65°) = 180° - 130° = 50°.', trap:'Identifier d\'abord quels sont les deux angles égaux (ceux de la base [BC]).' },
      { id:'MA_36', subj:'MA', day:9, level:2, type:'Triangle isocèle', comp:'MA_C5', time:6, prompt:'Soit un triangle DEF isocèle en D tel que l’angle au sommet principal D̂ mesure 40°. Combien mesure l’angle Ê (en degrés) ?', answer:'70', accept:['70','70°'], solution:'Les deux angles à la base Ê et F̂ sont égaux et se partagent ce qu\'il reste pour atteindre 180° : (180° - 40°) ÷ 2 = 140° ÷ 2 = 70°.', trap:'Ne pas confondre le cas où l\'on connaît un angle à la base et le cas où l\'on connaît l\'angle au sommet principal !' },
      { id:'MA_37', subj:'MA', day:9, level:3, type:'Nature d’un triangle', comp:'MA_C5', time:8, prompt:'Dans un triangle MNP, on sait que M̂ = 42° et N̂ = 48°. Quelle est la nature précise du triangle MNP ? (Réponds par : « rectangle », « isocèle » ou « équilatéral »).', answer:'rectangle', accept:['rectangle','triangle rectangle','rectangle en P'], solution:'Calculons le 3e angle : P̂ = 180° - (42° + 48°) = 180° - 90° = 90°. Comme P̂ = 90°, le triangle MNP est rectangle en P.', trap:'Toujours calculer le troisième angle avant de conclure sur la nature d\'un triangle !' },

      // Jour 10 (4 ex)
      { id:'MA_38', subj:'MA', day:10, level:1, type:'Relatifs (-)', comp:'MA_C2', time:4, prompt:'Calcule la différence : (+4) - (+11).', answer:'-7', accept:['-7'], solution:'Soustraire (+11) revient à ajouter son opposé (-11) : (+4) + (-11) = -7.', trap:'Transformer systématiquement la soustraction en addition de l\'opposé.' },
      { id:'MA_39', subj:'MA', day:10, level:2, type:'Relatifs (-)', comp:'MA_C2', time:5, prompt:'Calcule la différence : (-6) - (-15).', answer:'9', accept:['9','+9'], solution:'Soustraire (-15) revient à ajouter (+15) : (-6) + (+15) = +9.', trap:'Attention : - (-15) devient + (+15) !' },
      { id:'MA_40', subj:'MA', day:10, level:2, type:'Relatifs (×)', comp:'MA_C2', time:6, prompt:'Multiplication introduite : quel est le résultat du produit (-4) × (+6) ?', answer:'-24', accept:['-24'], solution:'Le produit d\'un nombre négatif par un nombre positif est négatif (4 fois une perte de 6) : (-4) × (+6) = -24.', trap:'Signes contraires dans une multiplication → résultat négatif.' },
      { id:'MA_41', subj:'MA', day:10, level:3, type:'Somme algébrique', comp:'MA_C2', time:8, prompt:'Calcule l’enchaînement : S = (-10) - (+5) + (-3) - (-12).', answer:'-6', accept:['-6'], solution:'On transforme tout en additions : S = (-10) + (-5) + (-3) + (+12) = (-18) + (+12) = -6.', trap:'Méthode sûre : transformer toutes les soustractions en additions avant de regrouper les positifs et les négatifs.' },

      // Jour 11 (4 ex)
      { id:'MA_42', subj:'MA', day:11, level:1, type:'Inégalité triangulaire', comp:'MA_C5', time:4, prompt:'Peut-on construire un triangle ABC tel que AB = 11 cm, BC = 4 cm et AC = 5 cm ? (Réponds par « oui » ou « non »).', answer:'non', accept:['non'], solution:'Le plus grand côté est AB = 11 cm. La somme des deux autres vaut 4 + 5 = 9 cm. Comme 11 > 9, l\'inégalité triangulaire n\'est pas vérifiée : construction impossible !', trap:'Les deux arcs de cercle de rayons 4 cm et 5 cm ne se croiseront jamais si A et B sont distants de 11 cm.' },
      { id:'MA_43', subj:'MA', day:11, level:2, type:'Inégalité triangulaire', comp:'MA_C5', time:5, prompt:'Peut-on construire un triangle (non aplati) de côtés 7 cm, 8 cm et 13 cm ? (Réponds par « oui » ou « non »).', answer:'oui', accept:['oui'], solution:'Plus grand côté : 13 cm. Somme des deux autres : 7 + 8 = 15 cm. Comme 13 < 15, le triangle est constructible.', trap:'Comparer uniquement le PLUS GRAND côté à la somme des deux plus petits.' },
      { id:'MA_44', subj:'MA', day:11, level:2, type:'Points alignés', comp:'MA_C5', time:6, prompt:'Trois points R, S, T vérifient RS = 4,2 cm, ST = 5,8 cm et RT = 10 cm. Le point S appartient-il au segment [RT] ? (oui ou non)', answer:'oui', accept:['oui'], solution:'On a RS + ST = 4,2 + 5,8 = 10 cm = RT. C\'est le cas d\'égalité de l\'inégalité triangulaire : les points R, S, T sont alignés et S appartient au segment [RT].', trap:'Quand le grand côté est exactement égal à la somme des deux autres, les trois points sont alignés.' },
      { id:'MA_45', subj:'MA', day:11, level:3, type:'Problème Triangle', comp:'MA_C5', time:8, prompt:'Un triangle isocèle a deux côtés qui mesurent 3 cm et 8 cm. Quelle est obligatoirement la longueur (en cm) de son troisième côté ?', answer:'8', accept:['8','8 cm'], solution:'Comme le triangle est isocèle, le 3e côté mesure soit 3 cm, soit 8 cm. S\'il mesurait 3 cm, on aurait 3 + 3 = 6 < 8 (impossible !). Il mesure donc obligatoirement 8 cm (car 8 < 8 + 3 = 11).', trap:'Superbe problème classique de 5e combinant triangle isocèle et inégalité triangulaire !' },

      // Jour 12 (4 ex)
      { id:'MA_46', subj:'MA', day:12, level:1, type:'Fractions (+)', comp:'MA_C3', time:4, prompt:'Calcule et donne le résultat sous forme de fraction : 2/9 + 5/9.', answer:'7/9', accept:['7/9'], solution:'Les dénominateurs sont identiques (9) : on additionne les numérateurs (2 + 5 = 7) et on garde le dénominateur 9 → 7/9.', trap:'Ne JAMAIS additionner les dénominateurs (ne pas écrire 7/18).' },
      { id:'MA_47', subj:'MA', day:12, level:2, type:'Fractions (+)', comp:'MA_C3', time:5, prompt:'Calcule : 1/4 + 5/12 et simplifie le résultat au maximum (sous la forme a/b).', answer:'2/3', accept:['2/3','8/12'], solution:'On met 1/4 au dénominateur 12 : 1/4 = 3/12. Puis 3/12 + 5/12 = 8/12 = (8 ÷ 4)/(12 ÷ 4) = 2/3.', trap:'Penser à simplifier le résultat final 8/12 par 4 pour obtenir 2/3.' },
      { id:'MA_48', subj:'MA', day:12, level:2, type:'Fractions (×)', comp:'MA_C3', time:6, prompt:'Calcule le produit : (3/5) × (4/7) (écris sous la forme a/b).', answer:'12/35', accept:['12/35'], solution:'Pour multiplier deux fractions, on multiplie les numérateurs entre eux (3 × 4 = 12) et les dénominateurs entre eux (5 × 7 = 35) → 12/35.', trap:'Ne pas chercher à mettre au même dénominateur pour une multiplication.' },
      { id:'MA_49', subj:'MA', day:12, level:3, type:'Problème Fractions', comp:'MA_C3', time:8, prompt:'Lors d’une randonnée, Lerato boit 1/3 de sa gourde le matin, puis 5/12 de sa gourde l’après-midi. Quelle fraction de sa gourde lui reste-t-il à la fin ? (Simplifie au maximum sous la forme a/b).', answer:'1/4', accept:['1/4','3/12'], solution:'Fraction bue : 1/3 + 5/12 = 4/12 + 5/12 = 9/12. Fraction restante : 1 - 9/12 = 12/12 - 9/12 = 3/12 = 1/4.', trap:'La gourde entière est représentée par le nombre 1 = 12/12.' },

      // Jour 13 (5 ex)
      { id:'MA_50', subj:'MA', day:13, level:1, type:'Synthèse', comp:'MA_C1', time:4, prompt:'Calcule : 100 - 4 × (12 + 8).', answer:'20', accept:['20'], solution:'12 + 8 = 20, puis 4 × 20 = 80, puis 100 - 80 = 20.', trap:'Priorité aux parenthèses puis à la multiplication.' },
      { id:'MA_51', subj:'MA', day:13, level:2, type:'Synthèse', comp:'MA_C2', time:5, prompt:'Calcule : (-12) - (-7) + (-4).', answer:'-9', accept:['-9'], solution:'(-12) + (+7) + (-4) = (-5) + (-4) = -9.', trap:'Bien transformer - (-7) en + (+7).' },
      { id:'MA_52', subj:'MA', day:13, level:2, type:'Synthèse', comp:'MA_C3', time:6, prompt:'Calcule en respectant les priorités : 1/2 + (3/4) × (1/2) (écris sous la forme a/b).', answer:'7/8', accept:['7/8'], solution:'La multiplication est prioritaire : (3/4) × (1/2) = 3/8. Puis 1/2 + 3/8 = 4/8 + 3/8 = 7/8.', trap:'Les priorités opératoires s\'appliquent aussi aux fractions (multiplication avant addition) !' },
      { id:'MA_53', subj:'MA', day:13, level:3, type:'Synthèse', comp:'MA_C4', time:6, prompt:'Les segments [AB] et [CD] sont symétriques par rapport à un point O. Si AB = 6 cm, que peut-on affirmer sur la longueur CD (en cm) ?', answer:'6', accept:['6','6 cm'], solution:'La symétrie centrale conserve les longueurs, donc CD = AB = 6 cm.', trap:'Citer systématiquement la propriété de conservation des longueurs.' },
      { id:'MA_54', subj:'MA', day:13, level:3, type:'Synthèse', comp:'MA_C5', time:7, prompt:'Un triangle équilatéral a trois angles égaux. Combien mesure chacun de ses angles (en degrés) ?', answer:'60', accept:['60','60°'], solution:'180° ÷ 3 = 60°.', trap:'Propriété à connaître par cœur : chaque angle d\'un triangle équilatéral mesure 60°.' },

      // Jour 14 - Contrôle Final (6 ex)
      { id:'MA_55', subj:'MA', day:14, level:1, type:'Contrôle J14', comp:'MA_C1', time:5, prompt:'[Contrôle J14] Calcule : M = 45 ÷ (14 - 5) + 3 × 7.', answer:'26', accept:['26'], solution:'14 - 5 = 9 ; puis 45 ÷ 9 = 5 et 3 × 7 = 21 ; enfin M = 5 + 21 = 26.', trap:'Effectuer la parenthèse, puis la division et la multiplication avant l\'addition finale.' },
      { id:'MA_56', subj:'MA', day:14, level:2, type:'Contrôle J14', comp:'MA_C2', time:6, prompt:'[Contrôle J14] à Johannesburg, la température minimale d’une nuit d’hiver a été de -3 °C et la maximale l’après-midi de +16 °C. Quelle est l’amplitude thermique (écart entre max et min : (+16) - (-3)) en °C ?', answer:'19', accept:['19','19°C','+19'], solution:'Écart = (+16) - (-3) = (+16) + (+3) = 19 °C.', trap:'Pour aller de -3 °C à 0 °C il y a 3 °C, plus 16 °C pour aller à +16 °C : 3 + 16 = 19 °C.' },
      { id:'MA_57', subj:'MA', day:14, level:2, type:'Contrôle J14', comp:'MA_C3', time:6, prompt:'[Contrôle J14] Calcule : 7/15 - 1/5 et donne le résultat sous forme de fraction irréductible (a/b).', answer:'4/15', accept:['4/15'], solution:'1/5 = 3/15, donc 7/15 - 3/15 = 4/15.', trap:'Mettre 1/5 sur le dénominateur 15 en multipliant par 3.' },
      { id:'MA_58', subj:'MA', day:14, level:2, type:'Contrôle J14', comp:'MA_C3', time:6, prompt:'[Contrôle J14] Calcule et simplifie au maximum : (5/6) × (3/10) (sous la forme a/b).', answer:'1/4', accept:['1/4','15/60'], solution:'(5 × 3) / (6 × 10) = 15/60 = (15 ÷ 15) / (60 ÷ 15) = 1/4.', trap:'Astuce : simplifier avant de multiplier ou diviser 15 et 60 par 15.' },
      { id:'MA_59', subj:'MA', day:14, level:3, type:'Contrôle J14', comp:'MA_C4', time:7, prompt:'[Contrôle J14] Dans un triangle ABC, O est le milieu de [BC] et A’ est le symétrique de A par rapport à O. Si l’angle ABC mesure 72°, combien mesure son angle symétrique A’CB (en degrés) ?', answer:'72', accept:['72','72°'], solution:'Par symétrie centrale de centre O (milieu de [BC]), le symétrique de B est C et le symétrique de C est B. L\'angle symétrique conserve la même mesure : 72°.', trap:'La symétrie centrale conserve les mesures d\'angles.' },
      { id:'MA_60', subj:'MA', day:14, level:3, type:'Contrôle J14', comp:'MA_C5', time:8, prompt:'[Contrôle J14] Dans un triangle IJK isocèle en I, l’angle Î mesure 36°. Combien mesure l’angle Ĵ (en degrés) ?', answer:'72', accept:['72','72°'], solution:'Comme IJK est isocèle en I, les angles Ĵ et K̂ sont égaux : Ĵ = (180° - 36°) ÷ 2 = 144° ÷ 2 = 72°.', trap:'Soustraire 36° de 180° puis diviser par 2.' },

      /* ------------------- CHIMIE : 60 EXERCICES ORIGINAUX ------------------- */
      // Jour 1 (4 ex)
      { id:'CH_01', subj:'CH', day:1, level:1, type:'États', comp:'CH_C1', time:4, prompt:'Sous quel état physique (solide, liquide ou gaz) se trouve la vapeur d’eau invisible présente dans l’air ?', answer:'gaz', accept:['gaz','gazeux','état gazeux'], solution:'La vapeur d\'eau est de l\'eau à l\'état gazeux (totalement invisible à l\'œil nu).', trap:'Ne pas confondre vapeur d\'eau (gaz invisible) et buée/brouillard (fines gouttelettes d\'eau liquide).' },
      { id:'CH_02', subj:'CH', day:1, level:2, type:'Mélanges', comp:'CH_C3', time:5, prompt:'Une boisson gazeuse dans laquelle on voit des bulles monter est-elle un mélange « homogène » ou « hétérogène » ?', answer:'hétérogène', accept:['hétérogène','heterogene'], solution:'Puisqu\'on distingue à l\'œil nu au moins deux constituants (le liquide et les bulles de gaz), c\'est un mélange hétérogène.', trap:'Un mélange hétérogène peut aussi être constitué d\'un liquide et d\'un gaz visible (bulles) !' },
      { id:'CH_03', subj:'CH', day:1, level:2, type:'Changements d’état', comp:'CH_C1', time:5, prompt:'Comment s’appelle le passage de l’état solide à l’état liquide ?', answer:'fusion', accept:['fusion','la fusion'], solution:'Le passage de l\'état solide à l\'état liquide (ex. un glaçon qui fond) s\'appelle la fusion.', trap:'Ne jamais confondre fusion (changement d\'état) et dissolution (mélange avec un solvant).' },
      { id:'CH_04', subj:'CH', day:1, level:3, type:'Modèle particulaire', comp:'CH_C2', time:6, prompt:'Dans quel état physique les particules sont-elles à la fois « très espacées (dispersées) » et « très agitées (désordonnées) » ?', answer:'gaz', accept:['gaz','gazeux','état gazeux'], solution:'L\'état gazeux est à la fois dispersé et désordonné.', trap:'Les états solide et liquide sont tous deux compacts (particules proches).' },

      // Jour 2 (4 ex)
      { id:'CH_05', subj:'CH', day:2, level:1, type:'Propriétés', comp:'CH_C1', time:4, prompt:'Un solide en poudre comme la farine ou le sable est appelé un solide « compact » ou un solide « divisé » ?', answer:'divisé', accept:['divisé','divise','solide divisé'], solution:'La farine ou le sable est constitué d\'une multitude de petits grains : c\'est un solide divisé (ou en poudre).', trap:'Bien qu\'un solide divisé prenne la forme du récipient, sa surface libre n\'est pas plane et horizontale comme celle d\'un liquide.' },
      { id:'CH_06', subj:'CH', day:2, level:2, type:'Surface libre', comp:'CH_C1', time:5, prompt:'Au repos, comment est toujours la surface libre d’un liquide : « plane et horizontale » ou « perpendiculaire aux parois du verre » ?', answer:'plane et horizontale', accept:['plane et horizontale','horizontale'], solution:'Au repos, la surface libre d\'un liquide est toujours plane et horizontale, même si le récipient est incliné.', trap:'Dans un verre penché, ne trace jamais la surface de l\'eau perpendiculairement aux bords du verre !' },
      { id:'CH_07', subj:'CH', day:2, level:2, type:'États', comp:'CH_C1', time:5, prompt:'Quel état physique ne possède NI forme propre NI volume propre ?', answer:'gaz', accept:['gaz','gazeux','l\'état gazeux'], solution:'Un gaz prend la forme et occupe tout le volume du récipient qui le contient : il n\'a ni forme propre ni volume propre.', trap:'Un liquide n\'a pas de forme propre, mais il possède un volume propre (incompressible).' },
      { id:'CH_08', subj:'CH', day:2, level:3, type:'Analyse', comp:'CH_C1', time:6, prompt:'Sous quel état physique se trouvent les gouttelettes qui forment les nuages blancs dans le ciel : « liquide » ou « gaz » ?', answer:'liquide', accept:['liquide','solide et liquide'], solution:'Un nuage est visible : il est constitué de fines gouttelettes d\'eau liquide (et parfois de cristaux de glace en haute altitude) en suspension dans l\'air.', trap:'La vapeur d\'eau (gaz) est 100 % invisible ! Dès qu\'on voit un nuage ou de la buée, c\'est de l\'eau liquide.' },

      // Jour 3 (4 ex)
      { id:'CH_09', subj:'CH', day:3, level:1, type:'Vocabulaire', comp:'CH_C1', time:4, prompt:'Comment appelle-t-on le changement d’état de l’eau liquide qui devient de la glace solide au congélateur ?', answer:'solidification', accept:['solidification','la solidification'], solution:'Le passage de l\'état liquide à l\'état solide est la solidification.', trap:'C\'est la transformation inverse de la fusion.' },
      { id:'CH_10', subj:'CH', day:3, level:2, type:'Températures', comp:'CH_C1', time:5, prompt:'À quelle température (en °C, à pression atmosphérique normale) l’eau pure bout-elle (ébullition) ? (Écris uniquement le nombre).', answer:'100', accept:['100','100°C','100 °C'], solution:'Sous pression normale, la température d\'ébullition de l\'eau pure est de 100 °C.', trap:'Pendant toute la durée de l\'ébullition de l\'eau pure, la température reste constante à 100 °C (palier).' },
      { id:'CH_11', subj:'CH', day:3, level:2, type:'Vocabulaire', comp:'CH_C1', time:5, prompt:'Lorsque la vapeur d’eau chaude de la douche touche le miroir froid, elle forme de la buée liquide. Comment s’appelle ce changement d’état (gaz → liquide) ?', answer:'liquéfaction', accept:['liquéfaction','liquefaction','la liquéfaction','condensation'], solution:'Le passage de l\'état gazeux à l\'état liquide s\'appelle la liquéfaction (ou condensation liquide).', trap:'Ne pas confondre avec la vaporisation (liquide → gaz).' },
      { id:'CH_12', subj:'CH', day:3, level:3, type:'Raisonnement', comp:'CH_C1', time:6, prompt:'À pression normale, une substance pure fond à 0 °C et bout à 100 °C. À la température de -15 °C, sous quel état physique se trouve-t-elle ?', answer:'solide', accept:['solide','état solide'], solution:'Puisque -15 °C est inférieur à sa température de fusion (0 °C), cette substance (l\'eau) est à l\'état solide.', trap:'En dessous de T_fusion = solide ; entre T_fusion et T_ébullition = liquide ; au-dessus de T_ébullition = gaz.' },

      // Jour 4 (4 ex)
      { id:'CH_13', subj:'CH', day:4, level:1, type:'Modèle particulaire', comp:'CH_C2', time:4, prompt:'Dans le modèle particulaire, quel état physique est à la fois « compact » (particules proches) et « ordonné » (particules bien alignées) ?', answer:'solide', accept:['solide','état solide'], solution:'Dans un solide cristallin, les particules sont serrées (compact) et régulièrement rangées (ordonné).', trap:'Dans un liquide, l\'état est compact mais désordonné.' },
      { id:'CH_14', subj:'CH', day:4, level:2, type:'Modèle particulaire', comp:'CH_C2', time:5, prompt:'Lorsqu’un glaçon fond pour donner de l’eau liquide, la taille des particules d’eau change-t-elle ? (oui ou non)', answer:'non', accept:['non'], solution:'Les particules sont indéformables : ni leur taille, ni leur forme, ni leur nombre ne changent lors d\'un changement d\'état !', trap:'Erreur fréquente : dessiner des particules plus grosses ou plus petites après la fusion.' },
      { id:'CH_15', subj:'CH', day:4, level:2, type:'Modèle particulaire', comp:'CH_C2', time:5, prompt:'Dans un mélange de deux substances différentes (ex. eau et sel), doit-on dessiner un seul type de particules ou deux types de particules différentes ? (Réponds par « un » ou « deux »).', answer:'deux', accept:['deux','2'], solution:'Un corps pur est modélisé par des particules toutes identiques, tandis qu\'un mélange de deux substances comporte deux sortes de particules différentes.', trap:'C\'est ainsi qu\'on distingue un corps pur d\'un mélange sur un schéma particulaire !' },
      { id:'CH_16', subj:'CH', day:4, level:3, type:'Modèle particulaire', comp:'CH_C2', time:6, prompt:'Pourquoi un liquide coule-t-il et prend-il la forme du récipient selon le modèle particulaire : parce que ses particules sont « fixes » ou parce qu’elles « glissent les unes sur les autres » ?', answer:'glissent les unes sur les autres', accept:['glissent les unes sur les autres','glissent','elles glissent'], solution:'Dans un liquide, les particules restent proches mais sont faiblement liées et glissent les unes sur les autres, ce qui permet au liquide de couler.', trap:'Dans un solide, les particules sont fortement liées et ne peuvent pas se déplacer librement.' },

      // Jour 5 (4 ex)
      { id:'CH_17', subj:'CH', day:5, level:1, type:'Séparation', comp:'CH_C3', time:4, prompt:'Lorsqu’on laisse reposer un jus d’orange avec pulpe et que la pulpe tombe lentement au fond du verre, comment s’appelle cette technique de séparation ?', answer:'décantation', accept:['décantation','decantation','la décantation'], solution:'Laisser reposer un mélange hétérogène pour que les particules solides plus denses se déposent au fond s\'appelle la décantation.', trap:'La décantation utilise uniquement le repos (gravité), sans filtre.' },
      { id:'CH_18', subj:'CH', day:5, level:2, type:'Filtration', comp:'CH_C3', time:5, prompt:'Lors d’une filtration, comment appelle-t-on le liquide limpide (homogène) que l’on recueille dans le bécher ou l’erlenmeyer sous le filtre ?', answer:'filtrat', accept:['filtrat','le filtrat'], solution:'Le liquide limpide obtenu après le passage à travers le filtre s\'appelle le filtrat (le solide retenu dans le filtre est le résidu).', trap:'Ne pas confondre « filtrat » (obtenu par filtration) et « distillat » (obtenu par distillation).' },
      { id:'CH_19', subj:'CH', day:5, level:2, type:'Mélanges', comp:'CH_C3', time:5, prompt:'Une eau minérale limpide achetée en bouteille est-elle un « corps pur » ou un « mélange homogène » ?', answer:'mélange homogène', accept:['mélange homogène','melange homogene','un mélange homogène'], solution:'L\'eau minérale contient de l\'eau et de nombreux sels minéraux dissous invisibles à l\'œil nu : c\'est un mélange homogène.', trap:'En chimie, « eau pure » ne veut pas dire « eau potable ou propre », mais « constituée uniquement de particules d\'eau ».' },
      { id:'CH_20', subj:'CH', day:5, level:3, type:'Liquides miscibles', comp:'CH_C3', time:6, prompt:'L’eau et l’huile forment deux couches distinctes après agitation : on dit que ces deux liquides sont « miscibles » ou « non miscibles » ?', answer:'non miscibles', accept:['non miscibles','immiscibles'], solution:'Deux liquides qui ne se mélangent pas et forment un mélange hétérogène sont dits non miscibles (contrairement à l\'eau et au sirop qui sont miscibles).', trap:'On emploie « soluble » pour un solide dans un liquide, et « miscible » pour deux liquides entre eux !' },

      // Jour 6 (4 ex)
      { id:'CH_21', subj:'CH', day:6, level:1, type:'Chromatographie', comp:'CH_C3', time:4, prompt:'Quelle technique permet de séparer et d’identifier les différents colorants contenus dans l’encre d’un feutre sur du papier filtre ?', answer:'chromatographie', accept:['chromatographie','la chromatographie'], solution:'La chromatographie sur papier sépare les constituants colorés d\'un mélange homogène selon leur vitesse d\'entraînement par l\'eau.', trap:'Retenir l\'orthographe : chroma- (couleur) + -graphie.' },
      { id:'CH_22', subj:'CH', day:6, level:2, type:'Chromatographie', comp:'CH_C3', time:5, prompt:'Lors d’une chromatographie, l’encre d’un feutre vert fait apparaître une tache bleue et une tache jaune. Cette encre verte est-elle un corps pur ou un mélange ?', answer:'mélange', accept:['mélange','melange','un mélange'], solution:'Puisque deux taches de couleurs différentes apparaissent, l\'encre verte contient au moins deux colorants : c\'est un mélange.', trap:'Un colorant pur ne donne qu\'une seule tache sur le chromatogramme.' },
      { id:'CH_23', subj:'CH', day:6, level:2, type:'Sécurité', comp:'CH_C3', time:5, prompt:'Au laboratoire ou à la maison, a-t-on le droit de goûter un liquide inconnu limpide pour savoir s’il s’agit d’eau salée ? (oui ou non)', answer:'non', accept:['non','jamais'], solution:'Règle absolue de sécurité en chimie : on ne goûte et on ne sent JAMAIS directement un produit chimique au laboratoire.', trap:'Un liquide parfaitement transparent et inodore peut être toxique ou corrosif.' },
      { id:'CH_24', subj:'CH', day:6, level:3, type:'Séparation', comp:'CH_C3', time:6, prompt:'Avec quel instrument du laboratoire sépare-t-on deux liquides non miscibles comme l’eau et l’huile : une « ampoule à décanter » ou un « papier filtre » ?', answer:'ampoule à décanter', accept:['ampoule à décanter','ampoule a decanter','une ampoule à décanter'], solution:'L\'ampoule à décanter (munie d\'un robinet en bas) permet de faire couler le liquide le plus dense (l\'eau) et de retenir le liquide le moins dense (l\'huile).', trap:'Un papier filtre ne sépare pas deux liquides non miscibles.' },

      // Jour 7 - Évaluation Intermédiaire (5 ex)
      { id:'CH_25', subj:'CH', day:7, level:1, type:'Éval J7', comp:'CH_C1', time:4, prompt:'[Éval J7] Comment s’appelle le passage de l’état liquide à l’état gazeux ?', answer:'vaporisation', accept:['vaporisation','la vaporisation','ébullition','évaporation'], solution:'Le passage de l\'état liquide à l\'état gazeux est la vaporisation (qui peut se faire par évaporation lente ou par ébullition).', trap:'Bien retenir le terme général : vaporisation.' },
      { id:'CH_26', subj:'CH', day:7, level:2, type:'Éval J7', comp:'CH_C2', time:5, prompt:'[Éval J7] Quel état de la matière est modélisé par des particules « proches (compact) mais désordonnées » ?', answer:'liquide', accept:['liquide','état liquide'], solution:'C\'est l\'état liquide qui est à la fois compact et désordonné.', trap:'Solide = compact et ordonné ; Gaz = dispersé et désordonné.' },
      { id:'CH_27', subj:'CH', day:7, level:2, type:'Éval J7', comp:'CH_C3', time:5, prompt:'[Éval J7] Si l’on filtre de l’eau sucrée (mélange homogène), le sucre reste-t-il bloqué dans le filtre ? (oui ou non)', answer:'non', accept:['non'], solution:'Dans une solution homogène, les particules de sucre dissoutes sont infiniment petites et traversent le filtre avec l\'eau.', trap:'La filtration ne retient que les particules solides non dissoutes (mélanges hétérogènes).' },
      { id:'CH_28', subj:'CH', day:7, level:2, type:'Éval J7', comp:'CH_C1', time:5, prompt:'[Éval J7] Lors de la fusion d’un glaçon d’eau pure à pression normale, la température reste constante à quelle valeur (en °C) ? (Écris uniquement le nombre).', answer:'0', accept:['0','0°C','0 °C'], solution:'Le palier de fusion (et de solidification) de l\'eau pure à pression normale est de 0 °C.', trap:'Pendant toute la durée où coexistent glace et eau liquide, la température stagne à 0 °C.' },
      { id:'CH_29', subj:'CH', day:7, level:3, type:'Éval J7', comp:'CH_C3', time:6, prompt:'[Éval J7] Comment appelle-t-on le dépôt solide qui reste bloqué dans le papier filtre après une filtration ?', answer:'résidu', accept:['résidu','residu','le résidu'], solution:'Le solide retenu par le filtre est le résidu, tandis que le liquide qui traverse est le filtrat.', trap:'Bien distinguer résidu (solide retenu) et filtrat (liquide recueilli).' },

      // Jour 8 (4 ex)
      { id:'CH_30', subj:'CH', day:8, level:1, type:'Dissolution', comp:'CH_C4', time:4, prompt:'Lorsqu’on dissout un morceau de sucre dans de l’eau, comment appelle-t-on le sucre : le « soluté » ou le « solvant » ?', answer:'soluté', accept:['soluté','solute','le soluté'], solution:'Le corps qui se dissout (le sucre) est le soluté ; le liquide qui dissout (l\'eau) est le solvant.', trap:'Solvant = constituant majoritaire (l\'eau) ; Soluté = substance dissoute.' },
      { id:'CH_31', subj:'CH', day:8, level:2, type:'Dissolution', comp:'CH_C4', time:5, prompt:'Comment appelle-t-on une solution dans laquelle le solvant est l’eau ?', answer:'solution aqueuse', accept:['solution aqueuse','aqueuse','une solution aqueuse'], solution:'Du latin aqua (eau), une solution dont le solvant est l\'eau est appelée une solution aqueuse.', trap:'Retenir l\'adjectif scientifique « aqueux / aqueuse ».' },
      { id:'CH_32', subj:'CH', day:8, level:2, type:'Saturation', comp:'CH_C4', time:5, prompt:'Lorsqu’on ajoute tellement de sel dans l’eau qu’il ne peut plus se dissoudre et reste au fond après agitation, on dit que la solution est ... ?', answer:'saturée', accept:['saturée','saturee','une solution saturée'], solution:'Lorsque la limite de solubilité est dépassée, le soluté en excès ne se dissout plus : la solution est saturée.', trap:'Une solution saturée avec dépôt au fond forme un mélange hétérogène.' },
      { id:'CH_33', subj:'CH', day:8, level:3, type:'Solubilité', comp:'CH_C4', time:6, prompt:'La solubilité du sel dans l’eau est d’environ 360 g/L. Quelle masse maximale de sel (en g) peut-on dissoudre dans un demi-litre (0,5 L) d’eau ?', answer:'180', accept:['180','180 g','180g'], solution:'Dans 1 L on peut dissoudre 360 g, donc dans 0,5 L on peut dissoudre la moitié : 360 ÷ 2 = 180 g.', trap:'La masse maximale dissoute est proportionnelle au volume d\'eau.' },

      // Jour 9 (4 ex)
      { id:'CH_34', subj:'CH', day:9, level:1, type:'Distillation', comp:'CH_C3', time:4, prompt:'Comment appelle-t-on le liquide quasi pur recueilli à la sortie du réfrigérant lors d’une distillation ?', answer:'distillat', accept:['distillat','le distillat'], solution:'Le liquide obtenu par distillation (vaporisation suivie de liquéfaction) s\'appelle le distillat.', trap:'Filtration → filtrat ; Distillation → distillat.' },
      { id:'CH_35', subj:'CH', day:9, level:2, type:'Distillation', comp:'CH_C3', time:5, prompt:'Quels sont les deux changements d’état successifs qui ont lieu dans un montage de distillation : « fusion puis solidification » ou « vaporisation puis liquéfaction » ?', answer:'vaporisation puis liquéfaction', accept:['vaporisation puis liquéfaction','vaporisation puis liquefaction','vaporisation et liquéfaction'], solution:'Dans le ballon chauffé, l\'eau subit une vaporisation (ébullition), puis dans le réfrigérant, la vapeur subit une liquéfaction.', trap:'Suivre le trajet de l\'eau : liquide chauffé → vapeur → liquide refroidi.' },
      { id:'CH_36', subj:'CH', day:9, level:2, type:'Marais salants', comp:'CH_C3', time:5, prompt:'Dans les marais salants, quel phénomène naturel permet de récupérer le sel solide contenu dans l’eau de mer ?', answer:'évaporation', accept:['évaporation','evaporation','l\'évaporation','vaporisation'], solution:'Sous l\'action du soleil et du vent, l\'eau s\'évapore lentement (vaporisation) et le sel cristallise.', trap:'Le sel ne s\'évapore pas, seule l\'eau passe à l\'état de vapeur.' },
      { id:'CH_37', subj:'CH', day:9, level:3, type:'Corps pur', comp:'CH_C1', time:6, prompt:'On chauffe deux liquides incolores A et B. Le liquide A bout à une température constante de 100 °C, tandis que la température de B augmente entre 102 °C et 106 °C pendant l’ébullition. Lequel est de l’eau pure : A ou B ?', answer:'A', accept:['A','le liquide A','liquide A'], solution:'Un corps pur possède un palier de changement d\'état horizontal à température constante (100 °C pour l\'eau pure) : c\'est donc le liquide A (B est un mélange comme l\'eau salée).', trap:'Seul un corps pur change d\'état à température constante !' },

      // Jour 10 (4 ex)
      { id:'CH_38', subj:'CH', day:10, level:1, type:'Air et Gaz', comp:'CH_C5', time:4, prompt:'Quel est le gaz le plus abondant dans l’air que nous respirons (environ 78 % du volume de l’air) ?', answer:'diazote', accept:['diazote','le diazote','azote'], solution:'L\'air sec est composé d\'environ 78 % de diazote et 21 % de dioxygène (plus 1 % d\'autres gaz).', trap:'Piège classique : croire que le dioxygène est majoritaire parce qu\'il est indispensable à la respiration (il ne représente que 21 %).' },
      { id:'CH_39', subj:'CH', day:10, level:2, type:'Air et Gaz', comp:'CH_C5', time:5, prompt:'Quel gaz de l’air (environ 21 %) est indispensable à la vie et aux combustions ?', answer:'dioxygène', accept:['dioxygène','dioxygene','le dioxygène','oxygène'], solution:'C\'est le dioxygène (21 % de l\'air) qui permet la respiration des êtres vivants et les combustions.', trap:'En chimie au cycle 4, utilise bien les noms « dioxygène » et « diazote ».' },
      { id:'CH_40', subj:'CH', day:10, level:2, type:'Propriétés des gaz', comp:'CH_C5', time:5, prompt:'Lorsqu’on peut réduire le volume d’un gaz en appuyant sur le piston d’une seringue bouchée, quelle propriété des gaz met-on en évidence : un gaz est « compressible » ou « incompressible » ?', answer:'compressible', accept:['compressible'], solution:'Un gaz est compressible (son volume peut diminuer) et expansible (son volume peut augmenter), contrairement aux liquides et aux solides.', trap:'Liquide = incompressible ; Gaz = compressible.' },
      { id:'CH_41', subj:'CH', day:10, level:3, type:'Masse de l’air', comp:'CH_C5', time:6, prompt:'Sachant que 1 litre d’air a une masse d’environ 1,2 g, quelle est la masse (en g) de 5 litres d’air ?', answer:'6', accept:['6','6 g','6g','6,0'], solution:'Masse = 5 × 1,2 g = 6 g.', trap:'Même s\'il est invisible, un gaz possède une masse !' },

      // Jour 11 (4 ex)
      { id:'CH_42', subj:'CH', day:11, level:1, type:'Conservation', comp:'CH_C4', time:4, prompt:'Un glaçon de 35 g fond complètement dans un verre. Quelle est la masse (en g) de l’eau liquide obtenue ?', answer:'35', accept:['35','35 g','35g'], solution:'Lors d\'un changement d\'état, la masse se conserve car le nombre de particules d\'eau ne change pas : la masse reste égale à 35 g.', trap:'Le volume change légèrement, mais la masse reste strictement identique (35 g).' },
      { id:'CH_43', subj:'CH', day:11, level:2, type:'Volume glace', comp:'CH_C4', time:5, prompt:'Lorsque l’eau liquide se solidifie en glace au congélateur, son volume « augmente », « diminue » ou « reste constant » ?', answer:'augmente', accept:['augmente','il augmente'], solution:'Contrairement à la plupart des autres substances, le volume de l\'eau augmente d\'environ 9 % lorsqu\'elle gèle (solidification).', trap:'Masse constante, mais volume qui augmente en gelant !' },
      { id:'CH_44', subj:'CH', day:11, level:2, type:'Dissolution masse', comp:'CH_C4', time:5, prompt:'On dissout 12 g de sel dans 150 g d’eau. Quelle est la masse totale (en g) de la solution d’eau salée obtenue ?', answer:'162', accept:['162','162 g','162g'], solution:'Lors d\'une dissolution, la masse totale se conserve : m_solution = m_eau + m_sel = 150 + 12 = 162 g.', trap:'Le sel devient invisible à l\'œil nu mais sa masse s\'ajoute intégralement à celle de l\'eau.' },
      { id:'CH_45', subj:'CH', day:11, level:3, type:'Raisonnement', comp:'CH_C4', time:6, prompt:'Lorsque 100 mL de glace fondent pour devenir de l’eau liquide, le volume d’eau liquide obtenu est-il « inférieur à 100 mL » ou « supérieur à 100 mL » ?', answer:'inférieur à 100 mL', accept:['inférieur à 100 ml','inferieur a 100 ml','inférieur','plus petit'], solution:'Puisque la glace occupe plus de volume que l\'eau liquide, lorsqu\'elle fond (fusion), le volume diminue (environ 91 mL).', trap:'Bien distinguer le sens du changement d\'état : solidification → volume augmente ; fusion de la glace → volume diminue.' },

      // Jour 12 (4 ex)
      { id:'CH_46', subj:'CH', day:12, level:1, type:'Mélanges', comp:'CH_C3', time:4, prompt:'L’eau boueuse est-elle un mélange « homogène » ou « hétérogène » ?', answer:'hétérogène', accept:['hétérogène','heterogene'], solution:'On distingue des particules solides de terre en suspension dans l\'eau : c\'est un mélange hétérogène.', trap:'Dès qu\'un liquide est trouble ou contient des particules visibles, il est hétérogène.' },
      { id:'CH_47', subj:'CH', day:12, level:2, type:'Protocole', comp:'CH_C3', time:5, prompt:'Pour obtenir de l’eau limpide à partir d’une eau boueuse, vaut-il mieux réaliser une « décantation suivie d’une filtration » ou l’inverse ?', answer:'décantation suivie d’une filtration', accept:['décantation suivie d\'une filtration','decantation suivie d\'une filtration','décantation puis filtration'], solution:'On réalise d\'abord une décantation pour déposer les grosses particules au fond et éviter de boucher le filtre, puis une filtration pour retenir les fines particules.', trap:'Toujours décanter AVANT de filtrer.' },
      { id:'CH_48', subj:'CH', day:12, level:2, type:'Gaz dissous', comp:'CH_C4', time:5, prompt:'Un gaz (comme le dioxygène ou le dioxyde de carbone) peut-il se dissoudre dans l’eau ? (oui ou non)', answer:'oui', accept:['oui'], solution:'Oui, les gaz sont solubles dans l\'eau : c\'est grâce au dioxygène dissous dans l\'eau que les poissons peuvent respirer !', trap:'Les solutés ne sont pas uniquement des solides : les gaz peuvent aussi être des solutés.' },
      { id:'CH_49', subj:'CH', day:12, level:3, type:'Synthèse labo', comp:'CH_C3', time:6, prompt:'On récupère le filtrat limpide d’une eau de mer filtrée, puis on le chauffe jusqu’à évaporation complète : un dépôt blanc apparaît au fond. Que prouve ce dépôt blanc : que le filtrat était un « corps pur » ou un « mélange homogène » ?', answer:'mélange homogène', accept:['mélange homogène','melange homogene','un mélange homogène'], solution:'Le dépôt blanc (sel) prouve que le filtrat limpide contenait encore des substances dissoutes : c\'était donc un mélange homogène et non de l\'eau pure.', trap:'Expérience fondamentale du programme de 5e.' },

      // Jour 13 (5 ex)
      { id:'CH_50', subj:'CH', day:13, level:1, type:'Synthèse', comp:'CH_C1', time:4, prompt:'Quel est le nom du changement d’état inverse de la vaporisation (passage de l’état gazeux à l’état liquide) ?', answer:'liquéfaction', accept:['liquéfaction','liquefaction','la liquéfaction'], solution:'Le passage de gaz à liquide est la liquéfaction.', trap:'Ne pas confondre avec la solidification (liquide → solide).' },
      { id:'CH_51', subj:'CH', day:13, level:2, type:'Synthèse', comp:'CH_C2', time:5, prompt:'Lorsqu’on comprime de l’air dans une seringue bouchée, le nombre de particules d’air à l’intérieur « augmente », « diminue » ou « reste constant » ?', answer:'reste constant', accept:['reste constant','constant','ne change pas','il reste constant'], solution:'Comme la seringue est bouchée, aucune particule ne sort ni n\'entre : le nombre de particules reste constant, c\'est seulement la distance entre elles qui diminue.', trap:'Compression = rapprochement des particules à nombre constant.' },
      { id:'CH_52', subj:'CH', day:13, level:2, type:'Synthèse', comp:'CH_C3', time:5, prompt:'Le sirop de grenadine mélangé à l’eau forme un liquide coloré uniforme : on dit que l’eau et le sirop sont deux liquides ... ?', answer:'miscibles', accept:['miscibles'], solution:'Deux liquides qui forment un mélange homogène sont dits miscibles.', trap:'Eau + sirop = miscibles ; Eau + huile = non miscibles.' },
      { id:'CH_53', subj:'CH', day:13, level:3, type:'Synthèse', comp:'CH_C4', time:6, prompt:'Dans un thé sucré chaud, quel constituant joue le rôle de solvant ?', answer:'eau', accept:['eau','l\'eau'], solution:'L\'eau est le constituant liquide majoritaire qui dissout le sucre et les arômes du thé : c\'est le solvant.', trap:'Le sucre et les substances extraites des feuilles de thé sont les solutés.' },
      { id:'CH_54', subj:'CH', day:13, level:3, type:'Synthèse', comp:'CH_C5', time:6, prompt:'Quel est le pourcentage approximatif de dioxygène dans l’air sec ? (Écris uniquement le nombre).', answer:'21', accept:['21','21%','21 %','20'], solution:'L\'air sec contient environ 21 % de dioxygène (et 78 % de diazote).', trap:'78 % diazote / 21 % dioxygène / 1 % autres gaz.' },

      // Jour 14 - Contrôle Final (6 ex)
      { id:'CH_55', subj:'CH', day:14, level:1, type:'Contrôle J14', comp:'CH_C1', time:4, prompt:'[Contrôle J14] Quel état physique possède un volume propre mais pas de forme propre (il prend la forme du récipient) ?', answer:'liquide', accept:['liquide','état liquide','l\'état liquide'], solution:'C\'est l\'état liquide (contrairement au solide qui a une forme propre, et au gaz qui n\'a ni forme propre ni volume propre).', trap:'Bien croiser les deux critères : forme propre et volume propre.' },
      { id:'CH_56', subj:'CH', day:14, level:2, type:'Contrôle J14', comp:'CH_C2', time:5, prompt:'[Contrôle J14] Comment qualifie-t-on l’état solide dans le modèle particulaire : « compact et ordonné » ou « compact et désordonné » ?', answer:'compact et ordonné', accept:['compact et ordonné','compact et ordonne','ordonné et compact'], solution:'Dans un solide, les particules sont très proches (compact) et régulièrement rangées (ordonné).', trap:'« Compact et désordonné » correspond à l\'état liquide.' },
      { id:'CH_57', subj:'CH', day:14, level:2, type:'Contrôle J14', comp:'CH_C3', time:5, prompt:'[Contrôle J14] Quelle méthode permet d’obtenir de l’eau pure à partir d’eau salée en récupérant la vapeur d’eau refroidie : la « filtration » ou la « distillation » ?', answer:'distillation', accept:['distillation','la distillation'], solution:'La distillation vaporise l\'eau puis la liquéfie dans le réfrigérant pour donner un distillat d\'eau pure.', trap:'La filtration ne sépare jamais les constituants d\'un mélange homogène.' },
      { id:'CH_58', subj:'CH', day:14, level:2, type:'Contrôle J14', comp:'CH_C4', time:5, prompt:'[Contrôle J14] On pèse un bécher contenant 200 g d’eau et une coupelle contenant 8 g de sucre. Après avoir dissous tout le sucre dans l’eau, quelle est la masse (en g) de la solution sucrée seule (sans la coupelle) ?', answer:'208', accept:['208','208 g','208g'], solution:'Par conservation de la masse au cours de la dissolution : 200 g + 8 g = 208 g.', trap:'Bien lire l\'énoncé : on demande la masse de la solution (eau + sucre).' },
      { id:'CH_59', subj:'CH', day:14, level:3, type:'Contrôle J14', comp:'CH_C4', time:6, prompt:'[Contrôle J14] La solubilité du sucre dans l’eau à 20 °C est de 2000 g/L. Si l’on verse 150 g de sucre dans 100 mL (0,1 L) d’eau et qu’on agite longuement, la solution obtenue est-elle « saturée » ou « non saturée » ?', answer:'non saturée', accept:['non saturée','non saturee'], solution:'Dans 0,1 L d\'eau, on peut dissoudre au maximum 2000 × 0,1 = 200 g de sucre. Comme 150 g < 200 g, tout le sucre se dissout : la solution est non saturée !', trap:'Calculer d\'abord la masse maximale soluble dans 0,1 L (200 g) avant de conclure.' },
      { id:'CH_60', subj:'CH', day:14, level:3, type:'Contrôle J14', comp:'CH_C5', time:6, prompt:'[Contrôle J14] Pourquoi l’air est-il considéré comme un mélange et non comme un corps pur : parce qu’il contient « plusieurs gaz différents » ou parce qu’il est « invisible » ?', answer:'plusieurs gaz différents', accept:['plusieurs gaz différents','plusieurs gaz','il contient plusieurs gaz'], solution:'L\'air contient plusieurs constituants différents (diazote, dioxygène, argon, dioxyde de carbone...) : c\'est donc un mélange gazeux homogène.', trap:'Un corps pur ne contient qu\'une seule espèce chimique.' },

      /* ------------------- PHYSIQUE : 60 EXERCICES ORIGINAUX ------------------- */
      // Jour 1 (4 ex)
      { id:'PH_01', subj:'PH', day:1, level:1, type:'Mesures', comp:'PH_C3', time:4, prompt:'Quel instrument utilise-t-on au laboratoire pour mesurer la masse d’un objet ?', answer:'balance', accept:['balance','une balance','la balance','balance électronique'], solution:'La masse se mesure à l\'aide d\'une balance.', trap:'Ne pas confondre la masse (balance) et le volume (éprouvette graduée).' },
      { id:'PH_02', subj:'PH', day:1, level:1, type:'Mesures', comp:'PH_C2', time:4, prompt:'Quel instrument de verrerie gradué est le plus précis pour mesurer le volume d’un liquide au laboratoire : un « bécher » ou une « éprouvette graduée » ?', answer:'éprouvette graduée', accept:['éprouvette graduée','eprouvette graduee','une éprouvette graduée','éprouvette'], solution:'L\'éprouvette graduée, étroite et finement graduée, est un instrument de mesure précis du volume, alors que les graduations d\'un bécher ou d\'un erlenmeyer sont purement indicatives.', trap:'Au laboratoire, on ne mesure JAMAIS un volume précis avec un bécher !' },
      { id:'PH_03', subj:'PH', day:1, level:2, type:'Sécurité', comp:'PH_C1', time:5, prompt:'Au laboratoire, de quelle matière doit être faite la blouse pour ne pas fondre au contact de la chaleur ou d’un produit chimique : « coton » ou « synthétique (polyester/nylon) » ?', answer:'coton', accept:['coton','en coton','100% coton'], solution:'La blouse de laboratoire doit être en coton (et boutonnée), car les fibres synthétiques fondent et collent à la peau en cas de brûlure.', trap:'Toujours vérifier l\'étiquette de sa blouse de chimie/physique : 100 % coton.' },
      { id:'PH_04', subj:'PH', day:1, level:3, type:'Conversions', comp:'PH_C4', time:6, prompt:'Convertis 1,5 L en millilitres (mL) (écris uniquement le nombre).', answer:'1500', accept:['1500','1 500','1500 mL'], solution:'1 L = 1000 mL, donc 1,5 L = 1,5 × 1000 = 1500 mL.', trap:'Multiplier par 1000 pour passer des litres aux millilitres.' },

      // Jour 2 (4 ex)
      { id:'PH_05', subj:'PH', day:2, level:1, type:'Verrerie', comp:'PH_C2', time:4, prompt:'Comment s’appelle la courbure formée par la surface libre de l’eau dans une éprouvette graduée ?', answer:'ménisque', accept:['ménisque','menisque','le ménisque'], solution:'La surface libre courbée du liquide sur les parois du tube s\'appelle le ménisque.', trap:'Pour lire correctement le volume, on vise toujours le BAS du ménisque.' },
      { id:'PH_06', subj:'PH', day:2, level:2, type:'Lecture d’échelle', comp:'PH_C2', time:5, prompt:'Sur une éprouvette graduée, entre la graduation 20 mL et la graduation 30 mL, on compte 5 intervalles (divisions) égaux. Quelle est la valeur (en mL) d’une seule petite division ?', answer:'2', accept:['2','2 mL','2ml'], solution:'Différence = 30 - 20 = 10 mL. On divise par les 5 intervalles : 10 ÷ 5 = 2 mL par division.', trap:'Compter le nombre d\'intervalles (espaces) entre deux nombres, et non le nombre de petits traits !' },
      { id:'PH_07', subj:'PH', day:2, level:2, type:'Lecture d’échelle', comp:'PH_C2', time:5, prompt:'Sur cette même éprouvette (1 division = 2 mL), le bas du ménisque se situe 3 petites divisions au-dessus de 40 mL. Quel est le volume de liquide (en mL) ?', answer:'46', accept:['46','46 mL','46ml'], solution:'V = 40 + 3 × 2 = 40 + 6 = 46 mL.', trap:'Erreur classique : répondre 43 mL sans avoir calculé la valeur d\'une division (qui vaut ici 2 mL et non 1 mL).' },
      { id:'PH_08', subj:'PH', day:2, level:3, type:'Erreur de mesure', comp:'PH_C2', time:6, prompt:'Si un élève regarde l’éprouvette par-dessus (de haut en bas) au lieu de placer son œil bien en face du bas du ménisque, quelle erreur commet-il : une erreur de « parallaxe » ou une erreur de « tare » ?', answer:'parallaxe', accept:['parallaxe','erreur de parallaxe'], solution:'Une mauvaise alignement de l\'œil par rapport à la graduation et au ménisque s\'appelle une erreur de parallaxe.', trap:'La tare concerne la balance, tandis que la parallaxe concerne la lecture d\'une graduation.' },

      // Jour 3 (4 ex)
      { id:'PH_09', subj:'PH', day:3, level:1, type:'Démarche scientifique', comp:'PH_C5', time:4, prompt:'Dans la démarche scientifique, comment appelle-t-on la proposition de réponse (« Je pense que... ») que l’on formule AVANT de réaliser l’expérience pour la tester ?', answer:'hypothèse', accept:['hypothèse','hypothese','une hypothèse'], solution:'Une explication provisoire que l\'on soumet au test de l\'expérience est une hypothèse.', trap:'Ne pas confondre l\'hypothèse (avant l\'expérience) et la conclusion (après l\'expérience).' },
      { id:'PH_10', subj:'PH', day:3, level:2, type:'Température', comp:'PH_C5', time:5, prompt:'Sur un thermomètre gradué de 1 °C en 1 °C, le liquide coloré se trouve 4 graduations EN DESSOUS de 0 °C. Quelle température (en °C) indique-t-il ?', answer:'-4', accept:['-4','-4°C','-4 °C'], solution:'En dessous de zéro, les températures sont négatives : 4 graduations sous 0 °C correspondent à -4 °C.', trap:'Ne pas oublier le signe moins (-) pour les températures inférieures à 0 °C.' },
      { id:'PH_11', subj:'PH', day:3, level:2, type:'Sécurité', comp:'PH_C1', time:5, prompt:'Un flacon porte un pictogramme représentant une flamme au-dessus d’un trait noir. Ce produit est-il « corrosif » ou « inflammable » ?', answer:'inflammable', accept:['inflammable'], solution:'Le pictogramme de la flamme indique un produit inflammable (qui peut prendre feu facilement).', trap:'Le pictogramme « corrosif » représente deux tubes à essai versant un liquide qui attaque une main et une plaque de métal.' },
      { id:'PH_12', subj:'PH', day:3, level:3, type:'Sécurité', comp:'PH_C1', time:6, prompt:'Pour protéger ses yeux contre les projections d’un produit portant le pictogramme « corrosif », quel équipement est obligatoire au laboratoire ?', answer:'lunettes de protection', accept:['lunettes de protection','lunettes','des lunettes','lunettes de sécurité'], solution:'Le port des lunettes de protection est obligatoire dès que l\'on manipule des produits chimiques corrosifs ou que l\'on chauffe un liquide.', trap:'Les lunettes de vue personnelles ne suffisent pas : il faut des lunettes de protection couvrantes.' },

      // Jour 4 (4 ex)
      { id:'PH_13', subj:'PH', day:4, level:1, type:'Balance', comp:'PH_C3', time:4, prompt:'Sur quel bouton de la balance électronique appuie-t-on après avoir posé le récipient vide pour remettre l’affichage à zéro ?', answer:'tare', accept:['tare','bouton tare','la tare','t'], solution:'Le bouton TARE remet la balance à zéro pour ne peser ensuite que le contenu ajouté dans le récipient.', trap:'Si on n\'utilise pas la tare, la balance affiche la masse totale (récipient + contenu).' },
      { id:'PH_14', subj:'PH', day:4, level:2, type:'Calcul masse', comp:'PH_C3', time:5, prompt:'Un bécher vide a une masse de 85 g. On y verse de l’huile sans avoir appuyé sur Tare : la balance indique alors 175 g. Quelle est la masse (en g) de l’huile seule ?', answer:'90', accept:['90','90 g','90g'], solution:'m_huile = m_totale - m_bécher = 175 - 85 = 90 g.', trap:'Toujours soustraire la masse du récipient vide si la tare n\'a pas été faite.' },
      { id:'PH_15', subj:'PH', day:4, level:2, type:'Conversions masse', comp:'PH_C4', time:5, prompt:'Convertis 2,4 kg en grammes (g) (écris uniquement le nombre).', answer:'2400', accept:['2400','2 400','2400 g'], solution:'1 kg = 1000 g, donc 2,4 kg = 2,4 × 1000 = 2400 g.', trap:'Préfixe kilo- (k) = fois 1000.' },
      { id:'PH_16', subj:'PH', day:4, level:3, type:'Conversions masse', comp:'PH_C4', time:6, prompt:'Un comprimé de médicament contient 500 mg de principe actif. Combien cela représente-t-il en grammes (g) ?', answer:'0,5', accept:['0,5','0.5','0,5 g'], solution:'1 g = 1000 mg, donc 500 mg = 500 ÷ 1000 = 0,5 g.', trap:'Préfixe milli- (m) = millième (diviser par 1000).' },

      // Jour 5 (4 ex)
      { id:'PH_17', subj:'PH', day:5, level:1, type:'Déplacement d’eau', comp:'PH_C2', time:4, prompt:'Une éprouvette contient V₁ = 40 mL d’eau. On y plonge un boulon en acier : le niveau monte à V₂ = 54 mL. Quel est le volume du boulon (en mL ou cm³) ?', answer:'14', accept:['14','14 mL','14 cm3','14 cm³'], solution:'V_boulon = V₂ - V₁ = 54 - 40 = 14 mL = 14 cm³.', trap:'Soustraire le volume initial V₁ du volume final V₂.' },
      { id:'PH_18', subj:'PH', day:5, level:2, type:'Conversions volumes', comp:'PH_C4', time:5, prompt:'À combien de centimètres cubes (cm³) est égal 1 millilitre (1 mL) ? (Écris uniquement le nombre).', answer:'1', accept:['1','1 cm3','1 cm³'], solution:'1 L = 1 dm³ = 1000 cm³ et 1 L = 1000 mL, donc 1 mL = 1 cm³ exactement !', trap:'Égalité fondamentale à connaître par cœur : 1 mL = 1 cm³.' },
      { id:'PH_19', subj:'PH', day:5, level:2, type:'Déplacement d’eau', comp:'PH_C2', time:6, prompt:'Peut-on mesurer le volume d’un morceau de sucre par déplacement d’eau dans une éprouvette remplie d’eau ? (oui ou non)', answer:'non', accept:['non'], solution:'Non, car le sucre est soluble dans l\'eau : il va se dissoudre au lieu de simplement déplacer son volume d\'eau !', trap:'La méthode par déplacement d\'eau exige que le solide coule et soit insoluble dans le liquide utilisé.' },
      { id:'PH_20', subj:'PH', day:5, level:3, type:'Déplacement d’eau', comp:'PH_C2', time:7, prompt:'Une éprouvette contient 50 mL d’eau. On y plonge 3 billes identiques : le niveau monte à 74 mL. Quel est le volume (en cm³) d’UNE SEULE bille ?', answer:'8', accept:['8','8 cm3','8 cm³','8 mL'], solution:'Volume des 3 billes = 74 - 50 = 24 mL = 24 cm³. Volume d\'une seule bille = 24 ÷ 3 = 8 cm³.', trap:'Bien diviser le volume déplacé par le nombre de billes identiques (3).' },

      // Jour 6 (4 ex)
      { id:'PH_21', subj:'PH', day:6, level:1, type:'Conversions cuisine', comp:'PH_C4', time:4, prompt:'Une recette demande 25 cL de lait. Combien cela fait-il en millilitres (mL) ?', answer:'250', accept:['250','250 mL','250ml'], solution:'1 cL = 10 mL, donc 25 cL = 250 mL (soit un quart de litre).', trap:'Dans le tableau L | dL | cL | mL, il y a un rang entre cL et mL.' },
      { id:'PH_22', subj:'PH', day:6, level:2, type:'Conversions', comp:'PH_C4', time:5, prompt:'Convertis 75 cL en litres (L) (écris le nombre décimal).', answer:'0,75', accept:['0,75','0.75','0,75 L'], solution:'1 L = 100 cL, donc 75 cL = 75 ÷ 100 = 0,75 L.', trap:'Placer le 5 dans la colonne des cL et le 7 dans celle des dL → 0,75 L.' },
      { id:'PH_23', subj:'PH', day:6, level:2, type:'Verrerie', comp:'PH_C2', time:5, prompt:'Comment s’appelle le récipient de chimie à fond plat et à col étroit (conique) qui permet d’agiter un liquide sans risque d’éclaboussure : un « erlenmeyer » ou un « verre à pied » ?', answer:'erlenmeyer', accept:['erlenmeyer','un erlenmeyer'], solution:'C\'est l\'erlenmeyer : sa forme conique à col rétréci évite les projections lorsqu\'on agite le mélange.', trap:'Le bécher est cylindrique à ouverture large, tandis que l\'erlenmeyer est conique.' },
      { id:'PH_24', subj:'PH', day:6, level:3, type:'Calcul', comp:'PH_C4', time:6, prompt:'Avec une bouteille de 1,5 L de jus de fruit, combien de verres de 150 mL peut-on remplir complètement ?', answer:'10', accept:['10','10 verres'], solution:'On convertit dans la même unité : 1,5 L = 1500 mL. Nombre de verres = 1500 ÷ 150 = 10 verres.', trap:'Toujours convertir toutes les grandeurs dans la même unité avant de diviser !' },

      // Jour 7 - Évaluation Intermédiaire (5 ex)
      { id:'PH_25', subj:'PH', day:7, level:1, type:'Éval J7', comp:'PH_C1', time:4, prompt:'[Éval J7] Quelle est l’unité légale (du Système International) de la masse : le « gramme (g) » ou le « kilogramme (kg) » ?', answer:'kilogramme', accept:['kilogramme','kg','le kilogramme','kilogramme (kg)'], solution:'L\'unité légale internationale de masse est le kilogramme (kg), même si le gramme (g) est très utilisé au laboratoire.', trap:'Attention : c\'est la seule unité de base du Système International qui comporte un préfixe (kilo) !' },
      { id:'PH_26', subj:'PH', day:7, level:2, type:'Éval J7', comp:'PH_C2', time:5, prompt:'[Éval J7] Sur une éprouvette, il y a 10 divisions entre 50 mL et 100 mL. Quelle est la valeur d’une division (en mL) ?', answer:'5', accept:['5','5 mL','5ml'], solution:'(100 - 50) ÷ 10 = 50 ÷ 10 = 5 mL par division.', trap:'Toujours calculer (Grande graduation - Petite graduation) ÷ Nombre d\'intervalles.' },
      { id:'PH_27', subj:'PH', day:7, level:2, type:'Éval J7', comp:'PH_C3', time:5, prompt:'[Éval J7] On pose une coupelle de 18 g sur la balance, on appuie sur TARE, puis on ajoute du sel jusqu’à lire 12 g. Si l’on retire la coupelle pleine et qu’on éteint puis rallume la balance sans tare, quelle masse totale (en g) affichera-t-elle si on repose la coupelle pleine ?', answer:'30', accept:['30','30 g','30g'], solution:'Masse totale = Masse de la coupelle (18 g) + Masse du sel (12 g) = 30 g.', trap:'Bien comprendre ce que fait la tare : elle masque les 18 g de la coupelle.' },
      { id:'PH_28', subj:'PH', day:7, level:2, type:'Éval J7', comp:'PH_C4', time:5, prompt:'[Éval J7] Convertis 350 mL en litres (L).', answer:'0,35', accept:['0,35','0.35','0,350','0,35 L'], solution:'350 mL = 350 ÷ 1000 = 0,35 L.', trap:'1 L = 1000 mL.' },
      { id:'PH_29', subj:'PH', day:7, level:3, type:'Éval J7', comp:'PH_C2', time:6, prompt:'[Éval J7] Un caillou de volume 22 cm³ est plongé dans une éprouvette contenant déjà 65 mL d’eau. À quelle graduation (en mL) va monter le niveau de l’eau ?', answer:'87', accept:['87','87 mL','87ml'], solution:'Comme 22 cm³ = 22 mL, le nouveau volume lu sera V₂ = V₁ + V_caillou = 65 + 22 = 87 mL.', trap:'Utiliser 1 cm³ = 1 mL puis additionner au volume initial.' },

      // Jour 8 (4 ex)
      { id:'PH_30', subj:'PH', day:8, level:1, type:'Conservation masse', comp:'PH_C3', time:4, prompt:'On pose sur une balance un verre contenant de l’eau et un glaçon qui flotte : la balance indique 240 g. Quand le glaçon a entièrement fondu, quelle masse (en g) indique la balance ?', answer:'240', accept:['240','240 g','240g'], solution:'La masse se conserve lors de la fusion : la balance indique toujours exactement 240 g.', trap:'Ne pas confondre variation de volume et conservation de la masse.' },
      { id:'PH_31', subj:'PH', day:8, level:2, type:'Calcul dissolution', comp:'PH_C3', time:5, prompt:'Après avoir dissous un sachet de sucre dans 200 g d’eau, la solution pèse 207,5 g. Quelle était la masse (en g) du sucre contenu dans le sachet ?', answer:'7,5', accept:['7,5','7.5','7,5 g'], solution:'Par conservation de la masse : m_sucre = m_solution - m_eau = 207,5 - 200 = 7,5 g.', trap:'Soustraire la masse du solvant de la masse de la solution.' },
      { id:'PH_32', subj:'PH', day:8, level:2, type:'Conversions', comp:'PH_C4', time:5, prompt:'Additionne ces deux masses en donnant le résultat en grammes (g) : 1,2 kg + 350 g.', answer:'1550', accept:['1550','1 550','1550 g'], solution:'1,2 kg = 1200 g, puis 1200 g + 350 g = 1550 g.', trap:'Ne jamais additionner deux nombres qui n\'ont pas la même unité !' },
      { id:'PH_33', subj:'PH', day:8, level:3, type:'Protocole dissolution', comp:'PH_C5', time:6, prompt:'Lorsqu’on dissout une petite cuillère de sel fin dans 100 mL d’eau, le volume de la solution reste quasiment égal à 100 mL alors que la masse augmente. Pourquoi : parce que les particules de sel « se glissent entre les particules d’eau » ou parce que le sel « s’évapore » ?', answer:'se glissent entre les particules d’eau', accept:['se glissent entre les particules d\'eau','se glissent','elles se glissent entre les particules d\'eau'], solution:'Les particules de sel se dispersent et se logent dans les petits espaces entre les particules d\'eau, ce qui n\'augmente presque pas le volume total alors que leurs masses s\'additionnent.', trap:'Excellente question reliant mesure physique et modèle particulaire.' },

      // Jour 9 (4 ex)
      { id:'PH_34', subj:'PH', day:9, level:1, type:'Masse de l’eau', comp:'PH_C4', time:4, prompt:'Quelle est la masse (en kg) de 1 litre d’eau liquide pure ?', answer:'1', accept:['1','1 kg','1kg'], solution:'1 L d\'eau liquide pure a une masse de 1 kg (soit 1000 g).', trap:'Repère fondamental : 1 L d\'eau = 1 kg.' },
      { id:'PH_35', subj:'PH', day:9, level:2, type:'Masse de l’eau', comp:'PH_C4', time:5, prompt:'Quelle est la masse (en grammes) de 320 mL d’eau liquide pure ?', answer:'320', accept:['320','320 g','320g'], solution:'Puisque 1000 mL d\'eau pèsent 1000 g, 1 mL d\'eau pèse 1 g : donc 320 mL d\'eau ont une masse de 320 g.', trap:'Pour l\'eau pure, la valeur en mL est égale à la valeur en g.' },
      { id:'PH_36', subj:'PH', day:9, level:2, type:'Problème gourde', comp:'PH_C3', time:6, prompt:'Une gourde de randonnée vide pèse 150 g. On la remplit avec 0,6 L (600 mL) d’eau. Quelle est la masse totale (en g) de la gourde pleine ?', answer:'750', accept:['750','750 g','750g'], solution:'600 mL d\'eau ont une masse de 600 g. Masse totale = 150 g + 600 g = 750 g.', trap:'Ne pas oublier d\'additionner la masse de la gourde vide (150 g) et celle de l\'eau (600 g).' },
      { id:'PH_37', subj:'PH', day:9, level:3, type:'Comparaison liquides', comp:'PH_C3', time:6, prompt:'On pèse 100 mL d’un liquide incolore inconnu : la balance (après tare) affiche 79 g. Ce liquide peut-il être de l’eau pure ? (oui ou non)', answer:'non', accept:['non'], solution:'Non, car 100 mL d\'eau pure ont une masse de 100 g. Ce liquide (79 g pour 100 mL, comme l\'alcool/éthanol) n\'est donc pas de l\'eau pure !', trap:'Mesurer la masse d\'un volume connu permet d\'identifier si un liquide est de l\'eau pure ou non.' },

      // Jour 10 (4 ex)
      { id:'PH_38', subj:'PH', day:10, level:1, type:'Gaz seringue', comp:'PH_C5', time:4, prompt:'On enferme 30 mL d’air dans une seringue en bouchant l’embout, puis on pousse le piston jusqu’à la graduation 15 mL. Le volume de l’air a-t-il « diminué » ou « augmenté » ?', answer:'diminué', accept:['diminué','diminue','il a diminué'], solution:'Le volume est passé de 30 mL à 15 mL : il a diminué de moitié (compression).', trap:'Bien lire les graduations de volume sur le corps de la seringue.' },
      { id:'PH_39', subj:'PH', day:10, level:2, type:'Gaz seringue', comp:'PH_C5', time:5, prompt:'Lors de cette compression de l’air de 30 mL à 15 mL dans la seringue bouchée, la pression de l’air à l’intérieur a-t-elle « augmenté » ou « diminué » ?', answer:'augmenté', accept:['augmenté','augmente','elle a augmenté'], solution:'Comme les particules d\'air sont resserrées dans un espace plus petit, elles frappent plus souvent les parois : la pression augmente.', trap:'Quand on comprime un gaz, son volume diminue mais sa pression augmente !' },
      { id:'PH_40', subj:'PH', day:10, level:2, type:'Gaz seringue', comp:'PH_C3', time:5, prompt:'Toujours lors de cette compression de 30 mL à 15 mL (seringue bouchée), la masse de l’air enfermé a-t-elle « augmenté », « diminué » ou « est restée la même » ?', answer:'est restée la même', accept:['est restée la même','restée la même','la même','constante','reste constante','ne change pas'], solution:'Aucune particule d\'air n\'est entrée ni sortie de la seringue bouchée : la masse d\'air reste strictement la même.', trap:'Ne jamais croire que la masse change quand le volume d\'un gaz est comprimé.' },
      { id:'PH_41', subj:'PH', day:10, level:3, type:'Recueil de gaz', comp:'PH_C2', time:6, prompt:'Au laboratoire, pour recueillir et mesurer le volume d’un gaz produit par une boisson pétillante dans une éprouvette retournée sur une cuve à eau, quelle méthode utilise-t-on : le « déplacement d’eau » ou la « filtration » ?', answer:'déplacement d’eau', accept:['déplacement d\'eau','deplacement d\'eau','par déplacement d\'eau'], solution:'Le gaz monte en bulles dans l\'éprouvette retournée et chasse l\'eau vers le bas : c\'est le recueil de gaz par déplacement d\'eau.', trap:'Le déplacement d\'eau sert à la fois pour le volume d\'un solide immergé et pour recueillir un gaz !' },

      // Jour 11 (4 ex)
      { id:'PH_42', subj:'PH', day:11, level:1, type:'Masse vs Volume', comp:'PH_C3', time:4, prompt:'On compare 1 kg de fer et 1 kg de polystyrène. Lequel des deux a la plus grande masse : le « fer », le « polystyrène » ou ont-ils la « même masse » ?', answer:'même masse', accept:['même masse','meme masse','la même masse','égale'], solution:'Ils pèsent tous les deux 1 kg : ils ont donc exactement la même masse ! C\'est leur volume qui est très différent.', trap:'Ne pas confondre la masse (identique ici : 1 kg) et la densité / le volume.' },
      { id:'PH_43', subj:'PH', day:11, level:2, type:'Flottabilité', comp:'PH_C3', time:5, prompt:'100 mL d’eau pèsent 100 g et 100 mL d’huile pèsent 92 g. Lorsqu’on verse de l’huile et de l’eau dans un tube à essai, quel liquide se place au-dessus (surnage) ?', answer:'huile', accept:['huile','l\'huile'], solution:'À volume égal (100 mL), l\'huile a une masse plus faible (92 g < 100 g) : elle est moins dense que l\'eau et surnage donc au-dessus.', trap:'Le liquide le plus léger à volume égal flotte toujours sur le plus lourd.' },
      { id:'PH_44', subj:'PH', day:11, level:2, type:'Flottabilité', comp:'PH_C3', time:5, prompt:'Un cube de bois de volume 10 cm³ a une masse de 7 g (alors que 10 cm³ d’eau pèsent 10 g). Ce cube de bois va-t-il « flotter » ou « couler » dans l’eau ?', answer:'flotter', accept:['flotter','il flotte','il va flotter'], solution:'À volume égal (10 cm³), le bois a une masse inférieure à celle de l\'eau (7 g < 10 g) : il flotte.', trap:'Si la masse de l\'objet est inférieure à celle du même volume d\'eau, il flotte ; si elle est supérieure, il coule.' },
      { id:'PH_45', subj:'PH', day:11, level:3, type:'Calcul', comp:'PH_C3', time:6, prompt:'Un morceau d’aluminium a un volume de 10 cm³. Sachant que 1 cm³ d’aluminium a une masse de 2,7 g, quelle est la masse (en g) de ce morceau ?', answer:'27', accept:['27','27 g','27g'], solution:'Masse = 10 × 2,7 g = 27 g.', trap:'Comme 27 g > 10 g (masse de 10 cm³ d\'eau), l\'aluminium coule dans l\'eau.' },

      // Jour 12 (4 ex)
      { id:'PH_46', subj:'PH', day:12, level:1, type:'Volumes m³', comp:'PH_C4', time:4, prompt:'Combien y a-t-il de litres (L) dans 1 décimètre cube (1 dm³) ? (Écris uniquement le nombre).', answer:'1', accept:['1','1 L','1L'], solution:'Un cube de 1 dm (10 cm) de côté a une contenance exacte de 1 litre : 1 dm³ = 1 L.', trap:'Pont indispensable entre les unités en mètres cubes et les unités en litres : 1 dm³ = 1 L.' },
      { id:'PH_47', subj:'PH', day:12, level:2, type:'Volumes m³', comp:'PH_C4', time:5, prompt:'Combien y a-t-il de litres (L) dans 1 mètre cube (1 m³) ? (Écris uniquement le nombre).', answer:'1000', accept:['1000','1 000','1000 L'], solution:'Dans le tableau des volumes (3 colonnes par unité), 1 m³ = 1000 dm³ = 1000 L.', trap:'Ne pas répondre 10 ou 100 : pour les volumes au cube (³), on décale de 3 rangs (× 1000) !' },
      { id:'PH_48', subj:'PH', day:12, level:2, type:'Volumes', comp:'PH_C4', time:5, prompt:'Convertis 250 cm³ en millilitres (mL) (écris uniquement le nombre).', answer:'250', accept:['250','250 mL'], solution:'Puisque 1 cm³ = 1 mL, on a directement 250 cm³ = 250 mL.', trap:'Aucune opération à faire entre cm³ et mL : c\'est exactement la même unité !' },
      { id:'PH_49', subj:'PH', day:12, level:3, type:'Problème piscine', comp:'PH_C4', time:6, prompt:'Une petite piscine gonflable contient 2,5 m³ d’eau. Quelle est la masse de cette eau en kilogrammes (kg) ?', answer:'2500', accept:['2500','2 500','2500 kg'], solution:'2,5 m³ = 2500 dm³ = 2500 L d\'eau. Or 1 L d\'eau pèse 1 kg, donc 2500 L d\'eau pèsent 2500 kg (soit 2,5 tonnes) !', trap:'Convertir d\'abord les m³ en L (× 1000), puis utiliser 1 L d\'eau = 1 kg.' },

      // Jour 13 (5 ex)
      { id:'PH_50', subj:'PH', day:13, level:1, type:'Synthèse', comp:'PH_C1', time:4, prompt:'Lorsqu’on chauffe un liquide dans un tube à essai, vers où doit-on orienter l’ouverture du tube : « vers soi », « vers son camarade » ou « vers un mur / une zone dégagée » ?', answer:'vers un mur / une zone dégagée', accept:['vers un mur / une zone dégagée','vers un mur','vers une zone dégagée','mur','personne'], solution:'Règle de sécurité : on n\'oriente jamais l\'ouverture d\'un tube chauffé vers soi ou vers quelqu\'un d\'autre afin d\'éviter toute projection bouillante.', trap:'Règle classique évaluée en TP de 5e.' },
      { id:'PH_51', subj:'PH', day:13, level:2, type:'Synthèse', comp:'PH_C2', time:5, prompt:'Pour mesurer 35 mL d’eau avec le plus de précision possible, vaut-il mieux choisir une éprouvette graduée de « 50 mL » ou une éprouvette de « 500 mL » ?', answer:'50 mL', accept:['50 mL','50ml','50'], solution:'On choisit toujours l\'éprouvette dont la capacité maximale est juste supérieure au volume à mesurer (50 mL pour mesurer 35 mL), car ses graduations sont beaucoup plus fines et précises.', trap:'Plus l\'éprouvette est étroite et adaptée au volume, plus la mesure est précise.' },
      { id:'PH_52', subj:'PH', day:13, level:2, type:'Synthèse', comp:'PH_C4', time:5, prompt:'Convertis 0,05 L en millilitres (mL).', answer:'50', accept:['50','50 mL','50ml'], solution:'0,05 × 1000 = 50 mL.', trap:'Attention à la position des zéros : 0,5 L = 500 mL et 0,05 L = 50 mL.' },
      { id:'PH_53', subj:'PH', day:13, level:3, type:'Synthèse', comp:'PH_C3', time:6, prompt:'On veut verser 400 g d’eau pure mais on ne dispose que d’une éprouvette graduée (et pas de balance). Quel volume d’eau (en mL) doit-on mesurer ?', answer:'400', accept:['400','400 mL','400ml'], solution:'Puisque 1 g d\'eau pure occupe un volume de 1 mL, pour avoir 400 g d\'eau il suffit de mesurer un volume de 400 mL !', trap:'Utilité pratique de la correspondance 1 g ↔ 1 mL pour l\'eau liquide.' },
      { id:'PH_54', subj:'PH', day:13, level:3, type:'Synthèse', comp:'PH_C4', time:6, prompt:'Range ces trois volumes du plus petit au plus grand (séparés par des espaces) : 2 L ; 450 mL ; 1,2 dm³.', answer:'450 mL 1,2 dm³ 2 L', accept:['450 mL 1,2 dm³ 2 L','450 ml 1,2 dm3 2 l','450 mL < 1,2 dm³ < 2 L'], solution:'Convertissons tout en mL : 450 mL ; 1,2 dm³ = 1,2 L = 1200 mL ; 2 L = 2000 mL. L\'ordre croissant est bien : 450 mL < 1,2 dm³ < 2 L.', trap:'Tout convertir en mL ou en L avant de comparer.' },

      // Jour 14 - Contrôle Final (6 ex)
      { id:'PH_55', subj:'PH', day:14, level:1, type:'Contrôle J14', comp:'PH_C2', time:4, prompt:'[Contrôle J14] Quelle grandeur physique exprime l’espace occupé par un objet : sa « masse » ou son « volume » ?', answer:'volume', accept:['volume','son volume','le volume'], solution:'Le volume mesure l\'espace occupé par un corps, tandis que la masse est liée à la quantité de matière qui le constitue.', trap:'Définition de cours à maîtriser parfaitement.' },
      { id:'PH_56', subj:'PH', day:14, level:2, type:'Contrôle J14', comp:'PH_C2', time:5, prompt:'[Contrôle J14] Sur une éprouvette graduée, entre 10 mL et 20 mL, il y a 10 divisions. Le bas du ménisque est sur la 7e division au-dessus de 10 mL. Quel est le volume (en mL) ?', answer:'17', accept:['17','17 mL','17ml'], solution:'Chaque division vaut (20 - 10) ÷ 10 = 1 mL. Le volume vaut donc 10 + 7 × 1 = 17 mL.', trap:'Toujours vérifier d\'abord la valeur d\'une division.' },
      { id:'PH_57', subj:'PH', day:14, level:2, type:'Contrôle J14', comp:'PH_C2', time:5, prompt:'[Contrôle J14] On plonge une clé en laiton dans cette éprouvette qui contenait 17 mL d’eau : le niveau monte à 26 mL. Quel est le volume de la clé (en cm³) ?', answer:'9', accept:['9','9 cm3','9 cm³','9 mL'], solution:'V_clé = V₂ - V₁ = 26 - 17 = 9 mL = 9 cm³.', trap:'Rappel : 1 mL = 1 cm³.' },
      { id:'PH_58', subj:'PH', day:14, level:2, type:'Contrôle J14', comp:'PH_C4', time:5, prompt:'[Contrôle J14] Convertis 0,85 kg en grammes (g).', answer:'850', accept:['850','850 g','850g'], solution:'0,85 × 1000 = 850 g.', trap:'Décaler la virgule de 3 rangs vers la droite.' },
      { id:'PH_59', subj:'PH', day:14, level:3, type:'Contrôle J14', comp:'PH_C3', time:6, prompt:'[Contrôle J14] Une fiole jaugée vide pèse 62 g. On la remplit avec exactement 250 mL d’eau pure. Quelle masse totale (en g) indiquera la balance si on pèse la fiole pleine ?', answer:'312', accept:['312','312 g','312g'], solution:'250 mL d\'eau pure ont une masse de 250 g. Masse totale = 62 g + 250 g = 312 g.', trap:'Additionner la masse du récipient vide et la masse des 250 mL d\'eau.' },
      { id:'PH_60', subj:'PH', day:14, level:3, type:'Contrôle J14', comp:'PH_C5', time:6, prompt:'[Contrôle J14] Un aquarium en forme de pavé droit a une contenance de 0,06 m³. Combien de litres (L) d’eau faut-il pour le remplir entièrement ?', answer:'60', accept:['60','60 L','60l'], solution:'1 m³ = 1000 L, donc 0,06 m³ = 0,06 × 1000 = 60 L.', trap:'Utiliser la relation 1 m³ = 1000 dm³ = 1000 L.' }
    ];

    /* Générateur de QCM de fin de séance (5 questions par matière et par jour)
       et de Quiz Transversal Quotidien (8 questions mêlant les 4 matières) */
    function getMiniQuizForDayAndSubj(day, subj) {
      const dayEx = RAW_EXERCISES.filter(e => e.subj === subj && e.day === day);
      const otherEx = RAW_EXERCISES.filter(e => e.subj === subj && e.day !== day);
      const pool = [...dayEx, ...otherEx.slice((day * 2) % otherEx.length, ((day * 2) % otherEx.length) + 5)].slice(0, 5);
      return pool.map((ex, idx) => buildMCQFromExercise(ex, idx));
    }

    function getTransversalQuizForDay(day) {
      const subjs = ['FR', 'MA', 'CH', 'PH'];
      const list = [];
      subjs.forEach(s => {
        const dayEx = RAW_EXERCISES.filter(e => e.subj === s && e.day === day);
        if (dayEx[0]) list.push(buildMCQFromExercise(dayEx[0], list.length));
        if (dayEx[1]) list.push(buildMCQFromExercise(dayEx[1], list.length));
      });
      return list.slice(0, 8);
    }

    function buildMCQFromExercise(ex, idx) {
      const distractorsMap = {
        FR: ['adjectif qualificatif', 'complément d\'objet direct', 'complément circonstanciel', 'imparfait', 'nom commun', 'conjonction', 'métaphore', 'substitut pronominal'],
        MA: ['0', '12', '-12', '1/2', '3/8', '90', '45', 'parallèles', 'milieu', 'impossible'],
        CH: ['solide', 'liquide', 'gaz', 'fusion', 'solidification', 'vaporisation', 'liquéfaction', 'mélange homogène', 'mélange hétérogène', 'filtrat', 'distillat', 'diazote', 'dioxygène'],
        PH: ['balance', 'éprouvette graduée', 'ménisque', 'tare', 'parallaxe', '100', '1000', '250', 'même masse', 'flotter', 'couler', 'volume']
      };
      const correct = ex.answer;
      const pool = (distractorsMap[ex.subj] || []).filter(d => d.toLowerCase() !== correct.toLowerCase());
      const choices = [correct];
      let seed = ex.id.charCodeAt(3) + ex.day + idx;
      while (choices.length < 4 && pool.length > 0) {
        const pick = pool[seed % pool.length];
        if (!choices.includes(pick)) choices.push(pick);
        seed += 3;
      }
      // Mélange déterministe
      choices.sort((a, b) => ((a.length + seed) % 3) - ((b.length + seed) % 3));
      return {
        qid: `Q_${ex.id}_D${ex.day}`,
        subj: ex.subj,
        comp: ex.comp,
        prompt: ex.prompt,
        choices,
        correct,
        explanation: ex.solution
      };
    }
