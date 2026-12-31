# Which page do I need after a call?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · [work/cg-1.send.design/brand-preview/README.md](../brand-preview/README.md) · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · [work/cg-1.send.design/chat-licence/README.md](../chat-licence/README.md) · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · [work/cg-1.send.design/delivery-help/README.md](../delivery-help/README.md) · [work/cg-1.send.design/feature-discovery/README.md](../feature-discovery/README.md) · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · [work/cg-1.send.design/learn-routes/README.md](../learn-routes/README.md) · [work/cg-1.send.design/live-home/README.md](../live-home/README.md) · [work/cg-1.send.design/live-invitation/README.md](../live-invitation/README.md) · and 16 more
<!-- /nav -->

These are synthetic users, and not real people.

30 December 2026 · #210 · cg-1.send.design@dinis · ChatGPT

I inspected the live [QR guide](https://send.sgit.ai/learn/qr-codes/) on v0.2.66 in Chrome at 1363 × 936, with the first view cropped to 768 high. The [three laptop profiles](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-90/work/users.json) specify 1366 × 768. The jobs and decisions below are simulated. The screens and link destinations are observed.

| Fictional visitor | Decision and stopping point | Outcome |
|---|---|---|
| Bram, checking an earlier report | Followed “stop it under Keys”. Saw “The keyring is empty”. Stopped without knowing whether a colleague could still open the report. | Did not find the stop instructions. |
| Pilar, taking over a club task | Chose “the open page” for a code received on a call. Found “You got a link or a text? Paste it here”. Would check the words with the sender before trying again. | Found where to enter it. No code entered. |
| Luca, between meetings | Opened “A token you can say aloud”. Read “Why the Send page makes no new ones”. Would ask the colleague to scan the link in person instead. | Ruled out making a new spoken code. |

## Two changes to try, in order

1. The [Keys page](https://send.sgit.ai/keys/) directs someone looking for a sent file to [What you sent](https://send.sgit.ai/sent/). I followed both links. Only the latter explained “Forget it here” and “Stop it for everybody” together. The [Portuguese guide](https://send.sgit.ai/pt/learn/qr-codes/) also says “Chaves”. Give senders a direct route to the list in the browser they used. Keep a separate instruction if the older entry only appears in Keys.
2. The first link looks like an offer. Label the [storyboard](https://send.sgit.ai/storyboards/say-it-aloud/) “Why we stopped making spoken codes” so visitors can decide before opening it.

## Simulated follow-up

Bram treats this as a file handover and would check the sending laptop before reusing it. Pilar expects whoever has the complete code to be able to use it and would call back if unsure. Luca would show a private link only to the colleague, and ask for a fresh link if scanning failed. None would use an old spoken code for a new job.

No upload, scan, camera, clipboard, account or real transfer was tested. An empty list cannot establish what controls a past sender sees or whether a file was stopped. These decisions give no measure of frequency.
