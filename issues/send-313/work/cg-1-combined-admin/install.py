"""Install the combined review into a local site tree using accepted task files."""
import argparse
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
COPIES = {
    'cl-2/read-code.mjs': 'tools/review/read-code.mjs',
    'cg-1/map.py': 'tools/review/map.py',
    'cg-1/intent.json': 'tools/review/intent.json',
    'cg-1-join/join.py': 'tools/review/join.py',
    'cg-1-admin/review.html': 'website/pages/admin/review/index.html',
    'cg-1-admin/admin-review.css': 'website/assets/admin-review.css',
    'cg-1-admin/admin-review.js': 'website/assets/admin-review.js',
    'cg-1-signals/signals.py': 'tools/review/signals.py',
    'cg-1-signals/signals-data.mjs': 'tools/review/signals-data.mjs',
    'cg-1-signals/review-signals.css': 'website/assets/review-signals.css',
}
GATE_ANCHOR = "        self.run_step('python3 tools/build.py --check', [sys.executable, 'tools/build.py', '--check'])\n"
GATE_STEP = "        self.run_step('Connected review maps are current', [sys.executable, 'tools/review/admin-map.py', '--check'])\n"
OLD_GATE = [
    "        self.run_step('Admin review map is current', [sys.executable, 'tools/review/admin-map.py', '--check'])\n",
    "        self.run_step('Code signals are current', [sys.executable, 'tools/review/signals.py', '--check'])\n",
]
CI_ANCHOR = '      - name: The gate, exactly as it runs locally\n'
CI_STEP = '      - name: Install the pinned review parser\n        run: npm install --no-save --no-audit --no-fund typescript@6.0.3\n'


def install(site, accepted):
    # Preflight everything. No writes if another integration differs.
    changes = {}
    for src, name in COPIES.items():
        dest = site/name
        body = (accepted/src).read_bytes()
        if dest.exists() and dest.read_bytes() != body:
            raise SystemExit('Existing file differs: '+str(dest))
        changes[dest] = body
    combined = site/'tools/review/admin-map.py'
    new = (HERE/'admin-map.py').read_bytes()
    old = (accepted/'cg-1-admin/admin-map.py').read_bytes()
    if combined.exists() and combined.read_bytes() not in (old, new):
        raise SystemExit('Different Admin map already exists')
    changes[combined] = new
    admin = site/'website/data/admin.json'
    data = json.loads(admin.read_text())
    work = next(section for section in data['sections'] if section['title'] == 'The work')
    for item in reversed([
        {'title':'Connected review','href':'/admin/review/','note':'Follow a use case, architecture, function and test.'},
        {'title':'Code signals','href':'/admin/review-signals/','note':'Inspect length, choices, module connections and test visits.'},
    ]):
        if not any(link['href'] == item['href'] for section in data['sections'] for link in section['links']):
            work['links'].insert(0,item)
    changes[admin] = (json.dumps(data, ensure_ascii=False, indent=2)+'\n').encode()
    gate = site/'tools/check.py'
    contents = gate.read_text()
    for line in OLD_GATE:
        contents = contents.replace(line,'')
    if GATE_STEP not in contents:
        if contents.count(GATE_ANCHOR) != 1:
            raise SystemExit('Gate changed; inspect before installing')
        contents = contents.replace(GATE_ANCHOR,GATE_ANCHOR+GATE_STEP)
    changes[gate] = contents.encode()
    ci = site/'.github/workflows/ci.yml'
    contents = ci.read_text()
    if CI_STEP not in contents:
        if contents.count(CI_ANCHOR) != 1:
            raise SystemExit('CI gate changed; inspect before installing')
        contents = contents.replace(CI_ANCHOR, CI_STEP+CI_ANCHOR)
    changes[ci] = contents.encode()
    for dest, body in changes.items():
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(body)
    print('Installed source locally. No deploy. Build, generate review, build and check.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('site', type=Path)
    parser.add_argument('--accepted', type=Path, default=HERE.parent)
    args = parser.parse_args()
    install(args.site, args.accepted)
