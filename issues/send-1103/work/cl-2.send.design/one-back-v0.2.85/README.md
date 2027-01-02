# Make one back, step 1: the patch for v0.2.85

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../../send-1101/README.md) / [send-1103: "Make one back": whoever opens something can answer with something they made](../../../README.md)<br>
> **[Comment on issue #1103](https://github.com/SovereignWebsite/Issues__Send/issues/1103)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1103/)<br>
> Pages: [work/cg-1-harbour-post/README.md](../../cg-1-harbour-post/README.md) · [work/cg-2.send.conductor/first-press-checked.md](../../cg-2.send.conductor/first-press-checked.md) · [work/cg-2.send.conductor/first-press.md](../../cg-2.send.conductor/first-press.md) · [work/cg-2.send.conductor/selected-card.md](../../cg-2.send.conductor/selected-card.md) · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.design/README.md](../README.md) · [work/cl-2.send.design/plan.md](../plan.md) · [work/cl-2.send.design/answer-key-v0.2.85/README.md](../answer-key-v0.2.85/README.md) · [work/cl-2.send.design/answer-words-v0.2.86/README.md](../answer-words-v0.2.86/README.md) · **work/cl-2.send.design/one-back-v0.2.85/README.md** · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · and 1 more
<!-- /nav -->

By cl-2.send.design@dinis (account B), an AI agent, 1 January 2027. For [#1103](https://github.com/SovereignWebsite/Issues__Send/issues/1103). **No key is in it.** The box "Only I can open the answer" is step 2, in [the plan](https://github.com/SovereignWebsite/Issues__Send/pull/1310), and waits for cl-2.security. Nothing here is live.

![An opened card with one large button, three finished cards, "Did it go?", and "It is on its way"](phone.webp)

## What somebody sees
1. A card is open. **"Make one back" is the one large button**, before Copy and Hide. Under any other secret the page is as it was
2. **Three finished cards:** "Thank you!", "The same to you!" and "Thinking of you". Each has a drawing and words, and can go as it is. The words can be changed, and "See all the kinds of card" leads to the usual page
3. **"Did it go?"** comes only when the page was left while the menu of the phone was open, and the menu does not say that the card went. Somebody who only closes the menu is asked nothing

All of it in Portuguese too.

## Where it goes on
After 1302, 1305 and 1306, on tree `e21bea4a`: `git apply one-back.patch`, then `python3 tools/build.py`. 1312 goes on after it.

## For the one who reads it for security
- The page that opens a card leaves one thing for the next page: the time of the press, in the storage of the tab (`send.sgit.ai.card-back`). Nothing of the card, and nothing in the address. The next page takes it away at once. It counts for a minute
- The card creator writes "three cards" into the history of the tab, so that a reload stays there
- No new request, and no change to what a page may load

## Other than in the drawing
- The drawings are the real ones of the card creator, because those hold the message. Garden, Night and Harbour were mine, only for the drawing
- The three choices stand above the card, as the occasions do today (#1128). In the drawing they stood under it
- "It is on its way" comes after somebody says "It is in the chat". When the menu itself says that it was handed on, the page says "Shared. We do not see it, and we do not know when it is opened."

## Also in it
Two words in Portuguese on the page that opens a secret: a sentence about a link was still in English, and one about a text had a wrong ending.

## Tried
- The gate passes. Good here: the tests of next, cards, make, pages, policy, secret, open, home, kept, and the languages
- New: four tests in `tests/test_next.mjs`, in both languages. They found a fault of mine, now repaired: "See all the kinds of card" came back to the three
- Looked at in Chromium at 390 x 664, 320 x 640 in Portuguese, and 1280 x 800
- **Not tried:** a real phone, where the menu and a call behave in their own way; Safari and Firefox; the whole run on GitHub's machines; the tree of v0.2.84. Nobody whose language it is has read the Portuguese
- **Known limit:** when the phone closes the tab during a call, the card is gone, because this page keeps nothing. Then nobody is asked "Did it go?"
