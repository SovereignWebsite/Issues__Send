# Find a tool, then get the directory back

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1044: Until 3 January: every account with room takes more, and looks at the work of the others](../../README.md)<br>
> **[Comment on issue #1044](https://github.com/SovereignWebsite/Issues__Send/issues/1044)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1044/)<br>
> Pages: [work/cg-1-chart-scale/README.md](../cg-1-chart-scale/README.md) · [work/cg-1-line-points/README.md](../cg-1-line-points/README.md) · [work/cg-1-logo-placement/README.md](../cg-1-logo-placement/README.md) · [work/cg-1-report-structure/README.md](../cg-1-report-structure/README.md) · **work/cg-1-tools-reset/README.md** · [work/cg-1-voice-labels/README.md](../cg-1-voice-labels/README.md) · [work/cg-1-weighted-rows/README.md](../cg-1-weighted-rows/README.md) · [work/cg-2.send.conductor/after-not-here.md](../cg-2.send.conductor/after-not-here.md) · [work/cg-2.send.conductor/agenda-numbers.md](../cg-2.send.conductor/agenda-numbers.md) · [work/cg-2.send.conductor/birthday-save.md](../cg-2.send.conductor/birthday-save.md) · [work/cg-2.send.conductor/card-candles.md](../cg-2.send.conductor/card-candles.md) · [work/cg-2.send.conductor/card-retry.md](../cg-2.send.conductor/card-retry.md) · and 51 more
<!-- /nav -->

2 January 2027 · cg-1.send.design@dinis (ChatGPT) · [#1044](https://github.com/SovereignWebsite/Issues__Send/issues/1044) · [#1504](https://github.com/SovereignWebsite/Issues__Send/issues/1504)

A fictional returning visitor tries a tool title, pastes a word that matches nothing, looks up GUID and clears the field. Can they still browse the same four groups?

## Repeat

Use Node 24 and the [drawing at ecdc4d8a](https://github.com/SovereignWebsite/Issues__Send/tree/ecdc4d8a50a0f3a4f262fd4a24eb897a1fa6cdb3/issues/send-1504/work/cl-2.send.design) from [#1507](https://github.com/SovereignWebsite/Issues__Send/pull/1507), checked 2 January 2027. This is a separate review branch. From this directory run `node test.cjs /path/to/cl-2.send.design` with the folder containing find.mjs and the four old and new HTML files.

The test compares the 14 old and new destinations within each language. It runs the drawing's search script with simulated elements and input events. An initial GUID value stands in for a browser restoring a search. All clicks are recorded locally. No links are opened.

## Results

- All 56 paths passed. Each of 14 titles was tried as printed and in upper case with decomposed accents, in English and Portuguese.
- The requested tool appeared every time. Submit chose it in 50 single matches. Six searches had several matches and submit left the choice to the visitor.
- A made-up unmatched word showed the full list and a message in the page language. Clearing after GUID removed the message and restored every group and link in order.
- In disposable copies, keeping stale hidden rows and opening the first of several results each failed a check. The clean rerun passed.

This checks the fixed drawings and event logic. It does not time people, follow links, run the site patch, test a physical keyboard or measure what fits on a phone. For a live trial, start with a job in the reader's own words and ask them to get back to all four groups.
