"""Install task 4 into a local site checkout, not the live site. Run from the issue folder."""
import argparse
import json
import shutil
from pathlib import Path

HERE = Path(__file__).resolve().parent


def install(site, task1, task2, task3):
    # Refuse to replace already-integrated files. The existing map scripts are copied unchanged.
    copies = {HERE/'review.html':'website/pages/admin/review/index.html',
              HERE/'admin-review.css':'website/assets/admin-review.css',
              HERE/'admin-review.js':'website/assets/admin-review.js',
              HERE/'admin-map.py':'tools/review/admin-map.py',
              task1/'read-code.mjs':'tools/review/read-code.mjs',
              task2/'map.py':'tools/review/map.py',task2/'intent.json':'tools/review/intent.json',
              task3/'join.py':'tools/review/join.py'}
    for src,dst in copies.items():
        target=site/dst
        if not src.is_file() or (target.exists() and target.read_bytes()!=src.read_bytes()):
            raise SystemExit('Source missing or target differs: '+str(src)+' → '+str(target))
    admin=site/'website/data/admin.json'; settings=json.loads(admin.read_text())
    cards=[c for s in settings['sections'] for c in s['links']]
    if not any(c['href']=='/admin/review/' for c in cards):
        section=next(s for s in settings['sections'] if s['title']=='The work')
        section['links'].insert(0,{'title':'Connected review','href':'/admin/review/','note':'Follow a use case, architecture, function and test.'})
        admin.write_text(json.dumps(settings,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    gate=site/'tools/check.py'; contents=gate.read_text(); needle="        self.run_step('python3 tools/build.py --check', [sys.executable, 'tools/build.py', '--check'])\n"
    new="        self.run_step('Admin review map is current', [sys.executable, 'tools/review/admin-map.py', '--check'])\n"
    if new not in contents:
        if contents.count(needle)!=1:raise SystemExit('Gate changed; review the integration before editing.')
        gate.write_text(contents.replace(needle,needle+new),encoding='utf-8')
    for src,dst in copies.items():
        target=site/dst; target.parent.mkdir(parents=True,exist_ok=True); shutil.copyfile(src,target)
    print('Installed source only. Build, regenerate the map, then build again and check.')


if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('site',type=Path);p.add_argument('task1',type=Path);p.add_argument('task2',type=Path);p.add_argument('task3',type=Path);a=p.parse_args();install(a.site,a.task1,a.task2,a.task3)
