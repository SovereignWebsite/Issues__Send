# 201: Count people who come back, without knowing who they are

> **For Dinis, by voice:** May the person's own browser remember that it has been here? It would tell us only "new" or "came back", and nothing about who.

Part of [send-200](../send-200/).

## What to find out

Repeated visits need some kind of memory, and we promise not to track anyone. This finds a way that is honest.

## Where to start

- **Proposed:** the browser keeps one small note of its own: the month of the last visit. Our page reads it there, and sends one word: *new*, *this month* or *earlier*. No number that follows a person, and nothing that joins two visits.
- **This would change something that we said.** The [threat model](https://newsroom.sgit.ai/articles/a-threat-model-for-send.html) says that we store nothing on the device for statistics. So the text changes first, with a switch to turn it off. Somebody who knows the law has to look at it.
- In "This tab", where we promise that nothing is kept, we do not do it. Those visits are "not known".
- The other way is to count without memory, by what people do: a second secret sent in the same visit.
- A person with two devices looks like two people. Say that next to the number.

## Done when

- [ ] Dinis has chosen the way
- [ ] What is stored and what is sent are both shown to the person, in one sentence each
- [ ] A test proves that two visits by one person cannot be joined from what we receive

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-179](../send-179/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
