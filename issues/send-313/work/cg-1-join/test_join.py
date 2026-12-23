"""Tests using a simulated project with no site dependencies."""
import json
from pathlib import Path
import tempfile
import unittest

from join import build, run


class TestJoin(unittest.TestCase):
    def setUp(self):
        self.story = dict(address='/demo/', name='Demo', story='Example', check='Read',
                          parts={'a': 'A'}, modules=['/start.js'], rules={'say': 'Say hello'})
        self.jobs = dict(version='1', schema='send-story-review/v1',
                         review='Proposed', jobs={'demo': self.story})
        self.code = dict(version='1', schema='send-code-map/v1',
                         pages={'/demo/': dict(file='demo', parts=['a'], modules=['website/start.js'])},
                         modules={'website/start.js': dict(imports=['b']), 'b': dict(later=['website/start.js'])},
                         parts={'a': dict(file='a.html')},
                         functions={'test.mjs#example': dict(kind='case', at=3, mayOpen=['/demo/'])})

    def test_possible_visit_does_not_count(self):
        table = build(self.jobs, self.code)
        self.assertEqual(table['direct'], 0)
        self.assertEqual(table['stories']['demo']['modules'], ['b', 'website/start.js'])
        self.assertEqual(table['stories']['demo']['tests']['mayOpen'], [['test.mjs', 3]])
        self.code['functions']['test.mjs#example']['opens'] = ['/demo/']
        table = build(self.jobs, self.code)
        self.assertEqual(table['direct'], 1)
        self.assertFalse(table['stories']['demo']['tests']['mayOpen'])

    def test_missing_edges(self):
        for field, value in [('address', '/wrong/'), ('parts', {'b': 'B'}),
                             ('modules', ['/gone.js']), ('continues', 'absent')]:
            original = self.story.get(field)
            self.story[field] = value
            with self.assertRaises(ValueError):
                build(self.jobs, self.code)
            self.story[field] = original
        del self.code['modules']['b']
        with self.assertRaises(ValueError):
            build(self.jobs, self.code)

    def test_wrong_version(self):
        self.jobs['version'] = '2'
        with self.assertRaises(ValueError):
            build(self.jobs, self.code)

    def test_check_and_size(self):
        with tempfile.TemporaryDirectory() as folder:
            out = Path(folder)
            for file, data in [('jobs.json', self.jobs), ('code.json', self.code)]:
                (out / file).write_text(json.dumps(data))
            run(out, False)
            run(out, True)
            (out / 'links.md').write_text('stale')
            with self.assertRaisesRegex(ValueError, 'Stale'):
                run(out, True)
            self.story['story'] = 'a' * 300000
            (out / 'jobs.json').write_text(json.dumps(self.jobs))
            with self.assertRaisesRegex(ValueError, 'too large'):
                run(out, False)


if __name__ == '__main__':
    unittest.main()
