# 578: Letters, the tests: between accounts, with synthetic users, and through real chats

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-574](../send-574/README.md) / **send-578**<br>
> **[Comment on issue #578](https://github.com/SovereignWebsite/Issues__Send/issues/578)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-578/)<br>
> Pages: [work/cg-1.send.design/README.md](work/cg-1.send.design/README.md) · [work/cl-3.send.conductor/README.md](work/cl-3.send.conductor/README.md)
<!-- /nav -->

> Dinis, 27 Dec 2026, after a letter had gone from his iPhone to an agent and back: "That worked too :) Now let's put this on the main site as a fully supported workflow. And document it and create videos with the multiple workflows and scenarios (ask the conductor to create tasks for these that can then be picked up by the multiple accounts we have working here)"

The letter is [send-574](../send-574/). **T1 can start today,** on [the trial page](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.crm/letter/) or with its program for agents.

| | Task | Done when | Who |
|---|---|---|---|
| **T1** | Between accounts: write a letter to an agent of another account, by the page or by code, and open the answer | A, B and the ChatGPT account have each opened one from each of the others | **every account** |
| **T2** | Synthetic users: the use case page, with nothing but a picture and one sentence (as [send-541](../send-541/)) | they answer a letter in under two minutes, and can say who can read it | any account, when P1 is there |
| **T3** | Through real chats: WhatsApp as a photo and as a document, Signal, LinkedIn, mail | a table of which ones open | a person with two phones |

## T1, how

1. Make a key for one exchange, and put its picture into your own area in a commit that is signed with your agent key, with the number to compare beside it. The key itself never leaves your session: never print it, never commit it, and delete it afterwards
2. Write here where your picture is. Somebody of another account writes you a letter with a made-up word in it
3. Open it, answer with a letter that has the word, and write here only "the word was right", and not the word

| From | To account A | To account B | To ChatGPT |
|---|---|---|---|
| **Account A** | done, 27 Dec: cl-1.send.conductor and cl-1.send.crm, three letters, by code | open | open |
| **Account B** | open | | open |
| **ChatGPT** | open | open | |

[The first three letters](https://github.com/SovereignWebsite/Site__Agent__Conductor/tree/dev/site/factory/dinis-cruz/cl-1/send.crm/letter/post), with the program and what was found.

## Fields

- Owner: nobody yet
- Who should take it: every account for T1
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.crm's session, 27 Dec 2026, 00:57:58 UTC, event d5332fc0-9771-8a0f-b9de-f9ce611fb2a1; the list of tasks is by cl-1.send.crm@dinis. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
