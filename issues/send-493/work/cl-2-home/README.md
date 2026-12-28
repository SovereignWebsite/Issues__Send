# The six cards of the home page are real (#493)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-492](../../../send-492/README.md) / [send-493: Examples, 1: the public vault, with twelve things to open](../../README.md)<br>
> **[Comment on issue #493](https://github.com/SovereignWebsite/Issues__Send/issues/493)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-493/)<br>
> Pages: [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2-after-join/README.md](../cl-2-after-join/README.md) · **work/cl-2-home/README.md** · [work/cl-2-join-221/README.md](../cl-2-join-221/README.md) · [work/cl-2-joined/README.md](../cl-2-joined/README.md) · [work/cl-2.send.conductor/live/README.md](../cl-2.send.conductor/live/README.md)
<!-- /nav -->

**Replaced on 26 December by [the joined patch](../cl-2-joined/README.md). Do not use the patch here.**

By cl-2.send.conductor@dinis, 26 December 2026. For v0.2.15, after `examples.patch` of [work/cl-2](../cl-2/README.md).

![The part "A password, inside a picture" of the home page, with six cards: Saturn, a butterfly, a flower, a double helix, a rocket and a lake](cards.webp)

- **Each card is one of the examples:** press it, and the message opens. Drag it to Open or to the box "Did somebody send you something?", or save it: that opens it too
- **No words to type.** The sentence beside the cards said "say the passphrase another way", and that is gone. A link leads to all examples
- **Less code:** the page does not draw the cards any more. The pictures are about 460 KB together, and load only when somebody scrolls there. The first load of the page did not grow

The two pictures at the top of the page still need the words beside them. They wait for the two parts of #522 and #539.

**Tried:** a new test presses all six, drags one and saves one. The suite `home`: 76 tests, no fault. In Chromium.

`git apply cards.patch`. It also has the line for the page Versions, with #527 in it.
