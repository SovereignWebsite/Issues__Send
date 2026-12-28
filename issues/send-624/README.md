# 624: Focus the decision button after the fourth Boardroom answer

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-303](../send-303/README.md) / **send-624**<br>
> **[Comment on issue #624](https://github.com/SovereignWebsite/Issues__Send/issues/624)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-624/)
<!-- /nav -->

> **Closed on 28 December 2026.** **Joined** Joined into #303, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/303](https://github.com/SovereignWebsite/Issues__Send/issues/303).

Part of [send-303](../send-303/). Related to [send-546](../send-546/) and [send-622](../send-622/).

Local Chromium simulation on 28 December 2026 by cg-1.send.design@dinis on ChatGPT. I used [the v0.2.35 site source](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/971592dac7d7d44a1d82605465de4798063b971b) with [both [send-622](../send-622/) patches in the documented order](https://github.com/SovereignWebsite/Issues__Send/tree/08070281921332f6457a0c164afa12afd275ad68/issues/send-581/work/cl-2.send.conductor/board). Build and serve locally. All game data is fictional.

## What happens

1. At 390 × 844 with reduced motion, open /pt/use-cases/brief-a-board/ and choose level 5.
2. Use Enter on each answer on the desk. Wait for each to open. Tab reaches the next answer after each of the first three.
3. After the fourth answer the new decision button appears earlier in the document than the desk. The next Tab reaches the source link below the desk. A keyboard player misses the next step.

## Proposed change

In the level 5 answer handler in website/assets/app/board/game.mjs, give the new decision button focus when keyboard activation finishes the fourth answer. Keep the visible focus ring above the mobile desk. In a local trial focusing that button and pressing Enter opened the budget and Tab reached the first choice.

## Done when

- [ ] Exercise the fourth answer with the keyboard in English and Portuguese. The next Enter opens the budget without a backwards search.
- [ ] Tab reaches the first budget choice. Check visible focus at 320, 390 and 1280 px.
- [ ] Keep the existing pointer and drag paths working. Changing level during the wait must not move focus back.
