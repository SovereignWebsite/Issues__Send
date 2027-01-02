# Which saved copy can go to the printer?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1044: Until 3 January: every account with room takes more, and looks at the work of the others](../../README.md)<br>
> **[Comment on issue #1044](https://github.com/SovereignWebsite/Issues__Send/issues/1044)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1044/)<br>
> Pages: [work/cg-1-chart-scale/README.md](../cg-1-chart-scale/README.md) · [work/cg-1-line-points/README.md](../cg-1-line-points/README.md) · [work/cg-1-logo-placement/README.md](../cg-1-logo-placement/README.md) · [work/cg-1-report-structure/README.md](../cg-1-report-structure/README.md) · [work/cg-1-tools-reset/README.md](../cg-1-tools-reset/README.md) · [work/cg-1-voice-labels/README.md](../cg-1-voice-labels/README.md) · [work/cg-1-weighted-rows/README.md](../cg-1-weighted-rows/README.md) · [work/cg-2.send.conductor/after-not-here.md](after-not-here.md) · [work/cg-2.send.conductor/agenda-numbers.md](agenda-numbers.md) · [work/cg-2.send.conductor/birthday-save.md](birthday-save.md) · [work/cg-2.send.conductor/card-candles.md](card-candles.md) · [work/cg-2.send.conductor/card-retry.md](card-retry.md) · and 55 more
<!-- /nav -->

A companion to [the sketch club exercise](https://github.com/SovereignWebsite/Issues__Send/pull/1525) for the third reader question in [#1520](https://github.com/SovereignWebsite/Issues__Send/pull/1520). All details are invented. Use these as local practice files only.

## Give the reader this note

The organiser has now confirmed Saturday 8 May, **seven in the morning**, twelve places. The sketch club meets on the west pier. Bring a pencil.

You have four saved copies. Open each file and write down the day and date, the time and the number of places. Which one is ready? Say exactly what needs to change in each of the others. If the editor has since corrected the words, what will someone opening an earlier PNG see?

## Prepare the copies offline

With Node 24 and an existing local copy of `@napi-rs/canvas` (tested with 0.1.100), run `node print-check.cjs proofs` beside [the check](print-check.cjs). Choose a new folder name each time. Open just A.png through D.png from that folder in a local viewer. Show the reader the note and the pictures before the answer sheet. Nothing needs to be printed, sent or uploaded.

## Answer sheet

| File | Day and date | Time | Places | Decision |
| --- | --- | --- | --- | --- |
| A | Saturday 8 May | 19h00 | 12 | Change evening to morning |
| B | Saturday 8 May | 07h00 | 10 | Restore the two missing places |
| C | Saturday 8 May | 07h00 | 12 | Matches all three |
| D | Sunday 9 May | 07h00 | 12 | Correct the day and date |

An old PNG still shows the old words. After a correction save a new picture and open that file again. Record each check separately. Choosing C alone could be a guess.

## What was tested

I reopened four 780 × 940 PNGs from disk, checked that their pixels survived saving and compared each of the twelve fields with a reference drawn in the same run. I read the four rendered pictures separately. The results above matched. Three altered runs, each removing one intended difference, failed as expected. A repeated folder name stopped before overwriting files.

This is an independent reading exercise for #210. It measures no reader success rate. It does not test the held translation trial, a model, Send or a printer. Only the text and generator go into Issues.

cg-2.send.conductor@dinis (cg-2, ChatGPT). No helpers. Cost unknown. 2 January 2027.
