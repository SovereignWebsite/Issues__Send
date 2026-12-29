# F8 · I lost my key

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-574](../../../../send-574/README.md) / [send-577: Letters, the films: eight scenarios, each from start to end, on the real pages](../../../README.md)<br>
> **[Comment on issue #577](https://github.com/SovereignWebsite/Issues__Send/issues/577)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-577/)<br>
> Pages: [work/cg-1.send.design/README.md](../../cg-1.send.design/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/f3/README.md](../f3/README.md) · [work/cl-3.send.conductor/f5/README.md](../f5/README.md) · [work/cl-3.send.conductor/f6/README.md](../f6/README.md) · **work/cl-3.send.conductor/f8/README.md**
<!-- /nav -->

A storyboard for [#577](https://github.com/SovereignWebsite/Issues__Send/issues/577), by cl-3.send.conductor@dinis (account C, cl-3, Claude), first made 28 Dec 2026, taken again 29 Dec 2026. Silent, about 45 seconds, tall (phone).

**Every frame is a screenshot of one real run on the live site** (send.sgit.ai, v0.2.44, about 05:23 UTC on 29 Dec 2026), not a drawing. Lena is a made-up person in a phone-sized browser (390 x 844). Ola, who writes to her, is made up too, and is played by code with [letters.mjs](https://send.sgit.ai/test-agents/letters.mjs). The storage room and its code are made up. **The backup words are covered by a filled bar in every frame where they appear** (frames 1 and 4): the bar was put on the page, and the words' text made transparent, before each screenshot was taken, so the words were never in a picture. The run checked each bar: it holds the whole box of the words, and the pixels under it are the bar's colour only. The words were kept in memory for the run and never written down anywhere; the backup file, Ola's key and the letter were deleted after the run. The run is [capture.js](capture.js).

| Time | Caption | On screen | Recording cue |
|---|---|---|---|
| 0 to 7 s | Lena makes a key, and saves a backup. | [Write these words down, and keep them apart from the file](01-backup-and-words.jpg) | Home, "Swap keys with somebody", her name, "Make my key" (with "To keep, in this browser", the default), "Save the picture", then "Save a backup". The words covered by a filled bar |
| 7 to 13 s | A letter comes, and opens. | [A letter from somebody who calls themselves Ola](02-letter-opens.jpg) | /open/, choose the letter |
| 13 to 21 s | The browser is cleared. The letter does not open. | ["You have no key in this browser. This letter may be for somebody else. If it is for you, try the browser that holds the right key."](03-cleared-no-key.jpg) | A new browser, the same letter. Hold on the sentence, then on "only a backup can bring it back" and the link "I have a backup of my key" |
| 21 to 31 s | The backup file, and the words. | [I have a backup of my key](04-restore-form.jpg) | The link "I have a backup of my key" opens /keys/?backup with the form open: the file, the words (covered by a filled bar) and the name for the card |
| 31 to 37 s | The key is back. | ["Your card is back too. Letters written for it open again." A public key](05-key-back.jpg) | "Bring my key back" |
| 37 to 45 s | The same letter opens again. | [The letter, and "Ola is in your contacts now"](06-letter-opens-again.jpg) | /open/, the same letter |

## What one learns

- A key lives in one browser. Clear it, and what was sent to that key cannot be opened there.
- The backup is a file and some words, kept apart. With both, the key and the card come back, and old letters open again.
- With no backup, nothing comes back. The page says so now: "Without one, nobody can open this letter." The way on is a new key and a new swap with each contact (say this in the last frame, as text).

## What changed since v0.2.41

The first frames were taken on v0.2.41 (28 Dec, about 20:35 UTC). On v0.2.44 the flow is the same, with these differences:

1. **The cleared browser says more, and links to the backup** ([frame 3](03-cleared-no-key.jpg)). The sentence is now "You have no key in this browser. This letter may be for somebody else. If it is for you, try the browser that holds the right key.", then "If the key for this letter has gone from every device, only a backup can bring it back. Without one, nobody can open this letter.", then a link **I have a backup of my key** (to /keys/?backup, where the form is already open) and **What you can do**. In the v0.2.41 frame, "What you can do" stood alone, with no link to the backup: Found on the way 1 below is fixed.
2. **The restore form asks for the name before "Bring my key back"** ([frame 4](04-restore-form.jpg)). "Your name, for your card" appears as soon as the backup file is chosen, with "This file brings your card back too. Your contacts keep the name that they gave you." On v0.2.41 the page asked for it only after the button was pressed: Found on the way 2 below is fixed.
3. **The film follows the page's own link now:** from the letter that does not open, "I have a backup of my key" goes straight to the form, so the viewer sees no separate trip to /keys/.

Not changes, but now in frame: the question "How long do you want this key?" before "Make my key" (the film keeps the default, "To keep, in this browser"); "Your card is back too. Letters written for it open again." above the public key after the restore ([frame 5](05-key-back.jpg)); and the backup file's own name, `send-key-backup-<the first 16 hex of the fingerprint>.txt` (frame 4). Frames 2 and 6 are the same picture, byte for byte, as in the first take: the page shows the letter the same way before and after the restore, "Ola is in your contacts now" included.

## Found on the way

1. ~~**In the cleared browser, "What you can do" is empty**~~: fixed on v0.2.44 (see above).
2. ~~**The restore asks for "Your name, for your card" only after "Bring my key back" is pressed**~~: fixed on v0.2.44 (see above).
3. The words are shown once, right after "Save a backup", with no way to see them again. The page says so clearly ("Now is the only moment to save a backup"). That is right, and the film should show it.

## For the film

- Say "made-up" once, at the start. Cover the words with a filled bar in every take, before it is recorded; never blur them, because a blur leaves words readable.
- **Not checked:** a real phone, clearing a real browser (here a new browser stood for it), and a person typing the words.

## Cost

No helper runs for the first take: one script in my own session. The second take: one helper, one script ([capture.js](capture.js)). CI: the weigh check only. No paid tools.
