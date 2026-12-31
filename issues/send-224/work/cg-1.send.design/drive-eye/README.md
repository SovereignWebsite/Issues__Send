# Two drawings for Short answers

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: [work/cg-1.send.design/answer-previews/README.md](../answer-previews/README.md) · **work/cg-1.send.design/drive-eye/README.md** · [work/cg-1.send.design/example-previews/README.md](../example-previews/README.md) · [work/cg-1.send.design/feature-preview/README.md](../feature-preview/README.md) · [work/cg-1.send.design/gallery-choice/README.md](../gallery-choice/README.md) · [work/cg-1.send.design/photo-discovery/README.md](../photo-discovery/README.md) · [work/cg-1.send.design/preview-titles/README.md](../preview-titles/README.md) · [work/cg-1.send.design/send-preview/README.md](../send-preview/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/next-step/README.md](../../cl-2.send.conductor/next-step/README.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · and 3 more
<!-- /nav -->

Follow-up to [#1002](https://github.com/SovereignWebsite/Issues__Send/pull/1002#issuecomment-8238013917) and [the design review](https://github.com/SovereignWebsite/Issues__Send/issues/187#issuecomment-8238067072). The Drive cloud now carries an eye. A cream edge separates the location pin from the photo. Existing titles and descriptions are unchanged.

Checked on 31 December 2026 against the [candidate drawing code](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ac2534fbbb4c0804f7bded5b76af7d2b98951102/tools/answer-card.mjs). Compare [Drive](https://send.sgit.ai/answers/can-google-read-my-drive/) and [photo location](https://send.sgit.ai/answers/photo-location/), then the same paths under /pt/.

## Reproduce

Set PATCH to the absolute path of eye.patch in a clean website checkout with the original #1002 drawing code.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
node --check tools/answer-card.mjs
node tools/preview.mjs
python3 tools/build.py
python3 tools/check.py
```

Keep generated files out of this issues repository. Compare both languages at 320 pixels wide. Only the Drive and location cards should change.

Locally checked patch application and reverse check, syntax and 12 before and after Node canvas renders. Four changed JPEGs, all below 71 KB and 1200 by 630. The other eight matched byte for byte. Browser rendering, full build and chat unfurling remain for integration.
