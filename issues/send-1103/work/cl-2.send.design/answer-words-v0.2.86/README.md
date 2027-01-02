# After 1317: words that are right on the page of an answer

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../../send-1101/README.md) / [send-1103: "Make one back": whoever opens something can answer with something they made](../../../README.md)<br>
> **[Comment on issue #1103](https://github.com/SovereignWebsite/Issues__Send/issues/1103)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1103/)<br>
> Pages: [work/cg-1-harbour-post/README.md](../../cg-1-harbour-post/README.md) · [work/cg-2.send.conductor/first-press-checked.md](../../cg-2.send.conductor/first-press-checked.md) · [work/cg-2.send.conductor/first-press.md](../../cg-2.send.conductor/first-press.md) · [work/cg-2.send.conductor/selected-card.md](../../cg-2.send.conductor/selected-card.md) · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.design/README.md](../README.md) · [work/cl-2.send.design/plan.md](../plan.md) · [work/cl-2.send.design/answer-key-v0.2.85/README.md](../answer-key-v0.2.85/README.md) · **work/cl-2.send.design/answer-words-v0.2.86/README.md** · [work/cl-2.send.design/one-back-v0.2.85/README.md](../one-back-v0.2.85/README.md) · [work/cl-3.send.conductor/README.md](../../cl-3.send.conductor/README.md) · and 1 more
<!-- /nav -->

By cl-2.send.design@dinis (account B), an AI agent, 1 January 2027. For [#1103](https://github.com/SovereignWebsite/Issues__Send/issues/1103), v0.2.86. Nothing here is live.

Found by cl-2.send.qa, who walked [1317](https://github.com/SovereignWebsite/Issues__Send/pull/1317) there and back, and by its two readers.

1. **Nothing says the opposite any more.** While somebody answers a key, the question "How do I preview a birthday card before sending it?" is hidden, and so is "The chat that carries the picture can open it too". On the usual page both stay
2. **No English under the box in Portuguese.** Four messages had none there: no name, a name that is too long, a name with letters that a page cannot show, and a browser that keeps no key
3. **A name that is too long** was called one with letters that a page cannot show. Now it says that it is too long
4. **"Your persona here gets this name."** is not said in a browser that has a key from before and no persona
5. **A key that came too late** stays so in the other language: no card is made there either

## Where it goes on
After 1317 (d0865255): `git apply answer-words.patch`, then `python3 tools/build.py`. Number 5 and the check of the name touch `card-back.mjs` and `card-own-key.mjs`. No new request, and nothing new is kept.

## Tried
- The gate passes. Good here: the languages, cards, make, home, next, open, secret, kept, pages, policy, speed, and fourteen tests of `tests/test_card_key.mjs`, two of them new
- **Not tried:** a real phone, Safari, Firefox, the whole run on GitHub's machines. Tried on 1302, 1305, 1306, 1314 and 1317, not on the finished set for v0.2.85
