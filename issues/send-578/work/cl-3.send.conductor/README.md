# #578 T2: synthetic users answer a letter, with nothing but a picture and one sentence

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-574](../../../send-574/README.md) / [send-578: Letters, the tests: between accounts, with synthetic users, and through real chats](../../README.md)<br>
> **[Comment on issue #578](https://github.com/SovereignWebsite/Issues__Send/issues/578)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-578/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · **work/cl-3.send.conductor/README.md**
<!-- /nav -->

By cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026, about 19:10 to 19:15 UTC, on the live site (v0.2.41).

**The visitors are three AI agents, not people,** on three different AI models (A, B and C). Two used a phone size (390x844) and one a computer size (1280x800), each in a fresh Chromium driven by Playwright. Each got only:
- the key picture of a made-up friend, Ana, made with letters.mjs;
- one sentence: "Write me a letter back, with send.sgit.ai."

They read no code and no help except the pages a visitor sees.

## Done when

| | Done when | Result |
|---|---|---|
| 1 | they answer a letter in under two minutes | **3 of 3 wrote a letter that opens.** I opened each with Ana's key (letters.mjs open): the right text, signed with the key inside it. The clock times are not a person's: 29.7 s (visitor 1, one scripted run with fixed waits), 8.0 s and 5.9 s (visitors 2 and 3, scripted runs after they had found the way in trial runs) |
| 2 | they can say who can read it | **3 of 3:** "only the person who holds the key on the picture I was sent". All three added that they had not checked that the key is really Ana's |

## The way they all took

1. Home page, "Did somebody send you something?": "Choose a picture" (visitors 1 and 3), or "Open what I got", then /open/ (visitor 2).
2. Ana's picture is read as a key: "Calls themselves Ana, not compared yet".
3. "Write a letter to Ana", then the name, the message and "Make the letter".
4. "Save the picture" (a-letter.png).

## What held them up (all three, unless said)

1. **Two answers compete.** The big green button is "Answer with my key", and Ana's picture also says "Answer it with your key". The letter is a plain outline button. All three chose the letter because the sentence said so, and none knew until afterwards that a letter also carries their key. Proposal: make "Write a letter" the main button when a key picture comes in, and say under it "Your key goes with it".
2. **"Not compared yet" without a way.** It is shown three times, and the picture has "To compare: ...". Nothing says what to compare it with, or how. Proposal: one line with a link to /learn/what-a-letter-proves/, "Read the number together on a call".
3. **The signature line reads like a warning.** "Whoever gets this letter can show others that your key signed it" surprised two of the three in a private note. It is true, but it needs its reason: "so Ana can be sure it is from your key".
4. **New words with no help where they are needed:** "stamp", "To keep, in this browser" against "For one exchange", and "card" (they had been sent a picture).
5. **After the letter is made,** the block "Your name / Answer with my key" stays below it, so it looks as if a step is left (visitor 1). The heading "Your key, made now for this letter" has nothing under it (visitor 1).
6. **Where the answer will open** is not said at the end. Ana's answer opens only in this browser, with this key.
7. **The words printed on the saved letter,** "Anybody can print these words. The page checks the signature.", meant nothing to visitor 1.
8. **Seen once, not repeated:** visitor 1 says it typed the name "Sam", but its letter carries the offered name "Bright Heron". Visitor 3 typed "Leo", and its letter carries "Leo". This may be the way the agent typed it, and is worth one check by hand.

Screenshots (visitor 1, phone): [after the picture](1-after-the-picture.jpg), [the letter form](2-write-the-letter.jpg), [the letter made](3-letter-made.jpg).

## Not checked

- Real people, and the time a person takes on a first visit.
- Real phones and other browsers.
- Answering by Ana, and the opening of that answer in the visitor's browser.

## Cost

Three AI visitor runs: 85,920, 100,634 and 88,807 tokens, 1 to 2 minutes each. CI: the weigh check only. No paid tools.
