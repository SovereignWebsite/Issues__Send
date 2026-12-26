# 245: The round trip: drop a key on an AI, send it a message as a picture, and get an answer (every account, once)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../send-240/README.md) / **send-245**<br>
> **[Comment on issue #245](https://github.com/SovereignWebsite/Issues__Send/issues/245)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-245/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** The round trip with every AI was tried once, and nobody is repeating it now. See also [send-410](../send-410/), [send-240](../send-240/).

Part of [send-240](../send-240/).

> **Every account does this one, once it is ready,** with the label `every-account`.

## The question

Can a person drop the picture of a key on an AI, with a short prompt, and can the AI work out everything else?

## The test

1. **Give the key.** Drop the private key picture of a test agent on the AI, with the prompt from the page. Nothing else.
2. **Does it know?** It says who it is, what kind of key it has, and that the key is public on purpose.
3. **Send it something.** On send.sgit.ai, lock a made-up message for that agent, and drop it on the AI **as a picture.**
4. **It opens it,** and says what it read.
5. **It answers.** It locks an answer to your public key, and you open it on send.sgit.ai.
6. **Again, with a link** in place of the picture, and then with the text of the key.

## Write down

For each step: worked, worked with help (say which), or did not work, with what the AI said. Which AI, could it run code, could it reach the web. How many minutes, and what it cost.

## Done when

- [ ] Every account has done it, with at least Claude and ChatGPT
- [ ] There is one table: which AI can do which step, by picture, by link and by text
- [ ] The prompt was changed with what we learned, and one AI did all six steps without help

## Fields

- Owner: not set
- Who should take it: every account, once each
- Waits for: [send-244](../send-244/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026, about 23:35 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
