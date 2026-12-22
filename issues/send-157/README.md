# 157: Keep every toggle in one file, with its state in each place

Part of [send-155](../send-155/), which explains the idea.

## What to do

One data file with every toggle: what it does, where it is on, for whom, who looks after it, and when it should be gone.

## Where to start

- It answers three questions, and the strictest answer wins: is it on in this **deployment** (dev, QA, production, a customer's own)? Is it on in this **mode** ([send-63](../send-63/))? Is it on for this **person** ([send-159](../send-159/))?
- A toggle has three states: off, on for some, on for all.
- Start with things that exist, such as vaults or the friendly words, and one new thing.
- Nothing secret goes in the file. Everyone can read it.

## Done when

- [ ] The file has at least three toggles, and a check refuses one without an owner or an end date
- [ ] The same code behaves differently in two deployments because of this file alone
- [ ] A customer's version can have its own values, see [send-116](../send-116/)

## Not part of this

Asking the file from the app. That is [send-158](../send-158/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
