"""Compare proposed stories with a Send source tree. No network or external packages."""
import argparse, html, json, re
from pathlib import Path
from html.parser import HTMLParser

HERE = Path(__file__).resolve().parent
def read(path):
    return json.loads(path.read_text(encoding='utf8'))

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts, self.modules, self.links = [], [], []
    def handle_comment(self, data):
        m = re.match(r'\s*part:\s*([a-z0-9-]+)',data)
        if m:
            self.parts.append(m[1])
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag=='script' and a.get('type')=='module' and 'src' in a:
            self.modules.append(a['src'])
        if a.get('data-link'):
            self.links.append(a['data-link'])

def require(condition, message):
    if not condition:
        raise ValueError(message)

def build(root, intent):
    site = root/'website'
    catalogue = read(site/'data/use-cases.json')['cases']
    features = {f['id']:f['status'] for section in read(site/'data/features.json')['sections']
                for f in section['features'] if 'id' in f}
    cases = intent['cases']
    result = {'schema':'send-story-review/v1','review':intent['review'],
              'version':read(root/'tools/version.json')['version'], 'jobs':{}}
    for kind in ['parts','rules']:
        used = set()
        for key, story in cases.items():
            refs = story[kind]
            require(refs and len(set(refs))==len(refs),f'{key}: empty or repeated {kind}')
            require(set(refs)<=intent[kind].keys(),f'{key}: unknown {kind}')
            used.update(refs)
        require(used==intent[kind].keys(),f'unused {kind}')
    for key, story in cases.items():
        rows = [c for c in catalogue if c['id']==key and c.get('page')]
        require(len(rows)==1, f'{key}: expected one product page')
        job = rows[0]
        address = f'/use-cases/{key}/'
        path = site/'pages'/address.strip('/')/'index.html'
        page = Page()
        page.feed(path.read_text(encoding='utf8'))
        require(set(page.parts)==set(story['parts']),f'{key}: check the shared parts')
        for part in page.parts:
            require(any((site/'parts'/f'{part}.{suffix}').is_file() for suffix in ('html','md')),f'{key}: missing part {part}')
        require(page.modules,f'{key}: missing entry module')
        for module in page.modules:
            require(module.startswith('/assets/') and (site/module[1:]).is_file(), f'{key}: unresolved entry module')
        destination = story.get('continues')
        if destination:
            require(destination in cases and f'/use-cases/{destination}/' in page.links,f'{key}: reply route changed')
        require(job['entry'] and all(features.get(k) in ('trial','shipped') for k in job['entry']),f'{key}: check availability')
        result['jobs'][key] = dict(name=job['name'],address=address,product=job['page']['product'],
            story=story['story'],check=story['check'],continues=destination,
            rules={k:intent['rules'][k] for k in story['rules']},
            parts={k:intent['parts'][k] for k in page.parts},modules=page.modules,
            features={k:features[k] for k in job['entry']})
    return result

def render(data):
    esc = html.escape
    jobs = data['jobs']
    def button(k):
        return f'<a href="#{esc(k)}">{esc(jobs[k]["name"])}</a>'
    def links(keys):
        return ' '.join(button(k) for k in keys)
    def box(key,j):
        rules = ''.join(f'<li>{esc(v)}</li>' for v in j['rules'].values())
        parts = ''.join(f'<dt>{esc(v)}</dt><dd><code>{esc(k)}</code></dd>' for k,v in j['parts'].items())
        modules = ''.join(f'<li><code>{esc(x)}</code></li>' for x in j['modules'])
        features = ' · '.join(esc(k+' ('+v+')') for k,v in j['features'].items())
        onward = 'Reply on '+button(j['continues']) if j['continues'] else ''
        return f"""<article id="{esc(key)}" tabindex="-1"><h2>{esc(j['name'])}</h2>
<p class="story">{esc(j['story'])}</p><div class="grid">
<section><h3>01 · Proposed rules</h3><ul>{rules}</ul></section>
<section><h3>02 · Page and parts</h3><code>{esc(j['address'])}</code><dl>{parts}</dl>{onward}</section>
<section><h3>03 · Entry modules</h3><ul>{modules}</ul><p>{features}</p></section></div>
<p class="check"><b>Ask the reader</b><br>{esc(j['check'])}</p>
<a href="#menu">Choose another job</a> · <a href="#reverse">Start from a part</a></article>"""
    reverse = {}
    for k,j in jobs.items():
        for part in [*j['parts'], *j['modules']]:
            reverse.setdefault(part,[]).append(k)
    index = ''.join(f'<dt><code>{esc(k)}</code></dt><dd>{links(v)}</dd>' for k,v in sorted(reverse.items()))
    return f"""<!doctype html><html lang="en-GB"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Send | Story review</title>
<style>
*{{box-sizing:border-box}}body{{max-width:72rem;margin:auto;padding:4vw;font:1rem/1.55 system-ui;overflow-wrap:anywhere;background:#f3f7f7;color:#142a3a}}
h1,h2,h3{{line-height:1.15}}h1{{font-size:clamp(2rem,5vw,4rem);margin:.3em 0}}h3{{font-size:1.1rem;color:#075e59}}
a{{color:#045f60;text-underline-offset:4px;display:inline-block;padding:.4rem 0}}a:focus-visible{{outline:3px solid #994617;outline-offset:3px}}
nav a,dd a{{border:1px solid #467677;border-radius:.55rem;padding:.55rem .8rem;margin:.25rem .3rem .25rem 0;background:white}}
nav{{margin-bottom:2rem}}article,#reverse{{margin:1rem 0 3rem;scroll-margin:1rem}}article:target h2,#reverse:target h2{{text-decoration:underline;text-decoration-color:#0b837c;text-underline-offset:.15em}}
.story{{font-size:1.2rem;max-width:62ch}}.grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr));gap:1rem}}
section,.check{{padding:1.2rem;background:white;border-radius:1rem}}.check{{background:#142a3a;color:white}}ul{{padding-left:1rem}}li,dt{{margin-top:.7rem}}dd{{margin:0}}code{{font-size:.95rem}}
</style><main><b>SGit Send · {esc(data['version'])} · Candidate</b><h1>Follow a handover</h1>
<p>{esc(data['review'])}. The stories and rules are proposals. Parts and entry modules come from the source pages. These links do not prove test coverage.</p>
<nav id="menu" aria-label="Jobs">{links(jobs)} <a href="#reverse">Find a part or module</a></nav>
{''.join(box(k,j) for k,j in jobs.items())}
<div id="reverse"><h2>Which jobs use this?</h2><dl>{index}</dl><a href="#menu">Back to jobs</a></div></main></html>"""

if __name__ == '__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('root',type=Path)
    cli.add_argument('out',type=Path)
    cli.add_argument('--check',action='store_true')
    args=cli.parse_args()
    data=build(args.root,read(HERE/'intent.json'))
    outputs={'jobs.json':json.dumps(data,indent=2,ensure_ascii=False)+'\n','index.html':render(data)}
    for name,content in outputs.items():
        target=args.out/name
        require(len(content.encode())<300000,'review file too large')
        if args.check:
            if not target.exists() or target.read_text(encoding='utf8')!=content:
                raise SystemExit('Stale review file: '+name)
        else:
            target.parent.mkdir(parents=True,exist_ok=True)
            target.write_text(content,encoding='utf8')
    print(len(data['jobs']),'jobs checked')
