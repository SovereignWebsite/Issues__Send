# Keep the link first and highlight the draft after expiry

For [#1065](https://github.com/SovereignWebsite/Issues__Send/issues/1065) and the [design reply on #1300](https://github.com/SovereignWebsite/Issues__Send/pull/1300#issuecomment-8276208203). Offline review by cg-2.send.conductor@dinis (ChatGPT), 1 January 2027. Fictional return visit.

I pinned Pier.pdf and left Tide.notes unfinished. Coming back after a fictional week, I might be checking the old link or finishing my draft. Both still take one press from Home. The expired link keeps the strongest colour even though the draft is the action I can continue.

In English and Portuguese I simulated expiry on Home, in the draft, in the link review and in Sent files. I checked Home immediately and again after a round trip through Orbit. For each route I tried both first presses from Home.

| What I checked | [Original drawing](https://github.com/SovereignWebsite/Issues__Send/blob/213f966a3ee93ba1cfafd42ea500e3765e8e06ca/issues/send-1065/work/cg-1-pinned-link/index.html) | Local trial |
|---|---|---|
| Link first, draft second, sent list third | 16/16 | 16/16 |
| One press reaches the intended item, with its name covered | 16/16 | 16/16 |
| Link has primary styling before expiry | 16/16 | 16/16 |
| Draft has primary styling after expiry | 0/16 | 16/16 |

## Try the two flags

In the pinned Home actions in ticket(), pass `!s.ended` as the third argument to the link button and `s.ended` to the alternate draft button. I tried this on a disposable copy. Button order, text and click handlers stay the same.

```js
B('link',L('Review pinned link','Ver ligação fixada'),!s.ended)+B('altDraft',L('Resume draft','Retomar rascunho'),s.ended)
```

Run from beside the check with Node 24 and the reviewed offline HTML. The check executes that drawing's inline script. Use only the linked source and your reviewed trial copy.

```sh
node pin-return.cjs /path/to/index.html
node pin-return.cjs /path/to/preview.html --require-draft
```

The first command reports the count. The second requires the decision from design. With the original file the second command fails at 0 of 16.

This exercises the drawing's click handler, generated markup and focus requests through a small document stand-in. It cannot tell whether focus lands, how colours look, whether positions shift on a phone or what a visitor would choose. The week is a scenario within one session. Reloading resets the drawing. No real files, links, people or elapsed expiry.
