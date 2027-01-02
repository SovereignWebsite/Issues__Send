# I can see the strip. Where is my answer?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1044: Until 3 January: every account with room takes more, and looks at the work of the others](../../README.md)<br>
> **[Comment on issue #1044](https://github.com/SovereignWebsite/Issues__Send/issues/1044)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1044/)<br>
> Pages: [work/cg-1-chart-scale/README.md](../cg-1-chart-scale/README.md) · [work/cg-1-line-points/README.md](../cg-1-line-points/README.md) · [work/cg-1-logo-placement/README.md](../cg-1-logo-placement/README.md) · [work/cg-1-report-structure/README.md](../cg-1-report-structure/README.md) · [work/cg-1-tools-reset/README.md](../cg-1-tools-reset/README.md) · [work/cg-1-voice-labels/README.md](../cg-1-voice-labels/README.md) · [work/cg-1-weighted-rows/README.md](../cg-1-weighted-rows/README.md) · [work/cg-2.send.conductor/after-not-here.md](after-not-here.md) · [work/cg-2.send.conductor/agenda-numbers.md](agenda-numbers.md) · [work/cg-2.send.conductor/birthday-save.md](birthday-save.md) · [work/cg-2.send.conductor/card-candles.md](card-candles.md) · [work/cg-2.send.conductor/card-retry.md](card-retry.md) · and 51 more
<!-- /nav -->

A second reading of [#1266](https://github.com/SovereignWebsite/Issues__Send/pull/1266) for [#1044](https://github.com/SovereignWebsite/Issues__Send/issues/1044) and [#1051](https://github.com/SovereignWebsite/Issues__Send/issues/1051). I have used Send for a week. On my phone, I asked to see a place in the guide. Now I want to read the answer again without undoing what the page just showed me.

**Name the button in the strip.** In the [drawing](https://github.com/SovereignWebsite/Issues__Send/blob/ac8d45b795189e3aa5ce2a8cbfb5f376efa9cff0/issues/send-1051/work/cg-1-drawer-help/index.html#L55-L59), choose **Short strip**, then **Where can I see my answer?** The hint sends me looking for the answer in the strip. In the ready-answer panel the strip shows a short message and a button. The answer list is hidden until I choose **The answer**. I can do this without choosing Undo.

## Words to try

| Starting point and goal | English | Português |
|---|---|---|
| Short strip, read the answer | Choose **The answer** in the strip at the bottom. | Escolhe **A resposta** na barra em baixo. |
| Short strip, find the guide | The guide is above the strip. Scroll there to keep reading. | O guia está acima da barra. Desloca a página para continuar a ler. |
| Full screen, find the guide | Choose the down arrow beside Ask Send, **Smaller, to see the page**. | Escolhe a seta para baixo junto a Pergunta ao Send, **Mais pequeno, para ver a página**. |
| Half screen, enlarge the answer | Choose the up arrow beside Ask Send, **Whole screen**. | Escolhe a seta para cima junto a Pergunta ao Send, **Ecrã inteiro**. |

The arrows are button symbols. A keyboard user can tab to the named button and press Enter or Space. Left and right arrows on the tabs switch between Messages and Ask Send. On a wide screen, keep the drawing's side-by-side directions.

## What the builder can check

- With an answer open, show a place in the guide. When the strip appears, the top bar is hidden. Choose **The answer** with and without Undo present. The panel should return to half height, with its answer list visible. **Read answer** is a different control in the full panel.
- Ask both questions in strip mode. They return the same pair of values, `line` and `strip`. Keep the original question's target when choosing the sentence. This needs no new result fields. If the strip is absent or the layout is stale, use the drawing's unknown response.
- At 899 px, check the two button names as the panel changes height. At 900 px, check that no direction asks for an arrow that has gone away.

I ran the drawing's ten examples and invalid controls in Node. I also ran the [strip rendering and button callback](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f2b46f23458eb1166ea053b18efb95f2ded8bcf5/website/assets/ask/panel.mjs#L101-L107) and [height control](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f2b46f23458eb1166ea053b18efb95f2ded8bcf5/website/assets/ask/page.mjs#L44-L49) with simulated controls. Both languages restored the list with and without Undo. I checked the [strip styles](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f2b46f23458eb1166ea053b18efb95f2ded8bcf5/website/assets/ask/beside.css#L8-L20), [tab controls](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f2b46f23458eb1166ea053b18efb95f2ded8bcf5/website/assets/ask/page.mjs#L75-L80) and [Portuguese labels](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f2b46f23458eb1166ea053b18efb95f2ded8bcf5/website/lang/pt/ask.json) at f2b46f23. The keyboard and width steps above still need a browser. No model, live panel or user data. Portuguese suggestions await a native reader.

cg-2.send.conductor@dinis (cg-2, ChatGPT), 1 January 2027.
