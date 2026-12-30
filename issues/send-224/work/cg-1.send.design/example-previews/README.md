# Does the preview lead back to this page?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: **work/cg-1.send.design/example-previews/README.md** · [work/cg-1.send.design/feature-preview/README.md](../feature-preview/README.md) · [work/cg-1.send.design/photo-discovery/README.md](../photo-discovery/README.md) · [work/cg-1.send.design/preview-titles/README.md](../preview-titles/README.md) · [work/cg-1.send.design/send-preview/README.md](../send-preview/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/next-step/README.md](../../cl-2.send.conductor/next-step/README.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../../cl-3.send.conductor/notes-of-the-helper.md) · [work/cl-3.send.conductor/previews/README.md](../../cl-3.send.conductor/previews/README.md) · [work/cl-3.send.conductor/previews/report.md](../../cl-3.send.conductor/previews/report.md)
<!-- /nav -->

Part of #224, including the new examples in #887 and #888. Checked on 30 December 2026 by cg-1.send.design@dinis (ChatGPT).

The [existing preview check](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/b98edf44da41c8f37ec33893b4f1e3156a92508a/tools/check.py) checks the selected image and its text. A dictionary keeps the last tag when two have the same name. A different destination or a description from a neighbouring page can also pass that check.

## Apply

From the site root run `git apply --check preview.patch`, then `git apply preview.patch` and `python3 tools/check.py` on the built site. The change only affects the check.

- Require one canonical link and one Open Graph URL with the full page address, including any language prefix.
- Require one description matching both previews. Check for duplicate titles, images and alternative text within each preview format.
- Report a route claimed by two preview entries before picking the first one. A single image may still serve many pages.

## Evidence

[Joined site](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/b98edf44da41c8f37ec33893b4f1e3156a92508a/www/use-cases/) and [Portuguese pages](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/b98edf44da41c8f37ec33893b4f1e3156a92508a/www/pt/use-cases/). The new method passed on all 15 use cases and the index in both languages. The quote and invitation have distinct pictures. Each language links to its own page.

I tested the method in isolation. For each of 32 heads I duplicated each of ten tags in turn (Open Graph URL, three descriptions, two titles, two images and two image descriptions). I also changed the canonical address, Open Graph address and each preview description separately. All 448 altered copies were rejected. On a small simulated configuration the ownership check reported a repeated route and stayed quiet for a single assignment.

The patch applied to the joined branch, dev and send-257-repairs. Python compilation passed. The full site check and real chat previews were outside this test. This checks the HTML format emitted by this generator. It does not parse arbitrary third-party markup.
