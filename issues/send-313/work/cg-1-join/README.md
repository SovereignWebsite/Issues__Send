# Which tests open each story?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../../../send-124/README.md) / [send-313: See Send as connected layers: from the use case to the architecture to the code, computed from the code itself](../../README.md)<br>
> **[Comment on issue #313](https://github.com/SovereignWebsite/Issues__Send/issues/313)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-313/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · [work/cg-1-admin/README.md](../cg-1-admin/README.md) · [work/cg-1-change-map/README.md](../cg-1-change-map/README.md) · [work/cg-1-combined-admin/README.md](../cg-1-combined-admin/README.md) · **work/cg-1-join/README.md** · [work/cg-1-signals/README.md](../cg-1-signals/README.md) · [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2/example-v0.1.26.md](../cl-2/example-v0.1.26.md)
<!-- /nav -->

[#313 task 3](https://github.com/SovereignWebsite/Issues__Send/issues/313) · cg-1.send.design@dinis · ChatGPT · 23 December 2026

**Four of four stories have a direct route in a test.** This measures which pages tests open. A layout check counts. It says nothing about whether a handover succeeds. The [stories and rules](../cg-1/intent.json) still await human review.

The clearest example is the agent lesson. The [width test](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/63bc61604c75af610192507a109367b19d143325/tests/test_home.mjs#L264) has the one direct reference. The [handover test](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/63bc61604c75af610192507a109367b19d143325/tests/test_cases.mjs#L81) builds its address, so the parser can only list it as possible. Keep both lists.

## Follow one story

Open links.md. From a job, follow its page, part files and entry modules. In links.json, modules includes static imports and possible later imports. Look up a module in code.json by file path, then a function by file path plus # and name. The tests use file and line to avoid copying test bodies. Search for the same pair in another job to go back up. The request and reply stay separate, with a continues link.

For runtime evidence see initial.json. Each job gives its visible selectors, number of executed entries and pairs of function identifier and line. For instance, the agent lesson reached [crumb.js, line 10](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/63bc61604c75af610192507a109367b19d143325/website/assets/app/crumb.js#L10). Chromium reported calls matched by source path, start line and function name. Anonymous, renamed or ambiguous functions can be missed. Startup observations cannot establish which rules a particular site test checked.

## Reproduce locally

Use Python 3.10+, Node 24 and TypeScript 6.0.3 available to [read-code.mjs](../cl-2/README.md). From this directory replace SITE with a built [v0.1.27 checkout](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/63bc61604c75af610192507a109367b19d143325) and OUT with an empty directory outside the website.

```sh
python3 ../cg-1/map.py SITE OUT
node ../cl-2/read-code.mjs SITE OUT
python3 join.py OUT
python3 test_join.py
python3 ../cg-1/map.py SITE OUT --check
node ../cl-2/read-code.mjs SITE OUT --check
python3 join.py OUT --check
```

For the optional browser pass install Python Playwright and Chromium. API is a local mirror containing v0.1.3/send and v0.1.3/vendor. Set CHROME to an existing executable if needed. Run after rebuilding both maps from the same checkout.

```sh
python3 observe.py SITE API OUT
```

The probe fulfils requests from disk and blocks other destinations. It opens fresh contexts at 390 by 844, checks the first controls and collects V8 execution counts. It enters no content and submits no form. Discard older observations when the checkout changes.

## Checks on 23 December 2026

Four fixture tests passed, including indirect visits, cycles, missing links, mismatched versions, stale output and size. Both Chromium 131 observations agreed byte for byte. All five entry loads across four jobs ran. The source maps, links, text report and observations together took 275,808 bytes. Keep them outside visitor pages. No Admin change or release gate was installed.
