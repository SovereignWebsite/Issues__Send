"""Add the visual guide locally, reusing the current site styles; no deployment."""
import argparse
import json
from pathlib import Path

HERE=Path(__file__).resolve().parent
COPIES={
    'guide.html':'tools/design-guide.html',
    'design-guide.py':'tools/design-guide.py',
    'design-guide.css':'website/assets/design-guide.css',
    'design-guide.js':'website/assets/design-guide.js',
}
ANCHOR="        self.run_step('python3 tools/build.py --check', [sys.executable, 'tools/build.py', '--check'])\n"
STEP="        self.run_step('Visual guide is current', [sys.executable, 'tools/design-guide.py', '--check'])\n"


def install(site):
    changes={}
    for src,dst in COPIES.items():
        dest=site/dst
        raw=(HERE/src).read_bytes()
        if dest.exists() and dest.read_bytes()!=raw:
            raise SystemExit('Different guide file already present: '+str(dest))
        changes[dest]=raw
    admin=site/'website/data/admin.json'
    data=json.loads(admin.read_text())
    link={'title':'Visual guide','href':'/admin/visual-guide/','note':'Current colours, type, controls and wording for mock-ups.'}
    if not any(l['href']==link['href'] for s in data['sections'] for l in s['links']):
        work=next(s for s in data['sections'] if s['title']=='The work')
        work['links'].insert(0,link)
    changes[admin]=(json.dumps(data,ensure_ascii=False,indent=2)+'\n').encode()
    gate=site/'tools/check.py'
    contents=gate.read_text()
    if STEP not in contents:
        if contents.count(ANCHOR)!=1:
            raise SystemExit('Build gate changed; review before installing')
        contents=contents.replace(ANCHOR,ANCHOR+STEP)
    changes[gate]=contents.encode()
    # Use the same day accent for the filled shipped badge, in both page looks.
    theme=site/'website/assets/themes.css'
    css=theme.read_text()
    old='--sg-status-shipped:          #0F8E86;'
    new='--sg-status-shipped:          #0B7570;'
    if css.count(old)==1 and new not in css:
        css=css.replace(old,new)
    elif css.count(new)!=1 or old in css:
        raise SystemExit('Day status token changed; review before installing')
    changes[theme]=css.encode()
    for dest,raw in changes.items():
        dest.parent.mkdir(parents=True,exist_ok=True)
        dest.write_bytes(raw)
    print('Installed source. Generate, build and check the local site.')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('site',type=Path)
    install(parser.parse_args().site)
