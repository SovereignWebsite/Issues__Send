"""hashes.py: every # in an address on the site, and whether hashes.json knows it.

python3 hashes.py SITE            the table for README.md, and what the pages link to. SITE: a checkout of the site, built
python3 hashes.py SITE --check    fails when code or a page uses a # that the list does not have: for the gate, so that none comes back"""
import html, json, re, sys
from collections import Counter
from pathlib import Path

HERE, SITE = Path(__file__).resolve().parent, Path(sys.argv[1])
D = json.loads((HERE / 'hashes.json').read_text(encoding='utf-8')); USES = D['uses']
CODE = re.compile(r"""location\.hash|hashchange|parseFragment|(?:transfer|vault|friendly|google)Link\(|['"`]/[\w/-]*#|`[^`]*[^&\s(]#\$\{|'#' \+""")
known = {f for u in USES for f in u['files']}; bad = []

assets = SITE / 'website' / 'assets'
for f in sorted([*assets.rglob('*.js'), *assets.rglob('*.mjs')]):
    name = f.relative_to(assets).as_posix()
    if 'vendor' in name: continue
    lines = [i for i, l in enumerate(re.sub(r'/\*.*?\*/', lambda m: '\n' * m[0].count('\n'), f.read_text(encoding='utf-8'), flags=re.S).splitlines(), 1) if CODE.search(re.sub(r'(?<!:)//.*', '', l))]
    if lines and name not in known: bad.append(f'website/assets/{name}: line {lines[0]} uses a #, and hashes.json does not know this file')

www, ids, links = SITE / 'www', {}, Counter()
for p in www.rglob('index.html'):
    text = p.read_text(encoding='utf-8'); ids['/' + p.parent.relative_to(www).as_posix().replace('.', '', p.parent == www) + ('/' if p.parent != www else '')] = set(re.findall(r'\sid="([^"]+)"', text))
for page in ids:
    for a in re.findall(r'\shref="([^"]*#[^"]+)"', (www / page.strip('/') / 'index.html').read_text(encoding='utf-8')):
        path, frag = html.unescape(a).split('#', 1)
        if path.startswith('http'): continue
        path = path or page
        kind = 'to a place on a page' if frag in ids.get(path, ()) else 'share' if (path, frag) == ('/secret/', 'share') else 'test-agent' if frag.startswith('to.') else None
        if kind: links[kind] += 1
        else: bad.append(f'{page}: links to {path}#{frag[:30]}, which is no place there and is not in hashes.json')

if '--check' in sys.argv: print('\n'.join(bad) or f'every # is known: {len(USES)} uses'); sys.exit(bool(bad))
print('| Step | Looks like | Carries | What it is | Instead |\n|---|---|---|---|---|')
for u in sorted(USES, key=lambda u: u['step']): print(f"| {u['step']} | `{u['looks']}` | {u['carries']} | {u['what']}{'' if u['made'] else ' **Only read.**'} | {u['instead']} |")
print('\nLinks on the pages:', dict(links)); print('\n'.join(bad))
