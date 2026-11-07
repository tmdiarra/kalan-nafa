/* ===== ÉCRANS DE L'ENFANT ===== */
const VIEWS={};
VIEWS.boot=r=>{r.innerHTML='<div class="splash"><div class="bigz">🦒</div><p>Zuri prépare la savane…</p></div>';};
VIEWS.quest=viewQuest;
const WD=['L','M','M','J','V','S','D'];
const qStars=(k,r)=>{const q=r.q[k];if(!q||!q.done)return 0;if(k==='adv'&&r.plan&&r.plan.adv&&r.plan.adv.k==='boss')return q.ok>=6?3:1;return starsFor(q.ok,q.n);};
const starsTxt=n=>'⭐'.repeat(n)+'<span class="dim">'+'⭐'.repeat(3-n)+'</span>';
function holdButton(label,onDone,cls){return '<div class="holdwrap"><button class="holdbtn '+(cls||'')+'" data-hold aria-label="'+$esc(label)+'"><span class="ring"></span><span class="hl">'+label+'</span></button></div>';}
function bindHold(root,onDone){const b=$q('[data-hold]',root);if(!b)return;const ring=$q('.ring',b);let t0=0,raf=0,fired=false;
 const tick=()=>{const p=Math.min(1,(performance.now()-t0)/900);ring.style.setProperty('--p',p);if(p>=1&&!fired){fired=true;stop();sfx('ok');onDone();}else if(!fired)raf=requestAnimationFrame(tick);};
 const start=e=>{e.preventDefault();if(fired)return;t0=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);b.classList.add('on');};
 const stop=()=>{cancelAnimationFrame(raf);ring.style.setProperty('--p',0);b.classList.remove('on');};
 b.addEventListener('pointerdown',start);b.addEventListener('pointerup',stop);b.addEventListener('pointerleave',stop);b.addEventListener('pointercancel',stop);
 b.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!fired){e.preventDefault();fired=true;sfx('ok');onDone();}});}

/* ---------- première visite ---------- */
VIEWS.setup=root=>{
 const st=APP.tab.setup||(APP.tab.setup={step:0,species:S.cfg.species||'giraffe'});
 if(st.step===0){
  root.innerHTML='<div class="wrap setup"><div class="hero"><div class="trio" aria-hidden="true">🦒🐘🦁</div><h1>Bienvenue dans la savane !</h1><p class="lead">Apprendre à lire et à compter en jouant, un peu chaque jour.</p><button class="btn big" data-next>C’est parti !</button><p class="small muted">Pour les parents : le jeu se joue avec le son. Un adulte règle la durée et suit les progrès dans l’espace parents (le cadenas en haut).</p></div></div>';
  $q('[data-next]').onclick=()=>{ac();sfx('ok');speak('Bienvenue dans la savane ! Choisis ton compagnon.',.85);st.step=1;render();};
 } else if(st.step===1){
  root.innerHTML='<div class="wrap setup"><h1>Choisis ton compagnon</h1><p class="muted">Il grandira avec toi. Touche-le pour l’entendre.</p><div class="pick">'+Object.keys(SPECIES).map(k=>'<button class="pickc'+(st.species===k?' on':'')+'" data-sp="'+k+'" aria-label="'+SPECIES[k].n+'"><div class="pimg">'+animalSVG(k,2,{},{label:SPECIES[k].n})+'</div><b>'+SPECIES[k].n+'</b><small>'+SPECIES[k].d+'</small></button>').join('')+'</div><label class="l" for="nm">Comment t’appelles-tu ? <span class="muted small">(facultatif)</span></label><input type="text" id="nm" maxlength="16" value="'+$esc(S.cfg.name||'')+'" autocomplete="off"><label class="l" for="zn">Le nom de ton compagnon <span class="muted small">(facultatif)</span></label><input type="text" id="zn" maxlength="14" placeholder="'+SPECIES[st.species].n+'" value="'+$esc(S.cfg.zname||'')+'" autocomplete="off"><div class="row center"><button class="btn big" data-next>Suivant</button></div></div>';
  $qa('[data-sp]').forEach(b=>b.onclick=()=>{st.species=b.dataset.sp;S.cfg.name=$q('#nm').value.trim();S.cfg.zname=$q('#zn').value.trim();sfx('pop');speak(SPECIES[st.species].n,.85);render();});
  $q('[data-next]').onclick=()=>{S.cfg.species=st.species;S.cfg.name=$q('#nm').value.trim();S.cfg.zname=$q('#zn').value.trim();touch('config/main');sfx('ok');st.step=2;render();};
 } else {
  root.innerHTML='<div class="wrap setup"><div class="hero"><div class="zuri-big">'+companionSvg(2)+'</div><h1>Une petite quête de départ</h1><p class="lead">Zuri veut savoir ce que tu connais déjà. Ce n’est pas un test : tu ne peux pas te tromper. Cela prend environ 5 minutes.</p><button class="btn big" data-plc>Faire la quête</button><button class="btn ghost" data-skip>Commencer depuis le début</button><p class="small muted">Pour les parents : la quête de départ ajuste le point de départ. Vous pouvez aussi commencer à zéro ; le jeu s’adapte dans tous les cas.</p></div></div>';
  speak('Une petite quête pour savoir ce que tu connais déjà.',.85);
  $q('[data-plc]').onclick=()=>{S.cfg.startDay=TODAY();touch('config/main');startPlacement();};
  $q('[data-skip]').onclick=()=>{S.cfg.placed=1;S.cfg.startDay=TODAY();S.game.stars+=5;touch('config/main');touch('state/game');go('home');};
 }
};

