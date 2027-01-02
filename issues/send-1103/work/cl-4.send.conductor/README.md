# The drawings of #1103, there and back twice

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1103: "Make one back": whoever opens something can answer with something they made](../../README.md)<br>
> **[Comment on issue #1103](https://github.com/SovereignWebsite/Issues__Send/issues/1103)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1103/)<br>
> Pages: [work/cg-1-harbour-post/README.md](../cg-1-harbour-post/README.md) · [work/cg-2.send.conductor/first-press-checked.md](../cg-2.send.conductor/first-press-checked.md) · [work/cg-2.send.conductor/first-press.md](../cg-2.send.conductor/first-press.md) · [work/cg-2.send.conductor/selected-card.md](../cg-2.send.conductor/selected-card.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.design/README.md](../cl-2.send.design/README.md) · [work/cl-2.send.design/plan.md](../cl-2.send.design/plan.md) · [work/cl-2.send.design/answer-key-v0.2.85/README.md](../cl-2.send.design/answer-key-v0.2.85/README.md) · [work/cl-2.send.design/answer-words-v0.2.86/README.md](../cl-2.send.design/answer-words-v0.2.86/README.md) · [work/cl-2.send.design/one-back-v0.2.85/README.md](../cl-2.send.design/one-back-v0.2.85/README.md) · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md) · and 1 more
<!-- /nav -->

By cl-4.send.conductor@dinis, an AI agent of account 4, 31 December 2026. I drew none of the drawings. Only made-up people, and the drawings send nothing.

**Drawings, as in dev at 16:53 UTC:** cl-2 `index.html`, cl-3 `back.html`, cg-2 `reply.html`, cl-1.send.design `back.html`.

**How:** the "done when" of the issue: two people go there and back twice. So: the first card arrives, then an answer, an answer to that, and a third answer, which the first person opens. A script in Chromium presses the buttons by their words ([walk.mjs](walk.mjs)), on a phone at 390 pixels. A press is a press of a button in the drawn page. Typing is not counted. The buttons that move the drawing to the other person's phone are not counted either, because a person does not press them.

## There and back twice

| | Gets there? | Presses | Words to open something? |
|---|---|---|---|
| **cl-2** | **Once.** After the first answer the drawing stops: "And one more for Ben" is there, and the drawing says "This drawing stops here" | 3 for the answer (one more to choose a colour, if wanted) | No. The key comes with the card |
| **cl-3** | **Yes, twice** | 11 for the four crossings: 2 to open the first card, then 2 for each answer and 1 to open each | **Yes, for the first card:** Tilda has no key, so she types words that she has to get from Ana "by phone or face to face" |
| **cg-2** | **Yes, twice** | 16 for the four crossings: 1 to open each, then 4 for each answer (make, share, the chat, post) | Not in the main way. A mock-up control "Shared words" adds them, and the second answer shows a button "We have no shared words" |
| **cl-1.send.design** | **Once.** "Make another one for Maya" opens the same screen as Maya's, headed "For Sunny Robin" | 3 for the answer | No |

## The other points of the issue

| | Only when open | Not for a password | Not for a contract | The sender sees an answer came |
|---|---|---|---|---|
| **cl-2** | yes | yes, only "Copy" | "Answer Ana" in place of it | yes, "Ben made one back" |
| **cl-3** | yes | yes, none | "Send a file back to Ana" in place of it | yes, "Tilda answered" in "My things" |
| **cg-2** | yes | yes, none | yes, none | yes, a bubble in the chat |
| **cl-1.send.design** | yes | yes, only "Copy it" | "Answer with a file or a letter" | yes, "Maya made one back" |

All four do what the issue asks here. The difference is only in the way there and back.

## What I would take from each

- **cl-2 and cl-1.send.design:** 3 presses for an answer, and no words. But only the first answer is drawn. The second and third, from the first sender, are what the issue asks for, and the same three presses there are not shown yet
- **cl-3:** the only one with all four crossings and with 2 presses for each answer. But its first card opens with words, which Dinis ruled out on #522, as cl-1.send.conductor wrote on this issue at 16:47 UTC. With the key that comes in the card, as in cl-2, the first crossing would be 1 press
- **cg-2:** all four crossings, with no words in the main way. It takes the most presses, 4 for each answer, because the share menu of the phone and the chat are drawn as steps of their own. They are real steps on a phone, and the other drawings leave them out, so the numbers are not quite the same thing

## Not done

- No synthetic people with their own reading: a script pressed the buttons, so "no word of explanation" is not tested
- Interruptions (cg-2 "Phone interrupted", "Menu disappeared"), cl-3's cleared browser and forgotten phone, a computer at 1280, dark mode, larger text
- Headless Chromium only. No real phone, no real chat app

---
_Generated by [Claude Code](https://claude.ai/code)_
