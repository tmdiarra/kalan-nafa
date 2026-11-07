/* ===== GÉNÉRATEURS FRANÇAIS (nœuds du programme) ===== */
const FR={};
const pickWord=(r,d,fresh)=>{const ws=readable(d);const f=ws.filter(x=>x.d===d);return (fresh&&f.length&&r.f()<.6)?r.pick(f):r.pick(ws);};
/* images à choisir */
const picOpts=(r,t,pool,key)=>{const wr=r.sample(pool.filter(x=>x[0]!==t[0]),2);const all=r.shuffle([t].concat(wr));return {o:all.map(x=>O(x[1],x[0])),a:all.indexOf(t)};};

FR.phono_syllables=(r,P)=>{const w=r.pick(SYLW);const k=r.pick(['count','pick']);
 if(k==='count'){const ans=w[2];const set=r.shuffle([1,2,3,4].filter(x=>x!==ans)).slice(0,2).concat(ans);const o=r.shuffle(set);
  return {type:'choice',say:'Écoute le mot : '+w[0]+'. Combien de syllabes entends-tu ?',sayrate:.65,txt:'Syllabes de « '+w[0]+' » : '+ans,vis:'<div class="pic">'+w[1]+'</div><div class="syl">'+'<i></i>'.repeat(0)+'</div>',o:o.map(x=>O(x)),a:o.indexOf(ans),cols:3,big:1,e:'« '+w[0]+' » : tape dans tes mains, il y a '+ans+' syllabe'+(ans>1?'s':'')+'.',sk:'Syllabes',fk:'syl:'+w[0]};}
 const n=w[2];const same=SYLW.filter(x=>x[2]===n&&x[0]!==w[0]);const diff=SYLW.filter(x=>x[2]!==n);
 const t=r.pick(same.length?same:diff);const wr=r.sample(diff.filter(x=>x[0]!==t[0]),2);
 return Object.assign({type:'choice'},(()=>{const all=r.shuffle([t].concat(wr));return {o:all.map(x=>O(x[1],x[0])),a:all.indexOf(t)};})(),{say:'Écoute '+w[0]+'. Quel mot a autant de syllabes ?',sayrate:.65,txt:'Même nombre de syllabes que '+w[0],vis:'<div class="pic">'+w[1]+'</div>',cols:3,pic:1,e:'« '+w[0]+' » a '+n+' syllabe'+(n>1?'s':'')+', comme « '+t[0]+' ».',sk:'Syllabes',fk:'sylm:'+w[0]});};
FR.phono_rhyme_init=(r,P)=>{const k=r.pick(['rime','rime','debut']);
 if(k==='rime'){const g=r.pick(RIMES.filter(x=>x.length>=2));const [a,b]=r.sample(g,2);const others=r.sample([].concat.apply([],RIMES.filter(x=>x!==g)),2);
  const all=r.shuffle([b].concat(others));return {type:'choice',say:'Quel mot rime avec '+a[0]+' ?',txt:'Rime avec « '+a[0]+' » : '+b[0],vis:'<div class="pic">'+a[1]+'</div>',o:all.map(x=>O(x[1],x[0])),a:all.indexOf(b),cols:3,pic:1,e:'« '+a[0]+' » rime avec « '+b[0]+' » : on entend le même son à la fin.',sk:'Rimes',fk:'rime:'+a[0]+'/'+b[0]};}
 const lt=r.pick('lrmspntbdfvj'.split(''));const [w,e]=r.pick(INIT[lt]);const good=r.pick(INIT[lt].filter(x=>x[0]!==w).length?INIT[lt].filter(x=>x[0]!==w):INIT[lt]);
 const ol=r.sample('lrmspntbdfvj'.split('').filter(x=>x!==lt),2).map(x=>r.pick(INIT[x]));const all=r.shuffle([good].concat(ol));
 return {type:'choice',say:'Écoute : '+w+'. Quel mot commence par le même son ?',txt:'Même début que « '+w+' » : '+good[0],vis:'<div class="pic">'+e+'</div>',o:all.map(x=>O(x[1],x[0])),a:all.indexOf(good),cols:3,pic:1,e:'« '+w+' » et « '+good[0]+' » commencent par le même son : '+lt+'.',sk:'Son du début',fk:'deb:'+w};};

