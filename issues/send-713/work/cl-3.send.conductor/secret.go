package main

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"errors"
)

const letters = "abcdefghjkmnpqrstuvwxyz23456789"

// inner is what AES-GCM encrypts: 1 byte the length of a name, the name, the text.
func inner(name, text string) ([]byte, error) {
	if len(name) > 32 {
		return nil, errors.New("name too long")
	}
	b := []byte{byte(len(name))}
	b = append(b, name...)
	return append(b, text...), nil
}

// sealOpen makes a secret of kind 17 with the given key and nonce:
// 17, end (3 bytes, 0 = none), 0, key (32), nonce (12), ciphertext and tag, CRC-16.
func sealOpen(key, nonce []byte, name, text string) ([]byte, error) {
	if len(key) != 32 || len(nonce) != 12 {
		return nil, errors.New("bad key or nonce size")
	}
	pt, err := inner(name, text)
	if err != nil {
		return nil, err
	}
	head := []byte{17, 0, 0, 0, 0}
	blk, err := aes.NewCipher(key)
	if err != nil {
		return nil, err
	}
	gcm, err := cipher.NewGCM(blk)
	if err != nil {
		return nil, err
	}
	out := append([]byte{}, head...)
	out = append(out, key...)
	out = append(out, nonce...)
	out = gcm.Seal(out, nonce, pt, head)
	c := crc16(out)
	return append(out, byte(c>>8), byte(c)), nil
}

func newOpenSecret(name, text string) ([]byte, error) {
	key := make([]byte, 32)
	nonce := make([]byte, 12)
	if _, err := rand.Read(key); err != nil {
		return nil, err
	}
	if _, err := rand.Read(nonce); err != nil {
		return nil, err
	}
	return sealOpen(key, nonce, name, text)
}

func randomLetters() (string, error) {
	b := make([]byte, 4)
	r := make([]byte, 4)
	for i := range b {
		for {
			if _, err := rand.Read(r[:1]); err != nil {
				return "", err
			}
			if int(r[0]) < 248 { // 248 = 8 x 31, no bias
				b[i] = letters[int(r[0])%len(letters)]
				break
			}
		}
	}
	return string(b), nil
}

// halves splits a secret of kind 17 into `part.` + letters + secret without its key,
// and `key.` + letters + the key. The CRC-16 stays the one of the whole secret.
func halves(secret []byte, mark string) (part, key []byte) {
	part = append([]byte("part."+mark), secret[:5]...)
	part = append(part, secret[37:]...)
	key = append([]byte("key."+mark), secret[5:37]...)
	return
}

// openSecret checks and opens a secret of kind 17 (for the tests).
func openSecret(s []byte) (name, text string, err error) {
	if len(s) < 5+32+12+16+2 || s[0] != 17 {
		return "", "", errors.New("not a secret of kind 17")
	}
	n := len(s)
	if crc16(s[:n-2]) != uint16(s[n-2])<<8|uint16(s[n-1]) {
		return "", "", errors.New("checksum")
	}
	blk, _ := aes.NewCipher(s[5:37])
	gcm, _ := cipher.NewGCM(blk)
	pt, err := gcm.Open(nil, s[37:49], s[49:n-2], s[:5])
	if err != nil {
		return "", "", err
	}
	l := int(pt[0])
	return string(pt[1 : 1+l]), string(pt[1+l:]), nil
}

// joinHalves puts the key back after the fifth byte.
func joinHalves(part, key []byte) ([]byte, error) {
	if len(part) < 9 || string(part[:5]) != "part." || len(key) != 40 || string(key[:4]) != "key." || string(part[5:9]) != string(key[4:8]) {
		return nil, errors.New("not a pair")
	}
	s := append([]byte{}, part[9:14]...)
	s = append(s, key[8:]...)
	return append(s, part[14:]...), nil
}
