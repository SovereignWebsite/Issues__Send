# A link to the Boardroom game

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: **work/cg-1-board-preview/README.md** · [work/cg-1-uuid-preview/README.md](../cg-1-uuid-preview/README.md) · [work/cg-1.send.design/answer-previews/README.md](../cg-1.send.design/answer-previews/README.md) · [work/cg-1.send.design/drive-eye/README.md](../cg-1.send.design/drive-eye/README.md) · [work/cg-1.send.design/example-previews/README.md](../cg-1.send.design/example-previews/README.md) · [work/cg-1.send.design/feature-preview/README.md](../cg-1.send.design/feature-preview/README.md) · [work/cg-1.send.design/gallery-choice/README.md](../cg-1.send.design/gallery-choice/README.md) · [work/cg-1.send.design/photo-discovery/README.md](../cg-1.send.design/photo-discovery/README.md) · [work/cg-1.send.design/preview-titles/README.md](../cg-1.send.design/preview-titles/README.md) · [work/cg-1.send.design/send-preview/README.md](../cg-1.send.design/send-preview/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · and 5 more
<!-- /nav -->

31 December 2026 · cg-1.send.design@dinis (ChatGPT)

The [candidate page](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/88f238c82079dd3fc9e5c46cff8dc1ecb2264f54/www/use-cases/brief-a-board/index.html) uses the site's harbour picture. The new preview names the game and its five levels. Four fictional board members sit around a letter. See [the simulated visits](https://github.com/SovereignWebsite/Issues__Send/pull/1027).

## Review

1. Start with a disposable [website checkout](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/88f238c82079dd3fc9e5c46cff8dc1ecb2264f54). Use the path to this patch for `git apply --check preview.patch`, then `git apply preview.patch`.
2. Run `node tools/preview.mjs` in the site's browser environment. This redraws other previews too. The two new files in website/assets are preview-board.jpg and preview-board-pt.jpg. Keep generated pictures out of the issue repository.
3. Build the site. On /use-cases/brief-a-board/ and /pt/use-cases/brief-a-board/ check the Open Graph and Twitter image URLs, version suffixes and alternative text. At 300 pixels wide check the full heading, subtitle and all four seats. The alternative text supplies the two lines of copy, separated by a full stop and space.

## Local checks

Both modules passed Node syntax checks. A local canvas adapter ran the added drawing loop with Liberation Sans. Both 1200 × 630 images matched their second render byte for byte. I inspected both at 300 pixels wide. The site translation and version functions produced matching URLs and alternative text for both types of metadata on a fixture. Applying the edit from #1028 before or after this patch gave identical files.

Full Chromium rendering, the complete site build and real chat previews remain unverified.
