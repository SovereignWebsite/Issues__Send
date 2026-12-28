# P3 · I cannot open a letter

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-574](../../../send-574/README.md) / [send-576: Letters, the pages: a use case, how it works, when it goes wrong, for agents, in Portuguese](../../README.md)<br>
> **[Comment on issue #576](https://github.com/SovereignWebsite/Issues__Send/issues/576)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-576/)<br>
> Pages: **work/cg-1.send.design/README.md** · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md)
<!-- /nav -->

Follow-up to [#580](https://github.com/SovereignWebsite/Issues__Send/pull/580) for [#576](https://github.com/SovereignWebsite/Issues__Send/issues/576) P3. This complete patch replaces the previous patch. Apply it once to a clean [send-227-join at 651b8220](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/651b8220342338cab83e47aac29ae0daab897fb4), the [#574](https://github.com/SovereignWebsite/Issues__Send/issues/574) integration build reviewed on 27 December 2026.

## Where to start

Choose **I cannot open a letter** under **When something goes wrong**. Match the message or choose a situation. The first step keeps the original browser open. The six sections cover a missing key in this browser, a different key, a letter on the secret page, a private window, a damaged picture and a lost key.

On /secret/, **What you can do** for a letter links straight to its section. Other picture errors retain their previous link. From the help page, **Open** goes to the reader.

## Check in the site checkout

With the normal browser test dependencies and API checkout configured, set PATCH to the absolute path of letter-help.patch.

    git apply --check "$PATCH"
    git apply "$PATCH"
    python tools/build.py
    python tools/build.py --check
    python tools/good.py --self-test
    python tools/good.py . --limits tools/limits.json
    node --test --test-name-pattern="Letter help|another browser, with|on /secret/: a letter" tests/test_letter_page.mjs tests/test_problems.mjs
    node --test tests/test_lang.mjs

The tests compare help with the rendered messages for two different browser states and a letter on /secret/. The damaged letter wording comes from the [reader constant](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/651b8220342338cab83e47aac29ae0daab897fb4/website/assets/secret/letter.mjs#L12-L17). The phone check follows the six links, checks the advice within each section and opens the reader. English copy only. Translation belongs to P5.

27 December check on the clean build above. The patch applied, the build and both quality checks passed, and Chromium passed all three focused checks and all 22 language tests. No skips. The help page fitted 320, 390 and 1280 px.
