"""Regression for the actual tools module in a local Chromium DOM; invented status words only."""
from pathlib import Path
from urllib.parse import urlparse
import argparse
import mimetypes
import os
from playwright.sync_api import sync_playwright

p=argparse.ArgumentParser()
p.add_argument("site",type=Path)
p.add_argument("--api",type=Path,help="Local checkout of the pinned API for actual password and passphrase screens")
args=p.parse_args()
root=(args.site/"website").resolve()
www=(args.site/"www").resolve()
api = (args.api/"releases/v0.1.3").resolve() if args.api else None

def route(r):
    u=urlparse(r.request.url)
    file=(root/u.path.lstrip("/")).resolve()
    if u.hostname=="api.send.sgit.ai" and api and u.path.startswith("/v0.1.3/"):
        pinned=(api/u.path.removeprefix("/v0.1.3/")).resolve()
        if api in pinned.parents and pinned.is_file():
            r.fulfill(body=pinned.read_bytes(),content_type="text/javascript",headers={"access-control-allow-origin":"*"})
        else:
            r.abort()
    elif u.hostname!="send.sgit.ai":
        r.abort()
    elif u.path=="/status-test":
        r.fulfill(content_type="text/html",body="<title>Made-up status test</title><p id='a' role='status'></p><p id='b' role='status'></p>")
    elif root in file.parents and file.is_file():
        r.fulfill(body=file.read_bytes(),content_type=mimetypes.guess_type(file)[0] or "text/javascript")
    else:
        built=(www/u.path.lstrip("/")).resolve()
        if built.is_dir():
            built=built/"index.html"
        if www in built.parents and built.is_file():
            r.fulfill(body=built.read_bytes(),content_type=mimetypes.guess_type(built)[0] or "application/octet-stream")
        else:
            r.abort()

with sync_playwright() as w:
    b=w.chromium.launch(executable_path=os.getenv("CHROME"))
    c=b.new_context(service_workers="block")
    c.route("**/*",route)
    page=c.new_page()
    page.goto("https://send.sgit.ai/status-test")
    result=page.evaluate("""async () => {
        const {say}=await import('/assets/tools/common.mjs')
        const a=document.querySelector('#a'), b=document.querySelector('#b')
        const wait=()=>new Promise(r=>setTimeout(r,100))
        say(a,'Earlier notice'); say(a,''); say(b,'Separate notice')
        await wait()
        const cleared=a.textContent==='', separate=b.textContent==='Separate notice'
        let seen=[]
        const mo=new MutationObserver(()=>seen.push(a.textContent))
        mo.observe(a,{childList:true,subtree:true,characterData:true})
        say(a,'Earlier notice'); say(a,'Current notice')
        await wait()
        const current=a.textContent==='Current notice' && !seen.includes('Earlier notice')
        seen=[]
        say(a,'Current notice')
        const immediatelyBlank=a.textContent===''
        await wait()
        const repeat=immediatelyBlank && seen.includes('') && seen.includes('Current notice')
        mo.disconnect()
        return {cleared,separate,current,repeat}
    }""")
    assert all(result.values()),result
    print("Four status contracts passed:",', '.join(result))
    if api:
        for name in ("password","passphrase"):
            page.goto(f"https://send.sgit.ai/tools/{name}/")
            page.locator("#made").wait_for()
            result=page.evaluate("""async () => {
                const {say}=await import('/assets/tools/common.mjs')
                const status=document.querySelector('#says'), made=document.querySelector('#made')
                const wait=()=>new Promise(r=>setTimeout(r,100))
                say(status,'Invented earlier notice')
                document.querySelector('#another').click()
                await wait()
                const remade=status.textContent==='' && made.textContent.length>0
                say(status,'Invented leaving notice')
                dispatchEvent(new PageTransitionEvent('pagehide'))
                await wait()
                const cleared=status.textContent==='' && made.textContent===''
                dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}))
                const restored=made.textContent.length>0 && status.textContent===''
                return {remade,cleared,restored}
            }""")
            assert all(result.values()), (name,result)
            print(name, "passed regeneration, pagehide and pageshow contracts")
    c.close()
    b.close()
