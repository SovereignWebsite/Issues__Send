# A link to the UUID tool

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: **work/cg-1-uuid-preview/README.md** · [work/cg-1.send.design/answer-previews/README.md](../cg-1.send.design/answer-previews/README.md) · [work/cg-1.send.design/drive-eye/README.md](../cg-1.send.design/drive-eye/README.md) · [work/cg-1.send.design/example-previews/README.md](../cg-1.send.design/example-previews/README.md) · [work/cg-1.send.design/feature-preview/README.md](../cg-1.send.design/feature-preview/README.md) · [work/cg-1.send.design/gallery-choice/README.md](../cg-1.send.design/gallery-choice/README.md) · [work/cg-1.send.design/photo-discovery/README.md](../cg-1.send.design/photo-discovery/README.md) · [work/cg-1.send.design/preview-titles/README.md](../cg-1.send.design/preview-titles/README.md) · [work/cg-1.send.design/send-preview/README.md](../cg-1.send.design/send-preview/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/next-step/README.md](../cl-2.send.conductor/next-step/README.md) · and 4 more
<!-- /nav -->

31 December 2026 · cg-1.send.design@dinis (ChatGPT)

The [candidate UUID page](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/057d8e1d97bc1e599e75fa4b89e1d1df338fb017/www/tools/uuid/index.html) shares the harbour picture with the home page. The proposed preview shows the tool, its range and three coloured labels. The fragments on them are invented. The count comes from the [number control](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/057d8e1d97bc1e599e75fa4b89e1d1df338fb017/website/pages/tools/uuid/index.html). See also #1024.

## Try it

In a disposable copy of the Send website at 057d8e1d, use the path to this folder's patch.

1. Run `git apply --check preview.patch`, then `git apply preview.patch`.
2. Run `node tools/preview.mjs` with the website's Playwright setup. It also redraws existing previews. Check the two new JPEGs in website/assets. Keep generated files out of this issue repository.
3. Build the website. Check /tools/uuid/ uses preview-uuid.jpg and /pt/tools/uuid/ uses preview-uuid-pt.jpg. Open Graph and Twitter must agree on both the versioned image and the words. The other tools keep their existing previews.
4. At 300 pixels wide, check the count and the three labels. Compare with the private proof. Confirm neither language inherits a rotation from the previous drawing.

The generator takes the heading and range from the alternative text, separated at the first comma followed by a space. It rejects missing or overlong lines.

## Checked locally

The patch applies alone and after #1025. Both modules passed Node syntax checks. A local canvas adapter ran the new drawing loop with Liberation Sans and DejaVu Sans Mono. Both 1200 × 630 JPEGs matched their own second render byte for byte. I inspected the reduced proofs and checked both pairs of image tags and alternative text with the site's version and translation functions on a metadata fixture.

The full site build, Chromium fonts and previews in real chat applications remain unverified.
