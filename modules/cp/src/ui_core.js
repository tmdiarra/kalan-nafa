/* ===== COUCHE APP : audio, parole, persistance, navigation, séance ===== */
const $q=(s,e)=>(e||document).querySelector(s);
const $qa=(s,e)=>[].slice.call((e||document).querySelectorAll(s));
const APP={view:'boot',arg:null,sync:'local',db:null,canWrite:true,parent:false,pend:{learn:0,play:0},last:Date.now(),tab:{}};
let ROOT=null,Q=null;
const STAGE_NAMES=['Tout petit','Petit explorateur','Jeune aventurier','Grand protecteur','Légende de la savane'];
const PERIOD_NAMES=CUR.meta.periods.map(p=>p.name);

/* ---------- audio : effets sonores ---------- */
let AC=null;
function ac(){if(AC===null){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){AC=false;}}if(AC&&AC.state==='suspended'){try{AC.resume();}catch(e){}}return AC;}
function tone(f,t0,d,type,vol){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),n=a.currentTime+t0;o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(vol||.15,n+.02);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(a.destination);o.start(n);o.stop(n+d+.05);}
const SFX={ok:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.09,.28,'triangle',.16)),soft:()=>{tone(311,0,.25,'sine',.1);tone(262,.13,.32,'sine',.08);},pop:()=>tone(660,0,.09,'sine',.12),star:()=>[784,988,1175,1568].forEach((f,i)=>tone(f,i*.1,.32,'triangle',.15)),win:()=>[523,659,784,659,784,1047,1319].forEach((f,i)=>tone(f,i*.12,.34,'triangle',.16)),tap:()=>tone(440,0,.05,'sine',.08)};
function sfx(k){if(S.cfg.sound===false)return;try{if(SFX[k])SFX[k]();}catch(e){}}

/* ---------- persistance : base de données de la page + copie locale ---------- */
/* Plusieurs enfants : chaque enfant a ses propres données ; les réglages de l'appareil (code parent, son, voix) sont partagés.
   Enfant « k1 » = anciennes données (chemins d'origine) ; les autres sont sous kids/<id>/… */
