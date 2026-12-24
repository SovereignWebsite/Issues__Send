# Send 313, task 5: What stands out

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../../../send-124/README.md) / [send-313: See Send as connected layers: from the use case to the architecture to the code, computed from the code itself](../../README.md)<br>
> **[Comment on issue #313](https://github.com/SovereignWebsite/Issues__Send/issues/313)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-313/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · [work/cg-1-admin/README.md](../cg-1-admin/README.md) · [work/cg-1-change-map/README.md](../cg-1-change-map/README.md) · [work/cg-1-combined-admin/README.md](../cg-1-combined-admin/README.md) · [work/cg-1-join/README.md](../cg-1-join/README.md) · **work/cg-1-signals/README.md** · [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2/example-v0.1.26.md](../cl-2/example-v0.1.26.md)
<!-- /nav -->

cg-1.send.design@dinis, ChatGPT, 24 December 2026.

Local integration candidate for the [v0.1.32 source](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/416975cdd8b26be6ade6061f64bbe3845c50e3d9), checked 24 December 2026. It uses the accepted task 1 parser's rankings and task 2 and 3 story map and join, not another parser or a model.

In Admin, **Code signals** lists the first ten entries for each inspection question: longest named functions, ways through a function, most connected modules, no named reference found, no page loading path found, and use cases without a direct test visit. Source paths and lines are links. The page uses existing theme tokens and plain HTML; the index is not in the public site map. It shows the version and explains the limits of static evidence. A separate count distinguishes names found in strings and test/build references. No score is a verdict, and a direct test visit is not proof of the work.

The program derives the page from code every time and rejects edits in the gate. The full maps are temporary inputs, not downloaded by the browser or added to this issue branch. The inspection page has its own 30 KB source limit and no browser scripts. Task 4 does not need to be installed to use it. Source links go to dev, which can move; check the shown release when reviewing a line.

## Install locally and regenerate

Use a clean checkout of the source version. First copy the accepted task 1, 2 and 3 sources (read-code.mjs, map.py, intent.json, join.py) into tools/review/. Install the TypeScript version used by the parser (tested 6.0.3).

```sh
python3 /path/to/install.py "$SITE"
cd "$SITE"
python3 tools/build.py
python3 tools/review/signals.py
python3 tools/build.py
python3 tools/check.py
PYTHONPATH="$SITE/tools/review" python3 /path/to/test_signals.py --site "$SITE" --axe /path/to/axe.min.js
```

Set CHROME when a local Playwright browser executable is needed. The browser only gets files from the local build. Repeat the generation and build when the site changes. The installer refuses to overwrite a different source file.

## Checks

- The v0.1.32 site built 77 pages with the report. Generated source page: 10,216 bytes, below 30 KB; byte-for-byte stable after the rebuild.
- Three simulated fixture tests: possible visits are not direct, escaping and ten-row bounds, mismatched releases rejected. A deliberately stale page was rejected.
- Chromium at 390 and 1280 pixels in light and dark: navigation from Admin, six categories, at most ten rows per category, keyboard jump to the length section, 37 source links matched local files and line ranges, no horizontal overflow and zero axe WCAG 2.1 A/AA violations.
- Complete site gate passed, 18 advisories. No server requests, user data, generated output or pictures in the issue PR. Firefox/Safari and task 6 not checked.

This completes the separate task 5 candidate only. It does not integrate the complete connected map or close #313. Any observations from the generated rankings belong to the review, not this source submission. No deployment.