/* lettres : P.focus, P.known (listes de lettres) */
FR.init=(r,P)=>{const known=P.known,focus=P.focus;const t=(r.f()<.7)?r.pick(focus):r.pick(known);const bank=INIT[t];const [w,e]=r.pick(bank);
 const pool=known.filter(x=>x!==t&&x!==w[0]);const wr=r.sample(pool,2);
 return ch(r,O(t),wr.map(x=>O(x)),{say:'Écoute le mot : '+w+'. Par quelle lettre commence-t-il ?',txt:'Première lettre de « '+w+' » : '+t,vis:'<div class="pic">'+e+'</div>',cols:3,big:1,e:'« '+w+' » commence par '+t+'.',sk:'Sons des consonnes',fk:'init:'+t+':'+w});};
FR.vowel=(r,P)=>{const kv=P.known,focus=P.focus;const v=(r.f()<.7)?r.pick(focus):r.pick(kv);const bank=VOW[v];const [w,e]=r.pick(bank);const wr=r.sample(kv.filter(x=>x!==v),2);
 return ch(r,O(v),wr.map(x=>O(x)),{say:'Écoute le mot : '+w+'. Quelle voyelle entends-tu ?',txt:'Voyelle entendue dans « '+w+' » : '+v,vis:'<div class="pic">'+e+'</div>',cols:3,big:1,e:'Dans « '+w+' », on entend '+v+'.',sk:'Voyelles',fk:'vow:'+v+':'+w});};
FR.letter=(r,P)=>{const pool=P.known;const t=r.pick(P.focus||pool);const w=r.sample(pool.filter(x=>x!==t),2);
 return ch(r,O(t),w.map(x=>O(x)),{say:'Touche la lettre '+SPEAKL(t)+'.',txt:'Reconnaître la lettre '+t,vis:'',cols:3,big:1,e:'C’est la lettre '+t+'.',sk:'Lettres et sons',fk:'let:'+t});};
FR.init_extra=(r,P)=>{const k=r.pick(['init','init','letter']);if(k==='letter')return FR.letter(r,{known:['c','g','z','q','h','l','m','s'],focus:['c','g','z','q','h']});
 return FR.init(r,{known:['c','g','z','q','h','l','m','s','b','p'],focus:['c','g','z','q','h']});};
const CVok=(c,v)=>!(c==='c'&&(v==='i'||v==='é'))&&!(c==='g'&&(v==='i'||v==='é'));
FR.syl=(r,P)=>{const cs=P.cons,vs=P.vows;const c=r.pick(cs),v=r.pick(vs);if(!CVok(c,v))return FR.syl(r,P);const t=c+v;const cand=[];cs.forEach(x=>{if(x!==c&&CVok(x,v))cand.push(x+v);});vs.forEach(x=>{if(x!==v&&CVok(c,x))cand.push(c+x);});
 const w=r.sample(cand,2);return ch(r,O(t),w.map(x=>O(x)),{say:'Écoute : '+t+'. Quelle est la bonne syllabe ?',sayrate:.6,txt:'Syllabe entendue : '+t,vis:'',cols:3,big:1,e:'On entend « '+t+' ».',sk:'Syllabes',fk:'syl:'+t});};
FR.syl_cvc=(r,P)=>{const k=r.pick(['inv','cvc']);const bank=k==='inv'?SYLINV:SYLCVC;const t=r.pick(bank);
 const cand=[];if(k==='inv'){const vv='aiou'.split('');const l=t[1];vv.forEach(x=>{const z=x+l;if(z!==t&&SYLINV.indexOf(z)>=0||['al','ar','il','ir','ol','or','ul','ur'].indexOf(z)>=0&&z!==t)cand.push(z);});['l','r','s'].forEach(x=>{const z=t[0]+x;if(z!==t)cand.push(z);});}
 else{const [a,b,c]=t.split('');['a','i','o','u'].forEach(x=>{if(x!==b)cand.push(a+x+c);});['l','r','s','p','c','t'].forEach(x=>{if(x!==c)cand.push(a+b+x);});}
 const w=r.sample(uniq(cand,x=>x).filter(x=>x!==t),2);
 return ch(r,O(t),w.map(x=>O(x)),{say:'Écoute : '+t+'. Quelle syllabe entends-tu ?',sayrate:.55,txt:'Syllabe entendue : '+t,vis:'',cols:3,big:1,e:'On entend « '+t+' ».',sk:'Syllabes',fk:'sylc:'+t});};
