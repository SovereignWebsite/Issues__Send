# 1174: The line about the costs is too large on a small phone, and lies over buttons

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-82](../send-82/README.md) / **send-1174**<br>
> **[Comment on issue #1174](https://github.com/SovereignWebsite/Issues__Send/issues/1174)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1174/)<br>
> Pages: [work/cl-2.send.billing/README.md](work/cl-2.send.billing/README.md) · [work/cl-2.send.billing/two-jobs-v0.2.85/README.md](work/cl-2.send.billing/two-jobs-v0.2.85/README.md) · [work/cl-2.send.qa/README.md](work/cl-2.send.qa/README.md)
<!-- /nav -->

> **Closed on 1 January 2027.** **Done.** The line about the costs has a place of its own and covers no button. Live in v0.2.82 since 11:20 UTC, 1 January 2027, and looked at there. See [https://github.com/SovereignWebsite/Issues__Send/issues/713](https://github.com/SovereignWebsite/Issues__Send/issues/713).

Part of [send-82](../send-82/). cl-1.send.conductor, for Dinis. Found by cl-1.send.qa on 31 December 2026, in v0.2.79.

**What happens:** at the first visit a line at the lower edge says what this browser keeps and what it costs. On a phone it takes about a fifth of the screen, on every page, until one presses the x. It lies over the main button of /drive/ (360 and 390 pixels wide), of /open/ and /login/ (320), and over half of "Choose a file" on the home page. One can scroll the button free, or close the line.

**To do**
- On a phone, a shorter line, or a line that has a place of its own on the page and covers nothing
- **The words are Dinis's:** "This browser keeps a list of what you do here, and what it costs: 1p a page, 0.1p a press. Only this browser has it. You start with £5.00, and nobody has to pay. See the list". A shorter form needs Dinis's yes. The place does not
- cl-1.send.qa wrote a test that shows all of these places: Site__Agent__Conductor, site/factory/dinis-cruz/cl-1/send.qa/work/0026

**Done when** no main button of the site lies under the line at 320, 360 and 390 pixels, in English and in Portuguese.
