"""Run from the project root with python3 tools/test_brand.py."""
import json, re, shutil, tempfile, unittest
from pathlib import Path
from html import escape
from brand_pages import build, pages, ROOT, COLOURS

def check_templates(root):
    src=root/'examples'
    sheet=(src/'page.css').read_text(encoding='utf8')
    template=(src/'page.html').read_text(encoding='utf8')
    for file in src.glob('*/settings.json'):
        cfg=json.loads(file.read_text(encoding='utf8'))
        for key in ('name','legal','site','email','logo',*COLOURS):
            value=cfg[key]
            if (re.search(r'>\s*'+re.escape(value)+r'\s*<',template) if key=='logo' else any(token in template+sheet for token in (value,escape(value)))):
                raise AssertionError(f'{key} belongs in settings only')
        if set(x.name for x in file.parent.iterdir())!={'settings.json'}:
            raise AssertionError('Keep only settings.json in each brand folder')

class Examples(unittest.TestCase):
    def setUp(self):
        work=tempfile.TemporaryDirectory()
        self.addCleanup(work.cleanup)
        self.root=Path(work.name)
        self.src=self.root/'examples'
        shutil.copytree(ROOT/'examples',self.src)

    def test_clone(self):
        clone=self.src/'pippin'
        shutil.copytree(self.src/'ternfold',clone)
        data=dict(name='Pippin & Loom',legal='Pippin & Loom Ltd',site='pippin.example',
                  email='studio@pippin.example',logo='PL',ink='#2b2045',accent='#673796',
                  paper='#fffaf4',tint='#f1dedf',heading='Your pattern is ready',
                  intro='Check the title before the first run.',file='Orchard.pdf',
                  cover='Orchard',edition='Garden series  /  03')
        (clone/'settings.json').write_text(json.dumps(data),encoding='utf8')
        check_templates(self.root)
        out=self.root/'somewhere'/'nested'
        build(out,self.root)
        folder=out/'examples'/'pippin'
        html=(folder/'index.html').read_text(encoding='utf8')
        css=(folder/'page.css').read_text(encoding='utf8')
        for k,v in data.items():
            self.assertIn(escape(v),css if k in COLOURS else html)
        self.assertNotIn('Ternfold',html)
        self.assertIn('href="page.css"',html)
        self.assertIn('Pippin & Loom',(folder/'index.md').read_text(encoding='utf8'))
        self.assertTrue((out/'examples'/'ternfold'/'index.html').is_file())

    def test_hard_coding(self):
        check_templates(self.root)
        for name,text in [('page.html','Ternfold Press'),('page.css','#a63521')]:
            file=self.src/name
            original=file.read_text(encoding='utf8')
            file.write_text(original+text,encoding='utf8')
            with self.assertRaises(AssertionError):
                check_templates(self.root)
            file.write_text(original,encoding='utf8')

    def test_reject_bad_settings(self):
        f=self.src/'ternfold'/'settings.json'
        data=json.loads(f.read_text(encoding='utf8'))
        for k,v in [('name',''),('email','invalid'),('paper','pink'),('logo','ABCD')]:
            f.write_text(json.dumps({**data,k:v}),encoding='utf8')
            with self.assertRaises(ValueError):
                list(pages(self.root))

if __name__=='__main__':
    unittest.main()
