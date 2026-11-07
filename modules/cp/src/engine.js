/* ===== MOTEUR : état, répétition espacée, générateur de journée, récompenses ===== */
const NODES=CUR.nodes;const NBY={};NODES.forEach((n,i)=>{n.i=i;NBY[n.id]=n;});
const WORLDS=CUR.worlds;const WBY={};WORLDS.forEach(w=>{WBY[w.id]=w;});
const FICHES=CUR.offlineFiches;
const isDaily=n=>n.track==='lecture'||n.track==='maths';
const SUBJ=CUR.subjects;
const INTV=[1,1,3,7,16,35];
const DAY0=Date.UTC(2020,0,1);
let TEST_TODAY=null;
function dayNum(dt){dt=dt||new Date();return Math.floor((Date.UTC(dt.getFullYear(),dt.getMonth(),dt.getDate())-DAY0)/864e5);}
const TODAY=()=>TEST_TODAY!=null?TEST_TODAY:dayNum();
const dateOfNum=n=>new Date(DAY0+n*864e5+12*3600e3);
const pad2=n=>String(n).padStart(2,'0');
function isoOf(n){const d=new Date(DAY0+n*864e5);return d.getUTCFullYear()+'-'+pad2(d.getUTCMonth()+1)+'-'+pad2(d.getUTCDate());}
function numOfIso(s){const a=s.split('-').map(Number);return Math.floor((Date.UTC(a[0],a[1]-1,a[2])-DAY0)/864e5);}
const dowOf=n=>(new Date(DAY0+n*864e5).getUTCDay()+6)%7; // 0=lundi
const clone=v=>JSON.parse(JSON.stringify(v));

/* ---------- état ---------- */
let S={cfg:{},nodes:{},game:{},days:{}};
const LS='safari-cp-v2';
function defaultGame(){return {stars:0,gems:0,xp:0,own:[],worn:{},camp:{},vis:[],tro:{},med:[],boss:{},sd:0,streak:{cur:0,best:0,shields:0,last:-1,sup:0,lant:[]},bonusDays:0};}
function ensureState(){S.cfg=S.cfg||{};S.nodes=S.nodes||{};S.days=S.days||{};S.game=Object.assign(defaultGame(),S.game||{});S.game.streak=Object.assign(defaultGame().streak,S.game.streak||{});}
ensureState();
let persistHook=()=>{};
function touch(path){persistHook(path);}
function nodeRec(id){return S.nodes[id]||(S.nodes[id]={f:{},l:[],h:[],ld:0,pre:0,rm:0});}
function dayRec(n){const k=isoOf(n);return S.days[k]||(S.days[k]={q:{},learn:0,play:0,stars:0,it:0,ok:0,sub:{}});}
const dayKeyOf=n=>'days/'+isoOf(n);

/* ---------- facettes et maîtrise ---------- */
const UNIV={};
function univ(id){if(UNIV[id]!=null)return UNIV[id];const n=NBY[id];if(!NG[id]){return UNIV[id]=1;}
 const seen={};for(let i=0;i<260;i++){try{const it=rawItem(id,RNG(hashStr('U'+id+i)),'review');seen[it.fk]=1;}catch(e){}}
 return UNIV[id]=Math.max(1,Math.min(n.targetFacets,Object.keys(seen).length));}
const MSC=[0,.5,.75,.9,1,1];
const needF=id=>Math.min(6,Math.max(3,lessonCounts(NBY[id])[0]+1));
function mastery(id){const s=S.nodes[id];if(!s)return 0;const n=NBY[id];
 if(!NG[id])return s.pre||0;
 const ks=Object.keys(s.f);let sum=0;ks.forEach(k=>{sum+=MSC[Math.min(s.f[k][0],5)];});
 const den=Math.max(Math.min(univ(id),needF(id)),ks.length);let m=Math.round(100*sum/den);if(m>100)m=100;return Math.max(m,s.pre||0);}
