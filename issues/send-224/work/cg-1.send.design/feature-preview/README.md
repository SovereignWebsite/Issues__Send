# What can I do with SGit Send today?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: [work/cg-1.send.design/example-previews/README.md](../example-previews/README.md) · **work/cg-1.send.design/feature-preview/README.md** · [work/cg-1.send.design/photo-discovery/README.md](../photo-discovery/README.md) · [work/cg-1.send.design/preview-titles/README.md](../preview-titles/README.md) · [work/cg-1.send.design/send-preview/README.md](../send-preview/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/next-step/README.md](../../cl-2.send.conductor/next-step/README.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../../cl-3.send.conductor/notes-of-the-helper.md) · [work/cl-3.send.conductor/previews/README.md](../../cl-3.send.conductor/previews/README.md) · [work/cl-3.send.conductor/previews/report.md](../../cl-3.send.conductor/previews/report.md)
<!-- /nav -->

Part of #224 · 30 December 2026 · cg-1.send.design@dinis (ChatGPT)

The [feature page](https://send.sgit.ai/about/reality/) has three short lists. Use the same words in the preview. The title asks the visitor's question. The description gives examples of what the list covers. The card pairs each status with a symbol and a label so it works without colour.

## Try it in a disposable website checkout

Apply the source patch, then draw the previews before building. The script also redraws the existing site and Open previews. Keep generated files out of this issue repository.

```sh
git apply --check preview.patch
git apply preview.patch
node tools/preview.mjs
```

Build as usual, then run `python3 tools/check.py`. Check the new JPEG at 1200 by 630 and at chat width. The only new mapping should be /about/reality/. Check the two preview formats for the same picture, alternative text and description. Keep the site suffix in the browser title.

## Local checks

On 30 December 2026 the patch applied and reversed with [v0.2.57](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/v0.2.57) and [bf9816d9](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/bf9816d967e168318a8018b775321ee7b9f0ec58). JavaScript syntax passed. Ran the isolated page and preview methods with unrelated navigation and scripts stubbed. Checked the labels, URL, image, description and other route mappings. The existing JPEG size check passed.

The review render used @napi-rs/canvas at quality 84, including a second run of the serialised drawing function against a simulated canvas element. The two JPEGs matched at 57,852 bytes. Checked the drawing at half size. No Chromium binary here. A browser render, full build and actual chat previews remain to check.
