# Readability check for shuffled looks. Usage: python3 run.py START END SEED  (studio served on port 3400)
# Every photo template gets candidates only from the photo themes that suit it (photos/themes.json),
# with its own colours or any palette, so light photos can carry dark text and dark photos light text.
# Each candidate is rendered in two formats and every text is measured against what lies under it.
import json, random, sys, io, re, math, os
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
B = 'http://localhost:3400/studio/?audit'
HJS = open(os.path.join(HERE, 'harness.js')).read()
THEMES = json.load(open(os.path.join(HERE, '../../studio/photos/themes.json')))
random.seed(int(sys.argv[3]) if len(sys.argv) > 3 else 7)
start, end = int(sys.argv[1]), int(sys.argv[2])
FORMATS = ['portrait', 'landscape']
NCAND = int(os.environ.get('NCAND', 22)); KEEP = 10
ONLY = set(filter(None, os.environ.get('ONLY', '').split(',')))

PEOPLE = re.compile(r'portrait|face|team|person|people|hiring|apply|profile|lanyard|review|body|tour|concert|\bdj\b|festival|gig|line-up|mix|fashion|look|campaign|serum|noir|checker|chapter|day to night|quotation|crosshair sheet|drop|lounge|cinematic|stacked accent|out now|blurred|half and half|dots on|name|book a call|talk|step into|welcome|saint|artist', re.I)
NATURE = re.compile(r'season|summer|autumn|bloom|dew|wander|farm|water|green fields|escapism|sea|solar|tree|growth|calm|slow|place|pond|quiet', re.I)
ARCH = re.compile(r'house|home|space|wall|structure|architect|exhibition|expo|address|city|map|studio|window|letter|grid|spec|glass|panel|plane', re.I)

NEWER = 285  # templates from this place in the list on (the kit and later batches) sit lower in the library
def themes_for(t, idx):
    c, n = t['cat'], t['name']
    if c == 'Sport' or re.search(r'run|strides|every move|routine', n, re.I): return ['sport']
    # the older templates, high in the library, show people and sport; the newer ones, lower down, architecture and animals
    if idx < NEWER: return ['people', 'sport'] if c in ('Bold photo', 'Event') else ['people']
    return ['architecture', 'nature']

def srgb2lin(c):
    c = c / 255.0; return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
def L(rgb):
    l = srgb2lin(rgb.astype(np.float64)); return 0.2126 * l[..., 0] + 0.7152 * l[..., 1] + 0.0722 * l[..., 2]
def parse(c):
    m = re.match(r'rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)', c)
    if not m: return None
    return np.array([float(m.group(1)), float(m.group(2)), float(m.group(3))]), float(m.group(4)) if m.group(4) else 1.0

def judge(items, hid):
    bad = {}; score = {}
    for it in items:
        if it['clip'] or not re.search(r'[A-Za-z0-9]', it['txt']): continue
        pc = parse(it['color'])
        if not pc: continue
        tc, a = pc; a *= it['op']
        if a < 0.35: continue
        px = []
        for x0, y0, x1, y1 in it['rects']:
            x0, y0, x1, y1 = int(x0), int(y0), int(math.ceil(x1)), int(math.ceil(y1))
            if x1 - x0 < 2 or y1 - y0 < 2: continue
            px.append(hid[y0:y1, x0:x1].reshape(-1, 3))
        if not px: continue
        bg = np.concatenate(px).astype(np.float64)
        if bg.shape[0] < 20: continue
        comp = a * tc + (1 - a) * bg
        lt, lb = L(comp), L(bg)
        cr = (np.maximum(lt, lb) + 0.05) / (np.minimum(lt, lb) + 0.05)
        p30 = np.percentile(cr, 30); med = np.median(cr)
        big = it['fs'] >= 12.5
        tp, tm = (1.8, 2.3) if big else (2.2, 2.8)
        sc = min(p30 / tp, med / tm); score[it['i']] = min(score.get(it['i'], 9), sc)
        if sc < 1: bad.setdefault(it['i'], []).append((it['txt'], round(float(p30), 2), round(float(med), 2)))
    return bad, score

