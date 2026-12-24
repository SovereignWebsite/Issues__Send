"""Install the signal report after the accepted task 1-3 sources are present."""
import argparse
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
def install(site):
    review = site/'tools/review'
    for name in ('read-code.mjs','map.py','intent.json','join.py'):
        if not (review/name).is_file():
            raise SystemExit('Install accepted task 1-3 sources first: '+name)
    copies = {'signals.py':review/'signals.py','signals-data.mjs':review/'signals-data.mjs',
              'review-signals.css':site/'website/assets/review-signals.css'}
    for name,dest in copies.items():
        if dest.exists() and dest.read_bytes() != (HERE/name).read_bytes():
            raise SystemExit('Existing file differs: '+str(dest))
    admin_file = site/'website/data/admin.json'
    data = json.loads(admin_file.read_text())
    href = '/admin/review-signals/'
    links = [l for section in data['sections'] for l in section['links']]
    if not any(l['href']==href for l in links):
        work = next(section for section in data['sections'] if section['title']=='The work')
        work['links'].insert(0,{'title':'Code signals','href':href,'note':'Inspect length, choices, module connections and test visits.'})
    gate = site/'tools/check.py'
    old = gate.read_text()
    anchor = "        self.run_step('python3 tools/build.py --check', [sys.executable, 'tools/build.py', '--check'])\n"
    step = "        self.run_step('Code signals are current', [sys.executable, 'tools/review/signals.py', '--check'])\n"
    if step not in old and old.count(anchor)!=1:
        raise SystemExit('Gate changed, inspect before installing')
    for name,dest in copies.items():
        dest.parent.mkdir(parents=True,exist_ok=True)
        dest.write_bytes((HERE/name).read_bytes())
    admin_file.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
    if step not in old:
        gate.write_text(old.replace(anchor,anchor+step))
    print('Installed source. Build, generate code signals, build again, then check.')

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('site',type=Path)
    install(p.parse_args().site)
