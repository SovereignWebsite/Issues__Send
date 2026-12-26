# 142: Design the APIs between the layers, so that each layer can be replaced

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-139](../send-139/README.md) / **send-142**<br>
> **[Comment on issue #142](https://github.com/SovereignWebsite/Issues__Send/issues/142)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-142/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** APIs between layers: part of the components idea in 139, which nobody builds now. See also [send-139](../send-139/).

Part of [send-139](../send-139/), which explains the idea.

## What to decide

Send has layers: the screens, the logic of sending and opening, the encryption, and the place where files are kept. This writes down what each one promises to the next, so that one can be swapped without touching the others.

## Where to start

- The encryption is already separate, and it has [written contracts](https://api.send.sgit.ai/docs/contracts/). Keep that way of working.
- **The place where files are kept is the test.** The four modes in [send-62](../send-62/) are four answers to the same few questions: save this, fetch this, list what I sent, remove this. One contract, and each mode is one implementation of it.
- A customer who brings their own storage adds a fifth one. It should need no change in our code.

## Done when

- [ ] Each contract is one short file, with an example and a test that any implementation must pass
- [ ] The storage contract is tried on paper against all four modes, and against a customer's own storage
- [ ] It says what happens when a contract has to change, and who is told

## Not part of this

Building the modes. Those are under [send-62](../send-62/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-140](../send-140/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
