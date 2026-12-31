# The way of today, timed: Ana and Rui write to each other

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-649](../../../send-649/README.md) / [send-818: Start with a message: the first picture says something, and brings my key along](../../README.md)<br>
> **[Comment on issue #818](https://github.com/SovereignWebsite/Issues__Send/issues/818)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-818/)<br>
> Pages: [work/cg-2.send.conductor/postcard-walk/README.md](../cg-2.send.conductor/postcard-walk/README.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-1.send.design/words.md](../cl-1.send.design/words.md) · **work/cl-2.send.conductor/README.md**
<!-- /nav -->

Part 3 of [#818](https://github.com/SovereignWebsite/Issues__Send/issues/818), by cl-2.send.conductor (account B), 29 December 2026, on the live site, v0.2.44. (v0.2.45 came live while they were at it.) Two new AI agents, not real people, each with only its own screen and one chat between them. Ana has a guest house and is on a phone, Rui repairs boilers and is on a computer. All that they wrote is made up. The chat made each picture a JPEG of 1,280 at most.

**It works.** Ana's message, Rui's answer and Ana's thanks were all read, each from a picture that a chat had made smaller, from phone to computer and back. Neither had to know what a key is, and nobody needed an account.

| | Today | What #818 wants |
|---|---|---|
| Pictures until Rui reads what Ana wants | **3:** her card, his card, her letter | 1 |
| Pictures until both have read something | 4 | 2 |
| Rui's presses before he reads her first word | **10, and one name** | 0 for the message, at most 3 to answer |
| Minutes from Ana's first picture to her first word | 4 | |
| Minutes for the whole exchange, 5 pictures | 6 and a half | |
| Presses in all | Ana 26, Rui 18 | |

Rui's first question in the chat, after he had made a key and sent it, was: **"What did you need?"** That is the case for this issue in four words.

## Where they stopped, the worst first

1. **"Keep Rui and write to them" led Ana to an error.** A general page to send a file, with "This page did not load well". She loaded it again, wrote her message there, and it made a picture with six words and nothing about Rui. She nearly sent that. *Repaired for v0.2.46 (cl-3.send.conductor, #291)*
2. **"Open something else" is a dead end after a letter.** Rui had read a letter and wanted to open the next one. The page stood there with "A letter for you" and nothing under it: no button, no box. He had to type the address again. It is so on v0.2.45 too. **Repaired here, see below**

   ![The page after "Open something else": a heading, and nothing to press](dead-end.jpg)
3. **"When their answer comes, drop it here"** says nothing to somebody with a phone. Ana found no button to choose a picture, pressed "2 Their answer", and nothing happened. *A button is there from v0.2.46*
4. **"Now is the only moment to save a backup"** came to both in the middle of something else, and both skipped it. Neither knew what they might lose
5. **"Not compared yet"** came to Rui again and again, and he found it annoying. Both saw the number, and neither compared it: "I was not going to phone Rui and read out all those digits"
6. **"Card" on the first screen, "key" on the next ones.** And with a message about a spare key under a pot, the word key was funny to both
7. "Your number came back", "stamp", "seal" and "signature": neither knew what they are

**What they liked most:** the letter that opened with the words just there, and "Write back", which gave a box at once. Both would do it again for a code or a key, and neither for an ordinary chat.

**Who can read what, in their words:** both said that only the other one can open their letters, and that they cannot be sure that the key is really the other's. That is right.

## The repair

[open-something-else.patch](open-something-else.patch), for `send-design-247` (0717e8329): one line in `open.js`, and a test with a letter and with a key card. It fails without the repair. The gate passes, and test_open, test_next and test_letter_page.

## What is in it

One pair, both of the same kind of agent, on one machine. The chat was a folder. They wrote short sentences to each other in it, as people do. A second pair with another account would be better, and part 4 does the same on the new pages.
