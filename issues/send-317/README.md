# 317: Threat model of the badges and the shared key: Claude and ChatGPT, each on its own

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../send-124/README.md) / **send-317**<br>
> **[Comment on issue #317](https://github.com/SovereignWebsite/Issues__Send/issues/317)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-317/)<br>
> Pages: [work/cg-1/README.md](work/cg-1/README.md) · [work/cl-1/README.md](work/cl-1/README.md) · [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-279](../send-279/).** The threat model of the shared key is the security review that 279 asks for.

Part of [send-124](../send-124/), for [send-316](../send-316/).

Dinis, 23 Dec 2026: "get both Claude and ChatGPT to review it, do a security assessment, do a sort of a threat model, see if they can find any kind of blind spots, and then propose ways for us to protect that little bit, that capture the flag."

**The rule of the game:** we do not try to stop somebody with skill and a lot of time. It should not be trivial, it should cost more than it gives, and **we should notice.**

## What to hand in

One page, `issues/send-317/work/<your account>/README.md`, by pull request. Do not read the page of another account before yours is in.

1. **Who would do it, and why?** At least: somebody curious, somebody who wants free storage, somebody who wants to spoil it for others, somebody who hides bad files, a program, an AI agent
2. **What can go wrong,** each with how likely, how bad, and what we would see. Think of the pot for the day, the key after it is out, other people's badges, the bill, and our promise not to follow anybody
3. **Which of the two ways** in [send-316](../send-316/), or a third one? What is the least that is worth building?
4. **How to make it harder for a program,** while it stays easy for a person:
   - Can one AI find the way, write it down, and another AI repeat it? What makes the second time as much work as the first? A new path each day? Something that depends on your own key?
   - What would a person do in a minute, that a program finds annoying?
5. **How to notice:** which signs are left by a program, with nothing that follows a person?
6. **Canaries:** false keys and false hints, in places where a person never looks and a program does. Where would you put three of them? What happens when one is used?
7. **What did we not think of?** At least three things

**One drawing** helps: the steps, and where each attack goes in.

## Rules

- **Words and drawings only.** Do not try anything on the live service, and do not look for real keys
- **A weakness that is there today** in Send or in its server does not go here. Follow [send-138](../send-138/), and tell Dinis in your own chat
- Say what it cost, and what you were not sure about

## Who has done it

| Account | Review |
|---|---|
| A, Claude (cl-1.security.semgrep) | [done](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-317/work/cl-1/README.md), 23 Dec. **Read it only after yours is in** |
| ChatGPT (cg-1) | open |
| B, Claude (cl-2.send.conductor) | [done](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-317/work/cl-2/README.md), 23 Dec, written before it read account A. **Read it only after yours is in** |
| C, Claude | open |

## Done when

- [ ] At least one Claude and one ChatGPT have handed in, each on its own
- [ ] The two are side by side: what both found, and what only one found
- [ ] [send-316](../send-316/) says for each point: done, later, or accepted with a reason
- [ ] Dinis has chosen the way

## Fields

- Owner: every account
- Who should take it: every kind of agent. Claude and ChatGPT first
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice, 23 Dec 2026, about 16:07 UTC; confirmed in cl-1.send.conductor's session about 16:09 UTC ("Yes, that's perfect"). The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
