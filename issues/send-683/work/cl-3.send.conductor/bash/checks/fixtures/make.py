# Test fixtures only (not part of the reader): PNGs whose rows use the five filters in turn,
# colour types 2, 3 and 6, made from p13.png cut down, and the expected RGB (over white) as text.
import sys, zlib, struct
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGBA').crop((240, 700, 300, 760))  # 60x60 from the strip
W, H = im.size
def chunk(t, d): return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d))
def paeth(a, b, c):
    p = a + b - c; pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
    return a if pa <= pb and pa <= pc else (b if pb <= pc else c)
def png(rows, ct, bpp, extra=b''):
    raw = b''; prev = bytes(len(rows[0]))
    for y, r in enumerate(rows):
        f = y % 5; o = bytearray()
        for i, x in enumerate(r):
            a = r[i - bpp] if i >= bpp else 0; b = prev[i]; c = prev[i - bpp] if i >= bpp else 0
            o.append((x - [0, a, b, (a + b) // 2, paeth(a, b, c)][f]) & 255)
        raw += bytes([f]) + o; prev = r
    return b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', W, H, 8, ct, 0, 0, 0)) + extra + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b'')
px = list(im.getdata())
# make some alpha for type 6
px6 = [(r, g, b, (x * 37 + y * 11) % 256) for (r, g, b, _), x, y in ((p, i % W, i // W) for i, p in enumerate(px))]
rows2 = [bytes(v for p in px[y * W:(y + 1) * W] for v in p[:3]) for y in range(H)]
rows6 = [bytes(v for p in px6[y * W:(y + 1) * W] for v in p) for y in range(H)]
pal = sorted(set(p[:3] for p in px)); idx = {c: i for i, c in enumerate(pal)}
rows3 = [bytes(idx[p[:3]] for p in px[y * W:(y + 1) * W]) for y in range(H)]
plte = chunk(b'PLTE', b''.join(bytes(c) for c in pal))
open(out + '/t2.png', 'wb').write(png(rows2, 2, 3))
open(out + '/t3.png', 'wb').write(png(rows3, 3, 1, plte))
open(out + '/t6.png', 'wb').write(png(rows6, 6, 4))
def over(p): r, g, b, a = p; return tuple((v * a + 255 * (255 - a) + 127) // 255 for v in (r, g, b))
for name, ps in (('t2', [p[:3] for p in px]), ('t3', [p[:3] for p in px]), ('t6', [over(p) for p in px6])):
    open(out + '/' + name + '.txt', 'w').write(''.join('%02x%02x%02x' % p for p in ps) + '\n')
print(W, H, len(pal))
import random
random.seed(7)
pxn = [tuple(min(255, max(0, c + random.randint(-60, 60))) for c in p[:3]) + (random.randint(0, 255),) for p in px]
open(out + '/t6n.png', 'wb').write(png([bytes(v for p in pxn[y * W:(y + 1) * W] for v in p) for y in range(H)], 6, 4))
open(out + '/t6n.txt', 'w').write(''.join('%02x%02x%02x' % over(p) for p in pxn) + '\n')
open(out + '/t2n.png', 'wb').write(png([bytes(v for p in pxn[y * W:(y + 1) * W] for v in p[:3]) for y in range(H)], 2, 3))
open(out + '/t2n.txt', 'w').write(''.join('%02x%02x%02x' % p[:3] for p in pxn) + '\n')
