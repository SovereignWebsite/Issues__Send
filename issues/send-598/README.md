# 598: Portuguese sent list changes a file name and leaves the Share again status in English

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-581](../send-581/README.md) / **send-598**<br>
> **[Comment on issue #598](https://github.com/SovereignWebsite/Issues__Send/issues/598)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-598/)
<!-- /nav -->

Part of [send-581](../send-581/) and [send-487](../send-487/). Found while reviewing [send-597](../send-597/) on 27 December 2026. Local Chromium simulation of [v0.2.29 at 948b06e](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/948b06e0240e94fc1de3aeef9b17fb2bd227815e). Tested at 320, 390 and 1280 CSS pixels with made-up entries.

## Reproduce

1. In a local sent-list test, give an eligible entry the file name `Open` without an extension. Include two entries called `Maré.txt` so the search box is available.
2. Open `/pt/sent/`. The heading reads **Abrir**. Searching for that displayed name returns zero rows. Searching for **Open** returns one. The button’s accessible name still contains **Open**.
3. Clear the search and choose **Partilhar outra vez**. The surrounding controls are in Portuguese but the ready message reads “Ready. This picture opens the file.”

## Proposed change

Keep the [file heading](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/948b06e0240e94fc1de3aeef9b17fb2bd227815e/website/assets/app/sent.js#L97) out of translation with `translate="no"`. Keep the action labels translated. Move the picture feedback used by both Keys and Sent into a small shared language file loaded by [both pages](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/948b06e0240e94fc1de3aeef9b17fb2bd227815e/website/lang/pages.json#L6-L7).

## Completion checks

- Check the literal heading, search result, accessible button name and confirmation for a file named Open. Repeat after filtering.
- Check that both Portuguese pages say “Pronto. Esta imagem abre o ficheiro.” and the English pages retain their original message.
- Keep both numbered copies of Maré.txt distinct when searching for mare.

A local trial of the heading and shared words restored the displayed name and Portuguese ready message at all three widths. No live transfer.
