# After 1317: words that are right on the page of an answer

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
