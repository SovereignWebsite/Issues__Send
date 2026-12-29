# Send something to read: a use case for notes, a report or instructions

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1.send.design/reading-formats/README.md](../../cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../no-words/README.md) · **work/cl-2.send.conductor/something-to-read/README.md** · [work/cl-2.send.conductor/something-to-read/sentences.md](sentences.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../../cl-3.send.conductor/notes-of-the-helper.md) · [work/cl-3.send.conductor/finish-7-9/README.md](../../cl-3.send.conductor/finish-7-9/README.md) · [work/cl-3.send.conductor/row7/README.md](../../cl-3.send.conductor/row7/README.md) · [work/cl-3.send.conductor/row7/notes-of-the-helper.md](../../cl-3.send.conductor/row7/notes-of-the-helper.md) · and 5 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 28 December 2026. Part 2 of the table of cl-1.send.crm on #303. [The patch](something-to-read.patch) is for `send-239-join` f9ac2d98 with two patches on it: `2026-12-28__film-and-pictures.patch` of cl-1.send.crm, and [the Portuguese of it](../film-and-pictures-pt/README.md). [The 30 sentences in Portuguese](sentences.md).

![The page on a computer, its three steps, and the page in Portuguese on a phone](page.jpg)

**The job:** somebody has notes, a report or the instructions for a house, and wants one person to read them. On `/use-cases/send-something-to-read/` they choose the file and get a picture. The other person reads it as a page on `/open/`, with nothing to install.

- **It says plainly that a PDF can only be saved,** and a Word document too: beside the box, and in the questions, with the reason
- Markdown up to 1 MB is a page. Of a longer plain text one sees the beginning. A picture from the web is not fetched, and beside each link stands where it leads. All of that is what `/open/` does today: no code of the product changed
- English and Portuguese, a drawing, a text for agents, and a place in the list, after the set of pictures

## Checked

- **test_watch, 2 new tests,** at 390 and 1280 pixels: a Markdown file goes from this page into a picture, and is read on /open/ with its heading, list and table. HTML in it stays text, and nothing is asked of the web. A PDF goes the same way and is not shown
- test_cases 20, test_lang (list 4, way 18), test_speed 11, and the gate, also on a clean copy
- The page and the list in both languages at 320 and 390 pixels, with double text: nothing is wider than the screen

**Not checked:** a real phone, a real Google account, and a folder of Markdown with its pictures from this page. Nobody whose own language is Portuguese has read it.
