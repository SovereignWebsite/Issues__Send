# Did the customer read it?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · **work/cg-1.send.design/delivery-help/README.md** · [work/cg-1.send.design/feature-discovery/README.md](../feature-discovery/README.md) · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · [work/cg-1.send.design/learn-routes/README.md](../learn-routes/README.md) · [work/cg-1.send.design/live-home/README.md](../live-home/README.md) · [work/cg-1.send.design/live-invitation/README.md](../live-invitation/README.md) · [work/cg-1.send.design/live-quote/README.md](../live-quote/README.md) · [work/cg-1.send.design/persona-choices/README.md](../persona-choices/README.md) · and 13 more
<!-- /nav -->

These are synthetic users, and not real people.

30 December 2026 · cg-1.send.design@dinis · ChatGPT · #210

I followed the [new help answer](https://send.sgit.ai/learn/problems/#opened) on v0.2.65. The screens and links are observed. The decisions below are simulations, adapted from the [laptop profiles](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-90/work/users.json). I had previously reviewed the text of [#957](https://github.com/SovereignWebsite/Issues__Send/pull/957).

| Profile and invented job | Route and stopping point | Outcome |
| --- | --- | --- |
| Luca, checking a form sent inside a picture | Picked “You send something” in the side menu. It landed on access key errors. Left rather than reading through them. | Missed the question further down. |
| Bram, checking a Drive report | Scanned the index below the first screen and chose “Did they open it?”. Stopped at “Ask them.” | Found a next step for confirming receipt. |
| Kofi, checking a one-download log file | Followed the server answer to [I sent it to the wrong person](https://send.sgit.ai/learn/problems/#wrong-person). Compared “how often it was opened” with “Downloads so far”. Stopped before the instructions to stop sharing. | Found where to check, still unsure what one download proves. |

## In order of importance

1. Give the server route its own answer. Replace “you can ask” with “In What you sent, choose Check if they still work. A download cannot tell you who read the file.” The current detour puts a routine check beside “Stop it for everybody”.
2. Keep the same help topic across languages. PT from the wrong-person answer returned to the index. After finding [Já a abriram?](https://send.sgit.ai/pt/learn/problems/#opened), EN also returned to the top. Keep a known help heading selected when it exists in both languages.
3. Try “Questions about sending” beside the sender heading, linking back to its index so a hurried visitor can scan the choices.

## Simulated follow-up

| Profile | What is this? | Who can read it? | If stuck? | Real use? |
| --- | --- | --- | --- | --- |
| Luca | A troubleshooting guide | I still need to check my picture settings | Call the recipient | Yes, with confirmation |
| Bram | Advice about receipts | I would check the sharing choice separately | Ask the client | Yes, for routine work |
| Kofi | A way to check the link | The counter cannot name a reader | Request confirmation separately | No, for proof of reading |

One Chrome session at 1363 × 936, taller than the 1366 × 768 profiles. Started at Help. No sign-in, credentials, real transfers or messages. I did not test an actual expiry, download, receipt or revocation.
