package main

// The strip, version 1 (strip-1.md).

import (
	"errors"
	"math"
)

var errNoStrip = errors.New("no strip found")

type stripResult struct {
	data     []byte
	R, D     int
	repaired int
}

// near says whether v is about k units.
func near(v int, k, unit float64) bool {
	return math.Abs(float64(v)-k*unit) <= 0.45*unit+0.6
}

func readStrip(p *picture) (*stripResult, error) {
	tried := map[[4]int]bool{}
	var firstErr error
	for y := 0; y < p.h; y += 2 {
		row := y * p.w
		rs := runsOf(p.w, func(i int) bool { return p.lum[row+i] > 118 })
		// start: light border, dark 3, light 1, dark 1, light 1, dark 1
		for i := 1; i+5 <= len(rs); i++ {
			if rs[i].light {
				continue
			}
			u := float64(rs[i].len) / 3
			if u < 1.5 {
				continue
			}
			if !rs[i-1].light || float64(rs[i-1].len) < 1.5*u {
				continue
			}
			if !(near(rs[i+1].len, 1, u) && near(rs[i+2].len, 1, u) && near(rs[i+3].len, 1, u) && near(rs[i+4].len, 1, u)) {
				continue
			}
			u = float64(rs[i].len+rs[i+1].len+rs[i+2].len+rs[i+3].len+rs[i+4].len) / 7
			x0 := rs[i].start
			// end: dark 1, light 1, dark 1, light 1, dark 3, light border
			for j := i + 5; j+5 < len(rs); j++ {
				if rs[j].light || !rs[j+5].light {
					continue
				}
				if !(near(rs[j].len, 1, u) && near(rs[j+1].len, 1, u) && near(rs[j+2].len, 1, u) && near(rs[j+3].len, 1, u) && near(rs[j+4].len, 3, u)) {
					continue
				}
				if float64(rs[j+5].len) < 1.5*u {
					continue
				}
				x1 := rs[j+4].start + rs[j+4].len
				cols := int(math.Round(float64(x1-x0)/u)) - 16
				if cols < 8 || cols%8 != 0 {
					continue
				}
				// R from the height of the thick bar.
				bx := x0 + rs[i].len/2
				y0, y1 := y, y
				for y0 > 0 && !p.light(bx, y0-1) {
					y0--
				}
				for y1 < p.h-1 && !p.light(bx, y1+1) {
					y1++
				}
				bx2 := rs[j+4].start + rs[j+4].len/2
				h := float64(y1 - y0 + 1)
				R := int(math.Round(h / u))
				if R < 8 || R > 160 {
					continue
				}
				k := [4]int{x0 / 3, y0 / 3, cols, R}
				if tried[k] {
					continue
				}
				tried[k] = true
				_ = bx2
				res, err := decodeStrip(p, float64(x0), float64(x1), float64(y0), float64(y1+1), cols, R)
				if err == nil {
					return res, nil
				}
				if firstErr == nil || err == errNewer {
					firstErr = err
				}
			}
		}
	}
	if firstErr != nil {
		return nil, firstErr
	}
	return nil, errNoStrip
}

func decodeStrip(p *picture, x0, x1, y0, y1 float64, D, R int) (*stripResult, error) {
	cw := (x1 - x0) / float64(D+16)
	ch := (y1 - y0) / float64(R)
	r := int(math.Min(cw, ch) * 0.2)
	cell := func(k int) [3]float64 {
		c, row := k/R, k%R
		x := x0 + (8+float64(c)+0.5)*cw
		y := y0 + (float64(row)+0.5)*ch
		col, _ := p.sample(x, y, r)
		return col
	}
	total := R * D
	// the version, three times, dark is 1
	var votes [3]byte
	for k := 0; k < 3; k++ {
		var b byte
		for j := 0; j < 8; j++ {
			c := cell(8*k + j)
			l := 0.299*c[0] + 0.587*c[1] + 0.114*c[2]
			b <<= 1
			if l <= 118 {
				b |= 1
			}
		}
		votes[k] = b
	}
	var v byte
	for bit := 7; bit >= 0; bit-- {
		n := 0
		for _, x := range votes {
			n += int(x>>uint(bit)) & 1
		}
		v <<= 1
		if n >= 2 {
			v |= 1
		}
	}
	if v>>4 != (^v)&0x0f {
		return nil, errors.New("the version of the strip does not fit")
	}
	if v>>4 > 1 {
		return nil, errNewer
	}
	if v>>4 != 1 {
		return nil, errors.New("the version of the strip does not fit")
	}
	var key [4][3]float64
	for q := 0; q < 4; q++ {
		a, b := cell(24+q), cell(28+q)
		for j := 0; j < 3; j++ {
			key[q][j] = (a[j] + b[j]) / 2
		}
	}
	T := (total - 40) / 4
	cols := make([][3]float64, 4*T)
	for i := range cols {
		cols[i] = cell(32 + i)
	}
	for attempt := 0; attempt < 3; attempt++ {
		classes := make([]int, len(cols))
		for i, c := range cols {
			classes[i] = nearest(c, key)
		}
		data, rep, err := decodeCoded(marksToBytes(classes), 1)
		if err == nil {
			return &stripResult{data, R, D, rep}, nil
		}
		if err == errNewer {
			return nil, err
		}
		var sum [4][3]float64
		var cnt [4]int
		for i, c := range cols {
			for j := 0; j < 3; j++ {
				sum[classes[i]][j] += c[j]
			}
			cnt[classes[i]]++
		}
		for q := 0; q < 4; q++ {
			if cnt[q] > 0 {
				for j := 0; j < 3; j++ {
					key[q][j] = sum[q][j] / float64(cnt[q])
				}
			}
		}
	}
	return nil, errChecksum
}
