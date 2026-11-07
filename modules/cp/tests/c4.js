const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:860}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://dist/test.html');await p.waitForTimeout(800);
await p.evaluate(()=>{S.cfg.placed=1;S.cfg.name='T';APP.shelf='LI';go('courses');});await p.waitForTimeout(300);
console.log(await p.evaluate(()=>({rows:document.querySelectorAll('.urow').length,cats:[...document.querySelectorAll('.cat')].map(x=>x.textContent),log:document.querySelector('.readlog b').textContent})));
await p.screenshot({path:'shots/lib1.png'});
await p.click('[data-cat="Animaux"]');await p.waitForTimeout(200);console.log('animaux rows',await p.$$eval('.urow',e=>e.length));
// read 3 books -> milestone
for(const id of ['b-01','b-02','b-07']){await p.evaluate(id=>{Q=null;openUnit(id);L.si=L.u.pages.length-1;render();},id);await p.click('[data-next]');await p.waitForTimeout(300);
 for(let i=0;i<3;i++){await p.evaluate(()=>{Q.lock=false;itemDone('first');});await p.waitForTimeout(450);}await p.waitForTimeout(900);
 console.log(id,await p.evaluate(()=>[APP.view,document.querySelector('h1').textContent,booksRead(),S.game.stars,S.game.gems,!!document.querySelector('.super.pop')]));}
await p.screenshot({path:'shots/lib2.png'});
await p.evaluate(()=>{Q=null;openUnit('d-05');L.si=2;render();});await p.waitForTimeout(500);await p.screenshot({path:'shots/lib3.png'});
await p.evaluate(()=>{Q=null;APP.shelf='LI';go('courses');});await p.waitForTimeout(300);
// hold to open free books
const bb=await p.$('[data-hold]');await bb.scrollIntoViewIfNeeded();const bx=await bb.boundingBox();await p.mouse.move(bx.x+bx.width/2,bx.y+bx.height/2);await p.mouse.down();await p.waitForTimeout(1200);await p.mouse.up();await p.waitForTimeout(400);
console.log('freebooks',await p.evaluate(()=>[APP.view,document.querySelectorAll('.fb').length]));await p.screenshot({path:'shots/lib4.png'});
console.log(errs);await b.close();})();
