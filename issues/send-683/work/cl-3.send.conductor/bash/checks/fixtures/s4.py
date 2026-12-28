# Fixture only: a PNG whose zlib stream has dynamic, then stored, then dynamic blocks (random rows in the middle).
import zlib, struct, random, sys
def chunk(t, d): return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d))
W, H = 300, 300
random.seed(5)
rows = []
for y in range(H):
    if 100 <= y < 200: rows.append(bytes(random.randrange(256) for _ in range(W * 3)))
    else: rows.append(bytes((((x * 7) ^ (y * 13)) // 5 + random.randrange(3)) % 256 for x in range(W * 3)))
raw = b''.join(b'\0' + r for r in rows)
out = sys.argv[1] + '/'
open(out + 's4.png', 'wb').write(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', W, H, 8, 2, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b''))
open(out + 's4.txt', 'w').write(''.join(r.hex() for r in rows) + '\n')