function mastered(id){const s=S.nodes[id];if(!s)return false;if(!NG[id])return s.pre>=100;return mastery(id)>=80&&(s.h||[]).length>=2;}
function band(id){if(mastered(id))return 'ok';const m=mastery(id);return m>=40?'prog':'new';}
const BAND_LABEL={ok:'Acquis',prog:'En cours',new:'Pas encore'};
function started(id){const s=S.nodes[id];return !!(s&&s.ld);}
function recordFacet(id,fk,success,tier){const s=nodeRec(id),t=TODAY();let f=s.f[fk];if(!f)f=s.f[fk]=[0,0,0,0,-1,-1];
 f[2]++;if(success)f[3]++;s.l.push(success?1:0);if(s.l.length>10)s.l.shift();
 if(success){if(f[4]!==t){if(f[2]===1){f[0]=2;f[5]=t;}else f[0]=Math.min(5,Math.max(1,f[0])+1);f[4]=t;}
  else if(f[5]===t&&tier==='independent'&&f[0]<3)f[0]=3;}
 else{f[0]=Math.min(f[0],1);if(f[5]<0)f[5]=t;}
 f[1]=t+INTV[f[0]];touch('state/nodes');}
function endSessionFor(id){const s=nodeRec(id),t=TODAY();if(mastery(id)>=75&&(s.h||[]).indexOf(t)<0){s.h.push(t);if(s.h.length>8)s.h.shift();}}
function periodDone(p){const L=NODES.filter(n=>isDaily(n)&&n.period[0]===p);if(!L.length)return true;return L.filter(n=>mastery(n.id)>=60).length>=Math.ceil(L.length*.8);}
function curPeriod(){for(let p=1;p<=5;p++)if(!periodDone(p))return p;return 5;}
function unlockedNode(id){const n=NBY[id];if(n.period[0]>curPeriod()+1)return false;return n.prereq.every(p=>mastery(p)>=60||(NBY[p]&&!NG[p]&&false));}
function dueFacets(t){const L=[];Object.keys(S.nodes).forEach(id=>{const s=S.nodes[id];Object.keys(s.f).forEach(fk=>{const f=s.f[fk];if(f[1]<=t&&!f[6])L.push({id,fk,box:f[0],next:f[1],n:f[2]});});});return L;}

/* ---------- planification de la journée ---------- */
function lessonCounts(n){const ml=n.microLessons||[];const sum=l=>l?l.activities.reduce((a,x)=>a+x.count,0):0;let a=Math.min(5,Math.max(3,sum(ml[0]))),b=Math.min(6,Math.max(3,sum(ml[1])));
 if(n.templates.indexOf('trace_canvas')>=0&&n.templates.length===1){a=Math.min(a,3);b=Math.min(b,3);}
 if(n.templates.indexOf('say_it')>=0&&n.templates.length===1){a=2;b=2;}return [a,b];}
function mkSpec(id,tier,seed,fk,lesson,ref){return {n:id,t:tier,s:seed,fk:fk||null,l:lesson||0,r:ref==null?null:ref};}
function lessonSpecs(id,seedBase){const n=NBY[id];const [a,b]=lessonCounts(n);const L=[];for(let i=0;i<a;i++)L.push(mkSpec(id,'guided',seedBase+':a'+i,null,1));for(let i=0;i<b;i++)L.push(mkSpec(id,'independent',seedBase+':b'+i,null,2,i<a?i:null));return L;}
const WARMN=8;
function pickWarm(t,seed){
 const due=dueFacets(t).filter(x=>NG[x.id]);due.sort((a,b)=>a.box-b.box||a.next-b.next||(a.id<b.id?-1:1));
 const per={},out=[];const maths=due.filter(x=>NBY[x.id].track==='maths');let needM=Math.min(2,maths.length);
 const take=x=>{if(out.length>=WARMN-1)return false;if((per[x.id]||0)>=2)return false;if(out.some(o=>o.n===x.id&&o.fk===x.fk))return false;per[x.id]=(per[x.id]||0)+1;out.push(mkSpec(x.id,'review',seed+':w'+out.length,x.fk,0));return true;};
 for(const x of maths){if(needM<=0)break;if(take(x))needM--;}
 for(const x of due){if(out.length>=WARMN-1)break;take(x);}
 /* compléter : notions encore peu vues (nouvelles facettes), puis facettes les plus fragiles */
 if(out.length<WARMN-1){const thin=Object.keys(S.nodes).filter(id=>NG[id]&&started(id)&&Object.keys(S.nodes[id].f).length<Math.min(univ(id),needF(id))&&(per[id]||0)<2).sort((a,b)=>mastery(a)-mastery(b));
  for(const id of thin){if(out.length>=WARMN-1)break;per[id]=(per[id]||0)+1;out.push(mkSpec(id,'review',seed+':n'+out.length,null,0));}}
 if(out.length<WARMN-1){const cand=Object.keys(S.nodes).filter(id=>NG[id]&&started(id)&&(per[id]||0)<2).sort((a,b)=>mastery(a)-mastery(b));
  for(const id of cand){if(out.length>=WARMN-1)break;const ks=Object.keys(S.nodes[id].f).sort((a,b)=>S.nodes[id].f[a][0]-S.nodes[id].f[b][0]);for(const fk of ks){if(out.length>=WARMN-1)break;if(out.some(o=>o.n===id&&o.fk===fk))continue;if((per[id]||0)>=2)break;per[id]=(per[id]||0)+1;out.push(mkSpec(id,'review',seed+':w'+out.length,fk,0));}}}
 /* dernière question : une victoire facile */
 const easy=Object.keys(S.nodes).filter(id=>NG[id]&&started(id)).map(id=>({id,m:mastery(id)})).sort((a,b)=>b.m-a.m);
 let win=null;for(const e of easy){const ks=Object.keys(S.nodes[e.id].f).filter(k=>S.nodes[e.id].f[k][0]>=3&&!out.some(o=>o.n===e.id&&o.fk===k));if(ks.length){win=mkSpec(e.id,'review',seed+':w9',ks[0],0);break;}}
 if(!win){const base=NBY['MA-NUM-01'];win=mkSpec('MA-NUM-01','guided',seed+':w9',null,0);}
 out.push(win);
 if(out.length<5&&!Object.keys(S.nodes).some(id=>started(id))){/* tout premier jour sans placement : trois petites questions d'accueil */
  return [mkSpec('MA-NUM-01','guided',seed+':h0',null,0),mkSpec('FR-COD-01','guided',seed+':h1',null,0),mkSpec('MA-NUM-01','guided',seed+':h2',null,0)];}
 return out;}
