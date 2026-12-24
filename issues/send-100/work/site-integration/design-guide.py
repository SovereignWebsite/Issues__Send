"""Generate the local visual guide from the stylesheet paths in the site source."""
import argparse
import html
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
SITE = HERE.parent
PAGE = Path('website/pages/admin/visual-guide/index.html')
BASE = ('themes.css','site.css','product.css')
ACTIVE = ('secret/secret.css','use-cases.css','design-guide.css')
LIMIT = 30_000


def render(site):
    assets = site/'website/assets'
    paths = sorted(p.relative_to(assets).as_posix() for p in assets.rglob('*.css') if p.is_file())
    for name in (*BASE,*ACTIVE):
        if name not in paths:
            raise ValueError('Missing guide stylesheet: '+name)
    def url(name):
        return '/assets/'+html.escape(name, quote=True)
    active = ''.join(f'<link rel="stylesheet" href="{url(name)}">' for name in ACTIVE)
    # Non-matching media keeps alternative and page-specific styles out of the
    # preview cascade without embedding copies of the sheets. CSSOM indexes them.
    index = ''.join(f'<link rel="stylesheet" media="not all" href="{url(name)}">'
                    for name in paths if name not in (*BASE,*ACTIVE))
    source_list = '<ul>'+''.join(f'<li><a href="{url(name)}">{html.escape(name)}</a></li>'
                                  for name in paths)+'</ul>'
    version = json.loads((site/'tools/version.json').read_text())
    stamp = html.escape(version['version']+' · '+version['date'])
    template = (HERE/'design-guide.html').read_text()
    values = {'<!--GUIDE_HEAD-->':active+index,
              '<!--GUIDE_SOURCES-->':source_list,'<!--GUIDE_VERSION-->':stamp}
    for key,value in values.items():
        if template.count(key)!=1:
            raise ValueError('Guide template changed: '+key)
        template = template.replace(key,value)
    content = template.encode('utf-8')
    if len(content)>=LIMIT:
        raise ValueError('Guide page source exceeds 30 KB')
    return content


def run(site, check):
    result = render(site)
    target = site/PAGE
    if check:
        if not target.is_file() or target.read_bytes()!=result:
            raise SystemExit('Visual guide is stale: run tools/design-guide.py, then tools/build.py')
    else:
        target.parent.mkdir(parents=True,exist_ok=True)
        target.write_bytes(result)
    print('Visual guide:',len(result),'bytes')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--site',type=Path,default=SITE)
    parser.add_argument('--check',action='store_true')
    args=parser.parse_args()
    run(args.site.resolve(), args.check)
