package main

// Reed-Solomon over GF(256) with the polynomial 0x11d and a = 2.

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

// rsGenerator is the product of (x - a^i) for i = 0 .. nsym-1,
// highest power first.
func rsGenerator(nsym int) []byte {
	g := []byte{1}
	for i := 0; i < nsym; i++ {
		ng := make([]byte, len(g)+1)
		for j, c := range g {
			ng[j] ^= c
			ng[j+1] ^= gfMul(c, gfExp[i])
		}
		g = ng
	}
	return g
}

// rsEncode returns the nsym repair bytes for msg (highest power first).
func rsEncode(msg []byte, nsym int) []byte {
	g := rsGenerator(nsym)
	r := make([]byte, len(msg)+nsym)
	copy(r, msg)
	for i := 0; i < len(msg); i++ {
		c := r[i]
		if c == 0 {
			continue
		}
		for j := 1; j < len(g); j++ {
			r[i+j] ^= gfMul(g[j], c)
		}
	}
	return r[len(msg):]
}

// rsSyndromes evaluates a code word at a^0 .. a^(nsym-1). All zero: no error seen.
func rsSyndromes(cw []byte, nsym int) []byte {
	s := make([]byte, nsym)
	for i := 0; i < nsym; i++ {
		var v byte
		for _, c := range cw {
			v = gfMul(v, gfExp[i]) ^ c
		}
		s[i] = v
	}
	return s
}