def login(pg):
    pg.goto('http://localhost:3400/studio/'); pg.wait_for_timeout(1200)
    pg.click('[data-auth-switch]'); pg.wait_for_timeout(300)
    pg.fill('input[name=name]', 'Audit'); pg.fill('input[name=email]', f'a{start}@x.cz'); pg.fill('input[name=password]', '12345'); pg.click('[data-auth-submit]'); pg.wait_for_timeout(4500)

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1880, 'height': 1300}, device_scale_factor=1)
    login(pg); pg.goto(B + '#/library'); pg.wait_for_timeout(2500)
    pg.evaluate(HJS)
    info = pg.evaluate("""(()=>{const B=window.__bi; const pal=Object.keys(B.palettes); return {any: pal,
      neutral: pal.filter(k=>{const ch=h=>{const n=parseInt(String(h).slice(1,7),16);return (Math.max(n>>16,(n>>8)&255,n&255)-Math.min(n>>16,(n>>8)&255,n&255))/255}; return ch(B.palettes[k].bg)<.12&&ch(B.palettes[k].ink)<.12}),
      lightInk: pal.filter(k=>B.lum(B.palettes[k].ink)>.7), t: B.templates.map((t,i)=>({id:t.id, idx:i, ink: B.lum((t.look||{}).ink||'#000'), name:t.name, cat:t.cat, pool:t.pool||'', photo:B.usesPhoto(t), slots:(t.slots||[]).length}))}})()""")
    T = [t for t in info['t'] if (not ONLY or t['id'] in ONLY)][start:end]
    base = 'http://localhost:3400/studio/photos/'
    res = {}
    for t in T:
        if not t['photo']:
            pals = ['own'] + random.sample(info['neutral'], min(10, len(info['neutral']))) + random.sample(info['any'], min(NCAND - 11, len(info['any'])))
            res[t['id']] = {'cands': [{'id': t['id'], 'photo': None, 'slots': None, 'pal': pl, 'sat': None} for pl in pals], 'themes': [], 'sc': [9.0] * len(pals)}
            res[t['id']]['fail'] = [set() for _ in pals]; continue
        ths = themes_for(t, t['idx']); cands = []
        pool = [ph for th in ths for ph in THEMES[th]]
        picks = (random.sample(pool, len(pool)) * 4)[:NCAND] if NCAND > len(pool) else random.sample(pool, NCAND)
        for k, ph in enumerate(picks):
            sl = [base + random.choice(pool) for _ in range(t['slots'])]
            # a photo design made for light text (a shade over the photo) only takes palettes with light text
            lt = t['ink'] > .7
            neu = [x for x in info['neutral'] if x in info['lightInk']] if lt else info['neutral']
            anyp = info['lightInk'] if lt else info['any']
            pal = 'own' if k % 3 == 0 else random.choice(neu) if k % 3 == 1 else random.choice(anyp)
            sat = 0 if k % 3 != 2 else None
            cands.append({'id': t['id'], 'photo': base + ph, 'slots': sl or None, 'pal': pal, 'sat': sat})
        res[t['id']] = {'cands': cands, 'fail': [set() for _ in cands], 'sc': [9.0] * len(cands), 'themes': ths}
    allc = [(tid, k, c) for tid, r in res.items() for k, c in enumerate(r['cands'])]
    for fmtn in FORMATS:
        for s in range(0, len(allc), 32):
            chunk = allc[s:s + 32]
            items = pg.evaluate("([c,f])=>window.__va.render(c,f)", [[c for _, _, c in chunk], fmtn])
            box = pg.query_selector('#va-box')
            pg.evaluate("window.__va.hide()"); pg.wait_for_timeout(60)
            hid = np.array(Image.open(io.BytesIO(box.screenshot())).convert('RGB'))
            bad, score = judge(items, hid)
            for i, (tid, k, c) in enumerate(chunk):
                if i in score: res[tid]['sc'][k] = min(res[tid]['sc'][k], score[i])
                if i in bad: res[tid]['fail'][k].add(fmtn)
    out = {}
    rel = lambda u: u.split('/studio/photos/')[1]
    for tid, r in res.items():
        order = sorted(range(len(r['cands'])), key=lambda k: -r['sc'][k])
        ok = [k for k in order if not r['fail'][k]][:KEEP]
        weak = len(ok) < 3
        if weak: ok = order[:3]
        out[tid] = {'weak': weak, 'themes': r['themes'], 'ok': []}
        for k in ok:
            c = r['cands'][k]; e = {'photo': rel(c['photo']) if c['photo'] else '', 'pal': c['pal']}
            if c['sat'] is not None: e['sat'] = c['sat']
            if c['slots']: e['slots'] = [rel(x) for x in c['slots']]
            out[tid]['ok'].append(e)
    os.makedirs('/tmp/va', exist_ok=True)
    json.dump(out, open(f'/tmp/va/out_{start}.json', 'w'))
    print(start, end, 'done', sum(1 for v in out.values() if v['weak']), 'weak')
    b.close()
