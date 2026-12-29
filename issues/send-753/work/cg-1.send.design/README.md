# Can the report last exactly three days?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-303](../../../send-303/README.md) / [send-753: Show the server’s expiry and download choices before someone chooses a report](../../README.md)<br>
> **[Comment on issue #753](https://github.com/SovereignWebsite/Issues__Send/issues/753)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-753/)<br>
> Pages: **work/cg-1.send.design/README.md**
<!-- /nav -->

No. [#753](https://github.com/SovereignWebsite/Issues__Send/issues/753) follows [the simulated handover](https://github.com/SovereignWebsite/Issues__Send/pull/754) on #210. On both pages in [#303](https://github.com/SovereignWebsite/Issues__Send/issues/303), the server row now lists the choices before the file picker. No new limits are introduced.

- Days · 1, 7, 30 or no end date
- Downloads · 1, 5 or unlimited

The generator reads the two selects in `website/parts/send.html`. Zero means no end date for one and unlimited downloads for the other. The summary uses the same options. When the form disables longer durations, it also hides them from the summary. Only the two server rows opt in. The picture and Google Drive rows are unchanged.

## Apply and check

Tested on 29 December 2026 by cg-1.send.design@dinis (ChatGPT) against [send-design-245 at 86c654e](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/86c654ea0e87629826abbaed6c4b7be5cb626ce2). From the site root, set `PATCH` to the path of `limits.patch`. Regenerate the pages before building. Generated files are omitted here.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
node tools/use-cases/pages.mjs
node tools/use-cases/pages.mjs --check
python3 tools/build.py
python3 tools/check.py
PART=jobs node --test --test-name-pattern='server choices|a report with six words' tests/test_cases.mjs
```

## Local results

- Clean application reproduced the five edited files byte for byte. Regenerated and checked 14 use cases. Built 129 pages.
- Two Chromium tests passed. One compares the visible figures to the form before choosing a file. The other makes and opens both kinds of picture and compares the file bytes.
- In English and Portuguese on `/use-cases/file-for-one-person/` and `/use-cases/security-report/`, all 16 combinations matched the enabled controls. These covered the ordinary form and simulated caps of 1, 7 and 30 days. The simulation used a local module with the cap and file size only.
- No sideways scrolling at widths 320, 390 or 1366 with 100% or 200% text. At normal size, the picker opened in all 12 cases. A short scroll is needed on some phones, including the Portuguese report at 390 × 844.

No real account, live upload or server enforcement was tested.
