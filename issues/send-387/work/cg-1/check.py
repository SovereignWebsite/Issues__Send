"""Run from the work folder: CHROME=/path/chrome AXE=/path/axe.min.js python check.py."""
import os, json
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
out=Path(os.environ.get('OUTPUT','test-output'));out.mkdir(parents=True,exist_ok=True)
rows=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('CHROME'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for file in ['open.html','keys.html']:
  for w,h in [(320,710),(390,844),(1280,800)]:
   for theme in ['dark','light']:
    for large in [False,True]:
     page=browser.new_page(viewport={'width':w,'height':h})
     errors=[];net=[]
     page.on('pageerror',lambda e:errors.append(str(e)))
     page.on('request',lambda r:net.append(r.url) if not r.url.startswith(('file:','data:')) else None)
     page.goto((root/file).as_uri())
     if theme=='light': page.locator('#theme').click()
     if large: page.add_style_tag(content='html{font-size:150%}')
     page.add_script_tag(path=os.environ['AXE'])
     a=page.evaluate("""async()=>({width:document.documentElement.scrollWidth,axe:(await axe.run()).violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})),primaryBottom:Math.round(document.querySelector('#choose,#make').getBoundingClientRect().bottom),secondaryBottom:Math.round(document.querySelector('#openform button,#make').getBoundingClientRect().bottom)})""")
     if not large: page.screenshot(path=str(out/f'{file[:-5]}-{w}-{theme}.png'),full_page=True)
     if file=='open.html':
      page.locator('#sample').click();assert page.locator('#result').is_visible()
      page.locator('#openform button').click();assert page.locator('#result').is_visible() and 'first' in page.locator('#status').inner_text()
      page.locator('#incoming').fill('FICTIONAL SAMPLE');page.locator('#openform button').click();assert page.locator('#result').is_visible() and page.locator('#incoming').input_value()==''
      page.locator('#clear').click();assert not page.locator('#result').is_visible()
      page.locator('#file').set_input_files({'name':'sample.png','mimeType':'image/png','buffer':b'fictional'})
      assert page.locator('#result').is_visible()
      page.locator('#clear').click()
      page.evaluate("""()=>{let d=new DataTransfer();d.items.add(new File(['fictional'],'example.png',{type:'image/png'}));document.querySelector('#drop').dispatchEvent(new DragEvent('drop',{bubbles:true,cancelable:true,dataTransfer:d}))}""")
      assert page.locator('#result').is_visible()
      page.locator('#clear').click()
      page.evaluate("""()=>{let d=new DataTransfer();d.items.add(new File(['fictional'],'example.png',{type:'image/png'}));document.dispatchEvent(new ClipboardEvent('paste',{bubbles:true,cancelable:true,clipboardData:d}))}""")
      assert page.locator('#result').is_visible()
     else:
      page.locator('#make').focus();page.keyboard.press('Enter')
      assert page.locator('#made').is_visible() and page.locator('#share').is_visible()
      page.locator('#share').click();assert 'Nothing was copied' in page.locator('#share-status').inner_text()
      page.locator('#export').click();assert 'No file created' in page.locator('#ring-status').inner_text()
      page.locator('#device').click();assert page.locator('#confirm').is_visible()
      page.locator('#cancel').click();assert not page.locator('#confirm').is_visible() and page.locator('#made').is_visible()
      page.locator('#device').click();page.locator('#confirm-remove').click();assert not page.locator('#made').is_visible()
      page.locator('#make').click()
      page.locator('#reset').click();assert page.locator('#make').is_visible() and not page.locator('#made').is_visible()
     a['after']=page.evaluate('document.documentElement.scrollWidth')
     a['stateAxe']=page.evaluate("""async()=> (await axe.run()).violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}))""")
     a.update(file=file,widthExpected=w,height=h,theme=theme,large=large,errors=errors,network=net,interaction='pass')
     rows.append(a);page.close()
 browser.close()
(out/'results.json').write_text(json.dumps(rows,indent=2))
bad=[a for a in rows if a['width']!=a['widthExpected'] or a['after']!=a['widthExpected'] or a['axe'] or a['stateAxe'] or a['errors'] or a['network']]
print(f'{len(rows)} combinations; {len(bad)} failed')
for a in rows:
 print(a['file'],a['widthExpected'],a['theme'],'150%' if a['large'] else '100%',a['primaryBottom'],a['secondaryBottom'],a['axe'],a['stateAxe'])
if bad: raise SystemExit(1)
