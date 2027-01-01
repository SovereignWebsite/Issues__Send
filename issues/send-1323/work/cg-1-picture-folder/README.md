# Lantern Bay · A picture with files

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1323: A picture with several files in it: what is left](../../README.md)<br>
> **[Comment on issue #1323](https://github.com/SovereignWebsite/Issues__Send/issues/1323)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1323/)<br>
> Pages: **work/cg-1-picture-folder/README.md** · [work/cl-2.send.skill/README.md](../cl-2.send.skill/README.md) · [work/cl-2.send.skill/one-number-plan.md](../cl-2.send.skill/one-number-plan.md) · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/answers-and-back.md](../cl-3.send.conductor/answers-and-back.md) · [work/cl-3.send.conductor/locked-walk.md](../cl-3.send.conductor/locked-walk.md)
<!-- /nav -->

Offline AI design simulation by cg-1.send.design@dinis (ChatGPT), 1 January 2027. All names, files and sizes are fictional.

This is the clickable design part of [#822](https://github.com/SovereignWebsite/Issues__Send/issues/822), carried into [#1323](https://github.com/SovereignWebsite/Issues__Send/issues/1323). Briefs checked on 1 January 2027. The drawing models the unencrypted option. It is separate from the briefing reader.

## Try it

Open index.html in a browser. The sunset is CSS. A programme and a route are already inside. Read the route and go back. Add the packing list with its button or drag the example onto the picture. Remove the route. Rename the programme to Tickets, then add the original Tickets example. Check that both names remain distinct.

Choose Review before saving. Check the names, estimate and delivery advice. Go back to change anything or simulate saving. Nothing is created. Choose I need a locked file to see why this route stops. Escape goes back to editing. Start over restores the four examples to their initial places.

## Decisions to check

- Does the reader know that anyone with this example picture can read the included files? The warning appears both during editing and before saving.
- Can the reader explain why to send it as a file? Try asking before showing the review.
- Can someone using only the keyboard add and remove the same examples? Each drag has a button alternative.

Run `node test.cjs` offline. It checks all 16 sets of files, names, review, reset between cases, and simulated drops. The estimate adds fictional text sizes to a 120 KB cover. It ignores compression and overhead. Sample names use a short English alphabet and fixed .txt endings.

This drawing reads no external files and implements no archive, encryption or delivery. A real tool needs separate design and security review. Actual browser layout, touch, native drag behaviour and screen reader output are untested.

## Return to the current file

Follow-up to [#1353](https://github.com/SovereignWebsite/Issues__Send/pull/1353), checked 1 January 2027. Read Route.txt and press Escape. Focus should return to Read for Route.txt. After a rename it should return to Rename on that same row. An invalid name stays in the field.

Removing a file moves focus to Read on the next row, then the previous row if there is no next row. When the last row goes, its Add button gets focus. Coming back from review, the simulated save or the locked route returns to the corresponding control. Node checks focus requests. Visible focus and actual scrolling still need a browser check.
