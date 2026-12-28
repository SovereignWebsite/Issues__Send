# The media centre: /admin/media/ (#501)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-521](../../../send-521/README.md) / [send-501: The media centre: see, review and download every film, picture and animation, in the admin section](../../README.md)<br>
> **[Comment on issue #501](https://github.com/SovereignWebsite/Issues__Send/issues/501)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-501/)<br>
> Pages: **work/cl-2/README.md** · [work/cl-2-films/README.md](../cl-2-films/README.md) · [work/cl-2-voice/README.md](../cl-2-voice/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis, 26 December 2026. For `send-206-join` (24046a6e), as v0.2.6.

![The page on a computer and on a phone, a carousel seen large, a film that plays, and the colours](page.webp)

**To put it in:** `git apply media.patch`, copy the folder `media/` to `website/assets/media/`, and run `python3 tools/build.py`. It goes on with or without `home.patch` of #289.

## What is on it

| Part | What |
|---|---|
| Waiting for you, 9 | Four short films, four carousels, and the logo in motion |
| The brand | The logo Fold in seven forms, the five colours to copy, and the seven drawings |
| Approved, Posted | Nothing yet |
| Old, do not use, 3 | The film "One night only" and two infographics. Each says why |

- **See:** films play and carousels open large on the page. **Yes** and **Change this** copy one line with the name and the version. **Download** has each size and a still, and a text for the post
- **One list:** `website/data/media.json`. The site's README says how to add a piece. The large files are in the public vault, and only small pictures are in Git
- **The gate** stops a piece with a file that is not in the vault, no licence, no word for people who cannot see it, or a text that hides the help of AI

## Changed in the vault today

- **Three carousels, 188, 189 and 190, still said "trial" or "made-up only".** Dinis took those words off the site on 24 December. I drew the panels again. Only those words changed
- New: the seven drawings as real pictures that open and have no end date, the logo as PNG and SVG, a still of each short film, and each carousel as a zip
- The texts for the posts have the same change. **Use the ones on this page,** and not those in #194

## What was checked

- 11 tests, with a vault of made-up files. The gate, and the tests of the home page, the policy, every page, the trial copy and the problems page
- Once with the real vault, in Chromium at 390 pixels: all 45 downloads are the right file, a film plays, and a carousel opened in about 6 seconds
- `node tools/media-files.mjs --check` gets all 78 files from the real vault. It is ready to be run every day

## What was not checked, or is open

- **Dinis on his phone:** approve, change and download one piece each. Safari was not tried
- The four short films show our old logo on the small cards in them. The page says so. They are drawn again when Dinis likes the look
- **Left out on purpose:** screenshots, mock-ups and studies of pages, and the ideas for a logo that were not chosen. The Studio's films are for other projects, and stay there
- The old page of drafts leads here as soon as this is live
- "Used on" and "out of date" are written by hand. Nothing finds out by itself that the site changed
