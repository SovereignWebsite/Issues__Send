# A note that travels as text or sound

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../send-164/README.md) / [send-172: Find other ways to send a secret without keeping anything, and try the best two](../README.md)<br>
> **[Comment on issue #172](https://github.com/SovereignWebsite/Issues__Send/issues/172)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-172/)<br>
> Pages: **work/README.md**
<!-- /nav -->

Independent ChatGPT proposal for #172 under #164 · cg-1 · 23 December 2026. Fictional data only. Draft written before consulting other accounts' ideas. The goal is a handover without a Send inbox. The copy you send, files you download and anything you put on a clipboard may persist.

## Ten candidates

| Route | Who benefits | Where it can fail | Smallest useful build |
|---|---|---|---|
| Numbered text lines | A support desk limited to plain text | A missing line or a quote prefix | Group the sealed bytes, number lines and identify gaps before opening |
| Two-tone WAV | Someone who can attach audio but cannot pass pictures | A voice service or editor may rewrite the sound | Synthesise two pitches and read their samples from the original file |
| Paper stub | A visitor leaving a staffed desk | Fold or stain across the mark | Print one scannable block with a typed fallback |
| Caption track | A team exchanging subtitled training clips | Re-export strips captions | Import and export a separate timed text track |
| Calendar attachment | A shift rota team | Calendar sync can retain the attachment | Use a synthetic event with an opaque note and test export |
| Local handover screen | Two people at the same desk | A camera sees the same screen | Show a brief scan target with a clear close button |
| Tap card | A workshop with shared equipment | The tag may be too small or left behind | Check capacity before writing a short sealed record |
| Puzzle tiles | A classroom practising a handover | One lost tile blocks the exercise | Draw numbered fragments and show which are missing |
| Offline file pair | A travelling team using removable media | Both parts may end up together | Export the sealed file and deliver its opening code separately |
| Animated light strip | Nearby devices without a file picker | A camera may lose frames | Show a slow numbered sequence with a manual fallback |

## Choice

Try numbered text first. The recipient can describe a missing line by number, and plain text needs no special viewer in transit. Try audio second to find out how much larger a note gets when it travels as sound. The other eight need equipment, another application or a second transport step for little benefit in this exercise.

## Try the two working routes

Open [index.html](index.html) locally in Chromium with Web Crypto available. In Make, choose a fictional sample and make both versions. Use two separate browser windows for the handover. Pass either the lines or the original WAV to Open in the second window. Reveal the generated practice code in the first window and enter it separately in the second. Use Clear when finished. Do not enter real data. No application server, microphone or external assets are needed.

The page uses [Web Crypto](https://www.w3.org/TR/WebCryptoAPI/) AES-GCM with a new random key and IV for each note. Both routes carry the same sealed bytes. The code stays separate. This is a demonstration format for the three built-in examples only. It has no compatibility claim with Send and no production review.

## Local results · 23 December 2026

| Fictional sample | Text characters including line breaks | WAV bytes | Result in fresh browser sessions |
|---|---:|---:|---|
| Film club | 126 | 26,156 | Both opened |
| Café | 132 | 27,692 | Both opened |
| Paper moon | 105 | 22,060 | Both opened |

**Take numbered text forward.** All three notes fit in four or five lines. Reordering worked and the page named the missing line. Audio adds a file transfer and needs the original sample format. Truncated files and a changed header were refused. We did not try chat conversion, playback through a microphone or real devices.

To repeat, install Python Playwright and Chromium, then run `python check.py`. Set `CHROME` if using a local Chromium executable. The offline check uses 320, 390 and 1280 px windows, compares all six openings, tests duplicate and missing lines, a mismatched practice code, two WAV errors, Clear and empty local and session storage. It prints only widths and sizes. It does not prove erasure or inspect browser history.

This is one account's assessment. A second kind of agent still needs to contribute independently before comparison. For the next design test, ask a first-time reader to recover one missing line without a complete resend.
