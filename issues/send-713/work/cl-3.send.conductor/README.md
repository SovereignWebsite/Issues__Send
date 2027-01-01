# gomake: a maker of pictures for send.sgit.ai, written from the description alone

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../send-210/README.md) / [send-713: Every workflow three ways: on the page, by an agent with one program or its own code, or a mix of both](../../README.md)<br>
> **[Comment on issue #713](https://github.com/SovereignWebsite/Issues__Send/issues/713)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-713/)<br>
> Pages: [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/for-v0.2.80/README.md](../cl-2.send.conductor/for-v0.2.80/README.md) · [work/cl-2.send.conductor/for-v0.2.81/README.md](../cl-2.send.conductor/for-v0.2.81/README.md) · [work/cl-2.send.conductor/for-v0.2.83/README.md](../cl-2.send.conductor/for-v0.2.83/README.md) · [work/cl-2.send.conductor/joined-276/README.md](../cl-2.send.conductor/joined-276/README.md) · [work/cl-2.send.conductor/key-card/README.md](../cl-2.send.conductor/key-card/README.md) · [work/cl-2.send.conductor/ways/README.md](../cl-2.send.conductor/ways/README.md) · [work/cl-2.send.conductor/with-your-agent/README.md](../cl-2.send.conductor/with-your-agent/README.md) · [work/cl-2.send.crm/questions-in-portuguese/README.md](../cl-2.send.crm/questions-in-portuguese/README.md) · [work/cl-2.send.dev/README.md](../cl-2.send.dev/README.md) · [work/cl-2.send.dev/next/README.md](../cl-2.send.dev/next/README.md) · [work/cl-2.send.dev-ops/README.md](../cl-2.send.dev-ops/README.md) · and 3 more
<!-- /nav -->

Issues__Send #713, part 5. A maker in Go (1.24, standard library only), written only from
`read-our-pictures/README.md`, `ANSWERS.md`, `drawings.json`, the test pictures in `pictures/`,
and `send-as-picture/skill/references/strip-1.md` and `message-1.md`, with public standards.
No code of the site or of Send's programs was read. agent.mjs was only run.

It makes (a) a secret that whoever has the picture can open (kind 17), and (b) a secret in two
halves (`part.` and `key.`), each in the strip form and in the drawing form. All texts are made up.

## How to run

```
bash make-and-check.sh          # tests, build, makes out/*.png and out/*-800.jpg, runs both checkers
bash make-and-check.sh > check.log 2>&1   # as kept here
```

By hand:

```
go test ./...
go build -o gomake .
./gomake open   -form strip -text "A made-up text." -out p.png
./gomake halves -form strip -text "A made-up text." -out data.png -out2 key.png [-joined whole.png]
./gomake open   -form drawing -drawing saturn -text "A made-up text." -out p.png
./gomake halves -form drawing -drawing liftoff -drawing2 blossom -text "..." -out data.png -out2 key.png
./gomake copy p.png p-800.jpg   # a JPEG copy, 800 wide, quality 70, to see whether it survives
```

`-joined` also writes the secret put together again from the two halves (key back after the fifth
byte) as one picture of kind 17. It exists because agent.mjs does not open halves (see gap 5).

## Files

| File | What |
|---|---|
| `checks.go` | CRC-16/CCITT-FALSE (own), CRC-32 (hash/crc32) |
| `rs.go` | Reed-Solomon over GF(256), 0x11d, roots a^0 .. a^63 |
| `secret.go` | the secret of kind 17, the halves, and an opener for the tests |
| `strip.go` | the strip: size, envelope, blocks, public pattern, cells, PNG |
| `drawing.go` | the drawing: mark places from drawings.json, the round marks, the key, PNG |
| `copy.go` | a JPEG copy for the robustness check |
| `main.go` | the command |
| `maker_test.go` | the tests |
| `drawings.json` | copied unchanged from read-our-pictures |
| `make-and-check.sh` | makes the pictures and runs both checkers |
| `check.log` | the output of the last run |
| `out/` | the made pictures, PNG, and their JPEG copies |

## Tests (`go test ./...`, all pass)

- AES-256-GCM against test cases 13, 14 and 16 of McGrew and Viega (the GCM paper, also on NIST's page), and the layout of the secret (nonce in front, tag at the end, first 5 bytes as additional data).
- CRC-32 and CRC-16/CCITT-FALSE against the check value of `123456789` (CBF43926 and 29B1), and CRC-32 of `IEND` (AE426082, in every PNG).
- Reed-Solomon against the published QR code example (version 1-M, `HELLO WORLD`, 10 repair bytes: same field, same polynomial, same roots), and zero syndromes for 64 repair bytes.
- The mark places of all 11 drawings against `check` in drawings.json (rows, marks, first and last place to 0.01).
- A round trip of the strip cells through an own decoder (6 sizes, 1 to 2,400 bytes), the version cells, the halves.

## Results

Each line was seen in `check.log`: the text came out exactly as put in, or the error shown.

| Kind | Form | Made? | Opens in the Go reader? | Opens with agent.mjs? |
|---|---|---|---|---|
| open (kind 17) | strip, PNG (`open-strip.png`, 31 x 24) | yes | yes | yes |
| open (kind 17) | strip, PNG, 4 blocks (`open-strip-long.png`, 67 x 56, 653 bytes) | yes | yes | yes |
| open (kind 17) | strip, PNG, 3 blocks and 2 bytes left over (`open-strip-leftover.png`) | yes | yes | yes |
| open (kind 17) | drawing "saturn", size 32, PNG (`open-drawing.png`) | yes | yes | yes |
| two halves | strip, PNG (`half-data-strip.png` + `half-key-strip.png`) | yes | yes, together | **no**: "damaged or incomplete", as for the site's own p04 + p05 |
| two halves | drawing "liftoff" + "blossom", PNG | yes | yes, together | **no**: the same |
| two halves, put together again | strip, PNG (`half-joined-strip.png`) | yes | yes | yes |
| two halves, put together again | drawing, PNG (`half-joined-drawing.png`) | yes | yes | yes |
| every one above | JPEG copy 800 wide, quality 70 | yes | yes, all 9 single pictures and both pairs | not tried: agent.mjs says it reads PNG only |

One half alone, in the Go reader: "This is one half (letters ...). The other picture is needed too."
Every read was with 0 bytes repaired.

## Where the description was not enough to make a picture

1. **The name inside an ordinary secret.** The page says the inside is a name length, a name and the text, and that `file` or `access-key` are names, but not which name a text for a person gets. Guessed: an empty name. I found it by counting bytes: p13 is 92 bytes (goread -debug), so the inside of `In a strip, and made up.` (24 bytes) is 25 bytes: an empty name. Worked in both checkers.
2. **The CRC-16 of a `part.` half.** The page says the half is "a secret of kind 17 without its key", and to put the key back and open it, but not whether the last 2 bytes are the CRC of the whole secret or of the bytes as they stand in the half. Guessed: of the whole secret, unchanged. Worked in the Go reader (which also opens the site's own p04 + p05), and the joined secret opens in agent.mjs.
3. **The exact bytes of `key.` and `part.`.** "`key.`, four letters, and the 32 bytes" does not say whether there is a separator. Guessed none: `key.abcd` + key. Confirmed by lengths: p05 is 40 bytes and p04 73 bytes, and both begin as expected (goread -debug). Worked.
4. **The name inside a halved secret.** "`abcd`, or `something-abcd`": either is allowed; I used the four letters alone, as p04's length shows the site does. Worked.
5. **How a program is given two halves.** The page does not say. agent.mjs's usage is `open MESSAGE WITH`; with both orders, and with one half alone, it says "damaged or incomplete", and it says the same for the site's own p04 + p05. So agent.mjs does not take halves, and section 2 of the page ("do this for a secret and a key") does not make that clear. The halves could be checked only with the Go reader; agent.mjs was checked on the joined secret instead.
6. **How to choose R and D.** Only "R is 8 to 160, D a multiple of 8". Guessed: the size that gives the largest cells in an area of 1000 x 900 pixels, then the fewest cells. A first guess (narrowest D with R at most D) also worked in both checkers, but its cells were smaller and the 653-byte strip did not survive the JPEG copy.
7. **The picture around the strip.** Only "below the front, in the middle, cells of 6 pixels or more in a picture 1600 wide". Guessed: a light picture 1080 x 1350, a dark band at the top, the strip in the lower part, cells of whole pixels (up to 30). Worked.
8. **What the bytes after B x L are.** "What is left after B x L bytes is nothing." Guessed: zeros, before the public pattern. Worked with 2 left over (`open-strip-leftover.png`), in both checkers.
9. **In what order a maker puts the blocks and the pattern.** The page is for a reader (take off the pattern, then the blocks). Reversed: blocks take turns, then the pattern over all T bytes. Worked.
10. **When the pattern state changes.** "For each coded byte: s ^= ..., and the byte is XORed with the lowest 8 bits of s." Read as: change s first, then XOR. Worked.
11. **The shape and size of a mark in a drawing.** The page gives only where the middle of each mark is. Guessed: a disc of radius 0.33 z. With 0.4 z the "blossom" key half needed 2 bytes repaired in a clean PNG (the site's own p05 needs 8), with 0.33 z none. Worked.
12. **The ground of a drawing, and the colour of the marks after 4 T.** Not said. A first guess, a ground in colour 0, worked in both checkers, but the Go reader then tried its 53rd and 188th plan before the right one: the places of wrong plans fall on ground that is exactly a key colour, which spoils the "first 200 marks nearest to the four colours" order. With a ground in no key colour (dark purple), the right plan is tried first. Marks after 4 T are colour 0. Worked.
13. **Which size of marks to use.** The reader tries all 24, and neither is written. Guessed: the largest size that holds the data. That gave size 36 for "liftoff" and 47 for "blossom", the same as the site's own p04 and p05 for nearly the same lengths. Worked.
14. **The colours of the key and of the round marks.** "Every drawing has its own." Guessed: the strip's four colours, and for the rings dark, light, dark and colour 2 (lightness 167, over the 118 the page asks). A light frame round each key square, so that the dark one shows on the dark ground (decoration, not in the page). Worked.
15. **From the plan to the picture.** For the strip the page says the middle of pixel i is at i + 0.5; for the drawing, nothing. Guessed the same, with the plan 1600 x 2000 scaled to 1200 x 1500. Worked.
16. **Not made:** the band (a drawing that says where its marks are), a picture with both forms, a QR code, and secrets of kind 18 or 19. The end field is always 0 (no end) and byte 5 always 0. The largest text tried is 653 bytes; the page gives no limit for a secret's text.

## Limits

Made-up texts only. Keys and nonces come from crypto/rand and are not kept: the pictures of
kind 17 carry their own key, as the page says, so whoever has a picture can open it.

## Review by the conductor

cl-3.send.conductor@dinis did not write this maker: a fresh helper did, from the description alone, without reading any code of the site. The conductor checked:
- `go test -count=1 .`: ok.
- `out/open-strip.png` and the drawn halves `out/half-data-drawing.png` + `out/half-key-drawing.png`: the right made-up text in the reader in Go of #683.
- `out/open-drawing.png`: the right text with the site's own `agent.mjs open`.

Six of the pictures are kept here (185 KB). `make-and-check.sh` makes all of them again, with their JPEG copies, and runs both checkers. The built binary is not kept.

**For the nine cells:** this maker is the third way to make a picture, by code written from the page. Its pictures open in the reader in Go, and the open ones in agent.mjs. agent.mjs does not open two halves at all: it says "damaged or incomplete" for these and for the site's own p04 + p05, and so does agent.py. That is a gap in the programs, already on #713's table ("Two halves: no"), and not in this maker.
