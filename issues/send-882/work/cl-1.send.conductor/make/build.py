"""build.py: from make/groups/*.json (what was read) and make/pages.json (which pages, when, with which SHA-256) makes everything else:
data/evidence.json, data/companies/<id>.json, data/sectors/<id>.json, data/graph.jsonld and index.html.   python3 make/build.py
Nothing in the made files is written by hand. verify.py reads the pages again and looks for each quote."""
import json, re, html, shutil
from pathlib import Path
HERE = Path(__file__).parent; TOP = HERE.parent; DATA = TOP / 'data'
CIRCLES = [('send', 'Send it'), ('keys', 'Keys'), ('origin', 'Origin'), ('approve', 'Approve'), ('explains', 'Explains itself'), ('agents', 'Agents'), ('open', 'Open')]
MARKS = {'main': 'a main thing', 'part': 'a part of it', 'none': 'not found', 'unsure': 'not sure', 'not in the table': 'not in the table'}
load = lambda p: json.loads(Path(p).read_text(encoding='utf-8'))
def dump(p, d): p.parent.mkdir(parents=True, exist_ok=True); p.write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
slug = lambda s: re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')
meta, pages = load(HERE / 'meta.json'), load(HERE / 'pages.json')
tools = [e for f in sorted((HERE / 'groups').glob('*.json')) for e in load(f)['entities']]
order = meta['order']; missing = {t['id'] for t in tools} ^ set(order)
if missing: raise SystemExit(f'meta.json and the groups do not agree: {missing}')
for t in tools: t['name'] = meta['names'].get(t['id'], t['name'])
tools.sort(key=lambda t: order.index(t['id']))
sector_of = {i: s for s, ids in meta['sectors'].items() for i in ids}
reviews = load(HERE / 'reviews.json')
address = lambda p: re.sub(r'[?&]via=synthetic-checks', '', p['final_url'] or p['url'])          # we count visits on our own site, and a check says that it is one
def evidence(x):
    p = pages[x['capture']]; return {'quote': x['quote'], 'url': address(p), 'read_at': p['read_at'], 'sha256': p['sha256'], 'page': x['capture']}
ID = re.compile(r'\b([0-9a-f]{10})\b(?:\s*\(([^()]*(?:\([^()]*\))?[^()]*)\))?')
def looked(xs):
    """Where we looked: each page by its name, with its address, and what was searched for in words."""
    got = []
    for x in xs:
        for m in ID.finditer(x):
            if m[1] in pages: got.append({'what': (m[2] or '').strip() or None, 'url': address(pages[m[1]])})
        rest = re.sub(r'\s+', ' ', ID.sub('', x)).strip(' ,.;:')
        if len(rest) > 12: got.append({'what': rest, 'url': None})
    return got
out = []
for t in tools:
    c = {k: {**t['cells'][k], 'evidence': [evidence(x) for x in t['cells'][k]['evidence']],
             'looked': looked(t['cells'][k].get('looked', [])), 'judgement': k in meta['judgement'].get(t['id'], [])} for k, _ in CIRCLES}
    for k in c: c[k]['agrees'] = None if c[k]['article_mark'] == 'not in the table' else c[k]['article_mark'] == c[k]['mark']
    out.append({**{k: t[k] for k in ('id', 'name', 'kind', 'site', 'what')}, 'short': meta['short'].get(t['id'], t['name']), 'sector': sector_of[t['id']], 'in_article': t['in_article'], 'cells': c,
                'claims': [{**x, 'evidence': [evidence(y) for y in x['evidence']]} for x in t['claims']],
                'sector_facts': [{'fact': x['fact'], **evidence(x)} for x in t.get('sector_facts', [])], 'better_than_us': t.get('better_than_us'), 'counter': t.get('counter')})
full = {'about': meta['about'], 'article': meta['article'], 'made': meta['made'], 'circles': [{'id': k, 'name': n, 'rule': meta['circles'][k]} for k, n in CIRCLES], 'marks': MARKS, 'sector_about': meta['sector_about'], 'limits': meta['limits'], 'tools': out, 'reviews': reviews}
if (DATA).exists(): shutil.rmtree(DATA)
dump(DATA / 'evidence.json', full)
for t in out: dump(DATA / 'companies' / f"{t['id']}.json", t)
for s, ids in meta['sectors'].items():
    dump(DATA / 'sectors' / f'{slug(s)}.json', {'sector': s, 'about': meta['sector_about'][s], 'tools': ids, 'cover': {k: {m: [t['id'] for t in out if t['id'] in ids and t['cells'][k]['mark'] == m] for m in ('main', 'part')} for k, _ in CIRCLES},
         'facts': [{'tool': t['id'], **f} for t in out if t['id'] in ids for f in t['sector_facts']]})
