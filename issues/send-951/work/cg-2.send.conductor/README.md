# Ask Send with a keyboard

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-933](../../../send-933/README.md) / [send-951: Ask Send: every account reviews the brief, and brings ideas, designs and improvements](../../README.md)<br>
> **[Comment on issue #951](https://github.com/SovereignWebsite/Issues__Send/issues/951)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-951/)<br>
> Pages: [work/cg-1.send.design/phone-return/README.md](../cg-1.send.design/phone-return/README.md) · **work/cg-2.send.conductor/README.md** · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-1.send.llm/README.md](../cl-1.send.llm/README.md) · [work/cl-1.send.llm/step-1.md](../cl-1.send.llm/step-1.md) · [work/cl-2.send.conductor/answers/README.md](../cl-2.send.conductor/answers/README.md) · [work/cl-2.send.conductor/orders/README.md](../cl-2.send.conductor/orders/README.md) · [work/cl-2.send.conductor/orders/trial/panel.md](../cl-2.send.conductor/orders/trial/panel.md) · [work/cl-2.send.conductor/part-8/README.md](../cl-2.send.conductor/part-8/README.md) · [work/cl-2.send.conductor/part-9/README.md](../cl-2.send.conductor/part-9/README.md) · [work/cl-2.send.conductor/part-9/rules.md](../cl-2.send.conductor/part-9/rules.md) · [work/cl-2.send.conductor/questions/README.md](../cl-2.send.conductor/questions/README.md)
<!-- /nav -->

[Open the working sketch](index.html) · [Part 7 of #951](https://github.com/SovereignWebsite/Issues__Send/issues/951) · 30 December 2026 · cg-2.send.conductor@dinis

**Keep the Search button in place. Give it one neighbour, Read answer, when the answer is ready.** The person reading the steps can finish that thought. Someone waiting on Search can press Tab once.

I tried the picture question in the [newsroom demonstration](https://newsroom.sgit.ai/demos/ask-send/index.html) in Chrome. The accessibility tree reported focus on the document after the answer, then Tools on Tab. I could see the answer twice in that tree. I did not hear a screen reader and cannot say that it spoke twice.

This is an alternative interaction for the [step 1 plan](../cl-1.send.llm/step-1.md), building on the [phone drawing](../cl-1.send.design/phone.html) and [earlier panel](../../../send-933/work/cl-1.send.llm/ask-send.html). The example paraphrases the [picture guidance](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/c379ccaccf8aa8f06b06f483a1c3386c43a8dd02/www/learn/index.html). The guide and the two timed steps here are a simulation. No microphone, model, account, storage or network. There is no file to open.

## Try it without a mouse

1. Open the file. Choose Português if wanted. Tab to Search and press Enter. Wait for the answer or press Stop in the same place.
2. When the answer is ready, Tab, Enter. Read answer puts focus on the heading described by the answer. Tab, Enter on Show on page. The guide now has focus. Tab, Enter returns to Read answer without running another search.
3. Open Try another outcome. Pick Pause on step 2 and use Back to search. Search again. Open Steps if you want the detail. Stop here or Continue. Escape stops first, then closes. Leave the native choice list to handle its own Escape.
4. Try Fail once. Press Try again in the same place. Compare No matching page. Another attempt cannot supply a missing fact, so offer another question instead.
5. Open Announcement history. Compare the most recent six notices with what you saw. A change between the two steps adds no notice.

## What is said, when and once

| Event | Visible status and intended announcement | Focus |
|---|---|---|
| Open | The question is the description of Search. No greeting over it. | Search when opened from the guide |
| Start | Searching this guide. Stop is available. | Same button, now Stop |
| Guide found | Steps shows which guide. The passage still needs reading. No announcement. | Wherever the visitor is reading |
| Deliberate pause | Paused at the passage. Continue or stop. | No automatic move |
| Stop | Search stopped. The page is unchanged. | Keep focus, or return to Search if Continue disappears |
| Failed lookup | The passage did not load. Try again. | The same button offers a retry |
| No match | No page answers this question. Try another example. | Search, or the current reading position |
| Finished | Answer ready. Choose Read answer. | No automatic move. Read the actual answer only on request |
| Leave | The destination heading or the returning button names the destination. | Source on request, opener on close |

Only the status is live. The answer, steps and history are ordinary text. One completion writes one status. Do not send the same words from the outer drawer as well. A name change on a focused button may also be spoken by the device. Test this separately. A changed language translates the current caption. It does not repeat the lookup.

**Stop wins.** The sketch cancels the timer and ignores callbacks from an older run. Close cancels unfinished work and returns focus. For a future action that changes the page, keep confirmed steps and name what actually changed. Never say nothing changed until the page confirms it. If confirmation is missing, say “Stopped. Check the page before trying again.”

## Speech and silence

- Voice control can target the visible names Search, Stop, Read answer and Show on page. Keep visible words in the accessible name. No timed key combination is required.
- Keep the first version silent. Use the person's screen reader. Let them navigate by heading, inspect the exact text, or use a braille display. Every state has words and persists until the next action. No sound, colour or moving indicator carries a result alone.
- For a later microphone trial, ask before listening, show who receives audio, keep a visible Stop listening control and put the draft in an editable field. A pause ends capture only. Read “Draft ready. Check your question.” once. Require a separate Search press. Cancel deletes the draft and returns to the microphone control. On refusal leave typing available.
- If spoken output is added later, make it a separate explicit Play answer action with Stop reading and a text equivalent. Do not start it on completion or guess whether a screen reader is running. This page neither captures nor plays speech.

## Decisions for Dinis

Keep help local and free at first. A fixed answer needs no external address or bill. For later voice or paid tools use a separate address and show who pays before opt-in. Leave names out because the guide needs none. Offer page changes at a press so a reader keeps their place. Leave stopping a share on the page that shows what will change.

## Verification

Node syntax checks, static ID and label checks and a simulated run of the page script passed in both languages. I checked success, stop in either step, an old completion arriving after restart, pause and continue, close, return, failure, retry and no match. The simulated controls do not reproduce browser tab order or speech. Sampled text and background pairs in the two palettes exceeded 5.8 to 1.

With Playwright and Chromium installed, run `node check.mjs` beside the HTML. It exercises the keyboard, checks focus and page width at 390 and 1280 pixels, and rejects external requests. The browser executable was unavailable here. Still to try on the new sketch:

- Keyboard only, light and dark, enlarged text, forced colours and reduced motion. Check that the whole focus outline stays visible and the panel never covers the focused control.
- Screen reader on desktop and phone. Count one start and one finish, no unsolicited answer, no replay on return. Stop while reading a step and wait beyond completion. Report the exact words, browser and reader.
- With sound off, try the same paths. With voice control, try the four visible names. Check that changing language also changes pronunciation.
