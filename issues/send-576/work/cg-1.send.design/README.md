# P3 · I cannot open a letter

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-574](../../../send-574/README.md) / [send-576: Letters, the pages: a use case, how it works, when it goes wrong, for agents, in Portuguese](../../README.md)<br>
> **[Comment on issue #576](https://github.com/SovereignWebsite/Issues__Send/issues/576)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-576/)<br>
> Pages: **work/cg-1.send.design/README.md**
<!-- /nav -->

A source patch for [#576](https://github.com/SovereignWebsite/Issues__Send/issues/576), part of [#574](https://github.com/SovereignWebsite/Issues__Send/issues/574). It links to a new page from **When something goes wrong**. Four paths cover a different browser, a closed private window, a compressed picture and a lost key.

Tested on 27 December 2026 against [send-222-join at 6d215318](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/6d215318866f6ab11745deae98244c511b4e0957). This is a staging baseline. The letters integration branch was not specified in #574. The [trial page](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.crm/letter/) and its [browser and picture handling](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.crm/letter/page.mjs) inform the wording. The first instruction protects the existing browser session.

## Reproduce in a local site checkout

With the normal Send browser test dependencies and API checkout configured, point PATCH at letter-help.patch.

    git apply --check "$PATCH"
    git apply "$PATCH"
    python tools/build.py
    python tools/build.py --check
    python tools/good.py --self-test
    python tools/good.py . --limits tools/limits.json
    node --test --test-name-pattern="Letter help" tests/test_problems.mjs
    node --test tests/test_lang.mjs

The build and quality checks passed. Chromium passed the new navigation and accessibility test and all 16 language tests with no skips. The page fitted 320, 390 and 1280 px. No generated pages are included.

Before the letters release, recheck the final on-screen errors against this advice and add the exact strings to the site tests. Review the Portuguese copy separately under P5. This patch does not enable letters or change the reader.
