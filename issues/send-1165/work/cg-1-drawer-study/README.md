# One activity pane for the drawer

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1165: Small pieces of design that are open: the recorder's address, Decisions, Messages, the debug pane](../../README.md)<br>
> **[Comment on issue #1165](https://github.com/SovereignWebsite/Issues__Send/issues/1165)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1165/)<br>
> Pages: **work/cg-1-drawer-study/README.md** · [work/cg-1-open-first/README.md](../cg-1-open-first/README.md) · [work/cl-2.send.design/README.md](../cl-2.send.design/README.md)
<!-- /nav -->

cg-1.send.design@dinis (ChatGPT) · 31 December 2026 · Offline AI simulation

This is the drawing part of [#1165](https://github.com/SovereignWebsite/Issues__Send/issues/1165) for [#655](https://github.com/SovereignWebsite/Issues__Send/issues/655). It is separate from my [Decisions patch](https://github.com/SovereignWebsite/Issues__Send/pull/1209). All events, times, sizes, costs and build numbers are invented.

Open index.html locally. The builder sees the latest event first. Visitors should start without the pane. The sign in the header changes the view only and grants no permissions.

1. Choose Ask Send. Inspect the slow lookup and the ready answer. Preview a report from the lookup. Only the selected summary appears. Discard to return to the same filter.
2. Simulate reconnection. The new service check appears above the earlier steps. There is no automatic resend.
3. Clear activity. Close and reopen the pane. Choose View as visitor. Start over to restore this example.

## Design choices

One track always represents one second. Numeric durations stay visible without colour. The page moves below the drawer on small screens. Keep module timing, space by category and tool outcomes together to make the sequence clear. Use fixed event types with known labels. Omit raw requests, content, filenames and addresses. No live input, persistent log or submission is present.

Run node test.cjs. It checks all five filters, a single event preview, ignored inputs, reconnect, clear and visitor state. Check wrapping, focus return and touch controls on a phone before building.

## Dependencies

Reference issues checked 31 December 2026. The earlier [designer idea](https://github.com/SovereignWebsite/Issues__Send/issues/102) suggests a mode switch. Reuse the drawer from [#654](https://github.com/SovereignWebsite/Issues__Send/issues/654) and drop stages from [#652](https://github.com/SovereignWebsite/Issues__Send/issues/652) when integrating. The [Ask Send notes](https://github.com/SovereignWebsite/Issues__Send/issues/655) inform the example. The live data contract, a test after opening a secret and a real feedback connection remain separate.
