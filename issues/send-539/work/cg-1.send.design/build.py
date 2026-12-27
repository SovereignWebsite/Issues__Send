"""Build a private offline reader from the pinned Send website checkout."""
from pathlib import Path
import sys, hashlib
root=Path(__file__).resolve().parent
site=Path(sys.argv[1])
source=(site/'www/assets/secret/strip.mjs').read_bytes()
assert hashlib.sha256(source).hexdigest()=='4b1a2f98c87d4f9f5ab7acd65577c634469354a9c6d0477dd31d834ef174f65f'
code=source.decode().replace('export const ','const ').replace('export function ','function ')
bundle='<script>\n// SGit Send strip.mjs, Apache 2.0, module exports wrapped for offline use.\nconst sendStrip=(()=>{\n'+code+'\nreturn {drawStrip,readStrip}})()\n</script>'
page=(root/'index.html').read_text().replace('<!-- reader bundle -->',bundle)
(root/'beacon.html').write_text(page)
(root/'LICENSE-Send.txt').write_bytes((site/'LICENSE').read_bytes())