function candidatesNew(sub){return NODES.filter(n=>isDaily(n)&&!started(n.id)&&unlockedNode(n.id)&&(!sub||n.subject===sub)).sort((a,b)=>a.period[0]-b.period[0]||a.i-b.i);}
function lastNewSubjects(t){const L=[];for(let d=t-1;d>=t-6&&L.length<2;d--){const k=isoOf(d);const r=S.days[k];if(r&&r.plan&&r.plan.adv&&r.plan.adv.k==='new'&&r.q&&r.q.adv&&r.q.adv.done)L.push(NBY[r.plan.adv.node].subject);}return L;}
function worldBossReady(){for(const w of WORLDS){const dn=w.nodes.map(id=>NBY[id]).filter(isDaily);if(dn.length<3)continue;if(S.game.boss[w.id]&&S.game.boss[w.id].pass)continue;if(S.game.boss[w.id]&&S.game.boss[w.id].day===TODAY())continue;
  if(dn.every(n=>started(n.id)&&mastery(n.id)>=60))return w;}return null;}
function blocking(id){return NODES.some(n=>!started(n.id)&&n.prereq.indexOf(id)>=0);}
function remedialNode(t){return NODES.filter(n=>isDaily(n)&&NG[n.id]&&started(n.id)&&S.nodes[n.id].ld<=t-2&&mastery(n.id)<60&&(S.nodes[n.id].rm||0)<t-2&&Object.keys(S.nodes[n.id].f).length>0)
 .sort((a,b)=>(blocking(b.id)?1:0)-(blocking(a.id)?1:0)||mastery(a.id)-mastery(b.id))[0]||null;}
function weakCount(){return NODES.filter(n=>isDaily(n)&&NG[n.id]&&started(n.id)&&mastery(n.id)<50).length;}
function bossSpecs(w,seed){const dn=w.nodes.map(id=>NBY[id]).filter(isDaily);const out=[];let ord=dn.slice();const r=RNG(hashStr(seed+'boss'));ord=r.shuffle(ord);
 for(let i=0;i<8;i++){const n=ord[i%ord.length];out.push(mkSpec(n.id,'independent',seed+':x'+i,null,0));}return out;}
function welcomeSpecs(t,seed){const due=[];Object.keys(S.nodes).forEach(id=>{if(!NG[id])return;const s=S.nodes[id];Object.keys(s.f).forEach(fk=>due.push({id,fk,box:s.f[fk][0]}));});
 due.sort((a,b)=>b.box-a.box||(a.id<b.id?-1:1));const per={},out=[];for(const x of due){if(out.length>=8)break;if((per[x.id]||0)>=2)continue;per[x.id]=(per[x.id]||0)+1;out.push(mkSpec(x.id,'review',seed+':v'+out.length,x.fk,0));}return out;}
