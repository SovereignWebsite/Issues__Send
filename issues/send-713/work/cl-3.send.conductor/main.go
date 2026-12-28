// gomake makes pictures for send.sgit.ai, in the strip form, from the description.
package main

import (
	"flag"
	"fmt"
	"os"
)

var makePicture func(path string, data []byte) error

func makeStripPicture(path string, data []byte) error {
	g, r, d, err := stripGrid(data)
	if err != nil {
		return err
	}
	img, err := renderStrip(g, 1080, 1350, 30)
	if err != nil {
		return err
	}
	t := stripT(r, d)
	b, l := blocksOf(t)
	fmt.Fprintf(os.Stderr, "%s: strip %d x %d, %d bytes, T %d in %d blocks of %d, %d left over\n", path, r, d, len(data), t, b, l, t-b*l)
	return writePNG(path, img)
}

func makeDrawingPicture(path string, data []byte, drawing string) error {
	df, err := loadDrawings(*drawingsPath)
	if err != nil {
		return err
	}
	idx := -1
	for i, d := range df.Drawings {
		if d.ID == drawing {
			idx = i
		}
	}
	if idx < 0 {
		return fmt.Errorf("no drawing %q", drawing)
	}
	z, marks, err := chooseDrawingSize(df, idx, len(data))
	if err != nil {
		return err
	}
	cb, err := codedForMarks(data, len(marks))
	if err != nil {
		return err
	}
	img := renderDrawing(marks, z, cb, 1200, 1500)
	fmt.Fprintf(os.Stderr, "%s: drawing %q, size %g, %d marks, %d bytes\n", path, drawing, z, len(marks), len(data))
	return writePNG(path, img)
}

var drawingsPath = flag.String("drawings", "drawings.json", "the file of drawings")

func main() {
	form := flag.String("form", "strip", "strip or drawing")
	drawing := flag.String("drawing", "saturn", "for the drawing form: which drawing")
	drawing2 := flag.String("drawing2", "blossom", "for halves in the drawing form: the drawing of the key half")
	text := flag.String("text", "", "the made-up text to put in")
	out := flag.String("out", "", "the picture to write (for halves: the data half)")
	out2 := flag.String("out2", "", "for halves: the key half")
	joined := flag.String("joined", "", "for halves: also write the secret put together again from the two halves, as one picture of kind 17")
	flag.Usage = func() {
		fmt.Fprintln(os.Stderr, "usage: gomake open|halves [-form strip|drawing] [-drawing ID] [-drawing2 ID] -text TEXT -out P.png [-out2 KEY.png]")
	}
	if len(os.Args) < 2 {
		flag.Usage()
		os.Exit(2)
	}
	cmd := os.Args[1]
	if cmd == "copy" {
		if len(os.Args) != 4 {
			fmt.Fprintln(os.Stderr, "usage: gomake copy IN.png OUT.jpg (800 wide, quality 70)")
			os.Exit(2)
		}
		if err := jpegCopy(os.Args[2], os.Args[3], 800, 70); err != nil {
			fmt.Fprintln(os.Stderr, "gomake:", err)
			os.Exit(1)
		}
		return
	}
	flag.CommandLine.Parse(os.Args[2:])
	if *text == "" || *out == "" {
		flag.Usage()
		os.Exit(2)
	}
	var err error
	which := *drawing
	switch *form {
	case "strip":
		makePicture = makeStripPicture
	case "drawing":
		makePicture = func(p string, d []byte) error { return makeDrawingPicture(p, d, which) }
	default:
		flag.Usage()
		os.Exit(2)
	}
	switch cmd {
	case "open":
		var s []byte
		if s, err = newOpenSecret("", *text); err == nil {
			err = makePicture(*out, s)
		}
	case "halves":
		if *out2 == "" {
			flag.Usage()
			os.Exit(2)
		}
		var mark string
		var s []byte
		if mark, err = randomLetters(); err == nil {
			if s, err = newOpenSecret(mark, *text); err == nil {
				part, key := halves(s, mark)
				if err = makePicture(*out, part); err == nil {
					which = *drawing2
					err = makePicture(*out2, key)
					if err == nil && *joined != "" {
						var j []byte
						if j, err = joinHalves(part, key); err == nil {
							which = *drawing
							err = makePicture(*joined, j)
						}
					}
				}
			}
		}
	default:
		flag.Usage()
		os.Exit(2)
	}
	if err != nil {
		fmt.Fprintln(os.Stderr, "gomake:", err)
		os.Exit(1)
	}
}
