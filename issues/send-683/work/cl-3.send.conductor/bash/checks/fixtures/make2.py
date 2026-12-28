# Test fixtures only: (1) a picture as colour type 2 or 6 with the five filters in turn; (2) small PNGs with
# stored and fixed-Huffman deflate blocks, and a palette with tRNS.
import sys, zlib, struct
from PIL import Image
def chunk(t, d): return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d))
def paeth(a, b, c):
    p = a + b - c; pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
    return a if pa <= pb and pa <= pc else (b if pb <= pc else c)
def filt(rows, bpp):
    raw = bytearray(); prev = bytes(len(rows[0]))
    for y, r in enumerate(rows):
        f = y % 5; raw.append(f)
        for i, x in enumerate(r):
            a = r[i - bpp] if i >= bpp else 0; b = prev[i]; c = prev[i - bpp] if i >= bpp else 0
            raw.append((x - (0, a, b, (a + b) // 2, paeth(a, b, c))[f]) & 255)
        prev = r
    return bytes(raw)
def png(W, H, ct, data, extra=b''):
    return b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', W, H, 8, ct, 0, 0, 0)) + extra + chunk(b'IDAT', data) + chunk(b'IEND', b'')
mode = sys.argv[1]
if mode in ('rgb', 'rgba'):
    im = Image.open(sys.argv[2]).convert('RGBA' if mode == 'rgba' else 'RGB'); W, H = im.size; bpp = 4 if mode == 'rgba' else 3
    b = im.tobytes(); rows = [b[y * W * bpp:(y + 1) * W * bpp] for y in range(H)]
    open(sys.argv[3], 'wb').write(png(W, H, 6 if mode == 'rgba' else 2, zlib.compress(filt(rows, bpp), 6)))
else:
    out = sys.argv[2]
    im = Image.open(sys.argv[3]).convert('RGB').crop((100, 600, 180, 680)); W, H = im.size
    b = im.tobytes(); rows = [b[y * W * 3:(y + 1) * W * 3] for y in range(H)]; raw = filt(rows, 3)
    open(out + '/s0.png', 'wb').write(png(W, H, 2, zlib.compress(raw, 0)))
    c = zlib.compressobj(9, zlib.DEFLATED, 15, 9, zlib.Z_FIXED); open(out + '/s1.png', 'wb').write(png(W, H, 2, c.compress(raw) + c.flush()))
    # stored, then fixed, then dynamic blocks in one stream
    c = zlib.compressobj(0); d = c.compress(raw[:5000]) + c.flush(zlib.Z_FULL_FLUSH)
    c.params(9, zlib.Z_FIXED) if hasattr(c, 'params') else None
    d += c.compress(raw[5000:12000]) + c.flush(zlib.Z_FULL_FLUSH)
    c.params(9, zlib.Z_DEFAULT_STRATEGY) if hasattr(c, 'params') else None
    d += c.compress(raw[12000:]) + c.flush()
    open(out + '/s2.png', 'wb').write(png(W, H, 2, d))
    txt = ''.join('%02x%02x%02x' % tuple(b[i:i + 3]) for i in range(0, len(b), 3)) + '\n'
    for n in ('s0', 's1', 's2'): open(out + '/' + n + '.txt', 'w').write(txt)
    # palette with tRNS: index 1 half transparent, index 2 transparent
    pal = [(10, 20, 30), (200, 100, 50), (0, 0, 255), (250, 250, 250)]
    idx = [[(x // 10 + y // 10) % 4 for x in range(W)] for y in range(H)]
    rows3 = [bytes(r) for r in idx]
    extra = chunk(b'PLTE', b''.join(bytes(p) for p in pal)) + chunk(b'tRNS', bytes([255, 128, 0]))
    open(out + '/s3.png', 'wb').write(png(W, H, 3, zlib.compress(filt(rows3, 1), 9), extra))
    alpha = [255, 128, 0, 255]
    def over(p, a): return tuple((v * a + 255 * (255 - a) + 127) // 255 for v in p)
    open(out + '/s3.txt', 'w').write(''.join('%02x%02x%02x' % over(pal[i], alpha[i]) for r in idx for i in r) + '\n')
