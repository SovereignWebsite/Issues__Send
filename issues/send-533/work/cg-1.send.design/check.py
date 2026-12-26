import sys,os
from pathlib import Path
from playwright.sync_api import sync_playwright
n='533'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
 for w in (320,390,820,1280):
  p=b.new_page(viewport={'width':w,'height':844},offline=True)
  errors=[]
  p.on('pageerror',lambda e:errors.append(e.name))
  p.set_default_timeout(4000)
  p.goto((Path(__file__).parent/'index.html').resolve().as_uri())
  def shot(tag=''):
   assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(tag,w)
   assert not errors,errors
   if len(sys.argv)>1 and w in (390,1280):p.screenshot(path=str(Path(sys.argv[1])/f'{n}-{w}{tag}.png'),full_page=True)
  assert p.evaluate('typeof window.chooseStudy')=='undefined'
  assert not p.locator('input[type=file]').count()
  def click(s):p.locator(s).first.click()
  p.locator('nav button').first.focus();p.keyboard.press('Enter')
  p.wait_for_selector('canvas')
  shot('-clue')
  click('#under button');assert 'still' in p.inner_text('h2')
  click('#under button');assert 'outside' in p.inner_text('#description')
  shot('-trim')
  for i in range(3):
   p.locator('input').nth(i).check()
   assert p.locator('input').nth(i).is_checked()
  click('#next');assert 'Simulated opening' in p.inner_text('#result')
  click('[data-i="1"]');shot('-cover')
  click('#under button');assert 'huts' in p.inner_text('#description')
  click('[data-i="2"]');p.locator('#under button').nth(1).click();click('#action button');click('#next')
  assert p.locator('#under button').count()==2
  assert 'Beach huts' not in p.inner_text('#under')
  shot('-album')
  click('#reset');assert p.locator('#under button').count()==3
  assert p.evaluate("performance.getEntriesByType('resource').every(r=>r.name.startsWith('file:'))")
  print(w,'passed')
  p.close()
 b.close()
