"""Simulated evidence tests plus optional browser checks on a local site."""
import argparse
from pathlib import Path
import sys
import unittest
from urllib.parse import urlparse, unquote
import os
import mimetypes

from signals import render

class Signals(unittest.TestCase):
    def setUp(self):
        self.jobs = dict(schema='send-story-review/v1',version='v-test',review='Proposed',jobs={
            'demo':dict(name='Invented task <one>',address='/demo/',parts={'a':'A'},
                        modules=['/start.js'],rules={'rule':'Example'})})
        self.code = dict(schema='send-code-map/v1',version='v-test',
            pages={'/demo/':dict(file='website/pages/demo/index.html',parts=['a'],modules=['website/start.js'])},
            modules={'website/start.js':dict(imports=[],later=[])},parts={'a':dict(file='a.html')},
            functions={'tests/example.mjs#test':dict(kind='case',at=3,mayOpen=['/demo/'])})
        self.ranks = {key:[] for key in ['longest','ways','busy','nobody','byName','onlyTests','notLoaded']}

    def test_possible_not_direct(self):
        page = render(self.code,self.jobs,self.ranks)
        self.assertIn('0 of 1',page)
        self.assertIn('No direct visit',page)
        self.assertIn('tests/example.mjs#L3',page)
        self.assertIn('Invented task &lt;one&gt;',page)
        self.code['functions']['tests/example.mjs#test']['opens'] = ['/demo/']
        page = render(self.code,self.jobs,self.ranks)
        self.assertIn('1 of 1',page)
        self.assertNotIn('No direct visit',page)

    def test_bounded_and_escaped(self):
        self.ranks['nobody'] = [dict(id=f'website/start.js#fn{i:02}',at=i+1) for i in range(12)]
        self.ranks['longest'] = [dict(id='website/start.js#x<y',at=4,lines=55)]
        page = render(self.code,self.jobs,self.ranks)
        self.assertIn('Showing 10 of 12',page)
        self.assertNotIn('fn10',page)
        self.assertIn('55 lines',page)
        self.assertIn('x&lt;y',page)
        self.assertIn('website/start.js#L4',page)

    def test_version_mismatch(self):
        self.code['version']='v-other'
        with self.assertRaises(ValueError):
            render(self.code,self.jobs,self.ranks)

def browser(site, axe, screens):
    from playwright.sync_api import sync_playwright
    site=site.resolve()
    www=site/'www'
    def route(r):
        u=urlparse(r.request.url)
        path=(www/u.path.lstrip('/')).resolve()
        if path.is_dir():path=path/'index.html'
        if u.hostname=='send.sgit.ai' and www in path.parents and path.is_file():
            r.fulfill(body=path.read_bytes(),content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream')
        else:r.abort()
    with sync_playwright() as w:
        b=w.chromium.launch(executable_path=os.getenv('CHROME'))
        for width,height in [(390,844),(1280,900)]:
            for theme in ['light','dark']:
                c=b.new_context(viewport={'width':width,'height':height},color_scheme=theme,service_workers='block')
                c.route('**/*',route)
                p=c.new_page()
                p.goto('https://send.sgit.ai/admin/')
                p.get_by_role('link',name='Code signals',exact=False).click()
                p.wait_for_url('https://send.sgit.ai/admin/review-signals/')
                p.get_by_role('heading',name='What stands out').wait_for()
                assert p.get_by_role('heading',name='What stands out').count()==1
                assert p.locator('.rs section').count()==6
                for section in p.locator('.rs section').all():
                    assert section.locator('li').count() <=10
                assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
                links=p.locator('.rs-list a[href^="https://github.com/"]').all()
                for link in links:
                    u=urlparse(link.get_attribute('href'))
                    file=unquote(u.path.split('/blob/dev/',1)[1])
                    assert (site/file).is_file()
                    assert 1<=int(u.fragment[1:])<=len((site/file).read_text().splitlines())
                if axe:
                    p.evaluate(axe.read_text())
                    v=p.evaluate("async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations")
                    assert not v,[x['id'] for x in v]
                if screens:
                    screens.mkdir(exist_ok=True,parents=True)
                    p.screenshot(path=str(screens/f'{width}-{theme}-top.png'))
                p.get_by_role('link',name='Length',exact=True).focus()
                p.keyboard.press('Enter')
                assert urlparse(p.url).fragment=='long'
                assert p.locator('#long h2').is_visible()
                if screens:p.screenshot(path=str(screens/f'{width}-{theme}-length.png'))
                print(width,theme,len(links),'source links checked')
                c.close()
        b.close()

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--site',type=Path)
    p.add_argument('--axe',type=Path)
    p.add_argument('--screens',type=Path)
    a=p.parse_args()
    suite=unittest.defaultTestLoader.loadTestsFromTestCase(Signals)
    if not unittest.TextTestRunner().run(suite).wasSuccessful():sys.exit(1)
    if a.site:browser(a.site,a.axe,a.screens)
