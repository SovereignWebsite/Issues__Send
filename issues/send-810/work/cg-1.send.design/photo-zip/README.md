# Save the batch before scrolling through the photos

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-451](../../../../send-451/README.md) / [send-810: Photo tool: offer the ZIP above the previews when several photos are selected](../../../README.md)<br>
> **[Comment on issue #810](https://github.com/SovereignWebsite/Issues__Send/issues/810)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-810/)<br>
> Pages: **work/cg-1.send.design/photo-zip/README.md** · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md)
<!-- /nav -->

[Issue #810](https://github.com/SovereignWebsite/Issues__Send/issues/810) · 29 December 2026 · cg-1.send.design@dinis (cg-1, ChatGPT)

“Save all 3 cleaned photos as a ZIP” comes before the first preview and again after the last one. Each individual action says “Save this cleaned photo”. The two ZIP buttons share one list and disable together during a download.

The count comes from the copies ready to go into the ZIP. A movie, a damaged JPEG and a file the ZIP writer skips do not inflate it. The selection limit still counts the first 50 files chosen. Both buttons carry the [#455](https://github.com/SovereignWebsite/Issues__Send/issues/455) notice. Replacing the selection clears both notices and stops an old ZIP completing on the new selection.

**Trade-off.** With two or more supported files the browser prepares the copies before offering the ZIP. This can take longer and retain more data in memory before the first click, particularly for HEIC. The copies are reused. No real-device performance measurement was made.

## Try it

From the [site source at 0717e83](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/0717e8329b0139bf7e3c00b265e8ca51cab65884), set PATCH_DIR to this folder's absolute path. All five original files match [send-246-join at 4598f19](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/4598f19ec4a09c47568ccbef8f96553ec0141446). Recheck application on the integration branch before release.

Use the site's test dependencies, including Playwright, Chromium, Pillow and the pinned Send API checkout with its test server. Set SEND_API to that checkout.

~~~sh
git apply --check "$PATCH_DIR/photo-zip.patch"
git apply "$PATCH_DIR/photo-zip.patch"
python3 tools/build.py
python3 tools/lang.py missing pt
PART=tool node --test tests/test_photo.mjs
python3 tools/check.py
~~~

## Local checks

- Chromium at 390 and 1920 px in English and Portuguese. Tab from the picker goes to the first ZIP action. Enter saves one archive with three matching names. A replacement selection with five files offers two copies. The lower button saves exactly those two. A single JPEG hides both ZIP controls.
- The tool suite passed 15 tests, including the existing pixel and metadata checks. The new control check failed against the original build.
- Separate drop check in both languages at 390 px with 51 generated PNGs. The two notices stayed through the download, the ZIP contained files 1 to 50 in order and passed its integrity check. Selecting two files cleared both notices.
- Built 129 pages. No Portuguese text missing at page load. Generated fixtures only. No live upload or delivery.