/* ---------- accueil ---------- */
function greeting(plan,t){const h=new Date().getHours(),n=S.cfg.name?S.cfg.name:'';const st=S.game.streak;const aw=awayDays(t);
 if(!Object.keys(S.days).some(k=>S.days[k].q&&Object.keys(S.days[k].q).some(x=>S.days[k].q[x].done)))return 'Salut '+n+' ! Prêt pour l’aventure ?';
 if(aw>=7)return 'Tu m’as manqué'+(n?', '+n:'')+' ! On se retrouve.';
 if(st.cur>=3&&st.last!==t)return st.cur+' jours de suite ! On continue ?';
 return (h<12?'Bonjour':h<18?'Coucou':'Bonsoir')+(n?' '+n:'')+' !';}
VIEWS.home=root=>{
 const t=TODAY(),plan=planFor(t),r=dayRec(t),g=S.game;
 const dn=QKEYS.filter(k=>r.q[k]&&r.q[k].done).length;const hit=capLock();const nextK=QKEYS.find(k=>!(r.q[k]&&r.q[k].done));
 const gr=greeting(plan,t);
 const cards=QKEYS.map(k=>{const ti=questTitle(plan,k);const done=!!(r.q[k]&&r.q[k].done);const locked=!done&&hit;const cls=k==='warm'?'m':k==='adv'?'f':'g';
  return '<button class="mission '+cls+(done?' done':'')+(k===nextK&&!locked?' next':'')+(locked?' lock':'')+'" data-q="'+k+'" '+(locked?'disabled':'')+'><span class="mi" aria-hidden="true">'+ti.ic+'</span><span class="mt"><span class="nm">'+$esc(ti.t)+'</span><span class="sub">'+$esc(ti.s)+(done?'':' · '+(k==='disc'&&plan.disc.k==='family'?'en famille':'~'+ti.min+' min'))+'</span></span><span class="go">'+(done?'<span class="stars">'+starsTxt(qStars(k,r))+'</span>':locked?'🌙':'Jouer')+'</span></button>';}).join('');
 const lastD=lastDays(7,t);
 const ms=[7,14,30,60,100].find(m=>m>g.streak.cur);
 const frozen=frozenDay(t);
 const msg=S.cfg.msg?'<div class="card note msg"><div class="kicker">Un message pour toi</div><p class="pen">'+$esc(S.cfg.msg)+'</p><button class="btn ghost small" data-readmsg>🔊 Écouter</button></div>':'';
 shell(root,'home','<section class="card hello"><div class="zuri-big" data-hi aria-label="'+$esc(zName())+'">'+companionSvg()+'</div><p class="bubble" id="gr">'+$esc(gr)+'</p><div class="row"><span class="small muted">'+$esc(zName())+' · '+STAGE_NAMES[stageOf()-1]+'</span></div></section>'+msg
  +'<section class="card coursecard" style="margin:10px 0;background:linear-gradient(135deg,rgba(232,136,58,0.12),rgba(255,255,255,0.7));border:1.5px solid var(--accent)"><div class="row between" style="margin-bottom:8px"><div><b>🎓 Leçons du Programme CP</b> <span class="small muted">· 41 cours &amp; leçons avec voix</span></div><button class="btn small" data-go="courses">Tous les cours</button></div><div class="row" style="gap:8px"><button class="btn ghost small" data-shelf="FR" style="flex:1">📖 Français</button><button class="btn ghost small" data-shelf="MA" style="flex:1">🔢 Maths</button><button class="btn ghost small" data-shelf="DE" style="flex:1">🌍 Découverte</button></div></section>'
  +'<h2 class="sect">Les quêtes du jour</h2><div class="missions">'+cards+'</div>'
  +(function(){const bk=LIBRARY.filter(u=>!(cprog(u.id)||{}).done);const day=bk.length?bk[TODAY()%bk.length]:null;return (day?'<div class="card bookday"><div class="bi">'+day.ic+'</div><div class="bt2"><div class="kicker">Le livre du jour</div><b>'+$esc(day.t)+'</b><p class="small muted">'+day.pages.length+' pages · lu à voix haute</p></div><button class="btn" data-book="'+day.id+'">Lire</button></div>':'')+'<div class="card coursecard"><div><b>🎓 Mes cours et ma bibliothèque</b><p class="small">'+LIBRARY.length+' livres, des leçons, des documentaires et des comptines : ouvre ce que tu veux, quand tu veux.</p></div><button class="btn" data-go="courses">Ouvrir</button></div>';})()
  +(capHit()&&!hit?'<div class="card note goal"><b>🎉 Objectif du jour atteint !</b><p>Tu peux continuer si tu as encore envie, ou te reposer. C’est toi qui choisis.</p></div>':'')
  +(!hit&&(dn===3||capHit())?'<div class="card bonus"><div class="kicker">Encore envie de jouer ?</div><div class="row"><button class="btn" data-bonus="new">🧭 Une aventure en plus</button><button class="btn ghost" data-bonus="review">💪 S’entraîner encore</button></div></div>':'')
  +(hit&&dn<3?'<div class="card note rest"><b>Bravo, tu as bien travaillé !</b><p>'+$esc(zName())+' se repose. Les autres quêtes t’attendent demain. Tu peux visiter ton camp ou ta carte.</p></div>':'')
  +(dn===3?'<div class="card note super"><b>Journée super réussie !</b><p>Les trois quêtes sont faites. À demain pour de nouvelles aventures.</p></div>':'')
  +'<div class="row2"><div class="card mini"><div class="kicker">Série</div><div class="num">🔥 '+g.streak.cur+' <small>jour'+(g.streak.cur>1?'s':'')+'</small></div><div class="small muted">'+(ms?'Encore '+(ms-g.streak.cur)+' jour'+(ms-g.streak.cur>1?'s':'')+' avant une lanterne 🏮':'Toutes les lanternes sont allumées !')+(g.streak.shields?' · '+'🛡️'.repeat(g.streak.shields):'')+'</div></div><div class="card mini"><div class="kicker">Aujourd’hui</div><div class="num"><span id="capchip">'+Math.floor(learnToday()/60)+' / '+capMin()+' min</span></div><div class="small muted">'+(frozen?'Jour de repos de la série : tu peux jouer quand même.':'Pas de précipitation, une quête à la fois.')+'</div></div></div>'
  +'<div class="card week" aria-label="Cette semaine"><div class="kicker">Cette semaine</div><div class="wk">'+lastD.map(d=>'<div class="wd'+(d.q>=1?' on':'')+(d.d===t?' today':'')+(frozenDay(d.d)?' fz':'')+'"><span>'+WD[dowOf(d.d)]+'</span><i>'+(d.q>=3?'⭐':d.q>=1?'✓':'')+'</i></div>').join('')+'</div></div>');
 $qa('[data-q]',root).forEach(b=>b.onclick=()=>{ac();sfx('tap');gate(()=>startQuest(b.dataset.q));});
 $qa('[data-book]',root).forEach(b=>b.onclick=()=>{ac();sfx('tap');gate(()=>openUnit(b.dataset.book));});
 $qa('[data-bonus]',root).forEach(b=>b.onclick=()=>{ac();sfx('tap');gate(()=>startBonus(b.dataset.bonus));});
 $qa('[data-shelf]',root).forEach(b=>b.onclick=()=>{ac();sfx('tap');APP.shelf=b.dataset.shelf;go('courses');});
 const hi=$q('[data-hi]');hi.onclick=()=>{ac();sfx('pop');speak(gr,.85);hi.classList.remove('hop');void hi.offsetWidth;hi.classList.add('hop');};
 const rm=$q('[data-readmsg]');if(rm)rm.onclick=()=>{ac();speak(S.cfg.msg,.8);};
};

