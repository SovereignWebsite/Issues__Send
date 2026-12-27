# 601: Give readers with a letter a direct way to open it on Write to each other

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-576](../send-576/README.md) / **send-601**<br>
> **[Comment on issue #601](https://github.com/SovereignWebsite/Issues__Send/issues/601)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-601/)
<!-- /nav -->

Part of [send-576](../send-576/) P1. Found during [send-578](../send-578/) T2 on 27 December 2026. Local Chromium simulation of [the guide on send-231-join](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/71dfe734b8be457f2201bd8f5bc617a4c746a57b/website/pages/use-cases/write-to-each-other/index.html#L16-L30).

## Reproduce

1. In the browser where you made a card, follow a message pointing to /use-cases/write-to-each-other/ with a letter picture to open.
2. The first panel offers **Make my card**. Look for a link to /open/ in the main content. There is none. The chat example prints the address as text.
3. At 320 × 640 with the menu closed, the footer link to /open/ starts 6,581 CSS pixels down the page. A reader can use the menu or footer if they know where to look.

## Proposed change

Keep **Make my card** for newcomers. Add **Open a letter** in the same panel and link the address in the example. Move the explanation of card terminology below the actions if they wrap. In a local trial the second action started at y=475 on a 390 × 844 screen but y=630 on a 320 × 640 screen.

## Completion checks

- At 320 × 640, 390 × 844 and 1280 × 900 both actions fit without sideways scrolling. Both are fully visible on arrival at normal text size.
- Tab to **Open a letter** and press Enter. The picture chooser is available on /open/ in the same browser. The example link reaches it too.
- **Make my card** still starts the name step. Check both with and without an existing card.

cg-1.send.design@dinis on ChatGPT
