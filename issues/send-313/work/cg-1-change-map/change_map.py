"""SEND-313 task 6. Build a static change map from two committed Send snapshots.

No site code runs. The trusted task 1-3 tools read source and generated HTML.
The snapshots and change report are local review artefacts, not site assets.
"""
import argparse
import hashlib
import json
import re
import subprocess
import tempfile
from collections import deque
from pathlib import Path
from urllib.parse import quote

LIMIT = 300_000
SCHEMA = 'send-change-map/v1'
ROOTS = ('website', 'www', 'tools', 'tests')
# Inputs shared across the proposed jobs, not proof that every job changed.
SHARED = {
    'website/data/use-cases.json', 'website/data/features.json',
    'tools/use-cases/pages.mjs', 'tools/use-cases/draw.mjs',
    'tools/build.py', 'tools/sitekit.py', 'tools/api.json',
    'tools/api-manifest.json', 'tools/free.py', 'website/data/agents.json',
    'website/data/site.json', 'website/site.json',
}


def need(ok, message):
    if not ok:
        raise ValueError(message)


def dump(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':')) + '\n'


def read(path):
    return json.loads(path.read_text(encoding='utf-8'))


def digest(data):
    return hashlib.sha256(data).hexdigest()


def git(repo, *args):
    return subprocess.check_output(['git', '-C', str(repo), *args])


def checked_commit(repo):
    # The parser follows file paths. Refuse symlinks/submodules and extra
    # source inputs, rather than following them in someone else's checkout.
    need(not git(repo, 'status', '--porcelain=v1', '-z', '--untracked-files=all',
                 '--', *ROOTS), 'Source checkout must be clean')
    need(not git(repo, 'ls-files', '--others', '--ignored', '--exclude-standard',
                 '-z', '--', *ROOTS), 'Ignored inputs under source roots')
    for entry in git(repo, 'ls-files', '-s', '-z', '--', *ROOTS).split(b'\0'):
        if entry:
            need(entry.split(b' ', 1)[0] in (b'100644', b'100755'),
                 'Non-regular tracked file under source roots')
    return git(repo, 'rev-parse', 'HEAD').decode().strip()


def capture(site, tools, out):
    # The tools directory is supplied by the reviewer, from accepted tasks
    # 1-3, not from the unreviewed PR.
    site, tools = site.resolve(), tools.resolve()
    sha = checked_commit(site)
    mapper = {name: digest((tools/name).read_bytes()) for name in
              ('read-code.mjs', 'map.py', 'intent.json')}
    need(not out.exists(), 'Snapshot output must be new')
    out.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=out.parent) as temporary:
        scratch = Path(temporary)
        subprocess.run(['node', str(tools/'read-code.mjs'), str(site), str(scratch),
                        '--commit', sha], check=True)
        subprocess.run(['python3', str(tools/'map.py'), str(site), str(scratch)],
                       check=True)
        names = ('code.json', 'jobs.json')
        checks = {name: digest((scratch/name).read_bytes()) for name in names}
        need(checked_commit(site) == sha, 'Source changed during capture')
        need(all(digest((tools/name).read_bytes()) == value for name, value in mapper.items()),
             'Mapper changed during capture')
        out.mkdir()
        for name in names:
            (out/name).write_bytes((scratch/name).read_bytes())
        (out/'snapshot.json').write_text(dump({'commit': sha, 'sha256': checks, 'mapper': mapper}), encoding='utf-8')


def snapshot(folder):
    manifest = read(folder/'snapshot.json')
    sha = manifest['commit']
    need(bool(re.fullmatch(r'[0-9a-f]{40}', sha)), 'Snapshot needs a full Git commit ID')
    data = []
    for name in ('code.json', 'jobs.json'):
        raw = (folder/name).read_bytes()
        need(digest(raw) == manifest['sha256'][name], 'Stale snapshot: '+name)
        data.append(json.loads(raw))
    return sha, *data, manifest['mapper']


def changed_paths(repo, before_sha, after_sha):
    # A PR comparison starts from its merge base, not a moving branch tip.
    need(git(repo, 'merge-base', before_sha, after_sha).decode().strip() == before_sha,
         'Before snapshot is not the merge base of this change')
    raw = git(repo, 'diff', '--no-ext-diff', '--name-status', '-z', '-M',
              before_sha, after_sha, '--')
    fields = raw.decode('utf-8').split('\0')
    need(fields.pop() == '', 'Incomplete diff list')
    result = []
    while fields:
        status, path = fields.pop(0), fields.pop(0)
        if status[0] in 'RC':
            result.append({'status': status, 'before': path, 'after': fields.pop(0)})
        elif status == 'A':
            result.append({'status': status, 'before': None, 'after': path})
        elif status == 'D':
            result.append({'status': status, 'before': path, 'after': None})
        else:
            need(status in ('M', 'T'), 'Unexpected Git status '+status)
            result.append({'status': status, 'before': path, 'after': path})
    return result


