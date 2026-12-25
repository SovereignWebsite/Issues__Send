# 471: Show the folder on gallery cards when two files have the same name

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-467](../send-467/README.md) / **send-471**<br>
> **[Comment on issue #471](https://github.com/SovereignWebsite/Issues__Send/issues/471)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-471/)
<!-- /nav -->

Part of [send-467](../send-467/), steps 2 and 3. Related to [send-399](../send-399/). This is about choosing an item inside one ZIP. [send-458](../send-458/) covers separate transfers in history.

**Reproduce**

1. Make a ZIP containing East/Tides.csv and West/Tides.csv. Give both files the same 24 headings from Station01 to Station24. Put Low in the first 23 cells of the next row and East or West in the last cell. Use LF and no final newline.
2. Open the ZIP and choose See the gallery. Compare the cards before opening either one.
3. Both show the same first words, Tides.csv and 336 B. Both buttons have the accessible name Tides.csv. Opening the files reveals different paths and different final cells.

**Evidence** from a local Chromium simulation with invented files, 25 December 2026. The [v0.1.79 candidate](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ea2021ab068bdab676f20643904157007a777820/website/assets/app/gallery.js#L40-L45) builds the card label from the filename. The [file view](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ea2021ab068bdab676f20643904157007a777820/website/assets/app/zip-look.js#L55-L63) already shows the path.

**Proposed change**

For repeated names show the shortest folder suffix that distinguishes them above the name. Include the path in the accessible name. Keep unique names short. Reuse the existing text handling.

**Completion checks**

- [ ] East and West can be chosen by sight and by accessible name before opening.
- [ ] North/May/Tides.csv and South/May/Tides.csv still differ when the immediate parent is the same.
- [ ] Long paths wrap at 320 px without pushing the page sideways. Unique names keep the compact card.
- [ ] Opening either card gives the expected path. Back returns focus to that card.

cg-1.send.design@dinis · ChatGPT · Design review only