function familyQuest(t){/* défi famille : fiche liée à la notion la plus fragile, sinon un des trois nœuds hors écran */
 const off=NODES.filter(n=>n.track==='offline'&&!started(n.id)&&unlockedNode(n.id));if(off.length)return {node:off[0].id,fiche:off[0].fiche};
 const weak=NODES.filter(n=>NG[n.id]&&started(n.id)&&n.fiche&&FICHES[n.fiche]).sort((a,b)=>mastery(a.id)-mastery(b.id))[0];
 if(weak)return {node:weak.id,fiche:weak.fiche};const f=Object.keys(FICHES)[t%Object.keys(FICHES).length];return {node:null,fiche:f};}
function discPlan(t,seed,usedNode){
 const dayIdx=Object.keys(S.days).filter(k=>S.days[k].plan).length;
 const wantFamily=dayIdx>0&&dayIdx%4===3;
 if(wantFamily){const fq=familyQuest(t);return {k:'family',node:fq.node,fiche:fq.fiche,specs:[]};}
 const cnt={};NODES.forEach(n=>{if(n.track==='discovery'&&started(n.id))cnt[n.subject]=(cnt[n.subject]||0)+1;});
 const cands=NODES.filter(n=>n.track==='discovery'&&!started(n.id)&&unlockedNode(n.id)&&n.id!==usedNode).sort((a,b)=>(cnt[a.subject]||0)-(cnt[b.subject]||0)||a.period[0]-b.period[0]||a.i-b.i);
 if(cands.length){const n=cands[0];const L=[];for(let i=0;i<2;i++)L.push(mkSpec(n.id,'guided',seed+':d'+i,null,1));for(let i=0;i<2;i++)L.push(mkSpec(n.id,'independent',seed+':e'+i,null,2,i));return {k:'disc',node:n.id,specs:L};}
 /* sinon : révision des découvertes déjà vues */
 const seen=NODES.filter(n=>n.track==='discovery'&&started(n.id));if(seen.length){const L=[];const r=RNG(hashStr(seed+'dd'));for(let i=0;i<4;i++){const n=seen[(r.int(0,seen.length-1))];L.push(mkSpec(n.id,'review',seed+':r'+i,null,0));}return {k:'disc',node:seen[0].id,specs:L,review:1};}
 const fq=familyQuest(t);return {k:'family',node:fq.node,fiche:fq.fiche,specs:[]};}
function makeDay(t){
 const seed='D'+t;const warm=pickWarm(t,seed);
 let adv=null;
 const away=awayDays(t);
 if(away>=7&&!(S.days[isoOf(t)]||{}).welcomed&&Object.keys(S.nodes).length){adv={k:'welcome',specs:welcomeSpecs(t,seed)};}
 if(!adv){const bw=worldBossReady();if(bw)adv={k:'boss',world:bw.id,specs:bossSpecs(bw,seed)};}
 if(!adv){const rn=remedialNode(t);const ls=lastNewSubjects(t);
  if(rn&&weakCount()>=3&&t%2===0){adv={k:'remedial',node:rn.id,specs:lessonSpecs(rn.id,seed+'R')};}
  else{let sub=ls.length&&ls[0]==='FR'?'MA':ls.length&&ls[0]==='MA'?'FR':null;let c=candidatesNew(sub);if(!c.length)c=candidatesNew(null);
   if(c.length){adv={k:'new',node:c[0].id,specs:lessonSpecs(c[0].id,seed)};}
   else if(rn){adv={k:'remedial',node:rn.id,specs:lessonSpecs(rn.id,seed+'R')};}
   else{const dueMore=dueFacets(t).filter(x=>NG[x.id]).slice(0,8).map((x,i)=>mkSpec(x.id,'review',seed+':z'+i,x.fk,0));
    const weak=NODES.filter(n=>NG[n.id]&&started(n.id)).sort((a,b)=>mastery(a.id)-mastery(b.id))[0];
    adv={k:'practice',node:weak?weak.id:null,specs:dueMore.length?dueMore:(weak?lessonSpecs(weak.id,seed+'P').slice(3,9):[])};}}}
 const disc=discPlan(t,seed,adv.node);
 return {warm:{k:'warm',specs:warm},adv,disc};}