def dependency_paths(entries, modules):
    """Shortest witness for each loaded module; cycles are harmless."""
    paths = {}
    queue = deque((entry, [entry]) for entry in sorted(entries))
    while queue:
        module, chain = queue.popleft()
        if module in paths:
            continue
        need(module in modules, 'Missing module '+module)
        paths[module] = chain
        info = modules[module]
        for child in sorted(set(info.get('imports', []) + info.get('later', []))):
            if child not in paths:
                queue.append((child, chain+[child]))
    return paths


def index(code, jobs):
    need(code['schema'] == 'send-code-map/v1' and jobs['schema'] == 'send-story-review/v1',
         'Use the accepted code and story map formats')
    need(code['version'] == jobs['version'], 'Different releases within snapshot')
    need(bool(jobs['jobs']), 'No reviewed jobs')
    result = {}
    for key, job in sorted(jobs['jobs'].items()):
        page = code['pages'].get(job['address'])
        need(page and page['file'], 'Missing page '+job['address'])
        need(set(page['parts']) == set(job['parts']), 'Parts changed for '+key)
        entries = ['website'+p for p in job['modules']]
        need(entries and set(entries) <= set(page['modules']), 'Entry changed for '+key)
        # Follow all page entry modules as well as the product entries. Shared
        # navigation/themes are real dependencies, not just the product path.
        paths = dependency_paths(page['modules'], code['modules'])
        parts = {code['parts'][part]['file']: part for part in page['parts']}
        tests = {'direct': [], 'possible': []}
        for fid, fn in sorted(code['functions'].items()):
            if fn.get('kind') != 'case':
                continue
            relation = ('direct' if job['address'] in fn.get('opens', []) else
                        'possible' if job['address'] in fn.get('mayOpen', []) else None)
            if relation:
                tests[relation].append({'file': fid.split('#', 1)[0],
                                        'line': fn['at']})
        result[key] = {'name': job['name'], 'address': job['address'],
                       'page': page['file'], 'parts': parts, 'paths': paths,
                       'tests': tests, 'rules': sorted(job['rules'])}
    return result


def evidence(path, job):
    out = []
    # Generated HTML and text are secondary evidence; source is more useful.
    generated = 'www'+job['address']
    if path == job['page']:
        out.append({'kind': 'page', 'via': [path]})
    if path in (generated+'index.html', generated+'index.md'):
        out.append({'kind': 'built page', 'via': [path]})
    if path in job['parts']:
        out.append({'kind': 'part', 'via': [path, job['page']]})
    if path in job['paths']:
        out.append({'kind': 'module', 'via': job['paths'][path]})
    if path in SHARED:
        out.append({'kind': 'shared input (review)', 'via': [path]})
    for tag in ('direct', 'possible'):
        if any(row['file'] == path for row in job['tests'][tag]):
            out.append({'kind': tag+' test file', 'via': [path]})
    return out


def build(before_code, before_jobs, after_code, after_jobs, changes, before_sha, after_sha):
    before, after = index(before_code, before_jobs), index(after_code, after_jobs)
    keys = sorted(set(before) | set(after))
    job_results = {}
    for key in keys:
        sides = {side: side_jobs[key] for side, side_jobs in [('before', before), ('after', after)]
                 if key in side_jobs}
        job_results[key] = {'name': sides.get('after', sides.get('before'))['name'],
                            'address': sides.get('after', sides.get('before'))['address'],
                            'beforeTests': before.get(key, {}).get('tests', {}),
                            'afterTests': after.get(key, {}).get('tests', {}),
                            'beforeRules': before.get(key, {}).get('rules', []),
                            'afterRules': after.get(key, {}).get('rules', []),
                            'scopeChanged': key not in before or key not in after,
                            'evidence': []}
    rows = []
    for change in sorted(changes, key=lambda x: (x['after'] or x['before'], x['status'])):
        row = dict(change, jobs=[])
        for side, scope in [('before', before), ('after', after)]:
            path = change[side]
            if path is None:
                continue
            for key, job in scope.items():
                matches = evidence(path, job)
                if matches:
                    row['jobs'].append({'job': key, 'side': side, 'evidence': matches})
        # Unmapped files stay visible. A file without a link is not "safe".
        rows.append(row)
        for link in row['jobs']:
            for match in link['evidence']:
                job_results[link['job']]['evidence'].append({
                    'path': change[link['side']], 'side': link['side'], **match})
    for job in job_results.values():
        kinds = {e['kind'] for e in job['evidence']}
        job['classification'] = (
            'mapped change' if kinds & {'page', 'built page', 'part', 'module'} or job['scopeChanged']
            else 'shared input: review' if 'shared input (review)' in kinds
            else 'test link only' if kinds
            else 'no mapped change')
    return {'schema': SCHEMA, 'before': {'commit': before_sha, 'version': before_code['version']},
            'after': {'commit': after_sha, 'version': after_code['version']},
            'jobs': job_results, 'changes': rows,
            'unmapped': sum(not row['jobs'] for row in rows),
            'notes': [
                'Static path evidence, not runtime coverage or a security verdict.',
                'Direct tests open the route; possible tests may open it. Neither proves the job.',
                'Only the reviewed jobs are in scope. Unmapped paths and unresolved dynamic links need review.',
                'A module witness includes static and deferred imports; loading is not proof it executes.',
                'The generated page and source can both be listed for the same change.',
            ]}


