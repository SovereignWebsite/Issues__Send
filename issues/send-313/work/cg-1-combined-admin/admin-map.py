"""Build the accepted task 4 and 5 Admin views together from one parser run."""
import argparse
import collections
import json
import subprocess
import tempfile
from pathlib import Path

from join import build as join_maps
from map import build as story_map
from signals import render as render_signals, PAGE as SIGNALS_PAGE, MAX_BYTES

HERE = Path(__file__).resolve().parent
SITE = HERE.parents[1]
LIMIT = 300_000
# A compact, lossless string table. JSON numbers below zero stand for table
# entries; arrays tagged 0 are objects, 1 are lists, 2 are literal negatives.
# This is ordinary textual JSON; no binary compression or embedded artwork.
DECODER = '''const unpack = x => {
    if (typeof x === 'number' && x < 0) return strings[-x - 1];
    if (!Array.isArray(x)) return x;
    if (x[0] === 2) return x[1];
    if (x[0] === 1) return x.slice(1).map(unpack);
    if (x[0] !== 0 || x.length % 2 !== 1) throw Error('Invalid graph');
    const entries = [];
    for (let i = 1; i < x.length; i += 2) entries.push([unpack(x[i]), unpack(x[i + 1])]);
    return Object.fromEntries(entries);
};
export default unpack(packed);
'''


def compact(value):
    counts = collections.Counter()

    def count(item):
        if isinstance(item, str):
            counts[item] += 1
        elif isinstance(item, dict):
            for key, child in item.items():
                count(key)
                count(child)
        elif isinstance(item, list):
            for child in item:
                count(child)

    count(value)
    strings = sorted((s for s, n in counts.items() if n >= 2),
                     key=lambda s: (-counts[s], s))
    index = {s: i for i, s in enumerate(strings)}

    def encode(item):
        if isinstance(item, str):
            return -index[item]-1 if item in index else item
        if isinstance(item, dict):
            return [0, *[x for k, v in item.items() for x in (encode(k), encode(v))]]
        if isinstance(item, list):
            return [1, *(encode(v) for v in item)]
        if isinstance(item, (int, float)) and not isinstance(item, bool) and item < 0:
            return [2, item]
        return item

    return strings, encode(value)


def graph_module(data):
    strings, packed = compact(data)
    return ('const [strings, packed] = ' +
            json.dumps([strings, packed], ensure_ascii=True, separators=(',', ':')) +
            ';\n'+DECODER).encode()


def graph_text(jobs, code, links):
    text = [f"Send connected review · {code['version']}", '', jobs['review'],
            f"{links['direct']} of {links['total']} use cases have a direct test visit.",
            'A visit does not prove that a rule or handover works. Possible visits do not count.',
            'The module connections are static imports, possible later imports and named uses.',
            'Source paths and lines refer to this built version. The dev branch may move.', '',
            'Code signals: /admin/review-signals/ (inspection prompts, not verdicts).', '']
    for key, story in jobs['jobs'].items():
        row = links['stories'][key]
        text.extend([story['name'], story['story'], 'Page: '+story['address'],
                     'Parts: '+', '.join(row['parts']), 'Entry: '+', '.join(row['entry']),
                     'Rules (proposed): '+'; '.join(story['rules'].values()),
                     'Direct visits: '+(', '.join(f'{p}:{n}' for p, n in row['tests']['opens']) or 'none'),
                     'Possible visits: '+(', '.join(f'{p}:{n}' for p, n in row['tests']['mayOpen']) or 'none'), ''])
    groups = collections.Counter(name.rsplit('/',1)[0] for name in code['modules'])
    text.extend(['Architecture (by actual source directory, not approved boundaries)'])
    text.extend(f'{name}: {n} modules' for name, n in sorted(groups.items()))
    text.extend(['', f"Parser observations it could not follow: {len(code['notFollowed'])}.",
                 'Complete data: graph.mjs, a lossless indexed JSON object exported by the module.',
                 'An agent can import that local module and read its default export (jobs, code, links).', ''])
    return '\n'.join(text).encode()


def outputs(jobs, code, signals):
    # Use the accepted join in memory. It used to write a separate raw copy
    # which exceeded the release budget before the compact map was made.
    links = join_maps(jobs, code)
    data = dict(jobs=jobs, code=code, links=links)
    graph = graph_module(data)
    text = graph_text(jobs, code, links)
    queue = render_signals(code, jobs, signals).encode()
    if len(queue) >= MAX_BYTES:
        raise ValueError('Inspection queue exceeds its own size limit')
    total = len(graph)+len(text)+len(queue)
    if total >= LIMIT:
        raise ValueError(f'Admin review data {total} bytes exceeds {LIMIT}; reduce before publishing')
    return {'website/static/admin/review/graph.mjs': graph,
            'website/static/admin/review/graph.txt': text,
            str(SIGNALS_PAGE): queue}


def run(site, check):
    site = site.resolve()
    with tempfile.TemporaryDirectory() as tmp:
        path = Path(tmp)/'signals.json'
        subprocess.run(['node', str(HERE/'signals-data.mjs'), str(site), str(path)], cwd=site, check=True)
        raw = json.loads(path.read_text())
        jobs = story_map(site, json.loads((HERE/'intent.json').read_text()))
        result = outputs(jobs, raw['code'], raw['signals'])
    for name, body in result.items():
        target = site/name
        if check:
            if not target.is_file() or target.read_bytes() != body:
                raise SystemExit('Stale Admin review: '+name+'. Regenerate, then rebuild.')
        else:
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(body)
    print('Admin review:', sum(map(len, result.values())), 'bytes (graph, text and signals)')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--site', type=Path, default=SITE)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    run(args.site, args.check)
