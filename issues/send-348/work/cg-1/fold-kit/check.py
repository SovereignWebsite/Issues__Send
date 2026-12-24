"""Check local downloads, SVG assets and portability."""
from html.parser import HTMLParser
from pathlib import Path
from xml.etree import ElementTree as ET
root=Path(__file__).resolve().parent
class Guide(HTMLParser):
    def handle_starttag(self,t,attrs):
        a=dict(attrs)
        if 'id' in a: ids.add(a['id'])
        if 'download' in a: downloads.add(a['href'])
        if t=='img': assert a.get('alt')
        for k in ('href','src'):
            if k in a:
                s=a[k]
                if s.startswith('#'): links.add(s[1:])
                else: assert (root/s).is_file(),s
ids,links,downloads=set(),set(),set()
Guide().feed((root/'index.html').read_text(encoding='utf8'))
assert links<=ids
files=list(root.glob('*.svg'))
assert len(files)==19 and downloads=={f.name for f in files}|{'signature.html'}
for f in files:
    tree=ET.parse(f).getroot()
    assert tree.find('{*}title').text and tree.get('viewBox')
    for node in tree.iter():
        assert node.tag.split('}')[-1] in ('svg','title','path','rect','text','g')
        assert all('href' not in k and 'url(' not in v and 'base64' not in v for k,v in node.attrib.items())
assert sum(f.stat().st_size for f in root.iterdir() if f.is_file())<1000000
print('All 19 SVG sources and 20 download targets pass.')
