/* ===== ESPACE PARENTS : code, tableau de bord, réglages ===== */
async function hashPin(pin,salt){const s=salt+':'+pin;try{if(window.crypto&&crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('');}}catch(e){}
 let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return 'f'+(h>>>0).toString(16);}
const newSalt=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36);
const PINST={buf:'',first:'',msg:'',tries:0};
VIEWS.pin=root=>{
 root.className='';const has=!!(S.cfg.pin&&S.cfg.pin.h);const now=Date.now();const locked=(S.cfg.pinLock||0)>now;
 const title=has?'Espace parents':PINST.first?'Confirme le code':'Crée un code parent';
 const sub=has?'Entre ton code à 4 chiffres.':PINST.first?'Entre le même code une deuxième fois.':'Choisis 4 chiffres que seul un adulte connaît. Ils protègent les réglages et les résultats.';
 root.innerHTML='<div class="wrap pinw"><button class="back" data-back>← Retour</button><div class="card pinc"><div class="lockic">🔒</div><h1>'+title+'</h1><p class="muted">'+sub+'</p><div class="pdots" aria-live="polite">'+[0,1,2,3].map(i=>'<i class="'+(i<PINST.buf.length?'on':'')+'"></i>').join('')+'</div><p class="pmsg" role="alert">'+(locked?'Trop d’essais. Réessaie dans '+Math.ceil((S.cfg.pinLock-now)/1000)+' secondes.':PINST.msg||'')+'</p><div class="keypad">'+[1,2,3,4,5,6,7,8,9,'⌫',0,'OK'].map(k=>'<button class="key" data-k="'+k+'" '+(locked?'disabled':'')+' aria-label="'+(k==='⌫'?'Effacer':k==='OK'?'Valider':k)+'">'+k+'</button>').join('')+'</div></div></div>';
 $q('[data-back]').onclick=()=>{PINST.buf='';PINST.first='';PINST.msg='';go('home');};
 if(locked){setTimeout(()=>{if(APP.view==='pin')render();},1000);}
 $qa('[data-k]',root).forEach(b=>b.onclick=async()=>{const k=b.dataset.k;sfx('tap');
  if(k==='⌫'){PINST.buf=PINST.buf.slice(0,-1);PINST.msg='';render();return;}
  if(k==='OK'){return;}
  if(PINST.buf.length<4)PINST.buf+=k;
  if(PINST.buf.length<4){render();return;}
  const val=PINST.buf;PINST.buf='';
  if(!has){if(!PINST.first){PINST.first=val;PINST.msg='';render();return;}
   if(PINST.first!==val){PINST.first='';PINST.msg='Les deux codes sont différents. On recommence.';render();return;}
   const salt=newSalt();S.cfg.pin={s:salt,h:await hashPin(val,salt)};touch('config/main');PINST.first='';PINST.msg='';go('parent');return;}
  const h=await hashPin(val,S.cfg.pin.s);
  if(h===S.cfg.pin.h){PINST.tries=0;PINST.msg='';S.cfg.pinLock=0;go('parent');return;}
  PINST.tries++;PINST.msg='Ce n’est pas le bon code.';sfx('soft');
  if(PINST.tries>=3){S.cfg.pinLock=Date.now()+60000*Math.min(10,PINST.tries-2);PINST.msg='';}
  render();});
};

