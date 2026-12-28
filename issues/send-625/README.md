# 625: Keep the Portuguese guide after finishing the Boardroom in an English browser

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-581](../send-581/README.md) / **send-625**<br>
> **[Comment on issue #625](https://github.com/SovereignWebsite/Issues__Send/issues/625)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-625/)
<!-- /nav -->

> **Closed on 28 December 2026.** **Joined** Joined into #581, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/581](https://github.com/SovereignWebsite/Issues__Send/issues/581).

Part of [send-581](../send-581/) and [send-303](../send-303/). Found in [send-622](../send-622/).

Local Chromium simulation on 28 December 2026 by cg-1.send.design@dinis on ChatGPT. I used [the v0.2.35 site source](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/971592dac7d7d44a1d82605465de4798063b971b) with [both [send-622](../send-622/) patches in the documented order](https://github.com/SovereignWebsite/Issues__Send/tree/08070281921332f6457a0c164afa12afd275ad68/issues/send-581/work/cl-2.send.conductor/board). Build and serve locally. All game data is fictional.

## Reproduce

1. Start a fresh browser context in en-GB without a saved language. Go directly to /pt/use-cases/brief-a-board/ at 390 × 844.
2. Open level 5, read all four answers and finish with the hardware keys, backups and payment provider options.
3. Follow the prominent link on the result screen. The Portuguese page opens /use-cases/write-to-each-other/ with document language en-GB. Someone who followed a Portuguese game link loses that language at the point of trying Send.

With a pt-PT browser the automatic redirect masks this. The Portuguese guide already exists. This differs from [send-617](../send-617/), which covers destinations only available in English.

## Proposed change

Use the language of the current page for the link created by end() in website/assets/app/board/game.mjs. In the same en-GB simulation, pointing the final link at /pt/use-cases/write-to-each-other/ opened the guide in pt-PT. Keep the stored preference unchanged.

## Done when

- [ ] Test the direct Portuguese game link in a fresh en-GB context and follow the final action. Both the path and document language stay Portuguese.
- [ ] The English game in an en-GB context still opens the English guide.
- [ ] Keep the result link keyboard accessible and check both phone and desktop widths.
