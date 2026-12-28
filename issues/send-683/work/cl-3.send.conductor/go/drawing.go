package main

// The drawing: where the marks are (README.md section 3, "Where the marks
// are"), and reading them.

import (
	_ "embed"
	"encoding/json"
	"errors"
	"math"
	"sort"
)

//go:embed drawings.json
var drawingsJSON []byte

type edge []float64
type patch [2]edge

type drawingDef struct {
	ID      string  `json:"id"`
	Patches []patch `json:"patches"`
}

type checkDef struct {
	ID    string     `json:"id"`
	Size  float64    `json:"size"`
	Rows  int        `json:"rows"`
	Marks int        `json:"marks"`
	First [2]float64 `json:"first"`
	Last  [2]float64 `json:"last"`
}

type drawingsFile struct {
	Sizes []float64 `json:"sizes"`
	Band  struct {
		Patches []patch   `json:"patches"`
		Sizes   []float64 `json:"sizes"`
	} `json:"band"`
	Drawings []drawingDef `json:"drawings"`
	Check    []checkDef   `json:"check"`
}

var drawings drawingsFile

func init() {
	if err := json.Unmarshal(drawingsJSON, &drawings); err != nil {
		panic(err)
	}
}

type pt struct{ x, y float64 }

// edgePoints: the first point, then 16 per cubic curve at t = 1/16 .. 1.
func edgePoints(e edge) []pt {
	if len(e) < 2 {
		return nil
	}
	p := []pt{{e[0], e[1]}}
	x0, y0 := e[0], e[1]
	for i := 2; i+6 <= len(e); i += 6 {
		x1, y1, x2, y2, x3, y3 := e[i], e[i+1], e[i+2], e[i+3], e[i+4], e[i+5]
		for k := 1; k <= 16; k++ {
			t := float64(k) / 16
			u := 1 - t
			a, b, c, d := u*u*u, 3*u*u*t, 3*u*t*t, t*t*t
			p = append(p, pt{a*x0 + b*x1 + c*x2 + d*x3, a*y0 + b*y1 + c*y2 + d*y3})
		}
		x0, y0 = x3, y3
	}
	return p
}

// markCentres gives the middles of all marks of a drawing at size z, and
// the number of rows.
func markCentres(patches []patch, z float64) ([]pt, int) {
	var out []pt
	rowsTotal := 0
	for _, pa := range patches {
		A, B := edgePoints(pa[0]), edgePoints(pa[1])
		M := len(A)
		if len(B) < M {
			M = len(B)
		}
		if M == 0 {
			continue
		}
		d := 0.0
		for i := 0; i < M; i++ {
			d += math.Hypot(B[i].x-A[i].x, B[i].y-A[i].y)
		}
		d /= float64(M)
		R := int(math.Floor(d/z + 0.5))
		if R < 1 {
			R = 1
		}
		rowsTotal += R
		line := make([]pt, M)
		for r := 0; r < R; r++ {
			f := (float64(r) + 0.5) / float64(R)
			for i := 0; i < M; i++ {
				line[i] = pt{A[i].x + (B[i].x-A[i].x)*f, A[i].y + (B[i].y-A[i].y)*f}
			}
			steps := make([]float64, M)
			l := 0.0
			for i := 1; i < M; i++ {
				steps[i] = math.Hypot(line[i].x-line[i-1].x, line[i].y-line[i-1].y)
				l += steps[i]
			}
			n := int(math.Floor(l/z + 0.5))
			if n < 1 {
				n = 1
			}
			seg, acc := 1, 0.0
			for j := 0; j < n; j++ {
				t := l * (float64(j) + 0.5) / float64(n)
				for seg < M-1 && acc+steps[seg] < t {
					acc += steps[seg]
					seg++
				}
				if M == 1 {
					out = append(out, line[0])
					continue
				}
				f := 0.0
				if steps[seg] > 0 {
					f = (t - acc) / steps[seg]
				}
				a, b := line[seg-1], line[seg]
				out = append(out, pt{a.x + (b.x-a.x)*f, a.y + (b.y-a.y)*f})
			}
		}
	}
	return out, rowsTotal
}

