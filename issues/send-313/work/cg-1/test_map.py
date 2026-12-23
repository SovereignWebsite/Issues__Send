"""Run against the candidate website checkout."""
import sys, unittest
from copy import deepcopy
from pathlib import Path
from map import HERE,build,read,render

ROOT = Path(sys.argv.pop(1))
class MapTest(unittest.TestCase):
    def setUp(self):
        self.intent = read(HERE/'intent.json')

    def test_paths(self):
        data = build(ROOT,self.intent)
        self.assertEqual(4,len(data['jobs']))
        self.assertEqual(data,build(ROOT,self.intent))
        jobs=data['jobs']
        self.assertEqual(jobs['ask-for-a-secret']['continues'],'for-one-person')
        self.assertEqual({'for-one-person','between-agents'},
                         {k for k,v in jobs.items() if 'send' in v['parts']})
        self.assertEqual(render(data),render(build(ROOT,self.intent)))
        self.assertNotIn('data-key=',render(data))

    def test_reject_drift(self):
        for item,field,value in [
                ('send-a-password','rules',['missing']),
                ('between-agents','parts',['agent-steps']),
                ('for-one-person','parts',['key']),
                ('ask-for-a-secret','continues','between-agents')]:
            model=deepcopy(self.intent)
            model['cases'][item][field]=value
            with self.subTest(item=item), self.assertRaises(ValueError):
                build(ROOT,model)

if __name__=='__main__':
    unittest.main()