/* ---------- tableau de bord ---------- */
const BANDC={ok:'Acquis',prog:'En cours',new:'Pas encore'};
function dailyProgress(){const L=NODES.filter(n=>isDaily(n)&&NG[n.id]);return {total:L.length,ok:L.filter(n=>mastered(n.id)).length,st:L.filter(n=>started(n.id)).length};}
function activeDays(){return Object.keys(S.days).filter(k=>S.days[k].q&&Object.keys(S.days[k].q).some(x=>S.days[k].q[x].done)).length;}
function chart14(){const t=TODAY(),L=lastDays(14,t);const mx=Math.max(20,...L.map(d=>d.learn+d.play));const W=320,Hh=120,bw=16,gap=6;
 let s='<svg class="c14" viewBox="0 0 '+W+' '+(Hh+28)+'" role="img" aria-label="Minutes de travail et de jeu sur 14 jours">';
 [0,.5,1].forEach(f=>{const y=Hh-f*Hh*.9;s+='<line x1="0" x2="'+W+'" y1="'+y+'" y2="'+y+'" stroke="currentColor" opacity=".12"/>';});
 L.forEach((d,i)=>{const x=6+i*(bw+gap);const hl=d.learn/mx*Hh*.9,hp=d.play/mx*Hh*.9;
  s+='<rect x="'+x+'" y="'+(Hh-hl)+'" width="'+bw+'" height="'+hl+'" rx="3" fill="var(--c-m)"><title>'+isoOf(d.d)+' : '+d.learn+' min d’apprentissage</title></rect>';
  s+='<rect x="'+x+'" y="'+(Hh-hl-hp)+'" width="'+bw+'" height="'+hp+'" rx="3" fill="var(--accent-2)"><title>'+isoOf(d.d)+' : '+d.play+' min de jeu</title></rect>';
  s+='<text x="'+(x+bw/2)+'" y="'+(Hh+14)+'" font-size="9" text-anchor="middle" fill="currentColor" opacity=".7">'+WD[dowOf(d.d)]+'</text>';});
 return s+'</svg>';}
