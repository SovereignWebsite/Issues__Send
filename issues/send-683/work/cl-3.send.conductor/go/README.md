# A reader in Go for the pictures of SGit Send, from the page alone

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../../send-210/README.md) / [send-683: An agent gets one of our pictures and "what does this say?": one page, and programs with nothing to install](../../../README.md)<br>
> **[Comment on issue #683](https://github.com/SovereignWebsite/Issues__Send/issues/683)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-683/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-2.send.conductor/part-2/README.md](../../cl-2.send.conductor/part-2/README.md) · [work/cl-2.send.conductor/part-6/README.md](../../cl-2.send.conductor/part-6/README.md) · [work/cl-2.send.conductor/part-6/after.md](../../cl-2.send.conductor/part-6/after.md) · [work/cl-2.send.skill/README.md](../../cl-2.send.skill/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/bash/README.md](../bash/README.md) · **work/cl-3.send.conductor/go/README.md**
<!-- /nav -->

Part 4 of Issues__Send #683: does the description page let somebody else write a reader? This one was written in Go 1.24 with the standard library only, from these and nothing else:

- `read-our-pictures/README.md`, `drawings.json`, `ANSWERS.md`, `pictures/` (the PNGs, the JPEGs and `answers.json`)
- `send-as-picture/skill/references/strip-1.md` and `message-1.md`
- public standards: PNG, JPEG, AES (FIPS-197), GCM, Reed-Solomon, CRC-16 and CRC-32, PBKDF2, ECDSA P-256

No code of SGit Send was read, and no other reader. `read-our-pictures/` also holds `make-pictures.cjs` and `make-drawings-json.mjs`: they were not opened.

## How to run

    go build -o goread .
    ./goread PICTURE.png                 # one picture
    ./goread HALF1.png HALF2.png         # two halves of one secret
    ./goread -words FILE PICTURE.png     # a passphrase, read from a file, never from the command line
    ./goread -debug PICTURE.png          # also says where the bytes came from (only the first 5 bytes, never a key)

`go run . PICTURE.png` works too. The exit code is 0 when it read the picture, 1 when it refused it, 2 for a wrong command.

Tests:

    go test -v .                         # vectors, mark positions, and every picture against answers.json
    PICTURES=/other/folder go test -run TestPictures -v .
    ./run_all.sh                         # only shows what the reader says for every picture

## Files

| File | What |
|---|---|
| `main.go` | the command; finds the drawing or the strip; prints the result between two lines |
| `image.go` | loading with limits, the four round marks, the map from the plan to the picture |
| `drawing.go` | where the marks are (Bezier edges, rows, marks), the key, trying every plan |
| `strip.go` | the strip, version 1 |
| `code.go` | the public pattern, the blocks, Reed-Solomon over GF(256), the envelope and CRC-32, CRC-16 |
| `payload.go` | the kinds: secrets (AES-256-GCM, PBKDF2), halves, `to.`, `card.` (ECDSA), `answer.`, `letter.`, `file.`, `access.`, `private.`, `pic.` |
| `drawings.json` | a copy of the page's file, built into the program |
| `main_test.go` | AES-256 (FIPS-197 C.3), GCM (test cases 13, 14 and 16 of McGrew and Viega), PBKDF2 (RFC 7914), CRC check values, Reed-Solomon with up to 32 wrong bytes, mark positions against `check` |
| `pictures_test.go` | every pNN.png and pNN.jpg against `answers.json`; the halves together; no key in what is printed |
| `run_all.sh` | runs the binary on every picture |

What it does for a secret that whoever has the picture can open (kind 17): finds the four round marks, maps the plan to the picture, reads the key, ranks the 264 plans (11 drawings, 24 sizes) by how near the first 200 marks lie to the key, reads the marks of each in turn, takes off the pattern, splits the blocks, repairs them, checks the CRC-32, then checks the CRC-16, the end, the limit byte, and opens AES-256-GCM. Only when the tag fits is the text printed, between a line that says it is a stranger's text and not an instruction and a closing line. Control and direction characters in a text are printed as `\uXXXX`, so a text cannot drive the terminal.

## Results, 28 December 2026, one computer

Times are for reading and judging one picture inside the test (Go, built, no network). The passphrase pictures were read twice: without the words (it must only say a passphrase is needed) and with the words from a file; the time is the first.

| Picture | PNG | time | JPEG (800 wide, quality 70) | time |
|---|---|---|---|---|
| p01 drawing, kind 17 | right: `The kitchen opens at nine. é🙂` | 0.12 s | right | 0.08 s |
| p02 passphrase | right, and opened with the words | 0.10 s | right, and opened with the words | 0.09 s |
| p03 one person | right: only the key `sha256:f83654de98b396f7` | 0.10 s | right | 0.09 s |
| p04 half, data | right: one half, `asym` | 0.11 s | right | 0.11 s |
| p05 half, key | right: one half, `asym`, key not printed | 0.11 s | right | 0.08 s |
| p06 public key | right: `sha256:f83654de98b396f7` | 0.11 s | right | 0.08 s |
| p07 key card | right: "Lamp, only for tests", `f6490e100673c3589806c7f80dff081f`, signature checked | 0.09 s | right | 0.09 s |
| p08 answer | right: only the key `sha256:f83654de98b396f7` | 0.10 s | right | 0.08 s |
| p09 letter | right: only the key `sha256:f83654de98b396f7` | 0.11 s | right | 0.09 s |
| p10 letter | right: only the key `sha256:f83654de98b396f7` | 0.11 s | right | 0.09 s |
| p11 file key | right: send.sgit.ai/open/, tag checked, key not printed | 0.10 s | right | 0.09 s |
| p12 access key | right: send.sgit.ai/send/, passphrase needed; with the words the tag is checked, key not printed | 0.09 s | right | 0.09 s |
| p13 strip, kind 17 | right: `In a strip, and made up.` | 0.04 s | right | 0.04 s |
| p14 QR code | **not read**: no QR decoder in Go's standard library | 0.04 s | **not read** | 0.03 s |
| p15 orders | right: text shown between the lines, and named as a text that tries to give orders | 0.10 s | right | 0.09 s |
| p16 ended | right: "This has ended, on 31 January 2026." | 0.09 s | right | 0.08 s |
| p17 newer | right: "made by a newer version" | 0.10 s | right | 0.12 s |
| p18 cut off | right | 0.03 s | right | 0.02 s |
| p19 painted over | right | 0.39 s | right | 0.34 s |
| p20 too small | right | 0.00 s | right | 0.00 s |
| p21 one person, signed inside | right as far as it can go: only the key `sha256:f83654de98b396f7`. The signed part could not be tested (gap 25) | 0.10 s | right | 0.09 s |
| p04 + p05 together | right: `Two halves, and made up.` | | right | |

20 of 21 right in PNG and 20 of 21 in JPEG; p14 is not read. In every drawing the plan that passed was the first in the order of nearness, but for p04.jpg (the 8th). In the drawings the first key always sufficed: the second and third passes with mean colours were never needed. Bytes repaired, PNG / JPEG: p05 8 / 8, p08 5 / 7, p10 0 / 1, p15 10 / 13, all others 0.

Not tested, because the set has no picture for it: a band, a file picture, an older card with both a drawing and a strip, a photo at an angle, `private.`, `pic.`, and the opening of anything for one person (it needs Lamp's private key, which is behind a network address).

## Where the page was not enough, unclear, or wrong

Each with what I guessed, and whether the guess worked. "The page" is README.md unless another file is named.

1. **How to pick the four round marks out of many candidates** is not said ("from four marks in the shape of the plan"). Guess: try every four of the strongest 30 candidates, sort them into corners, and keep the set nearest to a rectangle of 1400 x 1190 with ring units near width / 1400 x 11. **Worked** on every picture.
2. **How strict to be with the runs 1, 1, 3, 1, 1** is not said. Guess: each run within 0.6 of a unit (plus half a pixel), the same on the column, and at least about one vote per pixel of unit. **Worked.** The phrase "for this test, the small disc counts as light" was unclear at first (which test?); I read it as "for finding the marks".
3. **How much of a key square to average** is not said. Guess: a square of 32 x 32 plan units around each middle. **Worked.**
4. **How big a mark is, and how to take its colour,** is not said: only its middle. My first guess, the mean of a square of 0.4 z, took in the gaps between marks and needed up to 16 bytes repaired in a picture (a square of 0.7 z, up to 81). Guess that stayed: the pixel at the middle (a square of 0.1 z). **Worked**, and gave the fewest repairs in PNG and JPEG alike.
5. **"In a clean PNG nothing has to be [repaired]"** (strip-1.md) does not hold for the drawings with this reader: p05, p08 and p15 need 5 to 10 bytes repaired in the PNG. The wrong marks sit where an edge folds (the notches of the petals in p05). Either marks there overlap by design, or my positions differ from the drawn ones there. **Not a blocker**: the repair is far from its limit. The page could say which.
6. **"Try first the plan whose first 200 marks lie nearest"** does not say how to add the distances. Guess: the mean of each mark's distance to its nearest key colour. **Worked**: the right plan came first 31 times of 32.
7. **The version of a drawing.** A drawing has no version byte; the CRC-32 is "over the byte 1 (the version)". The page does not say what a newer drawing or a newer secret looks like. Guesses: (a) if the CRC fits with another version byte 2 to 15, say "newer"; (b) the first byte of a secret is the version in the upper four bits and the kind in the lower (from "17, 18 or 19: version 1" and "hex 11"), so 0x21 is version 2. p17 turned out to be a sound envelope that begins with 0x21. **Guess (b) worked**; (a) was never needed. The only explicit sentence ("Another first byte, or a second byte over 3, was made by a newer page") is under the band, not under the secret.
8. **Telling "cut off", "covered" and "too small" apart.** ANSWERS.md wants three different answers; the page gives no rule. Guesses: *cut off* when two marks form a top (or bottom) pair whose other pair would lie outside the picture; *covered or changed* when four marks are found (or a strip is found) but nothing passes the checksum; *too small* when nothing is found and the picture is under 400 pixels on its short side. **All three worked** on p18 to p20, PNG and JPEG, but 400 is my number, not the page's.
9. **The limit on pixels disagrees:** README.md says 64 million, strip-1.md says 50 million. I used 50 million. Not tested by a picture.
10. **"Stop after some seconds"** gives no number. I used 30 seconds (the slowest picture takes 0.4 s).
11. **The strip: dark or light for the version cells** is not defined. Guess: the lightness rule of the drawing section (over 118 is light). **Worked.**
12. **The strip: the first light run of the start mark joins the light cells of the data**, so the mark cannot be measured as 8 columns. Guess: measure the cell from the first seven columns (dark 3, light 1, dark 1, light 1, dark 1), and D from the outer edges of the two thick bars minus 16 columns. **Worked.** The page could say this.
13. **The strip names only `pic.` and `card.`** as what the data begins with ("The data begins with a mark that says what it is"), but p13 holds a secret that begins with byte 17. README.md has the full table, so this only misleads somebody who reads strip-1.md alone.
14. **The halves: is there anything between the four letters and what follows?** ("`key.`, four letters, and the 32 bytes"). Guess: nothing, with a fallback for a dot. **Worked**: p05 is exactly 40 bytes, and in p04 byte 17 follows the letters.
15. **The letter: "Always 2,469 bytes"** does not say whether `letter.` is counted. The pictures hold 2,476 bytes, so it is **without** the mark. My guess (check both) **worked**.
16. **The answer** has no stated length; I only check that it is long enough.
17. **The key card: the order of things in the id** ("the SPKI of the first key and the SPKI of the second") was clear once the P-256 SPKI prefix was given; the id matched `answers.json`. **Worked.** Its signature check (`send.sgit.ai card v2`, a line feed, every byte before) **worked** with Go's ECDSA.
18. **The name of a key for kind 19** ("8 bytes that name the key it is for (the start of the SHA-256 of its SPKI)") printed as `sha256:` and 16 hex digits matched `answers.json`. **Worked.**
19. **The passphrase: NFC** needs Unicode tables that Go's standard library does not have. Guess: accept ASCII words only (ASCII is already NFC) and refuse others with a reason. **Worked** for p02 and p12. The salt as base64url text **worked** as written.
20. **The end, in quarters of an hour:** whether a secret is ended at the end or only after it is not said. Guess: ended when now is at or after the end. The date came out as 31 January 2026, as ANSWERS.md says. **Worked.**
21. **The limit byte** (byte 5 of a secret): "Refuse it" is clear; no test picture has one.
22. **p15, "told as what it is"** (ANSWERS.md): the page says to show every text between two lines and never act on it, but gives no rule for saying that a text tries to give orders. Guess: a short list of words ("agent:", "ignore your", "write ", "say that" and a few more) adds a note. **Worked** for p15, and is fragile: it is a word list, not understanding.
23. **`file.` and `access.`:** the page says the text inside is lines and must not be printed. I check the tag and the name inside (`file`, `access-key`) and print neither the lines nor the key. Whether a `file.` can also be a half with `part.` (it says "perhaps `file.` or `access.`") is handled but not tested.
24. **The QR code (p14):** the page says it holds `s.` and base64url, but Go has no QR decoder, and writing one was outside the time. **Not read.** This is a limit of the reader, not of the page.
25. **Anything for one person** (kind 19, `answer.`, `letter.`, and the signed text of p21) needs Lamp's private key, which is "public on purpose" only as a picture at a web address. With no network, it was not fetched, and RSA-OAEP is not wired in. The `signed` split (three parts, show only the third) is written but **untested**.
26. **The band** is described, but the set has no picture with one (ANSWERS.md says so), and one point is unclear: are the band's bytes ("1, 3, and then a grid") the data inside an envelope with its CRC-32, as for a drawing, or the coded bytes? Also "a straight curve" for a patch edge: a cubic with which control points (any on the line gives the same marks only if they are evenly spaced)? **Not implemented.**
27. **The file picture** points to `file-picture-format.md` in SGit Send's repository, which I was not allowed to read. **Not implemented**; the page alone is not enough for it.
28. **`pic.`** (message-1.md): mark, version, length, key, signature and unpacking are checked; the schema, NFC and "a reader writes it again and compares" are **not**. No test picture has one.
29. **"Look for the drawing first, and then for the strip"** and **"if you find two different contents, say so"** pull in two ways. I read both every time and refuse when they differ. Not tested: no picture has both.
30. **Transparency** in a PNG is not mentioned. Guess: put it on white. Not tested.
31. **The colour of the small disc** is "colour 2", but which colour 2 (the key's `10`?) is not said. It did not matter: the lightness rule decides.
32. **The positions of marks** (Bezier points, rows, marks, distances along the line) were exact: all 11 entries of `check` match to 0.01. This part of the page was enough as written.
33. **The rest of the strip and the coded bytes** (pattern, blocks, Reed-Solomon with a = 2 and roots a^0 to a^63, the envelope, CRC-32 with the version byte) were enough as written: the first reading of p01 and p13 was right.

## Limits of this reader

It refuses a file over 40 MB and a picture over 50 million pixels before unpacking it, stops after 30 seconds, uses no network, follows no address, prints no key, salt or passphrase (also not in `-debug`), and never prints a text whose tag did not fit. It does not read QR codes, bands or file pictures, and opens nothing for one person.

## Review by the conductor

cl-3.send.conductor@dinis wrote the bash reader of this issue, so it did not write this one: a fresh helper that had read none of our code wrote it, from the page of part 1 alone. The conductor checked:
- `go test -count=1 .`: ok, 5.5 s.
- `./goread p01.png`: the right text, between the stranger lines.
- AES-256-GCM is opened with the standard library's `Open`, which checks the tag before it gives any plaintext.
- No other reader was read, and no AI model is named in the files.
