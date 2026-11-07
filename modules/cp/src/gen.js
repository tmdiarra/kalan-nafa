/* ===== GÉNÉRATEURS DE QUESTIONS (déterministes par jour et par activité) ===== */
function hashStr(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function RNG(seed){let s=(seed>>>0)||1;const f=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};
 for(let i=0;i<4;i++)f();
 return {f,int:(a,b)=>a+Math.floor(f()*(b-a+1)),pick:a=>a[Math.floor(f()*a.length)],
  shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;},
  sample(a,n){return this.shuffle(a).slice(0,n);}};}
const O=(h,t)=>({h:String(h),t:t==null?String(h).replace(/<[^>]*>/g,''):t});
function ch(r,correct,wrongs,extra){const all=r.shuffle([correct].concat(wrongs));return Object.assign({type:'choice',o:all,a:all.indexOf(correct)},extra||{});}
function numOpts(r,n,lo,hi,k){k=k||3;const set=[n];let tries=0;while(set.length<k&&tries++<60){const d=r.pick([-3,-2,-1,1,2,3]);const v=n+d;if(v>=lo&&v<=hi&&set.indexOf(v)<0)set.push(v);}
 while(set.length<k){const v=r.int(lo,hi);if(set.indexOf(v)<0)set.push(v);}
 const all=r.shuffle(set);return {type:'choice',o:all.map(v=>O(v)),a:all.indexOf(n),cols:k};}
const objs=(e,n,per)=>{per=per||5;let h='<div class="objs">';for(let i=0;i<n;i+=per){h+='<span class="grp">';for(let j=i;j<Math.min(n,i+per);j++)h+='<span>'+e+'</span>';h+='</span>';}return h+'</div>';};
const tenFrame=(k)=>{let h='<div class="tf">';for(let i=0;i<10;i++)h+='<i class="'+(i<k?'on':'')+'"></i>';return h+'</div>';};
function tensBlocks(t,u){let h='<div class="blocks">';for(let i=0;i<t;i++){h+='<span class="ten">';for(let j=0;j<10;j++)h+='<i></i>';h+='</span>';}h+='<span class="units">';for(let j=0;j<u;j++)h+='<i></i>';return h+'</span></div>';}
const barHtml=(n,color,label)=>'<div class="bar2"><span class="lab">'+label+'</span><span class="cubes" style="--c:'+color+'">'+'<i></i>'.repeat(n)+'</span></div>';
function shapeSVG(k,c){c=c||'var(--c-m)';const f='fill="'+c+'" fill-opacity=".25" stroke="'+c+'" stroke-width="5" stroke-linejoin="round"';
 const body=k==='carré'?'<rect x="16" y="16" width="68" height="68" '+f+'/>':k==='rectangle'?'<rect x="6" y="28" width="88" height="44" '+f+'/>':k==='triangle'?'<polygon points="50,12 90,86 10,86" '+f+'/>':'<circle cx="50" cy="50" r="38" '+f+'/>';
 return '<svg class="shape" viewBox="0 0 100 100" aria-hidden="true">'+body+'</svg>';}
const NUMW=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix'];
const uniq=(arr,f)=>{const seen={};return arr.filter(x=>{const k=f(x);if(seen[k])return false;seen[k]=1;return true;});};

