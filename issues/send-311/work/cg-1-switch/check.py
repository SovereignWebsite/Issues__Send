"""Run with Python 3 and Playwright Chromium. Only serves the work folder on loopback."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args): pass

root = Path(__file__).resolve().parent
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Quiet, directory=str(root.parent)))
Thread(target=server.serve_forever, daemon=True).start()
origin = 'http://127.0.0.1:' + str(server.server_port)
url = origin + '/' + root.name + '/'
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROME') or None)
    context = browser.new_context()
    errors = []
    context.on('weberror', lambda e: errors.append(str(e.error)))
    context.on('request', lambda r: errors.append('unexpected request') if
        not r.url.startswith(origin + '/') or r.resource_type not in ('script','document','stylesheet') else None)
    p, other = context.new_page(), context.new_page()
    p.set_default_timeout(3500)
    p.goto(url + '#simulate')
    expect(p.locator('#invite')).to_contain_text('asks')
    expect(p.locator('#demo')).to_be_hidden()
    p.locator('#cancel').click()
    expect(p.locator('#cancel')).to_be_hidden()
    p.evaluate("localStorage.setItem('unrelated','keep')")
    assert p.evaluate("""async () => {
      const m = await import('./switch.mjs')
      return m.selectServices(() => 42) === 42
    }""")
    other.goto(url + '#admin')
    p.locator('#on').click()
    expect(other.locator('#off')).to_be_visible()
    assert p.evaluate("""async () => {
      const m = await import('./switch.mjs')
      const pair = m.selectServices(() => { throw Error() })
      for (const fn of [pair.send, pair.google]) {
        for (const args of [['https://example.invalid/'], ['/test',{headers:{}}]]) {
          try { await fn(...args); return false } catch (e) { if (!(e instanceof TypeError)) return false }
        }
      }
      return true
    }""")
    p.locator('[href="#admin"]').click()
    expect(p.locator('#controls')).to_be_visible()

    def check_layout():
        for width in [320,390,1280]:
            p.set_viewport_size({'width':width, 'height':844})
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'), width
            assert p.locator('#off').bounding_box()['y'] < 100
            if os.getenv('REVIEW'):
                p.screenshot(path=f'preview-{width}.png', full_page=True)
        if os.getenv('AXE'):
            p.evaluate(Path(os.environ['AXE']).read_text() + '\n;void 0')
            violations = p.evaluate('async()=> (await axe.run()).violations.map(v=>v.id)')
            assert not violations, violations

    def result(expected, page=p):
        expect(page.locator('#result')).to_contain_text(expected, timeout=4000)
    def send(kind, expected):
        print('Checking', kind, expected)
        p.locator('[data-action=' + kind + ']').click()
        result(expected)
    def save(**changes):
        for name, value in changes.items():
            field = p.locator('[name=' + name + ']')
            if type(value) is bool: field.set_checked(value)
            elif type(value) is str: field.select_option(value)
            else: field.fill(str(value))
        p.locator('form button:not([type])').click()
        result('Settings applied')
    def reset():
        p.locator('#defaults').click()
        result('Defaults restored')

    check_layout()
    print('Invitation, service selection, guard, settings, widths and optional axe passed')
    send('send', 'Sample ready')
    with context.expect_page() as opened:
        p.locator('#open').click()
    result('262,145', opened.value)
    opened.value.close()
    p.reload()
    expect(p.locator('#off')).to_be_visible()
    p.locator('[name=slow]').fill('-1')
    assert not p.locator('#controls').evaluate('(form) => form.checkValidity()')
    p.locator('[name=slow]').fill('0')
    context.set_offline(True)
    for kind in ('send','vault','drive'):
        send(kind, 'ready')
        link = p.locator('#open').get_attribute('href')
        other.evaluate('hash => location.hash = hash', link)
        expect(other.locator('[data-action=send]')).to_be_enabled()
        result('262,145', other)
        other.evaluate("location.hash = '#admin'")
        expect(other.locator('#controls')).to_be_visible()
    save(dropOnce=True)
    send('drive', 'resumed')
    other.evaluate('hash => location.hash = hash', p.locator('#open').get_attribute('href'))
    result('262,145', other)
    other.evaluate("location.hash = '#admin'")
    reset()
    print('New tab, offline Send, vault, Drive, interrupted upload and byte checks passed')
    send('send','ready')
    link = p.locator('#open').get_attribute('href')
    save(clock=2)
    other.evaluate('hash => location.hash = hash', link)
    result('expired', other)
    other.evaluate("location.hash = '#admin'")
    reset()
    for name,value,reason in [('dayLimit',0,'Daily limit'),('largest',100,'too large'),
            ('space',1,'Storage full'),('offline',True,'unreachable'),('fail','upload','Service error')]:
        save(**{name:value})
        send('send',reason)
        reset()
    for name,value,reason in [('signIn','refused','refused'),('signIn','closed','closed'),
            ('signIn','wider','more access'),('driveFull',True,'Drive is full'),
            ('removed',True,'unavailable'),('blockSharing',True,'blocked'),('limit',1,'Drive is full')]:
        save(**{name:value})
        send('drive',reason)
        reset()
    save(usesLeft=1)
    send('send','ready')
    expect(other.locator('#count')).to_contain_text('0')
    other.locator('[data-action=send]').click()
    result('No uses', other)
    print('Clock, limits, service errors, sign-in and sharing checks passed')
    save(slow=500)
    p.locator('[data-action=send]').click()
    result('Preparing')
    other.locator('#off').click()
    expect(p.locator('#on')).to_be_visible()
    p.wait_for_timeout(650)
    assert p.evaluate('Object.keys(localStorage)') == ['unrelated']
    expect(p.locator('#open')).to_be_hidden()
    context.set_offline(False)
    other.goto(url + link)
    expect(other.locator('#invite')).to_contain_text('asks')
    expect(other.locator('#demo')).to_be_hidden()
    other.locator('#on').click()
    result('unavailable', other)
    other.locator('#off').click()
    assert not errors, errors
    browser.close()
server.shutdown()
print('Cross-tab cancellation, unrelated storage and request checks passed')
