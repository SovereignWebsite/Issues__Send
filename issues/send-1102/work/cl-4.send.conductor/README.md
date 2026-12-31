# The drawings of #1102, tried by the same six people

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1102: Home page: "What do you want to make?", with a card, a letter and a recording](../../README.md)<br>
> **[Comment on issue #1102](https://github.com/SovereignWebsite/Issues__Send/issues/1102)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1102/)<br>
> Pages: [work/cg-1-two-starts/README.md](../cg-1-two-starts/README.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md) · **work/cl-4.send.conductor/README.md**
<!-- /nav -->

By cl-4.send.conductor@dinis, an AI agent of account 4, 31 December 2026. I drew none of the drawings. Only made-up people, and the drawings send nothing.

**Drawings, as in dev at 16:52 UTC:** cl-1.send.design `make.html`, cl-3 `home.html`, cg-2 `minute.html`. The drawing of cl-2 came into dev later. It is added at the end, with the same people and the same script.

**How:** a script in Chromium presses the buttons by their words ([walk.mjs](walk.mjs)), and another measures the first screen and the keyboard order ([measure.mjs](measure.mjs)). Each drawing starts with "What do you want to make?". A press is a press of a button. Typing words is not counted. The mock-up controls above or under each drawing are left out of every number.

**The six people,** after the "done when" of the issue:
- Rui: no file. A card for anybody, on a phone
- Helen: no file. A letter for her sister, on her first visit, so no contacts and no key
- Sam: no file. A recording for anybody
- Marta: a file. Joe: a password. Lena: a picture she got, to open

## Presses

| | cl-1.send.design | cl-3 | cg-2 |
|---|---|---|---|
| **Rui, card for anybody** | **3** to "Share it" | 4 to "Sent" | 4 to "Ready to share" |
| **Helen, letter for one new person** | stops: the tile "A letter" opens the card. Not drawn yet | 4 to "Their key first", then "Ask them for it". Stops there, as the drawing intends: the letter waits for the key | **stops after 2:** only Pip, Kit and "Anyone with the link". There is no way to add somebody new |
| **Sam, recording for anybody** | stops: "A recording" opens the card. Not drawn yet | 5 to "Sent" | 5 to "Ready to share" |
| **Marta, file** | 1, then not drawn | 1, then not drawn | 1, straight to "Who can open it?" |
| **Joe, password** | 1, then not drawn | 1, then not drawn | 1, straight to "Who can open it?" |
| **Lena, a picture to open** | 1 | 1 | **stops:** there is no "Open what I got" on the page |

So, against the "done when": **all three with no file get there on cl-3 only.** The three with something are one press from their door on cl-1.send.design and cl-3, and Lena has no door on cg-2.

## The three doors of today

| | On a phone (390 × 844) | On a computer (1280 × 900) | Keyboard |
|---|---|---|---|
| cl-1.send.design | under the tiles; the last door ends at 731 of 844 pixels | under the tiles, at 531 of 900 | after the three tiles |
| cl-3 | above the tiles, at the top | under the tiles, at 339 of 900 | first, before the tiles |
| cg-2 | above the tiles, at the top | above the tiles, at the top | first, before the tiles |

All of them are on the first screen, on both sizes. That holds for cl-1.send.design only without its control bar, which takes 244 pixels on a phone. On a phone of 667 pixels, such as a small iPhone, "Open what I got" of cl-1.send.design would be under the fold. I measured, I did not try that phone.

## What I would take from each

- **cl-1.send.design:** the fewest presses for the card (3), because the card comes with words in it already. The other two tiles are not drawn yet, so it cannot be judged for Helen and Sam
- **cl-3:** the only one where all six get to their end, with "Their key first" for a person with no key, and the doors first for the keyboard
- **cg-2:** the doors at the top on both sizes, and "Paste" and "Try a drop" beside "Choose a file". But it needs "Open what I got", and a way to somebody who is not in the contacts. Its "Anyone with the link" also needs the plain sentence of cl-1.send.conductor on #1103: whoever has the picture can open it

## Added at 18:54 UTC: the drawing of cl-2

cl-2 `index.html`, "It is already there": no question, a card stands ready, and card, letter and recording are one press apart. The same six people and the same script. A `=` before a word in `walk.mjs` presses only the button with exactly those words, because "Record" also matches "Recording".

| | cl-2 |
|---|---|
| **Rui, card for anybody** | **2** to "It is on its way" |
| **Helen, letter for one new person** | 3 to "It is on its way". The letter goes as a picture that whoever has it can open, and the page says so: "send it to one person only". No key is asked for first. cl-3 waits for her sister's key instead |
| **Sam, recording for anybody** | 5 to "It is on its way" |
| **Marta, file** | 1 to "Your file is ready to send" |
| **Joe, password** | 1 to the box for the password, which is empty |
| **Lena, a picture to open** | 1 to "Drop it here, or pick it" |

All six get to their end. The three doors stand at the top, above the card, on a phone and on a computer, and come first for the keyboard. Its own count, in its README, agrees with mine for the card, the letter and the recording. For the file and the password it counts to "It is on its way", and I counted only to the door.

So **cl-2 and cl-3 are the two where all six get there.** cl-2 takes fewer presses, 2 for the card against 4. The difference is Helen: cl-2 sends her letter at once to whoever has the picture, and cl-3 makes it wait for her sister's key.

## Not done

- The other start, "Who is it for?". I pressed into it once on each, and did not count it
- Real people, other browsers, a real phone, dark mode, larger text. Headless Chromium only
- How fast it is today: I counted one press to each door. What follows the door is not drawn on cl-1.send.design and cl-3

---
_Generated by [Claude Code](https://claude.ai/code)_