/* ---------- résultat ---------- */
VIEWS.result=root=>{
 const q=Q;if(!q||!q.rw){go('home');return;}const rw=q.rw;root.className='';
 const n=q.res.length,ok=q.res.filter(x=>x==='first').length;
 let h='<div class="wrap result"><div class="zuri-big hop">'+companionSvg()+'</div>';
 if(rw.gift){const un=NODES.filter(x=>isDaily(x)&&started(x.id)).length;h+='<h1>Quête terminée !</h1><p class="lead">Tu connais déjà plein de choses. Zuri a préparé un parcours rien que pour toi.</p><div class="reward-row"><div class="rw big"><span>⭐</span><b>+5</b><small>étoiles de bienvenue</small></div></div>'+(un?'<p class="muted">'+un+' étapes sont déjà bien avancées.</p>':'');}
 else if(rw.course){const k=rw.course;h+='<h1>'+(k==='story'?'Histoire terminée !':k==='rhyme'?'Comptine apprise !':'Leçon terminée !')+'</h1><p class="lead">'+$esc(q.title.t)+(n?' · '+ok+' sur '+n+' du premier coup.':'')+'</p><div class="reward-row">'+(rw.stars?'<div class="rw"><span>⭐</span><b>+'+rw.stars+'</b><small>étoile'+(rw.stars>1?'s':'')+'</small></div>':'')+(rw.gems?'<div class="rw"><span>💎</span><b>+'+rw.gems+'</b><small>gemme</small></div>':'')+'</div>'+(rw.mile?'<div class="card note super pop"><b>📚 '+rw.mile+' livres lus !</b><p>Tu es un vrai lecteur. Zuri te donne 2 gemmes en cadeau.</p></div>':'')+(!rw.stars&&!rw.gems?'<p class="muted">Tu as déjà gagné tes étoiles ici. Bravo d’avoir recommencé !</p>':'');}
 else if(rw.bonus){h+='<h1>Super bonus !</h1><p class="lead">'+ok+' sur '+n+' du premier coup.</p><div class="reward-row"><div class="rw"><span>⭐</span><b>+'+rw.stars+'</b><small>étoile'+(rw.stars>1?'s':'')+'</small></div></div>'+(overBy()>=10?'<div class="card note"><b>👀 Pense à te reposer les yeux</b><p class="small">Tu travailles depuis longtemps. Une petite pause te fera du bien.</p></div>':'');}
 else if(rw.replay){h+='<h1>Bien joué !</h1><p class="lead">'+ok+' réussie'+(ok>1?'s':'')+' du premier coup sur '+n+'. Ça entraîne ta mémoire.</p>';}
 else{
  const stars=rw.stars;h+='<h1>'+(rw.boss?(rw.boss.pass?'Gardien vaincu !':'Presque ! Le gardien t’attend encore'):'Quête réussie !')+'</h1><p class="lead">'+ok+' sur '+n+' du premier coup.</p>';
  h+='<div class="reward-row"><div class="rw"><span>⭐</span><b>+'+stars+'</b><small>étoile'+(stars>1?'s':'')+'</small></div>'+(rw.gems?'<div class="rw"><span>💎</span><b>+'+rw.gems+'</b><small>gemme'+(rw.gems>1?'s':'')+'</small></div>':'')+'</div>';
  if(rw.super)h+='<div class="card note super pop"><b>Journée super réussie !</b>'+(rw.vis!=null?'<div class="vis"><span class="bigem">'+VIS[rw.vis][0]+'</span><p>Un nouveau visiteur arrive au camp : <b>'+VIS[rw.vis][1]+'</b> !</p></div>':'')+'</div>';
  if(q.after>q.before)h+='<div class="card note grow"><b>'+$esc(zName())+' a grandi !</b><p>Maintenant : '+STAGE_NAMES[q.after-1]+'.</p></div>';
  rw.tro.forEach(x=>{h+='<div class="card note"><b>'+['','🥉','🥈','🥇'][x.t]+' Trophée '+['','de bronze','d’argent','d’or'][x.t]+' : '+$esc(WBY[x.w].name)+'</b></div>';});
  rw.med.forEach(p=>{h+='<div class="card note"><b>🏅 Médaille : '+$esc(PERIOD_NAMES[p-1]||'Période '+p)+'</b></div>';});
  if(rw.mastered&&rw.mastered.length)h+='<div class="card note"><b>Étape acquise :</b> '+rw.mastered.map(id=>$esc(NBY[id].title)).join(' · ')+'</div>';
  if(rw.shield==='earned')h+='<div class="card note"><b>🛡️ Tu gagnes un bouclier de série.</b><p class="small">Il te protège si tu rates un jour.</p></div>';
  if(rw.shield==='used')h+='<div class="card note"><b>🛡️ Ton bouclier a sauvé ta série !</b></div>';
  if(rw.shield==='broken')h+='<div class="card note"><b>La série repart doucement.</b><p class="small">Ce n’est pas grave : on continue ensemble.</p></div>';
  if(rw.lantern)h+='<div class="card note"><b>🏮 Lanterne des '+rw.lantern+' jours !</b></div>';
  if(q.qk==='adv'){const mv=MOVES[TODAY()%MOVES.length];h+='<div class="card move"><div class="mvi">'+mv[1]+'</div><div><b>Pause mouvement</b><p>'+$esc(mv[0])+'</p></div><button class="btn ghost small" data-moved>J’ai bougé !</button></div>';}
 }
 h+='<div class="row center">'+(rw.bonus&&!capLock()?'<button class="btn big" data-more>Encore une !</button>':'')+'<button class="btn '+(rw.bonus?'ghost ':'')+'big" data-ok>'+(rw.gift?'Allons-y !':rw.bonus?'J’arrête là':'Continuer')+'</button></div></div>';
 root.innerHTML=h;
 const ex=q.res.map((x,i)=>x!=='first'?i:-1).filter(i=>i>=0);
 if(ex.length&&!rw.gift){const d=document.createElement('details');d.className='rev';d.innerHTML='<summary>Revoir les questions à retravailler ('+ex.length+')</summary>'+ex.map(i=>'<p>• '+$esc(q.items[i].txt||q.items[i].sk||'')+(q.items[i].e?' — <span class="muted">'+$esc(q.items[i].e)+'</span>':'')+'</p>').join('');$q('.result').insertBefore(d,$q('.row.center',root));}
 const mv=$q('[data-moved]');if(mv)mv.onclick=()=>{sfx('star');mv.textContent='Bravo !';mv.disabled=true;speak('Bravo, tu as bougé !',1);};
 $q('[data-ok]').onclick=()=>{const c=Q&&Q.rw&&Q.rw.course;Q=null;go(c?'courses':'home');};{const mo=$q('[data-more]');if(mo)mo.onclick=()=>{Q=null;go('home');};}
 sfx(rw.stars>=3||rw.gift?'win':'star');speak(rw.gift?'Bravo, la quête est finie !':rw.course?'Bravo ! Tu as bien appris.':rw.bonus?'Bien joué !':rw.replay?'Bien joué !':(rw.boss&&!rw.boss.pass)?'Presque ! On réessaie bientôt.':'Quête réussie ! Bravo !',.9);
};

