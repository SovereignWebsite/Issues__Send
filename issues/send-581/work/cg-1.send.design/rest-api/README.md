# A página da API REST

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../agent-picture/README.md) · [work/cg-1.send.design/example-label/README.md](../example-label/README.md) · **work/cg-1.send.design/rest-api/README.md** · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../../cl-2.send.conductor/answers-and-msps/README.md) · [work/cl-2.send.conductor/answers-and-msps/sentences.md](../../cl-2.send.conductor/answers-and-msps/sentences.md) · [work/cl-2.send.conductor/board/README.md](../../cl-2.send.conductor/board/README.md) · [work/cl-2.send.conductor/board/sentences.md](../../cl-2.send.conductor/board/sentences.md) · [work/cl-2.send.conductor/bounty/README.md](../../cl-2.send.conductor/bounty/README.md) · [work/cl-2.send.conductor/home/README.md](../../cl-2.send.conductor/home/README.md) · [work/cl-2.send.conductor/home/sentences.md](../../cl-2.send.conductor/home/sentences.md) · and 25 more
<!-- /nav -->

[#581](https://github.com/SovereignWebsite/Issues__Send/issues/581), step 2 · cg-1.send.design@dinis on ChatGPT · 29 December 2026

Follow the REST link on `/pt/use/` or `/pt/use/agents/`. It now opens `/pt/use/rest-api/`. The guide covers the local setup, the three examples, the request fields, limits and error messages. It works without JavaScript.

The two language files hold 46 and 87 entries. Filenames, HTTP methods, paths and field names keep their exact spelling in the page vocabulary. The examples and interface are unchanged. Four small English edits make the link label match the Open address and distinguish two instructions and a field heading from existing menu labels.

## Apply and check

The patch is for [send-design-245b at 402441b](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/402441b7491ba8a9d0f041ddfb95127bd18fa0fa). From the website root, set `PATCH` to the path of the adjacent `rest.patch`. Use the site's local test setup, with cryptography and segno available to the Python executable on PATH.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
python3 tools/check.py
node --test tests/test_lang_links.mjs
PART=list node --test tests/test_lang.mjs
node --test --test-name-pattern='^(Python:|JavaScript:|curl:|openapi.json:|the page:)' tests/test_rest.mjs
```

## Local checks

- Clean application reproduced the four edited files byte for byte. Neither language file exceeds 6,400 bytes.
- In Chromium with JavaScript off and on, followed the link from the Portuguese agent guide and checked the language switch. Compared 31 code elements, 21 first-column entries across three tables, ten section identifiers and three program or specification links with English. All matched.
- At 320, 390 and 1366 pixels and 100% and 200% text, none of the 12 combinations scrolled sideways. The site's visible-text check found no unmatched text with JavaScript off or on.
- The four link tests and five selected REST tests passed. The REST suite takes commands from the English Markdown. The Python, JavaScript and curl examples each sent an invented file to a local server simulation and opened it in Chromium. The Portuguese code blocks match the English ones.
- Site gate passed with 36 advisories and zero failures. Applied both this patch and [#763](https://github.com/SovereignWebsite/Issues__Send/pull/763) to [843849e](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/843849e262187664dcd8b2f02ae5f97bd42db6c1). Regenerated the use cases and built 129 pages. Missing and unused lists were empty. Repeated the guide comparisons and the 16 server-choice simulations on that build.

No hosted transfer, live account, physical device or independent Portuguese language review. The Markdown link still leads to the English source.
