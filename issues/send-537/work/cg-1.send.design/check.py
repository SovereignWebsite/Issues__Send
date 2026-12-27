"""python check.py /path/to/www/assets/secret/drawn [preview-directory]"""
from pathlib import Path
import os, sys
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parent
drawn=Path(sys.argv[1]).resolve()
def serve(r):
    path=r.request.url.removeprefix('https://example.invalid/')
    root=drawn if path.startswith('drawn/') else base
    f=root/path.removeprefix('drawn/')
    if f.is_file() and f.resolve().parent==root:
        return r.fulfill(path=f,content_type='text/html' if f.suffix=='.html' else 'text/javascript')
    r.abort()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p=b.new_page(viewport={'width':390,'height':844},service_workers='block')
    p.route('**/*',serve)
    p.goto('https://example.invalid/index.html')
    p.evaluate("""async()=>{
      window.engine=await import('/drawn/engine.mjs')
      const {ALL}=await import('/drawn/index.mjs')
      ALL.push(...vaultPlans)
    }""")
    assert p.evaluate('engine.holds(vaultPlans[2])')>=128
    shots=Path(sys.argv[2]) if len(sys.argv)>2 else None
    for width in (320,390,820,1280):
        p.set_viewport_size({'width':width,'height':920})
        for split in (False,True):
            if p.locator('#split').get_attribute('aria-pressed')!=str(split).lower():
                p.locator('#split').click()
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
            if shots and width in (390,1280):
                p.screenshot(path=str(shots/f'537-{width}-{int(split)}.png'),full_page=True)
    for mood in range(4):
        for wheel in range(4):
            p.locator('nav').nth(0).locator('button').nth(mood).click()
            p.locator('nav').nth(1).locator('button').nth(wheel).click()
            assert p.evaluate('vaultPlans[0].moods[dialChoice].colours.every(c=>!steel.finishes[wheelChoice].colours.includes(c))')
            for i,size in [(0,700),(0,2100),(1,800),(2,128)]:
                result=p.evaluate("""async ([i,mood,wheel,length])=>{
                  const drawing=i===2?vaultPlans[2]:door(wheel,i===1)
                  const canvas=document.createElement('canvas')
                  if(i===2) mood=wheel
                  const bytes=Uint8Array.from({length},(_,j)=>33+(j*37)%90)
                  const words={title:'A vault key',who:'Fictional bytes only',how:'Simulation',note:'No vault connected',until:'Design study'}
                  engine.drawCard(canvas,{drawing,mood,bytes,words})
                  const c=document.createElement('canvas')
                  c.width=960;c.height=1200
                  const g=c.getContext('2d')
                  g.drawImage(canvas,0,0,960,1200)
                  const jpeg=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',.70))
                  const image=await createImageBitmap(jpeg)
                  g.drawImage(image,0,0);image.close()
                  const out=engine.readCards(g.getImageData(0,0,960,1200))
                  return [drawing.id,engine.holds(drawing),out.status,out.found.some(x=>x.length===length&&x.every((v,j)=>v===bytes[j]))]
                }""",[i,mood,wheel,size])
                print(size,mood,wheel,result,flush=True)
                assert result[-1]
    b.close()