/* ---------- défi en famille (hors écran) ---------- */
VIEWS.family=root=>{
 const t=TODAY(),plan=planFor(t),d=plan.disc,f=FICHES[d.fiche];const r=dayRec(t);
 if(!f){go('home');return;}
 root.className='';
 shell(root,'home','<button class="back" data-back>← Retour</button><section class="card famc"><div class="kicker">Défi en famille · loin de l’écran</div><h1>'+$esc(f.title)+'</h1><p class="lead" id="fg">'+$esc(f.goalFr)+'</p><button class="btn ghost small" data-say>🔊 Écouter</button></section><section class="card"><h3>Pour l’adulte</h3><div class="adult"><p><b>Matériel :</b> '+$esc(f.materials)+'</p><p><b>Quand :</b> '+$esc(f.whenFreq)+'</p><p><b>Si l’enfant a du mal :</b> '+$esc(f.ifStruggling)+'</p><p><b>Signe de réussite :</b> '+$esc(f.successSign)+'</p>'+(f.bilingual?'<p><b>Variante bilingue :</b> '+$esc(f.bilingual)+'</p>':'')+'</div></section>'+(r.q.disc&&r.q.disc.done?'<div class="card note"><b>Défi déjà validé aujourd’hui. Bravo !</b></div>':'<section class="card center">'+'<p>Quand le défi est fait ensemble, un adulte maintient le bouton pour valider.</p>'+holdButton('Un adulte appuie<br>et maintient')+'</section>'));
 $q('[data-back]').onclick=()=>go('home');
 $q('[data-say]').onclick=()=>{ac();speak(f.goalFr,.8);};
 bindHold(root,()=>{Q={mode:'quest',qk:'disc',items:[],i:0,res:['first'],timers:[],title:questTitle(plan,'disc'),before:stageOf()};Q.rw=completeQuest(t,'disc',['first']);Q.after=stageOf();go('result');});
};

