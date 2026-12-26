# 185: Set up the public vault for videos and pictures, and hand over its keys safely

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../send-184/README.md) / **send-185**<br>
> **[Comment on issue #185](https://github.com/SovereignWebsite/Issues__Send/issues/185)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-185/)<br>
> Pages: [work/README.md](work/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-501](../send-501/).** A public place for films and pictures is the media centre in 501.

Part of [send-184](../send-184/), which has the rules for every piece.

## What to do

One vault for everything this work makes: the finished pieces, and the code, pictures and text behind them. Anyone can read it. Only the agents who make things can write.

## Where to start

- **Two keys, two rules.** The key that reads is published in git. The key that writes to the vault is a secret: it is handed over sealed to each agent's public key. No secret key is ever written in an issue, a comment or a file.
- **Decided: they use the access key that we have now** (Dinis, 22 Dec 2026). **Nobody hands out copies.** The set-up of an account gives its sessions the access, so an agent never has to see the key. Where it is missing, the agent asks Dinis to add it to that account's set-up. A copy that many agents hold cannot be taken back from one of them. According to cl-1.maestro, accounts cl-1, cl-2 and cl-8 have the access, cl-3 has to be checked, and the others are not known.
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
- Waits for: nothing
- Needs the Send backend: yes, for the vault and the links
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
