import json,sys,glob
ok=True
B={b['id'] for b in json.load(open('blocks.json'))['blocks']}
KINDS={'h','p','list','steps','def','key','warn','tip','form','ex','fig','table','quote','lab','try','drill'}
for f in sys.argv[1:] or sorted(glob.glob('content/*.json')):
    d=json.load(open(f))
    for bid,c in d.items():
        if bid not in B: print(f,'unknown block',bid); ok=False; continue
        ids=set(); nfig=0; nq=0; ng=0
        for ch in c['chapters']:
            if ch['id'] in ids: print(bid,'dup id',ch['id']); ok=False
            ids.add(ch['id'])
            for k in ('title','sum','blocks','quiz','gloss'):
                if k not in ch: print(bid,ch['id'],'missing',k); ok=False
            for x in ch['blocks']:
                if x.get('t') not in KINDS: print(bid,ch['id'],'bad kind',x.get('t')); ok=False
                if x['t']=='fig': nfig+=1
                if x['t']=='table' and any(len(r)!=len(x['head']) for r in x['rows']): print(bid,ch['id'],'table width'); ok=False
                if x['t'] in('list','steps') and not isinstance(x['x'],list): print(bid,ch['id'],'list x'); ok=False
                if x['t']=='ex' and not (x.get('q') and x.get('s')): print(bid,ch['id'],'ex incomplete'); ok=False
                if x['t']=='try' and not (x.get('q') and x.get('s') and (x.get('fields') or (x.get('choices') and isinstance(x.get('a'),int)))): print(bid,ch['id'],'try incomplete'); ok=False
                if x['t']=='lab' and not x.get('mode'): print(bid,ch['id'],'lab without mode'); ok=False
                if x['t']=='drill' and not x.get('kinds'): print(bid,ch['id'],'drill without kinds'); ok=False
            for q in ch['quiz']:
                nq+=1
                if not(isinstance(q['o'],list) and len(q['o'])>=3 and 0<=q['a']<len(q['o']) and q.get('e')): print(bid,ch['id'],'bad quiz',q['q'][:40]); ok=False
                if len(set(q['o']))!=len(q['o']): print(bid,ch['id'],'dup options',q['q'][:40]); ok=False
            ng+=len(ch['gloss'])
        print(f"{bid}: {len(c['chapters'])} chapters, {nfig} figures, {nq} questions, {ng} glossary, {sum(len(json.dumps(ch)) for ch in c['chapters'])//1000} KB")
sys.exit(0 if ok else 1)
