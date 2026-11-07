const OUT=require('os').tmpdir();
const { chromium } = require('playwright');
const fs=require('fs');
(async()=>{
  const body=fs.readFileSync(__dirname+'/../dist/cm2.html','utf8');
  fs.writeFileSync(OUT+'/page2.html','<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+body+'</body></html>');
  const b=await chromium.launch({executablePath:process.env.CHROME||undefined});
  const p=await b.newPage({viewport:{width:1000,height:900}});
  const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts|net::/.test(m.text()))errs.push(m.text())});
  await p.goto('file://'+OUT+'/page2.html');
  const rep=await p.evaluate(()=>{
    const C=window.__cahier,bad=[];let n=0;
    const chk=(q,id)=>{n++;if(!q.q||!q.e)bad.push('txt '+id);if(q.o){if(!(q.a>=0&&q.a<q.o.length))bad.push('a '+id);}else if(!q.n||!q.n.length||!C.checkAns(q,q.n[0]))bad.push('self '+id);};
    for(let d=1;d<=14;d++){C.tasksFor(d).forEach(t=>{if(/quiz|flash|eval/.test(t.id)){C.getQuiz(d,t.id).qs.forEach((q,i)=>chk(q,d+t.id+i));}
      if(t.type==='cours'&&!C.SUBJ[t.s].data[d].cours)bad.push('cours '+d);});
      if(d!==7&&d!==14){['m','f'].forEach(s=>{if(C.SUBJ[s].data[d].exos.length!==3)bad.push('exos '+d+s);});}}
    const dd=C.dicteeCheck(1,C.DICTEE[1].phrases.join(' '));
    const d2=C.dicteeCheck(1,C.DICTEE[1].phrases.join(' ').replace(/e/,'é'));
    return {n,bad,perfect:dd.err,oneErr:d2.err};
  });
  console.log(JSON.stringify(rep));
  await p.evaluate(()=>{const C=window.__cahier,d=new Date();d.setDate(d.getDate()-2);C.S.cfg.start=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');C.S.cfg.name='Awa';C.render();});
  await p.screenshot({path:OUT+'/c_home.png',fullPage:true});
  await p.evaluate(()=>window.__cahier.go({s:'day',d:1}));
  await p.screenshot({path:OUT+'/c_day.png',fullPage:true});
  await p.evaluate(()=>window.__cahier.go({s:'task',d:1,t:'flash'}));
  for(let i=0;i<8;i++){await p.fill('#qa-flash-'+i,'1');await p.click(`[data-act=num-check][data-i="${i}"]`);}
  await p.evaluate(()=>window.__cahier.go({s:'task',d:1,t:'dictee'}));
  await p.fill('#dic','Il etait une fois un petit garcon');
  await p.click('[data-act=dic-check]');
  await p.screenshot({path:OUT+'/c_dic.png',fullPage:true});
  for(const [d,t] of [[8,'m-cours'],[9,'m-cours'],[11,'m-cours'],[12,'m-cours'],[1,'f-cours']]){
    await p.evaluate(([d,t])=>window.__cahier.go({s:'task',d,t}),[d,t]);
    await p.screenshot({path:`'+OUT+'/c_${t}${d}.png`,fullPage:true});}
  await p.click('[data-act=role][data-r=parent]');
  await p.screenshot({path:OUT+'/c_p.png',fullPage:true});
  await p.evaluate(()=>window.__cahier.go({s:'pday',d:1}));
  await p.screenshot({path:OUT+'/c_pd.png',fullPage:true});
  await p.click('[data-act=role][data-r=eleve]');
  await p.evaluate(()=>{window.__cahier.S.cfg.start='2026-09-01';});
  await p.evaluate(()=>window.__cahier.go({s:'task',d:7,t:'m-eval'}));
  await p.click('[data-act=exam-submit]');
  await p.evaluate(()=>window.__cahier.go({s:'task',d:7,t:'f-redac'}));
  await p.setViewportSize({width:375,height:800});
  for(const v of ['home','day']){await p.evaluate(v=>window.__cahier.go(v==='home'?{s:'home'}:{s:'day',d:7}),v);
    const w=await p.evaluate(()=>document.documentElement.scrollWidth);console.log(v,'scrollWidth',w);}
  await p.evaluate(()=>window.__cahier.go({s:'task',d:12,t:'m-cours'}));
  console.log('cours12 sw',await p.evaluate(()=>document.documentElement.scrollWidth));
  await p.emulateMedia({colorScheme:'dark'});await p.screenshot({path:OUT+'/c_dark.png',fullPage:true});
  console.log('errors',JSON.stringify(errs));
  await b.close();
})();
