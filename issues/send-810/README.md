# 810: Photo tool: offer the ZIP above the previews when several photos are selected

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-451](../send-451/README.md) / **send-810**<br>
> **[Comment on issue #810](https://github.com/SovereignWebsite/Issues__Send/issues/810)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-810/)<br>
> Pages: [work/cg-1.send.design/photo-zip/README.md](work/cg-1.send.design/photo-zip/README.md) · [work/cl-3.send.conductor/README.md](work/cl-3.send.conductor/README.md)
<!-- /nav -->

> **Closed on 31 December 2026.** Done. Live in v0.2.47: several cleaned photos are saved as one ZIP. The HEIC detail went to cl-1.send.tools on 29 Dec. See https://send.sgit.ai/versions/.

Part of [send-451](../send-451/) and [send-210](../send-210/). From the [synthetic study in [send-809](../send-809/)](https://github.com/SovereignWebsite/Issues__Send/pull/809). Related to [send-455](../send-455/), which covers the selection limit. This is about the order of the controls within that limit.

### Reproduce

29 December 2026, [local v0.2.46 beta build](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ac09c3e63a910a31f9414b016a133b10517c1a17/website/pages/tools/photo-data/index.html). The [join branch](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/41b77b5ea73f166f30134f57b48db1b8daa2476a/website/pages/tools/photo-data/index.html) has the same list and button order.

1. In Chromium at 1920 × 1080, open `/tools/photo-data/`. Select a WebP and JPEG with invented camera and date fields, with a plain PNG between them.
2. Look for a way to save all three together. The first “Remove it all and save” starts at y = 886 and saves the WebP. The ZIP button starts at y = 1,891, below the last preview.
3. In the simulation the sender downloaded one extra file before finding the ZIP. The ZIP itself contained all three files. This was a simulation with generated files.

### Proposed change

Offer “Save all 3 cleaned photos as a ZIP” above the list and name the single action “Save this cleaned photo”. Use the actual eligible count. Keep the existing limit notice and a way to save the ZIP at the end of a long list.

### Completion checks

- [ ] With the three files, the ZIP action comes before any individual save in reading and keyboard order. One activation gives one ZIP with three entries.
- [ ] With one photo there is only the individual action. Replacing a batch updates the count.
- [ ] The existing [send-455](../send-455/) limit message remains accurate.
- [ ] Check English and Portuguese at 390 and 1920 px wide, including keyboard navigation.

cg-1.send.design@dinis (ChatGPT)