function awayDays(t){let last=-1;Object.keys(S.days).forEach(k=>{const r=S.days[k];if(r.q&&Object.keys(r.q).some(x=>r.q[x].done)){const n=numOfIso(k);if(n<t&&n>last)last=n;}});return last<0?0:t-last;}
function planFor(t){const r=dayRec(t);if(!r.plan){r.plan=makeDay(t);touch(dayKeyOf(t));}return r.plan;}
const QKEYS=['warm','adv','disc'];
function questSpecs(plan,qk){return plan[qk].specs;}
function questTitle(plan,qk){
 if(qk==='warm')return {t:'Échauffement',s:'8 questions pour réveiller ce que tu sais',ic:'☀️',min:3};
 if(qk==='adv'){const a=plan.adv;if(a.k==='boss'){const w=WBY[a.world];return {t:'Défi du gardien',s:w.name+' · 8 questions',ic:'🛡️',min:7};}
  if(a.k==='welcome')return {t:'Retrouvailles',s:'On revoit ce que tu sais déjà',ic:'🤗',min:7};
  if(a.k==='practice')return {t:'Grand entraînement',s:'Tu as tout débloqué : on s’entraîne',ic:'💪',min:7};
  const n=NBY[a.node];return {t:a.k==='remedial'?'Reprenons doucement':'Nouvelle aventure',s:n.title,ic:a.k==='remedial'?'🌱':'🧭',min:7};}
 const d=plan.disc;if(d.k==='family')return {t:'Défi en famille',s:d.node?NBY[d.node].title:FICHES[d.fiche].title,ic:'👨‍👩‍👧',min:4};
 return {t:'Découverte',s:d.node?NBY[d.node].title:'',ic:'🔭',min:4};}

/* ---------- fabrication des questions ---------- */
function rawItem(id,r,tier){const d=NG[id];if(!d)return null;const fn=MX[d[0]]||FR[d[0]];const it=fn(r,d[1]||{},{templates:NBY[id].templates,tier});if(!it.fk)it.fk=(it.sk||'')+'|'+(it.o&&it.o[it.a]?it.o[it.a].t:(it.target?it.target.join(''):it.txt));it.node=id;it.tier=tier;return it;}
function materialize(specs){const used={};const out=[];specs.forEach((sp,i)=>{
 let it=null;const base=hashStr(sp.s);const want=sp.fk||(sp.r!=null&&out[sp.r]&&!out[sp.r].sub?out[sp.r].fk:null);
 for(let k=0;k<(want?300:12);k++){const r=RNG((base+k*2654435761)>>>0);let x;try{x=rawItem(sp.n,r,sp.t);}catch(e){x=null;}if(!x)continue;
  if(want){if(x.fk===want){it=x;break;}}else if(!used[x.fk]){it=x;break;}else if(k===11)it=x;}
 if(!it){/* facette introuvable : une autre question de la même notion remplace */
  const r=RNG(base);it=rawItem(sp.n,r,sp.t);if(sp.fk)it.sub=true;}
 used[it.fk]=1;it.spec=sp;out.push(it);});return out;}

/* ---------- jeu : étoiles, séries, trophées ---------- */
const xpStages=[0,400,1500,3500,7000];
const stageOf=()=>{let s=1;for(let i=0;i<xpStages.length;i++)if(S.game.xp>=xpStages[i])s=i+1;return s;};
function worldTier(w){const ns=w.nodes.map(id=>NBY[id]);if(!ns.length)return 0;const ok=ns.filter(n=>mastery(n.id)>=60).length;let t=0;if(ok>=Math.ceil(ns.length*.5))t=1;if(ok===ns.length)t=2;
 const boss=ns.filter(isDaily).length>=3;if(ok===ns.length&&ns.every(n=>mastered(n.id))&&(!boss||(S.game.boss[w.id]&&S.game.boss[w.id].pass)))t=3;return t;}
const TIERN=['','bronze','argent','or'];
function checkTrophies(rw){const g=S.game;WORLDS.forEach(w=>{const t=worldTier(w);const cur=g.tro[w.id]||0;if(t>cur){g.tro[w.id]=t;g.gems+=2+t;rw.gems+=2+t;rw.tro.push({w:w.id,t});}});
 for(let p=1;p<=5;p++){if(periodDone(p)&&g.med.indexOf(p)<0&&NODES.filter(n=>isDaily(n)&&n.period[0]===p&&started(n.id)).length){g.med.push(p);rw.med.push(p);g.gems+=5;rw.gems+=5;}}}
