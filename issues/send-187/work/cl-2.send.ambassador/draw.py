"""Draws a carousel, a picture or the frames of a video from a story, in the look of look.json.

    python3 draw.py examples/carousel.json out/      needs Python 3.10, Pillow, and Playwright with Chromium
    python3 draw.py --check                          the contrast, and the smallest letters on a phone
    python3 draw.py --check <clone of the site>      also: does the site still list the same colours?
"""
import base64, json, math, os, re, sys
from html import escape
from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
LOOK = json.loads((HERE / 'look.json').read_text(encoding='utf8'))
C = {name: c['hex'] for name, c in LOOK['colours'].items()}
KINDS = 'key open-padlock file tab-key device cloud server check choice host'.split()
REDRAWN = 'card tab copy'.split()          # kit.py draws a picture of Send in them. A picture of Send is shown as Send makes it: use "picture"


def light(h):
    rgb = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return sum(w * (v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4) for w, v in zip((.2126, .7152, .0722), rgb))


def contrast(a, b):
    a, b = sorted([light(a), light(b)])
    return (b + .05) / (a + .05)


def check(site=None):
    bad = 0
    for a, b in LOOK['words_on']:
        ratio = contrast(C[a], C[b]); ok = ratio >= LOOK['contrast_at_least']; bad += not ok
        print(f'{"ok " if ok else "BAD"} {a} on {b}: {ratio:.2f} to 1')
    for name, sizes in LOOK['letters']['sizes'].items():
        width = LOOK['sizes'][name]['size'][0]
        small = min(sizes.values()) * 360 / width
        upright = name in ('post', 'square', 'tall')
        ok = small >= LOOK['letters']['smallest_on_a_phone'] or not upright; bad += not ok
        print(f'{"ok " if ok else "BAD"} {name}: smallest letters {small:.1f} on a phone 360 wide' + ('' if upright else ' (made for a wide screen)'))
    if site:
        listed = {c['hex'].upper() for c in json.loads((Path(site) / 'website/data/media.json').read_text(encoding='utf8'))['colours']}
        styles = (Path(site) / 'website/assets/themes.css').read_text(encoding='utf8').upper()
        for name, c in LOOK['colours'].items():
            if c['from'] in ('logo', 'home page'):
                ok = c['hex'].upper() in (listed if c['from'] == 'logo' else styles); bad += not ok
                print(f'{"ok " if ok else "BAD"} {name} {c["hex"]} is on the site')
    return bad


def subject(kind):
    """The drawing of kit.py in our colours, without its bay: the thing alone, in a box of 900 by 392."""
    from kit import illustration
    brand = dict(ink=C['night'], paper=C['cream'], mint=C['mint'], teal=C['teal'], gold=C['amber'])
    start = os.path.commonprefix([illustration(k, brand) for k in KINDS + REDRAWN])
    start = start[:start.rindex('/>') + 2]
    out = illustration(kind, brand)[len(start):].removesuffix('</g>')
    if kind == 'check':          # the handle of the glass is dark, and the ground too: a cream one inside it
        handle = re.search(r'<path stroke="[^"]+" stroke-width="42"[^>]*/>', out).group()
        out = out.replace(handle, handle + handle.replace(C['night'], C['cream']).replace('"42"', '"22"'))
    return out


def ground(w, h, clear=()):
    """The evening of the films. No star stands in a box of `clear`: beside a word it would look like a full stop."""
    out, seed = [f'<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="{C["night"]}"/><stop offset="1" stop-color="{C["navy"]}"/></linearGradient></defs><rect width="{w}" height="{h}" fill="url(#sky)"/>'], 7
    def rnd():
        nonlocal seed; seed = seed * 16807 % 2147483647; return seed / 2147483647
    for _ in range(34):
        x, y, r, o = rnd() * w, rnd() * h * .6, 1.4 + rnd() ** 3 * 3.4, .15 + .35 * rnd()
        if not any(a - 20 < x < c + 20 and b - 20 < y < d + 20 for a, b, c, d in clear):
            out.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.1f}" fill="{C["cream"]}" opacity="{o:.2f}"/>')
    for y, a, colour, p in [(.80, .024, C['far'], 1), (.89, .018, C['near'], 3)]:
        line = ''.join(f'L{w * i / 40:.0f} {h * y + h * a * (math.sin(i / 40 * 6.4 + p) + .4 * math.sin(i / 40 * 15 + p * 2)):.0f}' for i in range(41))
        out.append(f'<path d="M0 {h}{line}L{w} {h}Z" fill="{colour}"/>')
    return ''.join(out)


