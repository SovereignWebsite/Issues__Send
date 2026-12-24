"""Build a bounded inspection queue from #313's accepted parser and join."""
import argparse
import html
import json
import subprocess
import sys
import tempfile
from pathlib import Path
from urllib.parse import quote

from join import build as join_maps
from map import build as story_map

HERE = Path(__file__).resolve().parent
SITE = HERE.parents[1]
PAGE = Path('website/pages/admin/review-signals/index.html')
MAX_BYTES = 30_000
TOP = 10
ROOT = 'https://github.com/SGit-AI/SGit-AI__Website__Send/blob/dev/'
esc = html.escape

def source(file, line):
    url = ROOT + quote(file, safe='/') + '#L' + str(line)
    return f'<a href="{esc(url)}">{esc(file)}:{line}</a>'

def row(name, file, line, value, extra=''):
    return f'<li><div><b>{esc(name)}</b><p>{source(file,line)}</p>{extra}</div><strong>{esc(value)}</strong></li>'

def section(key, title, note, rows, total=None):
    count = len(rows) if total is None else total
    tail = f'<p>Showing {len(rows)} of {count}.</p>' if count > len(rows) else ''
    body = f'<ol class="rs-list">{"".join(rows)}</ol>' if rows else '<p>No entries found by this check.</p>'
    return f'<section id="{key}" aria-labelledby="{key}-title"><h2 id="{key}-title">{title}</h2><p>{note}</p>{body}{tail}</section>'

def function_rows(rows, metric):
    return [row(item['id'].split('#',1)[1], item['id'].split('#',1)[0], item['at'],
                f"{item['lines']} lines" if metric == 'lines' else f"{item.get('ways',1)} ways")
            for item in rows[:TOP]]

def render(code, jobs, signals):
    joined = join_maps(jobs, code)
    if code['version'] != joined['version']:
        raise ValueError('Different source releases')
    gaps = [(key, detail) for key, detail in joined['stories'].items() if not detail['tests']['opens']]
    gap_rows = []
    for key, detail in gaps[:TOP]:
        possible = detail['tests']['mayOpen']
        extra = '<p>' + ('Possible visits: ' + ', '.join(source(file,line) for file,line in possible[:3])
                        if possible else 'No possible visit found either.') + '</p>'
        gap_rows.append(row(jobs['jobs'][key]['name'], detail['page'], 1, 'No direct visit', extra))
    # No judgement of dead code: quoted names, test/build uses and possible imports are separate.
    no_refs = sorted(signals['nobody'], key=lambda f:f['id'])
    no_load = sorted(signals['notLoaded'])
    busy = [row(m['id'].split('/')[-1],m['id'],1,f"{m['knows']} outbound / {m['known']} inbound")
            for m in signals['busy'][:TOP]]
    other = f"<p>{len(signals['byName'])} functions have a name found in a string. {len(signals['onlyTests'])} have only test or build references. They are not counted as unreferenced here.</p>"
    sections = [
        section('visits','Use cases without a direct test visit',
                'A direct visit is not proof of a rule or outcome. Possible visits are not promoted to direct visits.',
                gap_rows,len(gaps)),
        section('long','Longest named functions','Source lines as counted by the parser, including nested text.',
                function_rows(signals['longest'],'lines')),
        section('ways','Most ways through a function','The parser counts branches and choices. A high count is a reason to inspect.',
                function_rows(signals['ways'],'ways')),
        section('modules','Most connected modules','Static and possible later imports. Outbound and inbound counts measure different things.',
                busy),
        section('refs','Functions with no reference found','Includes only parser candidates. A dynamic or framework call may not be visible.',
                [row(f['id'].split('#',1)[1],f['id'].split('#',1)[0],f['at'],'Inspect reference') for f in no_refs[:TOP]],len(no_refs))+other,
        section('loads','Modules with no page loading path found','A computed path may not be visible.',
                [row(m.split('/')[-1],m,1,'Inspect loader') for m in no_load[:TOP]],len(no_load))
    ]
    nav = ''.join(f'<a href="#{key}">{label}</a>' for key,label in [
        ('visits','Test visits'),('long','Length'),('ways','Choices'),('modules','Connections'),
        ('refs','References'),('loads','Loading paths')])
    front = '''---
title: Code signals
description: A generated inspection queue from the Send code and use case maps.
look: product
index: no
policy: []
head: <link rel="stylesheet" href="/assets/review-signals.css">
---
'''
    return front+f'''<div class="h-wrap rs">
<p><a href="/admin/">Admin</a> / Code signals</p>
<h1>What stands out</h1>
<p class="h-lead">{esc(code['version'])}. {joined['direct']} of {joined['total']} proposed use cases have a direct test visit. These are inspection prompts, not verdicts.</p>
<p>Source links use the dev branch; check the release shown above before using a line reference. Static analysis cannot see all runtime paths.</p>
<nav class="rs-nav" aria-label="Inspection categories">{nav}</nav>
{''.join(sections)}
</div>
'''

def run(site, check):
    site = site.resolve()
    with tempfile.TemporaryDirectory() as tmp:
        output = Path(tmp)/'data.json'
        subprocess.run(['node',str(HERE/'signals-data.mjs'),str(site),str(output)],check=True,cwd=site)
        data = json.loads(output.read_text())
        jobs = story_map(site,json.loads((HERE/'intent.json').read_text()))
        result = render(data['code'],jobs,data['signals'])
    raw = result.encode()
    if len(raw) >= MAX_BYTES:
        raise ValueError(f'Inspection queue too large: {len(raw)} bytes')
    target = site/PAGE
    if check:
        if not target.is_file() or target.read_bytes() != raw:
            raise SystemExit('Code signals are stale; run tools/review/signals.py, then tools/build.py')
    else:
        target.parent.mkdir(parents=True,exist_ok=True)
        target.write_bytes(raw)
    print(f'Code signals: {len(raw)} bytes')

if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('--site',type=Path,default=SITE)
    p.add_argument('--check',action='store_true')
    a = p.parse_args()
    run(a.site,a.check)
