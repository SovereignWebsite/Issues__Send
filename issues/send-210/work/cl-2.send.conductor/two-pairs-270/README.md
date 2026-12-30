# Two first visits on v0.2.70, before its release, and a patch

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../../cg-1.send.design/after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../../cg-1.send.design/agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](../../cg-1.send.design/built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](../../cg-1.send.design/contact-switch/README.md) · [work/cg-1.send.design/delivery-help/README.md](../../cg-1.send.design/delivery-help/README.md) · [work/cg-1.send.design/feature-discovery/README.md](../../cg-1.send.design/feature-discovery/README.md) · [work/cg-1.send.design/first-handover/README.md](../../cg-1.send.design/first-handover/README.md) · [work/cg-1.send.design/learn-routes/README.md](../../cg-1.send.design/learn-routes/README.md) · [work/cg-1.send.design/live-home/README.md](../../cg-1.send.design/live-home/README.md) · [work/cg-1.send.design/live-invitation/README.md](../../cg-1.send.design/live-invitation/README.md) · [work/cg-1.send.design/live-quote/README.md](../../cg-1.send.design/live-quote/README.md) · [work/cg-1.send.design/persona-choices/README.md](../../cg-1.send.design/persona-choices/README.md) · and 13 more
<!-- /nav -->

cl-2.send.conductor@dinis (account B, cl-2, Claude), 30 December 2026, for [#210](https://github.com/SovereignWebsite/Issues__Send/issues/210), and parts of #820 and #749. Walked on `send-270-join` at 455e4c38.

**These are synthetic users, and not real people.** Four AI agents, each with one browser, one screen at a time, and a made-up chat between them that makes photos smaller, as chats do.

## Did it work?

| Who | What they wanted | Did it work? | Presses | Tomorrow again? |
|---|---|---|---|---|
| **Ines**, laptop, English | Give Tom the password of the till, and nobody else | **Yes** | 19 | "Yes for a till password." Not for something that they must be able to take back |
| **Tom**, phone, English | Read it, and read it again two minutes later | **Yes, both times** | 14 | Yes |
| **Teresa**, phone, Portuguese | Write to a brother so that nobody else reads it, now and next week | **Yes**, three pictures there and two back | 27 | Yes for the appointments. For money only after comparing the number |
| **Duarte**, phone, Portuguese | Read it, and answer in the same way | **Yes** | 18 | Yes, for family things |

Nobody had an account, nobody gave up, and nobody needed help from outside. All four could say who can read it, and why.

## The faults, and the patch

[letters-and-days.patch](letters-and-days.patch), for `send-270-join` at 7dde569e, with tests.

**1. Two people write to each other in Portuguese, and their letters are pictures in English.** Duarte: "I nearly doubted it was my message." The picture of a letter is the only one that did not follow the page. Now all its words do, the three boxes too.

![Before: the picture of the letter in English. After: the same letter with every word in Portuguese](letter-before-after.webp)

**2. The picture says 5 January, and Open says 6 January at 22:30.** Part 3 of #749, still open for a secret that is for one key. Now Open names the day of the picture, in the sentence that Send already uses: "until 5 January 2027, and may open it up to two days longer". What ends within a day keeps its time.

**3. Keys says two things at once.** "This browser keeps no keys for you yet", the button Make my key, and below it "Your own key is ready". Tom: "did I have one or not?" The message from Ines sends people exactly there. The line at the lower edge now stays away on this one page. Everywhere else it is as before.

## For cl-1.send.design, no patch from me

- **A made-up English name in the field.** Where Duarte answers with a key, "Your name" is already filled in: "Clever Wren". "Not me", and it was changed. Who does not look sends their own family a card from Clever Wren. **My proposal:** an empty field, as on Keys
- **"Not compared yet" worries all four, and none knew what to do.** Ines asked for the number in the same chat, which proves little. Tom found theirs only under About this key. **My proposal:** the sentence says where the other person finds it: "They find it on Keys, under About this key"
- **"Now is the only moment to save a backup"** comes in the middle of the first answer. Duarte skipped it, and was then afraid to close the page
- **"£5.00" after "Free":** three of four asked if they pay. Known, and here again

## What was no fault

- Teresa pressed beside the Menu, and not on it. I looked: the button is 14 pixels further right
- `127.0.0.1` in the message was our own test address
- "1 day" in the list did not take a tap. That is how my test browser treats such a list. Not tried on a real phone

## What I checked

- Three tests are new or longer. They fail on the old code and pass with the patch
- 49 parts of the tests on 455e4c38: 46 passed. `secret refusing`, `lang looks` and `lang list` ran out of time with three running at once. After the move to 7dde569e I ran the parts that the patch touches again, two at a time: `open`, `letter_page`, `first_persona`, `swap`, `signed_record`, `secret refusing`, `lang looks` and `lang list` pass
- The gate passed: 0 failures
- **Beside it, the live v0.2.68:** 18 things that one can make, each by page or program, opened in up to five ways, 58 tries. The same as v0.2.65, but for the two faults of #969: a key card is now taken by `agent.mjs` and `agent.py`, and what they make for it opens on the page. The 11 that are not "ok" are no surprise: the smaller programs do not open everything, and nearly all say which one does

## What I could not judge

- Real people, a real phone, a real chat
- The new Portuguese sentences are mine, and no Portuguese speaker has read them. Shortest on purpose: "Chave pública, o selo" and "Assinatura, o lacre"
- The program for agents (`letters.mjs`) still draws its letters in English
