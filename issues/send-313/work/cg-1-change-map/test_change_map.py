"""Simulated fixtures only. No keys, service calls or real user data."""
import json
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import change_map as cm


def fixture(version='v0.0.1', old='website/assets/old.mjs'):
    a, b = '/use-cases/a/', '/use-cases/b/'
    modules = {
        'website/assets/a.mjs': {'imports': [old]},
        old: {'later': ['website/assets/a.mjs']},  # cycle
        'website/assets/b.mjs': {},
        'website/assets/nav.mjs': {},
    }
    pages = {route: {'file': 'website/pages'+route+'index.html',
                     'parts': ['shared'], 'modules': ['website/assets/'+name+'.mjs',
                                                     'website/assets/nav.mjs']}
             for route, name in [(a, 'a'), (b, 'b')]}
    code = {'schema': 'send-code-map/v1', 'version': version,
            'pages': pages, 'parts': {'shared': {'file': 'website/parts/shared.html'}},
            'modules': modules, 'functions': {
                'tests/jobs.mjs#testA': {'kind': 'case', 'at': 10, 'opens': [a], 'mayOpen': [b]},
                'tests/b.mjs#testB': {'kind': 'case', 'at': 20, 'opens': [b]},
                'tests/helper.mjs#notATest': {'at': 3, 'opens': [a]}}}
    jobs = {'schema': 'send-story-review/v1', 'version': version,
            'jobs': {name: {'name': 'Simulated '+name, 'address': route,
                            'parts': {'shared': 'shared part'}, 'rules': {'rule': 'proposal'},
                            'modules': ['/assets/'+name+'.mjs']}
                     for route, name in [(a, 'a'), (b, 'b')]}}
    return code, jobs


def change(status, before=None, after=None):
    return {'status': status, 'before': before, 'after': after}


def make_report(changes, before=None, after=None):
    bc, bj = before or fixture()
    ac, aj = after or fixture()
    return cm.build(bc, bj, ac, aj, changes, '1'*40, '2'*40)


class ImpactTests(unittest.TestCase):
    def test_reachability_and_cycle(self):
        p = 'website/assets/old.mjs'
        result = make_report([change('M', p, p)])
        a, b = result['jobs']['a'], result['jobs']['b']
        self.assertEqual(a['classification'], 'mapped change')
        self.assertEqual(b['classification'], 'no mapped change')
        self.assertEqual(a['evidence'][0]['via'], ['website/assets/a.mjs', p])
        self.assertEqual(len(a['evidence']), 2)
        self.assertEqual(result['unmapped'], 0)

    def test_shared_page_navigation_and_part(self):
        for p in ['website/assets/nav.mjs', 'website/parts/shared.html']:
            result = make_report([change('M', p, p)])
            self.assertTrue(all(j['classification'] == 'mapped change' for j in result['jobs'].values()))
        p = 'website/pages/use-cases/a/index.html'
        self.assertEqual(make_report([change('M', p, p)])['jobs']['b']['classification'], 'no mapped change')

    def test_rename_and_deletion_keep_old_connection(self):
        old, new = 'website/assets/old.mjs', 'website/assets/new.mjs'
        result = make_report([change('R100', old, new)], after=fixture(old=new))
        evidence = result['jobs']['a']['evidence']
        self.assertEqual({(e['side'], e['path']) for e in evidence}, {('before', old), ('after', new)})
        deleted = make_report([change('D', old)], after=fixture(old=new))
        self.assertEqual(deleted['jobs']['a']['classification'], 'mapped change')
        self.assertEqual([e['side'] for e in deleted['jobs']['a']['evidence']], ['before'])

    def test_test_only_not_runtime_coverage(self):
        p = 'tests/jobs.mjs'
        result = make_report([change('M', p, p)])
        self.assertEqual(result['jobs']['a']['classification'], 'test link only')
        self.assertEqual(result['jobs']['b']['classification'], 'test link only')
        self.assertEqual(result['jobs']['a']['beforeTests']['direct'], [{'file': p, 'line': 10}])
        self.assertEqual(result['jobs']['b']['beforeTests']['possible'], [{'file': p, 'line': 10}])
        self.assertIn('Neither proves the job', cm.render(result))

    def test_unmapped_and_shared_are_not_clean(self):
        p, q = 'website/assets/new.css', 'website/data/use-cases.json'
        result = make_report([change('A', after=p), change('M', q, q)])
        self.assertEqual(result['unmapped'], 1)
        self.assertTrue(all(j['classification'] == 'shared input: review' for j in result['jobs'].values()))
        self.assertIn(p, cm.render(result))
        self.assertIn('unmapped', cm.render(result).lower())

    def test_determinism_and_bad_input(self):
        p, q = 'website/assets/old.mjs', 'website/assets/new.css'
        changes = [change('M', p, p), change('A', after=q)]
        self.assertEqual(cm.dump(make_report(changes)), cm.dump(make_report(changes[::-1])))
        code, jobs = fixture()
        jobs['version'] = 'v0.0.2'
        with self.assertRaisesRegex(ValueError, 'Different releases'):
            make_report([], after=(code, jobs))

    def test_missing_module_fails(self):
        code, jobs = fixture()
        del code['modules']['website/assets/old.mjs']
        with self.assertRaisesRegex(ValueError, 'Missing module'):
            make_report([], after=(code, jobs))