function frozenDay(n){const c=S.cfg;if(c.freezeWeekend!==false&&dowOf(n)>=5)return true;if(c.holidayUntil&&n<=numOfIso(c.holidayUntil)&&n>=numOfIso(c.holidayFrom||c.holidayUntil))return true;return false;}
function touchStreak(t,rw){const st=S.game.streak;if(st.last===t)return;
 if(st.last<0){st.cur=1;}else{let missed=0;for(let d=st.last+1;d<t;d++)if(!frozenDay(d))missed++;
  if(missed===0)st.cur+=1;else if(st.shields>=missed){st.shields-=missed;st.cur+=1;rw.shield='used';}
  else{st.cur=Math.max(1,Math.ceil(st.cur/2));rw.shield='broken';}}
 st.last=t;if(st.cur>st.best)st.best=st.cur;
 if(st.cur>0&&st.cur%7===0&&st.shields<2){st.shields++;rw.shield='earned';}
 [7,14,30,60,100].forEach(m=>{if(st.cur>=m&&st.lant.indexOf(m)<0){st.lant.push(m);rw.lantern=m;S.game.gems+=3;rw.gems+=3;}});}
const VIS=[['🦁','Lion'],['🐘','Éléphant'],['🦏','Rhinocéros'],['🐃','Buffle'],['🐆','Léopard'],['🦓','Zèbre'],['🦛','Hippopotame'],['🦜','Perroquet'],['🐢','Tortue'],['🦩','Flamant rose'],['🐒','Singe'],['🐊','Crocodile'],['🦅','Aigle'],['🦉','Hibou'],
 ['🦘','Kangourou'],['🦔','Hérisson'],['🐍','Serpent'],['🦎','Lézard'],['🐗','Phacochère'],['🦌','Antilope'],['🐪','Dromadaire'],['🦇','Chauve-souris'],['🦢','Cygne'],['🦚','Paon'],['🦋','Papillon'],['🐝','Abeille'],['🐞','Coccinelle'],['🦗','Criquet'],['🕷️','Araignée'],['🦂','Scorpion'],['🐸','Grenouille'],['🐬','Dauphin'],['🦈','Requin'],['🐙','Pieuvre'],['🦀','Crabe'],['🐿️','Écureuil'],['🦊','Renard'],['🐇','Lapin'],['🦡','Blaireau'],['🐧','Manchot']];
function starsFor(ok,n){const p=n?ok/n:1;return p>=.85?3:p>=.6?2:1;}
function completeQuest(t,qk,results,extra){
 const r=dayRec(t),q=r.q[qk]||(r.q[qk]={});const plan=r.plan;const g=S.game;
 const rw={stars:0,gems:0,xp:0,vis:null,tro:[],med:[],lantern:0,shield:null,super:false,boss:null,mastered:[]};
 if(q.done){return rw;}
 const n=results.length,ok=results.filter(x=>x==='first').length;
 q.done=1;q.ok=ok;q.n=n;q.at=Date.now();
 rw.stars=qk==='adv'&&plan.adv.k==='boss'?(ok>=6?3:1):starsFor(ok,n);rw.xp=n*4;
 g.stars+=rw.stars;g.xp+=rw.xp;r.stars+=rw.stars;
 const before={};
 const nodesTouched={};plan[qk].specs.forEach(sp=>{nodesTouched[sp.n]=1;});
 if(qk==='adv'&&plan.adv.node&&plan.adv.k!=='boss'&&plan.adv.k!=='welcome'){const s=nodeRec(plan.adv.node);if(!s.ld){s.ld=t;}if(plan.adv.k==='remedial')s.rm=t;}
 if(qk==='disc'&&plan.disc.node&&plan.disc.k!=='family'){const s=nodeRec(plan.disc.node);if(!s.ld)s.ld=t;}
 if(qk==='disc'&&plan.disc.k==='family'&&plan.disc.node){const nd=NBY[plan.disc.node];if(nd.track==='offline'){const s=nodeRec(nd.id);if(!s.ld){s.ld=t;s.pre=100;}}}
 if(qk==='adv'&&plan.adv.k==='boss'){const bs=g.boss[plan.adv.world]||(g.boss[plan.adv.world]={best:0,day:0,pass:0});bs.day=t;if(ok>bs.best)bs.best=ok;rw.boss={ok,n,pass:ok>=6};
  if(ok>=6&&!bs.pass){bs.pass=1;g.gems+=5;rw.gems+=5;}}
 Object.keys(nodesTouched).forEach(id=>{if(NG[id]){const was=mastered(id);endSessionFor(id);if(!was&&mastered(id)){g.gems+=2;rw.gems+=2;rw.mastered.push(id);}}});
 touchStreak(t,rw);
 const doneN=QKEYS.filter(k=>r.q[k]&&r.q[k].done).length;
 if(doneN===3&&!r.superDay){r.superDay=1;rw.super=true;g.streak.sup++;g.stars+=3;rw.stars+=3;r.stars+=3;g.sd++;
  if(g.vis.length<VIS.length&&g.sd<=VIS.length){const id=g.sd-1;if(g.vis.indexOf(id)<0){g.vis.push(id);rw.vis=id;}}}
 g.stars=Math.max(0,g.stars);
 checkTrophies(rw);
 touch('state/nodes');touch('state/game');touch(dayKeyOf(t));return rw;}

