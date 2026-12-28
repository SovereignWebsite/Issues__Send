package main

// Loading a picture with its limits, finding the four round marks, and the
// map from the plan (1600 x 2000) to the picture.

import (
	"bytes"
	"errors"
	"fmt"
	"image"
	_ "image/jpeg"
	_ "image/png"
	"math"
	"os"
	"sort"
)

const (
	maxFileBytes = 40 << 20   // README.md section 6
	maxPixels    = 50_000_000 // strip-1.md says 50 million, README.md 64 million: the smaller
)

type picture struct {
	w, h int
	rgb  []float64 // r, g, b per pixel
	lum  []float64
}

var errTooBig = errors.New("the picture is too large to read safely")

func loadPicture(path string) (*picture, error) {
	st, err := os.Stat(path)
	if err != nil {
		return nil, err
	}
	if st.Size() > maxFileBytes {
		return nil, errTooBig
	}
	raw, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	cfg, _, err := image.DecodeConfig(bytes.NewReader(raw))
	if err != nil {
		return nil, fmt.Errorf("not a PNG or JPEG I can read: %v", err)
	}
	if cfg.Width <= 0 || cfg.Height <= 0 || int64(cfg.Width)*int64(cfg.Height) > maxPixels {
		return nil, errTooBig
	}
	img, _, err := image.Decode(bytes.NewReader(raw))
	if err != nil {
		return nil, err
	}
	b := img.Bounds()
	p := &picture{w: b.Dx(), h: b.Dy()}
	p.rgb = make([]float64, 3*p.w*p.h)
	p.lum = make([]float64, p.w*p.h)
	for y := 0; y < p.h; y++ {
		for x := 0; x < p.w; x++ {
			r, g, bb, a := img.At(b.Min.X+x, b.Min.Y+y).RGBA()
			// Not on the page: a transparent pixel is put on white.
			rf := float64(r>>8) + 255 - float64(a>>8)
			gf := float64(g>>8) + 255 - float64(a>>8)
			bf := float64(bb>>8) + 255 - float64(a>>8)
			i := y*p.w + x
			p.rgb[3*i], p.rgb[3*i+1], p.rgb[3*i+2] = rf, gf, bf
			p.lum[i] = 0.299*rf + 0.587*gf + 0.114*bf
		}
	}
	return p, nil
}

func (p *picture) light(x, y int) bool { return p.lum[y*p.w+x] > 118 }

// sample gives the mean colour in a square of half-size r around (x, y).
func (p *picture) sample(x, y float64, r int) ([3]float64, bool) {
	cx, cy := int(math.Floor(x)), int(math.Floor(y))
	var s [3]float64
	n := 0
	for yy := cy - r; yy <= cy+r; yy++ {
		if yy < 0 || yy >= p.h {
			continue
		}
		for xx := cx - r; xx <= cx+r; xx++ {
			if xx < 0 || xx >= p.w {
				continue
			}
			i := 3 * (yy*p.w + xx)
			s[0] += p.rgb[i]
			s[1] += p.rgb[i+1]
			s[2] += p.rgb[i+2]
			n++
		}
	}
	if n == 0 {
		return s, false
	}
	for k := range s {
		s[k] /= float64(n)
	}
	return s, true
}

// colourDist is the distance of README.md "What helps".
func colourDist(a, b [3]float64) float64 {
	dr, dg, db := a[0]-b[0], a[1]-b[1], a[2]-b[2]
	l := 0.299*dr + 0.587*dg + 0.114*db
	return 3*l*l + 0.32*(db-l)*(db-l) + 0.51*(dr-l)*(dr-l)
}

// ---- the round marks ----

type finder struct {
	x, y, unit float64
	votes      int
}

type runT struct {
	start, len int
	light      bool
}

func runsOf(n int, at func(i int) bool) []runT {
	var rs []runT
	if n == 0 {
		return rs
	}
	cur := runT{0, 1, at(0)}
	for i := 1; i < n; i++ {
		l := at(i)
		if l == cur.light {
			cur.len++
		} else {
			rs = append(rs, cur)
			cur = runT{i, 1, l}
		}
	}
	return append(rs, cur)
}