const SHARED_KEYS=['pin','pinLock','sound','voice','natural','ttsVoice'];
const LSS='safari-cp-shared',LSA='safari-cp-active',LSD='safari-cp-device';
const KIDS={list:[{id:'k1',name:'',species:''}],shared:{},ts:0,saved:''};let KID=null;
const kp=id=>id==='k1'?'':'kids/'+id+'/';const LSK=id=>id==='k1'?LS:LS+'-'+id;
const DIRTY=new Set();let saveT=null,flushing=false;
const snap=()=>({cfg:S.cfg,nodes:S.nodes,game:S.game,days:S.days});
const jclone=v=>JSON.parse(JSON.stringify(v));
function lsSave(){if(!KID)return;try{localStorage.setItem(LSK(KID),JSON.stringify(Object.assign(snap(),{ts:S.cfg.ts||0})));}catch(e){}}
function lsLoad(id){try{const s=localStorage.getItem(LSK(id||KID));return s?JSON.parse(s):null;}catch(e){return null;}}
function setSync(v){APP.sync=v;const e=$q('#syncdot');if(e){e.className='dot '+(v==='ok'?'on':v==='err'||v==='readonly'?'err':'');e.parentNode.setAttribute('title',syncLabel());}}
const syncLabel=()=>({ok:'Enregistré en ligne',saving:'Enregistrement…',local:'Copie sur cet appareil',readonly:'Copie locale seulement (lecture seule en ligne)',err:'Enregistrement en ligne impossible : copie locale'})[APP.sync]||'';
const kidEntry=id=>KIDS.list.find(k=>k.id===id);
function sharedFromCfg(){const o={};SHARED_KEYS.forEach(k=>{if(S.cfg[k]!==undefined)o[k]=S.cfg[k];});return o;}
function syncKidEntry(){if(!KID)return;const e=kidEntry(KID);if(!e)return;e.name=S.cfg.name||'';e.species=S.cfg.species||'';try{e.stage=stageOf();e.stars=S.game.stars||0;e.streak=(S.game.streak&&S.game.streak.cur)||0;}catch(x){}}
function sharedDoc(){return {kids:KIDS.list,shared:KIDS.shared,ts:KIDS.ts};}
function sharedLsSave(){try{localStorage.setItem(LSS,JSON.stringify(sharedDoc()));}catch(e){}}
function sharedLsLoad(){try{const s=localStorage.getItem(LSS);return s?JSON.parse(s):null;}catch(e){return null;}}
persistHook=function(path){DIRTY.add(path);if(path!=='config/main')DIRTY.add('config/main');clearTimeout(saveT);saveT=setTimeout(flush,600);if(APP.db&&APP.canWrite)setSync('saving');};
function markShared(){DIRTY.add('config/shared');clearTimeout(saveT);saveT=setTimeout(flush,400);}
const WQ=[];
async function flush(){
 if(KID){S.cfg.ts=Date.now();lsSave();}else{for(const p of Array.from(DIRTY))if(p!=='config/shared')DIRTY.delete(p);}
 /* partie partagée : seulement si elle a changé */
 if(KID&&DIRTY.has('config/main')){KIDS.shared=sharedFromCfg();syncKidEntry();const cur=JSON.stringify([KIDS.list,KIDS.shared]);if(cur!==KIDS.saved){KIDS.saved=cur;KIDS.ts=Date.now();sharedLsSave();DIRTY.add('config/shared');}}
 if(!APP.db||!APP.canWrite){DIRTY.clear();return;}
 /* on copie TOUTES les écritures tout de suite dans une file : changer d'enfant ensuite ne peut rien mélanger */
 const P=KID?kp(KID):'',JK=KID;
 for(const p of Array.from(DIRTY)){let j=null;
   if(p==='config/shared')j=[p,'config/shared',jclone(sharedDoc()),null];
   else if(!KID)continue;
   else if(p==='config/main'){const cc=jclone(S.cfg);SHARED_KEYS.forEach(k=>delete cc[k]);j=[p,P+'config/main',cc,JK];}
   else if(p==='state/nodes')j=[p,P+'state/nodes',{n:jclone(S.nodes)},JK];
   else if(p==='state/game')j=[p,P+'state/game',jclone(S.game),JK];
   else if(p.indexOf('days/')===0){const k=p.slice(5);if(S.days[k])j=[p,P+p,jclone(S.days[k]),JK];}
   if(j){const i=WQ.findIndex(w=>w[1]===j[1]);if(i>=0)WQ.splice(i,1);WQ.push(j);}}
 DIRTY.clear();
 if(flushing||!WQ.length)return;
 flushing=true;let bad=false;
 while(WQ.length){const j=WQ.shift();
  try{await withTimeout(APP.db.doc(j[1]).set(j[2]),10000);}
  catch(e){bad=true;if(e&&(e.code==='invalid_argument'||e.code==='permission_denied'||e.code==='not_granted')){APP.canWrite=false;WQ.length=0;}
   else if(j[0]==='config/shared'||(j[3]&&KID===j[3]))DIRTY.add(j[0]);}}
 flushing=false;setSync(bad?(APP.canWrite?'err':'readonly'):'ok');if(bad&&APP.canWrite&&DIRTY.size){clearTimeout(saveT);saveT=setTimeout(flush,15000);}}
async function loadRemote(db,id){const out={},P=kp(id||KID);
 const c=await db.doc(P+'config/main').get();if(!c.exists)return null;out.cfg=c.data();
 const n=await db.doc(P+'state/nodes').get();out.nodes=n.exists?(n.data().n||{}):{};
 const g=await db.doc(P+'state/game').get();out.game=g.exists?g.data():{};
 out.days={};const d=await db.collection(P+'days').get();d.docs.forEach(x=>{out.days[x.id]=x.data();});
 return out;}
