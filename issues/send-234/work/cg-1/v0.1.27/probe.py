"""First viewport proxy: local mirror of public pages, no form entry or service call."""
from pathlib import Path
from urllib.parse import urlparse
import argparse,json,mimetypes,os
from playwright.sync_api import sync_playwright


def run(root, out):
    root=root.resolve(); out.mkdir(parents=True,exist_ok=True);rows=[]
    paths=['/for/','/for/handing-over-logins/','/for/ai-agents/']
    def route(r):
        u=urlparse(r.request.url); p=(root/u.path.lstrip('/')).resolve()
        if p.is_dir():p=p/'index.html'
        if u.hostname=='send.sgit.ai' and root in p.parents and p.is_file():
            return r.fulfill(body=p.read_bytes(),content_type=mimetypes.guess_type(p)[0] or 'application/octet-stream')
        r.abort()
    with sync_playwright() as w:
        b=w.chromium.launch(executable_path=os.environ.get('CHROME'))
        for width,height in [(390,844),(1280,900)]:
            for path in paths:
                c=b.new_context(viewport={'width':width,'height':height},color_scheme='light',service_workers='block');c.route('**/*',route);p=c.new_page();p.goto('https://send.sgit.ai'+path)
                data=p.evaluate('''()=>{const box=n=>{const r=n.getBoundingClientRect(); return {top:Math.round(r.top),bottom:Math.round(r.bottom),height:Math.round(r.height)}};const visible=n=>{const r=n.getBoundingClientRect();return r.width>0&&r.top>=0&&r.bottom<=innerHeight};return {heading:document.querySelector('main h1').innerText,visible:[...document.querySelectorAll('main h1,main h2,main p,main a,main svg text')].filter(visible).map(n=>n.textContent.trim()).filter(t=>t.length>0).slice(0,30),links:[...document.querySelectorAll('main a')].slice(0,4).map(n=>({text:n.innerText,href:n.getAttribute('href'),...box(n)})),overflow:document.documentElement.scrollWidth-innerWidth}}''')
                p.screenshot(path=str(out/(path.strip('/').replace('/','-')+'-'+str(width)+'.png')));rows.append(dict(path=path,width=width,height=height,**data)); c.close()
        b.close()
    (out/'viewports.json').write_text(json.dumps(rows,indent=2,ensure_ascii=False)+'\n');print(json.dumps(rows,ensure_ascii=False,indent=2))

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('site',type=Path);p.add_argument('out',type=Path);a=p.parse_args();run(a.site,a.out)
