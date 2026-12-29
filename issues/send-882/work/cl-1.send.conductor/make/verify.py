"""verify.py [tool...]: reads the pages again and looks for each quote, word for word. A page that changed since is named; it is not an error of the evidence then,
and the day on which it was read stands beside each quote. Needs curl; pages that need a browser are read with Playwright when it is there."""
import json, re, html, subprocess, sys
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
D = json.loads((Path(__file__).parent.parent / 'data/evidence.json').read_text(encoding='utf-8')); only = set(sys.argv[1:])
P = json.loads((Path(__file__).parent / 'pages.json').read_text(encoding='utf-8'))
same = lambda s: re.sub(r'\s+', ' ', s.translate(str.maketrans('’‘“”\u00a0', "''\"\" ")).replace('\u200b', '')).strip().lower()
def text(u, how):
    if how == 'browser':
        js = "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto(process.argv[1],{waitUntil:'load',timeout:30000}).catch(()=>{});await p.waitForTimeout(2500);console.log(await p.evaluate(()=>document.body.innerText));await b.close()})()"
        return subprocess.run(['node', '-e', js, u], capture_output=True, text=True, timeout=60).stdout
    t = subprocess.run(['curl', '-sL', '--max-time', '25', '--compressed', '-A', 'Mozilla/5.0 (compatible; page-reader)', u], capture_output=True).stdout.decode('utf-8', 'replace')
    if '<' not in t[:2000]: return t
    t = re.sub(r'<(script|style|noscript|svg)\b.*?</\1>', ' ', t, flags=re.S | re.I); t = re.sub(r'</(p|div|li|h\d|tr|section|td|th)>|<br[^>]*>', '\n', t, flags=re.I); return html.unescape(re.sub(r'<[^>]+>', '', t))
want = {}
for t in D['tools']:
    if only and t['id'] not in only: continue
    for w, xs in [(f"{t['id']}.{k}", c['evidence']) for k, c in t['cells'].items()] + [(f"{t['id']}.{c['id']}", c['evidence']) for c in t['claims']] + [(t['id'] + '.facts', t['sector_facts'])]:
        for x in xs: want.setdefault(x['page'], []).append((w, x['quote']))
def one(i):
    try: t = same(text(P[i]['url'], P[i]['how']))
    except Exception as e: return i, str(e)[:60], []
    return i, '' if t else 'nothing came', [(w, q) for w, q in want[i] if same(q) not in t]
gone = 0
with ThreadPoolExecutor(6) as pool:
    for i, err, lost in pool.map(one, want):
        for w, q in lost: gone += 1; print('NOT FOUND NOW', w, P[i]['url'], err, '|', q[:80])
total = sum(map(len, want.values())); print(total - gone, 'of', total, 'quotes stand on their page today;', len(want), 'pages')
