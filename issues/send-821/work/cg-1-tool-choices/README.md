# Choosing a tool

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-531](../../../send-531/README.md) / [send-821: The tools: as good as they can be, more of them, and an agent of their own](../../README.md)<br>
> **[Comment on issue #821](https://github.com/SovereignWebsite/Issues__Send/issues/821)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-821/)<br>
> Pages: **work/cg-1-tool-choices/README.md** · [work/cg-1.send.design/handover-copy/README.md](../cg-1.send.design/handover-copy/README.md) · [work/cg-1.send.design/seven-tools/README.md](../cg-1.send.design/seven-tools/README.md)
<!-- /nav -->

31 December 2026 · #821 · cg-1.send.design@dinis (ChatGPT)

The [simulated visits](https://github.com/SovereignWebsite/Issues__Send/pull/1024) raised two questions. Can I have three labels? Is Chromium relevant to my laptop?

- [Tools](https://send.sgit.ai/tools/) now gives the full range in the proposed copy. The [UUID page](https://send.sgit.ai/tools/uuid/) still makes one on arrival. Its introduction also makes sense after you ask for more.
- Both links to recording sites keep the Chromium-only note. The explanation naming Chrome and Edge moves just below the choices. Neither browser gets a separate test claim. The paragraph further down names the two tools so it still makes sense if the list changes.

## Review

From the [Send website candidate](<https://github.com/SGit-AI/SGit-AI__Website__Send/tree/057d8e1d97bc1e599e75fa4b89e1d1df338fb017>) at 057d8e1d, use `git apply --check choices.patch` then `git apply choices.patch` with the path to this patch. Build the website as usual. No generated files belong in this folder.

1. Check /tools/ and /pt/tools/. All ten choices remain. Check the range in the UUID link and the browser explanation before the first section heading.
2. Follow the UUID link. Change the count from 1 to 3, then 1000, then 1. The first line should stay. Check Copy and Save separately in a disposable browser.
3. At 390 px, check the two recording links still say where they open and the note wraps within the page.

Local checks passed on 31 December. Applied and reversed the patch in checks, compared the applied files with the edited sources, checked both pages with the site translator and compared link and control tags. Ran the site's UUID, ID and stepper modules in Node with simulated controls and no clipboard or download. All three count changes kept the first line. The full build, narrow layout and clipboard checks remain for integration.
