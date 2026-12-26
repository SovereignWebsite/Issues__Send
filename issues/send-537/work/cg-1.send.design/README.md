# Two pictures for a vault key

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-536](../../../send-536/README.md) / [send-537: Two or three drawings made by code that say "vault key"](../../README.md)<br>
> **[Comment on issue #537](https://github.com/SovereignWebsite/Issues__Send/issues/537)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-537/)<br>
> Pages: **work/cg-1.send.design/README.md**
<!-- /nav -->

Open index.html offline. Compare Harbour, Porcelain and Orchid at phone size. These simulated chats use decorative marks. Neither contains a key. The programmatic drawings are in vault.js.

I favour the strongroom. Its wheel fills the thumbnail. The second design invites a closer look at the only drawer pulled out. Both avoid the single key silhouette of [the access ticket](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/c426798f6a/www/assets/secret/drawn/access.mjs). Cover the captions and ask a new reader what each picture opens. Recognition and selection are still to test.

## Read-back test

On 26 December 2026 I compared the [live engine](https://send.sgit.ai/assets/secret/drawn/engine.mjs) with the [reference drawing folder](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/c426798f6a/www/assets/secret/drawn). The engine files matched. Use that local folder, Python with Playwright and Chromium.

    python check.py /path/to/www/assets/secret/drawn

Set CHROMIUM for an existing executable. An optional second argument is an existing output directory for private phone previews. Keep those out of Git.

The test adds both plans to the reader in memory. It draws fictional ASCII bytes, downsizes each 1200 px card to 960 px and reads a JPEG at quality 0.70. All 18 combinations returned identical bytes in Chromium. Two drawings, three palettes and 700, 800 and 2100 bytes. None failed to read. The first layouts held only 1754 and 1875 bytes. A wider dial and taller cells raised those limits to 2464 and 2230. Rechecked the preview at 320, 390, 820 and 1280 px.

This tests drawing capacity, including room beyond 700 ASCII characters for a signature. No signature, live key, vault or chat service was used. A released reader would need the chosen plan registered before it could recognise it.
