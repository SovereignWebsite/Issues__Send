"""Run build.py first. These tests never save pictures or keys."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for w in (320,390,820,1280):
        p=b.new_page(viewport={'width':w,'height':844})
        p.set_default_timeout(5000)
        errors=[]
        p.on('pageerror',lambda e:errors.append(e.name))
        root=Path(__file__).resolve().parent
        def serve(r):
            f=root/r.request.url.removeprefix('https://example.invalid/')
            if f.is_file() and f.resolve().parent==root and f.suffix in ('.html','.css','.js'):
                return r.fulfill(path=f)
            r.abort()
        p.route('**/*',serve)
        p.goto('https://example.invalid/beacon.html')
        def shot(tag):
            assert not errors,errors
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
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
            p.select_option('#water',index=i+1)
            p.select_option('#light',index=3-i)
            p.click('#toggle')
            second='key' if not i else 'message'
            p.click('.'+first+' button')
            wait('Waiting for the '+second)
            p.click('#wrong');wait('do not fit')
            if w==1280:p.drag_and_drop('#'+second,'#slots')
            else:p.click('.'+second+' button')
            wait('The ferry')
            p.evaluate('Promise.all(document.getAnimations().map(a=>a.finished))')
            shot('joined'+str(i))
        if w==390:
            assert p.evaluate("""async()=>{
              const a=await pair()
              for(let m=0;m<4;m++)for(let k=0;k<4;k++){
                $('#light').selectedIndex=k
                for(const side of ['message','key','whole']){
                  const pic=await jpeg(paint(a,side,m))
                  if(pic.width!==960)return false
                  const parts=fromPicture(pic)
                  if(parts.tag!==a.tag)return false
                  if(side!=='key'&&!parts.message.every((v,i)=>v===a.data[i]))return false
                  if(side!=='message'&&!parts.key.every((v,i)=>v===a.key[i]))return false
                  if(side==='whole'&&await openSample(parts.message,parts.key,parts.tag)!==example)return false
                }
              }
              const c=paint(a,'whole',0)
              c.getContext('2d').fillRect(1060,220,255,231)
              try{fromPicture(await jpeg(c));return false}catch{return true}
            }""")
            # Another document receives only simulation files, without a sender object.
            assert p.evaluate("""async()=>{
              const f=document.createElement('iframe')
              f.src='beacon.html'
              await new Promise(done=>{f.onload=done;document.body.append(f)})
              const doc=f.contentDocument
              const loaded=async match=>{
                for(let i=0;i<250;i++){
                  if(match())return
                  await new Promise(done=>setTimeout(done,20))
                }
                throw Error('Receiver timed out')
              }
              await loaded(()=>doc.querySelector('#whole'))
              const send=async side=>{
                const c=paint(card,side,0),tile=surface(960,Math.round(960*H/c.width))
                tile.getContext('2d').drawImage(c,0,0,tile.width,tile.height)
                const file=await new Promise(done=>tile.toBlob(done,'image/jpeg',.7))
                const input=doc.querySelector('#file'),d=new DataTransfer()
                d.items.add(new File([file],'sample.jpg',{type:'image/jpeg'}))
                input.files=d.files;input.dispatchEvent(new Event('change'))
              }
              await send('key')
              await loaded(()=>doc.querySelector('#status').textContent.includes('Waiting for the message'))
              await send('message')
              await loaded(()=>doc.querySelector('#status').textContent.includes(example))
              f.remove()
              return true
            }""")
        print(w,'passed')
        p.close()
