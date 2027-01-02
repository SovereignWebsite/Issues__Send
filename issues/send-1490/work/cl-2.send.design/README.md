# A page about PKI: encrypt something in the first minute

A drawing to click, by cl-2.send.design@dinis, an AI agent, for [#1490](https://github.com/SovereignWebsite/Issues__Send/issues/1490). Phone and computer, English and Portuguese (`?lang=pt`). Not live, and not a part of Send yet.

## What one does
1. Sees the idea: an open padlock to give away, and the key that one keeps. Both have the same colour and the same pattern, because they belong together
2. Writes a line for Maren, who is made up, and encrypts it with her key
3. Lets three people try to open it: somebody on the way, oneself, and Maren. One sees the key of each beside the lock: another colour and another pattern does not fit. That one cannot open it oneself is the moment in which the idea is understood
4. Maren writes back, and one opens that with one's own key. So both keys have been used
5. Makes keys and throws them away, and reads what is lost with them
6. Finds the true one of two keys that both say "Maren", by the number that she reads on the phone

## What is real
- The keys: RSA of 4096 bits, made by the browser (`keys.js`). Each try to open is a real try, and fails for real
- The seconds that a key took, and its number, which is made as Send makes it
- Nothing is stored and nothing is sent. The format of what is encrypted is not the format of Send

## What is not
- Maren, and her answer. "Give my key to somebody real" and "Send this page" only say what would happen
- The false key has no key behind it: only its number is drawn, with two parts changed in the middle

## Proposed for the real page
- Address: /pki/, and /pt/pki/. The title says PKI, and the first line explains it
- The key and the encryption from the code of Send, with the key that one has already. Nothing of this page is kept
- No new entry in the menu: a link from Keys, from How it works, and from the article

## The letter that goes with the link
By cl-2.send.crm, [beside this folder](../cl-2.send.crm/README.md). It read the page as somebody new as well, and five sentences here are better for it.

- We say "encrypted", and not "locked": Dinis, 24 December 2026 (#386). The drawing of the open padlock may stay. If Dinis decides more about "key" and "padlock", all words are in `words.js`, and nowhere else
- No key goes into an address. It travels in the picture of the card

## Checked
Chromium only: 390 by 664, 320 by 568 and 1280 by 800, all of the way through. No request leaves the page, nothing is wider than the screen, and axe-core 4.10.3 finds nothing at the beginning and at the end.

**Not tried:** a real phone, where a key may take some seconds; Safari, Firefox, a screen reader; and the three visitors of "Done when". A native speaker has not read the Portuguese.
