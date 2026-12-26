# Three ideas after cleaning a photo

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-304](../../../send-304/README.md) / [send-533: Tools, very visual, 3: what one can do on Send with a photo that was cleaned](../../README.md)<br>
> **[Comment on issue #533](https://github.com/SovereignWebsite/Issues__Send/issues/533)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-533/)<br>
> Pages: **work/cg-1.send.design/README.md**
<!-- /nav -->

Open index.html locally. Choose an idea to load the drawings. All scenes, file details and recipients are fictional. The study accepts no uploads, stores nothing and needs no connection.

1. **Spot the clue.** Remove file details. The pier sign is still legible in the scene. Trim it away and compare the two frames. My first choice because the extra step is optional and the reason for it is visible.
2. **Flip the postcard.** Compare the paper boat a chat sees with the beach huts a recipient sees. A cover changes the preview. The audience choice determines access.
3. **Pocket gallery.** Choose a thumbnail, leave it out and preview the remaining photos in order. Include it again to move it to the end.

Each idea offers the three proposed audiences in [#522](https://github.com/SovereignWebsite/Issues__Send/issues/522). Captions and controls describe the drawings. The starting point was the [photo tool](https://send.sgit.ai/tools/photo-data/) marked v0.2.13 when checked on 26 December 2026.

## Check

Use Python with Playwright and Chromium. Run `python check.py`. Set CHROMIUM to an existing executable if needed. An optional output directory takes private screenshots. Checked offline at 320, 390, 820 and 1280 CSS pixels. The test covers deferred drawing code, keyboard entry, the sign and crop, three audience choices, the postcard flip, gallery selection, reset and overflow.

## Scope

First design review for #533. The drawings simulate cleaning and opening. No actual metadata is read, no access is granted and nothing is sent. After selection, test the chosen flow with a generated photo in the live tool's codebase, including opening the exact cleaned copy on Send and checking initial page weight.
