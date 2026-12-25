"""Exercise installation in a temporary copy, including refusal before any writes."""
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from apply import SOURCE, TARGETS, OLD, NEW, install


def snapshot(root):
    return {p.relative_to(root).as_posix(): p.read_bytes() for p in root.rglob('*') if p.is_file()}


def refused(root):
    before = snapshot(root)
    try:
        install(root)
    except ValueError:
        assert before == snapshot(root)
    else:
        raise AssertionError('Unexpected installation')


with TemporaryDirectory() as tmp:
    root = Path(tmp)
    site = Path(sys.argv[1])
    tests = root / 'tests'
    tests.mkdir()
    (root / 'tools').mkdir()
    pin = root / 'tools/api.json'
    pin.write_bytes((site / 'tools/api.json').read_bytes())
    for name in TARGETS:
        (tests / name).write_bytes((site / 'tests' / name).read_bytes())

    extra = tests / 'other.mjs'
    extra.write_bytes(OLD)
    refused(root)
    extra.unlink()
    target = tests / 'browser.mjs'
    original = target.read_bytes()
    target.write_bytes(original.replace(OLD, NEW))
    refused(root)
    target.write_bytes(original)
    release = pin.read_bytes()
    pin.write_text('{"release":"unverified"}')
    refused(root)
    pin.write_bytes(release)

    expected = snapshot(root)
    for name in TARGETS:
        key = 'tests/' + name
        expected[key] = expected[key].replace(OLD, NEW)
    for name in ('as-server.mjs', 'send.mjs'):
        expected['tests/send-simulation/' + name] = (SOURCE / name).read_bytes()
    install(root)
    assert snapshot(root) == expected
    refused(root)
    print('Four imports, two modules and four refusal cases passed')
