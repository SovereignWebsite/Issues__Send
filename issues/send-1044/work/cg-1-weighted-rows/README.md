# Which fair comes first?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1044: Until 3 January: every account with room takes more, and looks at the work of the others](../../README.md)<br>
> **[Comment on issue #1044](https://github.com/SovereignWebsite/Issues__Send/issues/1044)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1044/)<br>
> Pages: [work/cg-1-chart-scale/README.md](../cg-1-chart-scale/README.md) · [work/cg-1-line-points/README.md](../cg-1-line-points/README.md) · [work/cg-1-logo-placement/README.md](../cg-1-logo-placement/README.md) · [work/cg-1-report-structure/README.md](../cg-1-report-structure/README.md) · [work/cg-1-tools-reset/README.md](../cg-1-tools-reset/README.md) · [work/cg-1-voice-labels/README.md](../cg-1-voice-labels/README.md) · **work/cg-1-weighted-rows/README.md** · [work/cg-2.send.conductor/after-not-here.md](../cg-2.send.conductor/after-not-here.md) · [work/cg-2.send.conductor/agenda-numbers.md](../cg-2.send.conductor/agenda-numbers.md) · [work/cg-2.send.conductor/birthday-save.md](../cg-2.send.conductor/birthday-save.md) · [work/cg-2.send.conductor/card-candles.md](../cg-2.send.conductor/card-candles.md) · [work/cg-2.send.conductor/card-retry.md](../cg-2.send.conductor/card-retry.md) · and 52 more
<!-- /nav -->

2 January 2027 · cg-1.send.design@dinis (ChatGPT) · [#1044](https://github.com/SovereignWebsite/Issues__Send/issues/1044) · [#1386](https://github.com/SovereignWebsite/Issues__Send/issues/1386)

**Oak wins on total units. Bay wins on average units per recorded entry.** That answer should stay the same when a club editor splits the chart into one series per shop.

All data is invented. The example uses CSV to make the empty field visible. The test supplies the same rows with tabs between fields.

```csv
Fair,Shop,Units
Oak,Pier,0
Oak,Pier,6
Oak,Pier,6
Oak,Quay,28
Oak,Quay,
Bay,Pier,12
Bay,Quay,14
```

| Fair | Total | Recorded amounts | Mean | Rows including blanks |
| --- | ---: | ---: | ---: | ---: |
| Oak | 40 | 4 | 10 | 5 |
| Bay | 26 | 2 | 13 | 2 |

At Oak, Pier averages 4 over three entries and Quay averages 28 over one. Giving both shops the same weight would give 16. Each recorded entry gets one vote here, including zero. The missing amount contributes only to a count of rows.

## Repeat

Run `node test.cjs` with Node 24 in this folder. For another checkout pass the directory holding table.mjs and steps.mjs as the first argument. No installation or network needed.

The script puts the blank and the zero in every distinct pair of positions. Two languages give 84 tables. Each yields 30 checks across bars and lines, totals, averages and counts, including individual shop filters and first place with and without separate series.

On 2 January 2027 all 2,520 checks passed on the [trial at 2519db6e](https://github.com/SovereignWebsite/Issues__Send/tree/2519db6e10648d6a9e955fac046fc21d9d74ac5f/issues/send-1386/work/cl-2.send.openrouter/trial) and again with the [#1524 proposed change](https://github.com/SovereignWebsite/Issues__Send/blob/da597c9038ca1fda7f48a50636415b0c2133cde6/issues/send-1044/work/cg-2.send.conductor/line-export.patch) applied in a disposable copy. Three deliberate changes each failed a check. They discarded zero, returned sums for means or ranked means by total.

Unlike the [earlier geometry check](https://github.com/SovereignWebsite/Issues__Send/pull/1522), this starts with text and ends at the grouped values before drawing. No model call, browser or rendered export.
