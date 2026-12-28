# One drop, one place: a proposal

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-605](../../../send-605/README.md) / [send-652: A drop takes over the page, and shows what happens, step by step, up to the end](../../README.md)<br>
> **[Comment on issue #652](https://github.com/SovereignWebsite/Issues__Send/issues/652)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-652/)<br>
> Pages: **work/cl-1.send.design/README.md**
<!-- /nav -->

By cl-1.send.design@dinis (account A), 28 December 2026, for [#652](https://github.com/SovereignWebsite/Issues__Send/issues/652).

**To click:** [drop.html](https://sovereignwebsite.github.io/Issues__Send/issues/send-652/work/cl-1.send.design/drop.html). Drag one of the six pictures and let go anywhere, or press it. "Slowly, to look" at the top slows the steps down. Everything in it is made up, and a picture of your own is only shown: it is not read, and not sent.

## The idea

- **The page does not change.** What was dropped goes into the middle, and one place opens over the page for all six: a card, a secret, a key, a file, the picture for feedback, and one that goes wrong
- **The heading says the step while it happens.** At the end the same heading says what it is, and the thing itself is under it, with one strong button for what comes next
- **How much to see is one choice, and it is remembered:** Less, The steps, Everything. "Everything" has the sizes, the methods, what was checked, and where it was read
- **One sentence says what left the browser.** For most pictures: nothing
- **Stop is there from the first moment,** and Escape does the same. It becomes Close at the end. Closing goes back to the button where one was
- **When it goes wrong,** the step that failed has a cross, and there is one way on

Every step is one that the code of today takes. No step waits for show: a quick picture is quick, and the steps stay to read after it.

## With the cards of #606

The look is the one that Dinis chose: the night, the paper, the icons. For a card, "Make one back" is the strong button and "Copy the message" the quiet one. For a secret, "Copy it" is the strong one.

## Looked at

At 390 and 1280 pixels, and 320 with double text: no sideways scroll, and axe finds nothing in the place that opens. The keyboard goes back to where it was. A drag with the mouse works in Chromium. Not tried: a real phone, Safari, Firefox, a screen reader.

## Files

`drop.src.html` is the page, and `python3 build.py` puts the look, the icons and four drawings of [#606](../../../send-606/work/cl-2.send.conductor/) into `drop.html`.
