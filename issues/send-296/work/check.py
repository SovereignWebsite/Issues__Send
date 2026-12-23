"""Check the two built pages on a local test server with Playwright."""
import os,sys
from playwright.sync_api import sync_playwright

def check(page,base,n,width,theme,size):
    page.set_viewport_size(dict(width=width,height=844))
    page.emulate_media(color_scheme=theme,reduced_motion='reduce')
    target='#contents' if n==3 else '#more'
    url=f'{base}/designs/{n}/'
    page.goto(url)
    page.evaluate("size=>document.documentElement.style.fontSize=size+'%'",size)
    assert page.locator('html').get_attribute('data-theme')==('day' if theme=='light' else 'night')
    jump=page.locator('a[href="'+target+'"]').first
    if jump.is_visible():
        jump.focus()
        page.keyboard.press('Enter')
    else:
        page.evaluate('hash=>location.hash=hash',target)
    page.wait_for_url(url+target)
    page.wait_for_timeout(150)
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    for path in ['/send/','/open/']:
        page.keyboard.press('Tab')
        link=page.locator(target+' a:focus')
        assert link.count() and link.get_attribute('href')==path, (n,width,theme,size,path)
        assert link.evaluate("""a=>{
          const r=a.getBoundingClientRect(), s=getComputedStyle(a)
          return r.top>=0 && r.bottom<=innerHeight && a.contains(document.elementFromPoint(r.x+8,r.y+8))
              && a.matches(':focus-visible') && (parseFloat(s.outlineWidth)>0||s.boxShadow!='none')
        }"""), (n,width,theme,size,path,'focus')
    assert 'invitation' in page.locator('#access-hint').inner_text()
    if n==5:
        assert page.locator('a[href="#got"]').is_visible()

if __name__=='__main__':
    with sync_playwright() as w:
        b=w.chromium.launch(executable_path=os.environ.get('CHROME'))
        p=b.new_page()
        for n in [3,5]:
            for width in [390,1280]:
                for theme in ['light','dark']:
                    for size in [100,200]:
                        check(p,sys.argv[1].rstrip('/'),n,width,theme,size)
        b.close()
        print('16 layouts passed')
