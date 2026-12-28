"""Puts the look, the icons and four drawings of send-606 into one page: python3 build.py"""
import base64, json, pathlib
here = pathlib.Path(__file__).parent; other = here.parents[2] / 'send-606/work/cl-2.send.conductor'
s = (here / 'drop.src.html').read_text()
pics = {n: 'data:image/webp;base64,' + base64.b64encode((other / f'cards/{n}.webp').read_bytes()).decode() for n in ('liftoff', 'double-helix', 'alpine', 'saturn')}
for mark, text in (('/*LOOK*/', (other / 'look.css').read_text()), ('/*ICONS*/', (other / 'icons.js').read_text()), ('/*COMMON*/', (other / 'common.js').read_text()), ('/*IMAGES*/{}', json.dumps(pics))):
    assert s.count(mark) == 1, mark; s = s.replace(mark, text)
(here / 'drop.html').write_text(s)
