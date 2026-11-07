const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();p.setDefaultTimeout(4000);
 p.on('pageerror',e=>console.log('PAGEERR',e.message,(e.stack||'').split('\n')[1]));
 await p.addInitScript(()=>{const K='__fakedb';const load=()=>{try{return JSON.parse(sessionStorage.getItem(K)||'{}')}catch(e){return{}}};const save=o=>sessionStorage.setItem(K,JSON.stringify(o));
  const doc=path=>({get:async()=>{const o=load();const v=o[path];return {id:path.split('/').pop(),exists:v!==undefined,data:()=>v&&JSON.parse(JSON.stringify(v))};},set:async d=>{if(JSON.stringify(d).length>262144)throw {code:'invalid_argument'};const o=load();o[path]=JSON.parse(JSON.stringify(d));save(o);},delete:async()=>{const o=load();delete o[path];save(o);}});
  window.claude={use:async n=>{if(n==='db')return {doc,collection:c=>({get:async()=>{const o=load();return {docs:Object.keys(o).filter(k=>k.indexOf(c+'/')===0).map(k=>({id:k.slice(c.length+1),data:()=>o[k]}))};}})};if(n==='user')return {can:()=>true};return null;}};});
 await p.goto('file://dist/test.html');await p.waitForTimeout(800);
 console.log('sync',await p.evaluate(()=>APP.sync),'view',await p.evaluate(()=>APP.view));
 // placement run via UI
 await p.click('[data-next]');await p.click('[data-next]');await p.click('[data-plc]');await p.waitForTimeout(300);
 await p.evaluate(()=>{const o=itemDone;window.__log=[];const oc=makeCtl;makeCtl=function(it){const c=oc(it);const ch=c.cheer;c.cheer=function(k,cb){window.__log.push(['cheer',Q.i,Q.timers.length]);return ch(k,function(){window.__log.push(['cb',Q.i,Q.lock]);cb();});};return c;};itemDone=function(r){window.__log.push([Q.i,Q.lock,r]);return o(r);};}).catch(e=>console.log('wrapfail',e.message));console.log('placement items',await p.evaluate(()=>Q.items.length));
 for(let i=0;i<14;i++){const it=await p.evaluate(()=>{const x=Q.items[Q.i];return {t:x.type,a:x.a,target:x.target,tiles:x.tiles,n:x.n,ans:x.ans,sol:x.sol,items:x.items}});
  console.log(i,it.t,await p.evaluate(()=>[Q.i,Q.items[Q.i].node,Q.lock,Q.items[Q.i].fk]));console.log('   state',await p.evaluate(()=>[Q.i,Q.res.length,Q.items.length,Q.lock]));if(i==8)await p.screenshot({path:'shots/plc_stuck.png'});if(it.t==='choice')await p.click('.opt[data-j="'+it.a+'"]');
  else if(it.t==='build'){const used=[];for(const t of it.target){const idx=await p.evaluate(([t,u])=>{const el=[...document.querySelectorAll('.btiles .tile')];for(let i=0;i<el.length;i++)if(el[i].textContent===t&&!u.includes(i))return i;return -1;},[t,used]);used.push(idx);await p.locator('.btiles .tile').nth(idx).click();}}
  else if(it.t==='fill'){for(let k=0;k<it.n;k++)await p.locator('.fobj:visible').first().click();await p.click('[data-v]');}
  else if(it.t==='numline'){await p.click('.tick[data-v="'+it.ans+'"]');}
  else console.log('other type',it.t);
  await p.waitForTimeout(1700);}
 console.log('LOG',JSON.stringify(await p.evaluate(()=>window.__log)));console.log('after',await p.evaluate(()=>[APP.view,Q&&Q.res.join(),Object.keys(S.nodes).length,S.game.stars]));
 await p.waitForTimeout(1500);await p.screenshot({path:'shots/plc_result.png'});
 await p.click('[data-ok]');await p.waitForTimeout(1500);
 console.log('home view',await p.evaluate(()=>[APP.view,APP.sync,Object.keys(JSON.parse(sessionStorage.getItem('__fakedb')||'{}'))]));
 // reload with empty localStorage: state must come from the "db"
 await p.evaluate(()=>{localStorage.clear();});await p.reload();await p.waitForTimeout(1200);
 console.log('reloaded',await p.evaluate(()=>[APP.view,APP.sync,Object.keys(S.nodes).length,S.game.stars,S.cfg.placed]));
 await b.close();})();