/* ---------- MATHÉMATIQUES ---------- */
const MG={
 count(r,P){const o=r.pick(OBJ),n=r.int(P.lo,P.hi);
  return Object.assign(numOpts(r,n,Math.max(0,P.lo-2),P.hi+2),{say:'Combien y a-t-il de '+o.pl+' ?',txt:'Compter : '+n+' '+o.pl,vis:objs(o.e,n,n>10?10:5),e:'Il y a '+n+' '+o.pl+'. Compte-les un par un avec ton doigt.',sk:'Dénombrer'});},
 seq(r,P){const k=r.pick(['after','before','between','missing']);let n,q,ans,vis='';
  if(k==='after'){n=r.int(P.lo,P.hi-1);ans=n+1;q='Quel nombre vient juste après '+n+' ?';vis='<div class="big">'+n+' → ?</div>';}
  else if(k==='before'){n=r.int(P.lo+1,P.hi);ans=n-1;q='Quel nombre vient juste avant '+n+' ?';vis='<div class="big">? ← '+n+'</div>';}
  else if(k==='between'){n=r.int(P.lo,P.hi-2);ans=n+1;q='Quel nombre est entre '+n+' et '+(n+2)+' ?';vis='<div class="big">'+n+' · ? · '+(n+2)+'</div>';}
  else{n=r.int(P.lo,P.hi-3);const m=r.int(1,2);ans=n+m;const arr=[n,n+1,n+2,n+3].map((x,i)=>i===m?'?':x);q='Complète la suite des nombres.';vis='<div class="big">'+arr.join(' · ')+'</div>';}
  return Object.assign(numOpts(r,ans,Math.max(0,P.lo-2),P.hi+2),{say:q,txt:q.replace(/\?$/,'')+(k==='missing'?vis.replace(/<[^>]*>/g,''):''),vis,e:'La bonne réponse est '+ans+'. Récite les nombres dans l’ordre pour la trouver.',sk:'Suite des nombres'});},
 compare(r,P){const a=r.int(P.lo,P.hi);let b=r.int(P.lo,P.hi);if(b===a)b=a>P.lo?a-1:a+1;
  const k=r.pick(['big','small','sign']);
  if(k==='sign'){const ans=a<b?'<':'>';return {type:'choice',say:'Choisis le bon signe entre '+a+' et '+b+'.',txt:'Comparer '+a+' ○ '+b,vis:'<div class="big">'+a+' <span class="q">?</span> '+b+'</div>',o:['<','>','='].map(x=>O(x)),a:['<','>','='].indexOf(ans),cols:3,e:a+(a<b?' est plus petit que ':' est plus grand que ')+b+'.',sk:'Comparer des nombres'};}
  const big=k==='big',ans=big?Math.max(a,b):Math.min(a,b),opts=r.shuffle([a,b]);
  return {type:'choice',say:big?'Touche le plus grand nombre.':'Touche le plus petit nombre.',txt:big?'Le plus grand : '+a+' ou '+b:'Le plus petit : '+a+' ou '+b,vis:'',o:opts.map(x=>O(x)),a:opts.indexOf(ans),cols:2,e:ans+' est '+(big?'le plus grand':'le plus petit')+' nombre.',sk:'Comparer des nombres'};},
 order(r,P){const s=r.sample(Array.from({length:P.hi-P.lo+1},(_,i)=>i+P.lo),3);const t=s.slice().sort((a,b)=>a-b);
  return {type:'build',say:'Range les nombres du plus petit au plus grand.',txt:'Ranger '+s.join(', ')+' du plus petit au plus grand',vis:'',tiles:s.map(String),target:t.map(String),join:' ',e:'Dans l’ordre : '+t.join(', ')+'.',sk:'Ranger des nombres'};},
 comp10(r){const k=r.int(1,9),ans=10-k;return Object.assign(numOpts(r,ans,0,10),{say:k+' et combien font dix ?',txt:k+' + ? = 10',vis:tenFrame(k)+'<div class="big">'+k+' + ? = 10</div>',e:k+' + '+ans+' = 10. Regarde les cases vides.',sk:'Compléments à 10'});},
 decomp(r){const n=r.int(4,10),a=r.int(1,n-1),ans=n-a;return Object.assign(numOpts(r,ans,0,10),{say:n+', c’est '+a+' et combien ?',txt:n+' = '+a+' + ?',vis:'<div class="objs"><span class="grp">'+'<span>🟢</span>'.repeat(a)+'</span><span class="grp">'+'<span>🟠</span>'.repeat(ans)+'</span></div><div class="big">'+n+' = '+a+' + ?</div>',e:n+' = '+a+' + '+ans+'.',sk:'Décomposer un nombre'});},
 tens(r,P){const k=r.pick(P.kinds||['read','dz','un']);const t=r.int(P.t0,P.t1),u=r.int(0,9),n=10*t+u;
  if(k==='read')return Object.assign(numOpts(r,n,Math.max(0,n-12),n+12),{say:'Quel nombre vois-tu ?',txt:'Lire '+t+' dizaine(s) et '+u+' unité(s) : '+n,vis:tensBlocks(t,u),e:t+' dizaines et '+u+' unités, cela fait '+n+'.',sk:'Dizaines et unités'});
  if(k==='dz')return Object.assign(numOpts(r,t,0,6),{say:'Dans '+n+', combien y a-t-il de dizaines ?',txt:'Dizaines dans '+n,vis:'<div class="big">'+n+'</div>',e:'Dans '+n+', il y a '+t+' dizaines et '+u+' unités.',sk:'Dizaines et unités'});
  return Object.assign(numOpts(r,u,0,9),{say:'Dans '+n+', combien y a-t-il d’unités ?',txt:'Unités dans '+n,vis:'<div class="big">'+n+'</div>',e:'Dans '+n+', il y a '+t+' dizaines et '+u+' unités.',sk:'Dizaines et unités'});},
 add(r,P){const a=r.int(1,P.max-1),b=r.int(1,P.max-a),n=a+b;const o=r.pick(OBJ);
  const vis=P.pics?'<div class="eq">'+objs(o.e,a)+'<b>+</b>'+objs(o.e,b)+'</div><div class="big">'+a+' + '+b+' = ?</div>':'<div class="big">'+a+' + '+b+' = ?</div>';
  return Object.assign(numOpts(r,n,Math.max(0,n-3),n+3),{say:a+' plus '+b+', combien ça fait ?',txt:a+' + '+b,vis,e:a+' + '+b+' = '+n+'.',sk:'Addition'});},
 sub(r,P){const a=r.int(2,P.max),b=r.int(1,a-1),n=a-b;const o=r.pick(OBJ);
  const vis=P.pics?'<div class="objs"><span class="grp">'+'<span>'+o.e+'</span>'.repeat(n)+'</span><span class="grp">'+'<span class="gone">'+o.e+'</span>'.repeat(b)+'</span></div><div class="big">'+a+' − '+b+' = ?</div>':'<div class="big">'+a+' − '+b+' = ?</div>';
  return Object.assign(numOpts(r,n,Math.max(0,n-3),n+3),{say:a+' moins '+b+', combien ça fait ?',txt:a+' − '+b,vis,e:a+' − '+b+' = '+n+'.',sk:'Soustraction'});},
 dbl(r){const n=r.int(1,10);const ans=2*n,half=r.f()<.5;
  if(!half)return Object.assign(numOpts(r,ans,0,20),{say:'Quel est le double de '+n+' ?',txt:'Double de '+n,vis:'<div class="eq">'+objs('🔵',n)+objs('🔵',n)+'</div><div class="big">double de '+n+'</div>',e:'Le double de '+n+' est '+ans+' : '+n+' + '+n+'.',sk:'Doubles et moitiés'});
  return Object.assign(numOpts(r,n,0,10),{say:'Quelle est la moitié de '+ans+' ?',txt:'Moitié de '+ans,vis:objs('🔵',ans,10)+'<div class="big">moitié de '+ans+'</div>',e:'La moitié de '+ans+' est '+n+' car '+n+' + '+n+' = '+ans+'.',sk:'Doubles et moitiés'});},
 prob(r,P){const nm=r.pick(NAMES),o=r.pick(OBJ),pr=nm[1]==='f'?'Elle':'Il';const kinds=P.kinds||['plus','moins','tot','diff'];const k=r.pick(kinds);let a,b,q,ans,vis,say;
  if(k==='plus'){a=r.int(2,9);b=r.int(1,Math.min(9,15-a));ans=a+b;say=nm[0]+' a '+a+' '+o.pl+'. '+pr+' en gagne '+b+'. Combien en a-t-'+(nm[1]==='f'?'elle':'il')+' maintenant ?';vis='<div class="eq">'+objs(o.e,a)+'<b>+</b>'+objs(o.e,b)+'</div>';}
  else if(k==='moins'){a=r.int(4,12);b=r.int(1,a-1);ans=a-b;say=nm[0]+' a '+a+' '+o.pl+'. '+pr+' en donne '+b+'. Combien en reste-t-'+(nm[1]==='f'?'elle':'il')+' ?';vis='<div class="objs"><span class="grp">'+'<span>'+o.e+'</span>'.repeat(ans)+'</span><span class="grp">'+'<span class="gone">'+o.e+'</span>'.repeat(b)+'</span></div>';}
  else if(k==='tot'){a=r.int(2,8);b=r.int(2,8);ans=a+b;say='Dans un panier, il y a '+a+' '+o.pl+'. Dans l’autre panier, il y en a '+b+'. Combien y en a-t-il en tout ?';vis='<div class="eq">'+objs(o.e,a)+'<b>+</b>'+objs(o.e,b)+'</div>';}
  else{b=r.int(2,7);a=b+r.int(1,5);ans=a-b;const n2=r.pick(NAMES.filter(x=>x[0]!==nm[0]));say=nm[0]+' a '+a+' '+o.pl+'. '+n2[0]+' en a '+b+'. Combien de '+o.pl+' '+nm[0]+' a-t-'+(nm[1]==='f'?'elle':'il')+' de plus ?';vis='<div class="rows">'+objs(o.e,a,10)+objs(o.e,b,10)+'</div>';}
  return Object.assign(numOpts(r,ans,Math.max(0,ans-3),ans+3),{say,txt:say,vis,e:'Réponse : '+ans+'. '+(k==='plus'||k==='tot'?'On ajoute : on fait une addition.':'On enlève : on fait une soustraction.'),sk:'Problèmes'});},
 length(r){const k=r.pick(['long','short','cubes']);
  if(k==='cubes'){const n=r.int(3,12);return Object.assign(numOpts(r,n,1,14),{say:'Combien de cubes mesure cette bande ?',txt:'Mesurer : '+n+' cubes',vis:barHtml(n,'var(--c-m)',''),e:'La bande mesure '+n+' cubes.',sk:'Longueurs'});}
  const a=r.int(3,12);let b=r.int(3,12);if(b===a)b=a+1;const cols=[['🟥','rouge','#d64545'],['🟦','bleu','#3b6fe0']];const A=cols[0],B=cols[1];const ans=k==='long'?(a>b?A:B):(a<b?A:B);
  return {type:'choice',say:k==='long'?'Quelle bande est la plus longue ?':'Quelle bande est la plus courte ?',txt:(k==='long'?'Plus longue':'Plus courte')+' : rouge '+a+' ou bleu '+b,vis:barHtml(a,A[2],A[0])+barHtml(b,B[2],B[0]),o:[O(A[0]+' rouge',A[1]),O(B[0]+' bleu',B[1])],a:ans===A?0:1,cols:2,e:'La bande '+ans[1]+' est '+(k==='long'?'la plus longue':'la plus courte')+'.',sk:'Longueurs'};},
 space(r){const pairs=[['🐱','🐶','chat','chien'],['🐘','🦒','éléphant','girafe'],['🚗','🏠','voiture','maison'],['⭐','🌙','étoile','lune'],['🦁','🌳','lion','arbre']];const p=r.pick(pairs);
  const k=r.pick(['lr','ud','pos']);
  if(k==='lr'){const left=r.f()<.5;const vis='<div class="scene">'+(left?'<span>'+p[0]+'</span><span>'+p[1]+'</span>':'<span>'+p[1]+'</span><span>'+p[0]+'</span>')+'</div>';
   return {type:'choice',say:'Où est le '+p[2]+' ? À gauche ou à droite ?',txt:'Où est le '+p[2]+' ? (il est à '+(left?'gauche':'droite')+')',vis,o:[O('à gauche'),O('à droite')],a:left?0:1,cols:2,e:'Le '+p[2]+' est à '+(left?'gauche':'droite')+'.',sk:'Se repérer dans l’espace'};}
  if(k==='ud'){const up=r.f()<.5;const vis='<div class="scene v">'+(up?'<span>'+p[0]+'</span><span>'+p[1]+'</span>':'<span>'+p[1]+'</span><span>'+p[0]+'</span>')+'</div>';
   return {type:'choice',say:'Où est le '+p[2]+' ? Au-dessus ou en dessous ?',txt:'Où est le '+p[2]+' ? (il est '+(up?'au-dessus':'en dessous')+')',vis,o:[O('au-dessus'),O('en dessous')],a:up?0:1,cols:2,e:'Le '+p[2]+' est '+(up?'au-dessus':'en dessous')+'.',sk:'Se repérer dans l’espace'};}
  const pos=r.int(0,2);const cells=[0,1,2].map(i=>'<span>'+(i===pos?'⭐':'')+'</span>').join('');
  return {type:'choice',say:'Où est l’étoile ? À gauche, au milieu ou à droite ?',txt:'Où est l’étoile ? ('+['à gauche','au milieu','à droite'][pos]+')',vis:'<div class="scene cells">'+cells+'</div>',o:[O('à gauche'),O('au milieu'),O('à droite')],a:pos,cols:3,e:'L’étoile est '+['à gauche','au milieu','à droite'][pos]+'.',sk:'Se repérer dans l’espace'};},
 shape(r){const names=['carré','rectangle','triangle','cercle'];const k=r.pick(['name','find']);const t=r.pick(names);const cl=r.pick(['var(--c-m)','var(--c-f)','var(--ok)']);
  if(k==='name'){const w=r.sample(names.filter(x=>x!==t),2);return ch(r,O(t),w.map(x=>O(x)),{say:'Comment s’appelle cette figure ?',txt:'Nommer la figure : '+t,vis:'<div class="bigshape">'+shapeSVG(t,cl)+'</div>',cols:3,e:'C’est un'+(t==='cercle'?' ':' ')+t+'.',sk:'Figures géométriques'});}
  const w=r.sample(names.filter(x=>x!==t),2);const oc=n=>O(shapeSVG(n,cl),n);const all=r.shuffle([t].concat(w));
  return {type:'choice',say:'Touche le '+t+'.',txt:'Trouver le '+t,vis:'',o:all.map(oc),a:all.indexOf(t),cols:3,e:'Voici le '+t+'.',sk:'Figures géométriques'};},
 data(r){const fr=r.sample([['🍎','pomme'],['🍌','banane'],['🍓','fraise'],['🍒','cerise']],3);const n=[r.int(1,6),r.int(1,6),r.int(1,6)];
  const vis='<div class="rows data">'+fr.map((f,i)=>'<div><b>'+f[0]+'</b><span>'+f[0].repeat(n[i])+'</span></div>').join('')+'</div>';
  if(r.f()<.5){const i=r.int(0,2);return Object.assign(numOpts(r,n[i],0,8),{say:'Combien y a-t-il de '+fr[i][1]+'s ?',txt:'Lire le tableau : '+fr[i][1]+'s = '+n[i],vis,e:'Il y a '+n[i]+' '+fr[i][1]+'s.',sk:'Lire un tableau'});}
  const mx=Math.max.apply(null,n);if(n.filter(x=>x===mx).length>1){n[0]=mx+1;}const m2=Math.max.apply(null,n),im=n.indexOf(m2);
  const vis2='<div class="rows data">'+fr.map((f,i)=>'<div><b>'+f[0]+'</b><span>'+f[0].repeat(n[i])+'</span></div>').join('')+'</div>';
  return ch(r,O(fr[im][0],fr[im][1]),fr.filter((_,i)=>i!==im).map(f=>O(f[0],f[1])),{say:'Quel fruit y en a-t-il le plus ?',txt:'Quel fruit y en a le plus : '+fr[im][1],vis:vis2,cols:3,e:'Il y a le plus de '+fr[im][1]+'s : '+m2+'.',sk:'Lire un tableau'});}
};
const MPLAN={
 1:[[{g:'count',lo:1,hi:6},{g:'count',lo:4,hi:10}],[{g:'seq',lo:1,hi:10}]],
 2:[[{g:'count',lo:11,hi:20},{g:'count',lo:8,hi:14}],[{g:'seq',lo:10,hi:20}]],
 3:[[{g:'compare',lo:1,hi:20}],[{g:'order',lo:1,hi:20},{g:'compare',lo:1,hi:20}]],
 4:[[{g:'comp10'}],[{g:'decomp'},{g:'comp10'}]],
 5:[[{g:'tens',t0:1,t1:2,kinds:['read']},{g:'tens',t0:1,t1:2,kinds:['dz','un']}],[{g:'tens',t0:1,t1:2},{g:'seq',lo:10,hi:29}]],
 6:[[{g:'add',max:10,pics:1}],[{g:'add',max:20},{g:'add',max:10}]],
 8:[[{g:'sub',max:10,pics:1}],[{g:'sub',max:20},{g:'add',max:20}]],
 9:[[{g:'dbl'}],[{g:'dbl'},{g:'add',max:20},{g:'sub',max:20}]],
 10:[[{g:'tens',t0:3,t1:5,kinds:['read']},{g:'tens',t0:3,t1:5}],[{g:'seq',lo:30,hi:59},{g:'compare',lo:30,hi:59}]],
 11:[[{g:'prob',kinds:['plus','moins']}],[{g:'prob'}]],
 12:[[{g:'length'}],[{g:'space'}]],
 13:[[{g:'shape'}],[{g:'data'},{g:'shape'}]]
};
function evalSpecs(d){const days=d===7?[1,2,3,4,5,6]:[1,2,3,4,5,6,8,9,10,11,12,13];let L=[];days.forEach(x=>{MPLAN[x].forEach(g=>g.forEach(s=>L.push(s)));});return L;}
function genMaths(d,key,variant,n){
 const r=RNG(hashStr('M'+d+key+variant));let specs;
 if(key==='m-eval'){specs=r.shuffle(evalSpecs(d));}else specs=MPLAN[d][key==='m1'?0:1];
 const out=[],seen={};let i=0,guard=0;
 while(out.length<n&&guard++<200){const sp=key==='m-eval'?specs[i%specs.length]:specs[i%specs.length];i++;const q=MG[sp.g](r,sp);if(seen[q.txt])continue;seen[q.txt]=1;out.push(q);}
 return out;
}

