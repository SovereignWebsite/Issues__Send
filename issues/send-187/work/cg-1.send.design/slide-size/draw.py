"""Draw a fictional slide deck and four comparisons on a shared scale."""
import json
import sys
from pathlib import Path
from xml.etree import ElementTree as ET

here = Path(__file__).resolve().parent
sys.path.insert(0, str(here.parents[1]))
import kit


def draw(kind, brand):
    ink, paper, mint, teal, gold = (brand[k] for k in ('ink', 'paper', 'mint', 'teal', 'gold'))

    def box(x, y, w, h, colour, r=15):
        return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{colour}"/>'

    def label(x, y, n, colour, anchor='start'):
        return (f'<text x="{x}" y="{y}" fill="{colour}" text-anchor="{anchor}" '
                f'font-family="DejaVu Sans" font-size="49" font-weight="700">{n} MB</text>')

    def ocean(x, y, s):
        return f"""<g transform="translate({x} {y}) scale({s})">
        {box(-9,-9,518,318,paper,24)}{box(-4,-4,508,308,ink,20)}{box(2,2,496,296,mint)}
        <circle cx="393" cy="78" r="47" fill="{gold}"/>
        <path fill="{paper}" d="M2 147Q94 120 187 145T353 139T498 137V280H2Z"/>
        <path fill="{teal}" d="M2 165Q94 138 187 163T353 157T498 155V280Q498 298 481 298H20Q2 298 2 280Z"/>
        <path fill="{ink}" d="M56 168C48 43 224 68 292 131Q365 194 407 136Q359 125 354 77Q402 77 421 106Q443 83 478 88Q474 131 432 141C405 241 236 268 142 232Q63 211 56 168"/>
        <path fill="{paper}" d="M60 173Q158 215 279 191Q188 257 99 208Q69 191 60 173"/>
        <path fill="{ink}" d="M207 171Q219 249 322 249Q277 216 267 171"/>
        <circle cx="132" cy="145" r="9" fill="{paper}"/>
        <path stroke="{paper}" stroke-width="8" stroke-linecap="round" fill="none" d="M168 64Q151 25 118 33M181 62Q193 22 229 28M55 254h54m263-22h64m-37 25h57"/>
        </g>"""

    if kind == 'deck':
        return (box(103,22,500,300,teal) + box(78,47,500,300,gold) + ocean(53,72,1)
                + box(642,140,230,104,paper,52) + label(757,209,32,ink,'middle'))
    if kind == 'laptop':
        return (box(46,24,544,344,ink,26) + ocean(68,46,1)
                + box(4,360,628,28,teal) + ocean(623,215,.53)
                + f'<path d="M657 59q107 4 107 101m-35-33 35 35 35-35" stroke="{mint}" stroke-width="14" fill="none" stroke-linecap="round"/>')

    # Identical zero and 100 MB endpoints on all four panels.
    limit, size = {'picture': (20,32), 'server': (4,32), 'drive': (100,32), 'small': (20,16)}[kind]
    mark = 70 + 7.6 * limit
    good = size <= limit if kind != 'server' else size < limit
    badge = 'M680 118l28 28 56-62' if good else 'M698 86l58 58m0-58-58 58'
    return (box(4,10,892,390,paper,35) + box(11,17,878,376,ink,29)
            + ocean(74,51,.41) + label(322,132,size,paper)
            + f'<path d="{badge}" fill="none" stroke="{mint if good else gold}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>'
            + box(70,212,760,50,'#536480',6) + box(70,212,7.6*size,50,mint,6)
            + box(mark-9,188,18,104,ink,2) + box(mark-5,188,10,104,gold,2)
            + label(mark,354,limit,paper,'end' if limit==100 else 'start'))


def build(out):
    brand = kit.defaults
    for a, b in [('ink', 'paper'), ('ink', 'mint'), ('teal', 'paper')]:
        ratio = kit.contrast(brand[a], brand[b])
        print(a, b, round(ratio, 2))
        assert ratio >= 4.5
    original = kit.illustration
    try:
        kit.illustration = draw
        for lang, rows in json.loads((here / 'story.json').read_text()).items():
            assert lang in ('en', 'pt') and len(rows) == 6
            folder = out / lang
            folder.mkdir(parents=True, exist_ok=False)
            descriptions = []
            for i, row in enumerate(rows, 1):
                svg = kit.slide(row, brand, i, 6, 'post')
                root = ET.fromstring(svg)
                assert len(root.findall('{*}title')) == len(root.findall('{*}desc')) == 1
                assert not root.findall('.//{*}image')
                title = row[2].replace('|', ' ')
                alt = ' '.join((row[1], row[3], row[4]))
                root.find('{*}desc').text = alt
                root.set('lang', lang)
                ET.register_namespace('', 'http://www.w3.org/2000/svg')
                ET.ElementTree(root).write(folder / f'{i:02}.svg', encoding='utf-8')
                descriptions.append(f'{i}/6 · {title}\n{alt}')
            (folder / 'alt.txt').write_text('\n\n'.join(descriptions) + '\n')
    finally:
        kit.illustration = original


if __name__ == '__main__':
    build(Path(sys.argv[1]))
