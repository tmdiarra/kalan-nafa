"""Assemble les clips : paquet 0 intégré (base64) + paquets voice/pN.mp3 chargés en arrière-plan."""
import json,os,base64,re
CL='voice_clips'; OUT='src/dist'; os.makedirs(OUT+'/voice',exist_ok=True)
CORE_MAX=1_400_000; PACK_MAX=2_800_000; TOTAL_MAX=22_000_000
items=[]
for f in ['voicedata/voice_items.json','voicedata/voice_items2.json','voicedata/voice_items3.json','voicedata/voice_items4.json','voicedata/voice_items5.json','voicedata/voice_items6.json','voicedata/voice_items7.json']:
    if os.path.exists(f): items+=json.load(open(f))
seen=set(); rows=[]
for it in items:
    if it['k'] in seen: continue
    seen.add(it['k']); p=f"{CL}/{it['k']}.mp3"
    if not os.path.exists(p) or os.path.getsize(p)<200: continue
    rows.append((it,os.path.getsize(p)))
def tier0(it): return len(it['text'].split())<=3 or it['freq']>=20
rows.sort(key=lambda r:(0 if tier0(r[0]) else 1, -(r[0]['freq']/r[1])))
core=[];rest=[];tot=0
for it,sz in rows:
    if tier0(it) and sum(s for _,s in core)+sz<=CORE_MAX: core.append((it,sz))
    else: rest.append((it,sz))
idx={};cb=b''
for it,sz in core:
    d=open(f"{CL}/{it['k']}.mp3",'rb').read(); idx[it['k']]=[0,len(cb),len(d)]; cb+=d
packs=[];cur=b'';n=1;used=len(cb)
for it,sz in rest:
    if used+sz>TOTAL_MAX: break
    d=open(f"{CL}/{it['k']}.mp3",'rb').read()
    if len(cur)+len(d)>PACK_MAX:
        open(f"{OUT}/voice/p{n}.mp3",'wb').write(cur); packs.append({'n':n,'f':f'voice/p{n}.mp3'}); n+=1; cur=b''
    idx[it['k']]=[n,len(cur),len(d)]; cur+=d; used+=len(d)
if cur: open(f"{OUT}/voice/p{n}.mp3",'wb').write(cur); packs.append({'n':n,'f':f'voice/p{n}.mp3'})
open(OUT+'/voicedata.js','w').write('const VOICE_CORE="'+base64.b64encode(cb).decode()+'";const VOICE_IDX='+json.dumps(idx,separators=(',',':'))+';const VOICE_PACKS='+json.dumps(packs)+';\n')
print('clips',len(rows),'indexed',len(idx),'core',len(cb),'packs',len(packs),'total bytes',used,'unindexed',len(rows)-len(idx))