function adopt(o){S.cfg=Object.assign({},o.cfg||{},KIDS.shared);S.nodes=o.nodes||{};S.game=o.game||{};S.days=o.days||{};ensureState();}
const withTimeout=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),ms))]);
/* charge (ou crée) les données d'un enfant : copie locale d'abord, base en ligne si plus récente */
async function loadKid(id,quick){KID=id;const local=lsLoad(id);let remote=null;
 if(APP.db&&!APP.noRead){try{remote=await withTimeout(loadRemote(APP.db,id),local&&quick?quick:6000);}catch(e){remote=null;if(e&&e.message==='timeout')APP.noRead=true;}}
 if(remote&&(!local||(remote.cfg.ts||0)>=(local.ts||0))){adopt(remote);lsSave();setSync(APP.canWrite?'ok':'readonly');}
 else if(local){adopt(local);if(APP.db&&APP.canWrite){DIRTY.add('config/main');DIRTY.add('state/nodes');DIRTY.add('state/game');Object.keys(S.days).forEach(k=>DIRTY.add('days/'+k));clearTimeout(saveT);saveT=setTimeout(flush,800);}setSync(APP.db?(APP.canWrite?'saving':'readonly'):'local');}
 else{adopt({});const e=kidEntry(id);if(e){S.cfg.name=e.name||'';}setSync(APP.db?(APP.canWrite?'ok':'readonly'):'local');}
 try{localStorage.setItem(LSA,id);}catch(e){}}
async function loadAll(){
 try{if(window.claude&&claude.use){const db=await withTimeout(claude.use('db'),5000);if(db){APP.db=db;
   try{const u=await withTimeout(claude.use('user'),3000);if(u&&u.can){const w=u.can('data.write');if(w===false)APP.canWrite=false;}}catch(e){}}}}catch(e){}
 /* partie partagée : liste des enfants + réglages de l'appareil */
 let ls=sharedLsLoad(),rs=null;if(APP.db){try{const d=await withTimeout(APP.db.doc('config/shared').get(),5000);if(d.exists)rs=d.data();}catch(e){if(e&&e.message==='timeout')APP.noRead=true;}}
 let sh=rs&&(!ls||(rs.ts||0)>=(ls.ts||0))?rs:ls;
 if(sh&&sh.kids&&sh.kids.length){KIDS.list=sh.kids;KIDS.shared=sh.shared||{};KIDS.ts=sh.ts||0;}
 else{ /* première ouverture après la mise à jour : les anciennes données deviennent l'enfant « k1 » */
  let old=lsLoad('k1');if(!old&&APP.db&&!APP.noRead){try{old=await withTimeout(loadRemote(APP.db,'k1'),8000);}catch(e){old=null;}}
  KIDS.list=[{id:'k1',name:(old&&old.cfg&&old.cfg.name)||'',species:(old&&old.cfg&&old.cfg.species)||''}];KIDS.shared={};
  if(old&&old.cfg)SHARED_KEYS.forEach(k=>{if(old.cfg[k]!==undefined)KIDS.shared[k]=old.cfg[k];});KIDS.ts=Date.now();}
 KIDS.saved=JSON.stringify([KIDS.list,KIDS.shared]);sharedLsSave();if(APP.db&&APP.canWrite&&!rs){DIRTY.add('config/shared');saveT=setTimeout(flush,800);}
 /* plusieurs enfants : on demande toujours « qui joue ? », sauf si ce parent a attribué cet appareil à un enfant */
 let act=null;try{act=localStorage.getItem(LSD);}catch(e){}
 if(KIDS.list.length===1)act=KIDS.list[0].id;else if(!KIDS.list.some(k=>k.id===act))act=null;
 if(act)await loadKid(act);else{KID=null;adopt({});}
 return act;}
async function switchKid(id,to,fresh){flushTime();clearTimeout(saveT);const pending=flush();Q=null;try{L=null;}catch(e){}if(typeof stopSpeak==='function')stopSpeak();
 if(fresh){KID=id;adopt({});const e=kidEntry(id);if(e)S.cfg.name=e.name||'';setSync(APP.db?(APP.canWrite?'ok':'readonly'):'local');try{localStorage.setItem(LSA,id);}catch(x){}}
 else{await loadKid(id,1500);}
 pending.catch(()=>{});
 if(!S.cfg.species)S.cfg.species='giraffe';APP.tab={};document.body.removeAttribute('data-role');go(to&&S.cfg.placed?to:S.cfg.placed?'home':'setup');}
function addKid(name){try{const n=KIDS.list.reduce((m,k)=>Math.max(m,+k.id.slice(1)||0),0)+1;const id='k'+n;KIDS.list.push({id,name:name||'',species:''});KIDS.ts=Date.now();KIDS.saved='';sharedLsSave();DIRTY.add('config/shared');
 return switchKid(id,null,true);}catch(e){return Promise.reject(e);}}
