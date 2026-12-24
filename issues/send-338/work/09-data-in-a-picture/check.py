"""Check the hand-in is structurally complete, not a security or SEO test."""
import json
from pathlib import Path
from urllib.parse import urlsplit
p=Path(__file__).resolve().parent
r=json.loads((p/'searches.json').read_text())
assert len(r)==5
for q in r:
 assert len(q['results'])==10
 assert q['query']
 for a in q['results']:
  assert urlsplit(a['url']).scheme=='https' and urlsplit(a['url']).netloc
assert len({q['query'] for q in r})==5
assert not any('send.sgit.ai' in a['url'] for q in r for a in q['results'])
for f in p.iterdir():
 assert f.is_file() and f.suffix in {'.md','.json','.py','.svg'}
 assert f.stat().st_size < 300000
 assert ('data:'+'image/') not in f.read_text()
print('Five distinct searches, 50 links, no image payloads; source-file limits pass.')
