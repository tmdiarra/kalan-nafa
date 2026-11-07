/* ===== CONTENU CP : banques de mots, sons, phrases, histoires, comptines ===== */
const NAMES=[['Léa','f'],['Tom','m'],['Mina','f'],['Sami','m'],['Nina','f'],['Lou','m'],['Thandi','f'],['Sipho','m'],['Jade','f'],['Omar','m']];
const OBJ=[
 {sg:'pomme',pl:'pommes',e:'🍎',g:'f'},{sg:'banane',pl:'bananes',e:'🍌',g:'f'},{sg:'fleur',pl:'fleurs',e:'🌸',g:'f'},
 {sg:'étoile',pl:'étoiles',e:'⭐',g:'f'},{sg:'ballon',pl:'ballons',e:'🎈',g:'m'},{sg:'poisson',pl:'poissons',e:'🐟',g:'m'},
 {sg:'voiture',pl:'voitures',e:'🚗',g:'f'},{sg:'fraise',pl:'fraises',e:'🍓',g:'f'},{sg:'papillon',pl:'papillons',e:'🦋',g:'m'},
 {sg:'coccinelle',pl:'coccinelles',e:'🐞',g:'f'},{sg:'abeille',pl:'abeilles',e:'🐝',g:'f'},{sg:'cerise',pl:'cerises',e:'🍒',g:'f'},{sg:'biscuit',pl:'biscuits',e:'🍪',g:'m'}];

/* mots lisibles : [mot, emoji, jour où il devient lisible, genre] */
const WORDS=[].concat(
 [['rat','🐀',3,'m'],['lit','🛏️',3,'m'],['mur','🧱',3,'m'],['pomme','🍎',3,'f'],['lama','🦙',3,'m'],['tomate','🍅',3,'f'],['tulipe','🌷',3,'f'],['moto','🏍️',3,'f'],['pirate','🏴‍☠️',3,'m'],['pile','🔋',3,'f'],['été','☀️',3,'m']],
 [['banane','🍌',4,'f'],['bébé','👶',4,'m'],['dé','🎲',4,'m'],['fée','🧚',4,'f'],['robe','👗',4,'f'],['fusée','🚀',4,'f'],['ananas','🍍',4,'m'],['bol','🥣',4,'m'],['salade','🥗',4,'f'],['fil','🧵',4,'m']],
 [['vélo','🚲',5,'m'],['judo','🥋',5,'m'],['jus','🧃',5,'m'],['café','☕',5,'m'],['cube','🧊',5,'m'],['vase','🏺',5,'m'],['cravate','👔',5,'f']],
 [['loup','🐺',8,'m'],['mouton','🐑',8,'m'],['ballon','🎈',8,'m'],['citron','🍋',8,'m'],['poule','🐔',8,'f'],['souris','🐭',8,'f'],['fourmi','🐜',8,'f'],['bonbon','🍬',8,'m']],
 [['lapin','🐰',9,'m'],['sapin','🌲',9,'m'],['maman','👩',9,'f'],['ruban','🎀',9,'m'],['lutin','🧝',9,'m'],['pantalon','👖',9,'m'],['canard','🦆',9,'m']],
 [['chat','🐱',10,'m'],['cheval','🐴',10,'m'],['vache','🐄',10,'f'],['bouche','👄',10,'f'],['mouche','🪰',10,'f'],['poire','🍐',10,'f'],['roi','🤴',10,'m'],['voiture','🚗',10,'f'],['chocolat','🍫',10,'m'],['douche','🚿',10,'f'],['étoile','⭐',10,'f']],
 [['bateau','⛵',11,'m'],['chapeau','🎩',11,'m'],['gâteau','🍰',11,'m'],['oiseau','🐦',11,'m'],['château','🏰',11,'m'],['montagne','⛰️',11,'f'],['araignée','🕷️',11,'f']]
).map(a=>({w:a[0],e:a[1],d:a[2],g:a[3]}));

