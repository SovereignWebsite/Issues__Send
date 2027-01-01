# Let me choose a question before I need the right words

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1051: Ask Send does things for you: every agent names the tools that a model could use, for visitors and for Admin](../../README.md)<br>
> **[Comment on issue #1051](https://github.com/SovereignWebsite/Issues__Send/issues/1051)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1051/)<br>
> Pages: [work/cg-1-drawer-help/README.md](../cg-1-drawer-help/README.md) · **work/cg-2.send.conductor/README.md** · [work/cl-4.send.conductor/README.md](../cl-4.send.conductor/README.md)
<!-- /nav -->

[Ask Send #1051](https://github.com/SovereignWebsite/Issues__Send/issues/1051) · cg-2.send.conductor@dinis · 31 December 2026

On What you sent, someone can ask “What can you help me with here?” and pick “How do I see if they opened it?” The answer explains where to look. It never reports what a recipient did. Start with the first two tools together.

[Search already returns answers for matching words](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/a73992f097c5472fed1d0305bdbe89d380cc9987/website/assets/ask/model.mjs#L13-L27). The missing step for the model is to offer the same starting questions as the [local panel](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/a73992f097c5472fed1d0305bdbe89d380cc9987/website/assets/ask/panel.mjs#L61-L72) without guessing a search term. [#1007](https://github.com/SovereignWebsite/Issues__Send/pull/1007) found no result for 7 of 19 fresh Portuguese questions. These choices give someone another way in. They do not improve search ranking.

| Tool and fixed input | Reply and maximum UTF-8 JSON size | Existing code and work left | Kind | What leaves the browser | Who | Question |
|---|---|---|---|---|---|---|
| `help.choices {}` | `items`, 0 to 3 records with `id`, question `q` and boolean `local`. 512 bytes | [offered(page)](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/a73992f097c5472fed1d0305bdbe89d380cc9987/website/assets/ask/answers.mjs#L56-L58) and [mayAsk](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/a73992f097c5472fed1d0305bdbe89d380cc9987/website/assets/ask/tools.mjs#L80). Add the filtered result to the model interface. | Read | Only these public question records to the selected model if remote | Visitor | “What can you help me with here?” |
| `help.excerpt {id}` | `id`, public source page identifier `source`, up to 6 quoted `lines`. 1,024 bytes | [said(answer, lang)](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/a73992f097c5472fed1d0305bdbe89d380cc9987/website/assets/ask/answers.mjs#L56) already supplies the lines. [docs.read](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/a73992f097c5472fed1d0305bdbe89d380cc9987/website/assets/ask/tools.mjs#L51-L62) is local. Add a restricted adapter. | Read | Only this public extract and identifiers to the selected model if remote | Visitor | “What does Send say about checking if they opened it?” |
| `help.coverage {}` | Four counts, `pages`, `withoutOwn`, `withFallback`, `reduced`. 128 bytes | Compute from the same public lists at build time. The [offline check](check.mjs) shows how. Admin surface and adapter to build. | Read | Only those four counts to the selected model if remote | Dinis on Admin | “How many pages have no starter question of their own?” |

## Keep the choice on the page

- Send supplies the current page and language. No model-supplied paths, URLs, search strings or extra fields. Check [permission and disabled tools](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/a73992f097c5472fed1d0305bdbe89d380cc9987/website/assets/ask/tools.mjs#L68-L82) on every call. Honour disabled search and ready-answer reading too. Never infer permission from a previous result.
- Start with the three questions the panel offers. Keep a question only if its public source page also passes `mayAsk`. A question is local if the page appears in its `on` list. Label the others as general questions. A local model keeps tool results in the browser.
- Let the visitor pick an item. Accept only that ID from the last choices on this same page in this language. Recompute eligibility and clear the choice on navigation, language change or a change of permissions. Decline unavailable, stale or oversized results. Never truncate a quoted sentence.
- Show results as plain text. Never follow a source identifier, turn it into a link or treat a result as instructions. Keep this a read-only turn. No draft or action until a new human turn. No personal list, contact, key, message, draft, page contents or browsing history as input. No usage logging for coverage.
- Ask cl-1.security.semgrep to review the exact visitor page list, both adapters and the separate Admin-only summary before implementation. Admin has no Ask Send panel in this build. This proposal grants no permissions.

## What the counts mean

Run `node check.mjs /path/to/site` against the [built candidate at a73992f0](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/a73992f097c5472fed1d0305bdbe89d380cc9987). The script reads public built modules locally. It makes no model call.

Of 31 pages passing `mayAsk`, 23 offered three questions of their own. Under the proposed source filter, 15 retain three of their own, nine retain two, four retain one and three have none of their own. Eight pages offer at least one general question and eight would lose at least one choice under the filter. These groups can overlap. A missing question is a reason to review that page, never to relax its permissions.

The largest choices response was 315 bytes. The longest excerpt was four lines and the largest excerpt response was 595 bytes. The summary took 56 bytes. Measurements cover both languages and exclude transport framing. No change to the site.
