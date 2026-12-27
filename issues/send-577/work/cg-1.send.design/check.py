from pathlib import Path
from playwright.sync_api import sync_playwright
import os,sys
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for w in [320,390,1280]:
        p=b.new_page(viewport={'width':w,'height':915},offline=True)
        p.clock.install()
        p.goto(Path(__file__).with_name('index.html').resolve().as_uri())
        for view in range(2):
            for i in range(7):
                p.locator('#steps button').nth(i).click()
                assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
                assert ('B12' in p.inner_text('#frame'))==(i>=5)
                outside=p.evaluate("""()=>{
                  const box=s=>document.querySelector(s).getBoundingClientRect()
                  const f=box('#frame'),a=box('.panel'),t=box('#words'),h=box('.brand')
                  return a.bottom>f.bottom || a.left<f.left || a.right>f.right || t.top<h.bottom || (a.left<t.right && a.top<t.bottom)
                }""")
                assert not outside,(w,view,i)
                if len(sys.argv)>1 and not view and w!=320:
                    p.evaluate('document.getAnimations().forEach(a=>a.finish())')
                    p.locator('#frame').screenshot(path=str(Path(sys.argv[1])/f'577-{w}-{i+1}.png'))
            p.click('#format')
        p.locator('#steps button').first.click()
        p.click('#play')
        p.clock.fast_forward(40100)
        assert p.inner_text('#play')=='Replay'
        p.click('#play')
        p.click('#play')
        assert p.inner_text('h1')=='Three people. One letter.'
        p.emulate_media(reduced_motion='reduce')
        p.reload()
        assert p.inner_text('h1')=='Same picture. One reader.'
        assert p.evaluate('!document.getAnimations().length')
        print(w,'passed')
        p.close()