/* ---------- carte ---------- */
const TIER_IC=['','🥉','🥈','🥇'];
function worldStat(w){const ns=w.nodes.map(id=>NBY[id]);const ok=ns.filter(n=>mastery(n.id)>=60||(!NG[n.id]&&started(n.id))).length;const any=ns.some(n=>started(n.id)||unlockedNode(n.id));return {ok,total:ns.length,any,tier:worldTier(w)};}
VIEWS.map=root=>{
 const reg=APP.tab.region||(APP.tab.region=CUR.regions[0].id);
 const tabs=CUR.regions.map(rg=>'<button class="rtab'+(rg.id===reg?' on':'')+'" data-rg="'+rg.id+'">'+$esc(rg.name)+'</button>').join('');
 const cur=curPeriod();
 const ws=WORLDS.filter(w=>w.region===reg).map(w=>{const s=worldStat(w);const pct=Math.round(100*s.ok/s.total);
  return '<button class="world'+(s.any?'':' lock')+'" data-w="'+w.id+'" '+(s.any?'':'disabled')+'><span class="wi" aria-hidden="true">'+(s.any?w.icon:'🔒')+'</span><span class="wt"><span class="nm">'+$esc(w.name)+'</span><span class="bar"><i style="width:'+pct+'%"></i></span><span class="sub">'+s.ok+' sur '+s.total+' étapes'+(s.any?'':' · bientôt')+'</span></span><span class="tier">'+(TIER_IC[s.tier]||'')+'</span></button>';}).join('');
 shell(root,'map','<h1 class="title">Ta carte</h1><p class="muted">Période '+cur+' : <b>'+$esc(PERIOD_NAMES[cur-1]||'')+'</b></p><div class="rtabs">'+tabs+'</div><div class="worlds">'+ws+'</div>');
 $qa('[data-rg]',root).forEach(b=>b.onclick=()=>{APP.tab.region=b.dataset.rg;sfx('tap');render();});
 $qa('[data-w]',root).forEach(b=>b.onclick=()=>{sfx('tap');go('world',b.dataset.w);});
};
VIEWS.world=root=>{
 const w=WBY[APP.arg];if(!w){go('map');return;}const s=worldStat(w);const dn=w.nodes.map(id=>NBY[id]).filter(isDaily);const boss=dn.length>=3;const bs=S.game.boss[w.id];
 const rows=w.nodes.map(id=>{const n=NBY[id];const st=started(id);const un=unlockedNode(id);const m=mastery(id);const b=band(id);
  const ic=!st&&!un?'🔒':!NG[id]?(st?'🏡':'👨‍👩‍👧'):b==='ok'?'⭐':st?'🌱':'⚪';
  const lab=!st&&!un?'Plus tard':!NG[id]?(st?'Fait en famille':'Défi en famille'):st?BAND_LABEL[b]:'Prêt';
  return '<div class="nrow'+(!st&&!un?' lock':'')+' '+(st?'s-'+b:'')+'"><span class="ni">'+ic+'</span><span class="nt"><b>'+$esc(n.title)+'</b><small>'+$esc(n.goal||'')+'</small></span><span class="nb"><span class="badge '+(st?b:'')+'">'+lab+'</span>'+(st&&NG[id]?'<button class="btn ghost small" data-rp="'+id+'" '+(capLock()?'disabled':'')+'>Rejouer</button>':'')+'</span></div>';}).join('');
 shell(root,'map','<button class="back" data-back>← Carte</button><section class="card worldh"><div class="wbig">'+w.icon+'</div><div><h1>'+$esc(w.name)+'</h1><p class="muted">'+s.ok+' sur '+s.total+' étapes · '+(TIER_IC[s.tier]?TIER_IC[s.tier]+' '+['','bronze','argent','or'][s.tier]:'pas encore de trophée')+'</p></div></section>'
  +(boss?'<div class="card boss"><b>🛡️ Le gardien du monde</b><p class="small">'+(bs&&bs.pass?'Vaincu ! Meilleur score : '+bs.best+' sur 8.':bs?'Meilleur score : '+bs.best+' sur 8. Il faut 6 pour le vaincre.':'Il t’attend quand tu auras bien avancé dans ce monde.')+'</p></div>':'')
  +'<div class="nlist">'+rows+'</div>'+(capLock()?'<p class="muted small center">Assez travaillé pour aujourd’hui : les entraînements reviennent demain.</p>':''));
 $q('[data-back]').onclick=()=>go('map');
 $qa('[data-rp]',root).forEach(b=>b.onclick=()=>{ac();startReplay(b.dataset.rp);});
};

