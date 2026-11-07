/* ===== VOIX : clips enregistrés (voix neuronale française) + voix de l'appareil en secours ===== */
const VOICE={buf:new Map(),packs:{},src:null,id:0,loading:0,ready:0,status:'',tts:typeof speechSynthesis!=='undefined'&&typeof SpeechSynthesisUtterance!=='undefined'};
const TTS_OK=VOICE.tts;
let VOICES=[];function loadVoices(){try{VOICES=speechSynthesis.getVoices()||[];}catch(e){}}
if(TTS_OK){loadVoices();try{speechSynthesis.onvoiceschanged=loadVoices;}catch(e){}}
/* note de qualité des voix de l'appareil : les voix « naturelles » en ligne passent avant les voix compactes */
function voiceScore(v){const n=(v.name||'').toLowerCase(),l=(v.lang||'').replace('_','-').toLowerCase();let s=0;
 if(l==='fr-fr')s+=30;else if(l.indexOf('fr')===0)s+=18;else return -1;
 if(/natural|neural|online|premium|enhanced|wavenet|studio|siri/.test(n))s+=60;
 if(/google/.test(n))s+=25;
 if(/amélie|amelie|audrey|aurélie|aurelie|marie|hortense|denise|eloise|éloïse|vivienne|brigitte|julie|céline|celine|léa|lea|thomas|henri|remy|rémy/.test(n))s+=22;
 if(/compact|espeak|robot/.test(n))s-=40;
 if(v.localService===false)s+=8;
 return s;}
function pickVoice(en){if(en){const e=VOICES.filter(v=>/^en[-_]gb/i.test(v.lang))[0]||VOICES.filter(v=>/^en/i.test(v.lang))[0];return e||null;}
 if(S.cfg.ttsVoice){const m=VOICES.find(v=>v.name===S.cfg.ttsVoice);if(m)return m;}
 let best=null,bs=-1;VOICES.forEach(v=>{const s=voiceScore(v);if(s>bs){bs=s;best=v;}});return best;}
const frVoices=()=>VOICES.filter(v=>voiceScore(v)>=0).sort((a,b)=>voiceScore(b)-voiceScore(a));

/* ---- clips : le paquet 0 est intégré à la page, les autres sont chargés en arrière-plan ---- */
function b64buf(b){const s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a.buffer;}
function voiceInit(){try{if(typeof VOICE_IDX==='undefined')return;if(typeof VOICE_CORE!=='undefined'&&VOICE_CORE){VOICE.packs[0]=b64buf(VOICE_CORE);}
 VOICE.npk=(typeof VOICE_PACKS!=='undefined')?VOICE_PACKS:[];loadNextPack(0);}catch(e){}}
function loadNextPack(i){if(!VOICE.npk||i>=VOICE.npk.length){VOICE.done=1;return;}const nm=VOICE.npk[i];
 fetch(nm.f).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer();}).then(b=>{VOICE.packs[nm.n]=b;VOICE.loaded=(VOICE.loaded||0)+1;loadNextPack(i+1);}).catch(()=>{VOICE.failed=(VOICE.failed||0)+1;loadNextPack(i+1);});}
function voiceStatus(){const t=(typeof VOICE_IDX==='undefined')?0:Object.keys(VOICE_IDX).length;const have=(typeof VOICE_IDX==='undefined')?0:Object.keys(VOICE_IDX).filter(k=>VOICE.packs[VOICE_IDX[k][0]]).length;return {total:t,have,packs:(VOICE.npk||[]).length,loaded:VOICE.loaded||0,failed:VOICE.failed||0};}
function clipInfo(lang,seg){if(typeof VOICE_IDX==='undefined'||S.cfg.natural===false)return null;const e=VOICE_IDX[vKey(lang,seg)];if(!e)return null;const p=VOICE.packs[e[0]];return p?{p,off:e[1],len:e[2],k:vKey(lang,seg)}:null;}
function clipBuffer(lang,seg){const c=clipInfo(lang,seg);if(!c)return Promise.resolve(null);if(VOICE.buf.has(c.k))return Promise.resolve(VOICE.buf.get(c.k));const a=ac();if(!a)return Promise.resolve(null);
 return new Promise(res=>{try{a.decodeAudioData(c.p.slice(c.off,c.off+c.len),b=>{if(VOICE.buf.size>260)VOICE.buf.delete(VOICE.buf.keys().next().value);VOICE.buf.set(c.k,b);res(b);},()=>res(null));}catch(e){res(null);}});}
function voiceCovers(text,lang){const segs=(Array.isArray(text)?text:[text]).reduce((a,t)=>a.concat(vSplit(t)),[]);return segs.length>0&&segs.every(s=>!!clipInfo(lang,s));}
function playBuf(b,id,rate){return new Promise(res=>{const a=ac();if(!a||id!==VOICE.id){res();return;}const s=a.createBufferSource();s.buffer=b;s.playbackRate.value=Math.max(.8,Math.min(1.1,rate||1));s.connect(a.destination);VOICE.src=s;s.onended=()=>res();try{s.start();}catch(e){res();}});}
function ttsSeg(seg,lang,rate,id){return new Promise(res=>{if(!TTS_OK||id!==VOICE.id){res();return;}try{const en=/^en/i.test(lang||'');const u=new SpeechSynthesisUtterance(seg.replace(/€/g,' euros').replace(/[→↑↓←]/g,' '));u.lang=en?'en-GB':'fr-FR';const v=pickVoice(en);if(v)u.voice=v;u.rate=Math.max(.5,Math.min(1.1,(rate||.85)*(S.cfg.rate||1)));u.pitch=1;let done=false;const fin=()=>{if(!done){done=true;res();}};u.onend=fin;u.onerror=fin;setTimeout(fin,Math.max(2500,seg.length*160));speechSynthesis.speak(u);}catch(e){res();}});}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function speak(text,rate,lang){if(S.cfg.voice===false||!text)return;
 const id=++VOICE.id;try{if(VOICE.src){VOICE.src.onended=null;VOICE.src.stop();}}catch(e){}VOICE.src=null;try{if(TTS_OK)speechSynthesis.cancel();}catch(e){}
 const segs=(Array.isArray(text)?text:[text]).reduce((a,t)=>a.concat(vSplit(t)),[]);
 for(let i=0;i<segs.length;i++){if(id!==VOICE.id)return;const sg=segs[i];const b=await clipBuffer(lang,sg);if(id!==VOICE.id)return;
  if(b)await playBuf(b,id,S.cfg.rate||1);else await ttsSeg(sg,lang,rate,id);
  if(i<segs.length-1)await wait(/^\d+$/.test(sg)?60:140);}}
function stopSpeak(){VOICE.id++;try{if(VOICE.src){VOICE.src.onended=null;VOICE.src.stop();}}catch(e){}VOICE.src=null;try{if(TTS_OK)speechSynthesis.cancel();}catch(e){}}
