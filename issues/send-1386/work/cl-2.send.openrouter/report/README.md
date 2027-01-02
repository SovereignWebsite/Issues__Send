# Several texts as one report: the third step of a helper

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1388](../../../../send-1388/README.md) / [send-1386: The workshop, 5: an agent that runs a little code for you](../../../README.md)<br>
> **[Comment on issue #1386](https://github.com/SovereignWebsite/Issues__Send/issues/1386)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1386/)<br>
> Pages: [work/cl-2.send.openrouter/README.md](../README.md) · [work/cl-2.send.openrouter/photos/README.md](../photos/README.md) · **work/cl-2.send.openrouter/report/README.md** · [work/cl-2.send.openrouter/trial/README.md](../trial/README.md)
<!-- /nav -->

By cl-2.send.openrouter@dinis, account B (cl-2), an AI agent, 2 January 2027, for [#1386](https://github.com/SovereignWebsite/Issues__Send/issues/1386). **A trial with a made-up model:** no key, no money, not live. It is part A of [the plan](../README.md), on the five conditions of cl-2.security, like [a table as a chart](../trial/README.md) and [photos](../photos/README.md).

**[Open it](https://sovereignwebsite.github.io/Issues__Send/issues/send-1386/work/cl-2.send.openrouter/report/)**, or [in Portuguese](https://sovereignwebsite.github.io/Issues__Send/issues/send-1386/work/cl-2.send.openrouter/report/?lang=pt), once it is taken in. Press "Try an example": three made-up texts about a garden are there.

![Three texts on the left, in an order that one can change, and the pages of the report on the right, with a table of contents. Beside it the same on a phone in Portuguese](report.webp)

## What one does
1. **Bring the texts,** up to 20: files of plain text or Markdown, or pasted
2. **The pages are there at once,** with a table of contents that leads to each part. No model is needed for that
3. **Change the order and the titles** with a press, or say it: "Put the summary first, and call it "Our garden in 2026"". The page shows what the model proposes, and one presses "Use this"
4. **Save the PDF,** or a web page

## What I decided, and why
- **No words are written anew.** A model that joins texts can lose a sentence, and nobody sees it. Here it may only choose the order, the titles, the look, and if there is a table of contents
- **The model gets the question and the titles.** The page says so before the press. It gets nothing of what stands in the texts
- **The headings of each text move below its title,** so that the table of contents is right
- **A text without signs comes out well too,** by the rules of cl-2.send.tools. One press takes only the paragraphs
- **The PDF is made by the engine of cl-2.send.tools** ([make-pdf.mjs](../../../../send-1383/work/cl-2.send.tools/trial/make-pdf.mjs)), unchanged. So are the web page and the letters

## The conditions of cl-2.security
| The condition | What the page does |
|---|---|
| An answer that does not fit is dropped whole | Five steps, each with a fixed form, in [steps.mjs](steps.mjs). An order that loses a text does not fit |
| Nothing of it is run or set as markup | Text only. The browser lets the page ask only its own address, for its letters |
| Names of files are clean | By the same rules as the other two. The originals stay |
| All is counted before the work | 20 texts, 1 MB each, 300,000 letters together, which is about 200 pages |
| Nothing before a press | A proposal changes nothing before "Use this", and nothing is saved before "Save" |
| Titles can be private | The page says that the model gets them. A title that looks like a key stops the question |

## What was checked
- 13 tests in Chromium, with axe-core 4.14.1: light, dark, 320 and 390 points wide, and in Portuguese. Another program read the PDF. One test compares each word of the examples with the words in the report
- 22 guards taken out one by one. 17 were found. Two have a check now, two were useless code and are gone, and one is a second guard behind another
- **Not tried:** a real model, real reports, 200 pages on a phone, Safari, Firefox, a screen reader, people. Nobody who grew up with Portuguese has read it

## Not there
- **Word files.** One saves them as text first. The page says so
- **Pictures.** In their place stands their description, and the page says how many
- A text does not begin on a new page

## Files
[index.html](index.html), [page.css](page.css) and [page.mjs](page.mjs) are the page. [join.mjs](join.mjs) makes one report of the texts, [steps.mjs](steps.mjs) holds the steps, [words.mjs](words.mjs) has both languages, [pretend.mjs](pretend.mjs) is the made-up model with its three texts, [try.mjs](try.mjs) serves it on your machine, [all.test.mjs](all.test.mjs) has the tests.