/* ---------- camp ---------- */
VIEWS.camp=root=>{
 const g=S.game;const sel=APP.tab.campSel||null;
 const rows=CAMP.map(b=>{const l=g.camp[b.id]||0;const cost=l<3?CAMP_COST[l]:0;const can=l<3&&g.stars>=cost;
  return '<div class="crow'+(sel===b.id?' sel':'')+'" data-row="'+b.id+'"><span class="cn"><b>'+b.n+'</b><small>'+(l?'Niveau '+l+' sur 3':'À construire')+'</small></span>'+(l<3?'<button class="btn small'+(can?'':' ghost')+'" data-buy="'+b.id+'" '+(can?'':'disabled')+'>'+(l?'Améliorer':'Construire')+' · '+cost+' ⭐</button>':'<span class="badge ok">Au maximum</span>')+'</div>';}).join('');
 const vis=g.vis.map(i=>'<span class="vemoji" title="'+$esc(VIS[i][1])+'">'+VIS[i][0]+'</span>').join('');
 shell(root,'camp','<h1 class="title">Ton camp de base</h1><p class="muted">Construis ton camp avec tes étoiles. Chaque visiteur que tu gagnes vient y vivre.</p><div class="campbox">'+campSVG(g.camp)+'</div><div class="card"><div class="kicker">Visiteurs du camp</div><div class="vis-row">'+(vis||'<span class="muted">Réussis les trois quêtes d’un jour pour accueillir un visiteur.</span>')+'</div></div><div class="clist">'+rows+'</div>');
 $qa('[data-slot]',root).forEach(e=>{const f=()=>{APP.tab.campSel=e.dataset.slot;sfx('pop');speak(CAMP.find(b=>b.id===e.dataset.slot).n,.9);render();};e.addEventListener('click',f);e.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();f();}});});
 $qa('[data-buy]',root).forEach(b=>b.onclick=()=>{const id=b.dataset.buy,l=g.camp[id]||0;const c={cur:'star',price:CAMP_COST[l]};if(pay(c)){g.camp[id]=l+1;touch('state/game');sfx('star');speak('Bravo ! '+CAMP.find(x=>x.id===id).n+' est construit.',.9);APP.tab.campSel=id;render();}});
};

