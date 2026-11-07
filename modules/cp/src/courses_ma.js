/* ===== COURS : mathématiques et découverte ===== (les nombres sont écrits en lettres dans les textes lus) */
const COURSES_MA=[
{id:'c-ma-01',node:'MA-NUM-01',t:'Compter jusqu’à dix',ic:'🔢',s:[
 ['🍎🍎🍎','Pour compter, je touche chaque objet une seule fois. Un, deux, trois.',['1','2','3']],
 ['🍎🍎🍎🍎🍎🍎','Quatre, cinq, six. Le dernier nombre que je dis, c’est combien il y en a.',['4','5','6']],
 ['🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎','Sept, huit, neuf, dix. Il y a dix pommes.',['7','8','9','10']],
 ['🖐️🖐️','Mes mains m’aident : cinq doigts d’un côté, cinq doigts de l’autre. Cela fait dix.'],
 ['🎯','À toi de compter sans oublier personne et sans compter deux fois.']]},
{id:'c-ma-02',node:'MA-NUM-03',t:'Plus, moins ou autant ?',ic:'⚖️',s:[
 ['⚖️','Pour comparer deux groupes, je regarde lequel en a le plus.'],
 ['🐱🐱🐱🐱 · 🐶🐶','Il y a quatre chats et deux chiens. Il y a plus de chats que de chiens.',['plus']],
 ['🐱🐱 · 🐶🐶🐶🐶','Il y a deux chats et quatre chiens. Il y a moins de chats que de chiens.',['moins']],
 ['🐱🐱🐱 · 🐶🐶🐶','Il y a trois chats et trois chiens. Il y a autant de chats que de chiens.',['autant']],
 ['🎯','Plus, moins ou autant ? Regarde bien et choisis.']]},
{id:'c-ma-03',node:'MA-NUM-05',t:'Avant, après, entre',ic:'↔️',s:[
 ['↔️','Les nombres se suivent, comme des marches d’escalier. Chaque nombre a une place.'],
 ['🪜','Après quatre, il y a cinq. Cinq vient juste après quatre.',[],'4 → 5'],
 ['🪜','Avant sept, il y a six. Six vient juste avant sept.',[],'6 → 7'],
 ['🪜','Entre trois et cinq, il y a quatre. Quatre est entre les deux.',[],'3 · 4 · 5'],
 ['🎯','Trouve le nombre qui manque dans la suite.']]},
{id:'c-ma-04',node:'MA-NUM-07',t:'Décomposer les nombres jusqu’à dix',ic:'🧮',s:[
 ['🧮','On peut écrire un nombre de plusieurs façons. C’est décomposer.'],
 ['🍎🍎🍎🍎🍎','Cinq, c’est deux et trois. Je cache deux pommes, il en reste trois.',[],'5 = 2 + 3'],
 ['🍎🍎🍎🍎🍎','Cinq, c’est aussi quatre et un. Ou cinq et zéro.',[],'5 = 4 + 1'],
 ['🍎🍎🍎🍎🍎🍎','Six, c’est trois et trois. C’est aussi quatre et deux.',[],'6 = 3 + 3'],
 ['🎯','Trouve la deuxième partie du nombre.']]},
{id:'c-ma-05',node:'MA-NUM-08',t:'Les amis du dix',ic:'🔟',s:[
 ['🔟','Deux nombres sont amis du dix quand, ensemble, ils font dix.'],
 ['🟦🟦🟦🟦🟦🟦🟦🟨🟨🟨','Sept et trois sont amis. Sept plus trois égale dix.',[],'7 + 3 = 10'],
 ['🟦🟦🟦🟦🟦🟦🟨🟨🟨🟨','Six et quatre sont amis. Six plus quatre égale dix.',[],'6 + 4 = 10'],
 ['🖐️🖐️','Cinq et cinq sont amis. Huit et deux aussi. Neuf et un aussi.',[],'5+5 · 8+2 · 9+1'],
 ['🎯','Quel est l’ami du dix ? Trouve le bon nombre.']]},
{id:'c-ma-06',node:'MA-NUM-10',t:'Dizaines et unités',ic:'🧱',s:[
 ['🧱','Pour compter beaucoup d’objets, on fait des paquets de dix. Un paquet de dix, c’est une dizaine.'],
 ['🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 🟨🟨🟨','Il y a un paquet de dix et trois objets seuls. On dit : treize. Une dizaine et trois unités.',[],'13 = 10 + 3'],
 ['🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 🟦🟦🟦🟦🟦🟦🟦🟦🟦🟦 🟨🟨🟨','Vingt-trois, c’est deux dizaines et trois unités.',[],'23 = 20 + 3'],
 ['👀','Dans un nombre à deux chiffres, le premier chiffre compte les dizaines, le deuxième compte les unités.'],
 ['🎯','Combien de dizaines ? Combien d’unités ?']]},
{id:'c-ma-07',node:'MA-NUM-11',t:'Les nombres jusqu’à cent',ic:'💯',s:[
 ['💯','Dix dizaines font cent. Cent est le plus grand nombre de notre aventure.'],
 ['🔟','On compte de dix en dix : dix, vingt, trente, quarante, cinquante.',['10','20','30','40','50']],
 ['🔟','Puis soixante, soixante-dix, quatre-vingts, quatre-vingt-dix, cent.',['60','70','80','90','100']],
 ['🐘','Attention : soixante-dix, c’est soixante plus dix. Quatre-vingts, c’est quatre fois vingt.'],
 ['🎯','Retrouve les nombres jusqu’à cent.']]},
{id:'c-ma-08',node:'MA-CAL-01',t:'Ajouter : réunir deux groupes',ic:'➕',s:[
 ['➕','Ajouter, c’est réunir deux groupes pour en faire un seul. On utilise le signe plus.'],
 ['🍎🍎🍎 + 🍎🍎','Trois pommes plus deux pommes. Je compte tout : une, deux, trois, quatre, cinq.',[],'3 + 2 = 5'],
 ['🐟🐟 + 🐟🐟🐟🐟','Deux poissons plus quatre poissons. Cela fait six poissons.',[],'2 + 4 = 6'],
 ['🧠','Astuce : je pars du plus grand nombre et je compte la suite. Quatre, puis cinq, six.'],
 ['🎯','Réunis les groupes et trouve le total.']]},
{id:'c-ma-09',node:'MA-CAL-02',t:'Additions jusqu’à dix',ic:'➕',s:[
 ['➕','Le signe égale veut dire : cela fait. Trois plus deux égale cinq.',[],'3 + 2 = 5'],
 ['🖐️','Mes doigts m’aident. Quatre plus trois : je pars de quatre et j’ajoute trois doigts : cinq, six, sept.',[],'4 + 3 = 7'],
 ['🔁','Changer l’ordre ne change pas le résultat. Deux plus cinq, c’est comme cinq plus deux.',[],'2 + 5 = 5 + 2'],
 ['0️⃣','Ajouter zéro, ça ne change rien. Six plus zéro égale six.',[],'6 + 0 = 6'],
 ['🎯','À toi de calculer !']]},
{id:'c-ma-10',node:'MA-CAL-03',t:'Les doubles et les moitiés',ic:'👯',s:[
 ['👯','Un double, c’est deux fois la même chose. Deux plus deux, c’est le double de deux.'],
 ['🍎🍎 · 🍎🍎','Le double de deux, c’est quatre.',[],'2 + 2 = 4'],
 ['🍎🍎🍎 · 🍎🍎🍎','Le double de trois, c’est six. Le double de quatre, c’est huit. Le double de cinq, c’est dix.',[],'3+3=6 · 4+4=8 · 5+5=10'],
 ['🍪🍪🍪🍪 → 🍪🍪 | 🍪🍪','La moitié, c’est partager en deux parts égales. La moitié de quatre, c’est deux.',['moitié']],
 ['🎯','Trouve le double ou la moitié.']]},
{id:'c-ma-11',node:'MA-CAL-05',t:'Soustraire : enlever',ic:'➖',s:[
 ['➖','Soustraire, c’est enlever. On utilise le signe moins.'],
 ['🍎🍎🍎🍎🍎 → 🍎🍎🍎','J’ai cinq pommes. J’en mange deux. Il en reste trois.',[],'5 − 2 = 3'],
 ['🐦🐦🐦🐦🐦🐦 → 🐦🐦','Six oiseaux sont sur un arbre. Quatre s’envolent. Il en reste deux.',[],'6 − 4 = 2'],
 ['🔎','Soustraire sert aussi à trouver l’écart : de combien un groupe est plus grand que l’autre.'],
 ['🎯','Enlève et trouve ce qui reste.']]},
{id:'c-ma-12',node:'MA-CAL-06',t:'Soustractions jusqu’à dix',ic:'➖',s:[
 ['➖','Pour soustraire, je peux compter en arrière avec mes doigts.'],
 ['⏪','Sept moins deux. Je pars de sept et je recule de deux : six, cinq.',[],'7 − 2 = 5'],
 ['🧠','Je peux aussi me servir d’une addition. Si trois plus quatre font sept, alors sept moins quatre font trois.',[],'3 + 4 = 7 donc 7 − 4 = 3'],
 ['0️⃣','Enlever zéro ne change rien. Enlever tout, il reste zéro.',[],'8 − 0 = 8 · 8 − 8 = 0'],
 ['🎯','À toi de calculer !']]},
{id:'c-ma-13',node:'MA-PRB-01',t:'Problèmes : ajouter',ic:'🧩',s:[
 ['🧩','Un problème est une petite histoire avec une question. Je lis, je cherche, je calcule.'],
 ['🍪','Léo a trois biscuits. Sa sœur lui en donne deux. Combien de biscuits a Léo ?'],
 ['🧠','Je cherche : Léo reçoit des biscuits en plus. Il faut ajouter. Trois plus deux égale cinq.',[],'3 + 2 = 5'],
 ['✅','Je réponds par une phrase : Léo a cinq biscuits.'],
 ['🎯','Lis le problème, cherche, puis réponds.']]},
{id:'c-ma-14',node:'MA-MES-04',t:'Lire l’heure : les heures entières',ic:'🕒',s:[
 ['🕒','L’horloge a deux aiguilles. La petite aiguille montre les heures.'],
 ['🕒','La grande aiguille est tournée vers le haut, sur le douze. C’est une heure pile.',[],'3 : 00'],
 ['🕒','Quand la petite aiguille est sur le trois, il est trois heures.',['trois heures']],
 ['🕖','Quand la petite aiguille est sur le sept, il est sept heures. C’est l’heure du dîner.',['sept heures']],
 ['🎯','Regarde la petite aiguille et lis l’heure.']]},
{id:'c-ma-15',node:'MA-MES-06',t:'La monnaie : pièces et billets',ic:'🪙',s:[
 ['🪙','Pour acheter, on utilise de l’argent. Chez nous, on compte en euros.'],
 ['🪙','Voici les pièces : un euro, deux euros. Il y a aussi des centimes.',['un euro','deux euros']],
 ['💶','Les billets valent plus : cinq euros, dix euros, vingt euros.',['cinq euros','dix euros','vingt euros']],
 ['🛒','Pour payer un objet à sept euros, je peux donner cinq euros et deux euros.',[],'5 + 2 = 7'],
 ['🎯','Choisis les bonnes pièces pour payer.']]},
{id:'c-ma-16',node:'MA-GEO-03',t:'Carré, rectangle, triangle, cercle',ic:'🔷',s:[
 ['🔷','Les formes sont partout autour de nous. Apprenons à les reconnaître.'],
 ['⬜','Le carré a quatre côtés. Tous ses côtés ont la même longueur.',['carré']],
 ['▭','Le rectangle a aussi quatre côtés, mais deux sont plus longs que les deux autres.',['rectangle']],
 ['🔺','Le triangle a trois côtés et trois sommets.',['triangle']],
 ['⭕','Le cercle est tout rond. Il n’a pas de côté ni de coin.',['cercle']],
 ['🎯','Reconnais la forme et touche la bonne.']]},
{id:'c-ma-17',node:'MA-GEO-01',t:'Se repérer : gauche, droite, devant, derrière',ic:'🧭',s:[
 ['🧭','Pour se repérer, on utilise des mots : gauche, droite, devant, derrière.'],
 ['🖐️','Ma main droite est celle avec laquelle j’écris. L’autre est ma main gauche.',['droite','gauche']],
 ['🦒','La girafe est devant l’arbre. L’arbre est derrière la girafe.',['devant','derrière']],
 ['⬆️','En haut, c’est vers le ciel. En bas, c’est vers le sol.',['en haut','en bas']],
 ['🎯','Où est l’animal ? Choisis le bon mot.']]}
];
const COURSES_DE=[
{id:'c-de-01',node:'QM-VIV-01',t:'Vivant, non vivant, fabriqué',ic:'🌱',s:[
 ['🌱','Autour de nous, il y a trois sortes de choses : du vivant, du non vivant et du fabriqué.'],
 ['🐟','Les êtres vivants naissent, grandissent, mangent et meurent. Un poisson, une fleur, un enfant sont vivants.',['poisson','fleur','enfant']],
 ['🪨','Les choses non vivantes existent dans la nature, mais ne grandissent pas toutes seules. Une pierre, l’eau, le sable.',['pierre','eau','sable']],
 ['🔧','Le fabriqué est construit par des personnes. Une maison, un ballon, un livre.',['maison','ballon','livre']],
 ['🎯','Range chaque image dans la bonne boîte.']]},
{id:'c-de-02',node:'QM-VIV-02',t:'Les animaux de la savane',ic:'🦁',s:[
 ['🦁','La savane est une grande plaine avec de l’herbe et quelques arbres. Beaucoup d’animaux y vivent.'],
 ['🐘','L’éléphant est le plus grand animal terrestre. Il mange de l’herbe, des feuilles et des fruits.',['éléphant']],
 ['🦒','La girafe a un très long cou. Elle mange les feuilles tout en haut des arbres.',['girafe']],
 ['🦁','Le lion est un chasseur. Il mange d’autres animaux. La lionne chasse pour toute la famille.',['lion','lionne']],
 ['🦓','Le zèbre a des rayures noires et blanches. Il vit en groupe pour se protéger.',['zèbre']],
 ['🎯','Qui mange quoi ? Retrouve chaque animal.']]},
{id:'c-de-03',node:'QM-VIV-03',t:'De quoi une graine a-t-elle besoin ?',ic:'🌻',s:[
 ['🌻','Une graine est une petite promesse de plante. Pour pousser, elle a besoin de trois choses.'],
 ['💧','Elle a besoin d’eau. Sans eau, la graine reste endormie.',['eau']],
 ['☀️','Elle a besoin de lumière et de chaleur. Le soleil aide la plante à grandir.',['lumière','chaleur']],
 ['🌍','Elle a aussi besoin de terre pour s’accrocher avec ses racines.',['terre','racines']],
 ['🌱','Puis la graine germe : une petite tige sort de terre et grandit.'],
 ['🎯','Aide la graine à pousser.']]},
{id:'c-de-04',node:'QM-MAT-02',t:'L’eau change d’état',ic:'🧊',s:[
 ['💧','L’eau peut prendre plusieurs formes. On dit qu’elle change d’état.'],
 ['🧊','Quand il fait très froid, l’eau devient de la glace. Elle est dure et solide.',['glace']],
 ['🌡️','Quand il fait chaud, la glace fond et redevient de l’eau liquide.',['fond']],
 ['♨️','Quand l’eau chauffe beaucoup, elle devient de la vapeur. C’est un gaz que l’on ne voit presque pas.',['vapeur']],
 ['🎯','Solide, liquide, vapeur ? Réponds aux questions.']]},
{id:'c-de-05',node:'EM-EMO-01',t:'Dire ce que je ressens',ic:'😊',s:[
 ['😊','Dans notre cœur, il y a des émotions. Ce sont des signaux qui nous disent comment on va.'],
 ['😄','Je suis content quand quelque chose me plaît. Mon corps est léger et je souris.',['content']],
 ['😢','Je suis triste quand quelque chose me fait de la peine. Cela fait du bien de le dire.',['triste']],
 ['😠','Je suis en colère quand quelque chose me semble injuste. Je respire et je le dis avec des mots.',['colère']],
 ['😨','J’ai peur quand je me sens en danger ou que je ne connais pas. Je peux demander de l’aide.',['peur']],
 ['🎯','Quelle émotion vois-tu ? Choisis le bon mot.']]},
{id:'c-de-06',node:'EM-REG-01',t:'Les règles pour bien vivre ensemble',ic:'🤝',s:[
 ['🤝','Quand on vit ensemble, on a besoin de règles. Elles protègent tout le monde.'],
 ['🙋','Je lève la main pour parler et j’écoute quand les autres parlent.'],
 ['🧸','Je partage mes jeux et je prends soin des affaires de tout le monde.'],
 ['🗣️','Je dis merci, s’il te plaît et bonjour. Les mots gentils font du bien.',['merci','s’il te plaît','bonjour']],
 ['🎯','Quelle est la bonne règle ? Choisis.']]},
{id:'c-de-07',node:'EN-ENG-01',lang:'en',t:'Les couleurs en anglais',ic:'🎨',s:[
 ['🎨','En anglais, les couleurs ont d’autres noms. Écoute et répète après moi.'],
 ['🔴','Rouge se dit red en anglais.',['red']],
 ['🔵','Bleu se dit blue en anglais.',['blue']],
 ['🟡','Jaune se dit yellow en anglais.',['yellow']],
 ['🟢','Vert se dit green en anglais.',['green']],
 ['🎯','Quelle est la couleur ? Choisis le bon mot.']]},
{id:'c-de-08',node:'EN-ENG-02',lang:'en',t:'Les nombres en anglais',ic:'🔟',s:[
 ['🔟','En anglais, on compte aussi. Écoute et répète après moi.'],
 ['1️⃣','Un, deux, trois se disent one, two, three.',['one','two','three'],'1 · 2 · 3'],
 ['4️⃣','Quatre, cinq, six se disent four, five, six.',['four','five','six'],'4 · 5 · 6'],
 ['7️⃣','Sept, huit, neuf, dix se disent seven, eight, nine, ten.',['seven','eight','nine','ten'],'7 · 8 · 9 · 10'],
 ['🎯','Quel est le nombre ? Choisis.']]}
];