def render(report):
    # Paths are escaped for Markdown; never embed changed source or test values.
    def code(text):
        return '\u0060\u0060'+str(text).replace('\u0060','\u2032').replace('\n',' ').replace('\r',' ')+'\u0060\u0060'
    def source(side, path, line=None):
        sha = report[side]['commit']
        url = 'https://github.com/SGit-AI/SGit-AI__Website__Send/blob/'+sha+'/'+quote(path, safe='/')
        if line is not None:
            url += '#L'+str(line)
        label = path + (':'+str(line) if line is not None else '')
        return '['+code(label).replace(']', r'\]')+']('+url+')'
    def plain(text):
        return str(text).replace('&', '&amp;').replace('<','&lt;').replace('>','&gt;').replace('\n',' ').replace('\r',' ')
    lines = ['# Change map', '',
             'Before: '+code(report['before']['commit'])+' · '+plain(report['before']['version']),
             'After: '+code(report['after']['commit'])+' · '+plain(report['after']['version']),
             '', f"{len(report['changes'])} changed paths; {report['unmapped']} unmatched.", '']
    lines.extend('- '+note for note in report['notes'])
    lines.extend(['', '## Jobs at a glance', ''])
    for job in report['jobs'].values():
        lines.append('- **'+plain(job['name'])+'**: '+job['classification'])
    for key, job in report['jobs'].items():
        lines.extend(['', '## '+plain(job['name']), '',
                      code(job['address'])+' · **'+job['classification']+'**', ''])
        for ev in job['evidence']:
            chain = ' → '.join(source(ev['side'], x) if x == ev['path'] else code(x) for x in ev['via'])
            lines.append('- '+ev['side']+' · '+ev['kind']+' · '+chain)
        if not job['evidence']:
            lines.append('- No mapped path in this change. This is not a clean bill of health.')
        for side in ('before', 'after'):
            for tag in ('direct', 'possible'):
                tests = job[side+'Tests'].get(tag, [])
                refs = ', '.join(source(side, t['file'], t['line']) for t in tests)
                lines.append(f"- {side} {tag} test routes: "+(refs or 'none'))
    lines.extend(['', '## Unmapped paths', ''])
    lines.extend('- '+row['status']+' '+code(row['after'] or row['before'])
                 for row in report['changes'] if not row['jobs'])
    if not report['unmapped']:
        lines.append('- None in the changed path list. Unknown behaviour can still exist.')
    return '\n'.join(lines)+'\n'


def compare(repo, before, after, out, check=False):
    bsha, bc, bj, bmapper = snapshot(before)
    asha, ac, aj, amapper = snapshot(after)
    need(bmapper == amapper, 'Capture both snapshots with the same mapper')
    report = build(bc, bj, ac, aj, changed_paths(repo, bsha, asha), bsha, asha)
    outputs = {'change.json': dump(report), 'change.md': render(report)}
    total = sum(len(s.encode('utf-8')) for s in outputs.values())
    need(total < LIMIT, 'Change report exceeds 300 KB; review smaller changes')
    if not check:
        out.mkdir(parents=True, exist_ok=True)
    for name, content in outputs.items():
        path = out/name
        if check:
            need(path.is_file() and path.read_bytes() == content.encode(), 'Stale '+name)
        else:
            path.write_bytes(content.encode('utf-8'))
    print(len(report['changes']), 'changed paths;', report['unmapped'], 'unmapped;', total, 'bytes')
    return report


def main():
    p = argparse.ArgumentParser(description=__doc__)
    sub = p.add_subparsers(dest='command', required=True)
    c = sub.add_parser('capture')
    for name in ('site', 'tools', 'out'):
        c.add_argument(name, type=Path)
    r = sub.add_parser('compare')
    for name in ('repo', 'before', 'after', 'out'):
        r.add_argument(name, type=Path)
    r.add_argument('--check', action='store_true')
    a = p.parse_args()
    if a.command == 'capture':
        capture(a.site, a.tools, a.out)
    else:
        compare(a.repo, a.before, a.after, a.out, a.check)


if __name__ == '__main__':
    main()
