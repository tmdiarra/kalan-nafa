const {chromium}=require('playwright');
(async()=>{const useDb=process.argv[2]==='db';const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();p.setDefaultTimeout(4000);const errs=[];
 p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_|Fetch/.test(m.text()))errs.push(m.text())});
 if(useDb)await p.addInitScript(()=>{const K='__fakedb';const load=()=>{try{return JSON.parse(sessionStorage.getItem(K)||'{}')}catch(e){return{}}};const save=o=>sessionStorage.setItem(K,JSON.stringify(o));
  const doc=path=>({get:async()=>{const o=load();const v=o[path];return {id:path.split('/').pop(),exists:v!==undefined,data:()=>v&&JSON.parse(JSON.stringify(v))};},set:async d=>{const o=load();o[path]=JSON.parse(JSON.stringify(d));save(o);},delete:async()=>{const o=load();delete o[path];save(o);}});
  window.claude={use:async n=>{if(n==='db')return {doc,collection:c=>({get:async()=>{const o=load();return {docs:Object.keys(o).filter(k=>k.indexOf(c+'/')===0&&k.slice(c.length+1).indexOf('/')<0).map(k=>({id:k.slice(c.length+1),data:()=>o[k]}))};}})};if(n==='user')return {can:()=>true};return null;}};});
 const st=async l=>console.log(l,JSON.stringify(await p.evaluate(()=>[APP.view,KID,KIDS.list.map(k=>k.id+':'+k.name),S.cfg.name,S.cfg.placed,APP.tab.ptab])));
 await p.goto('file://dist/test.html');await p.waitForTimeout(1200);await st('boot');
 // child 1 setup via UI
 await p.click('[data-next]');await p.fill('#nm','Amadou');await p.click('[data-next]');await p.click('[data-skip]');await p.waitForTimeout(500);await st('after setup 1');
 // parent: PIN
 await p.click('[data-parent]');await p.waitForTimeout(300);
 for(const d of ['1','2','3','4','1','2','3','4']){await p.click('[data-k="'+d+'"]');}await p.waitForTimeout(500);await st('parent');
 await p.screenshot({path:'shots/x1.png'});
 const tabs=await p.$$eval('[data-pt]',e=>e.map(x=>x.textContent));console.log('tabs',tabs);
 await p.click('[data-pt="kids"]');await p.waitForTimeout(300);await p.screenshot({path:'shots/x2.png'});await st('kids tab');
 await p.fill('#k_new','Léa');await p.click('[data-kadd]');await p.waitForTimeout(800);await st('after add');
 await p.screenshot({path:'shots/x3.png'});
 await p.evaluate(()=>{});
 // setup for Léa via UI
 await p.click('[data-next]');await p.waitForTimeout(200);console.log('nm value',await p.inputValue('#nm'));await p.click('[data-sp="elephant"]');await p.click('[data-next]');await p.click('[data-skip]');await p.waitForTimeout(600);await st('Léa home');
 await p.screenshot({path:'shots/x4.png'});
 console.log('whob',await p.$$eval('[data-who]',e=>e.length));
 await p.click('[data-who]');await p.waitForTimeout(500);await st('who');await p.screenshot({path:'shots/x5.png'});
 await p.click('[data-k="k1"]');await p.waitForTimeout(700);await st('Amadou again');
 console.log(errs);await b.close();})();
