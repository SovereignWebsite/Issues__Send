#!/usr/bin/env python3
"""Tests for check_pages.py. Run: python3 test_check_pages.py   They use a small made-up site, and no network."""
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
PAGE = json.loads((HERE / 'page.example.json').read_text(encoding='utf-8'))
FLOW = json.loads((HERE / 'flow.example.json').read_text(encoding='utf-8'))


class Tests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.page, self.flow = json.loads(json.dumps(PAGE)), json.loads(json.dumps(FLOW))
        for path in ['/'] + [g['to'] for g in PAGE['goes_to']]:
            self.add_page(path)
        users = {'types': [{'id': i} for i in ('just-send-it', 'checks-everything', 'big-and-shared', 'one-password', 'did-not-choose-us')],
                 'modes': [{'id': 'this-tab'}]}
        (self.root / 'users.json').write_text(json.dumps(users))

    def add_page(self, path):
        d = self.root / 'www' / path.strip('/')
        d.mkdir(parents=True, exist_ok=True)
        (d / 'index.html').write_text('x')

    def check(self, *more):
        for name, data in (('home/page.json', self.page), ('share-a-secret/flow.json', self.flow)):
            f = self.root / 'files' / name
            f.parent.mkdir(parents=True, exist_ok=True)
            f.write_text(json.dumps(data))
        return self.run_it(*more)

    def run_it(self, *more):
        r = subprocess.run([sys.executable, str(HERE / 'check_pages.py'), str(self.root / 'files'), '--users', str(self.root / 'users.json'),
                            '--site', str(self.root / 'www'), *more], capture_output=True, text=True)
        self.assertEqual(r.stderr, '')
        return r.returncode, r.stdout

    def fails(self, text, *more):
        code, out = self.check(*more)
        self.assertEqual(code, 1, out)
        self.assertIn(text, out)

    def test_good(self):
        code, out = self.check()
        self.assertEqual(code, 0, out)
        self.assertIn('to do: /open/ has no page file', out)

    def test_every_page(self):
        self.fails('/open/: this page has no page file', '--every-page')

    def test_missing_field(self):
        del self.page['why']
        self.fails('home/page.json: missing field "why"')

    def test_missing_story_field(self):
        del self.flow['stories'][1]['i_feel']
        self.fails('share-a-secret/flow.json, stories 2: missing field "i_feel"')

    def test_empty_and_misspelt(self):
        self.page['stories'][0]['so_that'] = ' '
        self.page['come_from'] = ['x']
        self.fails('"so_that" should be a text, and not empty')
        self.fails('unknown field "come_from"')

    def test_wrong_shapes_do_not_crash(self):
        self.page.update(stories='x', goes_to=[1], why=[{}], path=['/'])
        self.flow.update(steps={}, new_pages=3, other_ways=[None], id=7)
        self.fails('"stories" should be a list')

    def test_unknown_user_type(self):
        self.page['stories'][0]['as_a'] = 'somebody'
        self.flow['steps'][0]['who'] = 'nobody'
        self.fails('home/page.json, stories 1: unknown user type "somebody"')
        self.fails('flow.json, steps 1: unknown user type "nobody"')

    def test_unknown_page(self):
        self.page['path'] = '/nowhere/'
        self.page['goes_to'][0]['to'] = '/gone/'
        self.fails('unknown page "/nowhere/"')
        self.fails('goes_to 1: unknown page "/gone/"')

    def test_step_that_no_page_covers(self):
        del self.flow['new_pages']
        self.fails('steps 1: no page covers this step: "/secret/"')
        self.fails('other_ways 2, steps 1: no page covers this step')

    def test_step_needs_one_place(self):
        del self.flow['steps'][0]['page']
        self.fails('steps 1: needs "page"')

    def test_new_page_was_built(self):
        self.add_page('/secret/')
        self.fails('take it out of new_pages')

    def test_unknown_mode_and_missing_mockup(self):
        self.flow['mode'] = 'x'
        self.flow['steps'][0]['mockup'] = 'mockups/1.html'
        self.fails('unknown mode "x"')
        self.fails('the mock-up "mockups/1.html" is not there')

    def test_same_story_id_twice(self):
        self.flow['stories'][0]['id'] = 'send-one-file'
        self.fails('story id "send-one-file" is already used in home/page.json')

    def test_broken_json_and_empty_folder(self):
        (self.root / 'files').mkdir()
        code, out = self.run_it()
        self.assertEqual(code, 1)
        self.assertIn('no page file or flow file found', out)
        (self.root / 'files' / 'page.json').write_text('{')
        code, out = self.run_it()
        self.assertEqual(code, 1)
        self.assertIn('cannot be read as JSON', out)

    def test_not_a_site(self):
        (self.root / 'www' / 'index.html').unlink()
        code, out = self.check()
        self.assertEqual(code, 2, out)


if __name__ == '__main__':
    unittest.main()
