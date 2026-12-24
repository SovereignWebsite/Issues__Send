"""Test lossless graph packing and complete installed source maps locally."""
import argparse
import importlib.util
import json
import subprocess
import sys
import tempfile
from pathlib import Path
from html.parser import HTMLParser


def test(site):
    site = site.resolve()
    scripts = site/'tools/review'
    sys.path.insert(0, str(scripts))
    spec = importlib.util.spec_from_file_location('admin_map', scripts/'admin-map.py')
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    with tempfile.TemporaryDirectory() as temporary:
        scratch = Path(temporary)
        # All strings and data here are fictional, not product secrets.
        fixture = {'same': ['same', 'other', True, None, -1, -2.5, 0, 1],
                   'nested': {'same': 'same', 'other': ['other', {'__proto__': 'made up'}]},
                   'array': [[], {}, [0, 1, 2]], 'unicode': 'Café'}
        path = scratch/'sample.mjs'
        path.write_bytes(mod.graph_module(fixture))
        def from_module(path):
            script = 'import(process.argv[1]).then(x=>process.stdout.write(JSON.stringify(x.default)))'
            return json.loads(subprocess.check_output(['node','--input-type=module','-e',script,path.as_uri()]))
        assert from_module(path) == fixture
        assert mod.graph_module(fixture) == mod.graph_module(fixture)
        raw = scratch/'raw.json'
        subprocess.run(['node',str(scripts/'signals-data.mjs'),str(site),str(raw)],check=True,cwd=site)
        data = json.loads(raw.read_text())
        jobs = mod.story_map(site, json.loads((scripts/'intent.json').read_text()))
        expected = {'jobs': jobs, 'code': data['code'], 'links': mod.join_maps(jobs, data['code'])}
        actual = from_module(site/'website/static/admin/review/graph.mjs')
        assert actual == expected, 'Decoded graph lost or changed source evidence'
        outputs = mod.outputs(jobs, data['code'], data['signals'])
        assert sum(map(len, outputs.values())) < mod.LIMIT
        for out, body in outputs.items():
            assert (site/out).read_bytes() == body, 'Installed output differs: '+out
        try:
            original = mod.LIMIT
            mod.LIMIT = 1
            try:
                mod.outputs(jobs, data['code'], data['signals'])
            except ValueError as exc:
                assert 'exceeds' in str(exc)
            else:
                raise AssertionError('Budget is not enforced')
        finally:
            mod.LIMIT = original
        class References(HTMLParser):
            def __init__(self):
                super().__init__()
                self.refs = []
            def handle_starttag(self, tag, attrs):
                attrs = dict(attrs)
                for key in ('src', 'href'):
                    if attrs.get(key) in ('/admin/review/graph.mjs', '/admin/review/graph.txt',
                                          '/assets/admin-review.js', '/assets/review-signals.css'):
                        self.refs.append((tag, key, attrs[key]))
        found = {}
        for page in (site/'www').rglob('*.html'):
            refs = References()
            refs.feed(page.read_text(encoding='utf-8'))
            if refs.refs:
                found[str(page.relative_to(site/'www'))] = refs.refs
        assert set(found) == {'admin/review/index.html', 'admin/review-signals/index.html'}
        assert found['admin/review-signals/index.html'] == [('link', 'href', '/assets/review-signals.css')]
        print('Lossless complete graph, deterministic output, strict byte cap:',
              len(actual['code']['functions']), 'function entries,',
              len(actual['code']['modules']), 'modules,', sum(map(len, outputs.values())), 'bytes')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--site', required=True, type=Path)
    test(parser.parse_args().site)
