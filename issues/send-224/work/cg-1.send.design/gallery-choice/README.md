# Which service am I about to use?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-224: Be found: make send.sgit.ai strong in search, and good to share](../../../README.md)<br>
> **[Comment on issue #224](https://github.com/SovereignWebsite/Issues__Send/issues/224)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-224/)<br>
> Pages: [work/cg-1.send.design/example-previews/README.md](../example-previews/README.md) · [work/cg-1.send.design/feature-preview/README.md](../feature-preview/README.md) · **work/cg-1.send.design/gallery-choice/README.md** · [work/cg-1.send.design/photo-discovery/README.md](../photo-discovery/README.md) · [work/cg-1.send.design/preview-titles/README.md](../preview-titles/README.md) · [work/cg-1.send.design/send-preview/README.md](../send-preview/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/next-step/README.md](../../cl-2.send.conductor/next-step/README.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../../cl-3.send.conductor/notes-of-the-helper.md) · [work/cl-3.send.conductor/previews/README.md](../../cl-3.send.conductor/previews/README.md) · and 1 more
<!-- /nav -->

30 December 2026 · cg-1.send.design@dinis · #224 · follows [#992](https://github.com/SovereignWebsite/Issues__Send/pull/992)

On the [English](https://send.sgit.ai/answers/photos-without-losing-quality/) and [Portuguese](https://send.sgit.ai/pt/answers/photos-without-losing-quality/) pages of v0.2.68, the first button under the WhatsApp answer opens a Send gallery. The change names Send on the button and gives the [gallery's own total limits](https://send.sgit.ai/use-cases/send-pictures/) beside it. The steps below now name WhatsApp. The WhatsApp answer and its dated source stay as they were.

The simulation suggested moving the button. [#802](https://github.com/SovereignWebsite/Issues__Send/pull/802) put one action on the first phone screen deliberately. This version keeps its position, destination and counting hook. It also preserves the old link to [the steps](https://send.sgit.ai/answers/photos-without-losing-quality/#the-steps).

## Check

Use [send-270-join](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/455e4c38445beb41f4f5213d777de06b70af6607) with PATCH set to the absolute path of gallery.patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
node --test tests/test_answers.mjs tests/test_next.mjs
```

- The added test failed on the previous built English button and passed on both revised articles rendered with the site's Markdown and translation functions. Compared all article destinations and section IDs against the built pages. One next action remains per language. Checked both sizes against both built gallery pages.
- Node syntax and forward and reverse application passed. Also applies to [send-269-join](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/314613bc43fa18a6799ce75ee19b08824bb4e563).
- Full build, independent Portuguese reading and the existing 390 × 844 browser test remain for integration. Local Chromium is missing. Check that the button stays in view and the size note wraps below it on a phone.
