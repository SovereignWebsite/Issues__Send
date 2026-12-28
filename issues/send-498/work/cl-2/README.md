# The three steps, from the real pages (#498, #496)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-496](../../../send-496/README.md) / [send-498: Home page, 2: the first screen moves, a file goes into a picture and comes out on another phone](../../README.md)<br>
> **[Comment on issue #498](https://github.com/SovereignWebsite/Issues__Send/issues/498)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-498/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · [work/cg-1.send.design/first-view/README.md](../cg-1.send.design/first-view/README.md) · [work/cg-1.send.design/three-steps/README.md](../cg-1.send.design/three-steps/README.md) · **work/cl-2/README.md** · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis, 26 December 2026. A second version beside cg-1.send.design's. I did not look at that one before I made the drawings. It was on the home page already when I finished, so its title and its advice are kept here.

![The three steps](page.webp)

- **Step 1** is the real box of the home page, with a made-up photo held over it.
- **Step 2** is the real picture that Send made of that photo, in a chat that is drawn.
- **Step 3** is the real page Open with the photo. On a phone the picture that was given stands above it. That is left out here, because it is in step 2 already.

No lock, no QR code, no server. The three stand below each other on a phone.

**It is made again by one script,** `tools/examples/steps.mjs`, from the pages as they are. That was needed once already: "Sign in" left the box this afternoon, and one run later it was gone here too.

## Beside the other version

| | This one | cg-1's |
|---|---|---|
| Made of | pictures of our real pages | HTML and CSS |
| Weight | 48 KB, loaded when one scrolls there | under 6 KB, by its author's count |
| When the page changes | run one script | draw it again by hand |

Both can stand side by side for Dinis to choose.

## How to put it in

It needs `examples.patch` of #493 first, because the photo comes from there. Then `git apply steps.patch`, and copy `home/*.webp` to `website/assets/home/`. It is made for `send-214-join` at 7de688c0, where the other version is already on the page. It keeps the title, the line "Who can open it?" and the advice about "document", and changes the three drawings and their sentences. The gate passes, and the home page stays within its budget (189 of 190 KB).

`assets/home-steps.css` is then used only for the last line. It can become shorter.

## Tried

In Chromium, 1280 px light and 390 px dark: no error on the page. The other tests of the home page were not run with this patch.