/* lettres connues à la fin de chaque jour (nouvelles lettres du jour) */
const NEWV={1:['a','i','o'],2:['u','é'],};            // voyelles
const NEWC={2:['l','r'],3:['m','s','p','t'],4:['n','b','d','f'],5:['v','j','c']};
const LEX={a:'avion',i:'île',o:'orange',u:'usine','é':'été',l:'lune',r:'robot',m:'main',s:'soleil',p:'pomme',t:'tomate',n:'nez',b:'ballon',d:'dé',f:'fleur',v:'vache',j:'jus',c:'café'};
function knownV(d){const v=['a','i','o'];if(d>=2)v.push('u','é');return v;}
function knownC(d){let c=[];for(let k=2;k<=d;k++)if(NEWC[k])c=c.concat(NEWC[k]);return c;}

/* sons d'attaque : lettre -> [mot, emoji] */
const INIT={
 a:[['avion','✈️'],['ananas','🍍'],['abeille','🐝'],['arbre','🌳'],['araignée','🕷️']],
 o:[['orange','🍊'],['ours','🐻'],['os','🦴'],['orage','⛈️'],['oreille','👂']],
 l:[['lune','🌙'],['lion','🦁'],['livre','📖'],['lapin','🐰'],['lit','🛏️'],['lama','🦙']],
 r:[['robot','🤖'],['rat','🐀'],['riz','🍚'],['rose','🌹'],['robe','👗']],
 m:[['main','✋'],['moto','🏍️'],['mur','🧱'],['melon','🍈'],['marteau','🔨']],
 s:[['soleil','☀️'],['sac','🎒'],['singe','🐒'],['sapin','🌲'],['salade','🥗'],['serpent','🐍']],
 p:[['pomme','🍎'],['pied','🦶'],['porte','🚪'],['pizza','🍕'],['panda','🐼'],['poire','🍐'],['pain','🍞']],
 t:[['tomate','🍅'],['tigre','🐯'],['tortue','🐢'],['train','🚆'],['tulipe','🌷'],['tambour','🥁']],
 n:[['nez','👃'],['nuage','☁️'],['navire','🚢'],['noix','🥜']],
 b:[['ballon','🎈'],['banane','🍌'],['bus','🚌'],['bébé','👶'],['botte','🥾'],['bateau','⛵'],['balai','🧹']],
 d:[['dé','🎲'],['dauphin','🐬'],['dragon','🐉'],['dent','🦷'],['dinosaure','🦖']],
 f:[['fleur','🌸'],['fraise','🍓'],['fromage','🧀'],['feu','🔥'],['fusée','🚀'],['fée','🧚'],['fourmi','🐜']],
 v:[['vache','🐄'],['vélo','🚲'],['voiture','🚗'],['valise','🧳'],['vase','🏺'],['volcan','🌋']],
 j:[['jus','🧃'],['judo','🥋'],['jeu','🎮'],['jambe','🦵']],
 c:[['café','☕'],['canard','🦆'],['camion','🚚'],['cadeau','🎁'],['carotte','🥕']]
};
/* voyelle entendue dans un mot à une seule voyelle sonore */
const VOW={
 a:[['chat','🐱'],['rat','🐀'],['sac','🎒'],['lama','🦙'],['banane','🍌'],['salade','🥗']],
 i:[['lit','🛏️'],['riz','🍚'],['ski','🎿'],['fil','🧵'],['livre','📖'],['tigre','🐯']],
 o:[['robe','👗'],['moto','🏍️'],['pomme','🍎'],['bol','🥣'],['porte','🚪'],['robot','🤖']],
 u:[['mur','🧱'],['lune','🌙'],['jus','🧃'],['bus','🚌'],['cube','🧊'],['tutu','🩰'],['plume','🪶']],
 'é':[['clé','🔑'],['café','☕'],['fée','🧚'],['été','☀️'],['bébé','👶'],['dé','🎲'],['thé','🍵'],['blé','🌾']]
};
/* sons complexes : [mot, emoji, [sons contenus]] */
const SND=[
 ['loup','🐺',['ou']],['poule','🐔',['ou']],['fourmi','🐜',['ou']],['hibou','🦉',['ou']],['souris','🐭',['ou']],['bouche','👄',['ou','ch']],
 ['mouton','🐑',['ou','on']],['ballon','🎈',['on']],['citron','🍋',['on']],['bonbon','🍬',['on']],['cochon','🐷',['ch','on']],['pigeon','🕊️',['on']],
 ['maman','👩',['an']],['ruban','🎀',['an']],['éléphant','🐘',['an']],['orange','🍊',['an']],['gant','🧤',['an']],['ananas','🍍',['an']],
 ['lapin','🐰',['in']],['sapin','🌲',['in']],['requin','🦈',['in']],['raisin','🍇',['in']],['main','✋',['in']],['pain','🍞',['in']],
 ['voiture','🚗',['oi']],['poire','🍐',['oi']],['roi','🤴',['oi']],['étoile','⭐',['oi']],['noix','🥜',['oi']],['boîte','📦',['oi']],
 ['chat','🐱',['ch']],['cheval','🐴',['ch']],['vache','🐄',['ch']],['chocolat','🍫',['ch']],['cloche','🔔',['ch']],['mouche','🪰',['ou','ch']],
 ['araignée','🕷️',['gn']],['cygne','🦢',['gn']],['vigne','🍇',['gn']],['montagne','⛰️',['on','gn']],
 ['bateau','⛵',['eau']],['gâteau','🍰',['eau']],['cadeau','🎁',['eau']],['marteau','🔨',['eau']],['chameau','🐫',['ch','eau']],['manteau','🧥',['an','eau']]
];
const SNDNEW={8:['ou','on'],9:['an','in'],10:['ch','oi'],11:['gn','eau']};
function knownS(d){let s=[];for(let k=8;k<=d;k++)if(SNDNEW[k])s=s.concat(SNDNEW[k]);return s;}

