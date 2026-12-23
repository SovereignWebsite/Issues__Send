"""Build the portable examples from one settings file per folder."""
import json, re, sys
from html import escape
from pathlib import Path
from string import Template

ROOT = Path(__file__).resolve().parents[1]
FIELDS = set('name legal site email logo heading intro file cover edition ink paper accent tint'.split())
COLOURS = {'ink','paper','accent','tint'}

def pages(root=ROOT, version='Preview'):
    source = root / 'examples'
    template = (source/'page.html').read_text(encoding='utf8')
    css = (source/'page.css').read_text(encoding='utf8')
    for folder in sorted(source.glob('*/settings.json')):
        slug = folder.parent.name
        if not re.fullmatch('[a-z0-9]+(-[a-z0-9]+)*',slug):
            raise ValueError('Use a lower-case folder name with optional hyphens')
        cfg = json.loads(folder.read_text(encoding='utf8'))
        if set(cfg)!=FIELDS or not all(isinstance(v,str) and v.strip() and '\n' not in v for v in cfg.values()):
            raise ValueError('Check settings fields in '+slug)
        if any(not re.fullmatch('#[0-9a-fA-F]{6}',cfg[k]) for k in COLOURS):
            raise ValueError('Use six hex digits for each colour')
        if not re.fullmatch(r'[a-z0-9-]+\.example',cfg['site']) or not re.fullmatch(r'[a-z0-9._-]+@'+re.escape(cfg['site']),cfg['email']):
            raise ValueError('Use fictional .example addresses')
        if not re.fullmatch('[A-Z]{1,3}',cfg['logo']):
            raise ValueError('Use one to three initials for the logo')
        html = Template(template).substitute({k:escape(v) for k,v in cfg.items()},version=escape(version))
        style = Template(css).substitute({k:cfg[k] for k in COLOURS})
        path = 'examples/'+slug+'/'
        twin = ('# {heading}\n\nFictional company · {name}\n\n{intro}\n\n'
                'Example only. No transfer or download.\n\n'
                '- File · {file}\n- Cover · {cover} · {edition}\n'
                '- From · {legal}\n- {site} · {email}\n').format(**cfg)
        yield dict(kind='html',meta={'index':'no'},example=True,body=html,src=folder,
                   title=cfg['name'],description='Fictional company and sample delivery',
                   url='/'+path,out=path+'index.html',twin=path+'index.md',
                   twin_md=twin,files={path+'page.css':style})

def build(out,root=ROOT):
    for page in pages(root):
        for name,data in {page['out']:page['body'],page['twin']:page['twin_md'],**page['files']}.items():
            target=out/name
            target.parent.mkdir(parents=True,exist_ok=True)
            target.write_text(data,encoding='utf8')
        print(out/page['out'])

if __name__=='__main__':
    build(Path(sys.argv[1]) if len(sys.argv)>1 else ROOT/'preview')
