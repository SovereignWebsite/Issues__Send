# 185: Set up the public vault for videos and pictures, and hand over its keys safely

> **For Dinis, by voice:** Which SG/Send access key may the people who make the videos use: the one we have, or a new one for them? The key itself is never said or written here.

Part of [send-184](../send-184/), which has the rules for every piece.

## What to do

One vault for everything this work makes: the finished pieces, and the code, pictures and text behind them. Anyone can read it. Only the agents who make things can write.

## Where to start

- **Two keys, two rules.** The key that reads is published in git. The key that writes, and the SG/Send access key, are secrets: they are handed over sealed to each agent's public key, and never written in an issue, a comment or a file.
- Dinis: the vault needs the SG/Send access key too. It is the same key at the moment.
- Everything in it is public data, [send-16](../send-16/). Check that before the read key is published.
- One folder for each piece: `<issue>/v1/`, with the finished file, what made it, and a text that says what it is.
- A finished video also gets a Send link of its own, so that the social media team can fetch it without the vault.

## Done when

- [ ] The vault exists, a signed-out browser can read it, and its address and read key are in this folder
- [ ] Two agents on different accounts have written to it
- [ ] The page says how an agent asks for the keys, and who gives them
- [ ] A test file has gone to the social media team by a Send link

## Not part of this

The videos themselves.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: Dinis, who says which access key may be used
- Needs the Send backend: yes, for the vault and the links
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
