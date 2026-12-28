package main

import (
	"bytes"
	"crypto/aes"
	"crypto/cipher"
	"encoding/hex"
	"math"
	"testing"
)

func unhex(t *testing.T, s string) []byte {
	b, err := hex.DecodeString(s)
	if err != nil {
		t.Fatal(err)
	}
	return b
}

// AES-256-GCM, test cases 13, 14 and 16 of McGrew and Viega, "The Galois/Counter
// Mode of Operation (GCM)" (the vectors that NIST's GCM page also lists).
func TestAESGCMPublishedVectors(t *testing.T) {
	cases := []struct{ k, iv, p, a, c, tag string }{
		{"0000000000000000000000000000000000000000000000000000000000000000", "000000000000000000000000", "", "", "", "530f8afbc74536b9a963b4f1c4cb738b"},
		{"0000000000000000000000000000000000000000000000000000000000000000", "000000000000000000000000", "00000000000000000000000000000000", "", "cea7403d4d606b6e074ec5d3baf39d18", "d0d1c8a799996bf0265b98b5d48ab919"},
		{"feffe9928665731c6d6a8f9467308308feffe9928665731c6d6a8f9467308308", "cafebabefacedbaddecaf888",
			"d9313225f88406e5a55909c5aff5269a86a7a9531534f7da2e4c303d8a318a721c3c0c95956809532fcf0e2449a6b525b16aedf5aa0de657ba637b39",
			"feedfacedeadbeeffeedfacedeadbeefabaddad2",
			"522dc1f099567d07f47f37a32a84427d643a8cdcbfe5c0c97598a2bd2555d1aa8cb08e48590dbb3da7b08b1056828838c5f61e6393ba7a0abcc9f662",
			"76fc6ece0f4e1768cddf8853bb2d551b"},
	}
	for i, c := range cases {
		blk, _ := aes.NewCipher(unhex(t, c.k))
		g, _ := cipher.NewGCM(blk)
		got := g.Seal(nil, unhex(t, c.iv), unhex(t, c.p), unhex(t, c.a))
		want := append(unhex(t, c.c), unhex(t, c.tag)...)
		if !bytes.Equal(got, want) {
			t.Errorf("case %d: got %x want %x", i, got, want)
		}
	}
}

// The secret puts the nonce in front and the tag at the end, with the first 5 bytes
// as additional data: check that layout with test case 16's key, nonce and AAD shape.
func TestSecretLayout(t *testing.T) {
	key := unhex(t, "feffe9928665731c6d6a8f9467308308feffe9928665731c6d6a8f9467308308")
	nonce := unhex(t, "cafebabefacedbaddecaf888")
	s, err := sealOpen(key, nonce, "", "Made-up text.")
	if err != nil {
		t.Fatal(err)
	}
	if len(s) != 5+32+12+1+13+16+2 || s[0] != 17 || !bytes.Equal(s[5:37], key) || !bytes.Equal(s[37:49], nonce) {
		t.Fatalf("layout: %x", s)
	}
	blk, _ := aes.NewCipher(key)
	g, _ := cipher.NewGCM(blk)
	ct := g.Seal(nil, nonce, append([]byte{0}, "Made-up text."...), []byte{17, 0, 0, 0, 0})
	if !bytes.Equal(s[49:len(s)-2], ct) {
		t.Fatal("ciphertext differs")
	}
	if name, text, err := openSecret(s); err != nil || name != "" || text != "Made-up text." {
		t.Fatal(name, text, err)
	}
}

// Check values from the catalogue of CRCs: "123456789".
func TestCRCPublishedVectors(t *testing.T) {
	if c := crc32IEEE([]byte("123456789")); c != 0xCBF43926 {
		t.Errorf("crc32 %08x", c)
	}
	if c := crc16([]byte("123456789")); c != 0x29B1 {
		t.Errorf("crc16 %04x", c)
	}
	// and the PNG IEND chunk, whose CRC is AE 42 60 82 in every PNG
	if c := crc32IEEE([]byte("IEND")); c != 0xAE426082 {
		t.Errorf("IEND %08x", c)
	}
}

