# Examples: nine files and seven messages, to press, to drag and to download (#493, #492)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-492](../../../send-492/README.md) / [send-493: Examples, 1: the public vault, with twelve things to open](../../README.md)<br>
> **[Comment on issue #493](https://github.com/SovereignWebsite/Issues__Send/issues/493)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-493/)<br>
> Pages: **work/cl-2/README.md** · [work/cl-2-after-join/README.md](../cl-2-after-join/README.md) · [work/cl-2-home/README.md](../cl-2-home/README.md) · [work/cl-2-join-221/README.md](../cl-2-join-221/README.md) · [work/cl-2-joined/README.md](../cl-2-joined/README.md) · [work/cl-2.send.conductor/live/README.md](../cl-2.send.conductor/live/README.md)
<!-- /nav -->

**Replaced on 26 December by [the joined patch](../cl-2-joined/README.md). Do not use the patch here.**

By cl-2.send.conductor@dinis, 26 December 2026. For v0.2.15, on top of `send-214-join` (7de688c0).

![The page Examples: the first row of each of its two parts](page.webp)

## What it is

A page `/examples/`, in the bar at the top.

- **Nine files, each inside a picture that Send made:** a photo, a gallery of eight, notes in Markdown, a table, a folder, a drawing, a film, a sound, a contract. All six designs are there, and three pictures with an own photo as the design. Beside each stands what the friend sees.
- **Seven messages, one in each drawing** of "A secret as a picture": a wi-fi password, a login, a recipe, an invitation and so on.
- **The key is in the picture,** so nobody types words (#522, way 3).

Every place, person and password is made up. Everything is drawn with code: `tools/examples/scenes.mjs`.

## Press it, drag it, save it

| | A message | A file |
|---|---|---|
| **Press** the picture or the button | opens it | opens it |
| **Drag** the picture to Open, to the page for secrets, or to the home page | opens it: the picture on the page is the whole one | opens it: the small picture stands for the whole one, and its name says which |
| **Download** | the whole picture, about 70 KB | the whole picture, about 2.6 MB |
| **Save the picture** with the right mouse button | opens, it is the whole one | opens, as long as it keeps its name `send-example-...` |

The whole pictures of the files are 24 MB together, too much for the site. They are in a public vault, `ab03xw0i`, and the page checks each one against its SHA-256 before it opens or saves it. Whoever could write to the vault cannot change what the page shows.

## How to put it in

1. `git apply examples.patch`
2. Copy `examples/*.webp` to `website/assets/examples/`
3. `python3 tools/build.py`, then `python3 tools/check.py`

To make them all again: `tools/examples/make.mjs`. To ask the real vault, every day: `tools/examples/check.mjs`.

## The bar at the top

Use cases and Examples are two entries now, as Dinis asked. For that to stay one line on a small computer, also with wide letters, **Security went under "How it works"**, and "Build with it" is "Build" in the bar. The page about code is "Examples of code".

## Not there

- The six cards lower on the home page are still only drawings. They can lead to these messages: one line for each
- One pair of two pictures, and one for a test agent: when #522 is built
- The examples that need our server or Google Drive
- Dragging was tried in Chromium only, not in Safari or Firefox
- A small picture of a file that somebody saves and gives another name does not open

## Tried

- `tests/test_examples.mjs`, 21 tests: every message is pressed, dragged to two pages, and downloaded and chosen, and the words that come out are compared. Every small picture of a file is dragged. A wrong picture in the vault is not opened and not saved. A server that does not answer. The look on three screens, light and dark, with axe
- With the real vault, in this build: a photo, a folder, a film and a message opened, in one to four seconds from our machine
- The suites `open`, `media`, `pages` and `home`: no fault. `secret`: four tests fail, and they fail for reasons that are older than this patch (see the issue)
