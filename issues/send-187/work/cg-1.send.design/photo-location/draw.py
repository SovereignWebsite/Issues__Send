"""Build bilingual, standalone SVG proofs with the shared Send kit."""
import json
import sys
from pathlib import Path
from xml.etree import ElementTree as ET

here = Path(__file__).resolve().parent
sys.path.insert(0, str(here.parents[1]))
import kit


def draw(kind, brand):
    ink, white, mint, teal, gold = [brand[k] for k in ('ink', 'paper', 'mint', 'teal', 'gold')]

    def at(x, y, scale, shape):
        return f'<g transform="translate({x} {y}) scale({scale})">{shape}</g>'

    def photo():
        return f"""
        <rect x="-7" y="-7" width="514" height="344" rx="32" fill="{white}" stroke="{ink}" stroke-width="9"/>
        <clipPath id="coast"><rect width="500" height="330" rx="24"/></clipPath>
        <g clip-path="url(#coast)"><rect width="500" height="330" fill="#B6F2EA"/>
        <circle cx="366" cy="110" r="65" fill="{gold}"/>
        <path fill="{white}" d="M-12 85h66a26 26 0 0 1 50-5q28-9 35 17H-12ZM408 157q6-20 26-16a22 22 0 0 1 43-2h42v18Z"/>
        <path d="M316 45q12-6 20 5 8-11 20-5M388 28q8-4 15 4 7-8 16-4" fill="none" stroke="{ink}" stroke-width="5"/>
        <path fill="{teal}" d="M0 200 88 171 221 211 391 179 500 188V340H0Z"/>
        <path fill="{mint}" d="M0 211H500V354H0Z"/>
        <path fill="{teal}" d="M0 262Q260 317 500 251V340H0Z"/>
        <path d="M300 235h65m-7 16h77M18 288h119m200 20h88" stroke="{white}" stroke-width="6" stroke-linecap="round"/>
        <path fill="{white}" stroke="{ink}" stroke-width="7" d="M174 224l20-133h47l19 133Z"/>
        <path fill="#CF5937" d="M194 110h46l5 34h-56Zm-9 60h64l5 34h-74Z"/>
        <path fill="{gold}" stroke="{ink}" stroke-width="7" d="M196 52h43v37h-43Z"/>
        <path fill="{ink}" d="M178 55l40-28 39 28ZM177 82h81v13h-81ZM0 231l73-9 67-24 44 14 28-9 42 7 41 28 38 6-85 14H0Z"/>
        <path d="M180 69h-28m105 0h28" stroke="{gold}" stroke-width="8" stroke-linecap="round"/>
        </g>"""

    pin = f'<path fill="{gold}" stroke="{ink}" stroke-width="10" d="M75 190Q5 114 5 75a70 70 0 0 1 140 0Q145 114 75 190Z"/><circle cx="75" cy="75" r="28" fill="{ink}"/>'
    tick = f'<circle cx="75" cy="75" r="74" fill="{teal}" stroke="{white}" stroke-width="8"/><path d="M35 77l28 28 55-62" fill="none" stroke="{white}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>'
    arrow = f'<path d="M406 204h83m-32-32 32 32-32 32" stroke="{teal}" fill="none" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>'
    if kind == 'scene':
        return at(88, 22, 1.07, photo()) + at(643, 60, 1.48, pin)
    if kind == 'copy':
        return (at(18, 80, .70, photo()) + at(238, 212, .82, pin) + arrow
                + at(527, 80, .70, photo().replace('coast','copy')) + at(760, 240, .84, tick))
    if kind == 'notice':
        return (at(155, 30, 1, photo()) +
                f'<path d="M480 262l126 110" stroke="{white}" stroke-width="42" stroke-linecap="round"/>'
                f'<circle cx="373" cy="162" r="146" fill="none" stroke="{ink}" stroke-width="26"/>'
                f'<circle cx="373" cy="162" r="146" fill="none" stroke="{gold}" stroke-width="13"/>')
    frame = f'<rect x="105" y="20" width="690" height="362" rx="24" fill="{white}" stroke="{ink}" stroke-width="10"/><path stroke="{ink}" stroke-width="9" d="M105 86h690"/>'
    frame += ''.join(f'<circle cx="{x}" cy="54" r="10" fill="{teal}"/>' for x in (146,182,218))
    if kind == 'inspect':
        return frame + at(250, 108, .75, photo()) + f'<path d="M550 205l112 66-51 11-22 53Z" fill="{ink}" stroke="{white}" stroke-width="9"/>'
    assert kind in ('pin', 'verify')
    lines = f'<path d="M546 139h192m-192 39h133m-133 141h192" stroke="{teal}" stroke-width="14" stroke-linecap="round"/>'
    return frame + at(138, 119, .70, photo()) + lines + at(590, 199, .56, pin if kind == 'pin' else tick)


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
