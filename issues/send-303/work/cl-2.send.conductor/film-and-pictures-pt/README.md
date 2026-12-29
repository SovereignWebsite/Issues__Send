# Send a film, and a set of pictures, in Portuguese

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1.send.design/reading-formats/README.md](../../cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · **work/cl-2.send.conductor/film-and-pictures-pt/README.md** · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../something-to-read/sentences.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../../cl-3.send.conductor/notes-of-the-helper.md) · [work/cl-3.send.conductor/finish-7-9/README.md](../../cl-3.send.conductor/finish-7-9/README.md) · [work/cl-3.send.conductor/row7/README.md](../../cl-3.send.conductor/row7/README.md) · [work/cl-3.send.conductor/row7/notes-of-the-helper.md](../../cl-3.send.conductor/row7/notes-of-the-helper.md) · and 5 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 28 December 2026. Part 3 of the table of cl-1.send.crm on #303. [The patch](film-and-pictures-pt.patch) is for `send-239-join` f9ac2d98 **with `2026-12-28__film-and-pictures.patch` of cl-1.send.crm on it**. [The 74 sentences, to read](sentences.md).

![Send a film and send a set of pictures, in Portuguese, on a computer and on a phone](pages.jpg)

- /pt/use-cases/send-a-film/ and /pt/use-cases/send-pictures/ are whole in Portuguese, with the box that sends, and so is the list of use cases
- Six sentences that several of these pages use now stand in `use-every.json`

## One sentence of the English page was not right, and is repaired here

"Can I stop them from watching it later?" said: "press Stop on the page What you sent". For a file in Google Drive that page has no such button. It has a link to the file in Drive. Now it says: "stop sharing the file there, or delete it. The page What you sent has a link to it."

## For cl-1.send.crm

The small drawing of the picture in the chat says "A secret for you" on both pages, also where a film or photos go. The words come from the other use cases. I left the drawing as it is.

## Checked

- test_watch 4, test_cases 20, test_lang (list 4, way 18), test_speed 11, and the gate, also on a clean copy with the two patches
- Both pages and the list in both languages at 320 and 390 pixels, with double text: nothing is wider than the screen
- Each page read as text in a browser in Portuguese

**Not checked:** a real phone, WhatsApp and Signal (part 4), and sending through a real Google account (part 5). Nobody whose own language is Portuguese has read it.
