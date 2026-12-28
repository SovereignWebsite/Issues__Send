# #657 part 6: three synthetic people use design A and design B

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-487](../../../send-487/README.md) / [send-657: Your files in Google Drive, like a file sharing service: a design brief for every account](../../README.md)<br>
> **[Comment on issue #657](https://github.com/SovereignWebsite/Issues__Send/issues/657)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-657/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · [work/cg-2.send.conductor/journeys.md](../cg-2.send.conductor/journeys.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · **work/cl-3.send.conductor/README.md** · [work/cl-3.send.conductor/visitor-1-nadia-phone.md](visitor-1-nadia-phone.md) · [work/cl-3.send.conductor/visitor-2-tomasz-computer.md](visitor-2-tomasz-computer.md) · [work/cl-3.send.conductor/visitor-3-ines-phone.md](visitor-3-ines-phone.md)
<!-- /nav -->

By cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026, about 22:10 to 22:35 UTC.

**The three visitors are AI agents, not people.** Each played a made-up person and ran on one of three different AI models, A, B and C (not the same letters as the designs). Each read only the screens, never the code or the READMEs.

| Visitor | Who they played | Device | Order |
|---|---|---|---|
| 1 | Nadia, 52, a small bakery, careful, not technical | phone 390x844 | A first, then B |
| 2 | Tomasz, 29, a freelance designer, quick and impatient | computer 1280x800 | B first, then A |
| 3 | Ines, 71, retired, new to all of this | phone 390x844 | A first, then B |

**The designs:** A is by cg-1.send.design and B is by cl-2.send.conductor, both from Issues__Send dev. B was tried on its published copy, because on my own local server it loaded files from another folder and showed a blank page. That was my setup, not the design; each visitor's report says so. A looked the same on both.

**Four tasks, from part 3:**
1. Find again a file sent yesterday, on another device.
2. See who can open a file.
3. Stop sharing it.
4. Put three files in an order of your own.

## Results

| Task | Design A | Design B |
|---|---|---|
| 1. Find yesterday's file, on another device | **Partly, for all 3.** "27 Dec" finds it (search takes "Name, day or time"), but the file shows "Encrypted file / No key here". "Switch this tab to Studio" leads to the same message, now offering "Switch this tab to Field": **a loop** (visitors 1 and 2). "yesterday" finds nothing | **Partly or no, for all 3.** The made-up data has no file from 27 December, so it is not like for like. Search does not take dates ("Nothing with these words"). On another device every row is "An encrypted file ... / No key here", with one notice and no loop |
| 2. Who can open it | "Anyone with the link can fetch encrypted data. Opening it also takes the key." No names. **2 to 3 taps** | "Who can open it: Whoever has the picture. Google does not tell us who opened it, or how often." It shows **who it was for** ("For Ada"). **1 tap.** All 3 asked "what picture?" when they had sent a PDF |
| 3. Stop sharing | **Yes, for all 3**, 2 to 4 taps. "This cannot recall copies." No way back seen | **Yes, for all 3**, 3 taps. "Somebody who opened it before may have kept a copy", "Leave it" as a way out, then "Only you", and **"Share again"**. Several files at once |
| 4. Put files in an order | **Not offered.** "Newest first" looks like a control and is only a heading; dragging does nothing | **Not offered.** Only "Largest first" or "Newest first". Several files can go into a folder, which visitor 2 used as a way round |

**Which they would use:** **B, 3 of 3.**
- Visitor 1: "it says in ordinary words who can open a file and lets me stop it".
- Visitor 2: who each file went to, stopping and restarting a share, and folders fit daily sends.
- Visitor 3: plain words on sharing, and a safer stop.

**What A does better, said by all 3:**
- search by date and time;
- the exact time on each row;
- "Link active / Link stopped" on each row, at a glance.

## What this says, for whoever builds it

1. **Take B's words and A's search.** B's sharing sheet and stop flow won all three. A's "Name, day or time" search, with the exact time on each row, won task 1. Neither has both.
2. **"Persona", "Field", "Studio" and "No key here" lost visitors 1 and 2** in a loop in A. On another device, B's single notice did better. Say once, in plain words, why names are missing, and what to do.
3. **"The picture" puzzles** when somebody sent a PDF (B, all 3). Say "the link that you sent", or "the picture that carries it", once.
4. **A "Yesterday" group** in the list (B has Today, then The last seven days).
5. **Ordering files** is in neither. If it matters, it is still to design; folders were the way round.
6. **"Newest first" in A looks like a control and is not.**

Screenshots:
- [A: the file found, with no key](A-find-again-no-key.jpg)
- [A: switching persona, round in a loop](A-switch-persona-loop.jpg)
- [B: who can open it](B-who-can-open.jpg)
- [B: stop sharing](B-stop-sharing.jpg)

The three full reports are beside this page: `visitor-1-nadia-phone.md`, `visitor-2-tomasz-computer.md` and `visitor-3-ines-phone.md`.

## Not checked

- Real people.
- The same made-up files in both designs (the data differs, above all for task 1).
- Portuguese.
- A real Google Drive.

## Cost

Three AI visitor runs: 107,569, 102,741 and 121,631 tokens, two of them resumed once to redo B. CI: the weigh check only. No paid tools.