VIEWS.parent=root=>{
 root.className='';root.dataset.role='parent';document.body.dataset.role='parent';
 const tab=APP.tab.ptab||'resume';const t=TODAY();
 const tabs=[['resume','Résumé'],['revoir','À revoir'],['prog','Programme'],['regl','Réglages'],['kids','Enfants'],['books','Livres']];
 let body='';
 if(tab==='resume'){const ss=subjectStats(),dp=dailyProgress(),r=dayRec(t),L=lastDays(14,t);
  const tl=L.reduce((a,d)=>a+d.learn,0),tp=L.reduce((a,d)=>a+d.play,0);
  body='<div class="row2"><div class="card mini"><div class="kicker">Programme (lecture et maths)</div><div class="num">'+dp.ok+' <small>acquis sur '+dp.total+'</small></div><div class="bar"><i style="width:'+Math.round(100*dp.ok/dp.total)+'%"></i></div><div class="small muted">'+dp.st+' étapes commencées · période '+curPeriod()+' sur 5</div></div><div class="card mini"><div class="kicker">Régularité</div><div class="num">'+activeDays()+' <small>jours actifs</small></div><div class="small muted">Série : '+S.game.streak.cur+' · record : '+S.game.streak.best+'</div></div></div>'
   +'<h3>Maîtrise par matière</h3><div class="card"><table class="tbl"><thead><tr><th>Matière</th><th>Maîtrise moyenne</th><th>Acquis</th><th>Commencé</th></tr></thead><tbody>'+Object.keys(ss).filter(k=>ss[k].total>0).map(k=>'<tr><td><b style="color:'+ss[k].color+'">'+$esc(ss[k].name)+'</b></td><td><div class="bar sm"><i style="width:'+ss[k].avg+'%"></i></div><small>'+ss[k].avg+' %</small></td><td>'+ss[k].mastered+' / '+ss[k].total+'</td><td>'+ss[k].cover+' %</td></tr>').join('')+'</tbody></table><p class="small muted">« Maîtrise moyenne » ne compte que les étapes déjà commencées. Une étape est acquise quand l’enfant la réussit seul sur au moins deux jours différents.</p></div>'
   +'<h3>Temps des 14 derniers jours</h3><div class="card"><div class="legend"><span><i class="lg1"></i> Apprentissage ('+tl+' min)</span><span><i class="lg2"></i> Jeu libre ('+tp+' min)</span></div>'+chart14()+'<p class="small muted">Aujourd’hui : '+Math.round((r.learn||0)/60)+' min d’apprentissage (objectif '+capMin()+' min)'+(r.bonus?' · '+r.bonus+' quête'+(r.bonus>1?'s':'')+' bonus':'')+' · '+Math.round((r.play||0)/60)+' min de jeu.</p><p class="small muted">Cours terminés : '+unitsDone()+' sur '+Object.keys(UNIT_BY).length+' · livres lus : '+booksRead()+' sur '+LIBRARY.length+'.</p></div>';
 } else if(tab==='revoir'){const L=needsPractice();
  body='<h3>Notions à revoir ensemble</h3>'+(L.length?'<p class="muted">Ces notions demandent un coup de pouce. Chaque carte propose une activité hors écran.</p>':'<div class="card note"><b>Rien d’inquiétant pour le moment.</b><p>Le jeu revoit lui-même ce qui n’est pas encore solide.</p></div>')
   +L.map(x=>{const f=x.fiche&&FICHES[x.fiche];return '<div class="card alert"><div class="row"><b class="grow">'+$esc(x.title)+'</b><span class="badge new">'+x.acc+' % de réussite</span></div><p class="small muted">Maîtrise : '+x.m+' %</p>'+(f?'<details><summary>Activité à la maison : '+$esc(f.title)+'</summary><div class="adult"><p><b>Matériel :</b> '+$esc(f.materials)+'</p><p><b>Si l’enfant a du mal :</b> '+$esc(f.ifStruggling)+'</p><p><b>Signe de réussite :</b> '+$esc(f.successSign)+'</p>'+(f.bilingual?'<p><b>Variante bilingue :</b> '+$esc(f.bilingual)+'</p>':'')+'</div></details>':'')+'</div>';}).join('');
 } else if(tab==='prog'){
  body='<h3>Toutes les étapes</h3><p class="muted">Les étapes de lecture et de maths se débloquent dans l’ordre. Les découvertes et défis famille s’ajoutent chaque jour.</p>'
   +[1,2,3,4,5].map(p=>{const ns=NODES.filter(n=>n.period[0]===p);const dd=ns.filter(n=>isDaily(n));const ok=dd.filter(n=>mastery(n.id)>=60).length;
    return '<details class="card pd"><summary><b>Période '+p+' · '+$esc(PERIOD_NAMES[p-1]||'')+'</b> <span class="muted small">'+ok+' sur '+dd.length+' étapes à 60 % ou plus</span></summary><div class="plist">'+ns.map(n=>{const st=started(n.id);const b=st?band(n.id):'lock';return '<div class="prow"><span class="badge '+b+'">'+(st?BANDC[b]:unlockedNode(n.id)?'Prêt':'Plus tard')+'</span><span>'+$esc(n.title)+'</span><small>'+(NG[n.id]&&st?mastery(n.id)+' %':'')+'</small></div>';}).join('')+'</div></details>';}).join('');
 } else {
  const hf=S.cfg.holidayFrom||'',hu=S.cfg.holidayUntil||'';
  body='<h3>Réglages</h3><div class="card form">'
   +'<label class="l" for="s_name">Prénom de l’enfant</label><input type="text" id="s_name" maxlength="16" value="'+$esc(S.cfg.name||'')+'">'
   +'<label class="l" for="s_zn">Nom du compagnon</label><input type="text" id="s_zn" maxlength="14" value="'+$esc(S.cfg.zname||'')+'" placeholder="'+SPECIES[S.cfg.species||'giraffe'].n+'">'
   +'<label class="l">Compagnon</label><div class="seg">'+Object.keys(SPECIES).map(k=>'<button class="rtab'+((S.cfg.species||'giraffe')===k?' on':'')+'" data-spc="'+k+'">'+SPECIES[k].n+'</button>').join('')+'</div>'
   +'<label class="l">Durée maximum par jour (apprentissage)</label><div class="seg">'+[15,20,30].map(m=>'<button class="rtab'+(capMin()===m?' on':'')+'" data-cap="'+m+'">'+m+' min</button>').join('')+'</div><p class="small muted">Recommandé pour cet âge : 15 minutes. C’est un objectif du jour, pas un mur : voici ce qui se passe quand il est atteint.</p>'
   +'<div class="seg">'+[['free','Libre'],['ask','Il demande'],['stop','Pause']].map(m=>'<button class="rtab'+(capMode()===m[0]?' on':'')+'" data-capmode="'+m[0]+'">'+m[1]+'</button>').join('')+'</div><p class="small muted">'+({free:'Libre : l’enfant peut continuer avec des quêtes bonus (aventure en plus ou entraînement). Conseillé s’il aime apprendre.',ask:'Il demande : une fenêtre lui demande s’il veut continuer ou se reposer.',stop:'Pause : les quêtes se verrouillent jusqu’au lendemain.'}[capMode()])+'</p>'
   +'<label class="l">Série de jours</label><label class="chk"><input type="checkbox" id="s_wk" '+(S.cfg.freezeWeekend!==false?'checked':'')+'> Le week-end ne casse pas la série</label>'
   +'<div class="row"><div class="grow"><label class="l" for="s_hf">Pause vacances : du</label><input type="date" id="s_hf" value="'+hf+'"></div><div class="grow"><label class="l" for="s_hu">au</label><input type="date" id="s_hu" value="'+hu+'"></div></div>'
   +'<label class="l" for="s_msg">Message pour l’enfant (lu à voix haute sur l’accueil)</label><input type="text" id="s_msg" maxlength="120" value="'+$esc(S.cfg.msg||'')+'" placeholder="Ex. : Bravo pour ta semaine, on lit ce soir ensemble.">'
   +'<label class="l">Son</label><label class="chk"><input type="checkbox" id="s_snd" '+(S.cfg.sound!==false?'checked':'')+'> Effets sonores</label><label class="chk"><input type="checkbox" id="s_vc" '+(S.cfg.voice!==false?'checked':'')+'> Voix qui lit les consignes</label>'
   +'<label class="l" for="s_rt">Vitesse de la voix</label><input type="range" id="s_rt" min="0.7" max="1.1" step="0.05" value="'+(S.cfg.rate||1)+'"><button class="btn ghost small" data-test>🔊 Tester la voix</button>'
   +'<label class="chk"><input type="checkbox" id="s_nat" '+(S.cfg.natural!==false?'checked':'')+'> Voix française enregistrée (recommandée)</label><p class="small muted" id="vst"></p>'
   +'<label class="l" for="s_dv">Voix de secours de l’appareil (pour les phrases non enregistrées)</label><select id="s_dv"><option value="">Automatique (meilleure voix trouvée)</option>'+frVoices().map(v=>'<option value="'+$esc(v.name)+'"'+(S.cfg.ttsVoice===v.name?' selected':'')+'>'+$esc(v.name)+'</option>').join('')+'</select>'
   +(TTS_OK&&!pickVoice(false)?'<p class="small warnp">Aucune voix française de secours sur cet appareil : seules les phrases enregistrées seront lues.</p>':'')
   +'</div><h3>Code parent</h3><div class="card form"><div class="row"><input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="4" id="s_pin" placeholder="Nouveau code (4 chiffres)" class="grow"><button class="btn ghost small" data-pin>Changer</button></div><p class="small muted" id="pinres"></p><p class="small muted">Le code garde les réglages à l’abri d’un enfant curieux. Ce n’est pas un coffre-fort : toute personne qui ouvre cette page avec le même accès peut l’utiliser.</p></div>'
   +'<h3>Données</h3><div class="card form"><p class="small muted" id="syncl">État de l’enregistrement : '+$esc(syncLabel())+'.</p><button class="btn ghost" data-exp>Enregistrer une copie des progrès (fichier)</button><p class="small muted" id="expres"></p><hr><p class="small">Tout effacer et recommencer de zéro :</p>'+holdButton('Maintenir pour effacer','', 'danger')+'<hr><p class="small">Pour essayer : remplir le jeu avec 30 jours de progrès fictifs (remplace les progrès actuels).</p><button class="btn ghost small" data-demo>Charger un exemple de 30 jours</button><p class="small muted" id="demores"></p></div>'
   +'<h3>Comment ça marche</h3><div class="card adult"><p>Chaque jour, trois quêtes : un <b>échauffement</b> (révision), une <b>nouvelle aventure</b> et une <b>découverte</b> ou un <b>défi en famille</b>. Le jeu revoit les notions à intervalles qui s’allongent (1, 3, 7, 16 jours) pour qu’elles restent.</p><p>Un adulte doit confirmer à voix haute les activités où l’enfant parle ou écrit sur papier (bouton à maintenir). Le jeu ne punit jamais : après une erreur, il aide d’abord un peu, puis beaucoup.</p><p>Le programme couvre cinq périodes, soit environ cinq mois à raison de 15 minutes par jour.</p></div>';
 }
if(tab==='books'){body='<h3>Livres gratuits à lire avec votre enfant</h3><div class="card form">'+freeBooksHtml()+'<p class="small muted">La Bibliothèque de l’application contient '+LIBRARY.length+' livres lus à voix haute, avec des questions de compréhension.</p></div>';}
 if(tab==='kids'){body='<h3>Les enfants de cet appareil</h3><div class="card form"><p class="small muted">Chaque enfant a son compagnon, son plan de la journée et ses progrès. Les réglages de voix, de son et le code parent sont partagés.</p>'
  +'<div class="kidlist">'+KIDS.list.map(k=>'<div class="kidrow'+(k.id===KID?' me':'')+'"><span class="ke">'+({giraffe:'🦒',elephant:'🐘',lion:'🦁'}[k.species]||'👤')+'</span><span class="kt"><b>'+$esc(k.name||'Nouvel enfant')+'</b><small>'+(k.id===KID?'Affiché ici · ':'')+(k.stars!=null?k.stars+' ⭐ · ':'')+(k.streak?k.streak+' jour'+(k.streak>1?'s':'')+' de suite':'pas encore de série')+'</small></span>'+(k.id===KID?'':'<button class="btn ghost small" data-kswitch="'+k.id+'">Voir</button>')+(KIDS.list.length>1?'<button class="btn ghost small" data-kdel="'+k.id+'" aria-label="Supprimer '+$esc(k.name||'')+'">🗑️ Supprimer</button>':'')+'</div>').join('')+'</div>'
  +(KIDS.list.length>1?'<label class="l" for="k_dev">Cet appareil s’ouvre sur…</label><select id="k_dev"><option value="">« Qui joue ? » (demander à chaque fois)</option>'+KIDS.list.map(k=>'<option value="'+k.id+'"'+((function(){try{return localStorage.getItem(LSD)===k.id;}catch(e){return false;}})()?' selected':'')+'>'+$esc(k.name||'Enfant')+' (toujours)</option>').join('')+'</select><p class="small muted">Utile si cette tablette appartient à un seul enfant. Chaque appareil a son propre réglage.</p>':'')
  +'<div class="row"><input type="text" id="k_new" maxlength="20" placeholder="Prénom du nouvel enfant" class="grow"><button class="btn" data-kadd>Ajouter</button></div><p class="small muted" id="kres"></p></div>';}
 root.innerHTML='<div class="wrap parentw"><header class="top"><button class="back" data-exit>← Quitter l’espace parents</button><span class="pill">'+$esc(S.cfg.name||'Enfant')+'</span></header><h1>Espace parents</h1>'+(KIDS.list.length>1?'<div class="kidpick" role="tablist">'+KIDS.list.map(k=>'<button class="kp'+(k.id===KID?' on':'')+'" data-kswitch="'+k.id+'">'+$esc(k.name||'Enfant')+'</button>').join('')+'</div>':'')+'<div class="rtabs ptabs">'+tabs.map(x=>'<button class="rtab'+(x[0]===tab?' on':'')+'" data-pt="'+x[0]+'">'+x[1]+'</button>').join('')+'</div><div id="pbody">'+body+'</div></div>';
 $q('[data-exit]').onclick=()=>{delete document.body.dataset.role;go(KIDS.list.length>1?'who':'home');};
 $qa('[data-kswitch]',root).forEach(b=>b.onclick=()=>{if(b.dataset.kswitch!==KID)switchKid(b.dataset.kswitch,'parent');});
 const kd=$q('#k_dev',root);if(kd)kd.onchange=e=>{try{if(e.target.value)localStorage.setItem(LSD,e.target.value);else localStorage.removeItem(LSD);}catch(x){}};
 const ka=$q('[data-kadd]',root);if(ka)ka.onclick=()=>{const nm=$q('#k_new').value.trim();if(!nm){$q('#kres').textContent='Écris d’abord un prénom.';return;}if(KIDS.list.length>=8){$q('#kres').textContent='Huit enfants au maximum.';return;}if(KIDS.list.some(k=>(k.name||'').toLowerCase()===nm.toLowerCase())){$q('#kres').textContent='Ce prénom existe déjà.';return;}addKid(nm);};
 $qa('[data-kdel]',root).forEach(b=>b.onclick=()=>{const k=kidEntry(b.dataset.kdel);if(!k)return;sfx('tap');
  const d=document.createElement('div');d.className='askmore';d.setAttribute('role','alertdialog');
  d.innerHTML='<div class="card"><h2>Supprimer '+$esc(k.name||'cet enfant')+' ?</h2><p>Tous ses progrès (étoiles, compagnon, leçons) seront effacés. Cette action est définitive.</p><div class="row center"><button class="btn big dangerb" data-yes>Oui, supprimer</button><button class="btn ghost big" data-no>Annuler</button></div></div>';
  document.body.appendChild(d);d.querySelector('[data-no]').onclick=()=>d.remove();
  d.querySelector('[data-yes]').onclick=async function(){this.disabled=true;this.textContent='Suppression…';try{await removeKid(k.id);}catch(e){}d.remove();};});
 $qa('[data-pt]',root).forEach(b=>b.onclick=()=>{APP.tab.ptab=b.dataset.pt;render();});
 if(tab==='regl'){
  const cfgSet=(k,v)=>{S.cfg[k]=v;touch('config/main');};
  $q('#s_name').onchange=e=>cfgSet('name',e.target.value.trim());$q('#s_zn').onchange=e=>cfgSet('zname',e.target.value.trim());
  $qa('[data-spc]',root).forEach(b=>b.onclick=()=>{cfgSet('species',b.dataset.spc);render();});
  $qa('[data-capmode]',root).forEach(b=>b.onclick=()=>{cfgSet('capMode',b.dataset.capmode);render();});
  $qa('[data-cap]',root).forEach(b=>b.onclick=()=>{cfgSet('cap',+b.dataset.cap);render();});
  $q('#s_wk').onchange=e=>cfgSet('freezeWeekend',e.target.checked);
  $q('#s_hf').onchange=e=>cfgSet('holidayFrom',e.target.value);$q('#s_hu').onchange=e=>cfgSet('holidayUntil',e.target.value);
  $q('#s_msg').onchange=e=>cfgSet('msg',e.target.value.trim());
  $q('#s_snd').onchange=e=>cfgSet('sound',e.target.checked);$q('#s_vc').onchange=e=>cfgSet('voice',e.target.checked);$q('#s_rt').onchange=e=>cfgSet('rate',+e.target.value);$q('#s_nat').onchange=e=>cfgSet('natural',e.target.checked);$q('#s_dv').onchange=e=>cfgSet('ttsVoice',e.target.value||null);{const v=voiceStatus();const el=$q('#vst');if(el)el.textContent=v.total?('Voix enregistrées : '+v.have+' phrases prêtes sur '+v.total+(v.failed?' (certains paquets n’ont pas pu être chargés).':(VOICE.done?'.':' — chargement en cours…'))):'Voix enregistrées : non disponibles.';}
  $q('[data-test]').onclick=()=>{ac();speak('Bonjour ! Je suis la voix de ton compagnon. Écoute bien.',.85);};
  $q('[data-pin]').onclick=async()=>{const v=$q('#s_pin').value.trim();const res=$q('#pinres');if(!/^\d{4}$/.test(v)){res.textContent='Le code doit avoir exactement 4 chiffres.';return;}const salt=newSalt();S.cfg.pin={s:salt,h:await hashPin(v,salt)};touch('config/main');$q('#s_pin').value='';res.textContent='Code changé.';};
  $q('[data-exp]').onclick=async()=>{const res=$q('#expres');try{const dl=window.claude&&await claude.use('downloads');if(!dl){res.textContent='L’enregistrement de fichier n’est pas disponible ici. Les progrès restent sauvegardés dans la page.';return;}
    const data=JSON.stringify({exporte:new Date().toISOString(),cfg:Object.assign({},S.cfg,{pin:undefined}),jeu:S.game,etapes:S.nodes,jours:S.days},null,1);await dl.save({filename:'safari-cp-progres.json',data});res.textContent='Fichier proposé à l’enregistrement.';}catch(e){res.textContent='Enregistrement annulé.';}};
  let demoSure=false;$q('[data-demo]').onclick=function(){if(!demoSure){demoSure=true;this.textContent='Confirmer : remplacer les progrès ?';return;}this.disabled=true;seedDemo(30,.82);$q('#demores').textContent='Exemple chargé.';setTimeout(()=>go('parent'),300);};
  bindHold(root,async()=>{const keep={pin:S.cfg.pin,cap:S.cfg.cap,name:S.cfg.name,zname:S.cfg.zname,species:S.cfg.species,sound:S.cfg.sound,voice:S.cfg.voice,rate:S.cfg.rate,natural:S.cfg.natural,capMode:S.cfg.capMode,ttsVoice:S.cfg.ttsVoice,freezeWeekend:S.cfg.freezeWeekend};
   const keys=Object.keys(S.days);if(APP.db&&APP.canWrite){for(const k of keys){try{await APP.db.doc(kp(KID)+'days/'+k).delete();}catch(e){}}}
   S.nodes={};S.days={};S.game=defaultGame();S.cfg=keep;ensureState();['config/main','state/nodes','state/game'].forEach(touch);APP.tab={};document.body.removeAttribute('data-role');go('setup');});
 }
 /* verrouillage automatique après 5 minutes d'inactivité */
 clearTimeout(APP.autoLock);const chk=()=>{if(APP.view!=='parent')return;if(Date.now()-APP.last>300000){delete document.body.dataset.role;go('home');}else APP.autoLock=setTimeout(chk,15000);};APP.autoLock=setTimeout(chk,15000);
};

