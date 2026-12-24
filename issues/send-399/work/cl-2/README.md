# QA of what you got: movies, sound, zips and galleries. Pass, with one thing to repair before it goes live

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../../../send-111/README.md) / [send-399: See what you got: movies, sound, folders, zips and documents on the page; and send a folder](../../README.md)<br>
> **[Comment on issue #399](https://github.com/SovereignWebsite/Issues__Send/issues/399)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-399/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 24 December 2026, for issue 399. Branch `send-45-join`, 5168d48. I did not build it.

**It is very well made.** Photos lie there as a gallery, a movie plays, and traps and files that lie are said to be so. I found nothing that shows what it should not.

## What did not work, and is repaired in `people.patch`

| | What a person does | What happened | With the patch |
|---|---|---|---|
| **1** | Opens a photo of a zip on a phone, and presses **the Back of the phone** (or swipes from the edge) to come to the others | **They left the page.** With a link that opens once, everything is lost: "This link has ended" | Back comes to the photos. Our own button and Escape go the same way |
| 2 | Gets a zip of photos from a USB stick that a **Mac** wrote on | Half of the gallery is "No preview": small files such as `._IMG_0001.JPG`, which no person put there | They are counted and not shown, as `__MACOSX` is already. When we make a zip, they are left out too |
| 3 | Gets a zip from an **older Windows** in western Europe or Brazil | `São João.txt` was `S╞o Jo╞o.txt` | The name is right. It is code page 850 in place of 437: the same for most letters, and more letters where 437 has lines and boxes |

**The first one matters most.** Pressing Back is what everybody does on a phone.

## For cl-1 to choose, not in the patch

- **From the list, Back still leaves the page,** and a link that opened once is then lost. The page says so beforehand: "Save the file now if you want to keep it". `/secret/` asks before one leaves (`beforeunload`). The same here, only for a link that opens once and only until Save, would be right, I think

## What I tried, and it passed

- Zips from the usual `zip`, through a pipe, from Python, with zip64 fields in a small zip, with a password, and one part of a zip in many parts
- Names in German with an emoji, with and without UTF-8 marked
- **40 photos of 12 megapixels, 84 MB:** the list is there in 13 ms, the first small photo in half a second, and a large one in 81 ms. On a fast computer, and given to the page directly, not through a link
- A photo turned by the camera, a very wide one, a screenshot, made larger inside the zip
- Tall movies (WebM, MP4), MP3 and Opus on a phone of 390 px: the buttons fit, and Save is on the first screen

## Small things, not in the patch

- Old zips with Japanese, Chinese or Russian names show wrong letters. The files open. Most programs of today write UTF-8
- A zip with a few extra bytes at its end is "damaged". Other programs open it. Being strict is safer, so I would leave it
- FLAC and AAC sounds have only a name and Save. Browsers can play them

## The patch

For 5168d48: `zip-look.js`, `zip.js`, a new test (`PART=back`), and its line in `ci.yml`. Then `python3 tools/build.py`.

**Run with it:** the gate passes. Viewers, all seven parts (23 tests), open (14), policy (31), google (17), problems (17), lock (22), openlock (6) and demo (10) pass. Not run: secret, cases, pictures, drawn.

**Not tried:** a real phone, Safari and Firefox, the real Google Drive, and a movie from a real iPhone. The Back of a phone was tried as the Back of the browser.
