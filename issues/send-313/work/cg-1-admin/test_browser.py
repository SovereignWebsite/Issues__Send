"""Browser checks on a local, built site; no service calls or inputs."""
import argparse
import os
import mimetypes
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright


def run(root, axe=None, preview=None):
    root=root.resolve(); missing=[]
    def route(r):
        u=urlparse(r.request.url)
        if u.hostname=='send.test':
            p=(root/u.path.lstrip('/')).resolve()
            if p.is_dir():p=p/'index.html'
            if root in p.parents and p.is_file():
                return r.fulfill(body=p.read_bytes(),content_type=mimetypes.guess_type(p)[0] or 'application/octet-stream')
        missing.append(r.request.resource_type);r.abort()
    with sync_playwright() as w:
        b=w.chromium.launch(executable_path=os.environ.get('CHROME'))
        for width,theme in [(1280,'day'),(390,'day'),(1280,'night'),(390,'night')]:
            c=b.new_context(viewport={'width':width,'height':900},service_workers='block'); c.route('**/*',route)
            p=c.new_page(); errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
            c.add_init_script(f"localStorage.setItem('sgit.send.ui.theme','{theme}')")
            p.goto('https://send.test/admin/');p.get_by_role('link',name='Connected review').click()
            p.locator('#rv-controls').wait_for(state='visible');assert p.locator('html').get_attribute('data-theme')==theme;assert '4 of 4' in p.locator('#rv-status').inner_text()
            assert p.locator('#rv-selected').inner_text()=='Send a password to somebody'
            assert p.locator('#rv-graph button[data-node]').count()<=16
            assert 'not prove' in p.locator('.rv-note').inner_text()
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
            # Four jobs, one direct test visit from the selected job, then climb back.
            p.locator('#rv-graph button[data-node^="fn:"]').first.click();assert 'Test' in p.locator('#rv-path').inner_text();assert p.locator('#rv-facts a').get_attribute('href').endswith(tuple(f'#L{i}' for i in range(1,2000)))
            p.locator('#rv-back').click();assert p.locator('#rv-selected').inner_text()=='Send a password to somebody'
            p.get_by_role('button',name='Architecture',exact=True).click(); assert p.locator('.rv-overview button').count()>1
            p.locator('#rv-search').fill('website/assets/secret/start.mjs');p.locator('#rv-results button').first.click();assert p.locator('#rv-path').inner_text()=='Module'
            assert 'Send a password to somebody' in p.locator('#rv-graph').inner_text()
            p.get_by_role('button',name='Code & tests',exact=True).click();p.locator('#rv-search').fill('makeCard');
            if p.locator('#rv-results button').count()==0:p.locator('#rv-search').fill('draw')
            p.locator('#rv-results button').first.click();assert p.locator('#rv-path').inner_text() in ('Function','Test','Module')
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
            # Zero result and keyboard selection remain available.
            p.locator('#rv-search').fill('zz_nonexistent_zz');assert p.locator('#rv-count').inner_text()=='0 matches'
            p.get_by_role('button',name='Use cases',exact=True).click();p.locator('#rv-results button').first.focus();p.keyboard.press('Enter');assert p.locator('#rv-selected').evaluate('n=>n===document.activeElement')
            if axe:
                p.evaluate(Path(axe).read_text());result=p.evaluate("async()=> (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)])")
                assert not result,result
            if preview and width==1280 and theme=='day':p.screenshot(path=str(preview),full_page=True)
            assert not errors,errors
            print(f'{width}px {theme}: passed')
            c.close()
        c=b.new_context(service_workers='block');c.route('**/*',route);c.route('**/graph.mjs',lambda r:r.fulfill(status=404,body='Not found'));p=c.new_page();p.goto('https://send.test/admin/review/');p.get_by_text('The review map could not be loaded.',exact=False).wait_for();assert p.locator('#rv-controls').is_hidden();assert p.get_by_role('link',name='Read the map as text').is_visible();print('Missing map: passed');b.close()
    assert not missing,missing

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('root',type=Path);p.add_argument('--axe');p.add_argument('--preview',type=Path);a=p.parse_args();run(a.root,a.axe,a.preview)
