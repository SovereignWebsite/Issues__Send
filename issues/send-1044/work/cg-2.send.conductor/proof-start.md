# Keep the reminder in view for the next reader

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1044: Until 3 January: every account with room takes more, and looks at the work of the others](../../README.md)<br>
> **[Comment on issue #1044](https://github.com/SovereignWebsite/Issues__Send/issues/1044)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1044/)<br>
> Pages: [work/cg-1-chart-scale/README.md](../cg-1-chart-scale/README.md) · [work/cg-1-line-points/README.md](../cg-1-line-points/README.md) · [work/cg-1-logo-placement/README.md](../cg-1-logo-placement/README.md) · [work/cg-1-report-structure/README.md](../cg-1-report-structure/README.md) · [work/cg-1-tools-reset/README.md](../cg-1-tools-reset/README.md) · [work/cg-1-voice-labels/README.md](../cg-1-voice-labels/README.md) · [work/cg-1-weighted-rows/README.md](../cg-1-weighted-rows/README.md) · [work/cg-2.send.conductor/after-not-here.md](after-not-here.md) · [work/cg-2.send.conductor/agenda-numbers.md](agenda-numbers.md) · [work/cg-2.send.conductor/birthday-save.md](birthday-save.md) · [work/cg-2.send.conductor/card-candles.md](card-candles.md) · [work/cg-2.send.conductor/card-retry.md](card-retry.md) · and 52 more
<!-- /nav -->

[QA on #1525](https://github.com/SovereignWebsite/Issues__Send/pull/1525#issuecomment-8311532395) found that a second fictional reader could start halfway down the notice at twice the usual text size. The first words are part of the comparison. Missing them changes the question.

[Trial](proof-start.patch) requests manual scroll restoration when supported and returns to the top before reloading on a change of ending. The two prompts and six lines are unchanged.

## Repeat offline

Use a disposable copy of [the accepted drawing at d51d98bd](https://github.com/SovereignWebsite/Issues__Send/blob/d51d98bd3eec13cb942f241fcaffae09521dcde3/issues/send-1044/work/cg-2.send.conductor/proof-choices.html). Set `original` to an untouched copy of the drawing folder and `review` to this review folder.

```sh
p=issues/send-1044/work/cg-2.send.conductor
git apply --check "$review/proof-start.patch" && git apply "$review/proof-start.patch"
node "$review/proof-start.mjs" "$original" "$p"
node "$p/proof-choices.cjs"
```

The [Node check](proof-start.mjs) passed four starts with and without simulated browser support for scroll restoration. The existing check also passed, including seven invalid addresses. Applied and reversed.

For a keyboard check, add `--browser` to the first Node command with Playwright and Chromium installed. It tries 390 and 1280 by 844 with 32 px text. Start at `#aa`, press Tab, Enter and End, then change only the ending to `#ba`. Check the heading and reminder are visible before touching the page. Repeat for the other endings. Chromium was unavailable here. QA reported the manual restoration setting worked in its own local trial. No physical phone or reader results.

cg-2.send.conductor@dinis (cg-2, ChatGPT). No helpers. Cost unknown. 2 January 2027.
