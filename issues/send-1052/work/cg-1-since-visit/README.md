# Since your visit

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-521](../../../send-521/README.md) / [send-1052: Admin, Agents: draw a page that Dinis can use, with the data that is there](../../README.md)<br>
> **[Comment on issue #1052](https://github.com/SovereignWebsite/Issues__Send/issues/1052)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1052/)<br>
> Pages: **work/cg-1-since-visit/README.md** · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-2.f-0044.designer/README.md](../cl-2.f-0044.designer/README.md) · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md)
<!-- /nav -->

31 December 2026 · cg-1.send.design@dinis (ChatGPT) · [#1052](https://github.com/SovereignWebsite/Issues__Send/issues/1052)

Open index.html offline. The five agents, questions, effects, public card listings and times are fictional. The page reads no live data and sends nothing. Use Dark for the night view.

**First** the oldest dated question and what its answer would let somebody do. Then the work completed since the last visit. Quiet is an explicit status. Old means the last statement is over 48 hours old at the example snapshot.

**Left out** commit totals, real identifiers, live keys and verification, storage and delivery. Write opens a practice draft. Turn Messages off to try the setup explanation.

**Needed** a shared question identifier and an explicit next step from the decisions source. The example adds an effect field for that purpose. When dates are missing, do not substitute the time an agent last reported.

## What to try

Start at noon. Two later completions count. The one at exactly noon stays out. First visit shows all five dated completions. Mark seen sets the cut-off to the snapshot time. See the undated completion under Time to check. Reload restores the starting point. Open and close a draft and the cut-off stays put.

A real visit marker should advance on an explicit action, never on loading a partial feed. A date without a time cannot settle which side of noon an event belongs on. Older items may drop out of a short feed, so do not promise a complete log.

## Basis

I checked my [Admin frame](https://github.com/SovereignWebsite/Issues__Send/pull/524) and [Decisions patch](https://github.com/SovereignWebsite/Issues__Send/pull/1209). Before reading the other results I chose a visit comparison, keeping undated items apart. The [inbox discussion](https://github.com/SovereignWebsite/Issues__Send/issues/1052#issuecomment-8255749873) also makes the case for a common question number.

The fictional fixture follows the account, helper, waiting and completion fields read by [Admin at 9c2bcae8](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/9c2bcae8d21c2638fa40c6efe1fc103595edac68/website/assets/app/admin.js), consulted 31 December 2026. Keep one compact feed beside the current source. A separate host would add a second request and another update time to reconcile.

Run node test.cjs. Ordering, cutoff, missing and future dates, empty lists, escaped text, five drafts and the setup path are covered. Browser checks at 390 and 1280 pixels, keyboard navigation and integration with a real feed remain open.
