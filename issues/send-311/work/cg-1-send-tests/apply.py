"""Switch the website's four Node test entry points to the shared Send simulation."""
from pathlib import Path
import json
import sys

SOURCE = Path(__file__).resolve().parent.parent / 'cl-2'
TARGETS = {'browser.mjs', 'test_app.mjs', 'test_lock.mjs', 'test_policy.mjs'}
OLD = b"await import(path.join(RELEASE, 'tests/server.mjs'))"
NEW = b"await import('./send-simulation/as-server.mjs')"


def install(root):
    tests = root / 'tests'
    dest = tests / 'send-simulation'
    if json.loads((root / 'tools/api.json').read_text())['release'] != 'v0.1.3':
        raise ValueError('Check the API test contract for the new release first')
    if tests.is_symlink() or dest.exists() or dest.is_symlink():
        raise ValueError('Use a fresh website checkout')
    changes = {}
    for path in tests.rglob('*.mjs'):
        data = path.read_bytes()
        if b'tests/server.mjs' not in data:
            continue
        if (path.is_symlink() or path.relative_to(tests).as_posix() not in TARGETS
                or data.count(OLD) != 1 or data.count(b'tests/server.mjs') != 1):
            raise ValueError('Review the changed server import in ' + path.name)
        changes[path] = data
    if {p.name for p in changes} != TARGETS:
        raise ValueError('Expected all four website test imports')
    modules = {name: (SOURCE / name).read_bytes() for name in ('send.mjs', 'as-server.mjs')}
    dest.mkdir()
    for name, data in modules.items():
        (dest / name).write_bytes(data)
    for path, data in changes.items():
        path.write_bytes(data.replace(OLD, NEW))
    print('Installed Send simulation in tests only. Four imports changed.')


if __name__ == '__main__':
    install(Path(sys.argv[1]).resolve())
