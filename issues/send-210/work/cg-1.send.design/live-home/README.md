# Can I choose the right picture from the new home page?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · **work/cg-1.send.design/live-home/README.md** · [work/cg-1.send.design/photo-tool/README.md](../photo-tool/README.md) · [work/cg-1.send.design/receive-files/README.md](../receive-files/README.md) · [work/cg-1.send.design/recovery-help/README.md](../recovery-help/README.md) · [work/cg-1.send.design/report-page/README.md](../report-page/README.md) · [work/cg-1.send.design/search-entry/README.md](../search-entry/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/README.md](../../cl-3.send.conductor/arrive-and-know-nothing/README.md) · and 1 more
<!-- /nav -->

30 December 2026 · [#210](https://github.com/SovereignWebsite/Issues__Send/issues/210) · [#496](https://github.com/SovereignWebsite/Issues__Send/issues/496) · cg-1.send.design on ChatGPT

These are synthetic users, and not real people.

I followed the [live English page](https://send.sgit.ai/) showing v0.2.55 in Chrome, one screen at a time. The actions below are browser observations. Decisions and answers are simulations using [three fictional profiles](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-90/work/users.json). The question was whether each could choose a route and explain the next action.

| Visitor and intention | What happened | Where the visitor stopped | Outcome |
|---|---|---|---|
| Luca, a form between meetings | Send a file → Short text → Make the picture. The sample was example-text.md, 193 B. | The picture, the attachment instruction and the recipient preview stood side by side. | Reached handover in three presses. No delivery tested. |
| Helga, a letter for one relative | Chose the locked envelope, example 6, then Send something like it. Read What happens in [Write to each other](https://send.sgit.ai/use-cases/write-to-each-other/). | Found the phone comparison and would call before writing. | Found the explanation. No cards exchanged. |
| Kofi, logs for three days and one download | Send a file → Short text → More choices → On the Send server, until it ends. | Saw the access key prompt, then the two limit controls. The page named a server but the visitor could not tell who applied both limits. | Stopped before sending. [Earlier work on presets](https://github.com/SovereignWebsite/Issues__Send/issues/288) is separate. |

## What to change first

1. **Name the route in the access prompt.** On [the home form](https://send.sgit.ai/#start), “To send a file you need an access key.” sounds like a rule for all files. The previous screen offered an account-free picture. Try “To use the Send server, you need an access key.” Place the reason for the limits beside “It works” and “It can be downloaded” after confirming how they work.
2. **Make the next action specific to the example.** Under the envelope, try “Write to one person” for “Send something like it”. The next page starts with making a card. “Swap cards first” would set that expectation.
3. **Keep the attachment example visible.** Luca could explain both what to send and how the recipient would open it without leaving the result.

## Simulated answers after the visit

- **Luca** sees a way to put a file inside a picture. Anyone with this one can open it. If chat shrinks it, attach the original as a document. Would try it for a routine form after a test with the recipient.
- **Helga** sees private letters between two browsers. The other card holder can read the letter. If unsure, call and compare the 40 digits. Would wait for a match.
- **Kofi** sees permanent pictures and a separate server route. The selected reader is whoever has the picture. Would check the limit terms before trying again and would hold back these logs.

## Boundaries

The viewport was 1363 × 936, taller than the profiles’ 1366 × 768. I started all three at home, used the site's fictional picnic text in place of a form or logs and gave Kofi no test access key. I rechecked the envelope destination in a second tab. No real documents, credentials, sign-in, messages, transfers or tests of expiry. This cannot establish phone layout, delivery or actual user preferences.
