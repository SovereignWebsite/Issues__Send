package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"image"
	"image/color"
	"math"
	"os"
)

type drawingsFile struct {
	Sizes    []float64 `json:"sizes"`
	Drawings []struct {
		ID      string        `json:"id"`
		Patches [][][]float64 `json:"patches"`
	} `json:"drawings"`
	Check []struct {
		ID    string     `json:"id"`
		Size  float64    `json:"size"`
		Rows  int        `json:"rows"`
		Marks int        `json:"marks"`
		First [2]float64 `json:"first"`
		Last  [2]float64 `json:"last"`
	} `json:"check"`
}

func loadDrawings(path string) (*drawingsFile, error) {
	b, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	var d drawingsFile
	if err := json.Unmarshal(b, &d); err != nil {
		return nil, err
	}
	return &d, nil
}

type pt struct{ x, y float64 }

// edgePoints: the first point, then 16 for each cubic curve at t = 1/16 .. 1.
func edgePoints(e []float64) ([]pt, error) {
	if len(e) < 2 || (len(e)-2)%6 != 0 {
		return nil, errors.New("bad edge")
	}
	p0 := pt{e[0], e[1]}
	out := []pt{p0}
	for i := 2; i < len(e); i += 6 {
		p1, p2, p3 := pt{e[i], e[i+1]}, pt{e[i+2], e[i+3]}, pt{e[i+4], e[i+5]}
		for k := 1; k <= 16; k++ {
			t := float64(k) / 16
			u := 1 - t
			a, b, c, d := u*u*u, 3*u*u*t, 3*u*t*t, t*t*t
			out = append(out, pt{a*p0.x + b*p1.x + c*p2.x + d*p3.x, a*p0.y + b*p1.y + c*p2.y + d*p3.y})
		}
		p0 = p3
	}
	return out, nil
}

func dist(a, b pt) float64 { return math.Hypot(a.x-b.x, a.y-b.y) }

// markPlaces gives the middle of each mark, row after row, patch after patch,
// and the number of rows.
func markPlaces(patches [][][]float64, z float64) ([]pt, int, error) {
	var marks []pt
	rows := 0
	for _, p := range patches {
		if len(p) != 2 {
			return nil, 0, errors.New("a patch has two edges")
		}
		A, err := edgePoints(p[0])
		if err != nil {
			return nil, 0, err
		}
		B, err := edgePoints(p[1])
		if err != nil {
			return nil, 0, err
		}
		if len(A) != len(B) {
			return nil, 0, errors.New("edges differ in length")
		}
		M := len(A)
		var d float64
		for i := 0; i < M; i++ {
			d += dist(A[i], B[i])
		}
		d /= float64(M)
		R := int(math.Floor(d/z + 0.5))
		if R < 1 {
			R = 1
		}
		rows += R
		line := make([]pt, M)
		for r := 0; r < R; r++ {
			f := (float64(r) + 0.5) / float64(R)
			for i := 0; i < M; i++ {
				line[i] = pt{A[i].x + (B[i].x-A[i].x)*f, A[i].y + (B[i].y-A[i].y)*f}
			}
			var l float64
			for i := 1; i < M; i++ {
				l += dist(line[i-1], line[i])
			}
			n := int(math.Floor(l/z + 0.5))
			if n < 1 {
				n = 1
			}
			seg, acc := 1, 0.0
			for j := 0; j < n; j++ {
				want := l * (float64(j) + 0.5) / float64(n)
				for seg < M-1 && acc+dist(line[seg-1], line[seg]) < want {
					acc += dist(line[seg-1], line[seg])
					seg++
				}
				s := dist(line[seg-1], line[seg])
				f := 0.0
				if s > 0 {
					f = (want - acc) / s
				}
				a, b := line[seg-1], line[seg]
				marks = append(marks, pt{a.x + (b.x-a.x)*f, a.y + (b.y-a.y)*f})
			}
		}
	}
	return marks, rows, nil
}

