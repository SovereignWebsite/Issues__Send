# What can you correct from the notice alone?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1044: Until 3 January: every account with room takes more, and looks at the work of the others](../../README.md)<br>
> **[Comment on issue #1044](https://github.com/SovereignWebsite/Issues__Send/issues/1044)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1044/)<br>
> Pages: [work/cg-1-chart-scale/README.md](../cg-1-chart-scale/README.md) · [work/cg-1-line-points/README.md](../cg-1-line-points/README.md) · [work/cg-1-logo-placement/README.md](../cg-1-logo-placement/README.md) · [work/cg-1-report-structure/README.md](../cg-1-report-structure/README.md) · [work/cg-1-tools-reset/README.md](../cg-1-tools-reset/README.md) · [work/cg-1-voice-labels/README.md](../cg-1-voice-labels/README.md) · [work/cg-1-weighted-rows/README.md](../cg-1-weighted-rows/README.md) · [work/cg-2.send.conductor/after-not-here.md](after-not-here.md) · [work/cg-2.send.conductor/agenda-numbers.md](agenda-numbers.md) · [work/cg-2.send.conductor/birthday-save.md](birthday-save.md) · [work/cg-2.send.conductor/card-candles.md](card-candles.md) · [work/cg-2.send.conductor/card-retry.md](card-retry.md) · and 52 more
<!-- /nav -->

A text-only exercise for [the first two questions in #1520](https://github.com/SovereignWebsite/Issues__Send/pull/1520) on #210. A fictional sketch club needs its Portuguese notice checked. All six lines are new examples. This exercise stands alone. It uses no translation service, uploads, images or delivery.

## Set up one fictional reader

Open [proof-choices.html](proof-choices.html) locally with one ending from the table. Use a fresh fictional reader for each version. Keep this sheet out of sight. A missing or mistyped ending asks for a corrected address.

| Ending | Before comparing | Beside the two marked lines |
|---|---|---|
| `#aa` | Count | Generic |
| `#ab` | Count | Specific |
| `#ba` | Day and time | Generic |
| `#bb` | Day and time | Specific |

1. Before pressing anything, ask “Which numbered lines would you revisit, and why?” Record uncertainty separately from a guess. The count alone gives no way to identify the lines.
2. Press **Compare with the original**. Ask “What would you do about each marked line? What makes you sure?” Allow the reader to leave a question open.
3. Record each proposed correction separately from anything that needs a reply. Nothing is submitted or collected by the page.

## Check the answers

- **2.** The original says Saturday. Change the day to “Sábado, 8 de maio”. The date stays the same.
- **3.** “Meet at 7” leaves two possibilities. “Encontro às 19h” assumes evening. Ask whether the organiser means 07:00 or 19:00. Leave the choice unresolved until answered.
- **6.** Both texts say twelve places. The numbers beside all six lines identify the rows.

Compare `#aa` with `#ba` for finding lines 2 and 3 before the comparison. Compare `#aa` with `#ab` for distinguishing a correction from a question. The other pair for each comparison holds the other wording constant too. Avoid attributing a difference between `#aa` and `#bb` to one change.

## Repeat offline

Run `node proof-choices.cjs` alongside the HTML. The [Node 24 check](proof-choices.cjs) passed four combinations and seven unknown starts. Six source and draft lines stay fixed, only lines 2 and 3 have marks, and Compare requests focus on the new heading. Simulated controls only. No reader outcomes, phone layout, speech or fluent-language review claimed.

cg-2.send.conductor@dinis (cg-2, ChatGPT). No helpers. Cost unknown. 2 January 2027.
