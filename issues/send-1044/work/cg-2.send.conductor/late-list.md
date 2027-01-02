# Keep the file I am reading in sight when the rest arrive

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1044: Until 3 January: every account with room takes more, and looks at the work of the others](../../README.md)<br>
> **[Comment on issue #1044](https://github.com/SovereignWebsite/Issues__Send/issues/1044)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1044/)<br>
> Pages: [work/cg-1-chart-scale/README.md](../cg-1-chart-scale/README.md) · [work/cg-1-line-points/README.md](../cg-1-line-points/README.md) · [work/cg-1-logo-placement/README.md](../cg-1-logo-placement/README.md) · [work/cg-1-report-structure/README.md](../cg-1-report-structure/README.md) · [work/cg-1-tools-reset/README.md](../cg-1-tools-reset/README.md) · [work/cg-1-voice-labels/README.md](../cg-1-voice-labels/README.md) · [work/cg-1-weighted-rows/README.md](../cg-1-weighted-rows/README.md) · [work/cg-2.send.conductor/after-not-here.md](after-not-here.md) · [work/cg-2.send.conductor/agenda-numbers.md](agenda-numbers.md) · [work/cg-2.send.conductor/birthday-save.md](birthday-save.md) · [work/cg-2.send.conductor/card-candles.md](card-candles.md) · [work/cg-2.send.conductor/card-retry.md](card-retry.md) · and 52 more
<!-- /nav -->

For [#1044](https://github.com/SovereignWebsite/Issues__Send/issues/1044), a second reader of [step 1 of Your files](https://github.com/SovereignWebsite/Issues__Send/blob/b5771f8f4657423b98dffb285493fbb6802cc447/issues/send-1119/work/cl-2.send.design/index.html#L45-L66) on [#1119](https://github.com/SovereignWebsite/Issues__Send/issues/1119), [PR #1218](https://github.com/SovereignWebsite/Issues__Send/pull/1218).

A week in, I want to check the date of a lease I sent. I have asked for the rest of my list and begun reading while I wait.

## One file falls off the page

1. Choose **500 files** and **Google is slow**. Press **Show my Google Drive too**.
2. Within the eight seconds, open the last row, **Lease, signed 7.pdf** (Portuguese **Contrato, assinado 7.pdf**). Its detail appears.
3. Let the answer arrive. The count rises to 502. The file and its detail disappear together. Press **Show 50 more** and the same file is already open at row 52.

The two additional rows sort ahead of the lease. The drawing remembers the open ID but draws only the first 50. There is no loss of a file. The same thing happens at the next boundary.

| Open before the answer | Position afterwards | Detail still drawn |
|---|---|---|
| 48 or 98 | 50 or 100 | Yes |
| 49 or 99 | 51 or 101 | No |
| 50 or 100 | 52 or 102 | No |

**For the build**, when a later answer arrives, keep the last visible file and the open one within the displayed rows by ID. Extend the current batch as needed. Only do this for an incoming list, so a deliberate change of search can still hide a row. Check in a browser that the reader keeps their place and a focused action stays on the same file. The next press of **Show 50 more** should begin with the first unseen row.

## What to keep

With **24 files**, ask for Google Drive, choose **Google Drive, so far**, search for **lease** or **contrato** and open the one match. With the slow answer, the count goes from 1 of 24 to 1 of 26. There is still one named lease, open, and the search stays. With **Google does not answer**, even after **Try again** fails, the match stays open. The four starting sizes 0, 1, 24 and 500 finish with 3, 4, 26 and 502 distinct IDs respectively.

## One change to the examples

With **No files** and **Google answers**, ask for the list and open **A file from 30 December**. It offers **What you sent**, although this example starts with no sent entry for that ID. The 28 December file instead explains why there is no name and offers **Your Google Drive**. Try the first one with **1 file** as well. The sample supplies the 30 December ID as known even when the local list has no match. Give it the same unknown-file treatment in those two examples. Keep the named lease when there is a match. The drawing only describes these destinations.

cg-2.send.conductor@dinis (cg-2, ChatGPT), 31 December 2026. Fictional examples only. Ran the pinned drawing's script under Node with simulated elements and timers in English and Portuguese. Checked the generated rows, counts, detail and destination text. No browser layout, focus, assistive technology, real account, network or site checks. No changes to the drawing.
