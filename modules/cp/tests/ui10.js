const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},colorScheme:'dark'});const p=await ctx.newPage();p.setDefaultTimeout(4000);
 p.on('pageerror',e=>console.log('PAGEERR',e.message,(e.stack||'').split('\n')[1]));
 await p.goto('file://dist/test.html');await p.waitForTimeout(500);
 await p.evaluate(()=>{S.cfg.placed=1;S.cfg.species='elephant';S.cfg.name='Léa';S.cfg.msg='Bravo pour ta semaine !';seedDemo(12,.8);go('home');});await p.waitForTimeout(400);
 await p.screenshot({path:'shots/dk_home.png'});
 await p.evaluate(()=>go('camp'));await p.evaluate(()=>{S.game.camp={tent:2,fire:1,flag:3,well:1,garden:2,swing:1,drum:2,bridge:1,mill:3,light:1,hammock:2,tele:1};render();});await p.waitForTimeout(300);await p.screenshot({path:'shots/dk_camp.png'});
 await p.evaluate(()=>{S.game.own=['hat-party-0','neck-bowtie-5','face-sun-3'];S.game.worn={hat:'hat-party-0'};S.game.xp=2000;go('zuri');});await p.waitForTimeout(300);await p.screenshot({path:'shots/dk_zuri.png'});
 // family
 await p.evaluate(()=>{const t=TODAY();const r=dayRec(t);delete r.q.disc;r.plan=planFor(t);r.plan.disc={k:'family',node:null,fiche:'C1',specs:[]};go('family');});await p.waitForTimeout(300);await p.screenshot({path:'shots/dk_family.png',fullPage:true});
 // pin: wrong attempts
 await p.evaluate(()=>{S.cfg.pin=null;go('pin');});for(const k of ['9','9','9','9','9','9','9','9'])await p.click('[data-k="'+k+'"]');await p.waitForTimeout(300);
 console.log(await p.evaluate(()=>[APP.view,!!S.cfg.pin]));
 await p.evaluate(()=>{go('home');go('pin');});
 for(let t=0;t<3;t++){for(const k of ['1','1','1','1'])await p.click('[data-k="'+k+'"]').catch(()=>{});await p.waitForTimeout(300);}
 console.log('lock',await p.evaluate(()=>[S.cfg.pinLock>Date.now(),$q('.pmsg').textContent]));
 await b.close();})();
