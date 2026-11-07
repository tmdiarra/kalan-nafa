/* Inventaire des phrases prononcées : écrit voicedata/voice_items.json */
const fs=require('fs');
const src=['curriculum.js','content.js','content2.js','gen.js','genfr.js','genma.js','glyphs.js','nodes.js','engine.js','voicekey.js'].map(f=>fs.readFileSync('src/'+f,'utf8')).join('\n');
const E=new Function(src+';return {NODES,NG,rawItem,RNG,FICHES,vSplit,vKey,PLACEMENT,MOVES:typeof MOVES!=="undefined"?MOVES:[]};')();
const N=+process.argv[2]||400;const M=new Map();
function add(t,lang,w){lang=/^en/i.test(lang||'')?'en':'fr';E.vSplit(t).forEach(s=>{const k=E.vKey(lang,s);const o=M.get(k)||{k,lang,text:s,freq:0};o.freq+=w||1;M.set(k,o);});}
E.NODES.forEach(n=>{if(!E.NG[n.id])return;for(const tier of ['guided','independent','review'])for(let k=0;k<N;k++){let it;try{it=E.rawItem(n.id,E.RNG(k*7919+13),tier);}catch(e){continue;}
 const lg=it.sayLang||'fr';add(it.say,lg);if(it.ctx)add(it.ctx,lg);if(it.type==='build'&&it.target)it.target.forEach(t=>add(t,'fr',.5));if(it.type==='say')add(it.text,lg);
 if(it.type==='choice'&&it.o&&it.a!=null&&it.o[it.a]&&it.o[it.a].t&&it.o[it.a].t.length<26)add(it.o[it.a].t,lg,.3);}});
const EXTRA=['Bravo !','Super !','Bien joué !','Génial !','Tu as trouvé !','Excellent !','Magnifique !','Quête réussie ! Bravo !','Bravo, la quête est finie !','Presque ! On réessaie bientôt.','Bravo, tu as bougé !','Tu veux arrêter ?','Bienvenue dans la savane ! Choisis ton compagnon.','Une petite quête pour savoir ce que tu connais déjà.','Lis bien, puis touche la bonne image.','Compte avec moi :','Où va','Regarde, je trace.','Mets','jetons de plus.','Il manque','C’est trop.','Salut ! Je suis Zuri.','Tu as besoin d’aide ?'];
EXTRA.forEach(t=>add(t,'fr',60));
Object.values(E.FICHES).forEach(f=>add(f.goalFr,'fr',2));
E.MOVES.forEach(m=>add(m[0],'fr',3));
for(let i=0;i<=100;i++)add(String(i),'fr',40);
'abcdefghijklmnopqrstuvwxyz'.split('').forEach(c=>add(c,'fr',20));
const arr=[...M.values()];fs.writeFileSync('voicedata/voice_items.json',JSON.stringify(arr));
console.log('items',arr.length,'chars',arr.reduce((a,x)=>a+x.text.length,0));
