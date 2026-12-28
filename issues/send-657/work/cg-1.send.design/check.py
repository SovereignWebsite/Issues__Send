"""Offline Chromium checks. Requires Playwright and a Chromium installation."""
import os
from pathlib import Path
from itertools import product
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROME') or None)
    print(b.version)
    errors=[]
    for w,theme,lang,size in product([320,390,1280],['light','dark'],['en','pt'],[100,200]):
        p=b.new_page(viewport={'width':w,'height':760},color_scheme=theme,offline=True)
        p.set_default_timeout(2000)
        p.on('pageerror',lambda err:errors.append(err.stack))
        p.on('request',lambda req:errors.append(req.url) if req.url.startswith('http') else None)
        p.goto(Path(__file__).with_name('index.html').resolve().as_uri())
        def hit(selector):
            p.focus('#'+selector)
            p.keyboard.press('Enter')
        def fit():
            bad=p.evaluate("""()=>[document.documentElement,...document.querySelectorAll('main,header,dialog,button,aside,dl,details')].filter(n=>n.clientWidth&&n.scrollWidth>n.clientWidth+1).map(n=>[n.tagName,n.id,n.scrollWidth,n.clientWidth])""")
            assert not bad,(w,theme,lang,size,bad)
            assert not errors,errors
        p.evaluate("n=>document.documentElement.style.fontSize=n+'%'",size)
        if lang=='pt': hit('lang')
        fit()
        hit('enter')
        p.keyboard.press("Tab")
        assert p.evaluate("document.activeElement.id")=="f0"
        fit()
        assert p.locator('.row').count()==10
        assert not p.locator('#r1').inner_text().count('.txt')
        hit('r1')
        fit()
        assert not p.locator('#preview').count()
        hit('swap')
        assert '.txt' in p.inner_text('#name')
        hit('preview')
        assert p.inner_text('#text')
        hit('meta summary')
        hit('organise summary')
        fit()
        hit('local')
        hit('drive')
        hit('stop')
        fit()
        hit('cancel')
        hit('stop')
        hit('yes')
        assert not p.locator('#stop').count()
        hit('preview')
        assert p.inner_text('#text')
        p.keyboard.press('Escape')
        p.wait_for_function("document.activeElement.id==='r1'")
        hit('f2')
        assert p.locator('.row').count()==2
        hit('who')
        assert '.txt' not in p.inner_text('#r1')
        p.fill('#query','14:05')
        assert p.locator('.row').count()==1
        p.fill('#query','absent')
        hit('clear')
        hit('sites summary')
        fit()
        hit('launch')
        fit()
        hit('back')
        hit('leave')
        fit()
        assert p.is_visible('#enter')
        p.close()
    print('24 combinations passed')
    b.close()