FR.tool_words=(r,P)=>{const k=r.pick(['hear','hear','gap']);const w=r.pick(TOOLW);
 if(k==='hear'){const wr=r.sample(TOOLW.filter(x=>x!==w),2);return ch(r,O(w),wr.map(x=>O(x)),{say:'Touche le mot : '+w+'.',sayrate:.7,txt:'Mot-outil : '+w,vis:'',cols:3,big:1,e:'C’est le mot « '+w+' ».',sk:'Mots-outils',fk:'tw:'+w});}
 const S=[['Le chat ___ un lait.','boit','a'],['Papa ___ Maman.','et','est'],['Le lion est ___ la savane.','dans','de'],['___ chat dort.','Le','La']];
 const s=[['Papa et Maman.','et',['est','le']],['Le chat est sur le lit.','sur',['dans','et']],['Un chat et un rat.','et',['est','sur']],['Le lion est dans la savane.','dans',['sur','et']],['Le chat dort. Il est petit.','Il',['Un','Le']],['La girafe est grande. Elle mange.','Elle',['Il','Un']]];
 const q=r.pick(s);const gap=q[0].replace(q[1],'___');const o=r.shuffle([q[1]].concat(q[2]));
 return {type:'choice',say:'Quel mot manque ? '+q[0].replace(q[1],'… '),txt:'Mot manquant : '+q[1],vis:'<div class="word sentence">'+gap+'</div>',o:o.map(x=>O(x)),a:o.indexOf(q[1]),cols:3,e:'Le mot qui manque est « '+q[1]+' » : '+q[0],sk:'Mots-outils',fk:'twg:'+q[1]+':'+q[0]};};
FR.read=(r,P)=>{const t=pickWord(r,P.d,true);const ws=readable(P.d);
 const wr=r.sample(ws.filter(x=>x.w!==t.w&&x.e!==t.e&&x.w[0]!==t.w[0]),2);const all=r.shuffle([t].concat(wr));
 return {type:'choice',say:null,txt:'Lire le mot « '+t.w+' »',vis:'<div class="word">'+t.w+'</div>',o:all.map(x=>O(x.e,x.w)),a:all.indexOf(t),cols:3,pic:1,e:'Le mot « '+t.w+' » se lit comme sur l’image.',sk:'Lecture de mots',fk:'read:'+t.w};};
FR.fluency=(r,P)=>{if(r.f()<.5){const it=FR.read(r,{d:r.pick([5,8,9,10,11])});it.sk='Lecture fluide';return it;}const it=FR.sent(r,{d:r.pick([8,9,10,11])});it.sk='Lecture fluide';return it;};
FR.sent=(r,P)=>{const ss=SENT.filter(s=>s.d<=P.d);const t=r.pick(ss);const wr=r.sample(ss.filter(s=>s.s!==t.s&&s.sc!==t.sc),2);const all=r.shuffle([t].concat(wr));
 return {type:'choice',say:null,txt:'Lire la phrase « '+t.s+' »',vis:'<div class="word sentence">'+t.s+'</div>',o:all.map(x=>O(x.sc,x.s)),a:all.indexOf(t),cols:3,pic:1,e:'La phrase est : « '+t.s+' ».',sk:'Lecture de phrases',fk:'sent:'+t.s};};

