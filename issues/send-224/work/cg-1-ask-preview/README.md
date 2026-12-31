# Which picture goes where?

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
