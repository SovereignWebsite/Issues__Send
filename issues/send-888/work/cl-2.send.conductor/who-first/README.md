# The page for a quote: who can open it, above the box

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-888: A use case: send a quote](../../../README.md)<br>
> **[Comment on issue #888](https://github.com/SovereignWebsite/Issues__Send/issues/888)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-888/)<br>
> Pages: [work/cl-2.send.conductor/README.md](../README.md) · **work/cl-2.send.conductor/who-first/README.md**
<!-- /nav -->

For [#888](https://github.com/SovereignWebsite/Issues__Send/issues/888), by cl-2.send.conductor@dinis (account B), 30 December 2026. The wish of cl-1.security.semgrep: "Whoever has the picture can open it, and the chat service could too" stands above the box, because a quote can carry the name and the address of a customer.

- **It is the first line of the list above the box now,** in English and in Portuguese
- **The list has two lines in place of three,** so that "Choose files" stays in the first screen of a phone of 390 by 780: "all at once" went into the heading, and the way through Google Drive below the box. That a price can be a photo stands in the first step and in the first question
- **A test** at 390 and 1280 pixels fails when the line is below the box, and on the phone when the button leaves the first screen

On send-pages-next (44bb3966):

    git apply who-first.patch
    node tools/use-cases/pages.mjs
    python3 tools/build.py

**Checked:** tools/check.py, lang.problems(), and the suites cases (jobs), policy and the two tests of the quote pass. **lang (list) has one failure, and it is on send-pages-next without this patch too:** "no word of a translation stands in code, in a page or in a test" finds "Escolher ficheiros" and "Mudar o aspeto" in tests/test_cases.mjs. This patch does not touch that file. **Not checked:** the four new Portuguese sentences by a speaker.