def logo(x, y, width):
    svg = (HERE / LOOK['logo']['file']).read_text(encoding='utf8')
    inner = re.sub(r'<title>.*?</title>', '', svg[svg.index('>') + 1:svg.rindex('</svg>')])
    return f'<g transform="translate({x - 6 * width / 348:.1f} {y}) scale({width / 348:.4f})">{inner}</g>'


BIRD = f'<path fill="{C["snow"]}" d="M3 3L38 14L29 30ZM6 61L27 40L22 51ZM25 49L30 39H46Z"/><path fill="{C["mint"]}" d="M32 30L40 15L47 25ZM2 38L51 26Q57 24 63 30Q56 28 47 37Z"/>'


class Draw:
    def __init__(self, page, fmt):
        self.page, self.fmt = page, fmt
        (self.w, self.h), self.top, self.bottom = (LOOK['sizes'][fmt][k] for k in ('size', 'top', 'bottom'))
        self.clear = []
        self.side, self.t = LOOK['side'] if fmt != 'link' else 60, LOOK['letters']['sizes'][fmt]

    def long(self, s, size, weight):
        return self.page.evaluate('([s, f]) => { const c = new OffscreenCanvas(1, 1).getContext("2d"); c.font = f; return c.measureText(s).width }', [s, f'{weight} {size}px "DM Sans"'])

    def rows(self, s, size, weight, width):
        """In as few lines as it needs, and then as even as they can be: no word stands alone."""
        rows = self.fill(s, size, weight, width)
        low, high = width * .3, width
        while len(rows) > 1 and high - low > 8:
            mid = (low + high) / 2
            try: fits = len(self.fill(s, size, weight, mid)) <= len(rows)
            except ValueError: fits = False
            low, high = (low, mid) if fits else (mid, high)
        return self.fill(s, size, weight, high)

    def fill(self, s, size, weight, width):
        rows = ['']
        for word in s.split():
            more = f'{rows[-1]} {word}'.strip()
            if self.long(word, size, weight) > width: raise ValueError(f'This word is too long: {word}')
            if self.long(more, size, weight) > width: rows.append(word)
            else: rows[-1] = more
        return rows

    def text(self, x, y, s, size, colour, weight, anchor='start'):
        long = self.long(s, size, weight); left = x - long * {'start': 0, 'middle': .5, 'end': 1}[anchor]
        self.clear.append((left, y - size, left + long, y + size * .3))
        return f'<text x="{x:.0f}" y="{y:.0f}" font-size="{size}" font-weight="{weight}" fill="{C[colour]}" text-anchor="{anchor}">{escape(s)}</text>'

    def real(self, file, x, y, w, h):
        """A picture that Send made, or a page of ours, whole and in its own colours."""
        data = file.read_bytes(); pw, ph = Image.open(file).size
        s = min(w / pw, h * .92 / ph); a, b, r = x + w / 2, y + h / 2, min(w, h) / 2
        return (f'<circle cx="{a:.0f}" cy="{b:.0f}" r="{r:.0f}" fill="{C["teal"]}"/>'
                f'<g transform="translate({a:.0f} {b:.0f})"><rect x="{-pw * s / 2 + 8:.1f}" y="{-ph * s / 2 + 12:.1f}" width="{pw * s:.1f}" height="{ph * s:.1f}" rx="10" fill="{C["night"]}"/>'
                f'<image x="{-pw * s / 2:.1f}" y="{-ph * s / 2:.1f}" width="{pw * s:.1f}" height="{ph * s:.1f}" href="data:image/{file.suffix[1:].replace("jpg", "jpeg")};base64,{base64.b64encode(data).decode()}"/></g>')

    def put(self, p, x, y, w, h, most=1.6):
        """The drawing as large as its place allows. The things in it are about 420 wide and 370 high. The moon behind them carries their dark edges."""
        if p.get('picture'): return self.real(p['picture'], x, y, w, h)
        kind = p['draw']; s = min(w / 420, h / 370, most)
        if s < .55: raise ValueError('No room for the drawing: say less')
        return f'<g transform="translate({x + w / 2 - 452 * s:.1f} {y + h / 2 - 200 * s:.1f}) scale({s:.3f})"><circle cx="452" cy="200" r="182" fill="{C["teal"]}"/>{subject(kind)}</g>'

    def svg(self, title, alt, body):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" viewBox="0 0 {self.w} {self.h}" role="img" lang="{self.lang}" font-family="\'DM Sans\', sans-serif">'
                f'<title>{escape(title)}</title><desc>{escape(alt)}</desc>{self.sky()}{body}</svg>')

    def sky(self):
        clear, self.clear = self.clear, []
        return ground(self.w, self.h, clear)

    def panel(self, p, i, total, address=''):
        w, h, side, t, flat = self.w, self.h, self.side, self.t, self.w > self.h
        width = (w - 2 * side) * (.56 if flat else 1)
        many = LOOK['limits']['words']
        if len(p['words'].split()) > many: raise ValueError(f'More than {many} words: {p["words"]}')
        lw = 330 if not flat else round(w * .19)
        out = [logo(side, self.top, lw)]
        lh = lw * 76 / 348
        if total > 1: out.append(self.text(w - side, self.top + lh * .66, f'{i} / {total}', t['label'], 'mint', 700, 'end'))
        size = t['heading']
        while len(head := self.rows(p['heading'], size, 700, width)) > LOOK['limits']['heading_lines']:
            size -= 2
            if size < t['heading'] * .7: raise ValueError('Shorten the heading: ' + p['heading'])
        rows = self.rows(p['words'], t['words'], 500, width) + ([address] if address else [])
        foot = h - self.bottom - (24 if total > 1 else 0)
        if flat:
            block = t['label'] * 1.2 + len(head) * size * 1.08 + t['words'] * .9 + len(rows) * t['words'] * 1.34
            y = self.top + lh + (foot - self.top - lh - block) / 2 + t['label']
        else: y = self.top + lh + t['label'] * 2
        out.append(self.text(side, y, p['label'], t['label'], 'mint', 700))
        y += size * 1.12
        for row in head: out.append(self.text(side, y, row, size, 'snow', 700)); y += size * 1.08
        start = y + t['words'] * .75 if flat else foot - (len(rows) - 1) * t['words'] * 1.34 - t['words'] * .3
        for n, row in enumerate(rows): out.append(self.text(side, start + n * t['words'] * 1.34, row, t['words'], *(('mint', 700) if address and n == len(rows) - 1 else ('snow', 500))))
        if flat:
            left = side + width + 30
            out.append(self.put(p, left, self.top + lh, w - left - side * .5, foot - self.top - lh, 2.2))
        else:
            under = y - size * .7
            out.append(self.put(p, side, under, w - 2 * side, start - t['words'] * 1.3 - under, 2))
        if total > 1:
            out.append(f'<rect x="{side}" y="{h - self.bottom + 6}" width="{w - 2 * side}" height="8" rx="4" fill="{C["teal"]}"/>'
                       f'<rect x="{side}" y="{h - self.bottom + 6}" width="{(w - 2 * side) * i / total:.0f}" height="8" rx="4" fill="{C["mint"]}"/>')
        return self.svg(p['heading'], p['alt'], ''.join(out))

    def words(self, s, size, y, most=2):
        least = size * .75
        rows = self.rows(s, size, 700, self.w - 2 * self.side)
        while len(rows) > most and size > least: size -= 2; rows = self.rows(s, size, 700, self.w - 2 * self.side)
        if len(rows) > most: raise ValueError(f'More than {most} lines: {s}')
        return ''.join(self.text(self.w / 2, y + n * size * 1.2, r, size, 'snow', 700, 'middle') for n, r in enumerate(rows))

    def frame(self, p):
        size = LOOK['letters']['video_words']; under = self.top + size * 2.5
        return self.svg(p['words'], p['alt'], self.words(p['words'], size, self.top + size * .8)
                        + self.put(p, self.side, under, self.w - 2 * self.side, self.h - self.bottom - under, 2.1))

    def first(self, title):          # the bird of the logo, large
        s = self.w / (420 if self.w < self.h else 560) * 2.2 / 2
        s = min(s * 2, 6)
        y = self.h * (.5 if self.w < self.h else .46)
        return self.svg(title, 'SGit Send: ' + title,
                        f'<g transform="translate({self.w / 2 - 33 * s:.0f} {y - 64 * s - 60:.0f}) scale({s:.2f})">{BIRD}</g>' + self.words(title, self.t['heading'] - 8, y + 90, 3))

    def last(self, address):
        width = self.w * (.68 if self.w < self.h else .4); y = self.h * .42
        return self.svg('SGit Send', f'SGit Send, {address}',
                        logo(self.w / 2 - width / 2, y, width) + self.text(self.w / 2, y + width * .218 + 110, address, 58, 'snow', 500, 'middle'))


