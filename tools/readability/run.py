import json, random, sys, io, re, math, time
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
ns={}; exec(open('/tmp/mob.py').read().split('\nwith sync_playwright')[0], ns); login=ns['login']
B='http://localhost:3400/studio/?audit'
HJS=open('/tmp/va/harness.js').read()
random.seed(int(sys.argv[3]) if len(sys.argv)>3 else 7)
start, end = int(sys.argv[1]), int(sys.argv[2])
FORMATS=['portrait','landscape']
NCAND=14

def srgb2lin(c):
    c=c/255.0; return np.where(c<=0.04045, c/12.92, ((c+0.055)/1.055)**2.4)
def L(rgb): # rgb array (...,3) 0-255
    l=srgb2lin(rgb.astype(np.float64)); return 0.2126*l[...,0]+0.7152*l[...,1]+0.0722*l[...,2]
def parse(c):
    m=re.match(r'rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)',c)
    if not m: return None
    return np.array([float(m.group(1)),float(m.group(2)),float(m.group(3))]), float(m.group(4)) if m.group(4) else 1.0

def judge(items, hid, ncards):
    bad={}; score={}
    for it in items:
        if it['clip'] or not re.search(r'[A-Za-z0-9]', it['txt']): continue
        pc=parse(it['color'])
        if not pc: continue
        tc,a=pc; a*=it['op']
        if a<0.35: continue
        px=[]
        for x0,y0,x1,y1 in it['rects']:
            x0,y0,x1,y1=int(x0),int(y0),int(math.ceil(x1)),int(math.ceil(y1))
            if x1-x0<2 or y1-y0<2: continue
            px.append(hid[y0:y1,x0:x1].reshape(-1,3))
        if not px: continue
        bg=np.concatenate(px).astype(np.float64)
        if bg.shape[0]<20: continue
        comp=a*tc+(1-a)*bg
        lt,lb=L(comp),L(bg)
        cr=(np.maximum(lt,lb)+0.05)/(np.minimum(lt,lb)+0.05)
        p20=np.percentile(cr,30); med=np.median(cr)
        big=it['fs']>=12.5
        tp,tm=(1.6,2.0) if big else (2.0,2.4)
        ok = p20>=tp and med>=tm
        sc=min(p20/tp, med/tm); score[it['i']]=min(score.get(it['i'],9), sc)
        if not ok:
            bad.setdefault(it['i'],[]).append((it['txt'],round(float(p20),2),round(float(med),2),round(it['fs'],1)))
    return bad, score

with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1880,'height':1300}, device_scale_factor=1)
    login(pg); pg.goto(B+'#/library'); pg.wait_for_timeout(2500)
    pg.evaluate(HJS)
    info=pg.evaluate("""(()=>{const B=window.__bi, P=B.pools(); const pal=Object.keys(B.palettes); return {pools:{pool:P.pool, mine:P.minePool, sport:P.sportPool}, light: pal.filter(k=>B.lum(B.palettes[k].ink)>.7), any: pal,
      t: B.templates.map(t=>({id:t.id, cat:t.cat, pool:t.pool||'', photo:B.usesPhoto(t), slots:(t.slots||[]).length}))}})()""")
    T=info['t'][start:end]; pools=info['pools']
    def rel(u): return u.split('/studio/photos/')[1]
    res={}
    for t in T:
        cands=[]
        if t['photo']:
            if t['cat']=='Sport': src=[('sport',None)]*1
            elif t['pool']=='mine': src=[('mine',None)]
            elif t['cat'] in ('Bold photo','Fashion','Event'): src=[('pool',None),('sport',None)]
            else: src=[('pool',None)]
            for k in range(NCAND):
                kind=src[k%len(src)][0]; pl=pools[kind]
                ph=random.choice(pl); sl=[random.choice(pl) for _ in range(t['slots'])]
                if t['pool']=='mine': pal='own'; sat=0 if random.random()<.7 else 1
                else: pal='own' if k%3==0 else random.choice(info['light']); sat=None
                cands.append({'id':t['id'],'photo':ph,'slots':sl or None,'pal':pal,'sat':sat})
        else:
            pals=['own']+random.sample(info['any'], min(NCAND-1, len(info['any'])))
            for pal in pals: cands.append({'id':t['id'],'photo':None,'slots':None,'pal':pal,'sat':None})
        res[t['id']]={'cands':cands,'fail':[set() for _ in cands],'why':{},'sc':[9.0]*len(cands)}
    # batch all candidates, per format
    allc=[(tid,k,c) for tid,r in res.items() for k,c in enumerate(r['cands'])]
    for fmtn in FORMATS:
        for s in range(0,len(allc),32):
            chunk=allc[s:s+32]
            items=pg.evaluate("([c,f])=>window.__va.render(c,f)", [[c for _,_,c in chunk], fmtn])
            box=pg.query_selector('#va-box')
            pg.evaluate("window.__va.hide()"); pg.wait_for_timeout(60)
            hid=np.array(Image.open(io.BytesIO(box.screenshot())).convert('RGB'))
            bad,score=judge(items,hid,len(chunk))
            for i,(tid,k,c) in enumerate(chunk):
                if i in score: res[tid]['sc'][k]=min(res[tid]['sc'][k],score[i])
                if i in bad: res[tid]['fail'][k].add(fmtn); res[tid]['why'].setdefault(k,[]).extend(bad[i][:3])
    out={}
    for tid,r in res.items():
        ok=[c for k,c in enumerate(r['cands']) if not r['fail'][k]]
        weak=False
        if len(ok)<3:
            order=sorted(range(len(r['cands'])), key=lambda k:-r['sc'][k])
            ok=ok+[r['cands'][k] for k in order if r['fail'][k]][:3-len(ok)]; weak=True
        out[tid]={'weak':weak,'ok':[{kk:v for kk,v in c.items() if kk!='id' and v is not None} for c in ok], 'n':len(r['cands']), 'why':{str(k):v for k,v in list(r['why'].items())[:4]}}
        for c in out[tid]['ok']:
            if 'photo' in c: c['photo']=rel(c['photo'])
            if 'slots' in c: c['slots']=[rel(x) for x in c['slots']]
    json.dump(out, open(f'/tmp/va/out_{start}.json','w'))
    print(start,end,'done', sum(1 for v in out.values() if len(v['ok'])<3),'templates with <3 safe')
    b.close()
