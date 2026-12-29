"""Local Chromium check for seven built tool pages. No user profile or real files."""
from pathlib import Path
from urllib.parse import urlsplit
import mimetypes, os, sys
from playwright.sync_api import sync_playwright

ROOT = Path(sys.argv[1]).resolve()
TOOLS = {'password': 'another', 'passphrase': 'another', 'uuid': 'another',
         'cards': 'title', 'key-pair': 'make', 'read-a-key': 'one-choose', 'photo-data': 'choose'}
HOST = 'https://send.sgit.ai'

def local(route):
    req = route.request
    u = urlsplit(req.url)
    path = u.path.lstrip('/')
    if path.endswith('/'):
        path += 'index.html'
    if u.hostname == 'api.send.sgit.ai':
        path = 'api/' + path
    file = (ROOT / path).resolve()
    if (req.method == 'GET' and u.hostname in ('send.sgit.ai', 'api.send.sgit.ai')
            and ROOT in file.parents and file.is_file() and not path.startswith('count/')):
        route.fulfill(path=file, content_type=mimetypes.guess_type(file.name)[0] or 'application/octet-stream',
                      headers={'Access-Control-Allow-Origin': '*'})
    else:
        route.abort()

def one(browser, lang, tool, target):
    context = browser.new_context(locale='pt-PT' if lang else 'en-GB', service_workers='block',
                                  viewport={'width': 390, 'height': 844})
    context.route('**/*', local)
    p = context.new_page()
    p.set_default_timeout(15000)
    writes, errors, choosers = [], [], []
    p.on('filechooser', lambda f: choosers.append(f.element.get_attribute('id')))
    p.on('request', lambda r: writes.append(1) if r.method not in ('GET', 'HEAD') else None)
    p.on('pageerror', lambda e: errors.append(1))
    p.goto(HOST + lang + '/tools/' + tool + '/')
    p.evaluate('document.fonts.ready')
    p.locator('[data-tool]').wait_for()
    p.wait_for_timeout(500)
    control = p.locator('#' + target)
    y = []
    for w,h in [(390,844),(320,568),(1366,768)]:
        p.set_viewport_size({'width':w,'height':h})
        p.wait_for_timeout(110)
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
        rect = control.bounding_box()
        y.append(round(rect['y'] + rect['height']))
    p.set_viewport_size({'width':390,'height':844})
    for tabs in range(1,81):
        p.keyboard.press('Tab')
        if p.evaluate('document.activeElement.id') == target:
            break
    else:
        raise AssertionError('Tab order')
    if target == 'another':
        p.evaluate('window.hasChanged = (() => {const el=document.getElementById("made"), v=el.textContent; return () => v!=="" && v!==el.textContent})()')
        p.keyboard.press('Enter')
        p.wait_for_function('() => hasChanged()')
        p.evaluate('delete window.hasChanged')
    elif tool == 'cards':
        p.keyboard.press('Control+a')
        p.keyboard.type('Simulation')
        p.locator('#text').fill('Simulation')
        p.wait_for_function('() => document.querySelector("#card").naturalWidth > 0 && !document.querySelector("#save").disabled')
        with p.expect_download() as result:
            p.locator('#save').press('Enter')
        assert result.value.path().stat().st_size > 0
        result.value.delete()
    elif tool == 'key-pair':
        p.keyboard.press('Enter')
        p.locator('#result').wait_for(timeout=30000)
        assert p.locator('#copy-public').is_enabled() and not p.locator('#open-key').is_visible()
    else:
        photo = tool == 'photo-data'
        if photo:
            p.evaluate("""async () => {
                const canvas=document.createElement('canvas')
                canvas.width=48; canvas.height=32
                const blob=await new Promise(resolve => canvas.toBlob(resolve,'image/jpeg'))
                window.sample=new File([blob],'simulation.jpg',{type:blob.type})
            }""")
        else:
            p.evaluate("""async () => {
                const pair=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},false,['sign','verify'])
                const pub=await crypto.subtle.exportKey('spki',pair.publicKey)
                window.sample=new File([pub],'simulation.der',{type:'application/octet-stream'})
            }""")
        p.keyboard.press('Enter')
        p.wait_for_timeout(300)
        assert choosers == ['photos' if photo else 'one-file']
        # Simulate a selection change in the browser. Keep sample bytes in the tab.
        p.evaluate("""photo => {
            const data=new DataTransfer(); data.items.add(sample)
            const el=document.querySelector(photo?'#photos':'#one-file')
            el.files=data.files; el.dispatchEvent(new Event('change',{bubbles:true}))
        }""",photo)
        for i,method in enumerate(['choose','drop','paste'],1):
            if method != 'choose':
                if not photo:
                    p.locator('#empty').press('Enter')
                p.evaluate("""([photo,method,i]) => {
                    const data=new DataTransfer(); data.items.add(photo ? new File([sample], i + ".jpg",{type:sample.type}) : sample)
                    const el=document.querySelector(photo?'#drop':'#one-text')
                    el.dispatchEvent(method==='drop'?new DragEvent(method,{dataTransfer:data,bubbles:true,cancelable:true}):
                      new ClipboardEvent(method,{clipboardData:data,bubbles:true,cancelable:true}))
                }""",[photo,method,i])
            if photo:
                p.wait_for_function("name => document.querySelector('#list').textContent.includes(name) && document.querySelector('#list img')?.naturalWidth === 48",
                                    arg='simulation.jpg' if i==1 else str(i)+'.jpg')
            else:
                p.wait_for_function("() => document.querySelector('#one-says').textContent.includes('256')")
    p.wait_for_timeout(250)
    assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
    print(lang or '/en',tool,'bottom',*y,'tabs',tabs,'writes',len(writes),'errors',len(errors),flush=True)
    assert not errors and not writes
    context.close()

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    for lang in ['', '/pt']:
        for tool,target in TOOLS.items():
            one(browser,lang,tool,target)
    browser.close()
