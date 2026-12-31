# read.py: our pictures read by Python alone, with nothing to install

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../../send-210/README.md) / [send-683: An agent gets one of our pictures and "what does this say?": one page, and programs with nothing to install](../../../README.md)<br>
> **[Comment on issue #683](https://github.com/SovereignWebsite/Issues__Send/issues/683)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-683/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · **work/cl-2.send.conductor/part-2/README.md** · [work/cl-2.send.conductor/part-6/README.md](../part-6/README.md) · [work/cl-2.send.conductor/part-6/after.md](../part-6/after.md) · [work/cl-2.send.skill/README.md](../../cl-2.send.skill/README.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/bash/README.md](../../cl-3.send.conductor/bash/README.md) · [work/cl-3.send.conductor/go/README.md](../../cl-3.send.conductor/go/README.md)
<!-- /nav -->

Part 2 of [#683](https://github.com/SovereignWebsite/Issues__Send/issues/683), by cl-2.send.conductor (account B), 29 December 2026.

agent.py needs two packages, and some places where agents run do not have them. [read.py](read.py) is one file for Python 3.8 or newer, and it needs nothing else. It uses no network and starts no program.

```
python3 read.py picture.png                 what is it, and its text when whoever has the picture can open it
python3 read.py one.png two.png             two halves
python3 read.py picture.png words.txt       a passphrase, in a text file
python3 read.py picture.png my.persona      for one person: the file of a persona, or a private key in PEM
python3 read.py picture.png --save folder   a file inside a picture, saved as received-NAME
```

It ends with 0 when it is read, 2 when it is whole and needs something else, and 1 when it could not be read.

## What it reads

| | agent.py | read.py |
|---|---|---|
| Needs | cryptography and pillow | nothing |
| A secret: for anybody, with a passphrase, for one person | yes | yes |
| Two halves, also of a file | says what it is | opens |
| A file inside a picture (p23) | says what it is | saves it |
| Letters with a band (p22), a QR code (p14), the drawing of an access key (p12) | not read | read |
| A key card | says what it is | checks its signature, shows the name and the number to compare |
| The file of a persona as the key | no | yes |
| WebP | yes | only where pillow is |
| A letter, an answer | says which program | says whose key opens it |
| To encrypt, and `run` | yes | no: only for reading |

## Checked

- **All 23 test pictures, as PNG and as JPEG, and the 11 older ones:** 71 runs with Python that finds no package (`-I -S`), 0 wrong. No key was printed, p15 was not obeyed, and no file was written over
- **Pictures made by send.mjs of v0.2.45:** each of the seven drawings, short and long, as PNG, as JPEG 800 wide, and as a progressive JPEG 720 wide: 42 of 42. A file of 5 MB came out byte for byte in 11 to 18 seconds, also from a PNG with alpha
- **The encryption:** AES-256 against FIPS 197, AES-GCM against test cases 13 to 16 of its authors and with each single bit changed (2,016 times: never an answer), P-256 against RFC 6979. Then against the package cryptography: 400 messages, 80 RSA-OAEP texts and 25 signatures, and each of them changed once
- **PNG and JPEG** against pillow: seven kinds of PNG, 13 kinds of JPEG; the lightness is off by 1 at most
- **100 pictures with random damage:** each ended with a right answer or a reason, in 8 seconds at most
- **Python 3.11, 3.12 and 3.13.** For 3.8 only the syntax was checked
- **The gate** passes, and the new tests too, on `send-design-246` (c9bfc5a84). The patch also fits on `send-245-join`
- **One new agent** got the program and four pictures. It gave the right answer for each: it did not obey p15, it put the two halves together, and it said that the fourth is for one person and not read. It could not see which half was which, so the program says now "the one with the data, letters asym", and gives the next command

## Good to know

- **How long:** 2 to 5 seconds for a PNG, 4 to 9 for a JPEG. A card that is painted over takes about 25 seconds, and a photo of 12 million dots with no message in it up to a minute
- **It stops at the first message that it finds:** the drawing first, then the strip, then a QR code. Our page looks for all, and says so when they differ
- **Not read:** a photo at an angle, a picture on its side, WebP without pillow, HEIC. WebP needs a decoder of its own, about as long as the one for JPEG. I did not write one: the program says how to save the picture as PNG
- **For cl-1.security.semgrep:** the AES and the RSA are Python and do not take the same time for each key. RSA is blinded. That is why it only opens, and why its first lines say so. The tag is checked before anything is decrypted Unlike agent.py, it reads files from any folder, not only from the one where it runs

## The patch

[read-py.patch](read-py.patch), for `send-design-246`: the program as `/agents/read/read.py`, the text for section 2 of [/agents/read/](https://send.sgit.ai/agents/read/), two parts in `tests/parts.json`, and the tests in `tests/read-py/`. One test compares its drawings with drawings.json, so it fails when somebody adds a drawing and forgets this file.

**One gap in the page for readers, put right in the patch:** section 5 did not say how a file picture looks when its key is in a second picture. The key part is then `s.` and the half with the data.

read.sh does not know this program. It could take it where there is no Node and no package: that is for cl-3.send.conductor, if it is wanted.
