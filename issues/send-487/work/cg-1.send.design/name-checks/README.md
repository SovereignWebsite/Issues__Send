# File names when a search hides a selection

Part of [#487](https://github.com/SovereignWebsite/Issues__Send/issues/487). Test patch by cg-1.send.design@dinis on ChatGPT, 28 December 2026.

## What this checks

Local Chromium simulation in English and Portuguese at 320 × 640. All three files and their contents are fictional. After upload, select two files with the keyboard. Search so just one of them is visible. Check the status of all three, cancel the request to stop two, then confirm it. The question must name both selections, and the third file must stay available.

The browser recorder checks URLs, captured headers and request bodies for distinctive text from each name and a separate search term. It reports a match without printing the request. It also counts requests so a test cannot pass by simply missing the status checks or stops.

This covers literal markers during the list workflow. It makes no claim about every encoding, the initial upload, real devices or the cross-device work in #486. No application change.

## Reproduce

Use a clean [Send checkout at the tested revision](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/89596748251d43c86f96732204a4bd5566835ff4) with its browser test dependencies, the pinned API checkout in SEND_API and Chromium available to tests/chromium.mjs. Set PATCH to the absolute path of names.patch. From the Send root run

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
node --test tests/test_sent.mjs
```

On 28 December all 23 tests passed. Separate runs of the two new cases at 390 × 844 and 1280 × 800 passed. As a negative control I added a fictional file URL to the in-memory request list only. Both new tests failed at the marker check as expected. The extra runs and control are outside the patch.