/* sons complexes : P.focus (sons visés), P.known (sons possibles), build (dictée avec tuiles) */
const sndWord=(r,P)=>{const cands=SND.filter(x=>x[2].some(s=>P.focus.indexOf(s)>=0));return r.pick(cands);};
FR.snd=(r,P)=>{const [w,e,ss]=sndWord(r,P);const t=r.pick(ss.filter(s=>P.focus.indexOf(s)>=0));
 let wr=r.sample(P.known.filter(s=>ss.indexOf(s)<0),2);if(wr.length<2){const more=['ou','on','an','in','oi','ch','gn','eau'].filter(s=>ss.indexOf(s)<0&&wr.indexOf(s)<0);wr=wr.concat(r.sample(more,2-wr.length));}
 if(P.build&&r.f()<.45){const parts=splitDig(w,t);if(parts&&parts.length<=7){const extra=r.sample(['ou','on','an','in','oi','ch','l','r','s','t','m'].filter(x=>parts.indexOf(x)<0),2);
  return {type:'build',say:'Écoute le mot : '+w+'. Écris-le avec les lettres et les sons.',txt:'Écrire sous la dictée : '+w,vis:'<div class="pic">'+e+'</div>',tiles:r.shuffle(parts.concat(extra)),target:parts,join:'',e:'On écrit : '+w+'.',sk:'Sons complexes',fk:'sndb:'+w};}}
 return ch(r,O(t),wr.map(x=>O(x)),{say:'Écoute le mot : '+w+'. Quel son entends-tu ?',txt:'Son entendu dans « '+w+' » : '+t,vis:'<div class="pic">'+e+'</div>',cols:3,e:'Dans « '+w+' », on entend le son « '+t+' ».',sk:'Sons complexes',fk:'snd:'+t+':'+w});};
function splitDig(w,t){const i=w.indexOf(t);if(i<0)return null;const pre=w.slice(0,i).split(''),post=w.slice(i+t.length).split('');return pre.concat([t],post);}
FR.sound_variants=(r,P)=>{const v=r.pick(VARS);const opts={c:['k','s'],g:['g','j'],s:['s','z']}[v[2]];
 return {type:'choice',say:'Écoute le mot : '+v[0]+'. Quel son fait la lettre '+v[2]+' ?',txt:'Son de '+v[2]+' dans « '+v[0]+' » : '+v[3],vis:'<div class="pic">'+v[1]+'</div><div class="word">'+v[0].replace(v[2],'<b class="hl">'+v[2]+'</b>')+'</div>',o:opts.map(x=>O(x)),a:opts.indexOf(v[3]),cols:2,big:1,e:'Dans « '+v[0]+' », la lettre '+v[2]+' fait le son « '+v[3]+' ».',sk:'Lettres qui changent de son',fk:'var:'+v[0]};};

/* compréhension */
const storyIt=(r,S,qi,idx,opts)=>{const q=S.qs[qi];const o=q.o.map(x=>{const m=x.match(/^(\S+)\s(.*)$/);return O('<span class="em">'+m[1]+'</span> '+m[2],m[2]);});const ord=r.shuffle(o.map((_,i)=>i));
 return {type:'choice',say:q.q,ctx:S.t,ctxMode:opts.ctxMode,txt:q.q,vis:'',o:ord.map(i=>o[i]),a:ord.indexOf(q.a),cols:1,e:'La bonne réponse : '+o[q.a].t+'.',sk:'Compréhension',fk:'st:'+idx+':'+qi};};
const allStories=()=>STORY.concat(STORY2);
FR.story_who_where=(r,P)=>{const L=allStories().map((s,i)=>[s,i]);const [S,i]=r.pick(L);const qs=S.qs.map((q,j)=>j).filter(j=>!S.qs[j].k||S.qs[j].k==='qui'||S.qs[j].k==='ou'||/Qui|Où/.test(S.qs[j].q));return storyIt(r,S,r.pick(qs.length?qs:[0]),i,{ctxMode:'listen'});};
FR.story_q=(r,P)=>{const L=allStories().map((s,i)=>[s,i]);const [S,i]=r.pick(L);return storyIt(r,S,r.int(0,S.qs.length-1),i,{ctxMode:'listen'});};
FR.read_text=(r,P)=>{const L=allStories().map((s,i)=>[s,i]);const [S,i]=r.pick(L);return storyIt(r,S,r.int(0,S.qs.length-1),i,{ctxMode:'read'});};
FR.story_infer=(r,P)=>{const L=STORY2.map((s,i)=>[s,i+STORY.length]);const [S,i]=r.pick(L);const qs=S.qs.map((q,j)=>j).filter(j=>S.qs[j].k==='why'||S.qs[j].k==='quand');return storyIt(r,S,r.pick(qs.length?qs:[0]),i,{ctxMode:'read'});};
FR.comp_sentence=(r,P)=>{const it=FR.sent(r,{d:r.pick([6,6,8])});it.sk='Comprendre une phrase';it.say='Lis la phrase, puis touche la bonne image.';return it;};
FR.story_order=(r,P)=>{const [t,pics]=r.pick(SEQS);const sh=r.shuffle(pics.slice());return {type:'build',say:t+' Remets les images dans l’ordre.',txt:'Remettre l’histoire dans l’ordre : '+t,vis:'<p class="stext sm">'+t+'</p>',tiles:sh,target:pics,join:' ',pics:1,e:'L’histoire dans l’ordre : '+pics.join(' puis '),sk:'Ordre des événements',fk:'seq:'+pics.join('')};};

