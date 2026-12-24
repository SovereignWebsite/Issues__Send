"""Optional end-to-end simulation with the real accepted mapper scripts."""
import argparse
import json
import subprocess
import tempfile
from pathlib import Path
import change_map as cm

def exercise(root, tools):
    repo=root/'repo'
    repo.mkdir()
    intent=cm.read(tools/'intent.json')
    def git(*args):
     return subprocess.check_output(['git','-C',str(repo),*args]).decode().strip()
    def put(rel,value):
     p=repo/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(value,encoding='utf-8')
    cases=[]
    for key,case in intent['cases'].items():
     address='/use-cases/'+key+'/'
     entry='/assets/'+key+'.mjs'
     head=''.join('<!-- part: '+part+' -->\n' for part in case['parts'])
     if case.get('continues'): head+='<div data-link="/use-cases/'+case['continues']+'/"></div>'
     text=head+'\n<script type="module" src="'+entry+'"></script>\n'
     put('website/pages'+address+'index.html',text);put('www'+address+'index.html',text)
     put('website'+entry,'export function sample(){ return 1 }\n')
     cases.append({'id':key,'name':'Simulated '+key,'entry':['fixture'],'page':{'product':'simulation'}})
    for part in intent['parts']: put('website/parts/'+part+'.html','<p>Simulation</p>\n')
    put('website/data/use-cases.json',json.dumps({'cases':cases}))
    put('website/data/features.json',json.dumps({'sections':[{'features':[{'id':'fixture','status':'trial'}]}]}))
    put('tools/version.json',json.dumps({'version':'v0.0.1'}))
    git('init','-q','-b','dev');git('config','user.name','Simulation');git('config','user.email','simulation@example.invalid');git('add','.');git('commit','-qm','simulation baseline')
    base=git('rev-parse','HEAD')
    put('website/assets/ask-for-a-secret.mjs','export function sample(){ return 2 }\n')
    git('add','.');git('commit','-qm','simulation module change')
    git('worktree','add','--detach',str(root/'before'),base)
    cm.capture(root/'before',tools,root/'maps-before')
    cm.capture(repo,tools,root/'maps-after')
    r=cm.compare(repo,root/'maps-before',root/'maps-after',root/'output')
    assert r['jobs']['ask-for-a-secret']['classification']=='mapped change'
    assert all(r['jobs'][k]['classification']=='no mapped change' for k in r['jobs'] if k!='ask-for-a-secret')
    assert cm.compare(repo,root/'maps-before',root/'maps-after',root/'output',True)==r
    print('Actual mapper + capture + compare + stale check: simulated end-to-end pass')

if __name__ == '__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--tools', required=True, type=Path)
    args=parser.parse_args()
    with tempfile.TemporaryDirectory() as directory:
        exercise(Path(directory), args.tools.resolve())
