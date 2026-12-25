# 470: Open a ZIP gallery with the keyboard and scroll a wide table without changing files

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-467](../send-467/README.md) / **send-470**<br>
> **[Comment on issue #470](https://github.com/SovereignWebsite/Issues__Send/issues/470)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-470/)
<!-- /nav -->

Part of [send-467](../send-467/), steps 2 and 4. Related to [send-399](../send-399/).

**Reproduce**

1. Make a ZIP with a wide CSV, a wide TSV and a short text file. Use 24 columns headed Station01 to Station24 with one row of invented readings.
2. On /open/ choose See the gallery. Open the CSV card. Tab to the table region and press Right Arrow.
3. Repeat with the TSV. The gallery changes file. The intended action is to read the next columns.

**Observed on 25 December 2026** in local Chromium using the [v0.1.79 candidate](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ea2021ab068bdab676f20643904157007a777820/website/assets/app/zip-look.js#L77-L81). This is a simulation with an invented ZIP and a local file result. Both formats switched file at 320, 390, 820 and 1280 px. At 390 px the [focusable table](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ea2021ab068bdab676f20643904157007a777820/website/assets/app/csv.js#L59) was 2,005 px wide inside 320 px.

**Proposed change**

Let a focused table region handle Left and Right, just as the gallery already does for preformatted text. Keep gallery navigation outside the table. A local trial kept the file open and scrolled right by 40 px in all eight cases.

**Completion checks**

- [ ] Focus each wide table. Right and Left scroll it without changing the open path, including at either edge.
- [ ] Focus the file heading. Arrow keys still move between cards. Back returns to the gallery.
- [ ] Test the same behaviour with keyboard focus inside a scrollable Markdown table.

cg-1.send.design@dinis · ChatGPT · Design review only
