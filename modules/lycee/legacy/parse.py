import docx, json, re, sys
from docx.table import Table
from docx.text.paragraph import Paragraph
SRC=sys.argv[1] if len(sys.argv)>1 else 'rapport_lycee_francais_volume_disciplines.docx'
d=docx.Document(SRC)
items=[]
for el in d.element.body.iterchildren():
    if el.tag.endswith('}p'):
        p=Paragraph(el,d)
        t=p.text.strip()
        if not t: continue
        bold = bool(p.runs) and all((r.bold or False) for r in p.runs if r.text.strip())
        items.append(('p',p.style.name,t,bold))
    elif el.tag.endswith('}tbl'):
        tb=Table(el,d)
        rows=[[c.text.strip() for c in r.cells] for r in tb.rows]
        items.append(('t',None,rows,False))
SUBJ={'Mathématiques':('maths','Mathématiques'),'Physique':('physique','Physique'),'Chimie':('chimie','Chimie'),'SVT':('svt','SVT'),
 'Enseignement scientifique':('ensci','Enseignement scientifique'),'Français':('francais','Français'),'Philosophie':('philo','Philosophie'),
 'Anglais':('anglais','Anglais'),'Espagnol':('espagnol','Espagnol'),'Histoire-géographie':('histgeo','Histoire-géographie'),
 'EMC (Enseignement moral et civique)':('emc','EMC'),'Sciences économiques et sociales':('ses','SES'),
 'Sciences numériques et technologie (SNT)':('snt','SNT'),'Numérique et sciences informatiques (NSI)':('nsi','NSI'),'EPS':('eps','EPS')}
LV={'Seconde':'2nde','Première':'1ere','Terminale':'Tle'}
SECMAP={'1':'exigences','2':'competences','3':'contenus','4':'illustration','5':'approfondir','6':'exercices','7':'examen','8':'evaluation'}
parts=[];blocks=[];general={'avert':[],'grandOral':{},'extra':[]}
cur=None;sec=None;part=None;mode=None
def sub(s):
    return s
for kind,style,val,bold in items:
    if kind=='p' and style=='Heading 1':
        m=re.match(r'Partie ([A-J]) – (.*)',val)
        if m: part={'id':m.group(1),'title':m.group(2)};parts.append(part);cur=None;sec=None;mode='part'+m.group(1)
        else: mode='intro:'+val; cur=None;sec=None
        continue
    if kind=='p' and style=='Heading 2':
        m=re.match(r'(.*?) – (Seconde|Première|Terminale)',val)
        if m and m.group(1) in SUBJ:
            sid,short=SUBJ[m.group(1)]
            cur={'id':f'{sid}-{LV[m.group(2)]}','subject':sid,'subjectName':short,'level':LV[m.group(2)],'levelName':m.group(2),'part':part['id'],'title':val.split(' (')[0],'sections':{k:[] for k in SECMAP.values()}}
            blocks.append(cur);sec=None;mode='block'
        else:
            cur=None;sec=None;mode='general:'+val; general.setdefault('sections',{})[val]=[]
        continue
    if cur is not None and kind=='p' and style=='Heading 3':
        m=re.match(r'(\d)\. ',val)
        if m: sec=SECMAP[m.group(1)]
        else: sec=sec  # sub-heading e.g. fiche d'évaluation
        continue
    if cur is not None and sec:
        cur['sections'][sec].append((kind,style,val,bold))
        continue
    if mode and mode.startswith('general:'):
        general['sections'][mode[8:]].append((kind,style,val,bold))
    elif mode and mode.startswith('intro:'):
        general['extra'].append((mode,kind,style,val))
    elif mode and mode.startswith('part') and part and part['id']=='J' :
        pass
    elif mode=='part'+(part['id'] if part else ''):
        part.setdefault('intro',[]).append(val if kind=='p' else None)
# header paragraphs
hdr=[v for k,s,v,b in items[:4] if k=='p']
# clean block sections
def txt(l): return [v for k,s,v,b in l if k=='p']
out=[]
for b in blocks:
    S=b['sections']; o={k:b[k] for k in ('id','subject','subjectName','level','levelName','part','title')}
    o['exigences']=' '.join(txt(S['exigences']))
    o['competences']=txt(S['competences'])
    o['contenus']=txt(S['contenus'])
    o['illustration']=' '.join(txt(S['illustration']))
    o['approfondir']=' '.join(txt(S['approfondir']))
    ex=[];c=None
    for k,s,v,bd in S['exercices']:
        if k!='p': continue
        if bd or re.match(r'Exercice \d+',v):
            c={'q':re.sub(r'^Exercice \d+\.\s*','',v),'a':''};ex.append(c)
        elif c is not None:
            c['a']=(c['a']+'\n'+re.sub(r'^Corrigé\s*:\s*','',v)).strip()
    o['exercices']=ex
    # exam
    ex_title='';rows=[]; extra=[]
    for k,s,v,bd in S['examen']:
        if k=='p': 
            if not ex_title: ex_title=v
            else: extra.append(v)
        else: rows=v
    o['examen']={'title':ex_title,'rows':rows,'notes':extra}
    ev=[]; evrows=[]; evnote=''
    for k,s,v,bd in S['evaluation']:
        if k=='t': evrows=v
        else: ev.append(v)
    o['evaluation']={'rows':evrows,'text':ev}
    out.append(o)
json.dump({'blocks':out,'parts':parts},open('blocks.json','w'),ensure_ascii=False,indent=0)
# general
gen={}
for name,l in general.get('sections',{}).items():
    gen[name]=[{'t':'p','v':v} if k=='p' and s!='List Bullet' else {'t':'li','v':v} if k=='p' else {'t':'tbl','v':v} for k,s,v,b in l]
json.dump({'general':gen,'extra':[(m,v) for m,k,s,v in general['extra']],'header':hdr},open('general.json','w'),ensure_ascii=False,indent=0)
print(len(out),'blocks')
for b in out:
    print(b['id'],len(b['competences']),len(b['contenus']),len(b['exercices']),len(b['examen']['rows']),len(b['evaluation']['rows']),len(b['exigences']),len(b['illustration']),len(b['approfondir']))
print(list(gen))