async function purgeRemote(id){if(!APP.db||!APP.canWrite||APP.noRead)return;const P=kp(id);
 for(const p of ['config/main','state/nodes','state/game']){try{await withTimeout(APP.db.doc(P+p).delete(),6000);}catch(e){}}
 try{const d=await withTimeout(APP.db.collection(P+'days').get(),6000);for(const x of d.docs){try{await withTimeout(APP.db.doc(P+'days/'+x.id).delete(),6000);}catch(e){}}}catch(e){}}
/* supprime un enfant : immédiat sur l'écran, nettoyage en ligne ensuite en arrière-plan */
async function removeKid(id){if(KIDS.list.length<2||!kidEntry(id))return false;
 const was=id===KID;if(was){clearTimeout(saveT);DIRTY.clear();KID=null;APP.pend.learn=0;APP.pend.play=0;}else{try{await flush();}catch(e){}}
 try{localStorage.removeItem(LSK(id));}catch(e){}
 try{if(localStorage.getItem(LSD)===id)localStorage.removeItem(LSD);if(localStorage.getItem(LSA)===id)localStorage.removeItem(LSA);}catch(e){}
 KIDS.list=KIDS.list.filter(k=>k.id!==id);KIDS.ts=Date.now();KIDS.saved='';sharedLsSave();DIRTY.add('config/shared');
 purgeRemote(id);
 if(was){await switchKid(KIDS.list[0].id,'parent');}else{try{await flush();}catch(e){}go('parent');}
 return true;}

/* ---------- temps d'écran : apprendre ou jouer ---------- */
function flushTime(){if(!KID){APP.pend.learn=0;APP.pend.play=0;return;}['learn','play'].forEach(k=>{if(APP.pend[k]>0){addTime(k,APP.pend[k]);APP.pend[k]=0;}});}
setInterval(()=>{if(document.visibilityState!=='visible'||Date.now()-APP.last>60000)return;if(APP.view==='boot'||APP.view==='setup'||APP.view==='who'||APP.parent)return;
 const k=(APP.view==='quest'||APP.view==='placement'||APP.view==='lesson')?'learn':'play';APP.pend[k]++;if(APP.pend[k]>=10){addTime(k,APP.pend[k]);APP.pend[k]=0;}
 if(k==='learn')updateCapChip();},1000);