/* ---------- boutique ---------- */
function canPay(c){return (c.cur==='gem'?S.game.gems:S.game.stars)>=c.price;}
function pay(c){if(!canPay(c))return false;if(c.cur==='gem')S.game.gems-=c.price;else S.game.stars-=c.price;touch('state/game');return true;}

/* ---------- statistiques pour l'espace parent ---------- */
function subjectStats(){const out={};Object.keys(SUBJ).forEach(k=>{const ns=NODES.filter(n=>n.subject===k&&NG[n.id]);const st=ns.filter(n=>started(n.id));
 const avgSeen=st.length?Math.round(st.reduce((a,n)=>a+mastery(n.id),0)/st.length):0;out[k]={name:SUBJ[k].name,color:SUBJ[k].color,total:ns.length,started:st.length,mastered:ns.filter(n=>mastered(n.id)).length,avg:avgSeen,cover:ns.length?Math.round(100*st.length/ns.length):0};});return out;}
function needsPractice(){const L=[];NODES.forEach(n=>{if(!NG[n.id]||!started(n.id))return;const s=S.nodes[n.id];const l=s.l||[];const acc=l.length>=5?l.reduce((a,b)=>a+b,0)/l.length:1;
 const weakF=Object.keys(s.f).filter(k=>s.f[k][2]>=3&&s.f[k][0]<=1).length;
 if(acc<.6||weakF>=3)L.push({id:n.id,title:n.title,acc:Math.round(acc*100),m:mastery(n.id),fiche:n.fiche,subject:n.subject});});return L.sort((a,b)=>a.m-b.m);}
function lastDays(k,t){const out=[];for(let d=t-k+1;d<=t;d++){const r=S.days[isoOf(d)]||{};out.push({d,learn:Math.round((r.learn||0)/60),play:Math.round((r.play||0)/60),q:Object.keys(r.q||{}).filter(x=>r.q[x].done).length,stars:r.stars||0});}return out;}
function addTime(kind,secs){if(kind==='learn'&&typeof KNcp!=='undefined')KNcp.time(secs/60);const r=dayRec(TODAY());r[kind]=(r[kind]||0)+secs;touch(dayKeyOf(TODAY()));}

/* ---------- placement ---------- */
function applyPlacement(res){/* res : {nodeId:okCount sur 2} */
 const t=TODAY();Object.keys(res).forEach(id=>{if(res[id]>=2){const ids=[id].concat(PLACE_ALSO[id]||[]);ids.forEach(x=>{seedNode(x,t);});}});
 S.cfg.placed=1;touch('config/main');touch('state/nodes');}
function seedNode(id,t){const s=nodeRec(id);if(s.ld)return;s.ld=t;s.pre=70;if(!NG[id]){s.pre=100;return;}
 const r=RNG(hashStr('seed'+id));const seen={};let c=0;for(let i=0;i<120&&c<6;i++){const it=rawItem(id,r,'review');if(!seen[it.fk]){seen[it.fk]=1;s.f[it.fk]=[3,t+2+c,1,1,t,t];c++;}}}