/* dire à voix haute : confirmé par un adulte */
const sayIt=(key,sk)=>(r,P)=>{const t=r.pick(SAYS[key]);return {type:'say',say:t,text:t,txt:t,e:'',sk:sk,fk:'say:'+key+':'+t.slice(0,24)};};
FR.say_story=sayIt('story','Raconter');FR.book_log=sayIt('book','Mon livre');FR.free_write=sayIt('write','Écrire une phrase');FR.oral_sentences=sayIt('sentences','Parler en phrases');FR.oral_describe=sayIt('describe','Décrire');FR.oral_rephrase=sayIt('rephrase','Reformuler');FR.poem=sayIt('poem','Comptine');
FR.explain=sayIt('explain','Expliquer');FR.family_council=sayIt('council','Décider ensemble');FR.feelings_phrase=sayIt('feel','Dire ce que je ressens');FR.en_say=sayIt('en','Anglais');

/* écriture : tracés */
FR.trace_strokes=(r,P)=>{const k=r.pick(Object.keys(STROKES));return {type:'trace',say:'Suis le chemin avec ton doigt. Commence au point vert : '+STROKES[k].n+'.',paths:[STROKES[k].d],label:STROKES[k].n,txt:'Tracer : '+STROKES[k].n,vb:STROKES[k].vb||'0 0 100 100',e:'Suis le chemin du point vert jusqu’au bout.',sk:'Gestes d’écriture',fk:'stroke:'+k};};
const traceLetters=(list,sk,pref)=>(r,P)=>{const l=r.pick(list);return {type:'trace',say:'Trace la lettre '+l+'. Commence au point vert.',paths:LETTERS[l],label:l,big:1,txt:'Tracer la lettre '+l,e:'Suis la lettre du point vert jusqu’au bout.',sk:sk,fk:pref+l};};
FR.trace_letters_round=traceLetters('c a o d g q'.split(' '),'Lettres rondes','tr:');
FR.trace_letters_bridge=traceLetters('i u t p j'.split(' '),'Lettres à ponts','tr:');
FR.trace_letters_loop=traceLetters('l e b h k f'.split(' '),'Lettres à boucles','tr:');
FR.trace_letters_shoulder=traceLetters('n m r s v x z y'.split(' '),'Lettres à épaule','tr:');
FR.trace_caps=(r,P)=>{const l=r.pick('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''));return {type:'trace',say:'Trace la majuscule '+l+'. Commence au point vert.',paths:LETTERS[l],label:l,big:1,txt:'Tracer la majuscule '+l,e:'Suis la lettre du point vert jusqu’au bout.',sk:'Majuscules',fk:'cap:'+l};};
FR.copy_word=(r,P)=>{const t=pickWord(r,r.pick([4,5,8,9,10]),false);const letters=t.w.split('');const pool='aeioulrmstpnbdfvjc'.split('').filter(c=>letters.indexOf(c)<0);
 return {type:'build',say:'Regarde le mot : '+t.w+'. Copie-le avec les lettres.',txt:'Copier le mot : '+t.w,vis:'<div class="pic">'+t.e+'</div><div class="word model">'+t.w+'</div>',tiles:r.shuffle(letters.concat(r.sample(pool,2))),target:letters,join:'',e:'On copie : '+t.w+'.',sk:'Copier un mot',fk:'copyw:'+t.w};};
FR.copy_sentence=(r,P)=>{const t=r.pick(SENT.filter(s=>s.d>=6&&s.d<=10));const toks=t.s.replace("L'araignée","L’ araignée").split(' ');
 return {type:'build',say:'Regarde la phrase. Copie-la en remettant les mots dans l’ordre.',txt:'Copier la phrase : '+t.s,vis:'<div class="pic">'+t.sc+'</div><div class="word sentence model">'+t.s+'</div>',tiles:r.shuffle(toks),target:toks,join:' ',e:'La phrase est : « '+t.s+' ».',sk:'Copier une phrase',fk:'copys:'+t.s};};
FR.syllb=(r,P)=>{const cs=P.cons,vs=P.vows;const c=r.pick(cs),v=r.pick(vs);if(c==='c'&&(v==='i'||v==='é'))return FR.syllb(r,P);const other=r.sample('aeiouélrmstp'.split('').filter(x=>x!==c&&x!==v),2);
 return {type:'build',say:'Écris la syllabe : '+c+v+'.',sayrate:.6,txt:'Écrire la syllabe : '+c+v,vis:'',tiles:r.shuffle([c,v].concat(other)),target:[c,v],join:'',e:'On écrit : '+c+v+'.',sk:'Écrire des mots',fk:'syllb:'+c+v};};
FR.build=(r,P)=>{const ws=readable(P.d).filter(w=>w.w.length<=8);const f=ws.filter(x=>x.d===P.d);const t=(f.length&&r.f()<.5)?r.pick(f):r.pick(ws);const letters=t.w.split('');const pool='aeioulrmstpnbdfvjc'.split('').filter(c=>letters.indexOf(c)<0);
 return {type:'build',say:'Écoute le mot : '+t.w+'. Écris-le avec les lettres.',txt:'Écrire sous la dictée : '+t.w,vis:'<div class="pic">'+t.e+'</div>',tiles:r.shuffle(letters.concat(r.sample(pool,2))),target:letters,join:'',e:'On écrit : '+t.w+'.',sk:'Écrire des mots',fk:'build:'+t.w};};
FR.sort=(r,P)=>{const ss=SENT.filter(s=>s.d<=P.d&&s.d>=6);const t=r.pick(ss);const toks=t.s.replace("L'araignée","L’ araignée").split(' ');
 return {type:'build',say:'Remets les mots dans l’ordre pour faire une phrase : '+t.s,txt:'Reconstituer la phrase : '+t.s,vis:'<div class="pic">'+t.sc+'</div>',tiles:r.shuffle(toks),target:toks,join:' ',e:'La phrase est : « '+t.s+' ».',sk:'Dictée de phrases',fk:'sort:'+t.s};};

/* vocabulaire et grammaire */
FR.vocab_school=(r,P)=>{const t=r.pick(VOCS);const wr=r.sample(VOCS.filter(x=>x[0]!==t[0]),2);const all=r.shuffle([t].concat(wr));
 return {type:'choice',say:'Touche l’image : '+t[0]+'.',txt:'Vocabulaire : '+t[0],vis:'',o:all.map(x=>O(x[1],x[0])),a:all.indexOf(t),cols:3,pic:1,e:'Ça, c’est « '+t[0]+' ».',sk:'Vocabulaire',fk:'voc:'+t[0]};};
FR.vocab_sort=(r,P)=>{const bins=r.sample(['école','maison','jardin'],r.pick([2,3]));const its=[];bins.forEach(b=>r.sample(VOCS.filter(x=>x[2]===b),2).forEach(x=>its.push({h:x[1],t:x[0],bin:b})));
 return {type:'drag',say:'Mets chaque image dans le bon endroit : '+bins.join(', ')+'.',txt:'Ranger les mots : '+bins.join('/'),items:r.shuffle(its),bins:bins.map(b=>({h:{école:'🏫',maison:'🏠',jardin:'🌳'}[b],t:b,id:b})),e:'Chaque objet va à sa place.',sk:'Ranger les mots',fk:'vsort:'+its.map(x=>x.t).sort().join(',')};};
FR.word_family=(r,P)=>{const f=r.pick(FAMW);const good=r.pick(f[1]);const wr=r.sample(f[2],2);const all=r.shuffle([good].concat(wr));
 return {type:'choice',say:'Quel mot est de la même famille que '+f[0]+' ?',txt:'Famille de « '+f[0]+' » : '+good,vis:'<div class="word">'+f[0]+'</div>',o:all.map(x=>O(x)),a:all.indexOf(good),cols:3,e:'« '+good+' » est de la famille de « '+f[0]+' ».',sk:'Famille de mots',fk:'fam:'+f[0]+':'+good};};
FR.maj=(r,P)=>{const ss=SENT.filter(s=>s.d<=P.d&&s.d>=6);const t=r.pick(ss);const s=t.s,low=s[0].toLowerCase()+s.slice(1),nop=s.replace(/\.$/,'');
 const wrong=[low,nop,low.replace(/\.$/,'')];const o=r.shuffle([O(s)].concat(r.sample(wrong,2).map(x=>O(x))));
 return {type:'choice',say:'Quelle phrase est bien écrite ? Pense à la majuscule au début et au point à la fin.',txt:'Phrase bien écrite : « '+s+' »',vis:'',o,a:o.findIndex(x=>x.t===s),cols:1,e:'Une phrase commence par une majuscule et finit par un point.',sk:'Majuscule et point',fk:'maj:'+s};};
FR.gender=(r,P)=>{const ws=readable(P.d).filter(w=>w.g&&w.w.length<9);const t=r.pick(ws);const art=P.art||(r.f()<.5?['un','une']:['le','la']);const ans=t.g==='m'?art[0]:art[1];
 return {type:'choice',say:'Choisis le bon petit mot : '+art[0]+' ou '+art[1]+' '+t.w+' ?',txt:'Choisir '+art[0]+'/'+art[1]+' devant « '+t.w+' »',vis:'<div class="pic">'+t.e+'</div><div class="word"><span class="q">?</span> '+t.w+'</div>',o:art.map(x=>O(x)),a:art.indexOf(ans),cols:2,e:'On dit « '+ans+' '+t.w+' ».',sk:'Le petit mot devant',fk:'gen:'+art[0]+':'+t.w};};
FR.plural=(r,P)=>{const ws=readable(P.d).filter(w=>w.g&&!/(eau|al|s|x)$/.test(w.w)&&w.w.length<8);const t=r.pick(ws);const many=r.f()<.5;const art=r.f()<.5?['un','des']:['le','les'];
 const o=[O(art[0]+' '+t.w),O(art[1]+' '+t.w+'s')];const ans=many?o[1]:o[0];
 return {type:'choice',say:'Combien y en a-t-il ? Choisis la bonne étiquette.',txt:'Singulier ou pluriel : '+ans.t,vis:'<div class="objs"><span class="grp">'+('<span>'+t.e+'</span>').repeat(many?3:1)+'</span></div>',o,a:many?1:0,cols:2,e:'On écrit : '+ans.t+'.',sk:'Singulier et pluriel',fk:'plu:'+t.w+':'+(many?'p':'s')};};
FR.verb_find=(r,P)=>{const v=r.pick(VERBS);const words=v[0].replace(/[.]/g,'').split(' ').filter(x=>x.length>2);const pickN=r.shuffle([v[1]].concat(v[2].filter(x=>x!==v[1])).slice(0,3));
 return {type:'choice',say:'Écoute : '+v[0]+' Quel mot dit ce que l’on fait ?',txt:'Le verbe de « '+v[0]+' » : '+v[1],vis:'<div class="word sentence">'+v[0]+'</div>',o:pickN.map(x=>O(x)),a:pickN.indexOf(v[1]),cols:3,e:'Le verbe est « '+v[1]+' » : c’est ce que l’on fait.',sk:'Le verbe',fk:'verb:'+v[1]};};
FR.orth_rules=(r,P)=>{const t=r.pick(ORTH);const o=r.shuffle([O(t[0]),O(t[1])]);return {type:'choice',say:'Écoute le mot : '+t[0]+'. Quelle écriture est correcte ?',txt:'Orthographe : '+t[0],vis:'<div class="pic">'+t[2]+'</div>',o,a:o.findIndex(x=>x.t===t[0]),cols:2,big:1,e:'On écrit : '+t[0]+'.',sk:'Orthographe',fk:'orth:'+t[0]};};
FR.story_seq_listen=FR.story_order;
