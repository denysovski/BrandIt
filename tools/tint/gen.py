# Rebuilds lib/tint.js. Serve the repository on port 8799, then: python3 gen.py
# Each template is drawn with its own colours and with two very different brands. Colours that stay the same
# under both brands are fixed in the template; they get a rule that makes them follow the chosen colours.
# Run it twice: the second pass catches what the first one uncovered. Start from an empty lib/tint.js.
import re, collections, os
from playwright.sync_api import sync_playwright
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../lib/tint.js')
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1200, 'height': 900})
    pg.goto('http://127.0.0.1:8799/tools/tint/gen.html'); pg.wait_for_timeout(1500)
    n = pg.evaluate('n'); rules = []
    for s in range(0, n, 40): rules += pg.evaluate(f'gen({s},40)')
    b.close()
pat = re.compile(r'^(.*) > (\w+):nth-of-type\(\d+\)(\{.*\})$'); grp = collections.defaultdict(list)
for r in rules:
    m = pat.match(r)
    if m: grp[m.groups()].append(r)
out, done = [], set()
for r in rules:
    m = pat.match(r)
    if m and len(grp[m.groups()]) >= 3:
        if m.groups() in done: continue
        done.add(m.groups()); out.append(f'{m.group(1)} > {m.group(2)}{m.group(3)}')
    else: out.append(r)
s = open(OUT).read(); body = s[s.index('`') + 1:s.rindex('`')].strip()
head = s[:s.index('export const')]
open(OUT, 'w').write(head + 'export const tintCss = `\n' + (body + '\n' if body else '') + '\n'.join(out).replace('`', '\\`') + '\n`;\n')
print(len(out), 'rules added')
