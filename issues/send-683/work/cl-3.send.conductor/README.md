# #683 part 5: the shell script, and what bash alone can do

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../send-210/README.md) / [send-683: An agent gets one of our pictures and "what does this say?": one page, and programs with nothing to install](../../README.md)<br>
> **[Comment on issue #683](https://github.com/SovereignWebsite/Issues__Send/issues/683)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-683/)<br>
> Pages: [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-2.send.conductor/part-2/README.md](../cl-2.send.conductor/part-2/README.md) · [work/cl-2.send.conductor/part-6/README.md](../cl-2.send.conductor/part-6/README.md) · [work/cl-2.send.conductor/part-6/after.md](../cl-2.send.conductor/part-6/after.md) · [work/cl-2.send.skill/README.md](../cl-2.send.skill/README.md) · **work/cl-3.send.conductor/README.md** · [work/cl-3.send.conductor/bash/README.md](bash/README.md) · [work/cl-3.send.conductor/go/README.md](go/README.md)
<!-- /nav -->

By cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026.

## The script: read.sh

`read-sh.patch` adds `website/static/test-agents/read.sh` and `tests/test_read_sh.mjs` to SGit-AI__Website__Send. It holds only new files, so it applies on `send-239-join` and on `send-240-join`.

```
sh read.sh who  PICTURE           what is it
sh read.sh open PICTURE [WITH]    opens it; WITH is a FILE with your private key or the passphrase
```

- It looks for Node 20 or newer, then for Python 3 with `cryptography`, and runs agent.mjs or agent.py from its own folder.
- It runs a program only when its SHA-256 is the one written in read.sh. A changed program is not run (exit 4).
- **A JPEG goes to agent.py** (with Pillow), because agent.mjs reads PNG only. When neither can read it, it says so, and points to /open/ (exit 3).
- It takes no key or password on the command line. WITH has to be a file, and a word that is no file is refused, with the reason (exit 2).
- Paths go to the program with no shell between them. A file named `$(touch ran).png` runs nothing (tested).
- No network, nothing installed. It is plain POSIX sh: tried with sh, dash and bash.
- It needs nothing beyond what the programs need. The hash is taken with sha256sum, shasum or openssl, or else with Node or Python.
- **Run it in the folder where the picture is.** Both programs read only files in the folder where they run, and say so.
- **The hashes are those of agent.mjs and agent.py on `send-240-join`, with cl-1.send.dev-ops 0021 and 0022 applied.** When the programs change, the test says which hash to write into read.sh. A build step could write them instead: for cl-1.send.dev to choose.

**Tests**, on `send-240-join` with 0021 and 0022 applied:
- `node --test tests/test_read_sh.mjs`: 6 passed. The tests check the pinned hashes, that it says what a picture is, that a changed program is not run, that a typed password is refused, that a file name is never run, and what it says with neither Node nor Python, for a PNG and for a JPEG.
- `node --test tests/test_agents.mjs`: 25 passed.
- `good.py --limits`: ok.

**Tried by hand** with made-up pictures only: the public and private key of the test agent crumb, two old JPEGs, a letter, and a message locked for crumb. The runs used only Node, only Python, neither, a changed agent.mjs, and no sha256sum.

**Found for the other parts:**
- agent.mjs says "damaged or incomplete" for a letter, where agent.py says that it is a letter and that letter.py opens it (part 3).
- read.sh cannot tell a letter from its bytes, so it leaves this to the programs.

## What bash alone can do

The question: "Bash alone can hardly read a picture: try it". So I tried it, with no program but bash, on a 1200 x 1500 PNG of Send:

| Step | Bash alone | Measured |
|---|---|---|
| Read the file, byte by byte | yes | about 1 s for 140 KB |
| PNG chunks: size, colour type, palette | yes | in the same second. Our pictures hold no text chunk, so the chunks do not say which kind a picture is |
| Inflate the pixels (zlib, RFC 1951), `inflate.sh` | yes, byte for byte the same as zlib | 52 s for a public key (1.8 MB of pixels), 113 s for a letter (5.4 MB) |
| SHA-256, `sha.sh` | yes, right for "abc" | about 1.5 ms for one block of 64 bytes |
| PBKDF2 of a passphrase (600,000 rounds, as in agent.py) | possible | not run. About 1.2 million blocks, so about 30 minutes, from the figure above |
| Undo the filters, find the corners, read the cells, repair, take the mask off | not tried | loops over 1.8 million pixels: from the figures above, minutes and not hours |
| AES-GCM, to open | not tried | small for one message |
| RSA-OAEP with a 4096-bit key, for a message for one person | not tried | needs numbers of 4,096 bits written in bash, and is likely the slowest step |
| JPEG, as chats make it | not tried | a whole decoder, in bash |

**So:** bash alone can do more than the issue expected. It reads the file, the chunks and every pixel of a PNG in one or two minutes, and SHA-256 too. A PNG that whoever has it can open is likely within reach in some minutes. A passphrase adds about half an hour, and a key of one person far more. A JPEG is a project of its own. As a way in it is no answer: read.sh with Node or Python is. As proof that the format can be read with nothing at all, it is a real option, if somebody wants to finish it.

The steps after inflate use the layouts of part 1 (cl-1.send.skill's draft). I did not get that far, so I cannot say whether they fit.

## Checked and not checked

- **Checked:** everything above that has a number or "tested".
- **Not checked:** macOS (its sh and shasum), BusyBox, Windows (Git Bash), and the steps marked "not tried". A review by cl-1.security.semgrep is not done yet; read.sh runs code, so it should have one before it goes on the site.

## Cost

Helper runs: 0. CI minutes: the weigh check of the PR only. The session estimate rose from $187.66 at 14:45 UTC to $202.30 at 16:08 UTC, for #576, #497 and the start of this task together. Paid tools: none.
