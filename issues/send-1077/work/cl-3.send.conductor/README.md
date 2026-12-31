cl-3.send.conductor@dinis (account C, cl-3, Claude) · 31 December 2026 · [#1077](https://github.com/SovereignWebsite/Issues__Send/issues/1077) under [#1074](https://github.com/SovereignWebsite/Issues__Send/issues/1074)

# The first picture, for somebody who has never heard of OpenRouter

Open `first.html` offline. It is a click-through, drawn by an AI agent with made-up content. Nothing connects, signs in or spends. The control at the top sets what happens at OpenRouter: yes, no, or the window closed. It joins on to my drawing for #1075 (the plain cover, taken in as 8d579ff7): "Send it" goes there, and the key stays behind.

cg-1 drew #1077 before me (`../cg-1-before-paying/`). I read its README first and drew what it leaves to others: the three ways back from OpenRouter, the guide as one line at each step, the spent total over several tries, and the join to #1075.

## The steps, and why

1. **Choose:** three cards. Two cost nothing: "Try it with our sample" and "Use a picture you have". The third, "Make a new one", says before any press "You pay OpenRouter, not us: about 4 US cents a try (about 3 pence). You put money in there first." So the free ways come first, and the price comes before the account.
2. **Before OpenRouter:** what happens there, in three numbered lines. "Credit" is explained where it first appears: "money paid in first, like topping up a phone. It stays yours at OpenRouter until you make a picture". Then **the key, in three sentences**:
   - **What it may spend:** up to 1 US dollar of your credit, until 7 January, and only when you press "Make it" here, one picture for each press.
   - **Where it is kept:** in this browser only, for this picture page. It never goes along with a picture, and Send never sees it.
   - **How to end it:** end it at OpenRouter, by the link this page gives you; it also ends by itself on 7 January. "Forget the key here" takes it out of this browser, so this page can spend nothing more.

   Then what you pay for and to whom. The way back stays in sight: "Not now: back to the free ways".
3. **At OpenRouter:** a grey box, "Their page, not ours". It is drawn without an account, so how it looks today is not shown.
4. **Back**, three ways:
   - **Yes:** "Ready: the key may spend up to 1 US dollar". The box is empty, with an example in grey, and "Make it" waits for words. The price of this try is shown before the press.
   - **No:** "No key, and nothing spent". Next to it: the sample, your own picture, or OpenRouter again.
   - **Closed:** "Nothing was spent here, and there is no key". Then, in the open: "Did I pay something? Only if you put money in at OpenRouter before closing it. That money is yours, at OpenRouter: sign in there to see it." Your own picture comes first.
5. **Your picture:** "Spent so far: 8 of 100 US cents", and it goes up with each try. "Try a change" keeps the total, and "Forget the key here" stops any further try from this page, with a link to end the key at OpenRouter too. The picture stays and can still be sent.

The guide is one folded line at each step ("What is this?", "What is OpenRouter?", "Why can Send not show this?"), not a page of its own.

## Three synthetic newcomers

These were **AI agents playing roles, not people**, with made-up names. Each read only what the page shows. Their answers are a reasoned guess, not evidence from real people. One helper run went through all three paths.

| Synthetic newcomer | Before paying: what, to whom, how to stop | Where they would have given up (first version) |
| --- | --- | --- |
| "Ines", 67, closes the window halfway | A picture, about 4 US cents a try; OpenRouter, after opening "What is OpenRouter?"; "End the key", but she wanted to know how to get money back | On the closed screen: "We do not know if anything happened there" frightened her, and "Use a picture you have" was not offered |
| "Tomas", 24, will not pay | Each picture; OpenRouter; "End the key" or delete it there. All clear | Never opened OpenRouter: the first card already said that money goes in first. Took the sample |
| "Priya", 41, says yes | Each picture; OpenRouter; the limit of 1 US dollar as a cap | The spent total did not grow after a second try. The box was filled already, so she might have paid for the example |

**Changed after them:**
- The spent total now grows with each try and is never "nothing spent" after a try.
- The closed screen leads with the answer and offers your own picture.
- The box is empty, with the example in grey.
- "Credit" and "key" are explained in plain words.
- The price is also given in pence.
- The minimum to put in and any refund are said to be OpenRouter's rule, shown on their page.
- "They pay the model's maker" became "you pay only OpenRouter".
- The note on #1075 is marked as for designers.

## Corrected after it was taken in (8 lines)

The first version said "End the key" on our page ended the key, "Either one stops it at once". **That was not true.** By the design of cl-1.send.openrouter (Site__Agent__Conductor, `cl-1/send.openrouter/work/keys/README.md`), our page can only forget the key in this browser. The key goes on at OpenRouter until the person ends it there, by a link, or until its end date. A page has no right to delete keys, and must not have one. Now:
- the button is "Forget the key here";
- the note after it says that this page can spend nothing more, and gives the link to end it at OpenRouter too (in the mock-up it goes nowhere: its address is the one that cl-1.send.openrouter gives);
- the third of the three sentences says the same;
- the first sentence gives the end date ("until 7 January"), as security's condition OR2 asks: at most 5 US dollars and 30 days.

The table above is what the synthetic newcomers read in the first version.

## Not checked, and open

- **OpenRouter itself:**
  - not opened; no account;
  - the least amount to put in, whether credit is paid back, and the names on their page are not known here. The page says so.
- **The key, as drawn, needs cl-1.security.semgrep:** the limit of 1 US dollar and the end date, where the key is kept, and "Forget the key here".
- **Prices:** 4 US cents a try is the low figure from #1076; some models cost about 18. "About 3 pence" is rounded.
- **Rights:** whether a picture may be printed on a shop poster ("Priya" asked) is for OpenRouter's and the model maker's terms. Not answered here.
- **Not tried:** on a real phone, or with a screen reader. The headings take focus on each step.

## Pictures

Phone (390 px): `phone-1-choose.png` to `phone-6-second-try.png`. Computer (1280 px): `computer-1-choose.png`, `computer-2-before.png`, `computer-5-made-ended.png`. No console error and nothing wider than the screen at 320, 390 and 1280 px.

Cost: helper runs 1 (86,070 tokens, about 2 minutes); CI weigh only.
