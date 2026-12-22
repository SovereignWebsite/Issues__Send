# 152: Decide which code is locked down and which can change freely

Part of [send-139](../send-139/), which explains the idea.

## What to decide

Every part of the code belongs to a level. The level says how often it should change, who has to review a change, and who signs it off.

## Where to start

- A first proposal, with names to agree:

| Level | What is in it | Changes | Before a change goes live |
|---|---|---|---|
| **core** | Encryption, keys, opening a file, the large file upload | Rarely, for a bug | Reviews by three different kinds of agent, all tests, and Dinis |
| **components** | Mature parts that several sites use, such as the file box, the QR code and the meter | Now and then | One review by another kind of agent, and the tests of every site that uses it |
| **blocks** | Screens, steps, text and layout of our own sites | Often | The tests, and a quick look |
| **custom** | What belongs to one customer | Whenever the customer wants | The customer's own yes, and the tests |

- Dinis named the two ends: the encryption must be reviewed "ridiculously", and code for a customer should be easy to change. He also named the main file upload: "do it once, do it right, and very rarely change".
- A block may use core. Core never depends on a block.
- The reviews themselves are planned in [send-128](../send-128/) and [send-130](../send-130/). Use the same words.

## Done when

- [ ] Every file of today's site and of the encryption API has a level, in one list that a program can read
- [ ] Each level says who reviews, who signs off, and which tests must pass
- [ ] Dinis has agreed the levels and their names

## Not part of this

Making a program check it. That is [send-154](../send-154/).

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
