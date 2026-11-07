const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();p.setDefaultTimeout(5000);const errs=[];
 p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{const K='__fakedb';const load=()=>{try{return JSON.parse(sessionStorage.getItem(K)||'{}')}catch(e){return{}}};const save=o=>sessionStorage.setItem(K,JSON.stringify(o));
  const doc=path=>({get:async()=>{const o=load();const v=o[path];return {id:path.split('/').pop(),exists:v!==undefined,data:()=>v&&JSON.parse(JSON.stringify(v))};},set:async d=>{const o=load();o[path]=JSON.parse(JSON.stringify(d));save(o);},delete:async()=>{const o=load();delete o[path];save(o);}});
  window.claude={use:async n=>{if(n==='db')return {doc,collection:c=>({get:async()=>{const o=load();return {docs:Object.keys(o).filter(k=>k.indexOf(c+'/')===0&&k.slice(c.length+1).indexOf('/')<0).map(k=>({id:k.slice(c.length+1),data:()=>o[k]}))};}})};if(n==='user')return {can:()=>true};return null;}};});
 // legacy local data (as saved by the previous version)
 await p.addInitScript(()=>{if(!localStorage.getItem('safari-cp-v2')&&!sessionStorage.getItem('seeded')){sessionStorage.setItem('seeded','1');localStorage.setItem('safari-cp-v2',JSON.stringify({cfg:{name:'Amadou',species:'lion',placed:1,pin:{s:'x',h:'y'},sound:false,cap:20,ts:5},nodes:{},game:{stars:42},days:{},ts:5}));}});
 await p.goto('file://dist/test.html');await p.waitForTimeout(1200);
 console.log('1 legacy ->',await p.evaluate(()=>[APP.view,S.cfg.name,S.game.stars,S.cfg.pin&&S.cfg.pin.h,S.cfg.sound,S.cfg.cap,KID,KIDS.list.length]));
 await p.evaluate(()=>addKid('Léa'));await p.waitForTimeout(800);
 console.log('2 new kid ->',await p.evaluate(()=>[APP.view,S.cfg.name,KID,S.cfg.pin&&S.cfg.pin.h,S.game.stars,S.cfg.sound]));
 await p.evaluate(()=>{S.cfg.species='elephant';S.cfg.placed=1;S.cfg.startDay=TODAY();S.game.stars=7;touch('config/main');touch('state/game');go('home');});await p.waitForTimeout(300);
 await p.evaluate(()=>{const plan=planFor(TODAY());const it=materialize(plan.warm.specs);completeQuest(TODAY(),'warm',it.map(()=>'first'));touch(dayKeyOf(TODAY()));});await p.waitForTimeout(1500);
 await p.screenshot({path:'shots/m_home_lea.png'});
 await p.evaluate(()=>switchKid('k1'));await p.waitForTimeout(800);
 console.log('3 back to k1 ->',await p.evaluate(()=>[APP.view,S.cfg.name,S.game.stars,Object.keys(S.days).length]));
 // who screen after reload (2 kids)
 await p.evaluate(()=>{localStorage.removeItem('safari-cp-active');});await p.reload();await p.waitForTimeout(1200);
 console.log('4 reload ->',await p.evaluate(()=>[APP.view,KIDS.list.map(k=>k.name+':'+k.stars)]));
 await p.screenshot({path:'shots/m_who.png'});
 await p.click('[data-k="k2"]');await p.waitForTimeout(900);
 console.log('5 pick Léa ->',await p.evaluate(()=>[APP.view,S.cfg.name,S.game.stars,S.cfg.species,Object.keys(S.days).length,S.cfg.sound]));
 await p.screenshot({path:'shots/m_home2.png'});
 // db-only reload for kid 2
 await p.evaluate(()=>{localStorage.clear();});await p.reload();await p.waitForTimeout(1500);
 console.log('6 db only ->',await p.evaluate(()=>[APP.view,KIDS.list.length,KIDS.shared.cap]));
 await p.click('[data-k="k2"]');await p.waitForTimeout(1200);console.log('7',await p.evaluate(()=>[S.cfg.name,S.game.stars,Object.keys(S.days).length,S.cfg.placed]));
 // parent: kids tab + delete
 await p.evaluate(()=>{go('parent');APP.tab.ptab='kids';render();});await p.waitForTimeout(300);await p.screenshot({path:'shots/m_kids.png'});
 await p.evaluate(()=>removeKid('k2'));await p.waitForTimeout(1000);
 console.log('8 after delete ->',await p.evaluate(()=>[APP.view,KID,KIDS.list.length,Object.keys(JSON.parse(sessionStorage.getItem('__fakedb'))).filter(k=>k.indexOf('kids/')===0).length]));
 console.log(await p.evaluate(()=>Object.keys(JSON.parse(sessionStorage.getItem('__fakedb')))));console.log(await p.evaluate(()=>JSON.stringify(JSON.parse(sessionStorage.getItem('__fakedb'))['config/main'])));console.log(errs);await b.close();})();
