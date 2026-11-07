const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();p.setDefaultTimeout(4000);const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
 const st=async l=>console.log(l,JSON.stringify(await p.evaluate(()=>[APP.view,KID,KIDS.list.map(k=>k.id+':'+k.name),S.cfg.name,S.cfg.placed,S.game.stars])));
 await p.goto('file://dist/test.html');await p.waitForTimeout(1000);
 await p.click('[data-next]');await p.fill('#nm','Amadou');await p.click('[data-next]');await p.click('[data-skip]');await p.waitForTimeout(400);await st('child1');
 // 1 child: header button -> who -> add
 await p.click('[data-who]');await p.waitForTimeout(400);await st('who(1 kid)');
 await p.click('[data-addtoggle]');await p.fill('#k_new','Léa');await p.press('#k_new','Enter');await p.waitForTimeout(700);await st('added Léa');
 await p.click('[data-next]');await p.click('[data-sp="elephant"]');await p.click('[data-next]');await p.click('[data-skip]');await p.waitForTimeout(500);await st('Léa home');
 // third kid from who
 await p.click('[data-who]');await p.waitForTimeout(300);await p.click('[data-addtoggle]');await p.fill('#k_new','Moussa');await p.click('[data-kadd]');await p.waitForTimeout(700);
 await p.click('[data-next]');await p.click('[data-sp="lion"]');await p.click('[data-next]');await p.click('[data-skip]');await p.waitForTimeout(500);await st('Moussa home');
 // Moussa plays a bonus-free warm quest
 await p.click('[data-q="warm"]');await p.waitForTimeout(500);console.log('quest view',await p.evaluate(()=>APP.view));
 for(let i=0;i<6;i++){const ok=await p.evaluate(()=>{if(APP.view!=='quest')return false;Q.lock=false;itemDone('first');return true;});if(!ok)break;await p.waitForTimeout(500);}
 await p.waitForTimeout(1200);await st('Moussa after quest');
 // switch to Amadou, then Léa: stars differ
 await p.click('[data-ok]').catch(()=>{});await p.waitForTimeout(400);
 await p.click('[data-who]');await p.waitForTimeout(300);await p.screenshot({path:'shots/y_who3.png'});
 await p.click('[data-k="k1"]');await p.waitForTimeout(600);await st('Amadou');
 await p.click('[data-who]');await p.click('[data-k="k2"]');await p.waitForTimeout(600);await st('Léa');
 await p.click('[data-who]');await p.click('[data-k="k3"]');await p.waitForTimeout(600);await st('Moussa');
 console.log('moussa days',await p.evaluate(()=>Object.values(S.days).map(d=>Object.keys(d.q||{}).join())));
 // reload: who screen, then parent (PIN) -> Enfants -> Voir
 await p.reload();await p.waitForTimeout(1000);await st('reload');
 await p.click('[data-par]');await p.waitForTimeout(300);for(const d of ['4','4','4','4','4','4','4','4'])await p.click('[data-k="'+d+'"]');await p.waitForTimeout(500);await st('parent');
 await p.click('[data-pt="kids"]');await p.waitForTimeout(300);await p.screenshot({path:'shots/y_kids.png'});
 await p.click('.kidrow:not(.me) [data-kswitch]');await p.waitForTimeout(600);await st('Voir other');
 console.log(errs);await b.close();})();
