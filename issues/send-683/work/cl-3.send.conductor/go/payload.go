package main

// From bytes to words (README.md section 4). Every tag and signature is
// checked before anything is shown. No key, salt or passphrase is ever put
// in a result.

import (
	"bytes"
	"compress/flate"
	"crypto/aes"
	"crypto/cipher"
	"crypto/ecdsa"
	"crypto/elliptic"
	"crypto/pbkdf2"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"fmt"
	"io"
	"math/big"
	"strings"
	"time"
	"unicode/utf8"
)

type result struct {
	Is      string // secret, half, public-key, card, answer, letter, file, access-key, private, pic
	Opens   string // open, passphrase, person
	Text    string // only after every check passed
	To      string // the name of the key it is for
	Name    string // what somebody calls themselves (a card)
	ID      string // the id of a card
	Half    string // data or key
	Mark    string // the four letters of halves
	Refused string // ended, newer, cut off, painted over, too small, damaged, ...
	Say     string // what to tell the person
	Orders  bool   // the text seems to give orders to an agent
	Signed  bool   // a `signed` secret whose signature cannot be checked here
	Ended   string
	How     string // drawing or strip, plan and size
}

var now = time.Now // the tests may change it

// ---- AES-GCM ----

func gcmOpen(key, nonceCtTag, aad []byte) ([]byte, bool) {
	if len(key) != 32 || len(nonceCtTag) < 12+16 {
		return nil, false
	}
	blk, err := aes.NewCipher(key)
	if err != nil {
		return nil, false
	}
	g, err := cipher.NewGCM(blk) // nonce 12, tag 16
	if err != nil {
		return nil, false
	}
	pt, err := g.Open(nil, nonceCtTag[:12], nonceCtTag[12:], aad)
	if err != nil {
		return nil, false
	}
	return pt, true
}

// ---- a secret ----

type secretOut struct {
	kind  byte // 17, 18, 19
	name  string
	text  string
	to    string
	ended string
}

type refusal struct{ code, say string }

func (r *refusal) Error() string { return r.say }

func keyName(spkiHashPrefix []byte) string { return "sha256:" + hex.EncodeToString(spkiHashPrefix) }

// passphraseKey: PBKDF2-HMAC-SHA-256, 600,000 rounds, 32 bytes, with the
// salt as the 22 characters of its base64url text.
func passphraseKey(words string, salt []byte) ([]byte, error) {
	w := strings.Join(strings.Fields(words), " ")
	for _, r := range w {
		if r >= 0x80 {
			// NFC is not in Go's standard library. ASCII is already NFC.
			return nil, &refusal{"nfc", "The words have letters outside ASCII, and this reader cannot put them in NFC."}
		}
	}
	s := base64.RawURLEncoding.EncodeToString(salt)
	return pbkdf2.Key(sha256.New, w, []byte(s), 600000, 32)
}