// drawingCapacity is how many data bytes fit in marks marks.
func drawingCapacity(marks int) int {
	t := marks / 4
	b, l := blocksOf(t)
	if l <= 64 {
		return -1
	}
	return b*(l-64) - 6
}

// chooseDrawingSize takes the largest size whose marks hold the data.
func chooseDrawingSize(df *drawingsFile, idx int, n int) (float64, []pt, error) {
	for _, z := range df.Sizes {
		m, _, err := markPlaces(df.Drawings[idx].Patches, z)
		if err != nil {
			return 0, nil, err
		}
		if drawingCapacity(len(m)) >= n {
			return z, m, nil
		}
	}
	return 0, nil, errors.New("too big for this drawing")
}

const planW, planH = 1600.0, 2000.0

// renderDrawing draws the plan on a w x h picture: a dark purple ground, the four round
// marks, the key, and each mark as a disc of its colour.
func renderDrawing(marks []pt, z float64, cb []byte, w, h int) *image.RGBA {
	img := image.NewRGBA(image.Rect(0, 0, w, h))
	sx, sy := float64(w)/planW, float64(h)/planH
	ground := color.RGBA{0x3a, 0x2f, 0x5a, 255} // not one of the four colours: see README, gap 17
	for i := 0; i < len(img.Pix); i += 4 {
		img.Pix[i], img.Pix[i+1], img.Pix[i+2], img.Pix[i+3] = ground.R, ground.G, ground.B, 255
	}
	disc := func(c pt, r float64, col color.RGBA) {
		x0 := int(math.Floor((c.x - r) * sx))
		x1 := int(math.Ceil((c.x + r) * sx))
		y0 := int(math.Floor((c.y - r) * sy))
		y1 := int(math.Ceil((c.y + r) * sy))
		for y := y0; y <= y1; y++ {
			for x := x0; x <= x1; x++ {
				if x < 0 || y < 0 || x >= w || y >= h {
					continue
				}
				px, py := (float64(x)+0.5)/sx, (float64(y)+0.5)/sy
				if math.Hypot(px-c.x, py-c.y) <= r {
					img.SetRGBA(x, y, col)
				}
			}
		}
	}
	square := func(c pt, side float64, col color.RGBA) {
		for y := int((c.y - side/2) * sy); y < int(math.Ceil((c.y+side/2)*sy)); y++ {
			for x := int((c.x - side/2) * sx); x < int(math.Ceil((c.x+side/2)*sx)); x++ {
				img.SetRGBA(x, y, col)
			}
		}
	}
	// the marks: two bits each, highest first; marks after 4 T are colour 0
	for i, m := range marks {
		v := byte(0)
		if i/4 < len(cb) {
			v = cb[i/4] >> uint(6-2*(i%4)) & 3
		}
		disc(m, 0.33*z, palette[v])
	}
	for _, c := range []pt{{100, 410}, {1500, 410}, {1500, 1600}, {100, 1600}} {
		disc(c, 51.7, palette[0])
		disc(c, 38.5, palette[3])
		disc(c, 27.5, palette[0])
		disc(c, 16.5, palette[2])
	}
	// the key; a light frame so that the dark square shows on the dark ground
	for k, x := range []float64{140, 306, 472, 638} {
		square(pt{x, 1742}, 72, palette[3])
		square(pt{x, 1742}, 64, palette[k])
	}
	return img
}

// codedForMarks makes the T = floor(marks / 4) coded bytes, as in the strip.
func codedForMarks(data []byte, marks int) ([]byte, error) {
	t := marks / 4
	b, l := blocksOf(t)
	k := l - 64
	if k <= 0 || len(data) < 1 || len(data)+6 > b*k {
		return nil, fmt.Errorf("data does not fit %d marks", marks)
	}
	return codedBytesT(data, t)
}
