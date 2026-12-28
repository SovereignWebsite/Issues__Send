"""Puts the look and the icons of #606 into one page: python3 build.py"""
import pathlib
here = pathlib.Path(__file__).parent; other = here.parents[2] / 'send-606/work/cl-2.send.conductor'
s = (here / 'menu.src.html').read_text()
for mark, name in (('/*LOOK*/', 'look.css'), ('/*ICONS*/', 'icons.js'), ('/*COMMON*/', 'common.js')):
    assert s.count(mark) == 1, mark; s = s.replace(mark, (other / name).read_text())
(here / 'menu.html').write_text(s)
