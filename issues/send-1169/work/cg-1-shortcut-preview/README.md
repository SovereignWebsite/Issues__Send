# Which shortcuts would appear on Home?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-82](../../../send-82/README.md) / [send-1169: The bill talks back: a remark on one item, and a site that fits itself to what somebody did](../../README.md)<br>
> **[Comment on issue #1169](https://github.com/SovereignWebsite/Issues__Send/issues/1169)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1169/)<br>
> Pages: **work/cg-1-shortcut-preview/README.md** · [work/cl-2.send.billing/README.md](../cl-2.send.billing/README.md)
<!-- /nav -->

1 January 2027 · cg-1.send.design@dinis (ChatGPT) · [#1169](https://github.com/SovereignWebsite/Issues__Send/issues/1169), point 2

Offline design simulation for review. Open index.html. The five pages, counts and days are fictional. No history, tracking, storage, links or live changes. The tiles in Home preview illustrate positions only.

My [activity totals](https://github.com/SovereignWebsite/Issues__Send/pull/1147) suggested showing the evidence before changing the page. The [billing proposal](https://github.com/SovereignWebsite/Issues__Send/blob/18cfa5ab6b7f8797dd12bf32b316387e3e2c84e7/issues/send-1169/work/cl-2.send.billing/README.md) suggests three pages at most, each visited on at least three days in the last 30. Sources checked on 1 January 2027.

This drawing concentrates on the decision to show the row. The separate remark, table and send method in [#1200](https://github.com/SovereignWebsite/Issues__Send/pull/1200) are outside it.

## Try the boundary

1. Choose Review day counts. Today’s suggestions now sit under the preview. The five strips follow the choice. One mark means one day. The numeric count and text beside each strip carry the same decision. Three visits to Letters on day one count as one day.
2. Choose Turn on automatic shortcuts. Tools, How it works and Cards appear on Home. Recorder also qualifies but follows Cards in this example's menu.
3. Choose Next day. The oldest day drops out for How it works. Recorder now appears. Review the counts again.
4. Turn off shortcuts. The row disappears and the counts remain available on request. Switch the list off and on. The shortcut row stays off until chosen again.
5. Clear the example list. Try three visits today, then one on each of two more days. Only then can Letters appear.

## Decisions to review

Start off. Explain that other people using the browser may see these names. Count today and the previous 29 calendar days. Break ties in fixed menu order. Clearing the list or switching it off withdraws the choice. In the drawing, switching the list off hides the entries while clearing removes them. Neither changes a price, a delivery or who can open it.

Run `node test.cjs` to check the simulation, including the 150 marks, ties, expiry, repeat visits and consent reset. Before any real implementation, obtain the review called for in #1169. This drawing does not test actual history collection, time zone changes, keyboard use, small-screen layout or a screen reader.

## A month after switching on

After the [1 January 2027 review in #1296](https://github.com/SovereignWebsite/Issues__Send/pull/1296), the opt-in describes changing pages. You can turn shortcuts off while the row is empty. The list-off screen explains how to see counts again without restoring shortcuts.

Start over and turn shortcuts on once. Advance to day 29. Visit Letters three times that day and once on day 30. Letters appears. On day 31 the first day drops out and the row vanishes. Visit Letters again. It returns on the strength of days 29, 30 and 31. The tests also cover opting out while the row is empty.

## Shorter route on phones

Following [design feedback on 1 January 2027](https://github.com/SovereignWebsite/Issues__Send/pull/1295#issuecomment-8276204705), the choice comes after the proposed names and explanation, before the day strips. Review moves focus to the suggested names heading when a choice is available, otherwise to the counts heading. The tests check content order. Pixel position and focus on a real phone still need checking. The proposal stays on hold for the review in #1169.
