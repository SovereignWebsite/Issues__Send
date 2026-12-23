"""Run with python check.py /path/to/axe.min.js [chromium executable]."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

def audit(page):
    return page.evaluate("""async () => {
      const tags = ['wcag2a','wcag2aa','wcag21a','wcag21aa']
      const result = await axe.run(document,{runOnly:{type:'tag',values:tags}})
      return [result.violations.map(v=>[v.id,v.nodes.map(n=>[n.target,n.failureSummary])]),
        result.incomplete.map(v=>v.id)]
    }""")

with sync_playwright() as w:
    browser = w.chromium.launch(executable_path=sys.argv[2] if len(sys.argv)>2 else None)
    p = browser.new_page(bypass_csp=True)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.goto(Path('index.html').resolve().as_uri())
    p.add_script_tag(path=sys.argv[1])
    print('axe',p.evaluate('axe.version'),p.locator('#count').inner_text())
    failures=0
    for width in (390,1280):
        p.set_viewport_size({'width':width,'height':844})
        for context in ('product','app'):
            for theme in ('day','night'):
                p.select_option('#context',context)
                p.select_option('#theme',theme)
                p.locator('#clear').click()
                p.locator('#remove').click()
                p.locator('#validate').click()
                assert p.locator('#example:focus[aria-invalid=true]').count()==1
                p.locator('#filter').fill('.tiles')
                assert p.locator('#rules li').count()
                p.locator('#rules summary').first.click()
                p.locator('#colour details').evaluate('el=>el.open=true')
                violations,manual=audit(p)
                print(width,context,theme,len(violations),'manual',manual)
                if violations:
                    failures+=1
                    print(str(violations)[:660])
                p.select_option('#example',index=1)
                p.locator('#validate').press('Enter')
                assert 'is selected' in p.locator('#feedback').inner_text()
                p.locator('#preview').press('Space')
                assert p.locator('#demo').inner_text()=='Picnic list.txt'
                p.locator('#filter').fill('')
                p.locator('#colour details').evaluate('el=>el.open=false')
                violations,manual=audit(p)
                if violations:
                    failures+=1
                    print(str(violations)[:350])
                for size in ['200%','100%']:
                    excess=p.evaluate("""size=>{document.documentElement.style.fontSize=size
                      return document.documentElement.scrollWidth-innerWidth}""",size)
                    if excess:
                        failures+=1
                        print('overflow',size,excess)
    browser.close()
    assert not errors and not failures,(errors,failures)
    print('Passed 16 axe scans and 16 width checks')