def story(path, out):
    from playwright.sync_api import sync_playwright
    s = json.loads(Path(path).read_text(encoding='utf8'))
    parts = s.get('panels') or s['frames']
    for n, p in enumerate(parts, 1):
        for key in ('words', 'alt') + (('label', 'heading') if 'panels' in s else ()):
            if not str(p.get(key, '')).strip(): raise ValueError(f'Part {n} has no "{key}"')
        if p.get('picture'): p['picture'] = Path(path).parent / p['picture']; continue
        if p.get('draw') in REDRAWN: raise ValueError(f'Part {n}: "{p["draw"]}" redraws a picture of Send. Show the real one: "picture": "file.webp"')
        if p.get('draw') not in KINDS: raise ValueError(f'Part {n}: no drawing "{p.get("draw")}". There are: {", ".join(KINDS)}')
    low, high = LOOK['limits']['panels']
    if s['kind'] == 'carousel' and not low <= len(parts) <= high: raise ValueError(f'A carousel has {low} to {high} panels')
    if s['kind'] == 'picture' and len(parts) != 1: raise ValueError('A picture has one panel')
    if s['kind'] != 'picture' and not s.get('address'): raise ValueError('Say where to go: "address": "send.sgit.ai"')
    if check(): raise SystemExit('look.json does not pass its own check')
    faces = ''.join(f'@font-face{{font-family:"DM Sans";font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode((HERE / f).read_bytes()).decode()})}}' for w, f in LOOK['letters']['files'].items())
    out = Path(out); out.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROME') or None)
        page = browser.new_page(offline=True)
        page.set_content(f'<style>{faces}</style>')
        for w in LOOK['letters']['files']:
            if not page.evaluate('async w => (await document.fonts.load(w + " 40px \'DM Sans\'")).length', w): raise SystemExit('The letters did not load')
        for fmt in s['formats']:
            d = Draw(page, fmt); d.lang = s.get('lang', 'en')
            if s['kind'] == 'video': art = [d.first(s['title'])] + [d.frame(p) for p in parts] + [d.last(s['address'])]
            else: art = [d.panel(p, i, len(parts), s['address'] if s['kind'] == 'carousel' and i == len(parts) else '') for i, p in enumerate(parts, 1)]
            shot = browser.new_page(viewport={'width': d.w, 'height': d.h}, offline=True)
            css = f'<style>{faces}@page{{size:{d.w}px {d.h}px;margin:0}}body{{margin:0}}svg{{display:block;break-after:page}}svg:last-child{{break-after:auto}}</style>'
            for i, svg in enumerate(art, 1):
                shot.set_content(css + svg); shot.evaluate('document.fonts.ready')
                shot.screenshot(path=out / f'{fmt}-{i:02}.png')
            if s['kind'] == 'carousel':
                shot.set_content(css + ''.join(art)); shot.evaluate('document.fonts.ready')
                shot.pdf(path=out / f'{fmt}.pdf', print_background=True, prefer_css_page_size=True, tagged=True)
            shot.close(); print(f'{fmt}: {len(art)} drawn')
        browser.close()
    lines = [f'{i}. {p.get("heading", p["words"])}\n{p["words"] if "heading" in p else ""}\n{p["alt"]}'.replace('\n\n', '\n') for i, p in enumerate(parts, 1)]
    (out / 'descriptions.txt').write_text('\n\n'.join(lines + ([s['address']] if s.get('address') else [])) + '\n', encoding='utf8')


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['--check'] and len(a) < 3: sys.exit(1 if check(*a[1:]) else 0)
    if len(a) != 2: sys.exit(__doc__)
    story(*a)
