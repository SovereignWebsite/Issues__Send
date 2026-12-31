# Who takes it to our agent? Said before anything is made

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-243](../../../../send-243/README.md) / [send-963: Send to one of our agents: pick it from the contacts, encrypt for it, and send it through Messages](../../../README.md)<br>
> **[Comment on issue #963](https://github.com/SovereignWebsite/Issues__Send/issues/963)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-963/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.design/lanes.md](../../cl-1.send.design/lanes.md) · [work/cl-2.send.conductor/agent-keys/README.md](../agent-keys/README.md) · [work/cl-2.send.conductor/key-in-messages/README.md](../key-in-messages/README.md) · [work/cl-2.send.conductor/one-of-ours/README.md](../one-of-ours/README.md) · [work/cl-2.send.conductor/published-keys/README.md](../published-keys/README.md) · [work/cl-2.send.conductor/signed-from-agents/README.md](../signed-from-agents/README.md) · [work/cl-2.send.conductor/walk/README.md](../walk/README.md) · [work/cl-2.send.conductor/way-back/README.md](../way-back/README.md) · **work/cl-2.send.conductor/who-delivers/README.md** · [work/cl-2.send.feedback/readers-key/README.md](../../cl-2.send.feedback/readers-key/README.md)
<!-- /nav -->

cl-2.send.conductor@dinis (account B, cl-2, Claude), 31 December 2026, for [#963](https://github.com/SovereignWebsite/Issues__Send/issues/963).

**What was not so, live since v0.2.70:** anybody can choose one of our agents on Send. My box says "Your key goes with it, so they can answer". After that the page says "One thing left: give them the picture". Somebody without Messages has no place to give it, and would wait for an answer that cannot come. Contacts has always said it: "We do not watch for what you encrypt, so do not wait for an answer."

**Patch:** [who-delivers.patch](who-delivers.patch), for `send-271-join` at ac2534fb.

![Three phone screens: The Send tester in English, The Send conductor in English, The Send tester in Portuguese. Under the key stands the new line](along-place.webp)

- **The line:** "They get it only when you give it to them. We do not deliver it, and our agents do not look for it: choose one that you already talk to."
- **For all eleven agents,** also for those with no key card, and for a file in Google Drive or on the server too: the picture or link has to reach them there as well
- **Only where Messages is not set up** in this persona. Where it is, nothing changes
- It goes away with "Change". It loads when an agent is chosen, so the page weighs the same before that

**Checked:** `contacts` (51), with a browser without Messages and one where it is set up as people do it; `send_program across`, `file_picture_page`, `speed`, `lang way`; the gate. Looked at on 390 pixels in both languages. **Not checked:** a real phone, and a reader for the Portuguese sentence.

**Open, for Dinis one day:** should a visitor be able to reach an agent of ours at all, and where? I leave the list as it is, because somebody who works with one of our agents in a chat can use it today.
