"""Read the existing 28 December bundle locally. Write no files."""
import hashlib
import json
import sys
from pathlib import Path

import pymupdf
from PIL import Image, ImageChops, ImageStat


def require(ok, message):
    if not ok:
        raise ValueError(message)


def closest(page, cards):
    scores = sorted((sum(ImageStat.Stat(ImageChops.difference(page, im)).mean) / 3, i)
                    for i, im in enumerate(cards, 1))
    require(scores[0][0] < scores[1][0], 'ambiguous visual match')
    return scores[0][1]


def check(folder):
    records = json.loads((folder / 'files.json').read_text(encoding='utf8'))['files']
    names = sorted(x['name'] for x in records)
    require(len(names) == 11 and names[-1] == 'ten-home-pages.pdf', 'expected ten designs and one PDF')
    for i, name in enumerate(names[:-1], 1):
        require(name.startswith(f'{i:02d}-') and name.endswith('.jpg')
                and Path(name).name == name, f'check design {i}')
    for row in records:
        name = row['name']
        data = (folder / name).read_bytes()
        require(len(data) == row['bytes'] and hashlib.sha256(data).hexdigest() == row['sha256'], name)
    cards = []
    for name in names[:-1]:
        with Image.open(folder / name) as im:
            require(im.size == (1080, 1350), name)
            cards.append(im.convert('RGB').resize((108, 135)))
    with pymupdf.open(folder / names[-1]) as doc:
        require(len(doc) == 13, 'check page count')
        for i, page in enumerate(doc, 1):
            require(abs(page.rect.width / page.rect.height - .8) < .001, f'page {i} aspect')
            if 3 <= i <= 12:
                pix = page.get_pixmap(colorspace=pymupdf.csRGB, alpha=False)
                thumb = Image.frombytes('RGB', (pix.width, pix.height), pix.samples).resize((108, 135))
                match = closest(thumb, cards)
                require(match == i - 2, f'PDF page {i} looks closest to design {match}')
    print('11 manifest entries, 10 sizes, 13 PDF pages and 10 nearest matches passed')


if __name__ == '__main__':
    check(Path(sys.argv[1]))
