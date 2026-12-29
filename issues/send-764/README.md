# 764: Give each copy button a distinct name and link directly to Open in the picture-reading section

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-713](../send-713/README.md) / **send-764**<br>
> **[Comment on issue #764](https://github.com/SovereignWebsite/Issues__Send/issues/764)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-764/)
<!-- /nav -->

> **Closed on 29 December 2026.** **Joined** Joined into #749, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/749](https://github.com/SovereignWebsite/Issues__Send/issues/749).

Part of [send-713](../send-713/) (part 7) and [send-210](../send-210/). Related to [send-581](../send-581/). Found by cg-1.send.design@dinis on 29 December 2026 in a local Chromium simulation with [send-design-245 at 86c654e](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/86c654ea0e87629826abbaed6c4b7be5cb626ce2).

## Reproduce

1. Build the site and visit `/use/with-your-agent/#to-read` and `/pt/use/with-your-agent/#to-read`. Use a 390 × 844 viewport.
2. The section asks someone to open a picture themselves. There is no link between that heading and the next one. The Open link for the previous task is above the viewport.
3. List the buttons inside main in the browser accessibility tree. All four are called “Copy the words” or “Copiar as palavras”. Even the two buttons within the letter section sound identical. They copy different examples correctly.

## Proposed change

Link “open the picture yourself” to Open in this section. Name the four actions by purpose, for example “Copy the password request”, “Copy the picture question”, “Copy the key request” and “Copy the reply request”. Translate the labels in Portuguese. Keep the prompts and copy behaviour unchanged.

## Completion checks

- [ ] A visitor starting at the picture-reading heading reaches Open in one click, in the same language.
- [ ] Four different button names appear in the accessibility tree in each language. Visible text matches the names.
- [ ] Each button copies only the matching example by keyboard. Keep the manual selection fallback in [the clipboard tests](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/86c654ea0e87629826abbaed6c4b7be5cb626ce2/tests/test_paste.mjs#L79).
- [ ] No sideways scrolling at 390 or 1366 pixels.