/* ---------- FRANÇAIS ---------- */
const readable=d=>WORDS.filter(w=>w.d<=d);
const SPEAKL=l=>l+(LEX[l]?', comme '+LEX[l]:'');
const FG={
 letter(r,d){const pool=knownV(d).concat(knownC(d));const t=r.pick(pool);const w=r.sample(pool.filter(x=>x!==t),2);
  return ch(r,O(t),w.map(x=>O(x)),{say:'Touche la lettre '+SPEAKL(t)+'.',txt:'Reconnaître la lettre '+t,vis:'',cols:3,big:1,e:'C’est la lettre '+t+'.',sk:'Lettres et sons'});},
 vowel(r,d){const kv=knownV(d);const v=r.pick(kv);const [w,e]=r.pick(VOW[v]);const wr=r.sample(kv.filter(x=>x!==v),2);
  return ch(r,O(v),wr.map(x=>O(x)),{say:'Écoute le mot : '+w+'. Quelle voyelle entends-tu ?',txt:'Voyelle entendue dans « '+w+' » : '+v,vis:'<div class="pic">'+e+'</div>',cols:3,big:1,e:'Dans « '+w+' », on entend '+v+'.',sk:'Voyelles'});},
 init(r,d){const fresh=NEWC[d]||[];const pool=knownC(d).concat(['a','o']);const t=(fresh.length&&r.f()<.7)?r.pick(fresh):r.pick(pool);const [w,e]=r.pick(INIT[t]);
  const wr=r.sample(pool.filter(x=>x!==t&&!(w[0]===x)),2);
  return ch(r,O(t),wr.map(x=>O(x)),{say:'Écoute le mot : '+w+'. Par quelle lettre commence-t-il ?',txt:'Première lettre de « '+w+' » : '+t,vis:'<div class="pic">'+e+'</div>',cols:3,big:1,e:'« '+w+' » commence par '+t+'.',sk:'Sons des consonnes'});},
 syl(r,d){const cs=knownC(d),vs=knownV(d);const c=r.pick(cs),v=r.pick(vs);const bad=(c,v)=>c==='c'&&(v==='i'||v==='é');if(bad(c,v))return FG.syl(r,d);const t=c+v;
  const cand=[];cs.forEach(x=>{if(x!==c&&!bad(x,v))cand.push(x+v);});vs.forEach(x=>{if(x!==v&&!bad(c,x))cand.push(c+x);});const w=r.sample(cand,2);
  return ch(r,O(t),w.map(x=>O(x)),{say:'Écoute : '+t+'. Quelle est la bonne syllabe ?',sayrate:.6,txt:'Syllabe entendue : '+t,vis:'',cols:3,big:1,e:'On entend « '+t+' ».',sk:'Syllabes'});},
 snd(r,d){const ks=knownS(d),fresh=SNDNEW[d]||[];const focus=fresh.length?fresh:ks;
  const cands=SND.filter(x=>x[2].some(s=>focus.indexOf(s)>=0));const [w,e,ss]=r.pick(cands);const t=r.pick(ss.filter(s=>focus.indexOf(s)>=0));
  let wr=r.sample(ks.filter(s=>ss.indexOf(s)<0),2);if(wr.length<2){const more=['ou','on','an','in','oi','ch','gn','eau'].filter(s=>ss.indexOf(s)<0&&wr.indexOf(s)<0);wr=wr.concat(r.sample(more,2-wr.length));}
  return ch(r,O(t),wr.map(x=>O(x)),{say:'Écoute le mot : '+w+'. Quel son entends-tu ?',txt:'Son entendu dans « '+w+' » : '+t,vis:'<div class="pic">'+e+'</div>',cols:3,big:1,e:'Dans « '+w+' », on entend le son « '+t+' ».',sk:'Sons complexes'});},
 read(r,d){const ws=readable(d);const fresh=ws.filter(x=>x.d===d);const t=(fresh.length&&r.f()<.6)?r.pick(fresh):r.pick(ws);
  const wr=r.sample(ws.filter(x=>x.w!==t.w&&x.e!==t.e&&x.w[0]!==t.w[0]),2);
  const all=r.shuffle([t].concat(wr));
  return {type:'choice',say:null,txt:'Lire le mot « '+t.w+' »',vis:'<div class="word">'+t.w+'</div>',o:all.map(x=>O(x.e,x.w)),a:all.indexOf(t),cols:3,pic:1,e:'Le mot « '+t.w+' » se lit comme sur l’image.',sk:'Lecture de mots'};},
 sent(r,d){const ss=SENT.filter(s=>s.d<=d);const t=r.pick(ss);const wr=r.sample(ss.filter(s=>s.s!==t.s&&s.sc!==t.sc),2);const all=r.shuffle([t].concat(wr));
  return {type:'choice',say:null,txt:'Lire la phrase « '+t.s+' »',vis:'<div class="word sentence">'+t.s+'</div>',o:all.map(x=>O(x.sc,x.s)),a:all.indexOf(t),cols:3,pic:1,e:'La phrase est : « '+t.s+' ».',sk:'Lecture de phrases'};},
 build(r,d){const ws=readable(d).filter(w=>w.w.length<=8);const fresh=ws.filter(x=>x.d===d);const t=(fresh.length&&r.f()<.6)?r.pick(fresh):r.pick(ws);
  const letters=t.w.split('');const pool='aeioulrmstpnbdfvjc'.split('').filter(c=>letters.indexOf(c)<0);const extra=r.sample(pool,2);
  return {type:'build',say:'Écoute le mot : '+t.w+'. Écris-le avec les lettres.',txt:'Écrire sous la dictée : '+t.w,vis:'<div class="pic">'+t.e+'</div>',tiles:r.shuffle(letters.concat(extra)),target:letters,join:'',e:'On écrit : '+t.w+'.',sk:'Écrire des mots'};},
 syllb(r,d){const cs=knownC(d),vs=knownV(d);const c=r.pick(cs),v=r.pick(vs);if(c==='c'&&(v==='i'||v==='é'))return FG.syllb(r,d);
  const other=r.sample('aeiouélrmstp'.split('').filter(x=>x!==c&&x!==v),2);
  return {type:'build',say:'Écris la syllabe : '+c+v+'.',sayrate:.6,txt:'Écrire la syllabe : '+c+v,vis:'',tiles:r.shuffle([c,v].concat(other)),target:[c,v],join:'',e:'On écrit : '+c+v+'.',sk:'Écrire des mots'};},
 sort(r,d){const ss=SENT.filter(s=>s.d<=d&&s.d>=6);const t=r.pick(ss);const toks=t.s.replace("L'araignée","L’ araignée").split(' ');
  return {type:'build',say:'Remets les mots dans l’ordre pour faire une phrase : '+t.s,txt:'Reconstituer la phrase : '+t.s,vis:'<div class="pic">'+t.sc+'</div>',tiles:r.shuffle(toks),target:toks,join:' ',e:'La phrase est : « '+t.s+' ».',sk:'Écrire des mots'};},
 maj(r,d){const ss=SENT.filter(s=>s.d<=d&&s.d>=6);const t=r.pick(ss);const s=t.s,low=s[0].toLowerCase()+s.slice(1),nop=s.replace(/\.$/,'');
  const wrong=[low,nop,low.replace(/\.$/,'')];const o=r.shuffle([O(s)].concat(r.sample(wrong,2).map(x=>O(x))));
  return {type:'choice',say:'Quelle phrase est bien écrite ? Pense à la majuscule au début et au point à la fin.',txt:'Phrase bien écrite : « '+s+' »',vis:'',o,a:o.findIndex(x=>x.t===s),cols:1,e:'Une phrase commence par une majuscule et finit par un point.',sk:'Majuscule et point'};},
 gender(r,d){const ws=readable(d).filter(w=>w.g&&w.w.length<9);const t=r.pick(ws);const art=r.f()<.5?['un','une']:['le','la'];const ans=t.g==='m'?art[0]:art[1];
  return {type:'choice',say:'Choisis le bon petit mot : '+(art[0]==='un'?'un ou une':'le ou la')+' '+t.w+' ?',txt:'Choisir '+art[0]+'/'+art[1]+' devant « '+t.w+' »',vis:'<div class="pic">'+t.e+'</div><div class="word"><span class="q">?</span> '+t.w+'</div>',o:art.map(x=>O(x)),a:art.indexOf(ans),cols:2,e:'On dit « '+ans+' '+t.w+' ».',sk:'Genre et nombre'};},
 plural(r,d){const ws=readable(d).filter(w=>w.g&&!/(eau|al|s|x)$/.test(w.w)&&w.w.length<8);const t=r.pick(ws);const many=r.f()<.5;const art=r.f()<.5?['un','des']:['le','les'];
  const o=[O(art[0]+' '+t.w),O(art[1]+' '+t.w+'s')];const ans=many?o[1]:o[0];
  return {type:'choice',say:'Combien y en a-t-il ? Choisis la bonne étiquette.',txt:'Singulier ou pluriel : '+ans.t,vis:'<div class="objs"><span class="grp">'+('<span>'+t.e+'</span>').repeat(many?3:1)+'</span></div>',o,a:many?1:0,cols:2,e:'On écrit : '+ans.t+'.',sk:'Genre et nombre'};}
};
const FPLAN={
 1:{sons:['vowel'],lire:['letter','vowel'],ecrire:[]},
 2:{sons:['vowel','init'],lire:['letter','syl'],ecrire:['syllb']},
 3:{sons:['init','syl'],lire:['syl','read'],ecrire:['syllb','build']},
 4:{sons:['init','syl'],lire:['read','syl'],ecrire:['build']},
 5:{sons:['init','vowel','syl'],lire:['read'],ecrire:['build']},
 6:{sons:['init','vowel'],lire:['sent','read'],ecrire:['sort','build']},
 8:{sons:['snd'],lire:['read','sent'],ecrire:['build','sort']},
 9:{sons:['snd'],lire:['read','sent'],ecrire:['build','sort']},
 10:{sons:['snd'],lire:['read','sent'],ecrire:['build','maj']},
 11:{sons:['snd'],lire:['read','sent'],ecrire:['build','sort']},
 12:{sons:['gender','plural'],lire:['read','sent'],ecrire:['maj','sort','build']},
 13:{sons:['snd','init','vowel'],lire:['sent','read'],ecrire:['build','sort','maj']}
};
function evalFr(d){return d===7?['vowel','init','syl','read','sent','gender']:['vowel','init','snd','read','sent','gender','plural','maj'];}
function genFr(d,key,variant,n){
 const r=RNG(hashStr('F'+d+key+variant));let kinds;
 if(key==='f-eval')kinds=evalFr(d);else if(key==='f-dictee')kinds=d===7?['build','sort','syllb']:['build','sort','maj'];else kinds=FPLAN[d][key==='sons'?'sons':key==='lire'?'lire':'ecrire'];
 if(!kinds.length)kinds=['letter'];
 const out=[],seen={};let i=0,guard=0;
 const ctx=(key==='f-eval'||key==='f-dictee')?(d===7?6:13):d;
 while(out.length<n&&guard++<300){const k=key==='f-eval'?r.shuffle(kinds)[0]:kinds[i%kinds.length];i++;
  let dd=ctx;if(key==='f-eval'&&(k==='snd'))dd=r.pick([8,9,10,11]);
  const q=FG[k](r,dd);if(!q||seen[q.txt])continue;seen[q.txt]=1;out.push(q);}
 while(out.length<n&&out.length>0)out.push(out[out.length%Math.max(1,out.length-0)]);
 return out;
}
function genStory(d,key,variant){const S=STORY[Math.min(13,d-1)];const items=[{type:'story',say:S.t,text:S.t,ns:1,txt:'Écouter l’histoire',sk:'Compréhension'}];
 const r=RNG(hashStr('S'+d+variant));
 S.qs.forEach(q=>{const opts=q.o.map(x=>{const m=x.match(/^(\S+)\s(.*)$/);return O('<span class="em">'+m[1]+'</span> '+m[2],m[2]);});const idx=q.a;const order=r.shuffle(opts.map((o,i)=>i));
  items.push({type:'choice',say:q.q,txt:q.q,vis:'',o:order.map(i=>opts[i]),a:order.indexOf(idx),cols:1,e:'La bonne réponse : '+opts[idx].t+'.',sk:'Compréhension'});});
 return items;}
