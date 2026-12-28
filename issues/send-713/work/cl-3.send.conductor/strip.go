package main

import (
	"encoding/binary"
	"errors"
	"image"
	"image/color"
	"image/png"
	"math"
	"os"
)

var palette = [4]color.RGBA{
	{0x0b, 0x1f, 0x33, 255}, // 0 dark
	{0x14, 0xb8, 0xa6, 255}, // 1
	{0xf5, 0x9e, 0x0b, 255}, // 2
	{0xf6, 0xf2, 0xe9, 255}, // 3 light
}

const stripVersion = 1

func stripT(r, d int) int { return (r*d - 40) / 4 }

func blocksOf(t int) (b, l int) {
	b = (t + 254) / 255
	if b < 1 {
		b = 1
	}
	return b, t / b
}

// capacity is how many data bytes fit, after the 6 bytes of n and checksum.
func capacity(r, d int) int {
	t := stripT(r, d)
	b, l := blocksOf(t)
	if l <= 64 {
		return -1
	}
	return b*(l-64) - 6
}

// chooseSize picks R (8 to 160) and D (a multiple of 8) that hold n data bytes with
// the largest cells in a strip area of areaW x areaH pixels, and of those the fewest
// cells. The description does not say how to choose.
const areaW, areaH = 1000, 900

func chooseSize(n int) (r, d int, err error) {
	best, bestCells := 0.0, 0
	for dd := 8; dd <= 2000; dd += 8 {
		for rr := 8; rr <= 160; rr++ {
			if capacity(rr, dd) < n {
				continue
			}
			c := math.Min(float64(areaW)/float64(dd+20), float64(areaH)/float64(rr+4))
			if c > best+1e-9 || (math.Abs(c-best) < 1e-9 && rr*dd < bestCells) {
				best, bestCells, r, d = c, rr*dd, rr, dd
			}
			break // more rows only make the cells smaller
		}
	}
	if r == 0 {
		return 0, 0, errors.New("too big for a strip")
	}
	return r, d, nil
}

func xorshiftPattern(b []byte) {
	s := uint32(0x5347)
	for i := range b {
		s ^= s << 13
		s ^= s >> 17
		s ^= s << 5
		b[i] ^= byte(s)
	}
}

// codedBytes makes the T coded bytes for data.
func codedBytes(data []byte, r, d int) ([]byte, error) {
	return codedBytesT(data, stripT(r, d))
}

// codedBytesT makes T coded bytes: envelope, Reed-Solomon blocks taking turns, public pattern.
func codedBytesT(data []byte, t int) ([]byte, error) {
	b, l := blocksOf(t)
	k := l - 64
	if len(data) < 1 || len(data) > 65535 || len(data)+6 > b*k {
		return nil, errors.New("data does not fit")
	}
	env := make([]byte, b*k)
	binary.BigEndian.PutUint16(env[0:], uint16(len(data)))
	ck := append([]byte{stripVersion, byte(len(data) >> 8), byte(len(data))}, data...)
	binary.BigEndian.PutUint32(env[2:], crc32IEEE(ck))
	copy(env[6:], data)
	out := make([]byte, t) // bytes after B x L stay 0 (they are "nothing")
	for bi := 0; bi < b; bi++ {
		msg := env[bi*k : (bi+1)*k]
		cw := append(append([]byte{}, msg...), rsEncode(msg, 64)...)
		for i := 0; i < l; i++ {
			out[i*b+bi] = cw[i]
		}
	}
	xorshiftPattern(out)
	return out, nil
}

// dataCells gives the colour number of each of the R x D data cells, in reading order
// (down the first data column, then down the next).
func dataCells(data []byte, r, d int) ([]byte, error) {
	cb, err := codedBytes(data, r, d)
	if err != nil {
		return nil, err
	}
	cells := make([]byte, 0, r*d)
	vb := byte(stripVersion<<4 | (^stripVersion & 0xf))
	for rep := 0; rep < 3; rep++ {
		for i := 7; i >= 0; i-- {
			if vb>>uint(i)&1 == 1 {
				cells = append(cells, 0)
			} else {
				cells = append(cells, 3)
			}
		}
	}
	cells = append(cells, 0, 1, 2, 3, 0, 1, 2, 3)
	for _, x := range cb {
		cells = append(cells, x>>6&3, x>>4&3, x>>2&3, x&3)
	}
	for len(cells) < r*d-8 {
		cells = append(cells, 3)
	}
	cells = append(cells, 0, 1, 2, 3, 0, 1, 2, 3)
	if len(cells) != r*d {
		return nil, errors.New("internal: cell count")
	}
	return cells, nil
}

