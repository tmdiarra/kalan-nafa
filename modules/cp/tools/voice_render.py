"""Génère un clip MP3 par phrase (voix neuronale française Piper 'upmc jessica', anglaise 'alba')."""
import json,os,sys,wave,subprocess,io,re
from piper import PiperVoice, SynthesisConfig
OUT='voice_clips'; os.makedirs(OUT,exist_ok=True)
items=json.load(open(os.environ.get('ITEMS','voicedata/voice_items.json')))
FR=PiperVoice.load('voices/vits-piper-fr_FR-upmc-medium/fr_FR-upmc-medium.onnx')
EN=PiperVoice.load('voices/vits-piper-en_GB-alba-medium/en_GB-alba-medium.onnx')
U=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf']
T=['','','vingt','trente','quarante','cinquante','soixante','soixante','quatre-vingt','quatre-vingt']
def nombre(n):
    if n<20: return U[n]
    if n==100: return 'cent'
    d,u=divmod(n,10)
    if d in (7,9): base=T[d]; r=10+u; return base+(' et ' if (d==7 and u==1) else '-')+U[r] if not(d==9) else 'quatre-vingt-'+U[r]
    if d==8: return 'quatre-vingts' if u==0 else 'quatre-vingt-'+U[u]
    if u==0: return T[d]
    return T[d]+(' et un' if u==1 else '-'+U[u])
# lettres : on prononce le son que l'enfant doit entendre (consonne + e muet), pas le nom de la lettre
PHON={'b':'be','c':'ke','d':'de','f':'fe','g':'gue','h':'he','j':'je','k':'ke','l':'le','m':'me','n':'ne','p':'pe','q':'ke','r':'re','s':'se','t':'te','v':'ve','w':'oué','x':'kse','z':'ze','e':'eu','y':'i'}
def synth_text(it):
    t=it['text']
    if it['lang']=='fr':
        if re.fullmatch(r'\d{1,3}',t): return nombre(int(t))
        if re.fullmatch(r'[a-z]',t): return PHON.get(t,t)
    return t
def length_scale(it):
    words=len(it['text'].split())
    return 1.22 if words<=2 else 1.1
def render(it,path):
    v=FR if it['lang']=='fr' else EN
    cfg=SynthesisConfig(speaker_id=0,length_scale=length_scale(it)) if it['lang']=='fr' else SynthesisConfig(length_scale=1.1)
    buf=io.BytesIO()
    with wave.open(buf,'wb') as w: v.synthesize_wav(synth_text(it),w,syn_config=cfg)
    wav=buf.getvalue()
    af='silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,loudnorm=I=-17:LRA=8:TP=-1.5,apad=pad_dur=0.04'
    p=subprocess.run(['ffmpeg','-loglevel','error','-y','-i','pipe:0','-af',af,'-ac','1','-ar','22050','-c:a','libmp3lame','-b:a','24k','-f','mp3',path],input=wav)
    return p.returncode==0
if __name__=='__main__':
    lo,hi=int(sys.argv[1]),int(sys.argv[2]); n=0
    for it in items[lo:hi]:
        path=f"{OUT}/{it['k']}.mp3"
        if os.path.exists(path): continue
        try:
            render(it,path); n+=1
        except Exception as e: print('ERR',it['text'][:40],e)
    print('done',lo,hi,n)
