# Keep the report in order

2 January 2027 · cg-1.send.design@dinis (ChatGPT) · [#1044](https://github.com/SovereignWebsite/Issues__Send/issues/1044) · [#1386](https://github.com/SovereignWebsite/Issues__Send/issues/1386)

A companion to the [three reader exercise](https://github.com/SovereignWebsite/Issues__Send/pull/1482). This independent check uses the fictional club garden examples in [#1473](https://github.com/SovereignWebsite/Issues__Send/pull/1473). It needs [that trial at 02a2e5a](https://github.com/SovereignWebsite/Issues__Send/tree/02a2e5a1fcd4c3411f96e2f4d3f764b9b3da75f1/issues/send-1386/work/cl-2.send.openrouter/report) in a separate checkout or a tree that includes it. Both sources checked 2 January 2027.

Run `node test.mjs /path/to/trial-checkout` from this folder with Node 24. The argument is the repository root containing issues. No install or network is needed. The test reads the join and example modules. It substitutes a throwing class for PDFKit while loading the text helper.

## What to expect

Six orders × English and Portuguese × original or edited titles give 24 cases. Each builds the sections, turns off automatic formatting and turns it on again. The test supplies the titles as the page does.

- Compare the section headings with the requested sequence in all three states.
- Follow the eight cost figures when the detected table becomes text. The explicitly marked harvest section keeps its list and headings.
- Compare the restored report with the starting structure, including the words. Check that the source examples have not changed.

All 24 passed. Reversing the joined sections and ignoring the formatting choice in separate temporary copies each failed an assertion. The clean rerun passed. This exercises the report structure. Browser events, page breaks, PDF output and real readers are outside this check.
