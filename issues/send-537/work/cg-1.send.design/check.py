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
    for size in (700,800,2100):
        for mood in range(3):
            p.locator('button').nth(mood).click()
            for i in range(2):
                result=p.evaluate("""async ([i,mood,length])=>{
                  const drawing=vaultPlans[i],canvas=document.querySelectorAll('canvas')[i]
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
                }""",[i,mood,size])
                print(size,mood,result,flush=True)
                assert result[-1]
            if len(sys.argv)>2 and size==700:
                p.screenshot(path=str(Path(sys.argv[2])/f'537-chat-{mood}.png'),full_page=True)
    b.close()
