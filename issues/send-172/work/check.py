from pathlib import Path
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME') or None)
 def page(w):
  a=b.new_page(viewport={'width':w,'height':844},offline=True)
  a.set_default_timeout(3500)
  a.goto(Path(__file__).resolve().with_name('index.html').as_uri())
  assert a.evaluate("document.documentElement.scrollWidth<=innerWidth")
  return a
 def result(a):
  a.click('#openNote')
  a.wait_for_selector('#status:not(:empty)')   # not wait_for_function: the policy of the page refuses its eval
  return a.inner_text('#status')
 for i,w in enumerate([390,1280,320]):
  a=page(w)
  a.select_option('#sample',index=i)
  sample=a.input_value('#sample')
  a.click('#seal')
  a.wait_for_selector('#parcel')
  lines=a.input_value('#lines')
  a.click('#reveal')
  code=a.inner_text('#code')
  with a.expect_download() as event:a.click('#download')
  wav=event.value.path().read_bytes()
  print(w,len(lines),len(wav),len(lines.splitlines()))
  u=page([1280,320,390][i])
  u.click('#read')
  u.fill('#received','\n'.join(lines.splitlines()[1:]))
  assert 'missing' in result(u)
  u.fill('#received',lines+'\n'+lines.splitlines()[0])
  assert 'twice' in result(u)
  u.fill('#received','\n'.join(reversed(lines.splitlines())))
  u.fill('#words',('a' if code[0]!='a' else 'b')+code[1:])
  assert 'matching' in result(u)
  u.fill('#words',code)
  assert 'opened' in result(u) and u.inner_text('#note')==sample
  u.select_option('#format','sound')
  assert u.is_hidden('#note')
  def pick(data):
   u.set_input_files('#upload',dict(name='practice.wav',mimeType='audio/wav',buffer=data))
   return result(u)
  assert 'original WAV' in pick(wav[:-8])
  assert 'original WAV' in pick(b'X'+wav[1:])
  assert 'opened' in pick(wav) and u.inner_text('#note')==sample
  for x in [a,u]:
   assert x.evaluate('[localStorage.length,sessionStorage.length]')==[0,0]
   assert x.evaluate("performance.getEntriesByType('resource').every(r=>r.name.startsWith('blob:'))")
   x.click('#reset')
   assert x.is_hidden('#note') and not x.input_value('#words') and not x.inner_text('#code') and not x.input_value('#lines')
   x.context.close()
 b.close()
