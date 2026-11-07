/* ===== COURS : étagères (français, maths, découverte, histoires, comptines), leçons illustrées, histoires, comptines ===== */
STORIES.forEach(u=>{u.cat=u.cat||_CAT[u.id]||'Animaux';u.lvl=u.lvl||1;});
const LIBRARY=STORIES.concat(BOOKS);
const SHELVES=[
 {id:'FR',name:'Français',ic:'📖',units:COURSES_FR.map(u=>Object.assign({kind:'lesson'},u)),blurb:'Sons, lettres, lecture et grammaire'},
 {id:'MA',name:'Maths',ic:'🔢',units:COURSES_MA.map(u=>Object.assign({kind:'lesson'},u)),blurb:'Nombres, calculs, formes et mesures'},
 {id:'DE',name:'Découvrir',ic:'🌍',units:COURSES_DE.map(u=>Object.assign({kind:'lesson',cat:'Vivre ensemble'},u)).concat(DOCS.map(u=>Object.assign({kind:'lesson'},u))),blurb:'Le monde, la nature, le corps et l’anglais'},
 {id:'LI',name:'Bibliothèque',ic:'📚',units:LIBRARY,blurb:'Des livres à écouter et à lire, avec des questions'},
 {id:'CO',name:'Comptines',ic:'🎶',units:RHYMES,blurb:'Chante et répète avec Zuri'}];
const FREE_BOOKS=[
 {n:'StoryWeaver',u:'https://storyweaver.org.in/',d:'Des milliers d’albums illustrés gratuits dans de nombreuses langues, à lire en ligne. Choisir la langue française dans les filtres.',t:'Albums illustrés'},
 {n:'Bibliothèque numérique des enfants (BnF)',u:'https://enfants.bnf.fr/',d:'Un site de la Bibliothèque nationale de France pour les 6–12 ans : livres anciens à feuilleter, jeux et visites.',t:'Livres et jeux'},
 {n:'Gallica (BnF)',u:'https://gallica.bnf.fr/',d:'La grande bibliothèque numérique gratuite de la BnF. On y trouve des abécédaires anciens et des contes illustrés (Perrault, Andersen).',t:'Contes et abécédaires'},
 {n:'International Children’s Digital Library',u:'https://www.childrenslibrary.org/',d:'Plus de quatre mille livres illustrés numérisés, dans plus de soixante langues, gratuits à lire en ligne.',t:'Albums du monde entier'},
 {n:'Projet Gutenberg',u:'https://www.gutenberg.org/',d:'Des milliers de livres du domaine public à lire ou télécharger, dont des contes pour enfants en français. Les éditions sont souvent anciennes : à lire avec un adulte.',t:'Contes classiques'},
 {n:'Global Digital Library',u:'https://digitallibrary.io/',d:'Des livres de lecture pour les premières années, sous licence ouverte, dans de nombreuses langues. Vérifier la langue française dans la recherche.',t:'Premières lectures'},
 {n:'African Storybook',u:'https://africanstorybook.org/',d:'Des albums illustrés gratuits en langues africaines et dans d’autres langues, pour les enfants de 2 à 10 ans.',t:'Histoires d’Afrique'},
 {n:'Ebooks libres et gratuits',u:'https://www.ebooksgratuits.com/',d:'Livres libres de droits à télécharger, classés par genre, dont une rubrique jeunesse (contes, romans).',t:'Livres libres de droits'},
 {n:'Wikisource en français',u:'https://fr.wikisource.org/',d:'Bibliothèque libre de textes du domaine public, dont les contes de Perrault et de Grimm.',t:'Textes du domaine public'}];
