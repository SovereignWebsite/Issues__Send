"""formula.py: reads a ring card by the formula alone, with nothing from ring.mjs, to show that the formula is all that one needs.

python3 formula.py card.png        a whole card, of any size, not cut off. Needs Pillow. Prints the locked bytes in base64url, as "s.…"

It does not repair anything, so it is for a clean picture. ring.mjs finds the card by its moons, and repairs it."""
import base64, binascii, math, sys
from PIL import Image

card = Image.open(sys.argv[1]).convert('RGB'); k = card.width / 1600                            # the plan of the card is 1600 x 2000
pixel = lambda x, y: card.getpixel((min(card.width - 1, int(x * k)), min(card.height - 1, int(y * k))))
KEY = [pixel(x, 1764) for x in (150, 316, 482, 648)]                                            # 1. the colour key: 00, 01, 10, 11
IN, OUT, PLANET, FLAT, TILT = 392, 738, 296, .64, -.32


def marks(tracks):                                                                              # 2. clockwise from behind the planet, inside to outside
    high = (OUT - IN) / tracks
    for i in range(tracks):
        r = IN + i * high; s = math.sqrt((1 - ((PLANET + 10) / r) ** 2) / (1 - FLAT ** 2)); hidden = 0 if s >= 1 else math.pi / 2 - math.asin(s)
        whole = 2 * math.pi - 2 * hidden; n = math.floor(whole * (r + high / 2) / high + .5)
        for j in range(n):
            t = -math.pi / 2 + hidden + whole * (j + .5) / n; x, y = (r + high / 2) * math.cos(t), FLAT * (r + high / 2) * math.sin(t)
            yield 800 + x * math.cos(TILT) - y * math.sin(TILT), 1000 + x * math.sin(TILT) + y * math.cos(TILT)


for tracks in (8, 10, 12, 14, 17, 20, 24, 28, 33, 39):
    pairs = [min(range(4), key=lambda i: sum((a - b) ** 2 for a, b in zip(KEY[i], pixel(*m)))) for m in marks(tracks)]
    total = len(pairs) // 4; coded = [pairs[4 * i] << 6 | pairs[4 * i + 1] << 4 | pairs[4 * i + 2] << 2 | pairs[4 * i + 3] for i in range(total)]      # four marks are a byte
    s = 0x5347                                                                                  # 3. take off the public pattern, and put the blocks in their order
    for i in range(total):
        s ^= s << 13 & 0xffffffff; s ^= s >> 17; s ^= s << 5 & 0xffffffff; coded[i] ^= s & 255
    blocks = max(1, math.ceil(total / 255)); length = total // blocks; plain = [coded[i * blocks + b] for b in range(blocks) for i in range(length - 64)]
    size = plain[0] << 8 | plain[1]; data = bytes(plain[6:6 + size])
    if size and binascii.crc32(bytes([1, *plain[:2]]) + data) == int.from_bytes(bytes(plain[2:6]), 'big'):      # 4. the checksum says that it is right
        print('s.' + base64.urlsafe_b64encode(data).decode().rstrip('=')); sys.exit()
sys.exit('Not read. Is it a whole card, and a clean one?')
