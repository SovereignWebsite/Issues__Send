"""Local browser checks of the integrated guide. Example data and no service calls."""
import argparse
import mimetypes
import os
import re
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect


def check(site, axe, screens):
    www=(site/'www').resolve()
    axe_source=axe.read_text()
    rejected=[]
    def route(r):
        u=urlparse(r.request.url)
        path=(www/u.path.lstrip('/')).resolve()
        if path.is_dir():
            path=path/'index.html'
        if (u.hostname=='send.sgit.ai' and r.request.method=='GET' and www in path.parents and path.is_file()):
            return r.fulfill(body=path.read_bytes(),content_type=mimetypes.guess_type(path)[0] or 'application/octet-stream')
        rejected.append((u.hostname,r.request.resource_type,r.request.method))
        r.abort()
    def violations(page):
        result=page.evaluate("""async()=> {
          const r=await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});
          return r.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}));
        }""")
        assert not result,result
    def wide(page):
        return page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    with sync_playwright() as w:
        b=w.chromium.launch(executable_path=os.environ.get('CHROME'))
        for width,height in [(390,844),(1280,900)]:
            c=b.new_context(viewport={'width':width,'height':height},service_workers='block',color_scheme='light')
            c.route('**/*',route)
            p=c.new_page()
            errors=[]
            p.on('pageerror',lambda e: errors.append(type(e).__name__))
            p.goto('https://send.sgit.ai/admin/')
            p.get_by_role('link',name='Visual guide').click()
            expect(p.locator('#dg-count')).to_contain_text('matching rules')
            assert p.locator('h1').inner_text()=='How Send looks and speaks'
            assert p.locator('meta[name=robots]').get_attribute('content')=='noindex'
            assert 'style-src \'self\'' in p.locator('meta[http-equiv="Content-Security-Policy"]').get_attribute('content')
            assert 'could not be read' not in p.locator('#dg-count').inner_text()
            full=int(re.search(r'of (\d+) matching',p.locator('#dg-count').inner_text()).group(1))
            paths=p.locator('.dg-source-list a').count()
            assert paths==p.locator('link[rel=stylesheet]').count()
            assert full>500
            # CSSOM count checks the entire local catalogue, including media-only sheets.
            actual=p.evaluate("""()=>{function count(s){return [...s.cssRules].reduce((n,r)=>n+(r.selectorText&&r.style?1:r.cssRules?count(r):0),0)};return [...document.styleSheets].reduce((n,s)=>n+count(s),0)}""")
            assert full==actual
            p.evaluate(axe_source)
            for context in ('product','app'):
                for theme in ('day','night'):
                    p.select_option('#dg-context',context)
                    p.select_option('#dg-theme',theme)
                    assert p.locator('html').get_attribute('data-theme')==theme
                    assert p.evaluate("document.documentElement.classList.contains('product')")== (context=='product')
                    p.locator('#dg-remove').click()
                    p.locator('#dg-validate').click()
                    assert p.locator('#dg-example:focus[aria-invalid=true]').count()==1
                    assert 'Choose a file' in p.locator('#dg-feedback').inner_text()
                    p.locator('#dg-filter').fill('.tiles')
                    assert p.locator('#dg-rules li').count()>0
                    p.locator('#dg-rules summary').first.click()
                    p.locator('#dg-colour details').evaluate('el=>el.open=true')
                    violations(p)
                    # axe may skip read-only fields. Check the actual computed
                    # foreground and opaque background of this sample.
                    ratio=p.locator('#dg-note').evaluate("""el=>{
                      const s=getComputedStyle(el);
                      function lum(c){const n=c.match(/[\\d.]+/g).map(Number);
                        if(n.length>3&&n[3]!==1)throw Error('Expected opaque colour');
                        return n.slice(0,3).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
                          .reduce((sum,x,i)=>sum+x*[.2126,.7152,.0722][i],0);}
                      const a=lum(s.color),b=lum(s.backgroundColor);
                      return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
                    }""")
                    assert ratio>=4.5,ratio
                    p.select_option('#dg-example',index=1)
                    p.locator('#dg-validate').press('Enter')
                    assert 'is selected' in p.locator('#dg-feedback').inner_text()
                    p.locator('#dg-preview').press('Space')
                    assert p.locator('#dg-demo').inner_text()=='Picnic list.txt'
                    p.locator('#dg-filter').fill('')
                    p.locator('#dg-colour details').evaluate('el=>el.open=false')
                    violations(p)
                    for font in ['100%','200%']:
                        p.evaluate("v=>document.documentElement.style.fontSize=v",font)
                        assert wide(p),(width,context,theme,font,p.evaluate('document.documentElement.scrollWidth'))
                    p.evaluate("document.documentElement.style.fontSize='100%'")
                    if screens:
                        screens.mkdir(parents=True,exist_ok=True)
                        p.evaluate('window.scrollTo(0,0)')
                        p.screenshot(path=str(screens/f'{width}-{context}-{theme}.png'))
                    print(width,context,theme,'axe/width/interaction passed; read-only contrast',round(ratio,2),flush=True)
            p.locator('#dg-filter').fill('zz-no-such-style-zz')
            assert '0 of 0' in p.locator('#dg-count').inner_text()
            assert p.locator('#dg-more').is_hidden()
            p.locator('#dg-filter').fill('')
            p.locator('#dg-more').click()
            assert p.locator('#dg-rules li').count()==24
            # Smaller phone, normal and doubled type, in both preview contexts.
            p.set_viewport_size({'width':320,'height':640})
            for context in ('product','app'):
                p.select_option('#dg-context',context)
                for theme in ('day','night'):
                    p.select_option('#dg-theme',theme)
                    for font in ('100%','200%'):
                        p.evaluate("v=>document.documentElement.style.fontSize=v",font)
                        assert wide(p),(320,context,theme,font)
            assert p.evaluate('localStorage.length')==0
            assert p.evaluate('sessionStorage.length')==0
            assert not errors,errors
            print(paths,'local styles;',full,'CSS rules;',320,'px width checks passed',flush=True)
            c.close()
        b.close()
    assert not rejected,rejected


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('site',type=Path)
    parser.add_argument('--axe',required=True,type=Path)
    parser.add_argument('--screens',type=Path)
    args=parser.parse_args()
    check(args.site,args.axe,args.screens)
