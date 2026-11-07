const fs=require('fs');const D='src/';
const src=['voicekey.js','courses_fr.js','courses_ma.js','courses_hist.js','courses_books.js','courses_docs.js'].map(f=>fs.readFileSync(D+f,'utf8')).join('\n');
const E=new Function(src+';return {vSplit,vKey,COURSES_FR,COURSES_MA,COURSES_DE,STORIES,RHYMES,BOOKS,DOCS}')();
const old=new Set();['voicedata/voice_items.json','voicedata/voice_items2.json','voicedata/voice_items3.json','voicedata/voice_items4.json','voicedata/voice_items5.json','voicedata/voice_items6.json'].forEach(f=>{try{JSON.parse(fs.readFileSync(f,'utf8')).forEach(x=>old.add(x.k))}catch(e){}});
const M=new Map();function add(t,lang,w){lang=/^en/i.test(lang||'')?'en':'fr';E.vSplit(t).forEach(s=>{const k=E.vKey(lang,s);if(old.has(k))return;const o=M.get(k)||{k,lang,text:s,freq:0};o.freq+=w;M.set(k,o);});}
[...E.COURSES_FR,...E.COURSES_MA,...E.COURSES_DE,...E.DOCS].forEach(u=>{u.s.forEach(sl=>{add(sl[1],'fr',60);(sl[2]||[]).forEach(c=>add(c,u.lang||'fr',45));});if(u.qs)u.qs.forEach(q=>{add(q[0],'fr',50);q[1].forEach(o=>add(o[1],'fr',30));});});
E.STORIES.concat(E.BOOKS).forEach(u=>{u.pages.forEach(p=>add(p[1],'fr',55));u.qs.forEach(q=>{add(q[0],'fr',50);q[1].forEach(o=>add(o[1],'fr',30));});});
E.RHYMES.forEach(u=>u.lines.forEach(l=>add(l,'fr',55)));
const arr=[...M.values()];fs.writeFileSync('voicedata/voice_items7.json',JSON.stringify(arr));console.log('new items',arr.length,'chars',arr.reduce((a,x)=>a+x.text.length,0));
