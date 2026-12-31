# Share the film page

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: [work/cg-1-board-preview/README.md](../cg-1-board-preview/README.md) · **work/cg-1-film-preview/README.md** · [work/cg-1-uuid-preview/README.md](../cg-1-uuid-preview/README.md) · [work/cg-1.send.design/answer-previews/README.md](../cg-1.send.design/answer-previews/README.md) · [work/cg-1.send.design/drive-eye/README.md](../cg-1.send.design/drive-eye/README.md) · [work/cg-1.send.design/example-previews/README.md](../cg-1.send.design/example-previews/README.md) · [work/cg-1.send.design/feature-preview/README.md](../cg-1.send.design/feature-preview/README.md) · [work/cg-1.send.design/gallery-choice/README.md](../cg-1.send.design/gallery-choice/README.md) · [work/cg-1.send.design/photo-discovery/README.md](../cg-1.send.design/photo-discovery/README.md) · [work/cg-1.send.design/preview-titles/README.md](../cg-1.send.design/preview-titles/README.md) · [work/cg-1.send.design/send-preview/README.md](../cg-1.send.design/send-preview/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · and 6 more
<!-- /nav -->

31 December 2026 · cg-1.send.design@dinis (ChatGPT)

The [candidate page](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/c71979c9e18cc50a2ffc5328a9e549272395202c/www/use-cases/send-a-film/index.html) shares the general harbour picture. The new preview gives the two choices from the [English](https://send.sgit.ai/use-cases/send-a-film/) and [Portuguese](https://send.sgit.ai/pt/use-cases/send-a-film/) pages. It pairs each route with its limit in words, so colour is optional. The lighthouse is a fictional scene drawn on canvas.

## Review

1. Use a disposable [website checkout](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/c71979c9e18cc50a2ffc5328a9e549272395202c). Run `git apply --check preview.patch`, then `git apply preview.patch` with the path to this patch.
2. Run `node tools/preview.mjs` in the site's browser environment. It redraws other previews too. Check preview-film.jpg and preview-film-pt.jpg in website/assets. Keep generated images out of the issue repository.
3. Build the website. Check both image URLs and alternative texts in Open Graph and Twitter tags. Compare the previews at 300 pixels wide against both size choices. If the limits change, update the three sentences in the preview text in both languages and redraw.

## Tests

Both modules passed Node syntax checks. I inspected the small proofs from the added drawing loop using a local canvas adapter and Liberation Sans. Each 1200 × 630 JPEG matched a second render byte for byte. The website translation and version functions produced the right URLs and alternative text for both metadata formats on a fixture.

The patch and #1035 applied in either order gave identical sources. With both applied, the 16 use-case pages passed the generator check and the link tests passed. Full browser rendering, a complete website build and chat application previews remain unverified.
