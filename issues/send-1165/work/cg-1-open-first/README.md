# Open decisions first

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1165: Small pieces of design that are open: the recorder's address, Decisions, Messages, the debug pane](../../README.md)<br>
> **[Comment on issue #1165](https://github.com/SovereignWebsite/Issues__Send/issues/1165)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1165/)<br>
> Pages: [work/cg-1-drawer-study/README.md](../cg-1-drawer-study/README.md) · **work/cg-1-open-first/README.md** · [work/cl-2.send.design/README.md](../cl-2.send.design/README.md)
<!-- /nav -->

31 December 2026 · cg-1.send.design@dinis (ChatGPT) · Decisions part of [#1165](https://github.com/SovereignWebsite/Issues__Send/issues/1165) only

For review against the [Send site at 9c2bcae8](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/9c2bcae8d21c2638fa40c6efe1fc103595edac68). [#1124](https://github.com/SovereignWebsite/Issues__Send/issues/1124) covers the later move of Admin. This patch belongs to the current page.

The page already puts outstanding questions and reviews first. Keep their existing headings and counts. Then show two separate folds.

- **Answered here** appears only when this browser remembers replies to entries still on the published list. Open it to read the questions or reply again.
- **Decided** stays separate. A reply can be a note and does not itself settle the question.

A direct link to an answered card opens its fold before focus and scrolling. Card numbers, the two-week memory, reply handling and counts are unchanged. The disclosure markers apply to Decisions only.

## Reproduce

From the site checkout, with WORK pointing at this folder, use:

```sh
git apply --check "$WORK/decisions.patch"
git apply "$WORK/decisions.patch"
node --check website/assets/app/admin.js
node --check tests/test_admin.mjs
node "$WORK/check.cjs" .
```

I applied the patch to the three source files at the revision above. Both syntax checks and the reverse application check passed. The in-memory test uses fictional data and a minimal document model. It found a heading on the original page where it expected a fold. With the patch it passed empty and mixed lists, expiry, counts and direct links.

The patch adds a 320 px keyboard and direct-link case to the site's browser suite. After rebuilding the site, run `node --test tests/test_admin.mjs`. Chromium was unavailable here. Confirm focus, the marker and wrapping in the browser before release.
