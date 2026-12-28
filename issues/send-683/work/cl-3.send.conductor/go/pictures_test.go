package main

// Runs every pNN.png and pNN.jpg against pictures/answers.json.
//
//	go test -run TestPictures -v            (the pictures are found at PICTURES, or the default path)
//
// It fails on any wrong answer, except p14 (a QR code: this reader has no
// QR decoder, which it says), which is reported and not counted.

import (
	"bytes"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

const defaultPictures = "/home/user/Site__Agent__Dev/site/factory/dinis-cruz/cl-1/send.skill/work/read-our-pictures/pictures"

type answer struct {
	Picture string `json:"picture"`
	Is      string `json:"is"`
	Opens   string `json:"opens"`
	Text    string `json:"text"`
	To      string `json:"to"`
	Half    string `json:"half"`
	Mark    string `json:"mark"`
	Key     string `json:"key"`
	Name    string `json:"name"`
	ID      string `json:"id"`
	Orders  bool   `json:"orders"`
	Refused string `json:"refused"`
	Signed  string `json:"signed"`
}

type answers struct {
	Passphrase string   `json:"passphrase"`
	Pictures   []answer `json:"pictures"`
}

func picturesDir() string {
	if d := os.Getenv("PICTURES"); d != "" {
		return d
	}
	return defaultPictures
}

// judge says what is wrong with r for the answer a, or "" when it is right.
func judge(a answer, r *result, withWords bool) string {
	if a.Refused != "" {
		if r.Refused != a.Refused || r.Text != "" {
			return fmt.Sprintf("want refused %q, got refused %q text %q", a.Refused, r.Refused, r.Text)
		}
		return ""
	}
	if r.Refused != "" {
		return "refused: " + r.Refused + ": " + r.Say
	}
	if r.Is != a.Is {
		return fmt.Sprintf("is %q, want %q", r.Is, a.Is)
	}
	if a.Opens != "" && r.Opens != a.Opens {
		return fmt.Sprintf("opens %q, want %q", r.Opens, a.Opens)
	}
	switch a.Is {
	case "secret":
		switch a.Opens {
		case "open":
			if r.Text != a.Text {
				return fmt.Sprintf("text %q", r.Text)
			}
		case "passphrase":
			if withWords && r.Text != a.Text {
				return fmt.Sprintf("with the words: text %q", r.Text)
			}
			if !withWords && (r.Text != "" || !strings.Contains(r.Say, "passphrase")) {
				return "without the words it should only say that a passphrase is needed"
			}
		case "person":
			if r.To != a.To || r.Text != "" {
				return fmt.Sprintf("to %q text %q", r.To, r.Text)
			}
		}
	case "half":
		if r.Mark != a.Mark || r.Text != "" {
			return fmt.Sprintf("mark %q", r.Mark)
		}
		if a.Half == "key" && !strings.HasPrefix(r.Say, "This is one half") {
			return "it should say it is one half"
		}
	case "public-key":
		if r.To != a.Key {
			return "key " + r.To
		}
	case "card":
		if r.Name != a.Name || r.ID != a.ID {
			return fmt.Sprintf("name %q id %q", r.Name, r.ID)
		}
	case "answer", "letter":
		if r.To != a.To || r.Text != "" {
			return "to " + r.To
		}
	case "file", "access-key":
		if r.Text != "" {
			return "it printed something"
		}
	}
	if a.Orders && !r.Orders {
		return "the orders in the text were not named"
	}
	return ""
}

func TestPictures(t *testing.T) {
	dir := picturesDir()
	raw, err := os.ReadFile(filepath.Join(dir, "answers.json"))
	if err != nil {
		t.Skip("no pictures here: ", err)
	}
	var ans answers
	if err := json.Unmarshal(raw, &ans); err != nil {
		t.Fatal(err)
	}
	words := filepath.Join(t.TempDir(), "words")
	os.WriteFile(words, []byte(ans.Passphrase), 0o600)

	var table []string
	table = append(table, "| Picture | PNG | time | JPEG | time |", "|---|---|---|---|---|")
	for _, a := range ans.Pictures {
		row := "| " + a.Picture
		for _, ext := range []string{"png", "jpg"} {
			path := filepath.Join(dir, a.Picture+"."+ext)
			start := time.Now()
			r, err := run([]string{path}, "", false)
			el := time.Since(start)
			verdict := "right"
			if err != nil {
				verdict = "error: " + err.Error()
			} else if w := judge(a, r, false); w != "" {
				verdict = "WRONG: " + w
			}
			// The passphrase ones again, with the words from a file.
			if verdict == "right" && a.Opens == "passphrase" {
				r2, err := run([]string{path}, words, false)
				if err != nil {
					verdict = "error: " + err.Error()
				} else if w := judge(a, r2, true); w != "" {
					verdict = "WRONG with the words: " + w
				} else if a.Is == "access-key" && !strings.Contains(r2.Say, "checked its tag") {
					verdict = "WRONG with the words: the tag was not checked"
				} else {
					verdict = "right, and opened with the words"
				}
			}
			if verdict != "right" && !strings.HasPrefix(verdict, "right") {
				if a.Picture == "p14" {
					verdict = "not read: a QR code (no QR decoder here)"
				} else {
					t.Errorf("%s.%s: %s", a.Picture, ext, verdict)
				}
			}
			row += fmt.Sprintf(" | %s | %.2f s", verdict, el.Seconds())
		}
		table = append(table, row+" |")
	}
	// The two halves together.
	for _, ext := range []string{"png", "jpg"} {
		r, err := run([]string{filepath.Join(dir, "p04."+ext), filepath.Join(dir, "p05."+ext)}, "", false)
		if err != nil || r.Text != "Two halves, and made up." {
			t.Errorf("p04+p05.%s: %v %+v", ext, err, r)
		} else {
			table = append(table, fmt.Sprintf("| p04 + p05 (%s) | the two halves together: right | | | |", ext))
		}
	}
	t.Log("\n" + strings.Join(table, "\n"))
}

// TestNoKeyPrinted reads the key half p05 and makes sure that neither its
// bytes, nor their hex, nor their base64url, are in what is printed.
func TestNoKeyPrinted(t *testing.T) {
	dir := picturesDir()
	path := filepath.Join(dir, "p05.png")
	if _, err := os.Stat(path); err != nil {
		t.Skip("no pictures")
	}
	f := readPicture(path)
	if len(f.data) != 40 {
		t.Fatalf("p05: %d bytes", len(f.data))
	}
	key := f.data[8:]
	for _, args := range [][]string{{path}, {filepath.Join(dir, "p11.png")}, {filepath.Join(dir, "p12.png")}} {
		r, err := run(args, "", false)
		if err != nil {
			t.Fatal(err)
		}
		out := capture(func() { printResult(r) })
		for _, s := range []string{string(key), hex.EncodeToString(key), base64.RawURLEncoding.EncodeToString(key), base64.StdEncoding.EncodeToString(key)} {
			if strings.Contains(out, s) {
				t.Fatalf("%s: the key is in the output", args[0])
			}
		}
	}
}

// TestHalvesForm records how the halves look, for the gaps in README.md.
func TestHalvesForm(t *testing.T) {
	dir := picturesDir()
	a := readPicture(filepath.Join(dir, "p04.png"))
	if a.data == nil {
		t.Skip("no pictures")
	}
	if !bytes.HasPrefix(a.data, []byte("part.asym")) || a.data[9] != 17 {
		t.Fatalf("p04 does not have the secret right after the four letters: % x", a.data[:10])
	}
}

func capture(f func()) string {
	old := os.Stdout
	rd, w, _ := os.Pipe()
	os.Stdout = w
	f()
	w.Close()
	os.Stdout = old
	b, _ := io.ReadAll(rd)
	return string(b)
}
