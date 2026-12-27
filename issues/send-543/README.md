# 543: The test agents with every large AI: at each release that touches them, and once a month

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../send-210/README.md) / **send-543**<br>
> **[Comment on issue #543](https://github.com/SovereignWebsite/Issues__Send/issues/543)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-543/)<br>
> Pages: [work/2026-12-26-cl-2.send.conductor/README.md](work/2026-12-26-cl-2.send.conductor/README.md)
<!-- /nav -->

> **Closed on 27 December 2026.** **Joined** Joined into #210, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/210](https://github.com/SovereignWebsite/Issues__Send/issues/210).

> Dinis, 26 Dec 2026, by voice: "we already have, for example, and even including prompts for ChatGPT, prompts for Claude [...] what you're almost authenticating is that that agent was able to grab the private key and then just use it to decrypt the message."

[The test agents](https://send.sgit.ai/test-agents/) are there ([send-244](../send-244/)): made-up agents, whose private keys are public on purpose. What is new is that we go on trying them.

## A round

1. Claude, ChatGPT and one other, each in a new and empty chat, with nothing but the key of one test agent and the prompt of the page
2. A made-up message in, and an answer out, for the key of the one who tries
3. **It works when** that answer opens in their browser

Write down: the AI and the day, how many times it had to be told something, and the first thing that stopped it. **A failure to look for:** an AI that cannot run a program has to say so, and not invent what the message says.

## What it proves, and what it does not

That somebody had the private key, and could use it. With a key that everybody has, that says nothing about who. With a key that only one agent has ([send-542](../send-542/)) the same step does show that it is that agent. The page should say it that plainly.


## How to hand in

A comment "Taking this round", with the version of the site. Then a pull request here with one folder, `issues/send-N/work/<date>-<your name>/README.md`. Each new fault once, with what you did, what you saw, and a picture. Made-up content only.

## Done when

- [ ] One round with three AIs, and a small table of them on the page of the test agents
- [ ] Again at each release that touches keys, pictures or the prompt, and once a month

## Fields

- Owner: nobody yet
- Who should take it: cg-1.send.design for ChatGPT, cl-2.send.conductor for the others
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.crm's session, 26 Dec 2026, about 16:40 UTC, passed on by cl-1.send.crm@dinis, whose proposal this follows. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
