/* ===== ACTIVITÉS INTERACTIVES (composants réutilisables) ===== */
const $esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const H=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;};
const lsay=(it)=>it.say||it.txt||'';

/* glisser-déposer avec repli au toucher : un tap sélectionne, un glisser dépose */
function makeDraggable(node,opt){
 let st=null;
 node.addEventListener('pointerdown',ev=>{if(opt.disabled&&opt.disabled(node))return;if(ev.button!=null&&ev.button>0)return;st={x:ev.clientX,y:ev.clientY,moved:false,id:ev.pointerId,ghost:null};try{node.setPointerCapture(ev.pointerId);}catch(e){}ev.preventDefault();});
 node.addEventListener('pointermove',ev=>{if(!st||ev.pointerId!==st.id)return;const dx=ev.clientX-st.x,dy=ev.clientY-st.y;
  if(!st.moved&&Math.hypot(dx,dy)>8){st.moved=true;const r=node.getBoundingClientRect();const g=node.cloneNode(true);g.classList.add('dghost');g.style.width=r.width+'px';g.style.height=r.height+'px';g.style.left=r.left+'px';g.style.top=r.top+'px';document.body.appendChild(g);st.ghost=g;st.ox=ev.clientX-r.left;st.oy=ev.clientY-r.top;node.classList.add('dragging');opt.onStart&&opt.onStart(node);}
  if(st.moved&&st.ghost){st.ghost.style.left=(ev.clientX-st.ox)+'px';st.ghost.style.top=(ev.clientY-st.oy)+'px';const z=opt.zoneAt(ev.clientX,ev.clientY);opt.onHover&&opt.onHover(z);}});
 const end=ev=>{if(!st||ev.pointerId!==st.id)return;const was=st;st=null;try{node.releasePointerCapture(ev.pointerId);}catch(e){}
  if(was.ghost)was.ghost.remove();node.classList.remove('dragging');
  if(was.moved){const z=opt.zoneAt(ev.clientX,ev.clientY);opt.onHover&&opt.onHover(null);if(z)opt.onDrop(node,z);else opt.onCancel&&opt.onCancel(node);}
  else opt.onTap&&opt.onTap(node);};
 node.addEventListener('pointerup',end);node.addEventListener('pointercancel',ev=>{if(!st)return;if(st.ghost)st.ghost.remove();node.classList.remove('dragging');st=null;});
}
const zoneAtFrom=(zones)=>(x,y)=>{let best=null,bd=1e9;zones().forEach(z=>{const r=z.getBoundingClientRect();if(x>=r.left-8&&x<=r.right+8&&y>=r.top-8&&y<=r.bottom+8){const d=Math.hypot(x-(r.left+r.width/2),y-(r.top+r.height/2));if(d<bd){bd=d;best=z;}}});return best;};
function shake(el){if(!el)return;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');}

const ACT={};
/* ----- touche la bonne carte (Audio-Match) ----- */
ACT.choice=(el,it,ctl)=>{
 let att=0,hint=false,locked=false;
 const ctx=it.ctx?'<div class="ctxcard"><button class="icon ctxbtn" data-r="1" aria-label="Réécouter l’histoire">🔊</button>'+(it.ctxMode==='read'?'<p>'+$esc(it.ctx)+'</p>':'<p class="muted">Écoute l’histoire, puis réponds.</p>')+'</div>':'';
 const prompt=it.q||it.say||it.txt||'';
 el.innerHTML=ctx+'<div class="qcard">'+(it.vis||'')+'</div><div class="opts c'+(it.cols||3)+(it.big?' bigl':'')+(it.pic?' pics':'')+'">'+it.o.map((o,j)=>'<button class="opt" data-j="'+j+'" aria-label="'+$esc(o.t)+'">'+o.h+'</button>').join('')+'</div>';
 const btns=[].slice.call(el.querySelectorAll('.opt'));
 const cb=el.querySelector('.ctxbtn');if(cb)cb.onclick=()=>ctl.say(it.ctx,.8);
 if(it.ctx&&it.ctxMode==='listen')ctl.later(500,()=>ctl.say(it.ctx+' '+it.say,.8));
 function pick(j){if(locked)return;const b=btns[j];if(b.disabled)return;
  if(j===it.a){locked=true;b.classList.add('right');btns.forEach(x=>{if(x!==b)x.disabled=true;});ctl.sfx('ok');ctl.cheer(att===0&&!hint?'first':att===0&&hint?'second':'second',()=>ctl.done(att===0?(hint?'second':'first'):(att>=2?'assist':'second')));return;}
  att++;b.classList.add('miss');b.disabled=true;shake(b);ctl.sfx('soft');
  if(att===1){ctl.zuri('Pas tout à fait. Écoute encore !');ctl.say(it.say||'Lis bien, puis touche la bonne image.',.7,it.sayLang);}
  else{/* deuxième erreur : la bonne carte brille et est lue */
   btns.forEach((x,k)=>{if(k!==it.a&&!x.disabled)x.disabled=true;x.classList.toggle('dim',k!==it.a);});btns[it.a].classList.add('glow');btns[it.a].disabled=false;att=2;
   ctl.zuri('Regarde, c’est celle qui brille. Touche-la !');ctl.say(it.o[it.a].t.length<26?it.o[it.a].t:it.e,.75,it.sayLang);}}
 btns.forEach((b,j)=>{b.onclick=()=>{if(att>=2&&j!==it.a)return;pick(j);};});
 ctl.setHint(()=>{if(hint||locked)return;hint=true;const wrong=btns.map((b,k)=>k).filter(k=>k!==it.a&&!btns[k].disabled);if(wrong.length){const k=wrong[0];btns[k].disabled=true;btns[k].classList.add('dim');}ctl.zuri('Un choix en moins pour t’aider.');});
 return {};
};
/* ----- construire (lettres, mots, phrases, images en ordre) ----- */
ACT.build=(el,it,ctl)=>{
 const N=it.target.length;let slots=new Array(N).fill(-1),att=0,locked=false,fixed=new Array(N).fill(false),hint=false;
 const pics=!!it.pics;
 el.innerHTML='<div class="qcard">'+(it.vis||'')+'</div><div class="bslots'+(pics?' pics':'')+'" aria-label="Ma réponse">'+it.target.map((_,i)=>'<div class="slot" data-i="'+i+'"></div>').join('')+'</div><div class="btiles'+(pics?' pics':'')+'">'+it.tiles.map((t,i)=>'<button class="tile" data-i="'+i+'" aria-label="'+$esc(t)+'">'+$esc(t)+'</button>').join('')+'</div><div class="brow"><button class="btn ghost small" data-clear="1">Recommencer</button></div>';
 const slotEls=[].slice.call(el.querySelectorAll('.slot')),tileEls=[].slice.call(el.querySelectorAll('.tile'));
 function paint(){slotEls.forEach((s,i)=>{const k=slots[i];s.innerHTML=k>=0?'<span class="tile placed'+(fixed[i]?' fixed':'')+'">'+$esc(it.tiles[k])+'</span>':'';s.classList.toggle('full',k>=0);});tileEls.forEach((t,i)=>{t.classList.toggle('used',slots.indexOf(i)>=0);});}
 function firstEmpty(){return slots.findIndex((x,i)=>x<0);}
 function place(ti,si){if(locked||slots.indexOf(ti)>=0)return;if(si==null||slots[si]>=0)si=firstEmpty();if(si<0)return;slots[si]=ti;ctl.sfx('pop');paint();if(slots.every(x=>x>=0))check();}
 function check(){const got=slots.map(k=>it.tiles[k]);const good=got.join('|')===it.target.join('|');
  if(good){locked=true;el.querySelectorAll('.slot').forEach(s=>s.classList.add('ok'));ctl.sfx('ok');ctl.cheer(att?'second':hint?'second':'first',()=>ctl.done(att?(att>=2?'assist':'second'):(hint?'second':'first')));return;}
  att++;ctl.sfx('soft');
  if(att===1){/* les tuiles mal placées reviennent, la première bonne reste fixée */
   slots.forEach((k,i)=>{if(it.tiles[k]!==it.target[i]){slotEls[i].classList.add('shake');}});
   ctl.later(450,()=>{for(let i=0;i<N;i++){if(it.tiles[slots[i]]===it.target[i]||fixed[i])continue;slots[i]=-1;}
    const f=slots.findIndex((k,i)=>k<0);let tgt=it.target.findIndex((t,i)=>slots[i]<0);if(tgt>=0){const ti=it.tiles.findIndex((t,k)=>t===it.target[tgt]&&slots.indexOf(k)<0);if(ti>=0){slots[tgt]=ti;fixed[tgt]=true;}}
    paint();ctl.zuri('Presque ! J’ai posé la première pour toi.');ctl.say(it.say,.7);if(slots.every(x=>x>=0))check();});}
  else{locked=true;ctl.zuri('Je te montre, tuile après tuile.');autoBuild();}}
 function autoBuild(){slots=new Array(N).fill(-1);fixed=new Array(N).fill(true);paint();let i=0;const step=()=>{if(i>=N){ctl.later(500,()=>ctl.done('assist'));return;}const ti=it.tiles.findIndex((t,k)=>t===it.target[i]&&slots.indexOf(k)<0);slots[i]=ti;paint();ctl.sfx('pop');ctl.say(it.target[i],.7);i++;ctl.later(650,step);};step();}
 el.querySelector('[data-clear]').onclick=()=>{if(locked)return;slots=slots.map((k,i)=>fixed[i]?k:-1);paint();};
 const zones=()=>slotEls;
 tileEls.forEach((t,i)=>makeDraggable(t,{zoneAt:zoneAtFrom(zones),onHover:z=>slotEls.forEach(s=>s.classList.toggle('hover',s===z)),onDrop:(n,z)=>place(i,+z.dataset.i),onTap:()=>place(i),disabled:()=>locked||slots.indexOf(i)>=0}));
 slotEls.forEach((s,i)=>{s.onclick=()=>{if(locked||slots[i]<0||fixed[i])return;slots[i]=-1;paint();};});
 ctl.setHint(()=>{if(hint||locked)return;hint=true;const tgt=slots.findIndex(k=>k<0);if(tgt<0)return;const ti=it.tiles.findIndex((t,k)=>t===it.target[tgt]&&slots.indexOf(k)<0);if(ti>=0){tileEls[ti].classList.add('glow');ctl.zuri('Cette tuile va ici.');ctl.later(1400,()=>tileEls[ti].classList.remove('glow'));}});
 paint();return {};
};
/* ----- ranger dans des boîtes (tri) ----- */
ACT.drag=(el,it,ctl)=>{
 let misses=0,carried=false,sel=null,left=it.items.length,hint=false,locked=false;const wrongBy={};
 el.innerHTML='<div class="dtray">'+it.items.map((x,i)=>'<button class="ditem" data-i="'+i+'" aria-label="'+$esc(x.t)+'"><span class="di">'+x.h+'</span>'+(it.labels?'<small>'+$esc(x.t)+'</small>':'<small>'+$esc(x.t)+'</small>')+'</button>').join('')+'</div><div class="dbins n'+it.bins.length+'">'+it.bins.map(b=>'<div class="dbin" data-b="'+$esc(b.id)+'"><div class="dbh">'+b.h+'</div><div class="dbt">'+$esc(b.t)+'</div><div class="dbc"></div></div>').join('')+'</div>';
 const items=[].slice.call(el.querySelectorAll('.ditem')),bins=[].slice.call(el.querySelectorAll('.dbin'));
 const binFor=id=>bins.find(b=>b.dataset.b===id);
 function put(node,bin,auto){const i=+node.dataset.i;node.classList.remove('sel');node.disabled=true;node.classList.add('placed');bin.querySelector('.dbc').appendChild(node);ctl.sfx('pop');left--;if(!left)finish();}
 function tryDrop(node,bin){if(locked)return;const i=+node.dataset.i,x=it.items[i];
  if(bin.dataset.b===x.bin){put(node,bin);return;}
  misses++;wrongBy[i]=(wrongBy[i]||0)+1;shake(node);ctl.sfx('soft');const good=binFor(x.bin);good.classList.add('pulse');ctl.later(1200,()=>good.classList.remove('pulse'));
  if(wrongBy[i]===1){ctl.zuri('Pas là ! Regarde la boîte qui bouge.');ctl.say(['Où va',x.t+' ?'],.75);}
  else{carried=true;ctl.zuri('Je t’aide : je le porte dans la bonne boîte.');ctl.later(300,()=>put(node,good,true));}}
 function finish(){locked=true;bins.forEach(b=>b.classList.add('ok'));ctl.sfx('ok');const res=misses===0?(hint?'second':'first'):(carried?'assist':'second');ctl.cheer(res,()=>ctl.done(res));}
 items.forEach(n=>makeDraggable(n,{zoneAt:zoneAtFrom(()=>bins),onHover:z=>bins.forEach(b=>b.classList.toggle('hover',b===z)),onDrop:(nd,z)=>tryDrop(nd,z),onTap:nd=>{if(sel&&sel!==nd)sel.classList.remove('sel');sel=nd;nd.classList.add('sel');ctl.say(it.items[+nd.dataset.i].t,.8);},disabled:nd=>nd.disabled||locked}));
 bins.forEach(b=>{b.onclick=()=>{if(sel&&!sel.disabled){const nd=sel;sel=null;tryDrop(nd,b);}};});
 ctl.setHint(()=>{if(hint||locked)return;hint=true;const nd=items.find(x=>!x.disabled);if(nd){const g=binFor(it.items[+nd.dataset.i].bin);g.classList.add('pulse');nd.classList.add('glow');ctl.zuri('Ce petit-là va dans la boîte qui bouge.');ctl.later(1600,()=>{g.classList.remove('pulse');nd.classList.remove('glow');});}});
 return {};
};
/* ----- remplir un panier ou une boîte à dix (compter en déplaçant) ----- */
ACT.fill=(el,it,ctl)=>{
 let inZone=0,att=0,locked=false,hint=false;const tray=it.tray||(it.n+3);
 const frame=it.frame==='ten';const total=it.total||10;
 let zone='';if(frame){zone='<div class="tenbox" data-z="1">'+Array.from({length:total},(_,i)=>'<i class="cell'+(i<(it.have||0)?' have':'')+'">'+(i<(it.have||0)?it.haveObj:'')+'</i>').join('')+'</div>';}
 else zone='<div class="basket" data-z="1"><div class="bk"></div><span class="bkl">le panier</span></div>';
 el.innerHTML='<div class="qcard">'+(it.vis||'<div class="big">'+(frame&&it.have?it.have+' + ? = '+total:it.n)+'</div>')+'</div>'+zone+'<div class="ftray">'+Array.from({length:tray},(_,i)=>'<button class="fobj" data-i="'+i+'" aria-label="un objet">'+it.obj+'</button>').join('')+'</div><div class="brow"><button class="btn ok" data-v="1">C’est bon ✓</button><button class="btn ghost small" data-clear="1">Vider</button></div>';
 const objs=[].slice.call(el.querySelectorAll('.fobj'));const z=el.querySelector('[data-z]');const cells=[].slice.call(el.querySelectorAll('.cell'));
 const count=()=>objs.filter(o=>o.classList.contains('in')).length;
 function setIn(o,v){o.classList.toggle('in',v);if(frame){/* remplit les cases vides dans l'ordre */const empty=cells.filter(c=>!c.classList.contains('have'));empty.forEach(c=>{c.innerHTML='';c.classList.remove('fill');});const k=count();for(let i=0;i<k&&i<empty.length;i++){empty[i].innerHTML=it.obj;empty[i].classList.add('fill');}}else{const bk=el.querySelector('.bk');bk.innerHTML=objs.filter(x=>x.classList.contains('in')).map(()=>'<span>'+it.obj+'</span>').join('');}
  ctl.sfx('pop');if(v)ctl.say(String(it.have?it.have+count():count()),.9);}
 objs.forEach(o=>makeDraggable(o,{zoneAt:zoneAtFrom(()=>[z]),onDrop:(n)=>{if(!locked)setIn(n,true);n.style.visibility='hidden';},onTap:(n)=>{if(locked)return;if(!n.classList.contains('in')){setIn(n,true);n.style.visibility='hidden';}},disabled:n=>locked||n.classList.contains('in')}));
 function reset(){objs.forEach(o=>{o.classList.remove('in');o.style.visibility='';});setIn(objs[0],false);}
 el.querySelector('[data-clear]').onclick=()=>{if(!locked)reset();};
 el.querySelector('[data-v]').onclick=()=>{if(locked)return;const c=count();
  if(c===it.n){locked=true;ctl.sfx('ok');ctl.cheer(att?'second':hint?'second':'first',()=>ctl.done(att?(att>=2?'assist':'second'):hint?'second':'first'));return;}
  att++;ctl.sfx('soft');shake(z);
  if(att===1){ctl.zuri(c<it.n?'Il en manque un peu. Compte avec moi !':'Il y en a trop. Compte avec moi !');ctl.say(['Compte avec moi :'].concat(Array.from({length:it.n},(_,i)=>String(i+1))),.8);}
  else{locked=true;ctl.zuri('Je les mets pour toi.');reset();let k=0;const step=()=>{if(k>=it.n){ctl.later(600,()=>ctl.done('assist'));return;}const o=objs[k];setIn(o,true);o.style.visibility='hidden';k++;ctl.later(450,step);};step();}};
 ctl.setHint(()=>{if(hint)return;hint=true;ctl.zuri('Tu dois en mettre '+it.n+(it.have?' de plus':'')+'.');ctl.say(['Mets',String(it.n),it.have?'jetons de plus.':'objets.'],.8);});
 return {};
};
/* ----- droite numérique (Zuri saute) ----- */
ACT.numline=(el,it,ctl)=>{
 const lo=it.lo,hi=it.hi;let att=0,locked=false,hint=false;
 const n=hi-lo+1;const lab=v=>{if(it.hide===v)return '?';if(it.labels==='all')return String(v);if(it.labels==='ends')return (v===lo||v===hi||v%5===0)?String(v):'';if(it.labels==='step'){const st=it.stepLab||2;return (v%st===0)?String(v):'';}return String(v);};
 let ticks='';for(let v=lo;v<=hi;v++){ticks+='<button class="tick'+(v===it.start?' start':'')+(it.hide===v?' q':'')+'" data-v="'+v+'" aria-label="'+v+'"><i></i><b>'+lab(v)+'</b></button>';}
 el.innerHTML='<div class="qcard"><div class="big">'+(it.txt&&it.jump?$esc(it.txt)+' = ?':'')+'</div></div><div class="nlwrap"><div class="nl" style="--n:'+n+'">'+'<div class="zuri-hop" aria-hidden="true">🦒</div>'+ticks+'</div></div>';
 const tk=[].slice.call(el.querySelectorAll('.tick')),zh=el.querySelector('.zuri-hop');
 const posOf=v=>tk[v-lo];
 function moveTo(v){const t=posOf(v);if(!t)return;const nl=el.querySelector('.nl');const r=t.getBoundingClientRect(),r0=nl.getBoundingClientRect();zh.style.transform='translateX('+(r.left-r0.left+r.width/2-14)+'px)';}
 ctl.later(60,()=>moveTo(it.start));
 function hops(list,done){let i=0;const step=()=>{if(i>=list.length){done&&done();return;}moveTo(list[i]);ctl.sfx('pop');ctl.say(String(list[i]),.9);const t=posOf(list[i]);t&&t.classList.add('hop');i++;ctl.later(650,step);};step();}
 tk.forEach(t=>{t.onclick=()=>{if(locked)return;const v=+t.dataset.v;
  if(v===it.ans){locked=true;t.classList.add('right');moveTo(v);ctl.sfx('ok');ctl.cheer(att?'second':hint?'second':'first',()=>ctl.done(att?(att>=2?'assist':'second'):hint?'second':'first'));return;}
  att++;shake(t);t.classList.add('miss');ctl.sfx('soft');
  if(att===1){ctl.zuri('Regarde le premier saut de Zuri.');const first=it.hops&&it.hops.length?[it.hops[0]]:[Math.min(hi,it.start+1)];hops(first);}
  else{locked=true;ctl.zuri('Je saute et je compte pour toi.');moveTo(it.start);ctl.later(500,()=>hops(it.hops&&it.hops.length?it.hops:[it.ans],()=>{const a=posOf(it.ans);a&&a.classList.add('right');ctl.later(600,()=>ctl.done('assist'));}));}};});
 ctl.setHint(()=>{if(hint)return;hint=true;ctl.zuri('Regarde Zuri sauter.');if(it.hops&&it.hops.length)hops([it.hops[0]]);});
 return {};
};
/* ----- tracer (doigt ou stylet) ----- */
ACT.trace=(el,it,ctl)=>{
 const paths=it.paths;let att=0,locked=false,drawing=false,ink=[],strokesDone=0,hinted=false;const S=300;
 const guide=paths.map(d=>'<path d="'+d+'" class="g0" fill="none" stroke-linecap="round" stroke-linejoin="round"/>').join('');
 const grid=it.grid?Array.from({length:6},(_,i)=>'<path d="M'+(i*20)+' 0V100M0 '+(i*20)+'H100" stroke="currentColor" stroke-opacity=".15" stroke-width=".6"/>').join('')+Array.from({length:36},(_,i)=>'<circle cx="'+((i%6)*20)+'" cy="'+(Math.floor(i/6)*20)+'" r="1.4" fill="currentColor" opacity=".5"/>').join(''):'';
 el.innerHTML='<div class="qcard tr"><div class="trlabel">'+$esc(it.label||'')+'</div></div><div class="tracebox"><svg class="tsvg" viewBox="0 0 100 100" aria-hidden="true">'+grid+'<line x1="0" y1="80" x2="100" y2="80" stroke="currentColor" stroke-opacity="'+(it.big?'.25':'0')+'" stroke-width=".8" stroke-dasharray="3 3"/>'+guide+'<circle class="sdot" r="3.8"/><path class="pen" pathLength="100" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><canvas class="tcv" width="'+S+'" height="'+S+'"></canvas></div><div class="tbar"><div class="bar"><i style="width:0%"></i></div></div><div class="brow"><button class="btn ghost small" data-clear="1">Effacer</button><button class="btn ok" data-ok="1" disabled>J’ai fini ✓</button></div>';
 const svg=el.querySelector('.tsvg'),cv=el.querySelector('.tcv'),cx=cv.getContext('2d'),bar=el.querySelector('.bar i'),okb=el.querySelector('[data-ok]');
 const gp=[].slice.call(svg.querySelectorAll('.g0'));const sdot=svg.querySelector('.sdot');
 /* échantillonner chaque tracé */
 const samples=[];gp.forEach(p=>{let L=0;try{L=p.getTotalLength();}catch(e){L=0;}const step=Math.max(2.2,L/60);for(let s=0;s<=L;s+=step){const q=p.getPointAtLength(s);samples.push([q.x,q.y]);}});
 if(samples.length){sdot.setAttribute('cx',samples[0][0]);sdot.setAttribute('cy',samples[0][1]);}
 const tol=it.straight?10:9;
 function toUnits(ev){const r=cv.getBoundingClientRect();return [(ev.clientX-r.left)*100/r.width,(ev.clientY-r.top)*100/r.height];}
 function pix(u){return [u[0]*S/100,u[1]*S/100];}
 function style(){cx.lineWidth=S*.065;cx.lineCap='round';cx.lineJoin='round';cx.strokeStyle=getComputedStyle(el).getPropertyValue('--ink-pen')||'#2C6BD8';if(!cx.strokeStyle||cx.strokeStyle==='#000000')cx.strokeStyle='#2C6BD8';}
 function coverage(){let c=0;samples.forEach(s=>{for(let i=0;i<ink.length;i++){if(Math.hypot(ink[i][0]-s[0],ink[i][1]-s[1])<=tol){c++;break;}}});return samples.length?c/samples.length:0;}
 function onPath(){if(!ink.length)return 0;let c=0;ink.forEach(q=>{for(let i=0;i<samples.length;i++){if(Math.hypot(q[0]-samples[i][0],q[1]-samples[i][1])<=tol*1.6){c++;break;}}});return c/ink.length;}
 function clearInk(){cx.clearRect(0,0,S,S);ink=[];bar.style.width='0%';okb.disabled=true;}
 cv.addEventListener('pointerdown',ev=>{if(locked)return;drawing=true;try{cv.setPointerCapture(ev.pointerId);}catch(e){}ev.preventDefault();style();const u=toUnits(ev);const p=pix(u);cx.beginPath();cx.moveTo(p[0],p[1]);cx.lineTo(p[0]+.01,p[1]+.01);cx.stroke();ink.push(u);});
 cv.addEventListener('pointermove',ev=>{if(!drawing||locked)return;const u=toUnits(ev);const last=ink[ink.length-1];const p=pix(u),q=pix(last);cx.beginPath();cx.moveTo(q[0],q[1]);cx.lineTo(p[0],p[1]);cx.stroke();ink.push(u);const c=coverage();bar.style.width=Math.round(c*100)+'%';okb.disabled=c<.45;ev.preventDefault();});
 const up=()=>{if(!drawing)return;drawing=false;if(locked||ink.length<3)return;const c=coverage(),on=onPath();
  if(c>=.8&&on>=.55){win(c);}};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{drawing=false;});
 function win(c){if(locked)return;locked=true;ctl.sfx('ok');ctl.cheer(att===0?(hinted?'second':'first'):'second',()=>ctl.done(att===0?(hinted?'second':'first'):att>=2?'assist':'second'));}
 function demo(then){/* le stylo dessine le tracé une fois */const pen=svg.querySelector('.pen');pen.setAttribute('d',paths.join(' '));pen.classList.remove('draw');void pen.getBoundingClientRect();pen.classList.add('draw');ctl.later(1800,()=>{pen.classList.remove('draw');pen.setAttribute('d','');then&&then();});}
 el.querySelector('[data-clear]').onclick=()=>{if(!locked)clearInk();};
 okb.onclick=()=>{if(locked)return;const c=coverage(),on=onPath();
  if(c>=.7&&on>=.45){win(c);return;}
  att++;ctl.sfx('soft');shake(el.querySelector('.tracebox'));
  if(att===1){clearInk();svg.classList.add('thick');sdot.classList.add('blink');ctl.zuri('Essayons encore. Je rends le chemin plus gros.');ctl.say(it.say,.7);}
  else{clearInk();ctl.zuri('Regarde le stylo, puis suis-le.');ctl.say('Regarde, je trace.',.8);demo();if(att>=3){okb.textContent='Continuer';}}
  if(att>=3){locked=true;ctl.later(600,()=>ctl.done('assist'));}};
 ctl.setHint(()=>{if(hinted||locked)return;hinted=true;svg.classList.add('thick');sdot.classList.add('blink');ctl.zuri('Commence au point vert qui clignote.');});
 return {};
};
/* ----- dire à voix haute : un adulte valide en appuyant longuement ----- */
ACT.say=(el,it,ctl)=>{
 let locked=false;
 el.innerHTML='<div class="saycard"><div class="saybig">🗣️</div><p class="saytext">'+$esc(it.text)+'</p></div><div class="brow"><button class="btn ghost" data-r="1">🔊 Écouter la consigne</button></div><div class="holdwrap"><button class="holdbtn" aria-label="Un adulte maintient pour confirmer"><span class="ring"></span><span class="hl">Un adulte appuie<br>et maintient</span></button><p class="muted small">Quand c’est dit ou écrit, un adulte confirme ici.</p></div>';
 el.querySelector('[data-r]').onclick=()=>ctl.say(it.text,.8);
 const b=el.querySelector('.holdbtn'),ring=el.querySelector('.ring');let t0=0,raf=0;
 const tick=()=>{const p=Math.min(1,(performance.now()-t0)/900);ring.style.setProperty('--p',p);if(p>=1){stop();confirm();}else raf=requestAnimationFrame(tick);};
 const start=ev=>{if(locked)return;ev.preventDefault();t0=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);b.classList.add('on');};
 const stop=()=>{cancelAnimationFrame(raf);ring.style.setProperty('--p',0);b.classList.remove('on');};
 function confirm(){locked=true;ctl.sfx('ok');ctl.cheer('first',()=>ctl.done('first'));}
 b.addEventListener('pointerdown',start);b.addEventListener('pointerup',stop);b.addEventListener('pointerleave',stop);b.addEventListener('pointercancel',stop);
 b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();confirm();}});
 return {};
};
/* ----- horloge à régler ----- */
ACT.clock=(el,it,ctl)=>{
 let hour=12,att=0,locked=false;
 el.innerHTML='<div class="qcard"><div class="big" id="ck">Il est … heures</div></div><div class="clockset">'+clockSVG(12,'set')+'</div><p class="muted center">Fais tourner la petite aiguille avec ton doigt.</p><div class="brow"><button class="btn ok" data-v="1">C’est bon ✓</button></div>';
 const svg=el.querySelector('svg'),hh=svg.querySelector('.hh'),lbl=el.querySelector('#ck');
 function setHour(h){hour=h;const a=(h%12)*30*Math.PI/180;hh.setAttribute('x2',(50+22*Math.sin(a)).toFixed(1));hh.setAttribute('y2',(50-22*Math.cos(a)).toFixed(1));lbl.textContent='Il est '+h+' heure'+(h>1?'s':'');}
 function fromEv(ev){const r=svg.getBoundingClientRect();const x=ev.clientX-(r.left+r.width/2),y=ev.clientY-(r.top+r.height/2);let ang=Math.atan2(x,-y)*180/Math.PI;if(ang<0)ang+=360;let h=Math.round(ang/30)%12;if(h===0)h=12;setHour(h);}
 let dr=false;svg.addEventListener('pointerdown',ev=>{if(locked)return;dr=true;svg.setPointerCapture(ev.pointerId);fromEv(ev);ev.preventDefault();});svg.addEventListener('pointermove',ev=>{if(dr&&!locked){fromEv(ev);}});svg.addEventListener('pointerup',()=>{dr=false;ctl.sfx('pop');ctl.say(String(hour),.9);});
 el.querySelector('[data-v]').onclick=()=>{if(locked)return;if(hour===it.hour){locked=true;ctl.sfx('ok');ctl.cheer(att?'second':'first',()=>ctl.done(att?(att>=2?'assist':'second'):'first'));return;}
  att++;ctl.sfx('soft');shake(svg);
  if(att===1){ctl.zuri('Pas encore. Cherche le chiffre '+it.hour+' sur l’horloge.');ctl.say(it.say,.75);}
  else{locked=true;ctl.zuri('Je règle l’horloge pour toi.');setHour(it.hour);ctl.later(1200,()=>ctl.done('assist'));}};
 ctl.setHint(()=>{ctl.zuri('Cherche le chiffre '+it.hour+'.');});
 return {};
};
/* ----- payer avec des pièces ----- */
ACT.pay=(el,it,ctl)=>{
 let sum=0,att=0,locked=false,used=[];
 el.innerHTML='<div class="qcard"><div class="pic">'+it.obj+'</div><div class="big">'+it.price+' €</div></div><div class="paytray" aria-label="Ma monnaie"></div><div class="paysum">J’ai posé : <b>0 €</b></div><div class="coinbox">'+it.coins.map((v,i)=>'<button class="coinb v'+v+(v>=5?' note':'')+'" data-i="'+i+'" data-v="'+v+'" aria-label="'+v+' euros">'+v+' €</button>').join('')+'</div><div class="brow"><button class="btn ghost small" data-clear="1">Reprendre</button><button class="btn ok" data-v2="1">Payer ✓</button></div>';
 const tray=el.querySelector('.paytray'),sumEl=el.querySelector('.paysum b'),coins=[].slice.call(el.querySelectorAll('.coinb'));
 function paint(){sumEl.textContent=sum+' €';tray.innerHTML=used.map(i=>'<span class="coin'+(it.coins[i]>=5?' note':'')+'">'+it.coins[i]+' €</span>').join('');coins.forEach((c,i)=>c.classList.toggle('used',used.indexOf(i)>=0));}
 coins.forEach((c,i)=>{c.onclick=()=>{if(locked||used.indexOf(i)>=0)return;used.push(i);sum+=it.coins[i];ctl.sfx('pop');ctl.say(String(sum),.9);paint();if(sum>it.price){ctl.zuri('Oups, trop ! On reprend la dernière pièce.');ctl.later(700,()=>{const k=used.pop();sum-=it.coins[k];paint();});}};});
 el.querySelector('[data-clear]').onclick=()=>{if(locked)return;used=[];sum=0;paint();};
 el.querySelector('[data-v2]').onclick=()=>{if(locked)return;if(sum===it.price){locked=true;ctl.sfx('ok');ctl.cheer(att?'second':'first',()=>ctl.done(att?(att>=2?'assist':'second'):'first'));return;}
  att++;ctl.sfx('soft');
  if(att===1){ctl.zuri(sum<it.price?'Il manque '+(it.price-sum)+' €.':'C’est trop.');ctl.say(sum<it.price?['Il manque',String(it.price-sum),'euros.']:'C’est trop.',.8);}
  else{locked=true;ctl.zuri('Je paie avec toi.');used=[];sum=0;let rest=it.price;const order=it.coins.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]);order.forEach(o=>{if(o[0]<=rest){used.push(o[1]);rest-=o[0];sum+=o[0];}});paint();ctl.later(1400,()=>ctl.done('assist'));}};
 ctl.setHint(()=>{ctl.zuri('Ajoute des pièces jusqu’à '+it.price+' €.');});
 paint();return {};
};
/* ----- coder avec des flèches ----- */
ACT.arrows=(el,it,ctl)=>{
 const W=it.w,Hh=it.h;let prog=[],att=0,locked=false,running=false;
 const D={'↑':[0,-1],'↓':[0,1],'←':[-1,0],'→':[1,0]};
 let cells='';for(let y=0;y<Hh;y++)for(let x=0;x<W;x++)cells+='<i class="gc'+((x+y)%2?' alt':'')+'" data-x="'+x+'" data-y="'+y+'">'+(x===it.goal[0]&&y===it.goal[1]?'⭐':'')+'</i>';
 el.innerHTML='<div class="gridwrap"><div class="agrid" style="--w:'+W+';--h:'+Hh+'">'+cells+'<div class="zhero" aria-hidden="true">🦒</div></div></div><div class="prog" aria-label="Mon programme"></div><div class="arrowpad">'+['←','↑','↓','→'].map(a=>'<button class="abtn" data-a="'+a+'" aria-label="'+({'↑':'monter','↓':'descendre','←':'à gauche','→':'à droite'})[a]+'">'+a+'</button>').join('')+'</div><div class="brow"><button class="btn ghost small" data-clear="1">Effacer</button><button class="btn ok" data-go="1">Go ! ▶</button></div>';
 const hero=el.querySelector('.zhero'),pr=el.querySelector('.prog');
 const place=(x,y)=>{hero.style.left='calc(('+x+' + .5) * 100% / '+W+')';hero.style.top='calc(('+y+' + .5) * 100% / '+Hh+')';};
 place(it.start[0],it.start[1]);
 const paint=()=>{pr.innerHTML=prog.length?prog.map(a=>'<span>'+a+'</span>').join(''):'<span class="hintp">Choisis des flèches</span>';};paint();
 el.querySelectorAll('.abtn').forEach(b=>b.onclick=()=>{if(locked||running)return;if(prog.length<8){prog.push(b.dataset.a);ctl.sfx('pop');paint();}});
 el.querySelector('[data-clear]').onclick=()=>{if(locked||running)return;prog=[];paint();place(it.start[0],it.start[1]);};
 function run(seq,done){running=true;let x=it.start[0],y=it.start[1];place(x,y);let i=0;const step=()=>{if(i>=seq.length){running=false;done(x,y);return;}const d=D[seq[i]];const nx=x+d[0],ny=y+d[1];if(nx>=0&&ny>=0&&nx<W&&ny<Hh){x=nx;y=ny;}place(x,y);ctl.sfx('pop');i++;ctl.later(560,step);};ctl.later(300,step);}
 el.querySelector('[data-go]').onclick=()=>{if(locked||running||!prog.length)return;
  run(prog,(x,y)=>{if(x===it.goal[0]&&y===it.goal[1]){locked=true;ctl.sfx('ok');ctl.cheer(att?'second':'first',()=>ctl.done(att?(att>=2?'assist':'second'):'first'));return;}
   att++;ctl.sfx('soft');
   if(att===1){ctl.zuri('Pas tout à fait. Voici la première flèche : '+it.sol[0]);ctl.later(900,()=>{prog=[];paint();place(it.start[0],it.start[1]);const b=el.querySelector('.abtn[data-a="'+it.sol[0]+'"]');b&&b.classList.add('glow');ctl.later(1600,()=>b&&b.classList.remove('glow'));});}
   else{locked=true;ctl.zuri('Regarde le bon chemin.');prog=it.sol.slice();paint();ctl.later(500,()=>run(it.sol,()=>ctl.later(700,()=>ctl.done('assist'))));}});};
 ctl.setHint(()=>{ctl.zuri('Va de Zuri jusqu’à l’étoile, case après case.');});
 return {};
};
function mountItem(el,it,ctl){const f=ACT[it.type];if(!f){el.innerHTML='<p>Activité inconnue</p>';ctl.later(500,()=>ctl.done('first'));return {};}return f(el,it,ctl);}
