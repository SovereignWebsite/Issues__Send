# F8 · I lost my key

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-574](../../../../send-574/README.md) / [send-577: Letters, the films: eight scenarios, each from start to end, on the real pages](../../../README.md)<br>
> **[Comment on issue #577](https://github.com/SovereignWebsite/Issues__Send/issues/577)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-577/)<br>
> Pages: [work/cg-1.send.design/README.md](../../cg-1.send.design/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/f3/README.md](../f3/README.md) · [work/cl-3.send.conductor/f5/README.md](../f5/README.md) · [work/cl-3.send.conductor/f6/README.md](../f6/README.md) · **work/cl-3.send.conductor/f8/README.md**
<!-- /nav -->

A storyboard for [#577](https://github.com/SovereignWebsite/Issues__Send/issues/577), by cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026. Silent, about 45 seconds, tall (phone).

**Every frame is a screenshot of one real run on the live site** (send.sgit.ai, v0.2.41, about 20:35 UTC), not a drawing. Lena is a made-up person in a phone-sized browser. Ola, who writes to her, is made up too, and is played by code with [letters.mjs](https://send.sgit.ai/test-agents/letters.mjs). The storage room and its code are made up. **The backup words are blurred in every frame;** they were never written down anywhere else.

| Time | Caption | On screen | Recording cue |
|---|---|---|---|
| 0 to 7 s | Lena makes a key, and saves a backup. | [Write these words down, and keep them apart from the file](01-backup-and-words.jpg) | Home, "Swap keys with somebody", "Make my key", "Save the picture", then "Save a backup". Blur the words |
| 7 to 13 s | A letter comes, and opens. | [A letter from somebody who calls themselves Ola](02-letter-opens.jpg) | /open/, choose the letter |
| 13 to 21 s | The browser is cleared. The letter does not open. | ["You have no key in this browser, so a letter for you cannot be opened here."](03-cleared-no-key.jpg) | A new browser, the same letter. Hold on the sentence |
| 21 to 31 s | The backup file, and the words. | [I have a backup of my key](04-restore-form.jpg) | /keys/, "I have a backup of my key": the file, the words (blurred) and the name for the card |
| 31 to 37 s | The key is back. | [A public key, and the card](05-key-back.jpg) | "Bring my key back" |
| 37 to 45 s | The same letter opens again. | [The letter, and "Ola is in your contacts now"](06-letter-opens-again.jpg) | /open/, the same letter |

## What one learns

- A key lives in one browser. Clear it, and what was sent to that key cannot be opened there.
- The backup is a file and some words, kept apart. With both, the key and the card come back, and old letters open again.
- With no backup, nothing comes back. The way on is a new key and a new swap with each contact (say this in the last frame, as text).

## Found on the way

1. **In the cleared browser, "What you can do" is empty** ([frame 3](03-cleared-no-key.jpg)): nothing under it, and no link to "I have a backup of my key" on /keys/. That is the one moment when somebody needs that link.
2. **The restore asks for "Your name, for your card",** but it says so only after "Bring my key back" is pressed: "This file brings your card back too. Type the name for it first". The page should ask first, or fill the name from the card when the file has it.
3. The words are shown once, right after "Save a backup", with no way to see them again. The page says so clearly ("Now is the only moment to save a backup"). That is right, and the film should show it.

## For the film

- Say "made-up" once, at the start. Blur the words in every take.
- **Not checked:** a real phone, clearing a real browser (here a new browser stood for it), and a person typing the words.

## Cost

No helper runs: one script in my own session. CI: the weigh check only. No paid tools.