/* phrases lisibles : [phrase, scène, jour] */
const SENT=[
 ['Papa a une moto.','👨🏍️',6],['Lili a un vélo.','👧🚲',6],['Le rat a une tomate.','🐀🍅',6],['Léa a une robe.','👧👗',6],['Tom a un bol.','🧒🥣',6],
 ['Papa a un café.','👨☕',6],['Le bébé a un dé.','👶🎲',6],['La fée a une fusée.','🧚🚀',6],['Nina a une pomme.','👧🍎',6],['Sami a un jus.','🧒🧃',6],
 ['Le loup a un ballon.','🐺🎈',8],['Le mouton a un citron.','🐑🍋',8],['La poule a un bonbon.','🐔🍬',8],['La souris a un ballon.','🐭🎈',8],
 ['Maman a un lapin.','👩🐰',9],['Le canard a un ruban.','🦆🎀',9],['Papa a un pantalon.','👨👖',9],
 ['Le chat a une souris.','🐱🐭',10],['La vache a une poire.','🐄🍐',10],['Le roi a une voiture.','🤴🚗',10],['Le cheval a un chocolat.','🐴🍫',10],
 ['Le chat a un chapeau.','🐱🎩',11],['Le bateau a un oiseau.','⛵🐦',11],['Lili a un gâteau.','👧🍰',11],["L'araignée a un château.",'🕷️🏰',11]
].map(a=>({s:a[0],sc:a[1],d:a[2]}));

/* lignes à copier au cahier (jour -> modèle) */
const COPIE={1:'a  i  o',2:'la  lu  ri  ro',3:'rat  lit  mur',4:'banane  bébé  robe',5:'vélo  café  judo',6:'Lili a un vélo.',8:'loup  mouton  ballon',9:'lapin  sapin  maman',10:'chat  vache  poire',11:'bateau  chapeau  gâteau',12:'Le chat a une robe.',13:'Papa a une moto. Maman a un vélo.',7:'Écris ton prénom, puis : Papa a un vélo.',14:'Écris ton prénom, puis deux phrases de ton choix.'};