/* ---------- exemple de données (démo / essais) : simule des journées de jeu ---------- */
function seedDemo(n,acc){
 const keep={pin:S.cfg.pin,cap:S.cfg.cap,name:S.cfg.name||'Démo',zname:S.cfg.zname,species:S.cfg.species||'giraffe',sound:S.cfg.sound,voice:S.cfg.voice,rate:S.cfg.rate,natural:S.cfg.natural,capMode:S.cfg.capMode,ttsVoice:S.cfg.ttsVoice,freezeWeekend:S.cfg.freezeWeekend,placed:1};
 S.nodes={};S.days={};S.game=defaultGame();S.cfg=keep;ensureState();
 const today=dayNum();const rnd=RNG(hashStr('demo'+n));
 try{for(let d=0;d<n;d++){TEST_TODAY=today-n+d;const plan=planFor(TEST_TODAY);
   QKEYS.forEach(qk=>{const sp=plan[qk];if(rnd.f()<.08)return;const items=materialize(sp.specs);const res=items.map(it=>{const ok=rnd.f()<acc;if(it.node)recordFacet(it.node,it.fk,ok,it.tier);return ok?'first':'second';});
    if(!items.length)res.push('first');completeQuest(TEST_TODAY,qk,res);});const rr=dayRec(TEST_TODAY);rr.learn=540+rnd.int(0,360);rr.play=120+rnd.int(0,420);}}
 finally{TEST_TODAY=null;}
 S.cfg.startDay=today-n;touch('config/main');touch('state/nodes');touch('state/game');Object.keys(S.days).forEach(k=>touch('days/'+k));}

/* ---------- démarrage ---------- */
async function startApp(){
 ROOT=document.getElementById('app');render();
 const act=await loadAll();
 if(!act){go('who');return;}
 if(!S.cfg.species)S.cfg.species='giraffe';
 go(S.cfg.placed?'home':'setup');
}
