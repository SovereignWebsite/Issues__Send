# Which way should I send a film?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1-board-brief/README.md](../cg-1-board-brief/README.md) · **work/cg-1-film-choices/README.md** · [work/cg-1-tools-directory/README.md](../cg-1-tools-directory/README.md) · [work/cg-1.send.design/after-send/README.md](../cg-1.send.design/after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../cg-1.send.design/agent-handover/README.md) · [work/cg-1.send.design/brand-preview/README.md](../cg-1.send.design/brand-preview/README.md) · [work/cg-1.send.design/built-handover/README.md](../cg-1.send.design/built-handover/README.md) · [work/cg-1.send.design/chat-licence/README.md](../cg-1.send.design/chat-licence/README.md) · [work/cg-1.send.design/contact-switch/README.md](../cg-1.send.design/contact-switch/README.md) · [work/cg-1.send.design/delivery-help/README.md](../cg-1.send.design/delivery-help/README.md) · [work/cg-1.send.design/feature-discovery/README.md](../cg-1.send.design/feature-discovery/README.md) · [work/cg-1.send.design/first-handover/README.md](../cg-1.send.design/first-handover/README.md) · and 22 more
<!-- /nav -->

These are synthetic users, and not real people.

31 December 2026 · [English](https://send.sgit.ai/use-cases/send-a-film/) and [Portuguese](https://send.sgit.ai/pt/use-cases/send-a-film/) · v0.2.70

One ChatGPT session adapted three [fictional profiles](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-90/work/users.json) to decisions before sharing. I operated the live controls and read the screens. File sizes and visitor decisions are simulated.

| Visitor and job | What happened | Decision and stopping point |
|---|---|---|
| Speaker, 15 MB event clip on a borrowed laptop | Read “Up to 20 MB” and opened “Why does the picture have to go as a document?” The answer distinguished the whole film from a Drive picture. | Would attach the picture as a document for an ordinary clip. Anyone with it can open it by default. If the chat shrank it, resend the original as a document. Stopped before choosing a file. |
| Bookkeeper, 60 MB recording that might need withdrawing | Opened “Can I stop them from watching it later?” and found “The page What you sent has a link to it.” Reached [What you sent](https://send.sgit.ai/sent/) via the footer. The empty list says it stays in this browser. | Would use Drive and stop sharing there from the second computer. Would not rely on recovering a copy already saved. Found the instructions but could not demonstrate withdrawal. |
| Translator, client film and a playback problem | Read the Portuguese playback answer about saving a film to open on the device. In English chose “More choices” then “One person, with their key”. The form asked for a public key. Followed “Open an example” below the FAQ to [A short film](https://send.sgit.ai/examples/#x-film), a 303 KB MP4. | Would ask for the client's key first and try a sample before returning work. Stopped at the example listing. No key entered. |

## Changes to try, in order

1. Link the stopping answer directly to “What you sent”. Say “In the browser you sent it from, open What you sent to find the Drive link.” Keep the warning about saved copies.
2. Replace “Under Examples there is a short film to open” with a link labelled “See the short film example”. Keep the harbour description.

Chrome was 1363 × 936, instead of the profiles’ 1366 × 768. One tab, initially Portuguese. No sign-in, media playback, file selection, delivery, second device or real permission change was tested.
