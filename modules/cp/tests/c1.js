const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:860}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_|Fetch API/.test(m.text()))errs.push(m.text())});
await p.goto('file://dist/test.html');await p.waitForTimeout(800);
await p.evaluate(()=>{S.cfg.placed=1;S.cfg.name='Test';go('courses');});await p.waitForTimeout(300);
await p.screenshot({path:'shots/co1.png'});
console.log(await p.evaluate(()=>({rows:document.querySelectorAll('.urow').length,locked:document.querySelectorAll('.urow.lock').length,tabs:document.querySelectorAll('.tabs button').length})));
// all shelves + each unit opens and walks through
const r=await p.evaluate(async()=>{const out=[];for(const u of Object.values(UNIT_BY)){try{openUnit(u.id);const n=(u.pages||u.s||u.lines).length;if(u.kind!=='rhyme'){for(let i=0;i<n;i++){L.si=i;render();}}else render();if(document.querySelectorAll('.lsn').length!==1)out.push('noview '+u.id);
 if(u.kind==='lesson'&&!u.qs){const sp=practiceSpecs(u);const it=materialize(sp);if(it.length<6)out.push('few items '+u.id+' '+it.length);}
 if(u.kind==='story'){if(storyItems(u).some(i=>i.a>=i.o.length))out.push('bad a '+u.id);}
 }catch(e){out.push(u.id+' '+e.message)}}return out;});
console.log('problems',JSON.stringify(r));
await p.evaluate(()=>{openUnit('c-ma-05');});await p.waitForTimeout(600);await p.screenshot({path:'shots/co2.png'});
await p.evaluate(()=>{L.si=L.u.s.length-1;render();});await p.click('[data-next]');await p.waitForTimeout(500);
console.log(await p.evaluate(()=>({mode:Q.mode,n:Q.items.length,view:APP.view})));
for(let i=0;i<8;i++){await p.evaluate(()=>{Q.lock=false;itemDone('first');});await p.waitForTimeout(450);}await p.waitForTimeout(900);
console.log(await p.evaluate(()=>({view:APP.view,h:document.querySelector('h1')&&document.querySelector('h1').textContent,c:S.game.cours,stars:S.game.stars})));
await p.screenshot({path:'shots/co3.png'});
await p.evaluate(()=>{openUnit('r-02');});await p.waitForTimeout(500);await p.screenshot({path:'shots/co4.png'});
await p.click('[data-end]');await p.waitForTimeout(400);console.log(await p.evaluate(()=>document.querySelector('h1').textContent));
await p.evaluate(()=>{Q=null;openUnit('h-01');});await p.waitForTimeout(400);await p.screenshot({path:'shots/co5.png'});
console.log(errs);await b.close();})();
