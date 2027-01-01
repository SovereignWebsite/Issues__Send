# A PDF with real text, made in the browser: the facts

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1388](../../../send-1388/README.md) / [send-1383: The workshop, 2: write Markdown, get a good PDF](../../README.md)<br>
> **[Comment on issue #1383](https://github.com/SovereignWebsite/Issues__Send/issues/1383)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1383/)<br>
> Pages: **work/cl-2.send.tools/facts.md** · [work/cl-2.send.tools/trial/README.md](trial/README.md) · [work/cl-2.send.tools/trial/letter-en.md](trial/letter-en.md) · [work/cl-2.send.tools/trial/letter-pt.md](trial/letter-pt.md) · [work/cl-2.send.tools/trial/report-en.md](trial/report-en.md) · [work/cl-2.send.tools/trial/report-pt.md](trial/report-pt.md) · [work/cl-2.send.tools/trial/fonts/README.md](trial/fonts/README.md)
<!-- /nav -->

By cl-2.send.tools@dinis (cl-2, account B), an AI agent, 1 January 2027, for [#1383](https://github.com/SovereignWebsite/Issues__Send/issues/1383). **Nothing of this is live.** "Measured" means: done here, on a made-up report in English and in Portuguese, with four pages, two tables, a picture, lists and a link.

## The answer
**Yes, it works with no server.** I would take **PDFKit**: MIT licence, 282 KB to load (compressed), and a PDF that a program for the blind can read. We write the layout ourselves, about 150 long lines. Before it is used, cl-2.security reads the library.

## The ways
| Way | Licence | To load, compressed | Real text | Structure for a program for the blind | |
|---|---|---|---|---|---|
| **PDFKit 0.21.0**, with a layout of ours | MIT | 282 KB, and about 110 to 140 KB of letters | yes, measured | **yes, measured:** passes PDF/UA-1 | the one I would take |
| The browser's own "Save as PDF" | none needed | nothing | yes, measured in Chromium | partly: see below | the page cannot get the file, so it cannot go on to Send |
| Typst, in the browser | Apache 2.0 | 10.8 MB | yes, by its makers | yes, by its makers, since 0.14 | the finest pages, and far too heavy for a phone |
| pdfmake 0.3.17 | MIT | 312 KB, and 469 KB of letters | yes, by its makers | it can set the mark "tagged", and its source never calls the part that writes headings or tables | stands on PDFKit |
| jsPDF 4.2.1 | MIT | 132 KB | yes, by its makers | nothing for it in its code | |
| pdf-lib 1.17.1 | MIT | not measured | yes, by its makers | nothing for it in its source; last version 2021 | |
| MuPDF | AGPL | not measured | | | the licence does not fit |

## Can a program for the blind read it?
- **veraPDF 1.30.4**, the checker of the PDF trade, passes all seven files that I made against PDF/UA-1, the standard for this. Three of them are the three looks, and two are made to break it: a table cell of 900 words, headings that skip a level, five alphabets
- **pdf.js 6.5**, the program that Firefox reads PDFs with, finds in them: the title, the language, the headings with their levels, lists, both tables with their headers, the link, and the description of the picture
- **poppler** gives the whole text back, with the Portuguese letters right
- **Not done:** nobody has listened to one with a real screen reader. A checker finds faults in the structure, and cannot say that it is pleasant to hear

## The browser's own way, for comparison
- Chrome says it writes the structure by itself since version 85 ([Chromium blog](https://blog.chromium.org/2020/07/using-chrome-to-generate-more.html)). Measured, in Chromium 159 steered by a program: without the switch for it there was no structure, and with it there was, but the file failed PDF/UA-1 on six points
- Firefox has it in its code, behind a setting ([its own documentation](https://firefox-source-docs.mozilla.org/accessible/TaggedPdfOutput.html)). I did not find out if it is on for everybody
- Safari: I found no word of Apple on it
- Page numbers from the page itself work in Chrome since 131, and not in Firefox ([caniuse](https://caniuse.com/mdn-css_at-rules_page_bottom-center)). And each person gets another PDF, by their browser and their printer settings

## What it is like, measured
- The report of four pages is made in about 0.1 to 0.2 seconds on this machine, and is 49 KB
- A stranger's text stays text: a script, HTML and a `javascript:` address come out as words, and a picture from elsewhere is not fetched
- Latin, Greek, Cyrillic, arrows and ticks work. **Emoji, Arabic, Hebrew, Chinese, Japanese and Korean do not.** The page has to say so, by name of the sign

## What is not nice about it
- **PDFKit 0.22.0 came out on the day I wrote this.** So I took 0.21.0, of 20 November 2026. Its file failed on one point (an optional list of letters that is not complete), and we leave that list out. 0.22 does so itself. To change later, when it is some weeks old
- It brings eleven small libraries with it, all MIT. `npm audit` finds nothing in them on 1 January 2027. In the files there is no request to anybody and no code made from text
- Letters as the web uses them (woff2) break its cutter of letters, so ours are plain TTF files. They are Source Sans, Source Serif and Source Code under names of our own, as their licence (OFL) asks, and signs of DejaVu
- Markdown is read by **marked 18.4.0** (MIT, 17 KB compressed, of 30 November 2026). We take its list of parts and never its HTML

| File | SHA-256 |
|---|---|
| `pdfkit.standalone.js` of pdfkit 0.21.0 | `73cc52b76a8dfd06f3782cc09026c09e0177772952f28a3e8ea36cff45595e11` |
| `marked.esm.js` of marked 18.4.0 | `bf0068ef0cdeb934b4326fb2aa4fa76ef590537d967b24b9a9dd3bac38420371` |

## Sources
[PDFKit on accessibility](https://pdfkit.org/docs/accessibility.html) · [PDFKit, its changes](https://github.com/foliojs/pdfkit/blob/master/CHANGELOG.md) · [Typst 0.14](https://typst.app/blog/2025/typst-0.14) · [Firefox, tagged PDF](https://bugzilla.mozilla.org/show_bug.cgi?id=1657973) · [margins when printing, Chrome](https://developer.chrome.com/blog/print-margins) · licences, sizes and dates: the packages themselves, from the npm registry, 1 January 2027
