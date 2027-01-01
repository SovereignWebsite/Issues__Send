"""Run with python3 check-chat-hint.py PATH_TO_PATCHED_SITE."""
from pathlib import Path
import fnmatch
import json
import sys
from html.parser import HTMLParser

root = Path(sys.argv[1]) / 'website'
en = 'Save it from the chat first. Then choose it here.'
pt = 'Guarda-a primeiro a partir do chat. Depois escolhe-a aqui.'


class Chooser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.elements = {}
        self.order = []
        self.hint = ''
        self.in_hint = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        key = attrs.get('id')
        if key == 'save-from-chat':
            self.in_hint = True
        if key:
            self.order.append(key)
            self.elements[key] = (tag, attrs)

    def handle_endtag(self, tag):
        if tag == 'p':
            self.in_hint = False

    def handle_data(self, text):
        if self.in_hint:
            self.hint += text


def check(html, text):
    page = Chooser()
    page.feed(html)
    page.close()
    assert page.order.count('save-from-chat') == 1
    assert page.elements['save-from-chat'][0] == 'p'
    assert html.count(text) == 1
    assert page.hint.strip() == text
    assert set(page.elements['save-from-chat'][1]['class'].split()) == {'on-phone', 'o-save'}
    assert page.order.count('open-picture') == 1
    tag, attrs = page.elements['open-picture']
    assert tag == 'input' and attrs['type'] == 'file'
    assert 'save-from-chat' in attrs['aria-describedby'].split()
    assert page.elements['choose-picture'][1]['for'] == 'open-picture'
    assert page.elements['paste-picture'][0] == 'button'
    controls = ['save-from-chat', 'open-picture', 'choose-picture', 'paste-picture', 'paste-how']
    assert sorted(controls, key=page.order.index) == controls


source = (root / 'pages/open/index.html').read_text(encoding='utf-8')
check(source, en)
pages = json.loads((root / 'lang/pages.json').read_text(encoding='utf-8'))
assert any(fnmatch.fnmatchcase('open-page', rule) for rule in pages['pages']['/open/'])
words = json.loads((root / 'lang/pt/open-page.json').read_text(encoding='utf-8'))
assert words[en] == pt
check(source.replace(en, words[en]), pt)
print('Chooser association, order, English and Portuguese source checks passed.')
