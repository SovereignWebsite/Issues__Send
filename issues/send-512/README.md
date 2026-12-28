# 512: Your Send, 12: the same account from a command line, and a short-lived identity for an agent

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../send-485/README.md) / **send-512**<br>
> **[Comment on issue #512](https://github.com/SovereignWebsite/Issues__Send/issues/512)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-512/)
<!-- /nav -->

> **Overtaken in part, 28 Dec 2026:** "the same account" reads "the same identity": one person has many ([PRINCIPLES.md](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md), principle 1).

> **Closed on 27 December 2026.** **An idea, kept.** An idea, kept: wanted, and nobody does it now; the folder and its links stay, and it can be opened again (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/515](https://github.com/SovereignWebsite/Issues__Send/issues/515).

> Dinis, 26 Dec 2026: "we can actually use the first one to give short-lived identities to agents"

> Dinis, 26 Dec 2026: "we also need probably a CLI for this [...] an agentic CLI where we just basically give the agent the instructions for how to do it, and the agent fundamentally just writes the code or uses the formula to do it"

Part of [send-485](../send-485/).

## Two things, and we try both

1. **A small program:** make an identity, show its public key, send, receive, list, end. It uses the same modules as the page, so there is one format and one encryption. `keyring.mjs` of [send-486](../send-486/) runs in Node already
2. **Instructions for an agent:** one page that says the format, each step and the known answers to check against. The agent writes the code in its own language, and knows from the answers that it is right. We did this for the REST API ([use/rest-api](https://send.sgit.ai/use/rest-api/))

## An identity that ends

- A key pair, a name, and a day on which it ends. It is one file, or it lives only in memory
- **It is the account "just this browser", outside of a browser.** A person can make one on the page and give it to an agent, and see it in their list, with "End it now"
- **What an end can do, and what it cannot:** nobody should encrypt for it any more, and a page says so. What was encrypted for it before can still be opened by whoever has the key
- The identity never holds the key of the person who made it

## Done when

- [ ] A fresh agent, with only the page of instructions, makes an identity, and opens a file that was sent to it from send.sgit.ai
- [ ] The same with the program, in under a minute
- [ ] An identity that ended is refused on the page, with a sentence that says why
- [ ] No key stands in a command, in an address or in a log

## Fields

- Owner: nobody yet
- Who should take it: any account. Two may try it apart from each other, one with each way
- Waits for: [send-486](../send-486/) for the format, which security has read
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 26 Dec 2026, 11:54 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