['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{APP.last=Date.now();},{passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){flushTime();if(KID)flush();stopSpeak();}else if(APP.dayShown!==TODAY()&&(APP.view==='home')){render();}});
window.addEventListener('pagehide',()=>{if(!KID)return;flushTime();S.cfg.ts=Date.now();lsSave();syncKidEntry();KIDS.shared=sharedFromCfg();sharedLsSave();});
const learnToday=()=>(dayRec(TODAY()).learn||0)+APP.pend.learn;
const capMin=()=>S.cfg.cap||15;
const capHit=()=>learnToday()>=capMin()*60;
const capMode=()=>S.cfg.capMode||'free';           /* free = l'enfant peut continuer ; ask = il confirme ; stop = verrouillé */
const capLock=()=>capHit()&&capMode()==='stop';
const overBy=()=>Math.max(0,Math.floor((learnToday()-capMin()*60)/60));
function updateCapChip(){const e=$q('#capchip');if(e){const m=Math.floor(learnToday()/60);e.textContent=m+' / '+capMin()+' min';}}

/* ---------- navigation ---------- */
function go(v,arg){flushTime();stopSpeak();if(Q&&Q.timers)Q.timers.forEach(clearTimeout);APP.view=v;APP.arg=arg||null;APP.parent=(v==='parent'||v==='pin');render();window.scrollTo(0,0);}
function render(){if(!ROOT)return;APP.dayShown=TODAY();const f=VIEWS[APP.view]||VIEWS.home;ROOT.className='';ROOT.innerHTML='';f(ROOT);}
const NAV=[['home','Aujourd’hui','🏠'],['courses','Cours','🎓'],['map','Carte','🗺️'],['camp','Camp','⛺'],['zuri','Zuri','🦒'],['trophies','Trophées','🏆']];
function companionSvg(stage,opt){return animalSVG(S.cfg.species||'giraffe',stage||stageOf(),S.game.worn,opt);}
function zName(){return S.cfg.zname||SPECIES[S.cfg.species||'giraffe'].n;}
function chips(){const g=S.game;return '<div class="chips"><span class="chip flame" title="Série de jours">🔥 <b>'+g.streak.cur+'</b></span><span class="chip" title="Étoiles">⭐ <b>'+g.stars+'</b></span><span class="chip" title="Gemmes">💎 <b>'+g.gems+'</b></span></div>';}
function shell(root,view,inner){
 root.innerHTML='<div class="wrap"><header class="top"><div class="brand"><span class="logo">🦒</span><span class="bt">Safari CP</span><span><small><span class="syncw" title="'+$esc(syncLabel())+'"><i id="syncdot" class="dot '+(APP.sync==='ok'?'on':APP.sync==='err'||APP.sync==='readonly'?'err':'')+'"></i></span><span class="bn"> '+$esc(S.cfg.name||'')+'</span></small></span></div>'+chips()+'<button class="icon whob" data-who aria-label="Changer d’enfant ou ajouter un enfant">👥</button>'+'<button class="icon lockb" data-parent aria-label="Espace parents">🔒</button></header><main id="main">'+inner+'</main></div><nav class="tabs" aria-label="Menu">'+NAV.map(n=>'<button class="tab'+(n[0]===view?' on':'')+'" data-go="'+n[0]+'" aria-label="'+n[1]+'"><span class="ti">'+n[2]+'</span><span class="tl">'+n[1]+'</span></button>').join('')+'</nav>';
 $qa('[data-go]',root).forEach(b=>b.onclick=()=>{sfx('tap');go(b.dataset.go);});
 const pb=$q('[data-parent]',root);if(pb)pb.onclick=()=>go('pin');const wb=$q('[data-who]',root);if(wb)wb.onclick=()=>{sfx('tap');go('who');};
}

/* ---------- séance de questions ---------- */
const PRAISE=['Bravo !','Super !','Bien joué !','Génial !','Tu as trouvé !','Excellent !','Magnifique !'];
const RETRY=['Essayons encore.','On y retourne !','Tu y es presque.','Respire, et regarde bien.'];
let zuriEl=null,hintFn=null,idleT=null;
function makeCtl(it){return {
 sfx,say:(t,r,l)=>speak(t,r,l||it.sayLang),
 zuri:msg=>{if(zuriEl){zuriEl.textContent=msg;zuriEl.classList.add('retry');}},
 later:(ms,fn)=>{const id=setTimeout(fn,ms);if(Q)Q.timers.push(id);return id;},
 setHint:fn=>{hintFn=fn;},
 cheer:(kind,cb)=>{const p=PRAISE[Math.floor(Math.random()*PRAISE.length)];if(zuriEl){zuriEl.textContent=kind==='first'?p:'Tu as réussi !';zuriEl.classList.remove('retry');zuriEl.classList.add('happy');}
   const z=$q('.zface');if(z){z.classList.remove('hop');void z.offsetWidth;z.classList.add('hop');}
   if(kind==='first')speak(p,1);Q.timers.push(setTimeout(cb,kind==='first'?900:1100));},
 done:res=>itemDone(res)};}
function askMore(yes){ /* petite fenêtre : l'objectif du jour est atteint, l'enfant choisit */
 const d=document.createElement('div');d.className='askmore';d.setAttribute('role','dialog');
 d.innerHTML='<div class="card"><div class="zuri-big">'+companionSvg()+'</div><h2>Objectif du jour atteint !</h2><p>Tu as déjà bien travaillé. Tu veux continuer, ou te reposer ?</p><div class="row center"><button class="btn big" data-y>Encore un peu !</button><button class="btn ghost big" data-n>Je me repose</button></div></div>';
 document.body.appendChild(d);speak('Objectif du jour atteint ! Tu veux continuer, ou te reposer ?',.85);
 d.querySelector('[data-y]').onclick=()=>{d.remove();stopSpeak();yes();};d.querySelector('[data-n]').onclick=()=>{d.remove();stopSpeak();};}
function gate(fn){if(capHit()&&capMode()==='ask')askMore(fn);else fn();}
function bonusPlan(kind){const t=TODAY(),seed='B'+t+'-'+Date.now();const plan=planFor(t);
 if(kind==='new'){const c=candidatesNew(null).filter(n=>!(plan.adv&&plan.adv.node===n.id&&!(dayRec(t).q.adv||{}).done))[0];
  if(c)return {specs:lessonSpecs(c.id,seed),title:{t:'Aventure en plus',s:NBY[c.id].title,ic:'🧭'}};kind='review';}
 const due=dueFacets(t).filter(x=>NG[x.id]).slice(0,8).map((x,i)=>mkSpec(x.id,'review',seed+':z'+i,x.fk,0));
 if(due.length>=4)return {specs:due,title:{t:'Entraînement en plus',s:'Ce que tu dois bien retenir',ic:'💪'}};
 const weak=NODES.filter(n=>NG[n.id]&&started(n.id)).sort((a,b)=>mastery(a.id)-mastery(b.id)).slice(0,2);
 const specs=[];weak.forEach((n,k)=>{for(let i=0;i<4;i++)specs.push(mkSpec(n.id,i<1?'guided':'independent',seed+n.id+i,null,0));});
 return {specs,title:{t:'Entraînement en plus',s:'On renforce ce qui est un peu fragile',ic:'💪'}};}
function startBonus(kind){const b=bonusPlan(kind);if(!b.specs.length){go('home');return;}
 Q={mode:'bonus',items:materialize(b.specs),i:0,res:[],timers:[],start:Date.now(),title:b.title,nodes:b.specs.map(s=>s.n)};
 if(!Q.items.length){go('home');return;}go('quest');}
function startQuest(qk){
 const t=TODAY(),plan=planFor(t);if(plan.adv&&plan.adv.k==='welcome')dayRec(t).welcomed=1;
 const sp=plan[qk];if(qk==='disc'&&sp.k==='family'){go('family');return;}
 const items=materialize(sp.specs);
 Q={mode:'quest',qk,items,i:0,res:[],timers:[],start:Date.now(),title:questTitle(plan,qk),before:stageOf()};
 if(!items.length){finishQuest();return;}
 go('quest');}
function startReplay(id){const seed='RP'+TODAY()+id+Date.now();const specs=[];for(let i=0;i<6;i++)specs.push(mkSpec(id,i<2?'guided':'independent',seed+i,null,0));
 Q={mode:'replay',node:id,items:materialize(specs),i:0,res:[],timers:[],start:Date.now(),title:{t:NBY[id].title,s:'Entraînement',ic:'🔁'}};go('quest');}
function startPlacement(){const items=[];PLACEMENT.forEach(p=>{const seed='PL'+p.n;for(let k=0;k<2;k++){const it=rawItem(p.n,RNG(hashStr(seed+k)),'review');it.fk=it.fk+'#pl'+k;items.push(it);}});
 Q={mode:'placement',items,i:0,res:[],plc:{},timers:[],start:Date.now(),title:{t:'Quête de départ',s:'Zuri veut te connaître',ic:'🧭'}};go('quest');}
function leaveQuest(){stopSpeak();const cm=Q&&Q.mode==='course';if(Q)Q.timers.forEach(clearTimeout);Q=null;go(cm?'courses':S.cfg.placed?'home':'setup');}

function viewQuest(root){
 if(!Q){go('home');return;}
 const it=Q.items[Q.i];const n=Q.items.length;
 root.className='fullq';
 root.innerHTML='<div class="wrap qwrap"><div class="qhead"><button class="icon" data-quit aria-label="Quitter la quête">✕</button><div class="dots" aria-label="Question '+(Q.i+1)+' sur '+n+'">'+Q.items.map((_,i)=>'<i class="'+(i<Q.i?(Q.res[i]==='first'?'ok':'part'):i===Q.i?'cur':'')+'"></i>').join('')+'</div><button class="icon hintb" data-hint aria-label="Un coup de pouce">💡</button></div>'
  +'<div class="zrow"><div class="zface" aria-hidden="true">'+companionSvg(stageOf(),{label:'Zuri'})+'</div><div class="zuri" id="zmsg" aria-live="polite">'+$esc(zuriLine(it))+'</div></div>'
  +'<div class="listen"><button class="listenb" data-listen aria-label="Écouter la consigne"><span class="spk">🔊</span> Écouter</button>'+(S.cfg.voice!==false&&(TTS_OK||voiceCovers(promptText(),it.sayLang))?'':'<p class="cap">'+$esc(it.say||it.txt||'')+'</p>')+'</div>'
  +'<div class="stage" id="stage"></div></div>';
 zuriEl=$q('#zmsg');hintFn=null;
 const quit=$q('[data-quit]');quit.onclick=()=>{if(quit.dataset.sure){leaveQuest();return;}quit.dataset.sure=1;quit.classList.add('sure');quit.textContent='Quitter ?';speak('Tu veux arrêter ?',1);setTimeout(()=>{quit.textContent='✕';delete quit.dataset.sure;quit.classList.remove('sure');},3500);};
 $q('[data-hint]').onclick=()=>{if(hintFn){hintFn();}else{speak(it.say,.75,it.sayLang);}};
 const promptText=()=>it.say||(it.type==='choice'?'Lis bien, puis touche la bonne image.':it.txt)||'';
 $q('[data-listen]').onclick=()=>{sfx('tap');if(it.ctx&&it.ctxMode==='listen')speak(it.ctx+' '+promptText(),.8,it.sayLang);else speak(promptText(),.85,it.sayLang);};
 mountItem($q('#stage'),it,makeCtl(it));
 if(!(it.ctx&&it.ctxMode==='listen')&&it.type!=='say'){Q.timers.push(setTimeout(()=>speak(promptText(),.85,it.sayLang),450));}
 else if(it.type==='say'){Q.timers.push(setTimeout(()=>speak(it.text,.85),450));}
 clearTimeout(idleT);idleT=setTimeout(()=>{const lb=$q('[data-listen]');if(lb){lb.classList.add('nudge');}const hb=$q('.hintb');if(hb)hb.classList.add('nudge');},18000);
}
function zuriLine(it){const L={choice:'Écoute, puis touche la bonne carte.',build:'Glisse ou touche les tuiles dans l’ordre.',drag:'Glisse chaque image dans sa boîte.',fill:'Touche les objets pour les mettre dedans.',numline:'Touche le bon nombre sur la droite.',trace:'Suis le chemin avec ton doigt.',say:'Parle à voix haute. Un adulte t’écoute.',clock:'Fais tourner la petite aiguille.',pay:'Choisis les bonnes pièces.',arrows:'Choisis des flèches pour aider Zuri.'};return L[it.type]||'À toi de jouer !';}
function itemDone(res){if(!Q||Q.lock)return;Q.lock=true;clearTimeout(idleT);const it=Q.items[Q.i];Q.res.push(res);
 if(Q.mode==='placement'){Q.plc[it.node]=(Q.plc[it.node]||0)+(res==='first'?1:0);}
 else if(it.node){try{recordFacet(it.node,it.fk,res==='first',it.tier);KNcp.attempt(it.node,res==='first',it.tier);}catch(e){}}
 Q.i++;Q.timers.forEach(clearTimeout);Q.timers=[];
 if(Q.i>=Q.items.length){setTimeout(finishQuest,350);}else setTimeout(()=>{if(!Q)return;Q.lock=false;render();},350);}
function finishQuest(){stopSpeak();const q=Q;flushTime();
 if(q.mode==='placement'){applyPlacement(q.plc);S.game.stars+=5;touch('state/game');q.rw={stars:5,gems:0,tro:[],med:[],mastered:[],gift:1};go('result');return;}
 if(q.mode==='course'){const ok=q.res.filter(x=>x==='first').length;q.rw=completeUnit(q.u.id,ok,q.res.length);go('result');return;}
 if(q.mode==='bonus'){const ok=q.res.filter(x=>x==='first').length,n=q.res.length;new Set(q.nodes).forEach(id=>{try{endSessionFor(id);}catch(e){}});
  const stars=n?(ok>=Math.ceil(n*.7)?2:1):0;S.game.stars+=stars;const r=dayRec(TODAY());r.bonus=(r.bonus||0)+1;touch('state/nodes');touch('state/game');touch(dayKeyOf(TODAY()));
  q.rw={stars,gems:0,tro:[],med:[],mastered:[],bonus:1};go('result');return;}
 if(q.mode==='replay'){q.node&&endSessionFor(q.node);touch('state/nodes');q.rw={stars:0,gems:0,tro:[],med:[],mastered:[],replay:1};go('result');return;}
 q.rw=completeQuest(TODAY(),q.qk,q.res);q.after=stageOf();go('result');}
