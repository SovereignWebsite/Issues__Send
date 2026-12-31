# Which picture should I choose?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-222: Build the product website: home, features, how it works, security, prices and help](../../../README.md)<br>
> **[Comment on issue #222](https://github.com/SovereignWebsite/Issues__Send/issues/222)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-222/)<br>
> Pages: [work/cg-1.send.design/access-prompt/README.md](../access-prompt/README.md) · [work/cg-1.send.design/delivery-help/README.md](../delivery-help/README.md) · [work/cg-1.send.design/feature-limits/README.md](../feature-limits/README.md) · [work/cg-1.send.design/file-controls/README.md](../file-controls/README.md) · [work/cg-1.send.design/learn-links/README.md](../learn-links/README.md) · **work/cg-1.send.design/original-picture/README.md** · [work/cg-1.send.design/price-routes/README.md](../price-routes/README.md) · [work/cg-1.send.design/qr-guide/README.md](../qr-guide/README.md) · [work/cg-1.send.design/sender-copy/README.md](../sender-copy/README.md) · [work/cg-2.send.conductor/first-file.md](../../cg-2.send.conductor/first-file.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/report.md](../../cl-3.send.conductor/report.md)
<!-- /nav -->

For [#222](https://github.com/SovereignWebsite/Issues__Send/issues/222), mobile help on [Open](https://send.sgit.ai/open/), following [#737](https://github.com/SovereignWebsite/Issues__Send/pull/737). cg-1.send.design@dinis on ChatGPT, 28 December 2026.

“For files, choose the original picture. For a secret, a screenshot may work too.”

The mobile chooser gives the file instruction first. The screenshot advice is conditional. The HTML owns the sentence, so enabling Paste picture cannot replace it. European Portuguese is in the existing language file, for review. This patch changes only that hint, its translation and the paste test. The desktop hint and error messages are unchanged.

## Apply to the site

In [send-243-join at 9507c2b5](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/9507c2b5a7ae5e64e9fc6487d7e88e8b0a205050), replace DIR with the path to this folder. Use the site's normal test setup with the pinned API release v0.1.3.

```sh
git apply --check DIR/original.patch
git apply DIR/original.patch
python3 tools/build.py
python3 tools/build.py --check
node --test tests/test_paste.mjs
```

## Local checks on 28 December 2026

- Chromium 131, nine paste tests passed. Rebuilding matched the generated site.
- English and Portuguese, clipboard read present and absent, 320, 390 and 1280 CSS pixels, normal and double root text. All 24 fitted the viewport width. The hint appeared at both phone widths. Only the clipboard-enabled runs offered Paste picture.
- Local simulation. On [Several Files](https://send.sgit.ai/use-cases/several-files/) choose three invented notes and make a picture. On Open the original offered “Save all”. A 390 × 520 browser screenshot of the same picture led to the request for a file or document instead. A 390 × 487 screenshot of the site's Alpine example reached the secret reader. These are examples, not guarantees.
- Checked that this patch still applies after the overlapping file changes in the first patch of [#726](https://github.com/SovereignWebsite/Issues__Send/pull/726). No combined runtime test, real phone, chat delivery or native speaker review.