var keyCentres = [4]pt{{140, 1742}, {306, 1742}, {472, 1742}, {638, 1742}}

type plan struct {
	name  string
	z     float64
	marks []pt
	score float64
}

var errNoPlan = errors.New("no plan passes the checksum")

type drawResult struct {
	data     []byte
	plan     string
	z        float64
	repaired int
	newer    bool
	rank     int // which plan in the order of nearness passed
	attempt  int // 0: the key as drawn, 1 or 2: the mean colours
}

// readDrawing reads the marks with the map H. It tries every drawing and
// every size, nearest first.
func readDrawing(p *picture, H homography) (*drawResult, error) {
	sx, sy := H.apply(0, 0)
	ex, ey := H.apply(1600, 0)
	scale := math.Hypot(ex-sx, ey-sy) / 1600

	var key [4][3]float64
	for k, c := range keyCentres {
		x, y := H.apply(c.x, c.y)
		r := int(16 * scale)
		col, ok := p.sample(x, y, r)
		if !ok {
			return nil, errNoPlan
		}
		key[k] = col
	}

	var plans []*plan
	for _, d := range drawings.Drawings {
		for _, z := range drawings.Sizes {
			ms, _ := markCentres(d.Patches, z)
			pl := &plan{name: d.ID, z: z, marks: ms}
			n := len(ms)
			if n > 200 {
				n = 200
			}
			for _, m := range ms[:n] {
				x, y := H.apply(m.x, m.y)
				col, _ := p.sample(x, y, sampleRadius(z, scale))
				pl.score += nearestDist(col, key)
			}
			pl.score /= float64(n)
			plans = append(plans, pl)
		}
	}
	sort.SliceStable(plans, func(i, j int) bool { return plans[i].score < plans[j].score })

	var newer *drawResult
	for rank, pl := range plans {
		cols := make([][3]float64, len(pl.marks))
		for i, m := range pl.marks {
			x, y := H.apply(m.x, m.y)
			cols[i], _ = p.sample(x, y, sampleRadius(pl.z, scale))
		}
		k := key
		for attempt := 0; attempt < 3; attempt++ {
			classes := make([]int, len(cols))
			for i, c := range cols {
				classes[i] = nearest(c, k)
			}
			coded := marksToBytes(classes)
			data, rep, err := decodeCoded(coded, 1)
			if err == nil {
				return &drawResult{data, pl.name, pl.z, rep, false, rank + 1, attempt}, nil
			}
			if err == errNewer && newer == nil {
				newer = &drawResult{nil, pl.name, pl.z, rep, true, rank + 1, attempt}
			}
			// The mean colour of each number as the new key.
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
						k[q][j] = sum[q][j] / float64(cnt[q])
					}
				}
			}
		}
	}
	if newer != nil {
		return newer, errNewer
	}
	return nil, errNoPlan
}

func sampleRadius(z, scale float64) int {
	r := int(z * scale * 0.05) // the centre: a wider square takes in the gaps between marks
	if r < 0 {
		r = 0
	}
	return r
}

func nearest(c [3]float64, key [4][3]float64) int {
	best, bd := 0, math.Inf(1)
	for k := 0; k < 4; k++ {
		if d := colourDist(c, key[k]); d < bd {
			best, bd = k, d
		}
	}
	return best
}

func nearestDist(c [3]float64, key [4][3]float64) float64 {
	return colourDist(c, key[nearest(c, key)])
}

// marksToBytes: two bits a mark, four marks a byte, highest bits first.
func marksToBytes(classes []int) []byte {
	T := len(classes) / 4
	out := make([]byte, T)
	for i := 0; i < T; i++ {
		var b byte
		for j := 0; j < 4; j++ {
			b = b<<2 | byte(classes[4*i+j])
		}
		out[i] = b
	}
	return out
}
