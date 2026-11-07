/* ===== HISTOIRES ET COMPTINES ===== */
const STORIES=[
{id:'h-01',kind:'story',t:'Zuri et la mare',ic:'💧',pages:[
 ['🌞','Il fait très chaud dans la savane. Le soleil brille fort.'],
 ['🦒','Zuri la girafe a soif. Elle va vers la mare.'],
 ['😮','Oh non ! La mare est presque vide. Il reste un peu de boue.'],
 ['🐘','Tembo l’éléphant arrive. Il dit : « Suis-moi, je connais une source. »'],
 ['🌴','Ils marchent longtemps sous les grands arbres. Les pattes de Zuri sont fatiguées.'],
 ['💦','Enfin, ils entendent un bruit d’eau. La source coule entre les rochers !'],
 ['🤗','Zuri boit longtemps. Elle dit merci à son ami. Ils rentrent ensemble, très contents.']],
 qs:[['Qui a soif au début de l’histoire ?',[['🦒','Zuri'],['🐘','Tembo'],['🦁','Le lion']],0,'C’est Zuri la girafe qui a soif.'],
     ['Qui connaît une source ?',[['🦒','Zuri'],['🐘','Tembo'],['🐒','Le singe']],1,'Tembo l’éléphant connaît une source.'],
     ['Que fait Zuri à la fin ?',[['😴','Elle dort'],['💧','Elle boit'],['🏃','Elle court']],1,'Zuri boit enfin et dit merci.']]},
{id:'h-02',kind:'story',t:'Le petit lion qui avait peur',ic:'🦁',pages:[
 ['🌙','La nuit tombe sur la savane. Le petit lion Simba n’arrive pas à dormir.'],
 ['👂','Il entend un bruit : crac, crac ! Il a très peur.'],
 ['🦁','Il va réveiller sa maman. Elle lui dit : « Viens, on va voir ensemble. »'],
 ['🔦','Ils avancent doucement. Le bruit est de plus en plus fort.'],
 ['🐭','Ce n’est qu’une petite souris qui mange une graine !'],
 ['😄','Simba rit. Il n’a plus peur. Il retourne se coucher et s’endort très vite.']],
 qs:[['Pourquoi Simba ne dort-il pas ?',[['😨','Il a peur d’un bruit'],['😋','Il a faim'],['🥵','Il a chaud']],0,'Simba entend un bruit et il a peur.'],
     ['Qui fait le bruit ?',[['🐭','Une souris'],['🐘','Un éléphant'],['🐍','Un serpent']],0,'C’est une petite souris qui mange une graine.'],
     ['Que fait Simba à la fin ?',[['😭','Il pleure'],['😴','Il s’endort'],['🏃','Il s’enfuit']],1,'Simba n’a plus peur et il s’endort.']]},
{id:'h-03',kind:'story',t:'La graine de Mina',ic:'🌱',pages:[
 ['👧','Mina trouve une petite graine par terre. Elle la met dans sa poche.'],
 ['🏡','À la maison, elle la plante dans un pot avec de la terre.'],
 ['💧','Chaque matin, Mina arrose la graine avec un peu d’eau.'],
 ['🪟','Elle place le pot près de la fenêtre pour qu’il ait de la lumière.'],
 ['🌱','Un jour, une petite tige verte sort de terre ! La graine a germé.'],
 ['🌻','Quelques semaines plus tard, une grande fleur jaune s’ouvre. Mina est très fière.']],
 qs:[['Que fait Mina chaque matin ?',[['💧','Elle arrose la graine'],['🍽️','Elle mange la graine'],['🎈','Elle joue avec']],0,'Mina arrose la graine chaque matin.'],
     ['Pourquoi le pot est-il près de la fenêtre ?',[['☀️','Pour avoir de la lumière'],['🌙','Pour avoir peur'],['🔇','Pour le cacher']],0,'La graine a besoin de lumière.'],
     ['Quelle fleur pousse à la fin ?',[['🌻','Une fleur jaune'],['🌹','Une rose rouge'],['🌷','Une tulipe rose']],0,'Une grande fleur jaune s’ouvre.']]},
{id:'h-04',kind:'story',t:'Le marché de Kofi',ic:'🛒',pages:[
 ['👦','Kofi va au marché avec sa maman. Il a cinq euros dans sa poche.'],
 ['🍎','Il voit des pommes rouges. Une pomme coûte un euro.'],
 ['🥭','Il voit aussi des mangues. Une mangue coûte deux euros.'],
 ['🤔','Kofi réfléchit : « Je prends une mangue et trois pommes. »'],
 ['🧮','Deux euros plus trois euros, cela fait cinq euros. Il a juste assez !'],
 ['😊','Kofi paie la marchande. Elle sourit et lui dit : « Merci, bonne journée ! »']],
 qs:[['Combien Kofi a-t-il d’argent ?',[['5️⃣','Cinq euros'],['2️⃣','Deux euros'],['🔟','Dix euros']],0,'Kofi a cinq euros.'],
     ['Combien coûte une mangue ?',[['1️⃣','Un euro'],['2️⃣','Deux euros'],['3️⃣','Trois euros']],1,'Une mangue coûte deux euros.'],
     ['Que prend Kofi ?',[['🥭','Une mangue et trois pommes'],['🍎','Dix pommes'],['🍌','Des bananes']],0,'Il prend une mangue et trois pommes.']]},
{id:'h-05',kind:'story',t:'Le goûter de la pluie',ic:'🌧️',pages:[
 ['☁️','Un matin, de gros nuages gris couvrent le ciel. Sami regarde par la fenêtre.'],
 ['🌧️','Plic, ploc ! La pluie commence à tomber sur le toit.'],
 ['🧒','Sami met son manteau, ses bottes et prend son parapluie.'],
 ['🐸','Dehors, les grenouilles sautent dans les flaques. Sami saute avec elles !'],
 ['🌈','Soudain, la pluie s’arrête. Un bel arc-en-ciel apparaît dans le ciel.'],
 ['🍪','Sami rentre. Sa maman lui prépare un chocolat chaud et un biscuit.']],
 qs:[['Que met Sami pour sortir ?',[['🧥','Son manteau et ses bottes'],['🩳','Son short'],['🕶️','Ses lunettes de soleil']],0,'Sami met son manteau, ses bottes et prend son parapluie.'],
     ['Qui saute dans les flaques ?',[['🐸','Les grenouilles'],['🐘','Les éléphants'],['🐦','Les oiseaux']],0,'Les grenouilles sautent dans les flaques.'],
     ['Qu’apparaît-il quand la pluie s’arrête ?',[['🌈','Un arc-en-ciel'],['❄️','De la neige'],['🌪️','Du vent']],0,'Un arc-en-ciel apparaît dans le ciel.']]}
];
const RHYMES=[
{id:'r-01',kind:'rhyme',t:'Une, deux, trois girafes',ic:'🦒',lines:['Une girafe, deux girafes,','Trois girafes qui se promènent.','Quatre, cinq, six, sept girafes,','Elles mangent les feuilles hautes.','Huit, neuf, dix, les voilà toutes,','Elles dansent au soleil.']},
{id:'r-02',kind:'rhyme',t:'Les voyelles chantent',ic:'🎶',lines:['A, a, a, j’ouvre grand la bouche.','I, i, i, je souris bien large.','O, o, o, je fais un rond.','U, u, u, je fais un bisou.','Les voyelles chantent ensemble :','A, i, o, u, é !']},
{id:'r-03',kind:'rhyme',t:'La savane s’éveille',ic:'🌅',lines:['Le soleil se lève, doucement.','Le lion rugit, grrr, grrr.','L’éléphant barrit, prouuut !','Le zèbre trotte, tic-tac, tic-tac.','La girafe salue le ciel :','Bonjour, bonjour, nouvelle journée !']},
{id:'r-04',kind:'rhyme',t:'Les doigts de la main',ic:'🖐️',lines:['Un petit pouce qui dit bonjour,','Deux doigts qui sautent comme des lapins,','Trois doigts qui dansent en rond,','Quatre doigts qui font la ronde,','Cinq doigts, ma main est complète !','Je les compte, je les montre, et je souris.']},
{id:'r-05',kind:'rhyme',t:'Pluie sur la savane',ic:'🌧️',lines:['Plic, ploc, la pluie tombe,','Sur les arbres, sur la terre.','Les graines boivent, les fleurs sourient.','Plic, ploc, c’est la fête','Pour les animaux de la savane !','Et voici l’arc-en-ciel.']},
{id:'r-06',kind:'rhyme',t:'Dix petits zèbres',ic:'🦓',lines:['Dix petits zèbres courent dans l’herbe,','Un s’arrête, il en reste neuf.','Neuf petits zèbres boivent dans la mare,','Un s’en va, il en reste huit.','Huit petits zèbres se reposent,','Et demain ils courront encore !']}
];
