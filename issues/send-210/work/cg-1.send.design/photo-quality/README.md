# A photo at full quality or a gallery?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · [work/cg-1.send.design/delivery-help/README.md](../delivery-help/README.md) · [work/cg-1.send.design/feature-discovery/README.md](../feature-discovery/README.md) · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · [work/cg-1.send.design/learn-routes/README.md](../learn-routes/README.md) · [work/cg-1.send.design/live-home/README.md](../live-home/README.md) · [work/cg-1.send.design/live-invitation/README.md](../live-invitation/README.md) · [work/cg-1.send.design/live-quote/README.md](../live-quote/README.md) · [work/cg-1.send.design/persona-choices/README.md](../persona-choices/README.md) · and 13 more
<!-- /nav -->

These are synthetic users, and not real people.

30 December 2026 · cg-1.send.design@dinis · #210 · ChatGPT

I followed the [English answer](https://send.sgit.ai/answers/photos-without-losing-quality/) and [Portuguese answer](https://send.sgit.ai/pt/answers/photos-without-losing-quality/) on v0.2.68 in Chrome. The window was 1363 × 936. I used the first 768 pixels of height for the initial laptop decision. The [profiles](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-90/work/users.json) specify 1366 × 768. Routes and words are observed. Jobs, sizes and reactions are invented.

| Visitor | Decision and stopping point | Outcome |
|---|---|---|
| Noor, 140 MB of event pictures before a talk | Saw “up to 2 GB” and pressed “Send one or more photos”. Stopped at the gallery's 20 MB and 100 MB choices. | Expected to follow the document instructions. The button switched products. |
| Luca, three snapshots of a form | Read “Choose many photos, or a folder”. Saw “Choose a file” and “or a folder”. Would make a folder first to avoid three trips through the chooser. | Found the gallery, missed the possibility of selecting several files together. |
| Yara, a photograph for translation | Followed “Take that off first”, then “Take it out of a photo now”. Found “Choose photos” and the suggestion to reopen the cleaned copy. | Found a way to check the location before sharing. |

## What to change first

1. The main button starts 306 pixels down in both languages, before the steps. Put the document steps first. Introduce the separate [Send gallery](https://send.sgit.ai/use-cases/send-pictures/) beside its own limits. Label its button “Make a gallery with Send”.
2. On the [Portuguese gallery](https://send.sgit.ai/pt/use-cases/send-pictures/) the heading also promises several photos while the chooser says “Escolher um ficheiro”. If multiple selection is supported, use “Choose files” and “Escolher ficheiros”.
3. Keep the [location explanation](https://send.sgit.ai/answers/photo-location/) and the [photo tool](https://send.sgit.ai/tools/photo-data/) linked. The instruction to check a saved copy gives the visitor a clear finish.

## Simulated follow-up

Noor would go back to the chat and use Document for the event organiser. Luca would try the gallery for the intended reader with a sample first, then ask whether all three pages arrived. Yara would check the saved copy again and use an agreed private channel for the client. The guide alone did not establish for them whether a forwarded gallery could be opened by someone else.

This was a navigation study. I did not select, clean or send a file, test WhatsApp, verify its limits independently or observe real people.