/* ---------- Zuri : compagnon et garde-robe ---------- */
VIEWS.zuri=root=>{
 const g=S.game,stage=stageOf();const slot=APP.tab.slot||'hat';const items=COS.filter(c=>c.slot===slot);
 const lo=xpStages[stage-1],hi=xpStages[stage]||lo;const pct=stage>=5?100:Math.round(100*(g.xp-lo)/(hi-lo));
 const cards=items.map(c=>{const own=g.own.indexOf(c.id)>=0,worn=g.worn[slot]===c.id;const prev={};prev[slot]=c.id;
  return '<div class="cos'+(worn?' on':'')+'"><div class="cimg">'+animalSVG(S.cfg.species||'giraffe',Math.max(stage,2),prev,{label:c.name})+'</div><b>'+$esc(c.name)+'</b>'+(own?'<button class="btn small'+(worn?' ghost':'')+'" data-wear="'+c.id+'">'+(worn?'Retirer':'Mettre')+'</button>':'<button class="btn small ghost" data-cbuy="'+c.id+'">'+c.price+' '+(c.cur==='gem'?'💎':'⭐')+'</button>')+'</div>';}).join('');
 shell(root,'zuri','<h1 class="title">'+$esc(zName())+'</h1><section class="card zhead"><div class="zuri-big lg" data-hi>'+companionSvg(stage,{label:zName()})+'</div><p class="muted center">'+STAGE_NAMES[stage-1]+'</p><div class="grow-bar" aria-label="Croissance"><div class="bar"><i style="width:'+pct+'%"></i></div><small class="muted">'+(stage>=5?'Zuri a fini de grandir !':'Zuri grandit à chaque quête.')+'</small></div></section><div class="rtabs">'+SLOTS.map(s=>'<button class="rtab'+(s[0]===slot?' on':'')+'" data-slot="'+s[0]+'" aria-label="'+s[1]+'">'+s[2]+' '+s[1]+'</button>').join('')+'</div><div class="cosg">'+cards+'</div>');
 $q('[data-hi]').onclick=()=>{ac();sfx('pop');speak('Salut ! Je suis '+zName()+'.',.9);};
 $qa('[data-slot]',root).forEach(b=>b.onclick=()=>{APP.tab.slot=b.dataset.slot;sfx('tap');render();});
 $qa('[data-wear]',root).forEach(b=>b.onclick=()=>{const c=COSBY[b.dataset.wear];if(g.worn[c.slot]===c.id)delete g.worn[c.slot];else g.worn[c.slot]=c.id;touch('state/game');sfx('pop');render();});
 $qa('[data-cbuy]',root).forEach(b=>b.onclick=()=>{const c=COSBY[b.dataset.cbuy];if(!b.dataset.sure){if(!canPay(c)){shake(b);sfx('soft');speak('Il te faut encore '+(c.price-(c.cur==='gem'?g.gems:g.stars))+' '+(c.cur==='gem'?'gemmes':'étoiles')+'.',.9);return;}b.dataset.sure=1;b.textContent='Acheter ?';b.classList.remove('ghost');setTimeout(()=>{if(b.isConnected){b.textContent=c.price+' '+(c.cur==='gem'?'💎':'⭐');b.classList.add('ghost');delete b.dataset.sure;}},3000);return;}
  if(pay(c)){g.own.push(c.id);g.worn[c.slot]=c.id;touch('state/game');sfx('star');speak('Super, ça te va bien !',.9);render();}});
};

