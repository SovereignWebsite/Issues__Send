"""python3 check-letter-words.py /path/to/patched/site [--browser]"""
import json
import re
import sys
from html import escape
from html.parser import HTMLParser
from pathlib import Path

root = Path(sys.argv[1]) / 'website'
cases = json.loads((root / 'data/use-cases.json').read_text(encoding='utf-8'))['cases']
page = next(c['page'] for c in cases if c['id'] == 'write-to-each-other')
markup = (root / 'pages/use-cases/write-to-each-other/index.html').read_text(encoding='utf-8')
pt = json.loads((root / 'lang/pt/use-letter.json').read_text(encoding='utf-8'))
fragment = markup[markup.index('<p class="row-actions">'):markup.index('<section class="h-sec" id="help">')]
assert '<script' not in fragment
step = page['steps'][0][1]
address = 'https://send.sgit.ai/open/'
assert 'send.sgit.ai home page' in step and 'página inicial de send.sgit.ai' in pt[step]
assert 'public key' in step and 'chave pública' in pt[step]
assert step in fragment
assert '800 bytes' in page['steps'][1][1] and '40 digits' in page['steps'][2][1]
key = page['chat']['message']
letter = page['chat']['answer']['message']
assert 'public key' in key and 'letter' in letter
assert 'chave pública' in pt[key.split(address)[0].strip()]
assert 'carta' in pt[letter.split(address)[0].strip()]


class Order(HTMLParser):
    def __init__(self):
        super().__init__()
        self.controls = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ('a', 'button', 'select', 'textarea', 'input', 'summary') or 'tabindex' in a:
            self.controls.append((tag, a))


def check(language):
    # Mirror only the relevant text nodes in this isolated source fragment.
    body = fragment
    for message in (key, letter):
        before, after = message.split(address)
        link = '<a href="/open/">' + address + '</a>'
        original = before + link + after
        assert original in body, original
        if language == 'pt':
            body = body.replace(original, escape(pt[before.strip()]) + ' ' + link +
                                (' ' if after.startswith(' ') else '') + escape(pt[after.strip()]))
    if language == 'pt':
        for phrase in (step, 'Open a letter'):
            body = body.replace(phrase, escape(pt[phrase]))
    order = Order()
    order.feed(body)
    start = next(i for i, (_, a) in enumerate(order.controls) if a.get('id') == 'letter-open')
    assert len(order.controls[start:start + 3]) == 3
    for tag, attrs in order.controls[start:start + 3]:
        assert tag == 'a' and attrs['href'] == '/open/'
        assert not {'hidden', 'tabindex', 'inert', 'target'}.intersection(attrs)
    print(language, 'source order and destinations passed')
    return body


examples = {lang: check(lang) for lang in ('en', 'pt')}
if '--browser' in sys.argv:
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        for lang, html in examples.items():
            for width in (390, 1280):
                tab = browser.new_page(offline=True, viewport={'width': width, 'height': 844})
                tab.set_content(f'<!doctype html><html lang="{lang}"><body>{html}</body></html>')
                tab.locator('#letter-open').focus()
                for selector in ('.g-msg--me', '.g-msg:not(.g-msg--me)'):
                    tab.keyboard.press('Tab')
                    assert tab.locator(selector + ' a:focus').get_attribute('href', timeout=1500) == '/open/'
                tab.close()
                print(lang, width, 'two Tab presses passed')
        browser.close()
