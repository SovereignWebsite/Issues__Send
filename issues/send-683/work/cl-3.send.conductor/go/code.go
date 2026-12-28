package main

// From coded bytes to data: the public pattern, the blocks, Reed-Solomon
// repair and the envelope with its CRC-32 (strip-1.md, "The coded bytes").

import (
	"errors"
	"hash/crc32"
)

var (
	errRepair   = errors.New("the repair failed")
	errEnvelope = errors.New("the envelope does not fit")
	errChecksum = errors.New("the checksum does not fit")
	errNewer    = errors.New("made by a newer version")
)

// unpattern XORs each byte with the low 8 bits of a 32-bit xorshift that
// starts at 0x5347.
func unpattern(in []byte) []byte {
	out := make([]byte, len(in))
	s := uint32(0x5347)
	for i, b := range in {
		s ^= s << 13
		s ^= s >> 17
		s ^= s << 5
		out[i] = b ^ byte(s)
	}
	return out
}

// GF(256) with the polynomial 0x11d and a = 2.
var gfExp [512]byte
var gfLog [256]int

func init() {
	x := 1
	for i := 0; i < 255; i++ {
		gfExp[i] = byte(x)
		gfLog[x] = i
		x <<= 1
		if x&0x100 != 0 {
			x ^= 0x11d
		}
	}
	for i := 255; i < 512; i++ {
		gfExp[i] = gfExp[i-255]
	}
}

func gfMul(a, b byte) byte {
	if a == 0 || b == 0 {
		return 0
	}
	return gfExp[gfLog[a]+gfLog[b]]
}

func gfDiv(a, b byte) byte {
	if a == 0 {
		return 0
	}
	if b == 0 {
		panic("division by zero in GF(256)")
	}
	return gfExp[(gfLog[a]+255-gfLog[b])%255]
}

func gfPow(e int) byte { // a^e
	e %= 255
	if e < 0 {
		e += 255
	}
	return gfExp[e]
}

// polyEvalLow evaluates a polynomial given lowest power first.
func polyEvalLow(p []byte, x byte) byte {
	var y byte
	for i := len(p) - 1; i >= 0; i-- {
		y = gfMul(y, x) ^ p[i]
	}
	return y
}

const nsym = 64

// rsEncode returns the 64 repair bytes for msg (highest power first), used
// only by the tests.
func rsEncode(msg []byte) []byte {
	gen := []byte{1} // highest power first
	for i := 0; i < nsym; i++ {
		next := make([]byte, len(gen)+1)
		r := gfPow(i)
		for j, g := range gen {
			next[j] ^= g
			next[j+1] ^= gfMul(g, r)
		}
		gen = next
	}
	buf := make([]byte, len(msg)+nsym)
	copy(buf, msg)
	for i := 0; i < len(msg); i++ {
		c := buf[i]
		if c == 0 {
			continue
		}
		for j := 1; j < len(gen); j++ {
			buf[i+j] ^= gfMul(gen[j], c)
		}
	}
	return buf[len(msg):]
}

