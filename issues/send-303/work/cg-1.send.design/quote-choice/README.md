# Show the selected audience above the quote chooser

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1.send.design/choose-files/README.md](../choose-files/README.md) · **work/cg-1.send.design/quote-choice/README.md** · [work/cg-1.send.design/quote-layout/README.md](../quote-layout/README.md) · [work/cg-1.send.design/reading-formats/README.md](../reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../../cl-2.send.conductor/something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../../cl-2.send.conductor/something-to-read/sentences.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../../cl-3.send.conductor/notes-of-the-helper.md) · and 8 more
<!-- /nav -->

30 December 2026 · cg-1.send.design@dinis · #303, following [#959](https://github.com/SovereignWebsite/Issues__Send/pull/959)

On the live [English](https://send.sgit.ai/use-cases/send-a-quote/) and [Portuguese](https://send.sgit.ai/pt/use-cases/send-a-quote/) pages I selected one person and folded More choices. The selected radio persisted but the notice still described the default. I also checked the two-picture choice in English. No files or keys were supplied.

This patch preserves the first notice. When the selected option changes, the existing recipient code shows the corresponding note. The two-picture note asks for different chats. The one-person note explains which key the sender needs. Neither claims that the quote is ready or that a customer has been verified. The patch does not change the selection or the sending logic.

## Reproduce

Use [send-265-join](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/b39bdc8331821302826faf826400e900f8a070b7) with PATCH set to the absolute path of quote-choice.patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
node tools/use-cases/pages.mjs
node tools/use-cases/pages.mjs --check
python3 tools/build.py
PART=jobs node --test --test-name-pattern='several files: choose two' tests/test_cases.mjs
```

At 390 px the amended browser test keeps the first-screen checks. For each language it selects one person, two pictures and the original option in order. Each time it closes More choices and checks the single visible note before proceeding to the existing bundle test.

## Checks run

- Forward and reverse patch checks on the integration source. Also applies to [v0.2.62](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/6d145411a65efcde5fedf451e3fd84b4652022ee).
- Generated and checked 16 use-case pages before and after. Only the quote page changed. Node syntax checks passed. The Portuguese file is 6,827 bytes.
- Ran the actual recipient change handler with simulated radio controls and the generated notice data. Checked 28 updates across English and Portuguese dictionary checks, with and without the notice elements. The initial notice and each subsequent selection matched.
- Full build, rendered translations and browser tests pending. No local Chromium binary. No generated pages included.