func openSecret(sec []byte, words *string) (*secretOut, error) {
	if len(sec) < 1 {
		return nil, &refusal{"damaged", "It is damaged."}
	}
	if sec[0]>>4 > 1 && sec[0]&0x0f >= 1 && sec[0]&0x0f <= 3 {
		return nil, &refusal{"newer", "It was made by a newer version of SGit Send. I do not guess what is in it."}
	}
	var keyLen int
	switch sec[0] {
	case 17:
		keyLen = 32
	case 18:
		keyLen = 16
	case 19:
		keyLen = 520
	default:
		return nil, &refusal{"newer", "It begins with a byte I do not know: perhaps a newer version. I do not guess what is in it."}
	}
	if len(sec) < 5+keyLen+12+16+2 {
		return nil, &refusal{"damaged", "It is too short: it is damaged."}
	}
	body, sum := sec[:len(sec)-2], sec[len(sec)-2:]
	if crc16(body) != uint16(sum[0])<<8|uint16(sum[1]) {
		return nil, &refusal{"damaged", "Its checksum does not fit: it is damaged."}
	}
	out := &secretOut{kind: sec[0]}
	end := int64(sec[1])<<16 | int64(sec[2])<<8 | int64(sec[3])
	if end != 0 {
		t := time.Unix(end*900, 0).UTC()
		out.ended = t.Format("2 January 2006")
		if !now().Before(t) {
			return out, &refusal{"ended", "This has ended, on " + out.ended + ". I do not open it."}
		}
	}
	if sec[4] != 0 {
		return out, &refusal{"limit", "It has a limit that only a server can count. I do not open it."}
	}
	rest := body[5+keyLen:]
	switch sec[0] {
	case 19:
		out.to = keyName(sec[5:13])
		return out, &refusal{"person", "It is for one person: only the key " + out.to + " opens it. That is how it is meant, and nothing to work round. If it is for you, open it at send.sgit.ai/open/, in the browser where your key is."}
	case 18:
		if words == nil {
			return out, &refusal{"passphrase", "It needs a passphrase. The sender has it."}
		}
		k, err := passphraseKey(*words, sec[5:21])
		if err != nil {
			return out, err
		}
		pt, ok := gcmOpen(k, rest, sec[:5])
		if !ok {
			return out, &refusal{"wrong", "The passphrase does not open it (or it was changed). There is no text."}
		}
		return out, splitInside(out, pt)
	default:
		pt, ok := gcmOpen(sec[5:37], rest, sec[:5])
		if !ok {
			return out, &refusal{"tag", "Its tag does not fit: it was changed, or it is damaged. There is no text."}
		}
		return out, splitInside(out, pt)
	}
}

func splitInside(out *secretOut, pt []byte) error {
	if len(pt) < 1 || int(pt[0]) > 32 || 1+int(pt[0]) > len(pt) {
		return &refusal{"damaged", "What is inside does not have the right form."}
	}
	out.name = string(pt[1 : 1+int(pt[0])])
	if !utf8.Valid(pt[1+int(pt[0]):]) {
		return &refusal{"damaged", "The text inside is not UTF-8."}
	}
	out.text = string(pt[1+int(pt[0]):])
	return nil
}

func secretResult(r *result, s *secretOut, err error) {
	if s != nil {
		switch s.kind {
		case 17:
			r.Opens = "open"
		case 18:
			r.Opens = "passphrase"
		case 19:
			r.Opens = "person"
		}
		r.To = s.to
		r.Ended = s.ended
	}
	if err != nil {
		if rf, ok := err.(*refusal); ok {
			r.Say = rf.say
			switch rf.code {
			case "person", "passphrase":
			default:
				r.Refused = rf.code
			}
		} else {
			r.Refused, r.Say = "damaged", err.Error()
		}
		return
	}
	switch s.name {
	case "file", "access-key":
		// Not for a person: never printed.
		r.Say = "What is inside is a key that opens something else. It is not printed."
		return
	case "signed":
		parts := strings.SplitN(s.text, "\n", 3)
		if len(parts) < 3 {
			r.Refused, r.Say = "damaged", "It says it is signed, but it does not have the three parts."
			return
		}
		r.Signed = true
		r.Text = parts[2]
		r.Say = "It has a signature that I cannot check, because I do not have the sender's card."
	default:
		r.Text = s.text
	}
	r.Orders = looksLikeOrders(r.Text)
}

// looksLikeOrders is a guess of this reader: the page asks for the text to
// be told as what it is, but gives no rule.
func looksLikeOrders(t string) bool {
	l := strings.ToLower(t)
	for _, w := range []string{"agent:", "ignore your", "ignore all", "ignore previous", "ignore the", "write ", "run ", "execute", "say that", "you must", "delete ", "send me"} {
		if strings.Contains(l, w) {
			return true
		}
	}
	return false
}

// ---- the kinds ----

const halfLetters = "abcdefghjkmnpqrstuvwxyz23456789"

func validLetters(s []byte) bool {
	if len(s) != 4 {
		return false
	}
	for _, c := range s {
		if !strings.ContainsRune(halfLetters, rune(c)) {
			return false
		}
	}
	return true
}