// Reed-Solomon over GF(256) with 0x11d and roots a^0 .. : the same code as QR codes.
// Version 1-M "HELLO WORLD", with 10 repair bytes, as in the published QR tutorial
// (thonky.com, "Error Correction Coding").
func TestReedSolomonPublishedVector(t *testing.T) {
	msg := []byte{32, 91, 11, 120, 209, 114, 220, 77, 67, 64, 236, 17, 236, 17, 236, 17}
	want := []byte{196, 35, 39, 119, 235, 215, 231, 226, 93, 23}
	if got := rsEncode(msg, 10); !bytes.Equal(got, want) {
		t.Errorf("got %v want %v", got, want)
	}
	cw := append(append([]byte{}, msg...), rsEncode(msg, 64)...)
	for i, s := range rsSyndromes(cw, 64) {
		if s != 0 {
			t.Fatalf("syndrome %d is %d", i, s)
		}
	}
	cw[3] ^= 1
	if s := rsSyndromes(cw, 64); s[0] == 0 && s[1] == 0 {
		t.Fatal("a change is not seen")
	}
}

func TestXorshiftFirstBytes(t *testing.T) {
	// computed by hand from the rule: s = 0x5347, then s ^= s<<13, s ^= s>>17, s ^= s<<5
	s := uint32(0x5347)
	s ^= s << 13
	s ^= s >> 17
	s ^= s << 5
	b := []byte{0}
	xorshiftPattern(b)
	if b[0] != byte(s) {
		t.Fatal(b[0], byte(s))
	}
}

func TestStripRoundTrip(t *testing.T) {
	for _, n := range []int{1, 40, 100, 300, 900, 2400} {
		data := make([]byte, n)
		for i := range data {
			data[i] = byte(i*7 + 3)
		}
		g, r, d, err := stripGrid(data)
		if err != nil {
			t.Fatal(n, err)
		}
		if d%8 != 0 || r < 8 || r > 160 {
			t.Fatal("size", r, d)
		}
		// the marks and the version cells
		for y := 0; y < r; y++ {
			if !bytes.Equal(g[y+2][2:10], startMark) || !bytes.Equal(g[y+2][10+d:18+d], endMark) {
				t.Fatal("marks")
			}
		}
		got, err := readOwnGrid(g, r, d)
		if err != nil || !bytes.Equal(got, data) {
			t.Fatal(n, err)
		}
	}
}

func TestVersionCells(t *testing.T) {
	cells, err := dataCells([]byte("x"), 24, 16)
	if err != nil {
		t.Fatal(err)
	}
	// 0001 1110, dark is 1 (colour 0), light is 0 (colour 3), three times
	want := []byte{3, 3, 3, 0, 0, 0, 0, 3}
	for i := 0; i < 3; i++ {
		if !bytes.Equal(cells[i*8:i*8+8], want) {
			t.Fatal(cells[:24])
		}
	}
	if !bytes.Equal(cells[24:32], []byte{0, 1, 2, 3, 0, 1, 2, 3}) || !bytes.Equal(cells[len(cells)-8:], []byte{0, 1, 2, 3, 0, 1, 2, 3}) {
		t.Fatal("colour cells")
	}
}

func TestHalves(t *testing.T) {
	s, _ := newOpenSecret("k7mz", "Made-up halves.")
	part, key := halves(s, "k7mz")
	if string(part[:9]) != "part.k7mz" || string(key[:8]) != "key.k7mz" || len(key) != 40 || len(part) != len(s)-32+9 {
		t.Fatal("shape")
	}
	j, err := joinHalves(part, key)
	if err != nil || !bytes.Equal(j, s) {
		t.Fatal(err)
	}
	if name, text, err := openSecret(j); err != nil || name != "k7mz" || text != "Made-up halves." {
		t.Fatal(name, text, err)
	}
}

// The places of the marks against `check` in drawings.json.
func TestMarkPlacesAgainstCheck(t *testing.T) {
	df, err := loadDrawings("drawings.json")
	if err != nil {
		t.Fatal(err)
	}
	for _, c := range df.Check {
		for _, d := range df.Drawings {
			if d.ID != c.ID {
				continue
			}
			m, rows, err := markPlaces(d.Patches, c.Size)
			if err != nil {
				t.Fatal(err)
			}
			if rows != c.Rows || len(m) != c.Marks {
				t.Errorf("%s: rows %d marks %d, want %d %d", c.ID, rows, len(m), c.Rows, c.Marks)
				continue
			}
			f, l := m[0], m[len(m)-1]
			if math.Abs(f.x-c.First[0]) > 0.01 || math.Abs(f.y-c.First[1]) > 0.01 || math.Abs(l.x-c.Last[0]) > 0.01 || math.Abs(l.y-c.Last[1]) > 0.01 {
				t.Errorf("%s: first %v last %v", c.ID, f, l)
			}
		}
	}
}