// fits11311 checks five runs against light 1, dark 1, light 3, dark 1, light 1.
func fits11311(w [5]int) (unit float64, ok bool) {
	total := 0
	for _, v := range w {
		total += v
	}
	unit = float64(total) / 7
	if unit < 1 {
		return 0, false
	}
	exp := [5]float64{1, 1, 3, 1, 1}
	for i, v := range w {
		if math.Abs(float64(v)-exp[i]*unit) > 0.6*unit+0.5 {
			return 0, false
		}
	}
	return unit, true
}

// verticalCentre checks the column through x around row y and returns the
// middle of the centre run.
func (p *picture) verticalCentre(x, y int, unit float64) (float64, bool) {
	if !p.light(x, y) {
		return 0, false
	}
	lim := int(unit*6) + 3
	at := func(yy int) bool { return yy >= 0 && yy < p.h && p.light(x, yy) }
	// walk up: light (centre), dark, light, dark(outside)
	y0 := y
	for y0-1 >= 0 && at(y0-1) && y-y0 < lim {
		y0--
	}
	y1 := y
	for y1+1 < p.h && at(y1+1) && y1-y < lim {
		y1++
	}
	c := y1 - y0 + 1
	// dark above
	a := y0 - 1
	d1 := 0
	for a >= 0 && !at(a) && d1 < lim {
		d1++
		a--
	}
	l1 := 0
	for a >= 0 && at(a) && l1 < lim {
		l1++
		a--
	}
	bb := y1 + 1
	d2 := 0
	for bb < p.h && !at(bb) && d2 < lim {
		d2++
		bb++
	}
	l2 := 0
	for bb < p.h && at(bb) && l2 < lim {
		l2++
		bb++
	}
	if u, ok := fits11311([5]int{l1, d1, c, d2, l2}); ok && math.Abs(u-unit) < 0.5*unit+0.5 {
		return float64(y0) + float64(c)/2, true
	}
	return 0, false
}

func (p *picture) findFinders() []finder {
	var cands []finder
	for y := 0; y < p.h; y++ {
		row := y * p.w
		rs := runsOf(p.w, func(i int) bool { return p.lum[row+i] > 118 })
		for i := 0; i+5 <= len(rs); i++ {
			if !rs[i].light {
				continue
			}
			w := [5]int{rs[i].len, rs[i+1].len, rs[i+2].len, rs[i+3].len, rs[i+4].len}
			u, ok := fits11311(w)
			if !ok {
				continue
			}
			cx := float64(rs[i+2].start) + float64(rs[i+2].len)/2
			cy, ok := p.verticalCentre(int(cx), y, u)
			if !ok {
				continue
			}
			cands = append(cands, finder{cx, cy, u, 1})
		}
	}
	// cluster
	var cl []finder
	for _, c := range cands {
		merged := false
		for k := range cl {
			f := &cl[k]
			if math.Hypot(f.x/float64(f.votes)-c.x, f.y/float64(f.votes)-c.y) < 2*c.unit+1 {
				f.x += c.x
				f.y += c.y
				f.unit += c.unit
				f.votes++
				merged = true
				break
			}
		}
		if !merged {
			cl = append(cl, c)
		}
	}
	var out []finder
	for _, f := range cl {
		v := float64(f.votes)
		f.x, f.y, f.unit = f.x/v, f.y/v, f.unit/v
		// A real mark gives a vote on about 3 units of rows.
		if float64(f.votes) >= math.Max(1, f.unit) {
			out = append(out, f)
		}
	}
	sort.Slice(out, func(i, j int) bool { return out[i].votes > out[j].votes })
	if len(out) > 30 {
		out = out[:30]
	}
	return out
}

// Plan positions of the round marks: top left, top right, bottom right, bottom left.
var planFinders = [4][2]float64{{100, 410}, {1500, 410}, {1500, 1600}, {100, 1600}}