const UNIT_BY={};SHELVES.forEach(s=>s.units.forEach(u=>{u.shelf=s.id;UNIT_BY[u.id]=u;}));
const cprog=id=>(S.game.cours||{})[id]||null;
function unitReady(u){if(u.kind!=='lesson'||!NBY[u.node])return true;return started(u.node)||unlockedNode(u.node);}
function booksRead(){return LIBRARY.filter(u=>(cprog(u.id)||{}).done).length;}
function unitsDone(){return Object.keys(S.game.cours||{}).filter(k=>S.game.cours[k].done&&UNIT_BY[k]).length;}
function completeUnit(id,ok,n){const g=S.game;g.cours=g.cours||{};const p=g.cours[id]||(g.cours[id]={done:0,n:0,best:0});const first=!p.done;
 const good=n?ok>=Math.ceil(n*.7):true,mid=n?ok>=Math.ceil(n*.4):true;let stars=first?(good?3:mid?2:1):(good?1:0);
 p.done=1;p.n++;p.best=Math.max(p.best||0,n?Math.round(ok*100/n):100);p.at=Date.now();g.stars+=stars;const gems=first?1:0;g.gems+=gems;
 const u=UNIT_BY[id];if(u&&u.node&&NBY[u.node]){try{endSessionFor(u.node);}catch(e){}touch('state/nodes');}
 let mile=0;if(u&&u.kind==='story'&&first){const n=booksRead();if([3,5,10,15,20,25].indexOf(n)>=0){mile=n;g.gems+=2;}}
 touch('state/game');return {stars,gems:gems+(mile?2:0),tro:[],med:[],mastered:[],course:u?u.kind:'lesson',first,mile};}
let L=null;
function openUnit(id){const u=UNIT_BY[id];if(!u)return;L={u,si:0};go('lesson',id);}
function practiceSpecs(u){const seed='CR'+u.id+Date.now(),sp=[];for(let i=0;i<8;i++)sp.push(mkSpec(u.node,i<2?'guided':'independent',seed+i,null,0));return sp;}
function storyItems(u){const r=RNG(hashStr(u.id+TODAY()+Date.now()));return u.qs.map(q=>{const idx=q[1].map((_,i)=>i);for(let i=idx.length-1;i>0;i--){const j=r.int(0,i);[idx[i],idx[j]]=[idx[j],idx[i]];}
  const o=idx.map(i=>({h:'<span class="em">'+q[1][i][0]+'</span> '+q[1][i][1],t:q[1][i][1]}));return {type:'choice',say:q[0],txt:q[0],o,a:idx.indexOf(q[2]),cols:1,e:q[3],sk:'Compréhension',fk:null,node:null,tier:'guided'};});}
function startCoursePractice(u){const items=u.qs?storyItems(u):materialize(practiceSpecs(u));
 if(!items.length){const rw=completeUnit(u.id,1,1);Q={mode:'course',u,items:[],i:0,res:[],timers:[],start:Date.now(),title:{t:u.t,s:'',ic:u.ic},rw};go('result');return;}
 Q={mode:'course',u,items,i:0,res:[],timers:[],start:Date.now(),title:{t:u.t,s:u.qs?'Questions':'Je m’entraîne',ic:u.ic},nodes:u.node?[u.node]:[]};go('quest');}
function finishRhyme(u){const rw=completeUnit(u.id,1,1);Q={mode:'course',u,items:[],i:0,res:[],timers:[],start:Date.now(),title:{t:u.t,s:'',ic:u.ic},rw};go('result');}

