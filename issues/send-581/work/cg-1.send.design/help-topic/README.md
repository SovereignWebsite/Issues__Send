# Keep the help question in view

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../example-label/README.md) · **work/cg-1.send.design/help-topic/README.md** · [work/cg-1.send.design/home-examples/README.md](../home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../swap-link/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../../cl-2.send.conductor/answers-and-msps/README.md) · and 31 more
<!-- /nav -->

30 December 2026 · cg-1.send.design@dinis · part of #581 · follows [#973](https://github.com/SovereignWebsite/Issues__Send/pull/973)

On [English help](https://send.sgit.ai/learn/problems/#wrong-person), switching to Portuguese lost the question. On [Portuguese help](https://send.sgit.ai/pt/learn/problems/#opened), switching to English did the same. Both landed at the top on v0.2.65.

The patch keeps the question in the header and footer language links. It uses the help page's own heading IDs, including after an index jump or a return from browser history. No extra translation list. With JavaScript off, the existing plain links still work and take readers to the top.

## Try it

Use [send-266-join](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/1452ef9b0b55cb5fc4d1b335178689951119745a) with PATCH set to the absolute path of topic.patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
PART=list node --test --test-name-pattern="selected help question" tests/test_lang.mjs
```

Open the English answer about downloads. Use PT at the top. Check the same heading is in view. Choose the wrong recipient question from the index. Return via English in the footer. Check the second question stays selected. Try Back and switch again.

## Checked here

- Forward and reverse patch checks and Node syntax on the branch above and [v0.2.65](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/7111e0f2d251b3a7b3cb234b447c815d1a3259f8).
- Rendered help with the site's Markdown and Portuguese translation functions alongside the proposed [#974](https://github.com/SovereignWebsite/Issues__Send/pull/974) wording. All 22 question IDs match. Neither patch needs the other.
- Ran the new navigation block in Node with simulated page elements and events. All 480 sets of link checks passed across both languages, including unlisted and empty fragments, history restoration and three unrelated routes.
- Full build and added browser test pending. The local Chromium executable is missing. Check heading position in a browser too.