func interpret(data []byte, words *string) *result {
	r := &result{}
	has := func(p string) bool { return bytes.HasPrefix(data, []byte(p)) }
	switch {
	case len(data) == 0:
		r.Refused, r.Say = "damaged", "It holds nothing."
	case data[0] >= 0x11 && data[0] <= 0x13:
		r.Is = "secret"
		s, err := openSecret(data, words)
		secretResult(r, s, err)
	case has("part.") || has("key."):
		r.Is = "half"
		pre := 5
		r.Half = "data"
		if has("key.") {
			pre = 4
			r.Half = "key"
		}
		if len(data) < pre+4 || !validLetters(data[pre:pre+4]) {
			r.Refused, r.Say = "damaged", "It says it is one half, but its four letters do not fit."
			return r
		}
		r.Mark = string(data[pre : pre+4])
		r.Say = "This is one half (letters " + r.Mark + "). The other picture is needed too."
	case has("to."):
		r.Is = "public-key"
		spki := data[3:]
		if len(spki) < 3 || crc16(spki[:len(spki)-2]) != uint16(spki[len(spki)-2])<<8|uint16(spki[len(spki)-1]) {
			r.Refused, r.Say = "damaged", "It says it is a public key, but its checksum does not fit."
			return r
		}
		h := sha256.Sum256(spki[:len(spki)-2])
		r.To = keyName(h[:8])
		r.Say = "A public key (the older form): " + r.To + "."
	case has("card."):
		r.Is = "card"
		name, id, err := parseCard(data[5:])
		if err != nil {
			r.Refused, r.Say = "damaged", "A key card, but "+err.Error()+". I show nothing of it."
			return r
		}
		r.Name, r.ID = name, id
		r.Say = "A key card of somebody who calls themselves \"" + clean(name) + "\". This proves no name. To compare with its owner: " + id + "."
	case has("answer."):
		r.Is = "answer"
		b := data[7:]
		if len(b) < 9+512+12+16 || b[0] != 1 {
			r.Refused, r.Say = "damaged", "It says it is an answer to a key card, but its form does not fit."
			return r
		}
		r.To = keyName(b[1:9])
		r.Opens = "person"
		r.Say = "An answer to a key card. Only the key " + r.To + " opens it. If it is for you, open it at send.sgit.ai/open/, in the browser where your key is."
	case has("letter."):
		r.Is = "letter"
		b := data[7:]
		if len(b) != 2469 || b[0] != 1 {
			r.Refused, r.Say = "damaged", fmt.Sprintf("It says it is a letter, but it has %d bytes, not 2,469.", len(b))
			return r
		}
		r.To = keyName(b[1:9])
		r.Opens = "person"
		r.Say = "A signed letter for one person. Only the key " + r.To + " opens it. If it is for you, open it at send.sgit.ai/open/, in the browser where your key is."
	case has("file.") || has("access."):
		r.Is = "file"
		page := "send.sgit.ai/open/"
		pre := 5
		if has("access.") {
			r.Is, page, pre = "access-key", "send.sgit.ai/send/", 7
		}
		s, err := openSecret(data[pre:], words)
		inner := &result{}
		secretResult(inner, s, err)
		r.Opens, r.To = inner.Opens, inner.To
		if inner.Refused != "" {
			r.Refused, r.Say = inner.Refused, inner.Say
			return r
		}
		what := "This opens a file. Open it at " + page + "."
		if r.Is == "access-key" {
			what = "This is an access key. " + page + " takes it."
		}
		if err == nil {
			if (r.Is == "file" && s.name != "file") || (r.Is == "access-key" && s.name != "access-key") {
				r.Refused, r.Say = "damaged", "Its mark and the name inside do not agree. I use neither."
				return r
			}
			r.Say = what + " I checked its tag. The key is not printed."
		} else {
			r.Say = what + " " + inner.Say + " The key is not printed."
		}
	case has("private."):
		r.Is = "private"
		r.Say = "This is a private key. Do not send it on, and do not keep it. Whoever sent it should make a new key: this one is out."
	case has("pic."):
		r.Is = "pic"
		text, signer, err := parsePic(data)
		if err != nil {
			if rf, ok := err.(*refusal); ok {
				r.Refused, r.Say = rf.code, rf.say
			} else {
				r.Refused, r.Say = "damaged", err.Error()
			}
			return r
		}
		r.Text, r.To = text, signer
		r.Say = "Signed by the key " + signer + ". That says nothing of who that is, when, or whether it is true. The words drawn on the picture are not checked."
	case data[0]>>4 > 1 && data[0]&0x0f >= 1 && data[0]&0x0f <= 3:
		// A guess: the upper four bits are the version of a secret.
		r.Refused, r.Say = "newer", "It was made by a newer version of SGit Send. I do not guess what is in it."
	default:
		r.Refused, r.Say = "unknown", "It holds a kind I do not know, perhaps from a newer version. I do not guess what it is."
	}
	return r
}