class GitTests(unittest.TestCase):
    def git(self, *args):
        return subprocess.check_output(['git', '-C', str(self.repo), *args]).decode().strip()

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        self.repo = self.root/'repo'
        self.repo.mkdir()
        self.git('init', '-q', '-b', 'dev')
        self.git('config', 'user.name', 'Simulation')
        self.git('config', 'user.email', 'simulation@example.invalid')
        self.old = 'website/assets/old.mjs'
        self.new = 'website/assets/new.mjs'
        (self.repo/self.old).parent.mkdir(parents=True)
        (self.repo/self.old).write_text('export const madeUp = 1;\n')
        self.git('add', '.')
        self.git('commit', '-qm', 'simulated base')
        self.b = self.git('rev-parse', 'HEAD')
        self.git('mv', self.old, self.new)
        self.git('commit', '-qm', 'simulated rename')
        self.h = self.git('rev-parse', 'HEAD')

    def tearDown(self):
        self.tmp.cleanup()

    def snap(self, name, sha, maps):
        folder = self.root/name
        folder.mkdir()
        sums = {}
        for n, m in zip(('code.json', 'jobs.json'), maps):
            b = cm.dump(m).encode()
            (folder/n).write_bytes(b)
            sums[n] = cm.digest(b)
        (folder/'snapshot.json').write_text(cm.dump({'commit': sha, 'sha256': sums, 'mapper': {'fixture': 'made up'}}))
        return folder

    def test_compare_and_stale(self):
        before = self.snap('before', self.b, fixture())
        after = self.snap('after', self.h, fixture(old=self.new))
        output = self.root/'report'
        report = cm.compare(self.repo, before, after, output)
        self.assertEqual(report['changes'][0]['status'], 'R100')
        self.assertLess(sum(x.stat().st_size for x in output.iterdir()), cm.LIMIT)
        self.assertEqual(cm.compare(self.repo, before, after, output, True), report)
        self.assertIn('/blob/'+self.b+'/', (output/'change.md').read_text())
        metadata=cm.read(after/'snapshot.json')
        meta_path=after/'snapshot.json'
        meta_path.write_text(cm.dump(dict(metadata, mapper={'fixture':'other'})))
        with self.assertRaisesRegex(ValueError, 'same mapper'):
            cm.compare(self.repo, before, after, output)
        meta_path.write_text(cm.dump(metadata))
        (output/'change.md').write_text('stale')
        with self.assertRaisesRegex(ValueError, 'Stale'):
            cm.compare(self.repo, before, after, output, True)
        with patch.object(cm, 'LIMIT', 1):
            with self.assertRaisesRegex(ValueError, '300 KB'):
                cm.compare(self.repo, before, after, output)
        (after/'jobs.json').write_text('{}')
        with self.assertRaisesRegex(ValueError, 'Stale snapshot'):
            cm.compare(self.repo, before, after, output)

    def test_clean_and_merge_base(self):
        self.assertEqual(cm.checked_commit(self.repo), self.h)
        (self.repo/self.new).write_text('modified')
        with self.assertRaisesRegex(ValueError, 'clean'):
            cm.checked_commit(self.repo)
        self.git('restore', self.new)
        (self.repo/'website/assets/untracked.mjs').write_text('made up')
        with self.assertRaisesRegex(ValueError, 'clean'):
            cm.checked_commit(self.repo)
        with self.assertRaisesRegex(ValueError, 'merge base'):
            cm.changed_paths(self.repo, self.h, self.b)


if __name__ == '__main__':
    unittest.main()
