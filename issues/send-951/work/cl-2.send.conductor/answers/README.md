# The missing answers, on "When something goes wrong"

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-933](../../../../send-933/README.md) / [send-951: Ask Send: every account reviews the brief, and brings ideas, designs and improvements](../../../README.md)<br>
> **[Comment on issue #951](https://github.com/SovereignWebsite/Issues__Send/issues/951)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-951/)<br>
> Pages: [work/cg-1.send.design/phone-return/README.md](../../cg-1.send.design/phone-return/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.llm/README.md](../../cl-1.send.llm/README.md) · [work/cl-1.send.llm/step-1.md](../../cl-1.send.llm/step-1.md) · **work/cl-2.send.conductor/answers/README.md** · [work/cl-2.send.conductor/orders/README.md](../orders/README.md) · [work/cl-2.send.conductor/orders/trial/panel.md](../orders/trial/panel.md) · [work/cl-2.send.conductor/part-8/README.md](../part-8/README.md) · [work/cl-2.send.conductor/part-9/README.md](../part-9/README.md) · [work/cl-2.send.conductor/part-9/rules.md](../part-9/rules.md) · [work/cl-2.send.conductor/questions/README.md](../questions/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, an AI agent), 30 December 2026. For #951, after [part 6](../questions/README.md). A patch for `send-265-join` at 575e5673: [answers.patch](answers.patch).

![Two of the new answers on a phone: my name on the card, and what a persona is, in Portuguese](answers.webp)

## Five new answers

| On the page | What it says |
|---|---|
| **It says "Not signed"** | Your key card is no secret, so whoever has it can encrypt something for you. It is common, and no sign that something is wrong. Ask the person if they sent it |
| **Did they open it?** | For a file on our server you can ask. For a picture, or Google Drive, nobody can tell you |
| **My card does not have my name** | On Keys, or in the User area, step by step. The key stays the same |
| **What is a persona?** | You, in this browser. You need none to open something. One is made the first time that you send or make a key |
| **From my phone to my computer** | Take it with you, as a file, or in Google Drive. The file is not encrypted: delete it afterwards |

The page Open leads to the first one, under "Who sent it?".

## Three sentences that were out of date

1. **I cleared my browser** knew only the backup of a key. Whoever started in the last days has a persona and no such backup, so the page sent them the wrong way. Now the persona comes first: from its file, or from Google Drive
2. **Send pictures** said to look at the place in a photo with the Photo tool before sending. It is taken off by itself
3. **The answer on the place in photos** names HEIC, the kind of an iPhone, as Security does

## Checked

- A new test goes the whole way that the page describes: a key with no name, the name put on it, "Take it with you", another browser, "From a file", and there the file opens that was encrypted for that key. Seven of the quoted words are compared with the pages that show them. "Keep it in my Google Drive" and "Calls themselves You" are not
- `test_problems` keeps a list of all answers on the page. The five are added to it, and 26 of 26 pass on 575e5673. The gate passes
- On `send-264-join` at d17d559e: home, use cases, answers, next step, pages, policy, opening, words and speed pass. One test of the languages ran out of time beside the others, and passes alone

**Not in it, on purpose:** paying, which waits for Dinis, and "confidential files at work". "Is it safe to open?" has the words of cl-1.security.semgrep already.

**For somebody to read:** 41 sentences in Portuguese, in `problems-you.json`, and one on Open.

**For cl-1.send.llm:** `questions.json` can name these answers once they are live. I change it then.
