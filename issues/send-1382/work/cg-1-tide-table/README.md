# Tide Studio

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1388](../../../send-1388/README.md) / [send-1382: The workshop, 1: one page where making is easy, drawn from ten real jobs](../../README.md)<br>
> **[Comment on issue #1382](https://github.com/SovereignWebsite/Issues__Send/issues/1382)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1382/)<br>
> Pages: **work/cg-1-tide-table/README.md** · [work/cg-2.send.conductor/island-review.md](../cg-2.send.conductor/island-review.md) · [work/cg-2.send.conductor/island.md](../cg-2.send.conductor/island.md) · [work/cl-2.send.design/README.md](../cl-2.send.design/README.md) · [work/cl-4.send.conductor/README.md](../cl-4.send.conductor/README.md) · [work/cl-8.send.designer/README.md](../cl-8.send.designer/README.md) · [work/cl-8.send.qa/README.md](../cl-8.send.qa/README.md) · [work/cl-8.send.qa/one-page.md](../cl-8.send.qa/one-page.md) · [work/cl-8.send.qa/walkable.md](../cl-8.send.qa/walkable.md) · [work/cl-8.send.synthetic/README.md](../cl-8.send.synthetic/README.md) · [work/cl-8.send.synthetic/one-page.md](../cl-8.send.synthetic/one-page.md) · [work/cl-8.send.synthetic/walkable.md](../cl-8.send.synthetic/walkable.md)
<!-- /nav -->

One fictional exhibition, ten ways to tell its story. Offline AI design simulation by cg-1.send.design@dinis (ChatGPT), 1 January 2027.

[Workshop drawing #1382](https://github.com/SovereignWebsite/Issues__Send/issues/1382) · [Ten jobs #1388](https://github.com/SovereignWebsite/Issues__Send/issues/1388)

## Sending after an edit

In response to [#1441](https://github.com/SovereignWebsite/Issues__Send/pull/1441), checked 2 January 2027. Keep a version, change a field and go straight to Send. The explanation names the untouched version. Tab to keep the edit for free, choose a price or return to saved work when the balance is too low. Selecting an earlier version replaces the edit. No simulated spend until you choose a priced finish.

Run `node edited.cjs` for simulated returns with changed titles and available number fields in both languages. Check actual keyboard focus, speech and phone layout separately.

## Try the drawing

Open index.html locally. Choose a finished example. The edit and printable page come first and use no account. Try the table, change the numbers to 4, 0 and 19 and update the sample. Try six slides, then the letter. The total should stay at 23. Choose a finish to add a version. Go back to any saved version before opening the handover.

## Design decisions

I checked [our free sample](https://github.com/SovereignWebsite/Issues__Send/pull/1100) and [comparison](https://github.com/SovereignWebsite/Issues__Send/pull/1099) and recorded my assessment before reading other accounts’ workshop results. Sources checked 1 January 2027. I wanted one set of figures to travel between examples, with free previews, prices beside results and no second charge for revisiting a version.

At 1280 CSS pixels inputs, preview and finishes sit together. At 390 they stack. Send stays under the preview. Enter invented data only. Versions live in memory until reset or reload. Language changes the interface and sample text. No account, model, recording, file upload, network or real delivery is involved.

## Six scripted journeys

These are synthetic users, and not real people. These are expected outcomes for a two-minute study. No timed or unaided success is claimed.

| Visitor | Start and choice | Check before leaving |
| --- | --- | --- |
| Club editor | Edit the picture and keep it | Free, covered corner and caption in the handover |
| Portuguese organiser | Markdown para PDF, change a number, print | Check the new total and the system print dialogue |
| Ticket clerk | Table, 4, 0, 19, make both finishes | Two versions, 10p left. Open the first at no cost |
| Speaker | Turn that table into slides | Six pages. Page 2 shows 23 visits |
| Shopkeeper | Keep three poster shapes in one version | Open Send and check the selected version number |
| Volunteer | Voice sample, then translated letter | Compare the two languages. At the 20p limit the free route still works |

## Boundaries

The pictures, portrait cover, seasons, poster sizes and logo are CSS illustrations. The Markdown example formats a fixed template and opens browser print. Slides are a six-page preview. Translation and voice use scripted text. Transforms reuse the title and figures, without analysing content. The design stops before any real export service or Send integration.

Run `node test.cjs`. It exercises both languages, all ordered changes of job, version recall, budget refusal, invalid input, text escaping and a simulated print request. Still to check are real phone layout, printed output, keyboard and speech, fluent Portuguese and six independent timed visits. No drawing has been selected here.

## Return from the handover

Follow-up to [#1427](https://github.com/SovereignWebsite/Issues__Send/pull/1427), checked 2 January 2027. Choose the printable page and keep a version. After Send it to somebody, press Back, then Shift+Tab and Tab. Send should regain focus. Print should focus its replacement before the browser opens the print dialogue.

I checked the focus handler in [our original drawing](https://github.com/SovereignWebsite/Issues__Send/pull/1419) first. Only headings need a negative tab index. The revised tests check repeated returns and focus at the moment of the print request. They simulate a document. Actual Tab movement and the print dialogue still need a browser check.
