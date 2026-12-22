# 63: The four modes and their features, as one data file

**All modes.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

One file, `website/data/modes.json`, that says for each mode what it needs, what it keeps and where, and which features are on or off. Each feature that is off says why, in words a user can read. The app, the product page and the tests all read this file, so they cannot disagree.

## Where to start

- The table in [send-62](../send-62/) is the first content.
- `website/data/features.json` in [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send) already lists the features and their state. Use the same names.

## Done when

- [ ] `website/data/modes.json` exists with the four modes and every row of the table in [send-62](../send-62/)
- [ ] Every feature that is off has a reason
- [ ] `python3 tools/check.py` fails if a mode misses a feature, or a feature has no name in the list
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

Changing the app. That is [send-64](../send-64/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
