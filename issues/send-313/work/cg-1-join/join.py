"""Join #313's two accepted maps. No site code is executed here."""
import argparse
import json
from pathlib import Path

LIMIT = 300_000


def require(ok, message):
    if not ok:
        raise ValueError(message)


def read(path):
    return json.loads(path.read_bytes())


def reachable(entries, modules):
    found = set()
    todo = list(entries)
    while todo:
        name = todo.pop()
        if name in found:
            continue
        require(name in modules, 'Missing module ' + name)
        found.add(name)
        mod = modules[name]
        todo.extend(mod.get('imports', []))
        todo.extend(mod.get('later', []))
    return found


def build(stories, code):
    require(stories['schema'] == 'send-story-review/v1' and code['schema'] == 'send-code-map/v1',
            'Build both source maps first')
    require(code['version'] == stories['version'], 'Different releases')
    jobs = stories['jobs']
    require(bool(jobs), 'Empty stories')
    joined = {}
    for name, story in jobs.items():
        route = story['address']
        page = code['pages'].get(route)
        require(page and page['file'], 'Missing page ' + route)
        require(story['parts'] and set(story['parts']) == set(page['parts']), 'Parts changed on ' + route)
        parts = [code['parts'][part]['file'] for part in story['parts']]
        entries = ['website' + src for src in story['modules']]
        require(entries and set(entries) <= set(page['modules']), 'Entry changed on ' + route)
        tree = reachable(entries, code['modules'])
        tests = {'opens': [], 'mayOpen': []}
        for fid, fn in code['functions'].items():
            if fn.get('kind') != 'case':
                continue
            for kind in tests:
                if route in fn.get(kind, []):
                    tests[kind].append([fid.split('#')[0], fn['at']])
                    break
        follow = story.get('continues')
        require(not follow or follow in jobs, 'Missing next job')
        joined[name] = dict(page=page['file'], parts=parts, entry=entries, modules=sorted(tree),
                            tests=tests, rules=list(story['rules']), continues=follow)
    return dict(schema='send-links/v1', version=code['version'], review=stories['review'],
                stories=joined, total=len(jobs),
                direct=sum(bool(row['tests']['opens']) for row in joined.values()))


def render(table, stories):
    lines = ['# Which tests open each page?', '', table['version'] + ' · ' + table['review'], '',
             f"{table['direct']} of {table['total']} stories have a direct route in a test.",
             'This measures links to pages. The tests may check only layout. '
             'Possible visits do not count. No rule is marked as proved.', '']
    for name, item in table['stories'].items():
        story = stories['jobs'][name]
        lines.extend(['## ' + story['name'], '', story['story'], '', story['check'], '',
                      'Page · ' + story['address'], '', 'Parts · ' + ', '.join(item['parts']), '',
                      'Entry · ' + ', '.join(item['entry']), '',
                      'Rules awaiting review · ' + ', '.join(item['rules']), ''])
        for tag, title in [('opens', 'Direct'), ('mayOpen', 'Possible')]:
            refs = [f'{file}:{line}' for file, line in item['tests'][tag]]
            lines.extend([title + ' · ' + (', '.join(refs) or 'none'), ''])
        if item['continues']:
            lines.extend(['Reply · ' + stories['jobs'][item['continues']]['address'], ''])
    return '\n'.join(lines)


def run(folder, check):
    source = [folder / name for name in ['jobs.json', 'code.json']]
    jobs, code = map(read, source)
    table = build(jobs, code)
    out = {'links.json': json.dumps(table, separators=(',', ':')) + '\n',
           'links.md': render(table, jobs)}
    size = sum(f.stat().st_size for f in source) + sum(len(s.encode()) for s in out.values())
    require(size < LIMIT, 'Combined map too large')
    for name, value in out.items():
        path = folder / name
        if check:
            require(path.is_file() and path.read_bytes() == value.encode(), 'Stale ' + name)
        else:
            path.write_bytes(value.encode())
    print(table['direct'], 'of', table['total'], 'direct,', size, 'bytes')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    run(args.folder, args.check)
