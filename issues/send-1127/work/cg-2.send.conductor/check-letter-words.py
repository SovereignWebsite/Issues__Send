"""python3 check-letter-words.py /path/to/patched/site"""
from pathlib import Path
import json
import re
import sys

root = Path(sys.argv[1]) / 'website'
cases = json.loads((root / 'data/use-cases.json').read_text(encoding='utf-8'))['cases']
page = next(c['page'] for c in cases if c['id'] == 'write-to-each-other')
markup = (root / 'pages/use-cases/write-to-each-other/index.html').read_text(encoding='utf-8')
instructions = markup.split('<ol class="h-steps">', 1)[1].split('id="help"', 1)[0]
pt = json.loads((root / 'lang/pt/use-letter.json').read_text(encoding='utf-8'))
assert page['steps'][0][0] == 'You swap keys, once'
assert 'public key' in page['steps'][0][1]
assert '800 bytes' in page['steps'][1][1]
assert '40 digits' in page['steps'][2][1]
phrases = [
    page['steps'][0][0],
    'A drawing: ' + page['steps'][0][2] + '.',
    *(step[1] for step in page['steps']),
    page['other_lead'], page['chat']['message'],
    page['chat']['answer']['message'].split('/open/')[1],
    *page['does'][0],
]
assert len(phrases) == 10
for text in phrases:
    assert text in instructions, text
    assert not re.search(r"\bcards?\b", text, re.I)
    assert 'chave' in pt[text].lower(), text
    assert not re.search(r'cartão|cartões', pt[text], re.I)
print('Ten English and Portuguese strings passed, including the image description and the chat reply.')