/* ---------- trophées ---------- */
VIEWS.trophies=root=>{
 const g=S.game;
 const med=[1,2,3,4,5].map(p=>'<div class="medal'+(g.med.indexOf(p)>=0?' on':'')+'"><span>'+(g.med.indexOf(p)>=0?'🏅':'⚪')+'</span><small>'+$esc(PERIOD_NAMES[p-1]||'Période '+p)+'</small></div>').join('');
 const tro=WORLDS.map(w=>{const t=g.tro[w.id]||worldTier(w);return '<div class="trow t'+t+'"><span class="wi">'+w.icon+'</span><span class="tn">'+$esc(w.name)+'</span><span class="tt">'+(TIER_IC[t]||'—')+'</span></div>';}).join('');
 const lan=[7,14,30,60,100].map(m=>'<div class="lan'+(g.streak.lant.indexOf(m)>=0?' on':'')+'"><span>'+(g.streak.lant.indexOf(m)>=0?'🏮':'⚪')+'</span><small>'+m+' jours</small></div>').join('');
 const alb=VIS.map((v,i)=>'<div class="vcard'+(g.vis.indexOf(i)>=0?' got':'')+'" title="'+(g.vis.indexOf(i)>=0?$esc(v[1]):'?')+'"><span>'+(g.vis.indexOf(i)>=0?v[0]:'❔')+'</span><small>'+(g.vis.indexOf(i)>=0?$esc(v[1]):'…')+'</small></div>').join('');
 const bosses=Object.keys(g.boss).filter(k=>g.boss[k].pass).length;
 shell(root,'trophies','<h1 class="title">Salle des trophées</h1><div class="row2"><div class="card mini"><div class="kicker">Meilleure série</div><div class="num">🔥 '+g.streak.best+'</div></div><div class="card mini"><div class="kicker">Gardiens vaincus</div><div class="num">🛡️ '+bosses+'</div></div></div><h3>Médailles des périodes</h3><div class="meds">'+med+'</div><h3>Lanternes de série</h3><div class="meds">'+lan+'</div><h3>Trophées des mondes</h3><div class="trlist card">'+tro+'</div><h3>Album des visiteurs ('+g.vis.length+' sur '+VIS.length+')</h3><div class="album">'+alb+'</div>');
};
