"""Run in a website checkout after generating the group pages and building www."""
import json
import re
from pathlib import Path
from html import unescape


def check(html, prefix, words):
    rows = re.findall(r'<li data-feature="end-and-stop" data-state="shipped">(.*?)</li>', html, re.S)
    assert len(rows) == 1
    links = re.findall(r'<a class="g-link" href="([^"]+)">([^<]+)</a>', rows[0])
    expected = [(prefix + path, words.get(label, label)) for path, label in (
        ('/send/', 'Send a file with limits'), ('/sent/', 'How to stop a file'))]
    assert [(href, unescape(label)) for href, label in links] == expected
    assert not prefix or all(label in words.values() for _, label in expected)


def main():
    pt = json.loads(Path('website/lang/pt/for-every.json').read_text(encoding='utf-8'))
    for prefix, words in [('', {}), ('/pt', pt)]:
        root = Path('www' + prefix)
        for group in ['msps', 'ai-agents']:
            page = root / 'for' / group / 'index.html'
            check(page.read_text(encoding='utf-8'), prefix, words)
        send = (root / 'send/index.html').read_text(encoding='utf-8')
        assert 'id="downloads"' in send
        days = re.search(r'<select id="expires"[^>]*>(.*?)</select>', send, re.S)
        assert days and {'1', '7', '30'} <= set(re.findall(r'value="(\d+)"', days[1]))
        sent = (root / 'sent/index.html').read_text(encoding='utf-8')
        assert '<strong>' + ('Parar para toda a gente' if prefix else 'Stop it for everybody') + '</strong>' in sent
    print('Eight links and four destination pages checked')


if __name__ == '__main__':
    main()