/* comptines originales (une par jour) */
const COMPTINE={
 1:['Un, deux, trois, quatre, cinq,','Zuri la girafe fait un grand bond.','Six, sept, huit, neuf, dix,','Elle compte les nuages qui filent.'],
 2:['Le lion dit « a », la souris dit « i »,','L’éléphant dit « o » et tout le monde rit.','Dans la savane, on chante les voyelles,','Du matin jusqu’à la lune belle.'],
 3:['Le zèbre a des rayures, la tortue a sa carapace,','Chacun a sa couleur et chacun a sa place.','Moi, j’ai mon cahier et mon crayon doré,','Pour écrire un joli mot chaque journée.'],
 4:['Dix petits oiseaux sont perchés sur l’arbre,','Un s’envole, un s’envole, il en reste neuf.','Neuf petits oiseaux sont perchés sur l’arbre,','Un s’envole encore, et puis il en reste huit.'],
 5:['Une dizaine, deux dizaines,','Je fais des paquets de dix.','Les bâtons sont bien rangés,','Les unités restent au bout.'],
 6:['Deux et deux font quatre, c’est facile !','Trois et trois font six, c’est du gâteau.','Quatre et quatre font huit, je l’affirme,','Cinq et cinq font dix, bravo, bravo !'],
 7:['Aujourd’hui, c’est le grand défi,','Je respire, je souris.','Je lis, je compte, je réfléchis,','Et je suis fier de moi aujourd’hui.'],
 8:['Il y avait cinq crocodiles dans la rivière,','Un a plongé, il en reste quatre.','Il y avait quatre crocodiles dans la rivière,','Un est parti, il en reste trois.'],
 9:['Le double de un, c’est deux,','Le double de deux, c’est quatre.','Le double de trois, c’est six,','Et ça, c’est un jeu pour moi !'],
 10:['Le matin, je compte jusqu’à cinquante,','Cinq paquets de dix, ça m’enchante.','Quarante, quarante et un, quarante-deux,','Je compte, je compte, je suis heureux.'],
 11:['Dans le panier, il y a des fruits,','Trois pommes et deux poires aussi.','Trois et deux, ça fait cinq,','Je résous le problème d’un seul élan.'],
 12:['La girafe est grande et le suricate petit,','Le long serpent glisse sous le buisson.','Qui est devant ? Qui est derrière ?','Je regarde bien : à gauche, à droite !'],
 13:['Le carré a quatre côtés égaux,','Le triangle en a trois, pas un de plus.','Le rond tourne et ne s’arrête pas,','Je dessine des formes dans le sable.'],
 14:['Quatorze jours, quatorze animaux,','Mon album est presque complet.','J’ai lu, j’ai compté, j’ai écrit,','Je suis un champion de la savane !']
};
/* histoires courtes (compréhension) : texte + 2 questions */
const STORY=[
 {t:'Zuri la girafe a faim. Elle mange des feuilles. Le soleil se lève.',qs:[{q:'Qui a faim ?',o:['🦒 Zuri','🐘 L’éléphant','🦁 Le lion'],a:0},{q:'Que mange Zuri ?',o:['🍃 Des feuilles','🍎 Des pommes','🍪 Des biscuits'],a:0}]},
 {t:'Tom a un ballon rouge. Il joue avec Léa dans le jardin. Le ballon saute sur le mur.',qs:[{q:'De quelle couleur est le ballon ?',o:['🔴 Rouge','🔵 Bleu','🟢 Vert'],a:0},{q:'Où joue Tom ?',o:['🌳 Dans le jardin','🏠 Dans la maison','🏖️ Sur la plage'],a:0}]},
 {t:'Mina a un petit chat. Il s’appelle Minou. Minou aime le lait et dort sur le lit.',qs:[{q:'Comment s’appelle le chat ?',o:['🐱 Minou','🐶 Rex','🐰 Lili'],a:0},{q:'Où dort Minou ?',o:['🛏️ Sur le lit','🌳 Dans l’arbre','🚗 Dans la voiture'],a:0}]},
 {t:'Sami a une tortue. Elle est très lente. Elle va au bout du jardin et mange une salade.',qs:[{q:'Quel animal a Sami ?',o:['🐢 Une tortue','🐟 Un poisson','🐦 Un oiseau'],a:0},{q:'Que mange la tortue ?',o:['🥗 Une salade','🍫 Du chocolat','🍕 Une pizza'],a:0}]},
 {t:'Maman fait un gâteau. Nina met la farine. Papa met les cerises. Le gâteau est bon !',qs:[{q:'Qui fait le gâteau ?',o:['👩 Maman','👨 Papa','👴 Papi'],a:0},{q:'Que met Papa ?',o:['🍒 Des cerises','🍌 Des bananes','🍓 Des fraises'],a:0}]},
 {t:'Le lion dort sous un grand arbre. Un oiseau chante. Le lion se réveille et dit merci.',qs:[{q:'Qui dort sous l’arbre ?',o:['🦁 Le lion','🐘 L’éléphant','🐒 Le singe'],a:0},{q:'Qui chante ?',o:['🐦 Un oiseau','🐸 Une grenouille','🐝 Une abeille'],a:0}]},
 {t:'Aujourd’hui, Lou a un défi. Il lit un mot, puis un autre. Il est content : il a tout réussi !',qs:[{q:'Que fait Lou ?',o:['📖 Il lit des mots','🏊 Il nage','🚲 Il fait du vélo'],a:0},{q:'Comment est Lou à la fin ?',o:['😀 Content','😢 Triste','😴 Fatigué'],a:0}]},
 {t:'Le soir, la lune brille. Le hibou ouvre les yeux. Il vole au-dessus de la savane.',qs:[{q:'Quand se passe l’histoire ?',o:['🌙 Le soir','☀️ Le matin','🌧️ Sous la pluie'],a:0},{q:'Qui vole ?',o:['🦉 Le hibou','🐄 La vache','🐢 La tortue'],a:0}]},
 {t:'Thandi va au marché. Elle achète trois bananes et deux citrons. Elle rentre avec son panier.',qs:[{q:'Où va Thandi ?',o:['🛒 Au marché','🏫 À l’école','🏊 À la piscine'],a:0},{q:'Qu’achète Thandi ?',o:['🍌 Des bananes','🍫 Du chocolat','🍕 Une pizza'],a:0}]},
 {t:'Un petit lapin cherche une carotte. Il regarde sous le sapin. Il la trouve près de la maison !',qs:[{q:'Que cherche le lapin ?',o:['🥕 Une carotte','🍎 Une pomme','🍪 Un biscuit'],a:0},{q:'Où la trouve-t-il ?',o:['🏠 Près de la maison','🌲 Sur le sapin','🌊 Dans la mer'],a:0}]},
 {t:'Le roi a un cheval blanc. Il met son chapeau doré. Ils partent voir la montagne.',qs:[{q:'Qui a un cheval blanc ?',o:['🤴 Le roi','👩 Maman','🧒 Tom'],a:0},{q:'Où vont-ils ?',o:['⛰️ Voir la montagne','🏖️ À la plage','🏫 À l’école'],a:0}]},
 {t:'La souris voit un fromage sur la table. Elle monte sur la chaise. Mais le chat arrive !',qs:[{q:'Que voit la souris ?',o:['🧀 Un fromage','🍰 Un gâteau','🥕 Une carotte'],a:0},{q:'Qui arrive à la fin ?',o:['🐱 Le chat','🐶 Le chien','🐴 Le cheval'],a:0}]},
 {t:'Au bord de la rivière, un crocodile dort. Une petite tortue passe sans bruit. Elle a de la chance !',qs:[{q:'Qui dort ?',o:['🐊 Le crocodile','🦓 Le zèbre','🐘 L’éléphant'],a:0},{q:'Qui passe sans bruit ?',o:['🐢 La tortue','🦁 Le lion','🐒 Le singe'],a:0}]},
 {t:'C’est le grand défi final ! Léa a lu, compté et écrit pendant quatorze jours. Elle a tous ses autocollants.',qs:[{q:'Combien de jours Léa a-t-elle travaillé ?',o:['1️⃣4️⃣ Quatorze jours','7️⃣ Sept jours','2️⃣ Deux jours'],a:0},{q:'Que reçoit Léa ?',o:['⭐ Des autocollants','🚗 Une voiture','🏠 Une maison'],a:0}]}
];
const STICKERS=[['🦁','Lion'],['🐘','Éléphant'],['🦏','Rhinocéros'],['🐃','Buffle'],['🐆','Léopard'],['🦓','Zèbre'],['🦛','Hippopotame'],['🦜','Perroquet'],['🐢','Tortue'],['🦩','Flamant rose'],['🐒','Singe'],['🐊','Crocodile'],['🦅','Aigle'],['🦉','Hibou']];