// rsDecode repairs a codeword in place (highest power first, the last 64
// bytes are the repair bytes). It returns how many bytes it changed.
func rsDecode(cw []byte) (int, error) {
	n := len(cw)
	if n <= nsym || n > 255 {
		return 0, errRepair
	}
	synd := make([]byte, nsym)
	allZero := true
	for i := 0; i < nsym; i++ {
		x := gfPow(i)
		var y byte
		for _, c := range cw {
			y = gfMul(y, x) ^ c
		}
		synd[i] = y
		if y != 0 {
			allZero = false
		}
	}
	if allZero {
		return 0, nil
	}
	// Berlekamp-Massey, polynomials lowest power first.
	lambda := []byte{1}
	prev := []byte{1}
	L := 0
	m := 1
	var b byte = 1
	for k := 0; k < nsym; k++ {
		d := synd[k]
		for i := 1; i <= L && i < len(lambda); i++ {
			d ^= gfMul(lambda[i], synd[k-i])
		}
		if d == 0 {
			m++
			continue
		}
		coef := gfDiv(d, b)
		t := make([]byte, len(lambda))
		copy(t, lambda)
		need := len(prev) + m
		if need > len(lambda) {
			nl := make([]byte, need)
			copy(nl, lambda)
			lambda = nl
		}
		for i, p := range prev {
			lambda[i+m] ^= gfMul(coef, p)
		}
		if 2*L <= k {
			L = k + 1 - L
			prev = t
			b = d
			m = 1
		} else {
			m++
		}
	}
	for len(lambda) > 1 && lambda[len(lambda)-1] == 0 {
		lambda = lambda[:len(lambda)-1]
	}
	nerr := len(lambda) - 1
	if nerr != L || nerr > nsym/2 {
		return 0, errRepair
	}
	// Chien search: byte j has power p = n-1-j, X = a^p, root at X^-1.
	var pos []int
	for j := 0; j < n; j++ {
		p := n - 1 - j
		if polyEvalLow(lambda, gfPow(-p)) == 0 {
			pos = append(pos, j)
		}
	}
	if len(pos) != nerr {
		return 0, errRepair
	}
	// Omega = S(x) * Lambda(x) mod x^64.
	omega := make([]byte, nsym)
	for i := 0; i < nsym; i++ {
		for j := 0; j <= i && j < len(lambda); j++ {
			omega[i] ^= gfMul(lambda[j], synd[i-j])
		}
	}
	// Formal derivative of Lambda.
	dl := make([]byte, len(lambda))
	for i := 1; i < len(lambda); i += 2 {
		dl[i-1] = lambda[i]
	}
	for _, j := range pos {
		p := n - 1 - j
		X := gfPow(p)
		Xi := gfPow(-p)
		den := polyEvalLow(dl, Xi)
		if den == 0 {
			return 0, errRepair
		}
		e := gfMul(X, gfDiv(polyEvalLow(omega, Xi), den)) // fcr = 0
		cw[j] ^= e
	}
	for i := 0; i < nsym; i++ {
		x := gfPow(i)
		var y byte
		for _, c := range cw {
			y = gfMul(y, x) ^ c
		}
		if y != 0 {
			return 0, errRepair
		}
	}
	return nerr, nil
}

// decodeCoded takes the T coded bytes as they come from the marks or the
// strip and gives the data inside the envelope. version is the byte the
// CRC-32 is computed with.
func decodeCoded(coded []byte, version byte) (data []byte, repaired int, err error) {
	T := len(coded)
	if T < nsym+7 {
		return nil, 0, errRepair
	}
	plain := unpattern(coded)
	B := (T + 254) / 255
	if B < 1 {
		B = 1
	}
	L := T / B
	if L <= nsym {
		return nil, 0, errRepair
	}
	var msg []byte
	for b := 0; b < B; b++ {
		blk := make([]byte, L)
		for i := 0; i < L; i++ {
			blk[i] = plain[i*B+b]
		}
		k, e := rsDecode(blk)
		if e != nil {
			return nil, 0, e
		}
		repaired += k
		msg = append(msg, blk[:L-nsym]...)
	}
	if len(msg) < 6 {
		return nil, repaired, errEnvelope
	}
	n := int(msg[0])<<8 | int(msg[1])
	if 6+n > len(msg) {
		return nil, repaired, errEnvelope
	}
	want := uint32(msg[2])<<24 | uint32(msg[3])<<16 | uint32(msg[4])<<8 | uint32(msg[5])
	body := msg[6 : 6+n]
	sum := func(v byte) uint32 {
		h := crc32.NewIEEE()
		h.Write([]byte{v, msg[0], msg[1]})
		h.Write(body)
		return h.Sum32()
	}
	if sum(version) == want {
		return append([]byte(nil), body...), repaired, nil
	}
	// A guess, not on the page: a newer version may compute the CRC with
	// its own version byte.
	for v := version + 1; v < 16; v++ {
		if sum(v) == want {
			return nil, repaired, errNewer
		}
	}
	return nil, repaired, errChecksum
}

// crc16 is CRC-16/CCITT-FALSE: polynomial 0x1021, start 0xFFFF, no
// reflection, no final XOR.
func crc16(b []byte) uint16 {
	c := uint16(0xffff)
	for _, x := range b {
		c ^= uint16(x) << 8
		for i := 0; i < 8; i++ {
			if c&0x8000 != 0 {
				c = c<<1 ^ 0x1021
			} else {
				c <<= 1
			}
		}
	}
	return c
}