var startMark = []byte{0, 0, 0, 3, 0, 3, 0, 3}
var endMark = []byte{3, 0, 3, 0, 3, 0, 0, 0}

// stripGrid is the whole strip with its border, (R + 4) rows x (D + 20) columns.
func stripGrid(data []byte) ([][]byte, int, int, error) {
	r, d, err := chooseSize(len(data))
	if err != nil {
		return nil, 0, 0, err
	}
	cells, err := dataCells(data, r, d)
	if err != nil {
		return nil, 0, 0, err
	}
	rows, cols := r+4, d+20
	g := make([][]byte, rows)
	for y := range g {
		g[y] = make([]byte, cols)
		for x := range g[y] {
			g[y][x] = 3
		}
	}
	for y := 0; y < r; y++ {
		for i := 0; i < 8; i++ {
			g[y+2][2+i] = startMark[i]
			g[y+2][2+8+d+i] = endMark[i]
		}
	}
	for i, c := range cells {
		col, row := i/r, i%r
		g[row+2][10+col] = c
	}
	return g, r, d, nil
}

// renderStrip draws the strip on a light picture w x h, with cells of cell pixels,
// in the middle across and below the middle.
func renderStrip(g [][]byte, w, h, cell int) (*image.RGBA, error) {
	rows, cols := len(g), len(g[0])
	if cell < 1 {
		cell = 1
	}
	for cell > 6 && (cols*cell > w-80 || rows*cell > h-2*(h/10)-40) {
		cell--
	}
	if cols*cell > w || rows*cell > h {
		return nil, errors.New("strip does not fit the picture")
	}
	img := image.NewRGBA(image.Rect(0, 0, w, h))
	for i := 0; i < len(img.Pix); i += 4 {
		img.Pix[i], img.Pix[i+1], img.Pix[i+2], img.Pix[i+3] = 0xf6, 0xf2, 0xe9, 255
	}
	// a dark band at the top, as a plain front (decoration only)
	for y := 0; y < h/10; y++ {
		for x := 0; x < w; x++ {
			img.SetRGBA(x, y, palette[0])
		}
	}
	x0 := (w - cols*cell) / 2
	y0 := h - rows*cell - h/10
	if y0 < h/10 {
		y0 = (h - rows*cell) / 2
	}
	for y := 0; y < rows; y++ {
		for x := 0; x < cols; x++ {
			c := palette[g[y][x]]
			for py := 0; py < cell; py++ {
				for px := 0; px < cell; px++ {
					img.SetRGBA(x0+x*cell+px, y0+y*cell+py, c)
				}
			}
		}
	}
	return img, nil
}

func writePNG(path string, img image.Image) error {
	f, err := os.Create(path)
	if err != nil {
		return err
	}
	if err := png.Encode(f, img); err != nil {
		f.Close()
		return err
	}
	return f.Close()
}

// readOwnGrid reads data back from a grid made by stripGrid, knowing R and D
// (for the round trip test only; it does not find a strip in a picture).
func readOwnGrid(g [][]byte, r, d int) ([]byte, error) {
	cells := make([]byte, 0, r*d)
	for col := 0; col < d; col++ {
		for row := 0; row < r; row++ {
			cells = append(cells, g[row+2][10+col])
		}
	}
	t := stripT(r, d)
	cb := make([]byte, t)
	for i := 0; i < t; i++ {
		c := cells[32+4*i : 36+4*i]
		cb[i] = c[0]<<6 | c[1]<<4 | c[2]<<2 | c[3]
	}
	xorshiftPattern(cb)
	b, l := blocksOf(t)
	var env []byte
	for bi := 0; bi < b; bi++ {
		cw := make([]byte, l)
		for i := 0; i < l; i++ {
			cw[i] = cb[i*b+bi]
		}
		for _, s := range rsSyndromes(cw, 64) {
			if s != 0 {
				return nil, errors.New("repair needed")
			}
		}
		env = append(env, cw[:l-64]...)
	}
	n := int(binary.BigEndian.Uint16(env))
	if n < 1 || 6+n > len(env) {
		return nil, errors.New("bad n")
	}
	data := env[6 : 6+n]
	ck := append([]byte{stripVersion, env[0], env[1]}, data...)
	if crc32IEEE(ck) != binary.BigEndian.Uint32(env[2:]) {
		return nil, errors.New("checksum")
	}
	return data, nil
}
