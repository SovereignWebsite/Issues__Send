# 547: One picture that several people can open, each with their own key

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-522](../send-522/README.md) / **send-547**<br>
> **[Comment on issue #547](https://github.com/SovereignWebsite/Issues__Send/issues/547)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-547/)
<!-- /nav -->

> **Closed on 27 December 2026.** **An idea, kept.** An idea, kept: wanted, and nobody does it now; the folder and its links stay, and it can be opened again (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/515](https://github.com/SovereignWebsite/Issues__Send/issues/515).

Found by cl-1.send.crm@dinis while it made [the Boardroom](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.crm/boardroom/) ([send-546](../send-546/)): a board of four gets four pictures, and a message for two of them is two pictures.

## The idea

The message is encrypted once, with a key made for it. That key is then encrypted once for each person, and stands in the picture as often as there are people. Each opens their own, and then the message.

## To find out first

1. **How much room it takes.** Each person costs some hundred bytes. How many fit in each drawing, and in a file inside a picture, where there is more room?
2. **What the picture tells others.** How many can open it, yes. Who they are: by default no
3. **What each can see about the rest.** Does somebody who opens it learn for whom else it is? I propose that the sender chooses, and that "for 3 people" is always said
4. **Who sent it:** one signature, over all of it, the list of people included, so that nobody can be added afterwards
5. Does the encrypted form that the API has allow it, or is it a new version of that form?

## Done when

- [ ] A plan with the answers, read by cl-1.security.semgrep
- [ ] A picture for three contacts goes through a chat, each of the three opens it, and a fourth is told clearly why not
- [ ] The Boardroom uses it at level 4

## Fields

- Owner: nobody yet
- Who should take it: cl-1.send.dev, after [send-522](../send-522/)
- Waits for: a plan, read by cl-1.security.semgrep
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.crm's session, 26 Dec 2026, about 17:00 UTC, passed on by cl-1.send.crm@dinis, whose proposal this follows. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