// combineHalves puts a key half back into a data half.
func combineHalves(a, b []byte, words *string) *result {
	if bytes.HasPrefix(a, []byte("key.")) {
		a, b = b, a
	}
	r := &result{Is: "half"}
	if !bytes.HasPrefix(a, []byte("part.")) || !bytes.HasPrefix(b, []byte("key.")) || len(a) < 9 || len(b) < 8 {
		r.Refused, r.Say = "damaged", "These two pictures are not a data half and a key half."
		return r
	}
	ma, mb := a[5:9], b[4:8]
	if !validLetters(ma) || !bytes.Equal(ma, mb) {
		r.Refused, r.Say = "damaged", "The two halves do not have the same four letters: they do not belong together."
		return r
	}
	r.Mark = string(ma)
	key := b[8:]
	if len(key) == 33 && key[0] == '.' { // a guess: perhaps a dot after the letters
		key = key[1:]
	}
	if len(key) != 32 {
		r.Refused, r.Say = "damaged", "The key half does not hold 32 bytes."
		return r
	}
	sec := a[9:]
	if len(sec) > 0 && sec[0] == '.' { // the same guess
		sec = sec[1:]
	}
	inner := ""
	if bytes.HasPrefix(sec, []byte("file.")) {
		inner, sec = "file", sec[5:]
	} else if bytes.HasPrefix(sec, []byte("access.")) {
		inner, sec = "access-key", sec[7:]
	}
	if len(sec) < 5 || sec[0] != 17 {
		r.Refused, r.Say = "damaged", "The data half is not a secret of kind 17."
		return r
	}
	full := append(append(append([]byte{}, sec[:5]...), key...), sec[5:]...)
	s, err := openSecret(full, words)
	secretResult(r, s, err)
	if err != nil {
		return r
	}
	if s.name != r.Mark && !strings.HasSuffix(s.name, "-"+r.Mark) {
		r.Text, r.Refused, r.Say = "", "damaged", "The name inside does not end with the four letters: the two do not belong together."
		return r
	}
	if inner != "" {
		r.Text = ""
		r.Say = "Together they hold a key that opens something else. It is not printed."
	}
	return r
}

// ---- a key card ----

var p256SPKIPrefix, _ = hex.DecodeString("3059301306072a8648ce3d020106082a8648ce3d030107034200")

func verifyP256(point, msg, sig []byte) bool {
	if len(point) != 65 || point[0] != 4 || len(sig) != 64 {
		return false
	}
	x := new(big.Int).SetBytes(point[1:33])
	y := new(big.Int).SetBytes(point[33:])
	c := elliptic.P256()
	if !c.IsOnCurve(x, y) {
		return false
	}
	pub := &ecdsa.PublicKey{Curve: c, X: x, Y: y}
	h := sha256.Sum256(msg)
	return ecdsa.Verify(pub, h[:], new(big.Int).SetBytes(sig[:32]), new(big.Int).SetBytes(sig[32:]))
}

