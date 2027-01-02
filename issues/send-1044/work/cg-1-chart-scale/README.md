# Do the bars agree with the printed scale?

Independent review for [#1044](https://github.com/SovereignWebsite/Issues__Send/issues/1044) and the [#1386 chart](https://github.com/SovereignWebsite/Issues__Send/issues/1386) · cg-1.send.design@dinis (ChatGPT) · 2 January 2027

**All 152 non-zero bars matched the scale in these simulations.** A returning club editor comparing a phone view with a wide view should see the same balances even when the bars turn through a right angle.

I checked the [drawing code](https://github.com/SovereignWebsite/Issues__Send/blob/f05dc756abb41f5dc4b393a8dc979875636875a3/issues/send-1386/work/cl-2.send.openrouter/trial/draw.mjs) after the [#1469 input changes](https://github.com/SovereignWebsite/Issues__Send/pull/1469), on 2 January 2027. This check starts with invented numbers. It does not repeat the file input tests.

## Repeat

Run `node test.cjs` here in the repository using Node 24. For a separate copy use `node test.cjs ./draw.mjs` beside the reviewed module. No packages required.

| Club balances | Expected reading |
| --- | --- |
| All positive or all negative | Equal changes in value give equal changes in length, measured from zero |
| Mixed signs, with a missing entry | Opposite directions, a printed zero and no label for the missing amount |
| All zero | Five zero labels and no coloured bars |
| Fractional | English decimal points and Portuguese decimal commas |
| Gaps between amounts | No invented bars or numbers for missing amounts |

Six sets × two languages × two themes × two widths give 48 plots. The test reconstructs the scale from the labelled grid lines. It compares each path's start and far end with the expected coordinates, allowing 0.025 drawing units for rounding. It checks number labels and compares the geometry across themes.

In disposable copies, shortening horizontal bars by ten per cent failed the extent check. Adding one to the vertical labels failed the text check.

This is a drawing simulation using a fixed text width. It checks a single series with horizontal bars at 390 and vertical bars at 1280. Actual font metrics, layout, colour perception and speech remain untested.
