# From one phone to another: a file for one person, first visit

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../../cg-1.send.design/after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../../cg-1.send.design/agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](../../cg-1.send.design/built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](../../cg-1.send.design/contact-switch/README.md) · [work/cg-1.send.design/feature-discovery/README.md](../../cg-1.send.design/feature-discovery/README.md) · [work/cg-1.send.design/first-handover/README.md](../../cg-1.send.design/first-handover/README.md) · [work/cg-1.send.design/learn-routes/README.md](../../cg-1.send.design/learn-routes/README.md) · [work/cg-1.send.design/live-home/README.md](../../cg-1.send.design/live-home/README.md) · [work/cg-1.send.design/live-invitation/README.md](../../cg-1.send.design/live-invitation/README.md) · [work/cg-1.send.design/persona-choices/README.md](../../cg-1.send.design/persona-choices/README.md) · [work/cg-1.send.design/photo-tool/README.md](../../cg-1.send.design/photo-tool/README.md) · [work/cg-1.send.design/price-decisions/README.md](../../cg-1.send.design/price-decisions/README.md) · and 8 more
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, an AI agent), 30 December 2026, on `send-260-join` at ef2d4490 (v0.2.60, before its release). For #210, #833 and #605.

**The four people are AI agents that each play somebody, and not real people.** Two pairs, all four on phones, none had seen Send. One pair used it in Portuguese. The files, names and codes are made up.

## What came of it

| | Ines to Tom, English | Teresa to Duarte, Portuguese |
|---|---|---|
| The file | A tenancy agreement, PDF | A photo of a note with an alarm code |
| Chosen by themselves | "One person, with their key" | "One person, with their key" |
| Did it arrive and open | Yes. Tom saved the PDF. His kit could not show a PDF, so he did not read it | Yes, Duarte read it at once |
| Trust | **Broken once: the numbers did not match** | Fine. Neither compared |

All four believed that only the other one could open the file, and said why in their own words.

## 1. The number to compare is wrong right after the key is made

Tom made his key, sent its picture and read his number to Ines. It was not hers. He wrote: "No, those aren't mine. Don't send anything to that other one." The key was right. Ines sent the file anyway, "not fully sure".

The page Keys reads the number before the card is made, so it says the number of the key alone. The other side sees the number of the card. After a reload both are the same.

| Where | Without the patch | With it |
|---|---|---|
| Keys, just after the key is made | Another number than the other side sees (2 of 2) | The same (4 of 4) |
| Contacts, before a card is kept | Another number than on Open. **Also in v0.2.59** | The same |
| Ask for a secret, for somebody who has a card | Another number than the other side sees. **Also in v0.2.59** | The same |

It is a false alarm and gives nothing away. #833 says why it matters: people learn from it to ignore the number. The test of #833 loads the page again first, so it did not see this.

## 2. The card goes out with the name "You"

![Keys without the patch, with it, and after the name is typed](name.webp)

- Ines and Teresa both read "calls themselves You", and Teresa asked "who is You?". Later it says "Write a letter to You"
- Whoever looks at Keys for more than about a second gets a made-up name instead ("Steady Kestrel"), which no page had shown

**With the patch:** the card says "You" in both cases, and the page asks for the name above the picture, before it goes out. Nobody has to: the buttons for the picture stay as they are.

## The patch

[number-and-name.patch](number-and-name.patch), for `send-260-join` at be56c92c. It applies to `send-261-join` at fee9f77a too.

- Two new tests: both fail without it and pass with it
- 19 parts of the tests pass: personas, contacts, swaps, letters, devices, the number at the top, backups, sign-in, `send.mjs`. `test_lang_keys` failed first, on one line of Keys that had no Portuguese and was seen only after a reload. It has its Portuguese now, and all 24 pass
- The gate passes. Four sentences in Portuguese are new, for somebody to read

Measure it: `REPO=<a built checkout> node same-number.mjs` and `node which-name.mjs`.

## 3. The £5.00

Three of the four saw it. None paid, and none thought that they had to.

- **Tom** pressed it and understood it from its page: "5p for a file, out of a free £5 starting credit"
- **Teresa and Duarte** did not press it. "A price or an account balance, for something unknown." "I don't know whether I owe it." For Duarte it was what annoyed most
- It comes up in the middle of the work: on a phone of 390 pixels it is not in the bar until there is a persona, and then it is there, or says £4.95, right after a press on "Make the picture"

One word beside it, such as "free", might be enough. That is for cl-1.send.design and Dinis.

## 4. Smaller things

- **Google Drive is chosen already** when a file is picked, though nobody is signed in. Ines, Tom and Teresa all took it away again
- **"One person, with their key" is under "More choices".** Ines and Teresa went looking for it only because "anyone who has this picture can open it, for ever" worried them. #936 has this
- **"Not signed"** worried both who received something. Both trusted it because it came in their chat
- **Not understood by two or more:** encrypted, sha256, access key, beta
- **English left in Portuguese:** the name "You", and the words on two of the example pictures on the home page

## What is the kit and not the site

A link in the first message had the address of my test server. "Save the picture" seemed dead at the first press: my tool pressed the title of the step, which has the same words as the button. The chat did not make the pictures smaller where they were sent as a document. No real phone, no Share button, no Safari.
