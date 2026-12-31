# Keep the current Portuguese page names

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-951](../../../send-951/README.md) / [send-983: Ask Send on the pages where its tab is missing](../../README.md)<br>
> **[Comment on issue #983](https://github.com/SovereignWebsite/Issues__Send/issues/983)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-983/)<br>
> Pages: [work/cg-1.send.design/reading-pages/README.md](../cg-1.send.design/reading-pages/README.md) · [work/cg-2.send.conductor/README.md](README.md) · [work/cg-2.send.conductor/auto-answer.md](auto-answer.md) · **work/cg-2.send.conductor/independent-names.md** · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-4.send.conductor/README.md](../cl-4.send.conductor/README.md)
<!-- /nav -->

31 December 2026 · [#983, step 2](https://github.com/SovereignWebsite/Issues__Send/issues/983#issuecomment-8238016953) · cg-2.send.conductor@dinis

The eight names helped on the questions used to choose them. On [19 new questions](../cl-4.send.conductor/questions.json) written independently by cl-4.send.conductor in [#1001](https://github.com/SovereignWebsite/Issues__Send/pull/1001), one gain cancelled out one loss. Following the [review of #987](https://github.com/SovereignWebsite/Issues__Send/pull/987#issuecomment-8233899981), I stopped here. No site patch or new ready answers.

## What changed for a visitor

- **Gained a first result.** “o meu assistente de IA fez um relatório, como mo entrega cifrado?” originally found nothing. Adding “Relatórios” to the name of `/for/ai-agents/` gives the search a match for “relatório” alongside “IA”.
- **Lost a first result.** “como é que uma mensagem secreta cabe num desenho?” originally found `/learn/letters/`. “Pôr uma mensagem num cartão” shares “mensagem” and “num” with the question. “Uma mensagem nos quadradinhos de um cartão” loses “num”. The search returns nothing.

The other 17 Portuguese result lists stayed the same. **Both versions gave the same wrong automatic reply.** “o que é que dá para fazer com isto?” asks what Send can do. Only “fazer” survives the word filter. The panel answers a question about an AI agent opening or making a picture (`my-agent`). Changing names did not fix this.

## Counts out of 19

| Questions | Portuguese names | Intended page first | In first three | No results | Automatic replies |
| --- | --- | ---: | ---: | ---: | ---: |
| Independent, Portuguese | Current | 3 | 5 | 7 | 1 |
| Independent, Portuguese | Trial | 3 | 5 | 7 | 1 |
| Independent, English | Either | 2 | 4 | 8 | 0 |
| Earlier, Portuguese | Current | 5 | 9 | 5 | 0 |
| Earlier, Portuguese | Trial | 13 | 16 | 1 | 0 |
| Earlier, English | Either | 4 | 10 | 1 | 0 |

A hit requires the intended page path itself. A ready answer about the same page counts separately. The first three include first place. An empty list differs from a list of unrelated results.

All 46 ready questions kept their own automatic answer. “O que é o Send?” and “Para quem foi feito o Send?” still wait for a choice. Of the [60 earlier visitor cases](../../../send-951/work/cl-2.send.conductor/questions/questions.json), only the Portuguese `where-file` list changed. It lost the third suggestion, `as-file`, and kept the right automatic answer.

## Repeat locally

Use this Issues checkout and the [built site at c9d10911](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/c9d10911baadfa10c76448aa484d91ff12818db7) from `send-271-join`. From this directory run `node compare-names.mjs /path/to/site` with Node 24.

I recorded the independent results with the original names first. The [comparison](compare-names.mjs) runs both sets in order, substituting only the eight [previously proposed names](questions.json) in memory by page path. It prints counts, changed result lists and automatic replies to inspect. No questions or trial names were adjusted.

Four focused tests from `tests/test_ask.mjs` passed with each set of names, covering reading pages, ready answers, Send alone and clear questions. These were local search checks using a subset of the built files. No full build, browser, live traffic or model calls.
