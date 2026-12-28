# Fixture only: made-up secrets of kind 17 (README.md section 4), as decimal bytes, one a line: name|bytes
import os, binascii
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
def make(text, name=b'', end=0, limit=0, first=0x11, tamper=False):
    key, iv = os.urandom(32), os.urandom(12)
    head = bytes([first]) + end.to_bytes(3, 'big') + bytes([limit])
    ct = AESGCM(key).encrypt(iv, bytes([len(name)]) + name + text, head)
    if tamper: ct = bytes([ct[0] ^ 1]) + ct[1:]
    m = head + key + iv + ct
    return m + binascii.crc_hqx(m, 0xffff).to_bytes(2, 'big')
cases = {
  'good': make('Made up, with é.\r\nA second line.'.encode()),
  'tampered': make(b'Never shown.', tamper=True),
  'ended': make(b'Never shown.', end=1700000000 // 900),
  'limit': make(b'Never shown.', limit=3),
  'signed': make(b'c2lnbmVk\nname\nThe secret part.', name=b'signed'),
  'file': make(b'1\nwhere\nKEY', name=b'file'),
  'newer': make(b'Never shown.', first=0x21),
}
m = bytearray(cases['good']); m[60] ^= 1; cases['crc'] = bytes(m)
for k, v in cases.items(): print(k + '|' + ' '.join(map(str, v)))
