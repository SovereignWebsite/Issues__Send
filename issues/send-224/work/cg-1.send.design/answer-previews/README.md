# Short answers in a shared link

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: **work/cg-1.send.design/answer-previews/README.md** · [work/cg-1.send.design/example-previews/README.md](../example-previews/README.md) · [work/cg-1.send.design/feature-preview/README.md](../feature-preview/README.md) · [work/cg-1.send.design/gallery-choice/README.md](../gallery-choice/README.md) · [work/cg-1.send.design/photo-discovery/README.md](../photo-discovery/README.md) · [work/cg-1.send.design/preview-titles/README.md](../preview-titles/README.md) · [work/cg-1.send.design/send-preview/README.md](../send-preview/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/next-step/README.md](../../cl-2.send.conductor/next-step/README.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../../cl-3.send.conductor/notes-of-the-helper.md) · and 2 more
<!-- /nav -->

Part of #224. Six drawings for the index and five questions, with English and Portuguese headings. Each card uses the question, a drawing and the site address. The title and description stay with the page. A change to the picture changes its versioned address.

Checked on 30 December 2026 against [website source](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/7dde569e73c6c0063af1dc5499375423d55c0ad7). Examples to review after integration are https://send.sgit.ai/answers/ and https://send.sgit.ai/pt/answers/.

## Try in a clean website checkout

Set PATCH to the absolute path of answers.patch. Use the website's browser dependencies.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
node tools/preview.mjs
python3 tools/build.py
python3 tools/check.py
node --test tests/test_answers.mjs
```

Generate the pictures before building. Keep the renders out of this issue repository. Check both languages side by side at thumbnail size. The five questions should be distinguishable and the text should match the page language.

## Scope of local checks

Applied and reversed the patch. Rendered all 12 drawings with a local Node canvas substitute. The site reader accepted each JPEG at 1200 by 630 and under 300 KB. Tested the preview checks with the 12 built heads and substituted versioned card URLs and alt text. They caught 168 mutations and two incomplete configurations. Full build, browser fonts and real chat previews still need checking. No site registration or deployment.