# ---- the semantic graph: statements with an address each, and what stands under them
A = meta['address']; G = [{'@id': 'article', '@type': 'Article', 'name': meta['article']['title'], 'url': meta['article']['url'], 'version': meta['article']['version'], 'contentHash': meta['article']['hash']}]
G += [{'@id': f'circle/{k}', '@type': 'Circle', 'name': n, 'description': meta['circles'][k]} for k, n in CIRCLES] + [{'@id': f'sector/{slug(s)}', '@type': 'Sector', 'name': s, 'description': meta['sector_about'][s]} for s in meta['sectors']]
seen = {}
def ev(x):
    i = f"page/{x['page']}"; q = f"quote/{x['page']}-{slug(x['quote'])[:40]}"
    if i not in seen: seen[i] = 1; G.append({'@id': i, '@type': 'WebPage', 'url': x['url'], 'readAt': x['read_at'], 'sha256': x['sha256']})
    if q not in seen: seen[q] = 1; G.append({'@id': q, '@type': 'Quotation', 'text': x['quote'], 'quotedFrom': i})
    return q
WORD = {'holds': 'supports', 'holds in part': 'supportsInPart', 'does not hold': 'contradicts', 'could not check': 'mentions'}
for t in out:
    G.append({'@id': f"tool/{t['id']}", '@type': 'Tool', 'name': t['name'], 'kind': t['kind'], 'url': t['site'], 'description': t['what'], 'inSector': f"sector/{slug(t['sector'])}"})
    for k, c in t['cells'].items():
        i = f"mark/{t['id']}/{k}"; G.append({'@id': i, '@type': 'Assessment', 'aboutTool': f"tool/{t['id']}", 'aboutCircle': f'circle/{k}', 'mark': c['mark'], 'articleMark': c['article_mark'], 'agreesWithArticle': c['agrees'], 'reason': c['reason'], 'supportedBy': [ev(x) for x in c['evidence']], 'lookedAt': [x['url'] for x in c['looked'] if x['url']], 'judgement': c['judgement']})
        if c['mark'] in ('main', 'part'): G.append({'@id': f"covers/{t['id']}/{k}", '@type': 'Covers' if c['mark'] == 'main' else 'CoversInPart', 'subject': f"tool/{t['id']}", 'object': f'circle/{k}', 'because': i})
    for c in t['claims']:
        G.append({'@id': f"claim/{t['id']}/{c['id']}", '@type': 'Claim', 'text': c['claim'], 'madeIn': 'article', 'aboutTool': f"tool/{t['id']}", 'verdict': c['verdict'], 'reason': c['reason'], WORD[c['verdict']] + ('By' if c['verdict'] != 'could not check' else ''): [ev(x) for x in c['evidence']]})
V = A + 'vocabulary#'
links = ['inSector', 'aboutTool', 'aboutCircle', 'supportedBy', 'supportsBy', 'supportsInPartBy', 'contradictsBy', 'mentions', 'quotedFrom', 'madeIn', 'subject', 'object', 'because']
for g in G:          # one name for "what stands under it"
    for old, new in (('supportsBy', 'supportedBy'), ('supportsInPartBy', 'supportedInPartBy'), ('contradictsBy', 'contradictedBy')):
        if old in g: g[new] = g.pop(old)
links = [x for x in links if x not in ('supportsBy', 'supportsInPartBy', 'contradictsBy')] + ['supportedInPartBy', 'contradictedBy']
dump(DATA / 'graph.jsonld', {'@context': {'@vocab': V, '@base': A + 'graph/', 'name': 'https://schema.org/name', 'description': 'https://schema.org/description', 'url': {'@id': 'https://schema.org/url', '@type': '@id'}, 'text': 'https://schema.org/text',
     'Article': 'https://schema.org/Article', 'WebPage': 'https://schema.org/WebPage', 'Quotation': 'https://schema.org/Quotation', 'Claim': 'https://schema.org/Claim', 'lookedAt': {'@type': '@id'}, **{k: {'@type': '@id'} for k in links}}, '@graph': G})
known = {g['@id'] for g in G}
for g in G:
    for k in links:
        for to in ([g[k]] if isinstance(g.get(k), str) else g.get(k) or []):
            if to not in known: raise SystemExit(f"graph: {g['@id']} {k} {to}: no such thing")
page = (HERE / 'page.html').read_text(encoding='utf-8')
(TOP / 'index.html').write_text(page.replace('/*DATA*/', json.dumps(full, ensure_ascii=False).replace('</', '<\\/')), encoding='utf-8')
n = [c for t in out for c in t['cells'].values()]
print(len(out), 'tools,', len(n), 'marks,', sum(len(c['evidence']) for c in n) + sum(len(c['evidence']) for t in out for c in t['claims']), 'quotes for marks and claims,', sum(len(t['claims']) for t in out), 'claims,', sum(c['agrees'] is False for c in n), 'marks changed,', len(G), 'nodes in the graph')
