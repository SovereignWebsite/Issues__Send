package main

// Tests of the parts against published vectors, before they are used:
// AES-256 (FIPS-197, appendix C.3), GCM (the test cases of McGrew and
// Viega, "The Galois/Counter Mode of Operation"), PBKDF2-HMAC-SHA-256
// (RFC 7914, section 11), CRC-16/CCITT-FALSE and CRC-32 (the check value of
// "123456789"), Reed-Solomon (round trip), and the mark positions against
// `check` in drawings.json.

import (
	"bytes"
	"crypto/aes"
	"crypto/cipher"
	"crypto/pbkdf2"
	"crypto/sha256"
	"encoding/hex"
	"hash/crc32"
	"math"
	"math/rand"
	"testing"
)

func unhex(t *testing.T, s string) []byte {
	t.Helper()
	b, err := hex.DecodeString(s)
	if err != nil {
		t.Fatal(err)
	}
	return b
}

func TestAES256FIPS197(t *testing.T) {
	key := unhex(t, "000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f")
	pt := unhex(t, "00112233445566778899aabbccddeeff")
	want := unhex(t, "8ea2b7ca516745bfeafc49904b496089")
	c, err := aes.NewCipher(key)
	if err != nil {
		t.Fatal(err)
	}
	got := make([]byte, 16)
	c.Encrypt(got, pt)
	if !bytes.Equal(got, want) {
		t.Fatalf("AES-256 encrypt: got %x want %x", got, want)
	}
	back := make([]byte, 16)
	c.Decrypt(back, got)
	if !bytes.Equal(back, pt) {
		t.Fatalf("AES-256 decrypt: got %x", back)
	}
}

func TestGCMVectors(t *testing.T) {
	cases := []struct{ name, k, iv, p, a, c, tag string }{
		{"test case 13", "0000000000000000000000000000000000000000000000000000000000000000", "000000000000000000000000", "", "", "", "530f8afbc74536b9a963b4f1c4cb738b"},
		{"test case 14", "0000000000000000000000000000000000000000000000000000000000000000", "000000000000000000000000", "00000000000000000000000000000000", "", "cea7403d4d606b6e074ec5d3baf39d18", "d0d1c8a799996bf0265b98b5d48ab919"},
		{"test case 16", "feffe9928665731c6d6a8f9467308308feffe9928665731c6d6a8f9467308308", "cafebabefacedbaddecaf888",
			"d9313225f88406e5a55909c5aff5269a86a7a9531534f7da2e4c303d8a318a721c3c0c95956809532fcf0e2449a6b525b16aedf5aa0de657ba637b39",
			"feedfacedeadbeeffeedfacedeadbeefabaddad2",
			"522dc1f099567d07f47f37a32a84427d643a8cdcbfe5c0c97598a2bd2555d1aa8cb08e48590dbb3da7b08b1056828838c5f61e6393ba7a0abcc9f662",
			"76fc6ece0f4e1768cddf8853bb2d551b"},
	}
	for _, tc := range cases {
		k, iv, p, a := unhex(t, tc.k), unhex(t, tc.iv), unhex(t, tc.p), unhex(t, tc.a)
		want := append(unhex(t, tc.c), unhex(t, tc.tag)...)
		blk, _ := aes.NewCipher(k)
		g, _ := cipher.NewGCM(blk)
		got := g.Seal(nil, iv, p, a)
		if !bytes.Equal(got, want) {
			t.Fatalf("%s: seal got %x want %x", tc.name, got, want)
		}
		// The reader's own function, nonce in front.
		pt, ok := gcmOpen(k, append(append([]byte{}, iv...), want...), a)
		if !ok || !bytes.Equal(pt, p) {
			t.Fatalf("%s: gcmOpen failed", tc.name)
		}
		// A changed tag gives no text.
		bad := append(append([]byte{}, iv...), want...)
		bad[len(bad)-1] ^= 1
		if pt, ok := gcmOpen(k, bad, a); ok || pt != nil {
			t.Fatalf("%s: a changed tag was accepted", tc.name)
		}
		// Changed additional data gives no text.
		if _, ok := gcmOpen(k, append(append([]byte{}, iv...), want...), append(a, 0)); ok {
			t.Fatalf("%s: changed additional data was accepted", tc.name)
		}
	}
}

