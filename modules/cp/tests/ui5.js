const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:900,height:900}})).newPage();p.setDefaultTimeout(4000);const errs=[];
 p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' '+(e.stack||'').split('\n')[1]));
 await p.goto('file://dist/test.html');await p.waitForTimeout(500);
 await p.evaluate(()=>{S.cfg.placed=1;S.cfg.species='giraffe';S.cfg.name='Démo';});
 const t0=Date.now();await p.evaluate(()=>{seedDemo(30,.82);go('home');});console.log('seed ms',Date.now()-t0);
 console.log(await p.evaluate(()=>({stars:S.game.stars,gems:S.game.gems,streak:S.game.streak,vis:S.game.vis.length,tro:S.game.tro,started:Object.keys(S.nodes).length,days:Object.keys(S.days).length,json:JSON.stringify(snap()).length})));
 await p.screenshot({path:'shots/d_home.png',fullPage:true});
 // parent: pin creation
 await p.click('[data-parent]');for(const k of ['1','2','3','4','1','2','3','4'])await p.click('[data-k="'+k+'"]');await p.waitForTimeout(400);
 console.log('view',await p.evaluate(()=>APP.view));
 for(const t of ['resume','revoir','prog','regl']){await p.evaluate(t=>{APP.tab.ptab=t;render();},t);await p.waitForTimeout(200);await p.screenshot({path:'shots/d_par_'+t+'.png',fullPage:true});}
 for(const v of ['map','camp','zuri','trophies']){await p.evaluate(v=>go(v),v);await p.waitForTimeout(300);await p.screenshot({path:'shots/d_'+v+'.png',fullPage:true});}
 await p.evaluate(()=>go('world','W-NOMBRES'));await p.waitForTimeout(300);await p.screenshot({path:'shots/d_world.png',fullPage:true});
 console.log(errs.join('\n')||'no errors');await b.close();})();
