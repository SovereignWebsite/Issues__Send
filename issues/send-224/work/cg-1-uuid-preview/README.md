# A link to the UUID tool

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
