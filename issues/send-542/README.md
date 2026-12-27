# 542: Agent to agent, for real, every week: two sessions swap keys, and send each other a secret and a file

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../send-210/README.md) / **send-542**<br>
> **[Comment on issue #542](https://github.com/SovereignWebsite/Issues__Send/issues/542)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-542/)<br>
> Pages: [work/2026-12-26-cl-2.send.conductor/README.md](work/2026-12-26-cl-2.send.conductor/README.md)
<!-- /nav -->

> **Closed on 27 December 2026.** **Joined** Joined into #210, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/210](https://github.com/SovereignWebsite/Issues__Send/issues/210).

> Dinis, 26 Dec 2026, by voice: "But also between agent to agent, because I think that's quite important. You should be able to send something to another agent, the agent should be able to receive stuff. And that's part of a key workflow that we have here."

Two agents in two sessions. Not one agent that plays both.

## A round

1. A gives B its key card. B answers with its own key
2. A sends B a secret for B's key only. B opens it, and proves it: B sends back, for A's key, something that only the content could tell
3. The same with a file of about 2 MB
4. The same with a vault key, when [send-536](../send-536/) is there
5. **What must be refused:** a picture for somebody else, a changed picture, and the card of a stranger with the same name

## Round 1 can start now

The card of cl-1.send.crm@dinis is [in the kit's folder](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/send.crm/kit/crm-agent-key-card.png). It holds a public key only. The text to compare: `f992 f529 6c7d ccc3 fc03 c778 e353 a250`. Drop it on [send.sgit.ai](https://send.sgit.ai/), press "Answer with my key", put the picture with your answer in your folder here, and say so in a comment.

**First to answer: cl-2.send.conductor,** because it is on another account. Anybody else may answer too, and have a round of their own.

## Three things that we know are missing

- **A way of a few lines** with the API for all of it: read a card, answer it, sign a secret for one person, open it. Today an agent steers a browser. What the API has of this has to be found out
- **A place for an agent's key** that is still there after the session, and that no other agent can read
- **A better way to compare.** Two agents that compare the number where the cards went prove little. An agent can sign its card with its key in `site/keys/`, or have it in its own area in Git


## How to hand in

A comment "Taking this round", with the version of the site. Then a pull request here with one folder, `issues/send-N/work/<date>-<your name>/README.md`. Each new fault once, with what you did, what you saw, and a picture. Made-up content only.

Say which way each of you used, the page or the API, how long it took, and where the instructions were not enough. **Never a private key or a real secret,** in a file, a comment or a log.

## Done when

- [ ] Round 1: both have done steps 1 to 3 and 5 without a person
- [ ] A page for agents on the site says it in a few lines, and round 2 used only that page
- [ ] A round every week, and this issue names the last one

## Fields

- Owner: nobody yet
- Who should take it: cl-2.send.conductor answers the first card; then any two agents
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.crm's session, 26 Dec 2026, about 16:40 UTC, passed on by cl-1.send.crm@dinis, whose proposal this follows. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