VIEWS.courses=root=>{
 const sel=APP.arg&&SHELVES.some(s=>s.id===APP.arg)?APP.arg:(APP.shelf||'FR');APP.shelf=sel;const sh=SHELVES.find(s=>s.id===sel);
 const locked=capLock();const done=sh.units.filter(u=>(cprog(u.id)||{}).done).length;
 const cats=[];sh.units.forEach(u=>{if(u.cat&&cats.indexOf(u.cat)<0)cats.push(u.cat);});
 APP.cats=APP.cats||{};let cat=APP.cats[sel]||'';if(cat&&cats.indexOf(cat)<0)cat='';
 const list=sh.units.filter(u=>!cat||u.cat===cat);
 const next=sh.units.find(u=>!(cprog(u.id)||{}).done&&unitReady(u));
 const rows=list.map(u=>{const p=cprog(u.id)||{},open=unitReady(u);const tag=p.done?'<span class="badge ok">✓ '+(u.kind==='story'?'Lu':'Fait')+(p.n>1?' ×'+p.n:'')+'</span>':!open?'<span class="badge">Plus tard</span>':u===next?'<span class="badge new">À faire</span>':'<span class="badge">Ouvert</span>';
  const lv=u.lvl?' · '+'⭐'.repeat(u.lvl)+'<span class="dim">'+'⭐'.repeat(3-u.lvl)+'</span>':'';
  const kind=u.kind==='story'?'Livre · '+u.pages.length+' pages'+lv:u.kind==='rhyme'?'Comptine · '+u.lines.length+' vers':(u.cat&&sel==='DE'?u.cat+' · ':'')+(u.qs?'Documentaire · '+u.s.length+' écrans':'Leçon · '+u.s.length+' étapes + exercices');
  return '<button class="urow'+(p.done?' done':'')+(locked?' lock':'')+(!open?' later':'')+(u===next?' next':'')+'" data-u="'+u.id+'" '+(locked?'disabled':'')+'><span class="ui">'+u.ic+'</span><span class="ut"><b>'+$esc(u.t)+'</b><small>'+kind+'</small></span>'+tag+'</button>';}).join('');
 const nb=booksRead(),nbt=LIBRARY.length;
 shell(root,'courses','<h1 class="sect">Mes cours</h1><p class="muted">Ouvre ce que tu veux, quand tu veux. Les leçons marquées « À faire » sont les plus utiles en ce moment.</p>'
  +'<div class="shelves" role="tablist">'+SHELVES.map(s=>'<button class="shelf'+(s.id===sel?' on':'')+'" role="tab" data-sh="'+s.id+'"><span>'+s.ic+'</span>'+s.name+'</button>').join('')+'</div>'
  +(sel==='LI'?'<section class="card readlog"><div class="rl"><span class="rbig">📖</span><div><b>Mon carnet de lecture</b><p class="small muted">'+nb+' livre'+(nb>1?'s':'')+' lu'+(nb>1?'s':'')+' sur '+nbt+(nb>=20?' · Super lecteur !':nb>=10?' · Grand lecteur !':nb>=5?' · Bon lecteur !':nb>=3?' · Petit lecteur !':'')+'</p></div></div><div class="bar"><i style="width:'+Math.round(nb*100/nbt)+'%"></i></div><p class="small muted">Chaque livre terminé s’ajoute au carnet. Cadeau à 3, 5, 10, 15, 20 et 25 livres.</p></section>':
   '<section class="card shelfh"><div><b>'+sh.ic+' '+sh.name+'</b><p class="small muted">'+sh.blurb+'</p></div><div class="shp"><span class="bar"><i style="width:'+Math.round(done*100/sh.units.length)+'%"></i></span><small>'+done+' sur '+sh.units.length+'</small></div></section>')
  +(cats.length>1?'<div class="cats" role="tablist"><button class="cat'+(!cat?' on':'')+'" data-cat="">Tout</button>'+cats.map(c=>'<button class="cat'+(c===cat?' on':'')+'" data-cat="'+$esc(c)+'">'+$esc(c)+'</button>').join('')+'</div>':'')
  +(locked?'<p class="muted small center">Assez travaillé pour aujourd’hui : les cours reviennent demain.</p>':'')
  +'<div class="ulist">'+rows+'</div>'
  +(sel==='LI'?'<section class="card morebooks"><b>🔗 Encore plus de livres gratuits</b><p class="small muted">Des bibliothèques en ligne pour lire avec un adulte. Maintiens le bouton pour les ouvrir.</p>'+holdButton('Maintenir pour ouvrir (adulte)','')+'</section>':''));
 $qa('[data-sh]',root).forEach(b=>b.onclick=()=>{sfx('tap');APP.arg=null;APP.shelf=b.dataset.sh;render();});
 $qa('[data-cat]',root).forEach(b=>b.onclick=()=>{sfx('tap');APP.cats[sel]=b.dataset.cat;render();});
 $qa('[data-u]',root).forEach(b=>b.onclick=()=>{ac();sfx('tap');gate(()=>openUnit(b.dataset.u));});
 if(sel==='LI')bindHold(root,()=>go('freebooks'));
};
function freeBooksHtml(){return '<div class="fblist">'+FREE_BOOKS.map(f=>'<a class="fb" href="'+f.u+'" target="_blank" rel="noopener noreferrer"><b>'+$esc(f.n)+'</b><span class="ftag">'+$esc(f.t)+'</span><span class="small muted">'+$esc(f.d)+'</span><span class="small flink">'+$esc(f.u.replace(/^https?:\/\//,'').replace(/\/$/,''))+' ↗</span></a>').join('')+'</div><p class="small muted">Ces sites sont gratuits. Leur contenu change : l’offre en français peut varier. Les livres s’ouvrent dans un nouvel onglet, hors de l’application.</p>';}
VIEWS.freebooks=root=>{shell(root,'courses','<button class="back" data-back>← Bibliothèque</button><h1 class="sect">Livres gratuits à lire avec un adulte</h1>'+freeBooksHtml());$q('[data-back]').onclick=()=>{APP.arg='LI';go('courses','LI');};};

VIEWS.lesson=root=>{
 if(!L||!L.u){go('courses');return;}const u=L.u;root.className='fullq';
 const lang=u.lang||'fr';
 const back=()=>{stopSpeak();L=null;go('courses');};
 if(u.kind==='rhyme'){
  root.innerHTML='<div class="wrap qwrap lsn"><div class="qhead"><button class="icon" data-quit aria-label="Quitter">✕</button><div class="ltitle">'+$esc(u.t)+'</div><span></span></div>'
   +'<div class="ill">'+u.ic+'</div><div class="verses">'+u.lines.map((l,i)=>'<p class="vl" data-l="'+i+'">'+$esc(l)+'</p>').join('')+'</div>'
   +'<div class="row center"><button class="btn big" data-sing>🔊 Chante avec moi</button><button class="btn ghost big" data-end>J’ai chanté !</button></div></div>';
  let tok=0;const sing=async()=>{ac();const my=++tok;for(let i=0;i<u.lines.length;i++){if(my!==tok||APP.view!=='lesson')return;$qa('.vl',root).forEach((e,j)=>e.classList.toggle('on',j===i));await speak(u.lines[i],.85);if(my!==tok)return;await wait(250);}$qa('.vl',root).forEach(e=>e.classList.remove('on'));};
  $q('[data-sing]',root).onclick=()=>{sfx('tap');sing();};$q('[data-end]',root).onclick=()=>{tok++;sfx('star');finishRhyme(u);};$q('[data-quit]',root).onclick=()=>{tok++;back();};
  setTimeout(()=>{if(APP.view==='lesson'&&L&&L.u===u)sing();},500);return;}
 const slides=u.kind==='story'?u.pages:u.s;const n=slides.length,sl=slides[L.si],last=L.si===n-1;
 const chips=(sl[2]||[]);
 root.innerHTML='<div class="wrap qwrap lsn"><div class="qhead"><button class="icon" data-quit aria-label="Quitter">✕</button><div class="dots" aria-label="Page '+(L.si+1)+' sur '+n+'">'+slides.map((_,i)=>'<i class="'+(i<L.si?'ok':i===L.si?'cur':'')+'"></i>').join('')+'</div><span class="ltitle sm">'+(L.si+1)+' / '+n+'</span></div>'
  +'<div class="ill'+(u.kind==='story'?' story':'')+'">'+sl[0]+'</div>'
  +(sl[3]?'<div class="lbig">'+$esc(sl[3])+'</div>':'')
  +'<p class="lt">'+$esc(sl[1])+'</p>'
  +(chips.length?'<div class="lchips">'+chips.map((c,i)=>'<button class="lchip" data-c="'+i+'">'+$esc(c)+'</button>').join('')+'</div>':'')
  +'<div class="row center lnav">'+(L.si>0?'<button class="btn ghost" data-prev>← Avant</button>':'')+'<button class="btn ghost" data-again>🔊 Réécouter</button><button class="btn big" data-next>'+(last?(u.kind==='story'?'Les questions →':'Je m’entraîne !'):'Suivant →')+'</button></div></div>';
 const say=()=>speak(sl[1],.85,'fr');
 $q('[data-quit]',root).onclick=back;$q('[data-again]',root).onclick=()=>{ac();say();};
 $qa('[data-c]',root).forEach(b=>b.onclick=()=>{ac();sfx('tap');speak(chips[+b.dataset.c],.8,lang);b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),400);});
 const pv=$q('[data-prev]',root);if(pv)pv.onclick=()=>{sfx('tap');L.si--;render();};
 $q('[data-next]',root).onclick=()=>{ac();sfx('tap');if(last){stopSpeak();startCoursePractice(u);}else{L.si++;render();}};
 setTimeout(()=>{if(APP.view==='lesson'&&L&&L.u===u)say();},350);
};
