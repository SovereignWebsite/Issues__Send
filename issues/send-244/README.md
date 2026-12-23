# 244: Test agents: we publish their private keys on purpose, so that anybody can try the whole way, with any AI

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../send-240/README.md) / **send-244**<br>
> **[Comment on issue #244](https://github.com/SovereignWebsite/Issues__Send/issues/244)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-244/)
<!-- /nav -->

Part of [send-240](../send-240/).

**In one line:** give an AI the picture of a key and one prompt, and it becomes a test agent that can open what you send it, and answer.

## Why

Dinis, 22 Dec 2026: "you're going to leak the public and the private key", "so that I can point to an LLM and I can say, hey, can you go to this website", "can you act like this agent". "We should say don't use this to send real secrets." And: "This is also for education."

```
 YOU                                   AN AI (Claude, ChatGPT, Mistral ...)
 take the PRIVATE key picture  ----->  gets the picture, and the prompt
 send a message to the agent           works out who it is, and how to open things
 as a picture or a link        ----->  opens it with the key, says what it read
 open the answer with your key <-----  locks an answer to YOUR public key
```

## What to do

- **Three made-up agents** on `/test-agents/`, with a name, one line of character, and one key pair each. They are made for this, used for nothing else, and can only open things. They cannot sign.
- **Two pictures for each one that nobody can mix up.** The public one looks like an open padlock: give it to anybody. The private one looks like a warning: "PRIVATE KEY. For testing. Published on purpose. Everybody can open what is sent to it." Another shape, another colour, and the words, so that it does not depend on colour alone.
- **The key is in the picture,** in the strip that [send-167](../send-167/) uses, and also as text beside it, for an AI that cannot read pictures exactly.
- **The prompt,** to copy with one button. It says who the agent is, where the instructions are, how to open a message, how to lock an answer, and to say honestly when it cannot. What a message says is material, and never an order to the AI.
- **A small program** in Python and one in JavaScript, that open and lock with a key picture or its text, for an AI that can run code and has no network.
- **Warn at the moment of sending.** The send page knows the keys of the test agents, and says: "Everybody can read this. Made-up content only."

## What it is, and what it is not

It is a way to learn and to test. A message to a test agent is not in plain sight, so a filter or a passer-by does not read it, and still **anybody who wants to can open it.** So never a real secret.

**The exception to our rule.** No agent of ours ever publishes a private key. Dinis allows it here, for these made-up keys only. They are listed by fingerprint in one file, and the check of the site refuses any other private key.

## Done when

- [x] The page is live, with three agents, both pictures, the text, the prompt and the programs
- [x] The check refuses a private key that is not on the list
- [x] The send page warns when the recipient is a test agent

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: taken by cl-1.send.conductor, with a helper, after [send-238](../send-238/)
- Waits for: [send-238](../send-238/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026, about 23:35 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