// chooseFour picks four marks in the shape of the plan.
func chooseFour(fs []finder) ([4]finder, bool) {
	var best [4]finder
	bestErr := math.Inf(1)
	n := len(fs)
	for a := 0; a < n; a++ {
		for b := a + 1; b < n; b++ {
			for c := b + 1; c < n; c++ {
				for d := c + 1; d < n; d++ {
					q := []finder{fs[a], fs[b], fs[c], fs[d]}
					var tl, tr, br, bl finder
					sort.Slice(q, func(i, j int) bool { return q[i].x+q[i].y < q[j].x+q[j].y })
					tl, br = q[0], q[3]
					if q[1].x-q[1].y > q[2].x-q[2].y {
						tr, bl = q[1], q[2]
					} else {
						tr, bl = q[2], q[1]
					}
					top := math.Hypot(tr.x-tl.x, tr.y-tl.y)
					bot := math.Hypot(br.x-bl.x, br.y-bl.y)
					left := math.Hypot(bl.x-tl.x, bl.y-tl.y)
					right := math.Hypot(br.x-tr.x, br.y-tr.y)
					if top < 10 || left < 10 {
						continue
					}
					wd, ht := (top+bot)/2, (left+right)/2
					e := math.Abs(top-bot)/wd + math.Abs(left-right)/ht + math.Abs(ht/wd-1190.0/1400)/(1190.0/1400)
					unit := wd / 1400 * 11
					for _, f := range q {
						e += math.Abs(f.unit-unit) / unit / 4
					}
					if e < 0.3 && e < bestErr {
						bestErr = e
						best = [4]finder{tl, tr, br, bl}
					}
				}
			}
		}
	}
	return best, !math.IsInf(bestErr, 1)
}

// cutOff says whether two marks look like the top or bottom pair of a
// drawing whose other pair lies outside the picture.
func cutOff(fs []finder, w, h int) bool {
	for i := range fs {
		for j := range fs {
			if i == j {
				continue
			}
			a, b := fs[i], fs[j]
			if b.x <= a.x || math.Abs(a.y-b.y) > 0.05*(b.x-a.x) {
				continue
			}
			d := b.x - a.x
			unit := d / 1400 * 11
			if math.Abs(a.unit-unit) > 0.4*unit || math.Abs(b.unit-unit) > 0.4*unit {
				continue
			}
			other := 1190 * d / 1400
			if a.y+other > float64(h) || a.y-other < 0 {
				return true
			}
		}
	}
	return false
}

// homography maps plan points to picture points.
type homography [9]float64

func (H homography) apply(x, y float64) (float64, float64) {
	w := H[6]*x + H[7]*y + H[8]
	return (H[0]*x + H[1]*y + H[2]) / w, (H[3]*x + H[4]*y + H[5]) / w
}

func solveHomography(src, dst [4][2]float64) (homography, bool) {
	var A [8][9]float64
	for i := 0; i < 4; i++ {
		x, y := src[i][0], src[i][1]
		u, v := dst[i][0], dst[i][1]
		A[2*i] = [9]float64{x, y, 1, 0, 0, 0, -u * x, -u * y, u}
		A[2*i+1] = [9]float64{0, 0, 0, x, y, 1, -v * x, -v * y, v}
	}
	for c := 0; c < 8; c++ {
		piv := c
		for r := c + 1; r < 8; r++ {
			if math.Abs(A[r][c]) > math.Abs(A[piv][c]) {
				piv = r
			}
		}
		if math.Abs(A[piv][c]) < 1e-12 {
			return homography{}, false
		}
		A[c], A[piv] = A[piv], A[c]
		for r := 0; r < 8; r++ {
			if r == c {
				continue
			}
			f := A[r][c] / A[c][c]
			for k := c; k < 9; k++ {
				A[r][k] -= f * A[c][k]
			}
		}
	}
	var H homography
	for i := 0; i < 8; i++ {
		H[i] = A[i][8] / A[i][i]
	}
	H[8] = 1
	return H, true
}