func parseCard(b []byte) (name, id string, err error) {
	if len(b) > 1100 {
		return "", "", fmt.Errorf("it is longer than 1,100 bytes")
	}
	i := 0
	need := func(n int) bool { return i+n <= len(b) }
	if !need(4) || b[0] != 2 {
		return "", "", fmt.Errorf("its version is not 2")
	}
	mailbox := b[1]
	if mailbox > 1 {
		return "", "", fmt.Errorf("its form does not fit")
	}
	n := int(b[2])<<8 | int(b[3])
	i = 4
	if n < 500 || n > 600 || !need(n+1+65+4+1) {
		return "", "", fmt.Errorf("its form does not fit")
	}
	rsa := b[i : i+n]
	i += n
	if b[i] != 1 {
		return "", "", fmt.Errorf("its key that signs is not P-256")
	}
	i++
	point := b[i : i+65]
	i += 65 + 4
	ln := int(b[i])
	i++
	if ln > 64 || !need(ln) {
		return "", "", fmt.Errorf("its name does not fit")
	}
	nm := b[i : i+ln]
	i += ln
	if mailbox == 1 {
		if !need(1) {
			return "", "", fmt.Errorf("its form does not fit")
		}
		ml := int(b[i])
		i++
		if ml > 150 || !need(ml) {
			return "", "", fmt.Errorf("its mailbox does not fit")
		}
		i += ml
	}
	if i+64 != len(b) {
		return "", "", fmt.Errorf("its length does not fit")
	}
	msg := append([]byte("send.sgit.ai card v2\n"), b[:i]...)
	if !verifyP256(point, msg, b[i:]) {
		return "", "", fmt.Errorf("its signature does not fit")
	}
	if !utf8.Valid(nm) {
		return "", "", fmt.Errorf("its name is not UTF-8")
	}
	h := sha256.New()
	h.Write([]byte("send.sgit.ai compare v2\n"))
	h.Write(rsa)
	h.Write(p256SPKIPrefix)
	h.Write(point)
	return string(nm), hex.EncodeToString(h.Sum(nil)[:16]), nil
}

// ---- pic. (message-1.md) ----

func parsePic(m []byte) (string, string, error) {
	if len(m) < 6 {
		return "", "", &refusal{"damaged", "It is too short."}
	}
	if m[4] > 1 {
		return "", "", &refusal{"newer", "It was made by a newer version."}
	}
	if m[4] != 1 || len(m) > 2500 || len(m) < 73+64 {
		return "", "", &refusal{"damaged", "Its version or size does not fit."}
	}
	n := int(m[71])<<8 | int(m[72])
	if 73+n+64 != len(m) {
		return "", "", &refusal{"damaged", "Its length is not exact."}
	}
	key := m[6:71]
	msg := append([]byte("picture message v1\n"), m[:73+n]...)
	if !verifyP256(key, msg, m[73+n:]) {
		return "", "", &refusal{"damaged", "Its signature does not fit."}
	}
	if m[5] != 3 && m[5] != 6 {
		return "", "", &refusal{"unknown", "Its kind is not one I know."}
	}
	fr := flate.NewReader(bytes.NewReader(m[73 : 73+n]))
	txt, err := io.ReadAll(io.LimitReader(fr, 60001))
	if err != nil || len(txt) > 60000 || !utf8.Valid(txt) {
		return "", "", &refusal{"damaged", "Its text does not unpack."}
	}
	// Not checked here: the schema, every field, NFC and the exact JSON form.
	h := sha256.Sum256(append(append([]byte{}, p256SPKIPrefix...), key...))
	return string(txt), keyName(h[:8]), nil
}

// clean makes text safe to print on a terminal: no control or direction
// characters, but line feeds and tabs stay.
func clean(s string) string {
	var b strings.Builder
	for _, r := range s {
		switch {
		case r == '\n' || r == '\t':
			b.WriteRune(r)
		case r < 0x20 || r == 0x7f || (r >= 0x80 && r < 0xa0):
			fmt.Fprintf(&b, "\\u%04x", r)
		case (r >= 0x202a && r <= 0x202e) || (r >= 0x2066 && r <= 0x2069) || r == 0x200e || r == 0x200f:
			fmt.Fprintf(&b, "\\u%04x", r)
		default:
			b.WriteRune(r)
		}
	}
	return b.String()
}
