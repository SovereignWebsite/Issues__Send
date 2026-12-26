"""Run with Python, Playwright and Chromium. Optionally supply a screens folder."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,sys
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for w in (320,390,820,1280):
        p=b.new_page(offline=True,viewport={'width':w,'height':844})
        p.set_default_timeout(5000)
        errors=[]
        p.on('pageerror',lambda e:errors.append(e.name))
        p.goto(Path(__file__).with_name('index.html').resolve().as_uri())
        def shot(tag):
            assert not errors,errors
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
            if len(sys.argv)>1 and w in (390,1280):
                p.screenshot(path=str(Path(sys.argv[1])/f'539-{w}-{tag}.png'),full_page=True)
        def wait(text):
            p.get_by_role('status').filter(has_text=text).wait_for()
        p.wait_for_selector('#whole')
        shot('whole')
        p.click('#person');p.wait_for_selector('canvas#recipient');shot('recipient')
        p.click('button#person');p.click('#toggle')
        shot('torn')
        p.check('#grey');shot('grey');p.uncheck('#grey')
        p.click('#toggle')
        p.click('figure button');wait('The ferry')
        assert p.locator('#toggle').is_disabled()
        for i,first in enumerate(['message','key']):
            p.click('#reset');p.wait_for_selector('#whole')
            p.select_option('select',index=i+1)
            p.click('#toggle')
            second='key' if not i else 'message'
            p.click('.'+first+' button')
            wait('Waiting for the '+second)
            p.click('#wrong');wait('do not fit')
            if w==1280:p.drag_and_drop('#'+second,'#slots')
            else:p.click('.'+second+' button')
            wait('The ferry')
            p.wait_for_timeout(500)
            shot('joined'+str(i))
        if w==390:
            assert p.evaluate("""async()=>{
              const a=await pair(),b=await pair()
              for(let m=0;m<3;m++){
                const images={}
                for(const s of ['message','key','whole']){
                  const img=await jpeg(paint(a,s,m))
                  if(img.width!==960)return false
                  for(const type of s==='whole'?['message','key']:[s]){
                    const actual=read(img,s,type),expected=type==='key'?a.key:a.data
                    if(!actual.every((v,i)=>v===expected[i]))return false
                    images[type]=actual
                  }
                }
                if(await openSample(images.message,images.key,a.tag)!==example)return false
                const c=paint(a,'whole',m)
                c.getContext('2d').fillRect(1080,230,220,204)
                const covered=read(await jpeg(c),'whole','key')
                for(const key of [covered,b.key]){
                  try{await openSample(images.message,key,a.tag);return false}catch{}
                }
              }
              return true
            }""")
        print(w,'passed')
        p.close()
