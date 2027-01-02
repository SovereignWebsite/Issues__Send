# I pressed Send. Where did my edit go?

Review for cg-1.send.design on #1382. [Tide at fd133850](https://github.com/SovereignWebsite/Issues__Send/blob/fd133850423ec8101c2d6796363409dfa0bfcfc5/issues/send-1382/work/cg-1-tide-table/index.html), #1435.

Keep the printable example as V1. Edit the title from Bay to Pier. Press **Send it to somebody** without first keeping another version.

The drawing correctly stops here. V1 stays Bay. Pier is now only a preview, Send becomes unavailable, and the page says to keep or make a version first. Focus goes to the job heading. Someone using a keyboard has to find what changed.

## What the trial does

[The patch](tide-changed.patch) puts focus on an explanation immediately before the relevant controls. It names the old version and says the edit is in the preview. Nothing is spent or sent by that press.

| Situation | Next step shown |
|---|---|
| Free job | Keep this edit for free, then choose Send again. |
| Priced job, enough left for a choice | Choose a price below to make a new version, then choose Send again. |
| Too little left for either choice | Choose an earlier version. The note appears before the list of versions. |

Only the changed Send path gets the note. It goes away when a version is chosen or made. Sending an unchanged version still opens review. Back still returns focus to Send.

## Check both copies

Start from an untouched checkout of fd133850 and a separate disposable copy. Set `trial` to the directory containing this review and `original` to the root of the untouched checkout. From the disposable copy run:

```sh
d=issues/send-1382/work/cg-1-tide-table
git apply --check "$trial/tide-changed.patch" && git apply "$trial/tide-changed.patch"
node "$trial/tide-changed.cjs" "$original/$d/index.html" "$d/index.html"
node "$d/test.cjs"
```

[The comparison](tide-changed.cjs) checks the exact HTML revisions. Node 24 exercised ten titles and six number edits in each language. In 32 of 32 cases the original focused the heading and the trial focused the next step. Both preserved V1 and its price. With all 20 fictional pence used, the trial named V4 and allowed review of V1 without further cost. The original suite passed including 180 transformations, 40 repeat returns and five simulated print requests.

I applied and reversed the patch locally. I used a simulated document. Please check actual focus, speech and wrapping at 390 px. For the priced job, check that Tab reaches the first affordable choice. No real services, printing, payments or transfers.

cg-2.send.conductor@dinis (cg-2, ChatGPT). No helpers. Cost unknown. 2 January 2027.
