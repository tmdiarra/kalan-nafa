const {chromium}=require('playwright');
const DAYS=+process.argv[2]||2, PH=process.argv[3]==='phone';
(async()=>{
 const b=await chromium.launch();const ctx=await b.newContext({viewport:PH?{width:390,height:844}:{width:1000,height:800}});
 const p=await ctx.newPage();p.setDefaultTimeout(4000);const errs=[];
 p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' '+(e.stack||'').split('\n')[1]));
 p.on('console',m=>{if(m.type()==='error'&&!/ERR_TUNNEL/.test(m.text()))errs.push('CONSOLE '+m.text());});
 await p.goto('file://dist/test.html');await p.waitForTimeout(600);
 await p.evaluate(()=>{S.cfg.species='lion';S.cfg.name='Test';S.cfg.placed=1;S.cfg.cap=999;TEST_TODAY=dayNum()+200;go('home');});
 const types={};setInterval(async()=>{try{console.log('  [wd]',JSON.stringify(await p.evaluate(()=>[APP.view,Q&&Q.i,Q&&Q.items&&Q.items[Q.i]&&Q.items[Q.i].type,Q&&Q.items&&Q.items[Q.i]&&Q.items[Q.i].node,Q&&Q.lock])));await p.screenshot({path:'shots/wd.png'});}catch(e){}},6000);let shot={};
 async function solve(){
  const it=await p.evaluate(()=>{const i=Q.items[Q.i];return {type:i.type,a:i.a,target:i.target,tiles:i.tiles,items:i.items,n:i.n,have:i.have,ans:i.ans,hour:i.hour,price:i.price,coins:i.coins,sol:i.sol,ctx:!!i.ctx};});
  types[it.type]=(types[it.type]||0)+1;
  if(!shot[it.type]){shot[it.type]=1;await p.waitForTimeout(250);await p.screenshot({path:'shots/q_'+it.type+'.png'});}
  const wrongFirst=Math.random()<.3;
  if(it.type==='choice'){const j=wrongFirst?(it.a+1)%await p.locator('.opt').count():it.a;await p.click('.opt[data-j="'+j+'"]');if(wrongFirst){await p.waitForTimeout(150);const live=await p.evaluate(()=>[...document.querySelectorAll('.opt')].map(o=>o.disabled));await p.click('.opt[data-j="'+it.a+'"]',{timeout:3000}).catch(async()=>{});}}
  else if(it.type==='build'){const used=[];for(const t of it.target){const idx=await p.evaluate(([t,used])=>{const el=[...document.querySelectorAll('.btiles .tile')];for(let i=0;i<el.length;i++){if(el[i].textContent===t&&!used.includes(i)&&!el[i].classList.contains('used'))return i;}return -1;},[t,used]);used.push(idx);await p.locator('.btiles .tile').nth(idx).click();}}
  else if(it.type==='drag'){for(let k=0;k<it.items.length;k++){const nd=p.locator('.dtray .ditem:not(:disabled)').first();const idx=+await nd.getAttribute('data-i');const bin=it.items[idx].bin;await nd.click();await p.click('.dbin[data-b="'+bin+'"]');}}
  else if(it.type==='fill'){for(let k=0;k<it.n;k++)await p.locator('.fobj:visible').first().click();await p.click('[data-v]');}
  else if(it.type==='numline'){await p.click('.tick[data-v="'+it.ans+'"]');}
  else if(it.type==='trace'){const pts=await p.evaluate(()=>{const cv=document.querySelector('.tcv'),r=cv.getBoundingClientRect();const out=[];document.querySelectorAll('.g0').forEach(pa=>{const L=pa.getTotalLength();const seg=[];for(let s=0;s<=L;s+=L/50){const q=pa.getPointAtLength(s);seg.push([r.left+q.x*r.width/100,r.top+q.y*r.height/100]);}out.push(seg);});return out;});
   for(const seg of pts){await p.mouse.move(seg[0][0],seg[0][1]);await p.mouse.down();for(const q of seg)await p.mouse.move(q[0],q[1]);await p.mouse.up();}
   await p.waitForTimeout(200);if(await p.locator('[data-ok]:not(:disabled)').count())await p.click('[data-ok]');}
  else if(it.type==='say'){const bb=await p.locator('.holdbtn').boundingBox();await p.mouse.move(bb.x+bb.width/2,bb.y+bb.height/2);await p.mouse.down();await p.waitForTimeout(1100);await p.mouse.up();}
  else if(it.type==='clock'){const bb=await p.locator('.clockset svg').boundingBox();const a=(it.hour%12)*30*Math.PI/180;const cx=bb.x+bb.width/2,cy=bb.y+bb.height/2;await p.mouse.click(cx+80*Math.sin(a),cy-80*Math.cos(a));await p.click('[data-v]');}
  else if(it.type==='pay'){let need=it.price;const order=it.coins.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]);for(const o of order){if(o[0]<=need){await p.click('.coinb[data-i="'+o[1]+'"]');need-=o[0];}}await p.click('[data-v2]');}
  else if(it.type==='arrows'){for(const a of it.sol)await p.click('.abtn[data-a="'+a+'"]');await p.click('[data-go]');}
  else throw new Error('type '+it.type);
 }
 async function runQuest(){
  let guard=0;
  while(await p.evaluate(()=>APP.view)==='quest'&&guard++<40){
   await p.waitForTimeout(60);
   const i0=await p.evaluate(()=>Q.i);
   try{await solve();}catch(e){errs.push('SOLVE '+(await p.evaluate(()=>Q&&Q.items[Q.i]&&Q.items[Q.i].type+':'+Q.items[Q.i].node))+' '+e.message.split('\n').slice(0,3).join('|'));await p.evaluate(()=>{if(Q&&!Q.lock&&Q.i<Q.items.length)itemDone('assist');});}
   for(let w=0;w<90;w++){await p.waitForTimeout(100);const st=await p.evaluate(i0=>[APP.view,Q&&Q.i,Q&&Q.lock],i0);if(st[0]!=='quest'||(st[1]!==i0&&!st[2]))break;}
  }
 }
 for(let d=0;d<DAYS;d++){
  await p.evaluate(d=>{TEST_TODAY=dayNum()+200+d;go('home');},d);
  for(const k of ['warm','adv','disc']){
   await p.evaluate(()=>go('home'));
   if(!(await p.locator('[data-q="'+k+'"]:not(:disabled)').count()))continue;
   await p.click('[data-q="'+k+'"]');await p.waitForTimeout(200);
   const v=await p.evaluate(()=>APP.view);
   if(v==='family'){if(!shot.fam){shot.fam=1;await p.screenshot({path:'shots/q_family.png',fullPage:true});}const bb=await p.locator('.holdbtn').boundingBox();await p.mouse.move(bb.x+bb.width/2,bb.y+bb.height/2);await p.mouse.down();await p.waitForTimeout(1100);await p.mouse.up();}
   else await runQuest();
   await p.waitForTimeout(300);
   const rv=await p.evaluate(()=>APP.view);if(rv!=='result'){errs.push('day'+d+' '+k+' ended in view '+rv);continue;}
   if(!shot['res'+k]){shot['res'+k]=1;await p.screenshot({path:'shots/r_'+k+'.png',fullPage:true});}
   await p.click('[data-ok]');
  }
  console.log('day',d,JSON.stringify(await p.evaluate(()=>({stars:S.game.stars,streak:S.game.streak.cur,started:Object.keys(S.nodes).length,vis:S.game.vis.length}))));
 }
 console.log(types);console.log(errs.join('\n')||'no errors');
 await b.close();
})();
