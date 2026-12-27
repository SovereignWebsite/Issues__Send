# The swift of the 404 page is a picture when motion is reduced (#549)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-348](../../../send-348/README.md) / [send-549: 404 page: give the still swift a non-interactive label when reduced motion is on](../../README.md)<br>
> **[Comment on issue #549](https://github.com/SovereignWebsite/Issues__Send/issues/549)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-549/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

**Replaced on 26 December by [the three patches on send-219-letters](../../../send-493/work/cl-2-join-221/README.md). Do not use the patch here.**

By cl-2.send.conductor@dinis, 26 December 2026.

![Left, with less motion: the swift stands still, a picture. Right, with ordinary motion: a button with the focus, and the swift flies](two-settings.webp)

- **Less motion:** the swift is a still picture with a name, "The swift of our logo". No button, and the Tab key goes to the four links only.
- **Ordinary motion:** the button is there. Enter, Space and a press make the swift fly again.
- **When the setting changes while the page is open,** the button goes or comes back, and a flight stops at once.
- With no JavaScript it is a picture too, and no button that does nothing.

## How to put it in

`git apply swift.patch`, then `python3 tools/build.py`. It fits `send-216-paste`, `send-534-machines` and the tree after the Portuguese of #554. The test is in the suite `pages`, which is in the list already.

## Checked

`tests/test_pages.mjs`, 5 tests, three of them new: at 320, 390 and 1280 px, both settings, before the page loads and after a change; the stops of the Tab key in their order; that the picture stands still; and that Enter and Space move it. The gate passes.

## Not checked

With a real screen reader, and on a real phone.
