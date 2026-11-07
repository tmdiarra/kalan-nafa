/* ===== Cap Lycée — real mock-exam subjects with answer keys (part 2: French, philosophy, languages, humanities, digital, EPS)
   Same format as 13-sujets-a.js. Listening tasks give the transcript, read aloud by the teacher. Literary and philosophical
   extracts are public domain; other texts are written for the exercise. */
(function (root) {
  'use strict';
  var L = root.LYCEE, S = L.SUJETS = L.SUJETS || {};
  var HUGO = 'Victor Hugo, *Les Contemplations* (1856) :\n« Demain, dès l’aube, à l’heure où blanchit la campagne,\nJe partirai. Vois-tu, je sais que tu m’attends.\nJ’irai par la forêt, j’irai par la montagne.\nJe ne puis demeurer loin de toi plus longtemps.\n\nJe marcherai les yeux fixés sur mes pensées,\nSans rien voir au dehors, sans entendre aucun bruit,\nSeul, inconnu, le dos courbé, les mains croisées,\nTriste, et le jour pour moi sera comme la nuit.\n\nJe ne regarderai ni l’or du soir qui tombe,\nNi les voiles au loin descendant vers Harfleur,\nEt quand j’arriverai, je mettrai sur ta tombe\nUn bouquet de houx vert et de bruyère en fleur. »';

  S['francais-2nde'] = [
    ['Texte écrit pour l’exercice : « La gare était vide. Sous la lumière jaune des lampadaires, Clara attendait le dernier train, la valise serrée contre ses jambes. Elle avait tout quitté en une seule soirée : la maison trop silencieuse, la ville où chaque rue lui rappelait son frère. Quand le train entra enfin en gare, dans un long cri de métal, elle hésita. Puis elle monta, sans se retourner. » Questions : (1) Où et quand se déroule la scène ? (2) Relevez deux indices de la tristesse du personnage. (3) Quel est le rôle du dernier paragraphe dans le récit ? (4) Quelle figure de style dans « un long cri de métal » ? Effet ? (5) Que comprend-on de la situation de Clara ?',
     '(1) Dans une gare, la nuit (lampadaires, dernier train). (2) « la maison trop silencieuse », « chaque rue lui rappelait son frère », la valise « serrée ». (3) Bascule : elle hésite puis choisit de partir, rupture avec le passé. (4) Métaphore / personnification du train : bruit violent qui souligne la tension. (5) Elle fuit un deuil (son frère, probablement disparu) et commence une nouvelle vie.'],
    ['Dans « Quand le train entra enfin en gare, elle hésita », (a) délimitez et nommez les propositions ; (b) donnez la valeur du passé simple et de l’imparfait dans le texte (« attendait », « hésita »).',
     '(a) Proposition principale « elle hésita » ; proposition subordonnée circonstancielle de temps « Quand le train entra enfin en gare ». (b) Imparfait : arrière-plan, action en cours (« attendait ») ; passé simple : actions de premier plan, ponctuelles (« entra », « hésita »).'],
    ['Écriture d’invention (40 lignes) : imaginez l’arrivée de Clara dans une ville inconnue, le lendemain matin. Vous emploierez le point de vue interne et les temps du récit au passé.',
     'Critères : cohérence avec le texte (deuil, fuite), point de vue interne (perceptions, pensées), passé simple / imparfait maîtrisés, description et émotions, langue correcte. Exemple de piste : premières sensations, rencontre, décision.']
  ];
  S['francais-1ere'] = [
    ['Commentaire : ' + HUGO + '\nVous commenterez ce poème. Piste possible : montrer comment ce poème d’apparence simple transforme une marche en hommage funèbre.',
     'Éléments attendus. I. Un départ qui ressemble à un rendez-vous : futur de détermination, adresse au « tu », rythme de la marche (alexandrins, anaphore « j’irai »). II. Une marche tournée vers l’intérieur : refus du monde (« sans rien voir », négations), solitude, antithèse « le jour… comme la nuit ». III. La révélation finale : « ta tombe », chute qui relit tout le poème comme un deuil (Léopoldine) ; le bouquet (houx toujours vert, bruyère) comme hommage vivant. Conclusion : simplicité apparente, émotion maîtrisée.'],
    ['Dissertation : « Le théâtre n’est-il fait que pour divertir ? » Vous répondrez en vous appuyant sur l’œuvre théâtrale étudiée dans l’année, sur son parcours associé et sur vos lectures personnelles.',
     'Plan possible. I. Le théâtre divertit : comique, intrigue, plaisir du spectacle. II. Mais il instruit et critique : « corriger les mœurs en divertissant » (formule associée à la comédie classique), satire sociale, réflexion morale. III. Il émeut et fait penser : tragédie, catharsis, théâtre engagé. Exemples précis tirés de l’œuvre étudiée ; conclusion nuancée.'],
    ['Oral blanc sur le poème de Hugo : (1) explication linéaire (12 pts, 10 min) ; (2) question de grammaire : analysez la proposition subordonnée dans « Je sais que tu m’attends » (2 pts) ; (3) présentation de l’œuvre choisie et entretien (8 pts).',
     '(1) Lecture expressive, mouvement du texte (strophe 1 : départ ; 2 : marche intérieure ; 3 : arrivée et révélation), analyse précise des procédés. (2) Subordonnée complétive introduite par « que », COD du verbe « sais ». (3) Présentation personnelle et argumentée de l’œuvre, réponses développées.']
  ];
  S['philo-Tle'] = [
    ['Dissertation : « La culture rend-elle l’homme plus humain ? »',
     'Problématique : la culture est-elle ce qui accomplit l’humanité, ou peut-elle aussi la dénaturer ou coexister avec la barbarie ? I. L’homme devient homme par la culture (langage, éducation ; l’homme est perfectible). II. Mais la culture peut éloigner de la nature et justifier la domination (critique de Rousseau, barbarie de peuples cultivés au XXe siècle). III. La culture rend plus humain si elle est appropriation critique et ouverture à l’autre (universalité, jugement). Notions : culture, nature, humanité, éducation.'],
    ['Dissertation : « Peut-on être juste sans respecter la loi ? »',
     'Problématique : la justice se réduit-elle à la légalité ? I. La loi définit le juste dans la cité (sécurité, égalité devant la loi). II. Mais une loi peut être injuste : désobéissance civile (Antigone, Thoreau, résistance), droit naturel. III. Être juste sans la loi suppose une justification universelle et l’acceptation des conséquences ; respecter la loi tout en cherchant à la changer. Notions : justice, loi, droit, État.'],
    ['Explication de texte. Jean-Jacques Rousseau, *Discours sur l’origine et les fondements de l’inégalité parmi les hommes* (1755), début de la seconde partie : « Le premier qui, ayant enclos un terrain, s’avisa de dire : Ceci est à moi, et trouva des gens assez simples pour le croire, fut le vrai fondateur de la société civile. Que de crimes, de guerres, de meurtres, que de misères et d’horreurs n’eût point épargnés au genre humain celui qui, arrachant les pieux ou comblant le fossé, eût crié à ses semblables : Gardez-vous d’écouter cet imposteur ; vous êtes perdus, si vous oubliez que les fruits sont à tous, et que la terre n’est à personne. »',
     'Thèse : la société civile naît d’une appropriation (la propriété privée), acceptée par crédulité, source des maux humains. Mouvement : 1) un geste et une parole fondateurs (« Ceci est à moi ») ; 2) la complicité de ceux qui y croient ; 3) le contre-discours imaginé : les biens sont communs. Enjeux : propriété, inégalité, légitimité ; critique possible (Locke : la propriété fondée sur le travail). Notions : la justice, l’État, le travail.']
  ];

  S['anglais-2nde'] = [
    ['Listening (transcript read twice by the teacher): « Hi, I’m Maya, I’m sixteen and I live in Cape Town. Last summer I volunteered at an animal shelter. I fed the dogs, cleaned the cages and helped families who wanted to adopt a pet. It was hard work, but I learned to be patient. Next year I want to study to become a vet. » Questions: (1) How old is Maya? (2) Where did she volunteer? (3) Name two of her tasks. (4) What did she learn? (5) What is her plan?',
     '(1) Sixteen. (2) At an animal shelter (in Cape Town). (3) Feeding the dogs, cleaning the cages, helping families adopt. (4) To be patient. (5) To study to become a vet.'],
    ['Reading (text written for the exercise): « Screens everywhere — A recent survey of teenagers shows that they spend an average of seven hours a day on screens, outside school. Many say social media helps them stay in touch with friends, but nearly half admit they sleep less because of their phones. Some schools now ask students to leave their phones in lockers during the day. » Questions: (1) How many hours a day? (2) One advantage of social media? (3) One problem? (4) What have some schools decided?',
     '(1) Seven hours on average. (2) Staying in touch with friends. (3) Many sleep less. (4) Students must leave their phones in lockers during the day.'],
    ['Essay (150 words): « Should phones be banned at school? » Give your opinion with two arguments and examples.',
     'Criteria: clear opinion, two developed arguments (concentration, social life / safety, research), connectors (firstly, however, in conclusion), correct tenses and vocabulary, 150 words.'],
    ['Speaking (3 min + 2 min interaction): present a person you admire and explain why.',
     'Criteria: organised presentation (who, what they did, why), fluency, pronunciation, answers to follow-up questions.']
  ];
  S['anglais-1ere'] = [
    ['Reading (text written for the exercise, about 300 words to be completed with a second document chosen by the teacher): « Fast fashion — Every year, the fashion industry produces more than 100 billion garments. Cheap clothes encourage people to buy more and to throw away faster. Activists point out that textile production uses huge amounts of water and that many workers in factories are paid very little. Second-hand shops and repair cafés are becoming popular among young people, who want to look good without damaging the planet. » Questions: (1) Explain the expression “fast fashion”. (2) Two consequences for the environment or for workers. (3) What alternatives are mentioned? (4) Rephrase the last sentence in your own words.',
     '(1) Cheap clothes produced quickly in huge quantities and quickly thrown away. (2) Water use, low wages, waste. (3) Second-hand shops, repair cafés. (4) Young people want to be stylish while protecting the environment.'],
    ['Writing (200 words): you are a student journalist. Write an article for your school newspaper encouraging students to buy fewer new clothes.',
     'Criteria: article format (title, introduction), arguments and examples, persuasive tone, rich vocabulary, correct grammar, about 200 words.'],
    ['Optional listening (teacher’s choice of a 2-minute audio document on the same theme).', 'Answers depending on the document chosen; criteria: main ideas, details, attitude of the speaker.']
  ];
  S['anglais-Tle'] = [
    ['Listening (transcript read twice): « Good morning. Today I’d like to talk about artificial intelligence in hospitals. AI can now read X-rays faster than many doctors, and it helps detect some cancers earlier. But doctors warn that machines can make mistakes, and that patients still need human contact. The real question is not whether we use AI, but how we control it. » Questions: (1) What is the topic? (2) Two benefits. (3) Two concerns. (4) What is the speaker’s conclusion?',
     '(1) AI in hospitals. (2) Reading X-rays faster, detecting cancers earlier. (3) Machines can make mistakes; patients need human contact. (4) The question is how we control AI, not whether we use it.'],
    ['Reading: compare two short texts written for the exercise. Text A: « Robots will free us from boring jobs and give us more time for creativity. » Text B: « Automation may destroy millions of jobs faster than new ones are created. » (1) Sum up each point of view. (2) What do they agree on? (3) Which one do you find more convincing, and why?',
     '(1) A: optimistic, automation frees time. B: pessimistic, job losses. (2) Both agree automation will transform work. (3) Personal, argued answer.'],
    ['Essay (300 words): « Is technology making us more or less free? »',
     'Criteria: introduction with problem, balanced arguments (access to information, surveillance, dependence), examples, conclusion, register and accuracy, 300 words.'],
    ['Speaking (5 min presentation + 5 min interaction) on a notion studied this year.', 'Criteria: structured presentation, personal point of view, interaction, accuracy, fluency.']
  ];
  S['espagnol-2nde'] = [
    ['Comprensión oral (transcripción leída dos veces): « Me llamo Diego, tengo quince años y vivo en Sevilla. Los fines de semana juego al fútbol con mis amigos y los domingos como con mis abuelos. Este verano voy a viajar a México con mi familia. » Preguntas: (1) ¿Cuántos años tiene Diego? (2) ¿Dónde vive? (3) ¿Qué hace los fines de semana? (4) ¿Adónde va a viajar?',
     '(1) Quince años. (2) En Sevilla. (3) Juega al fútbol con sus amigos y come con sus abuelos. (4) A México.'],
    ['Comprensión escrita (texto escrito para el ejercicio): « En muchos pueblos de España, las fiestas del verano reúnen a toda la población. Hay música, bailes y comidas en la plaza. Los jóvenes que viven en la ciudad vuelven al pueblo para ver a sus familias. » (1) ¿Cuándo son las fiestas? (2) ¿Qué hay en la plaza? (3) ¿Quién vuelve al pueblo y por qué?',
     '(1) En verano. (2) Música, bailes y comidas. (3) Los jóvenes que viven en la ciudad, para ver a sus familias.'],
    ['Expresión escrita (100 palabras): « Mis vacaciones ».', 'Criterios: pasado (pretérito indefinido) y presente, vocabulario de las vacaciones, conectores, unas 100 palabras.'],
    ['Expresión oral (2 minutos): preséntate y habla de tus gustos.', 'Criterios: presentación clara, gustar bien empleado, pronunciación.']
  ];
  S['espagnol-1ere'] = [
    ['Comprensión escrita (texto escrito para el ejercicio): « Ana trabaja en Madrid, pero su familia vive en un pueblo de Castilla. Cada vez más jóvenes dejan los pueblos para encontrar trabajo en la ciudad; algunos hablan de la “España vaciada”. Sin embargo, con el teletrabajo, Ana ha decidido volver al pueblo dos semanas al mes. » (1) ¿Dónde trabaja Ana? (2) Explica la expresión “España vaciada”. (3) ¿Qué ha cambiado gracias al teletrabajo? (4) Reformula la última frase.',
     '(1) En Madrid. (2) Zonas rurales que pierden población porque los jóvenes se van. (3) Ana puede volver al pueblo dos semanas al mes. (4) Gracias al trabajo a distancia, pasa la mitad del mes en el pueblo.'],
    ['Expresión escrita (150 a 200 palabras): « ¿Vivir en la ciudad o en el campo? » Da tu opinión con argumentos.', 'Criterios: opinión clara, dos argumentos con ejemplos, conectores (en primer lugar, sin embargo, por último), corrección.']
  ];
  S['espagnol-Tle'] = [
    ['Comprensión oral (transcripción): « En Bolivia y en Chile se encuentran grandes reservas de litio, un metal esencial para las baterías de los coches eléctricos. Para algunos, es una oportunidad económica; para las comunidades indígenas, la explotación amenaza el agua de la región. » (1) ¿Qué es el litio y para qué sirve? (2) ¿Dónde hay reservas? (3) ¿Qué opiniones se oponen?',
     '(1) Un metal para las baterías de los coches eléctricos. (2) En Bolivia y Chile. (3) Oportunidad económica frente a la amenaza para el agua de las comunidades indígenas.'],
    ['Comprensión escrita: dos textos escritos para el ejercicio. A: « El turismo da trabajo a miles de personas en las islas Canarias. » B: « Los vecinos protestan porque los alquileres turísticos suben los precios de las viviendas. » (1) Resume cada texto. (2) ¿Qué problema común plantean? (3) ¿Qué solución propondrías?',
     '(1) A: el turismo crea empleo. B: encarece la vivienda. (2) Los efectos del turismo masivo sobre la vida local. (3) Respuesta personal argumentada (regular los alquileres turísticos, turismo sostenible).'],
    ['Ensayo (300 palabras): « ¿El desarrollo económico justifica dañar el medio ambiente? »', 'Criterios: problemática, argumentos equilibrados, ejemplos del mundo hispánico, conclusión, corrección.'],
    ['Expresión oral (10 minutos): exposición sobre un eje del programa e interacción.', 'Criterios: estructura, punto de vista, interacción, corrección.']
  ];

  S['histgeo-2nde'] = [
    ['Analyse de document. Déclaration des droits de l’homme et du citoyen (26 août 1789), article 1 : « Les hommes naissent et demeurent libres et égaux en droits. Les distinctions sociales ne peuvent être fondées que sur l’utilité commune. » Article 3 : « Le principe de toute souveraineté réside essentiellement dans la Nation. » (1) Présentez le document. (2) Quelles idées des Lumières y retrouve-t-on ? (3) En quoi ces articles rompent-ils avec la société d’Ancien Régime ? (4) Quelles limites peut-on souligner en 1789 ?',
     '(1) Texte juridique adopté par l’Assemblée nationale constituante en août 1789. (2) Liberté, égalité en droits, souveraineté nationale (Rousseau, Montesquieu). (3) Fin des privilèges et des ordres, le roi n’est plus souverain de droit divin. (4) Femmes et esclaves exclus des droits politiques ; suffrage censitaire en 1791.'],
    ['Croquis : « Les grandes métropoles mondiales et leurs liens ». Sur un fond de carte du monde : localiser 6 métropoles, figurer les principaux flux (aériens, financiers), hiérarchiser par une légende organisée en deux parties.',
     'Légende : I. Des métropoles hiérarchisées (New York, Londres, Tokyo ; Paris, Shanghai, Johannesburg…), II. Des flux qui les relient (flux aériens et financiers, câbles). Titre, figurés ponctuels et linéaires, nomenclature.'],
    ['Paragraphe argumenté : montrez que la Révolution française transforme la société et le pouvoir entre 1789 et 1799.',
     'Introduction ; abolition des privilèges (4 août 1789) et DDHC ; fin de la monarchie absolue, République (1792) ; affrontements et Terreur ; conclusion : des acquis durables (égalité civile, souveraineté nationale).']
  ];
  S['histgeo-1ere'] = [
    ['Composition : « La Première Guerre mondiale, une guerre totale (1914-1918) ».',
     'Introduction définie (guerre totale). I. Une mobilisation des sociétés (soldats, femmes, économie de guerre, propagande). II. Une violence de masse (tranchées, Verdun, génocide arménien). III. Des sorties de guerre difficiles (traités, deuil, nouvelles frontières). Repères : 1914, 1916, 1918, 1919.'],
    ['Croquis : « Les dynamiques territoriales de la France métropolitaine ». Figurer les métropoles, les espaces dynamiques et en difficulté, les axes majeurs.',
     'Légende : métropoles hiérarchisées (Paris, Lyon, Marseille, Lille, Toulouse…), littoraux et Sud-Ouest attractifs, territoires en difficulté (anciennes régions industrielles, diagonale peu dense), axes de transport et interfaces.']
  ];
  S['histgeo-Tle'] = [
    ['Composition : « La guerre froide, un conflit idéologique et géopolitique (1947-1991) ».',
     'I. Deux blocs (doctrine Truman, Jdanov, OTAN / pacte de Varsovie). II. Crises et conflits périphériques (Berlin 1948 et 1961, Cuba 1962, Corée, Vietnam). III. De la détente à la fin de l’URSS (1989-1991). Repères chronologiques précis.'],
    ['Étude critique de document. Discours de Winston Churchill à Fulton (1946) : « De Stettin dans la Baltique à Trieste dans l’Adriatique, un rideau de fer s’est abattu sur le continent. » (1) Présentez l’auteur et le contexte. (2) Expliquez l’expression « rideau de fer ». (3) En quoi ce discours annonce-t-il la guerre froide ? (4) Portée et limites du document.',
     '(1) Ancien Premier ministre britannique, aux États-Unis, en 1946. (2) Frontière qui coupe l’Europe entre zone d’influence soviétique et Europe occidentale. (3) Il dénonce l’expansion soviétique et appelle à l’alliance anglo-américaine. (4) Point de vue occidental ; il anticipe une division qui se concrétise en 1947.'],
    ['Croquis : « Les espaces maritimes, des espaces convoités ». Figurer les grandes routes maritimes, les détroits stratégiques, les zones de tensions.',
     'Légende : routes et ports majeurs, détroits (Ormuz, Malacca, Suez, Panama), ZEE et zones disputées (mer de Chine méridionale, Arctique), piraterie.']
  ];
  S['emc-2nde'] = [
    ['Étude de cas : dans un lycée, des élèves partagent sur un réseau social la photo d’un camarade avec des commentaires moqueurs. (1) Quels droits sont en jeu ? (2) Que risquent les auteurs ? (3) Que peut faire la victime ? (4) Quel est le rôle des témoins ?',
     '(1) Droit à l’image, respect de la vie privée, dignité. (2) Sanctions disciplinaires et pénales (cyberharcèlement). (3) En parler, conserver des preuves, signaler la publication, alerter l’établissement. (4) Ne pas partager, soutenir la victime, alerter un adulte.'],
    ['Argumentation : « La liberté d’expression permet-elle de tout dire ? » (20 lignes).', 'Liberté fondamentale (article 11 de la DDHC) mais limitée par la loi : diffamation, injure, incitation à la haine, harcèlement ; arguments et exemples ; conclusion sur l’équilibre entre libertés et respect d’autrui.']
  ];
  S['ses-2nde'] = [
    ['Une boulangerie achète pour 40 000 € de farine et d’énergie et vend son pain 100 000 €. (a) Calculer sa valeur ajoutée. (b) Le meunier a acheté le blé 15 000 € et vendu la farine 30 000 € : sa valeur ajoutée ? (c) Comment calcule-t-on le PIB à partir des valeurs ajoutées ? (d) Citer une limite du PIB.',
     '(a) VA = 100 000 − 40 000 = 60 000 €. (b) 15 000 €. (c) Somme des valeurs ajoutées des producteurs d’un pays (plus impôts sur les produits moins subventions). (d) Il ignore le travail domestique, les inégalités, les dégâts environnementaux.'],
    ['Tableau : prix 1 € → demande 500, offre 100 ; prix 2 € → demande 300, offre 300 ; prix 3 € → demande 100, offre 500. (a) Prix et quantité d’équilibre. (b) Que se passe-t-il à 3 € ? (c) Effet d’une hausse du coût des matières premières sur l’offre et sur le prix.',
     '(a) 2 € et 300 unités. (b) Excédent d’offre de 400 : le prix tend à baisser. (c) L’offre diminue (courbe déplacée vers la gauche) : le prix d’équilibre monte, la quantité baisse.'],
    ['Document (écrit pour l’exercice) : « 70 % des enfants d’agriculteurs pratiquent un sport collectif contre 45 % des enfants de cadres, qui pratiquent davantage le tennis ou la musique. » (1) Lire les données. (2) Définir la socialisation. (3) Montrer le rôle de la famille dans les pratiques culturelles.',
     '(1) Sur 100 enfants d’agriculteurs, 70 pratiquent un sport collectif. (2) Processus par lequel l’individu intériorise normes et valeurs. (3) La famille transmet goûts et habitudes selon son milieu social ; autres instances : école, pairs, médias.']
  ];
  S['ses-1ere'] = [
    ['Dissertation : « Comment le marché du travail fixe-t-il les salaires ? » (dossier documentaire fourni par l’enseignant).', 'I. Le modèle de marché (offre, demande, salaire d’équilibre). II. Les limites : salaire minimum, conventions collectives, négociation, segmentation. Concepts : productivité, institutions.'],
    ['Étude statistique : taux de chômage en France (environ 7,5 % de la population active) ; des moins de 25 ans (environ 17 %). (1) Définir le taux de chômage. (2) Comparer. (3) Proposer deux explications du chômage des jeunes.',
     '(1) Chômeurs / population active × 100. (2) Taux plus de deux fois plus élevé chez les jeunes. (3) Manque d’expérience, contrats courts, inadéquation des qualifications.']
  ];
  S['ses-Tle'] = [
    ['Dissertation : « La croissance économique est-elle compatible avec la préservation de l’environnement ? »', 'I. La croissance dégrade l’environnement (émissions, ressources limitées, externalités). II. Mais innovation, transition énergétique, instruments (taxe carbone, quotas, normes) peuvent découpler. III. Limites du découplage, débats sur la décroissance. Concepts : capital naturel, soutenabilité faible et forte.'],
    ['Épreuve composée : (1) Question de cours : définir le chômage structurel. (2) Étude d’un document statistique sur les inégalités de revenus (coefficient de Gini) fourni par l’enseignant. (3) Raisonnement : montrez que la protection sociale réduit les inégalités.',
     '(1) Chômage lié aux caractéristiques durables du marché du travail (inadéquation des qualifications, rigidités). (2) Lecture et calcul de variations. (3) Prestations sociales et prélèvements progressifs (redistribution), services publics gratuits.']
  ];
  S['snt-2nde'] = [
    ['(1) Qu’est-ce qu’une adresse IP ? (2) Quel est le rôle d’un serveur DNS ? (3) Que signifie HTTPS ? (4) Citer deux métadonnées d’une photo numérique. (5) Comment un moteur de recherche classe-t-il les pages (une idée) ?',
     '(1) Un numéro qui identifie un appareil sur un réseau. (2) Traduire un nom de domaine en adresse IP. (3) HTTP sécurisé : les échanges sont chiffrés. (4) Date, position GPS, modèle d’appareil. (5) Nombre et qualité des liens vers la page (popularité), pertinence des mots-clés.'],
    ['Python. (a) Écrire une fonction carre(n) qui renvoie n². (b) Écrire une fonction pair(n) qui renvoie True si n est pair. (c) Que renvoie ce programme ?\n    s = 0\n    for i in range(1, 5):\n        s = s + i\n    print(s)\n(d) Écrire une boucle qui affiche les multiples de 3 inférieurs à 20.',
     '(a) def carre(n): return n * n. (b) def pair(n): return n % 2 == 0. (c) 10 (1 + 2 + 3 + 4). (d) for i in range(0, 20, 3): print(i).']
  ];
  S['nsi-1ere'] = [
    ['Python. (a) Écrire maximum(L) qui renvoie le plus grand élément d’une liste non vide, sans utiliser max. (b) Écrire occurrences(c, mot) qui compte les apparitions d’un caractère. (c) Coût de ces fonctions en fonction de la longueur n ?',
     '(a) m = L[0] ; for x in L: if x > m: m = x ; return m. (b) n = 0 ; for x in mot: if x == c: n += 1 ; return n. (c) Linéaire, O(n).'],
    ['Structures de données. Un dictionnaire notes = {"Ana": 15, "Léo": 12}. (a) Ajouter "Zoé" avec 17. (b) Écrire moyenne(notes). (c) Différence entre liste et tuple ? (d) Représenter en Python une grille 3 × 3 de zéros.',
     '(a) notes["Zoé"] = 17. (b) return sum(notes.values()) / len(notes). (c) La liste est modifiable, le tuple non. (d) [[0] * 3 for _ in range(3)].'],
    ['Table eleves(id, nom, classe, moyenne). (a) Requête des noms des élèves de 1re B. (b) Requête des élèves ayant une moyenne supérieure à 14, triés par moyenne décroissante. (c) Nombre d’élèves par classe. (d) Rôle d’une clé primaire.',
     '(a) SELECT nom FROM eleves WHERE classe = \'1B\'; (b) SELECT nom, moyenne FROM eleves WHERE moyenne > 14 ORDER BY moyenne DESC; (c) SELECT classe, COUNT(*) FROM eleves GROUP BY classe; (d) Identifier chaque ligne de façon unique.']
  ];
  S['nsi-Tle'] = [
    ['(1) Définir la récursivité. (2) Différence entre pile et file. (3) Qu’est-ce qu’un arbre binaire de recherche ? (4) Complexité de la recherche dichotomique.',
     '(1) Une fonction qui s’appelle elle-même avec un cas de base. (2) Pile : dernier entré, premier sorti ; file : premier entré, premier sorti. (3) Arbre où chaque nœud a des valeurs plus petites à gauche et plus grandes à droite. (4) Logarithmique, O(log n).'],
    ['Programmation. (a) Écrire une fonction récursive factorielle(n). (b) Écrire la recherche dichotomique dans une liste triée. (c) Écrire une classe Pile avec empiler, depiler et est_vide.',
     '(a) if n == 0: return 1 ; return n * factorielle(n - 1). (b) g, d = 0, len(L) - 1 ; while g <= d: m = (g + d) // 2 ; if L[m] == x: return m ; elif L[m] < x: g = m + 1 ; else: d = m - 1 ; return -1. (c) class Pile: __init__ crée self.l = [] ; empiler : append ; depiler : pop ; est_vide : len(self.l) == 0.'],
    ['Base films(id, titre, annee, id_real) et realisateurs(id, nom). (a) Titres des films sortis après 2010. (b) Jointure : titre et nom du réalisateur. (c) Ajouter un film. (d) Qu’est-ce qu’une clé étrangère ?',
     '(a) SELECT titre FROM films WHERE annee > 2010; (b) SELECT f.titre, r.nom FROM films f JOIN realisateurs r ON f.id_real = r.id; (c) INSERT INTO films VALUES (…); (d) Attribut qui référence la clé primaire d’une autre table.']
  ];
  S['eps-2nde'] = [
    ['Course de demi-fond : réaliser 3 × 500 m à l’allure annoncée, récupération 3 min ; barème : performance (temps total) et écart au projet.', 'Barème par niveaux défini par l’équipe EPS ; critères : temps réalisé, régularité (écart inférieur à 5 s par 500 m), respect du projet.'],
    ['Méthodologie : présenter son échauffement et son projet d’allure (VMA, pourcentage visé).', 'Échauffement progressif (cardio, mobilité, gammes) ; calcul juste : par exemple VMA 14 km/h, 80 % = 11,2 km/h, soit environ 2 min 41 s au 500 m.'],
    ['Connaissances : expliquer l’effet de l’entraînement en endurance sur le cœur et donner deux règles d’hygiène de vie.', 'Le cœur devient plus efficace (fréquence de repos plus basse, meilleur débit) ; hydratation, sommeil, alimentation équilibrée.']
  ];
})(window);