func TestPBKDF2RFC7914(t *testing.T) {
	got, err := pbkdf2.Key(sha256.New, "passwd", []byte("salt"), 1, 64)
	if err != nil {
		t.Fatal(err)
	}
	want := unhex(t, "55ac046e56e3089fec1691c22544b605f94185216dde0465e68b9d57c20dacbc49ca9cccf179b645991664b39d77ef317c71b845b1e30bd509112041d3a19783")
	if !bytes.Equal(got, want) {
		t.Fatalf("PBKDF2: got %x", got)
	}
}

func TestChecksums(t *testing.T) {
	if c := crc16([]byte("123456789")); c != 0x29b1 {
		t.Fatalf("CRC-16/CCITT-FALSE: got %04x want 29b1", c)
	}
	if c := crc32.ChecksumIEEE([]byte("123456789")); c != 0xcbf43926 {
		t.Fatalf("CRC-32: got %08x", c)
	}
}

func TestReedSolomon(t *testing.T) {
	rng := rand.New(rand.NewSource(1))
	for _, L := range []int{65, 100, 200, 255} {
		msg := make([]byte, L-nsym)
		rng.Read(msg)
		cw := append(append([]byte{}, msg...), rsEncode(msg)...)
		clean := append([]byte{}, cw...)
		if n, err := rsDecode(append([]byte{}, cw...)); err != nil || n != 0 {
			t.Fatalf("L=%d: a clean block: %v %d", L, err, n)
		}
		for _, nerr := range []int{1, 5, 32} {
			bad := append([]byte{}, clean...)
			for _, i := range rng.Perm(L)[:nerr] {
				bad[i] ^= byte(1 + rng.Intn(255))
			}
			n, err := rsDecode(bad)
			if err != nil || n != nerr || !bytes.Equal(bad, clean) {
				t.Fatalf("L=%d, %d errors: %v, repaired %d", L, nerr, err, n)
			}
		}
	}
}

func TestPatternRoundTrip(t *testing.T) {
	b := []byte("some bytes")
	if !bytes.Equal(unpattern(unpattern(b)), b) {
		t.Fatal("the pattern is not its own inverse")
	}
}

func TestMarkPositions(t *testing.T) {
	for _, c := range drawings.Check {
		var d *drawingDef
		for i := range drawings.Drawings {
			if drawings.Drawings[i].ID == c.ID {
				d = &drawings.Drawings[i]
			}
		}
		if d == nil {
			t.Fatalf("no drawing %q", c.ID)
		}
		ms, rows := markCentres(d.Patches, c.Size)
		if rows != c.Rows || len(ms) != c.Marks {
			t.Fatalf("%s: rows %d marks %d, want %d %d", c.ID, rows, len(ms), c.Rows, c.Marks)
		}
		f, l := ms[0], ms[len(ms)-1]
		if math.Abs(f.x-c.First[0]) > 0.01 || math.Abs(f.y-c.First[1]) > 0.01 ||
			math.Abs(l.x-c.Last[0]) > 0.01 || math.Abs(l.y-c.Last[1]) > 0.01 {
			t.Fatalf("%s: first %v last %v, want %v %v", c.ID, f, l, c.First, c.Last)
		}
	}
}

func TestHomography(t *testing.T) {
	dst := [4][2]float64{{75, 307.5}, {1125, 307.5}, {1125, 1200}, {75, 1200}}
	H, ok := solveHomography(planFinders, dst)
	if !ok {
		t.Fatal("no map")
	}
	x, y := H.apply(800, 1000)
	if math.Abs(x-600) > 1e-6 || math.Abs(y-750) > 1e-6 {
		t.Fatalf("got %v %v", x, y)
	}
}

func TestCleanText(t *testing.T) {
	if got := clean("a\x1b[31mb\u202ec\nd"); got != "a\\u001b[31mb\\u202ec\nd" {
		t.Fatalf("got %q", got)
	}
}
