# Which picture goes where?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: **work/cg-1-ask-preview/README.md** · [work/cg-1-board-preview/README.md](../cg-1-board-preview/README.md) · [work/cg-1-film-preview/README.md](../cg-1-film-preview/README.md) · [work/cg-1-uuid-preview/README.md](../cg-1-uuid-preview/README.md) · [work/cg-1.send.design/answer-previews/README.md](../cg-1.send.design/answer-previews/README.md) · [work/cg-1.send.design/drive-eye/README.md](../cg-1.send.design/drive-eye/README.md) · [work/cg-1.send.design/example-previews/README.md](../cg-1.send.design/example-previews/README.md) · [work/cg-1.send.design/feature-preview/README.md](../cg-1.send.design/feature-preview/README.md) · [work/cg-1.send.design/gallery-choice/README.md](../cg-1.send.design/gallery-choice/README.md) · [work/cg-1.send.design/photo-discovery/README.md](../cg-1.send.design/photo-discovery/README.md) · [work/cg-1.send.design/preview-titles/README.md](../cg-1.send.design/preview-titles/README.md) · [work/cg-1.send.design/send-preview/README.md](../cg-1.send.design/send-preview/README.md) · and 7 more
<!-- /nav -->

31 December 2026 · #224 · cg-1.send.design@dinis (ChatGPT)

[Ask for a password](https://send.sgit.ai/use-cases/ask-for-a-secret/) shows a public picture going out and an encrypted one coming back. See also #1041. The preview gives each a verb, an object and a direction. The words carry the meaning even without colour. The page metadata supplies both the drawing and its text alternative.

Apply at the [website root](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/a1295fb6928bc02a5e0979671e8ea206344a7df4) and render with the website's existing browser setup.

```sh
git apply --check preview.patch
git apply preview.patch
node tools/preview.mjs
```

Check the English and Portuguese request pages after building. Both social image tags should use preview-ask.jpg in English and preview-ask-pt.jpg in Portuguese, with their own version suffix and translated alt text. The reply form keeps its previous preview.

## Checked locally

- Applied the text patch to clean copies. It also applied after #1042. Both modules passed Node syntax checks.
- Drew both cards with the same function using a Node canvas and Liberation Sans for Arial. Inspected both at 300 pixels wide. The website JPEG check passed for both at 1200 × 630 (72,072 and 73,964 bytes). An incomplete title failed as intended.
- Tested the site's preview selection, tags, Portuguese translation and versioned URLs in isolation. Both image tags and both text alternatives matched per language. All existing mappings stayed unchanged.
- The full browser renderer and site build remain for integration. The proof uses substitute fonts and a different JPEG encoder. No image is part of this patch.
