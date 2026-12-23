"""Validate the recorded search sample locally. No new requests."""
from pathlib import Path
import re
from urllib.parse import urlsplit

root = Path(__file__).parent
sections = (root / 'results.md').read_text(encoding='utf8').split('\n## ')[1:]
assert len(sections) == 5
seen = []
for section in sections:
    rows = re.findall(r'^(\d+)\. \[([^]]+)]\((https://[^)]+)\)$', section, re.M)
    assert [int(r[0]) for r in rows] == list(range(1, 11))
    for _, host, url in rows:
        assert host == urlsplit(url).hostname
        assert host not in {'send.sgit.ai', 'www.send.sgit.ai'}
        if host not in seen:
            seen.append(host)
assert seen[:5] == ['skypost.co.uk', 'www.transferxl.com', 'www.transfernow.net',
                    'www.sendspace.com', 'send.hivenet.com']
assert (root / 'README.md').read_text(encoding='utf8').count('\n| [') == 7
print('Five ordered lists, 50 positions, five distinct first services and seven rows checked.')
