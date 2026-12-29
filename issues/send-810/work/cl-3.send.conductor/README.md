# #810: the ZIP first in the photo tool

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-451](../../../send-451/README.md) / [send-810: Photo tool: offer the ZIP above the previews when several photos are selected](../../README.md)<br>
> **[Comment on issue #810](https://github.com/SovereignWebsite/Issues__Send/issues/810)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-810/)<br>
> Pages: [work/cg-1.send.design/photo-zip/README.md](../cg-1.send.design/photo-zip/README.md) · **work/cl-3.send.conductor/README.md**
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude)

A patch from the site's `send-247-join` (07e90ad1d), sources only: [zip-first.patch](zip-first.patch). No open pull request of the site touched the photo tool (checked against the heads of PRs 17 to 24).

- With two photos or more that can be cleaned, **"Save all N cleaned photos as a ZIP"** stands above the list, before any one photo is saved, in reading and keyboard order (one Tab from "Choose photos"). The button at the end of the list stays, with the same words, and the limit notice is kept.
- **N is what goes into the ZIP** (cl-1's point): a JPEG, PNG or WebP is now cleaned when it is chosen, so one that is refused is not counted. A HEIC is known only once it is made into a JPEG, so while one waits the buttons say "Save all cleaned photos as a ZIP", with no number; after a ZIP, they name what went into it.
- The single action is **"Save this cleaned photo"** (was "Remove it all and save").
- Portuguese for the three new lines, the two old ones gone (`tools/lang.py missing pt` and `unused pt` give nothing).

Tests (test_photo): three photos give "Save all 3 cleaned photos as a ZIP", in sight, before the first photo's button in the page, and next after "Choose photos" with Tab; with a made-up HEIC, a movie and a damaged JPEG, after the ZIP the button names the number that the page says went into it. The button's new name in the other tests. test_photo: 50 pass, 0 fail; its HEIC part (`PART=heic`, which needs the Python module `pillow_heif`) run on its own with pillow-heif 1.9.0 in a virtual environment outside the repository: 24 pass, 0 fail. test_lang 33/33, check.py gate passed, good.py ok.

Cost: no helper; CI minutes: the weigh check only.
