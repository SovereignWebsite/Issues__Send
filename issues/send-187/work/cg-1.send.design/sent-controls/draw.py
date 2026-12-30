"""Draw two choices about a fictional sailing map using the #187 kit."""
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

    def path(d, colour, width=0):
        style = (f'fill="none" stroke="{colour}" stroke-width="{width}" stroke-linecap="round" '
                 f'stroke-linejoin="round"') if width else f'fill="{colour}"'
        return f'<path d="{d}" {style}/>'

    def at(x, y, scale, art, angle=0):
        return f'<g transform="translate({x} {y}) rotate({angle}) scale({scale})">{art}</g>'

    def circle(x, y, r, colour):
        return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{colour}"/>'

    chart = (box(0,0,400,280,paper,22) + box(8,8,384,264,ink,18) + box(17,17,366,246,mint)
             + path('M17 52Q135 44 72 114T17 223Z M383 118Q295 141 328 189T273 263H369Q383 263 383 243Z',teal)
             + circle(305,75,32,gold) + path('M197 40V165H114Z',paper)
             + path('M211 53L286 165H211Z M95 178H300L258 213H133Z',ink)
             + path('M103 232q24-13 48 0t48 0t48 0t48 0',paper,9))
    stop = (path('M60 0H140L200 60V140L140 200H60L0 140V60Z',paper)
            + path('M64 9H136L191 64V136L136 191H64L9 136V64Z',ink)
            + path('M69 20H131L180 69V131L131 180H69L20 131V69Z',gold)
            + box(42,86,116,28,ink,7))
    phone = (box(0,0,240,390,paper,42) + box(7,7,226,376,ink,36)
             + box(19,47,202,290,teal) + box(89,23,62,10,mint) + box(92,352,56,9,paper))
    browser = (box(0,0,506,354,paper,28) + box(7,7,492,340,ink,22)
               + ''.join(circle(x,39,10,gold if x==42 else mint) for x in [42,77,112])
               + box(23,71,460,258,paper)
               + ''.join(box(52,y,w,19,teal,7) for y,w in [(99,335),(137,204),(287,286)]))
    gap = '<rect x="52" y="183" width="390" height="77" fill="none" stroke="#536480" stroke-dasharray="16 11" stroke-width="7" rx="10"/>'
    if kind == 'choice':
        return (at(262,12,1,chart,-4) + at(101,154,.61,browser)
                + at(133,262,.3,chart) + at(574,148,1.16,stop))
    if kind == 'forget':
        return (at(19,30,1,browser+gap) + at(617,5,1,phone)
                + at(621,118,.58,chart,-6))
    if kind == 'gone':
        hand = (path('M10 179Q-10 151 17 134Q35 123 84 158V27C84-6 137-6 137 27V94Q164 71 184 102Q212 85 231 112Q278 103 278 158V207Q278 253 237 285H114Z',ink)
                + path('M25 168Q16 144 41 156L98 188V27Q109 4 122 27V151H137V114Q152 90 168 114V159H184V122Q200 101 216 125V169H231V134Q265 116 263 164V202Q263 245 229 270H120Z',gold))
        return (at(77,12,1.08,browser+gap) + box(363,321,84,21,'#a4b1c6') + box(460,321,84,21,'#a4b1c6')
                + at(524,152,.82,hand, -21))
    if kind == 'stop':
        server = ''.join(box(0,y,266,88,ink) + circle(43,y+44,12,mint)
                         + box(93,y+36,139,16,paper) for y in [0,100,200])
        return (at(9,58,1,server) + path('M271 199H668',teal,15)
                + at(644,6,1,phone) + at(333,80,1.18,stop))
    if kind == 'saved':
        return (box(136,44,217,125,gold,25) + box(136,88,554,298,gold,25)
                + at(186,62,1.05,chart,-7) + box(136,220,554,166,paper,25)
                + box(146,230,534,146,teal) + at(602,165,1.12,stop))
    if kind == 'check':
        return (at(82,23,1,browser) + path('M618 253L780 369',mint,58)
                + circle(517,172,171,paper) + circle(517,172,161,teal)
                + circle(517,172,143,ink) + at(411,98,.53,chart))
    raise ValueError(kind)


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
