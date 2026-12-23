"""Regenerate the public Admin graph from the three source maps. No network."""
import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
SITE = HERE.parents[1]
LIMIT = 300_000


def read(path):
    return json.loads(path.read_text(encoding='utf-8'))


def outputs(folder):
    data = {name: read(folder / (name + '.json')) for name in ('jobs', 'code', 'links')}
    jobs, code, links = (data[name] for name in ('jobs', 'code', 'links'))
    if len({x['version'] for x in data.values()}) != 1:
        raise ValueError('Review maps are from different releases')
    text = [f"Send connected review · {code['version']}", '', jobs['review'],
            f"{links['direct']} of {links['total']} use cases have a direct test visit.",
            'A visit does not prove that a rule or handover works. Possible visits do not count.',
            'The module connections are static imports, possible later imports and named uses.',
            'Source paths and lines refer to this built version. The dev branch may move.', '']
    for key, story in jobs['jobs'].items():
        row = links['stories'][key]
        text.extend([story['name'], story['story'], 'Page: ' + story['address'],
                     'Parts: ' + ', '.join(row['parts']), 'Entry: ' + ', '.join(row['entry']),
                     'Rules (proposed): ' + '; '.join(story['rules'].values()),
                     'Direct visits: ' + (', '.join(f'{p}:{n}' for p,n in row['tests']['opens']) or 'none'),
                     'Possible visits: ' + (', '.join(f'{p}:{n}' for p,n in row['tests']['mayOpen']) or 'none'), ''])
    text.extend(['Architecture (by actual source directory, not approved boundaries)'])
    groups = {}
    for name in code['modules']:
        groups.setdefault(name.rsplit('/',1)[0], []).append(name)
    text.extend(f'{name}: {len(items)} modules' for name,items in groups.items())
    text.extend(['', f"Parser observations it could not follow: {len(code['notFollowed'])}.",
                 'Complete map: graph.mjs (a single JSON object after export default).', ''])
    module = 'export default ' + json.dumps(data, ensure_ascii=True, separators=(',',':')) + '\n'
    files = {'graph.mjs': module.encode(), 'graph.txt': '\n'.join(text).encode()}
    size = sum(map(len, files.values()))
    if size >= LIMIT:
        raise ValueError(f'Review data {size} bytes exceeds {LIMIT}; reduce or split before publishing')
    return files


def run(site, check):
    site = site.resolve()
    scripts = site / 'tools/review'
    with tempfile.TemporaryDirectory() as tmp:
        folder = Path(tmp)
        for runner, script, args in [(sys.executable,'map.py',[site,folder]),
                                     ('node','read-code.mjs',[site,folder]),
                                     (sys.executable,'join.py',[folder])]:
            subprocess.run([runner, str(scripts/script), *map(str,args)], cwd=site, check=True)
        files = outputs(folder)
    target = site / 'website/static/admin/review'
    for name, raw in files.items():
        path = target/name
        if check:
            if not path.is_file() or path.read_bytes()!=raw:
                raise SystemExit('Stale review map: ' + name + '. Run tools/review/admin-map.py then tools/build.py.')
        else:
            path.parent.mkdir(parents=True,exist_ok=True)
            path.write_bytes(raw)
    print('Admin graph:', sum(map(len, files.values())), 'bytes')


if __name__ == '__main__':
    p = argparse.ArgumentParser();p.add_argument('--site',type=Path,default=SITE);p.add_argument('--check',action='store_true');a=p.parse_args();run(a.site,a.check)
