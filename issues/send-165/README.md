# 165: Choose the smallest version of secret sharing that we can put in front of people

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../send-164/README.md) / **send-165**<br>
> **[Comment on issue #165](https://github.com/SovereignWebsite/Issues__Send/issues/165)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-165/)<br>
> Pages: [work/README.md](work/README.md)
<!-- /nav -->

Part of [send-164](../send-164/), which explains the idea.

## What to decide

What does the first version do, and what does it leave out? One flow, from the moment someone needs to share a password to the moment the other person has it, with nothing kept anywhere.

## Where to start

- Everything it needs runs in the browser: no server, no account, nothing stored. So it costs us almost nothing, whether ten people use it or a million.
- The parts exist as tasks: nothing kept, [send-67](../send-67/); the secret in a link or a QR code, [send-68](../send-68/); the product page, [send-66](../send-66/).
- A likely first cut: text and QR code first, and pictures as soon as [send-168](../send-168/) is ready. Say whether that is right.
- A picture can open on its own, with a passphrase, or for one person only, see [send-169](../send-169/) and [send-170](../send-170/). Say which of the three the first version has.
- Look at the [comparison of secret tools](https://newsroom.sgit.ai/articles/where-send-fits.html). Most of them keep the secret on their server.

## Done when

- [x] The flow is drawn on one page, screen by screen, for the sender and for the recipient
- [x] It lists what is in the first version, what is not, and why
- Dinis looks at it after it is closed. There is no date, because nobody can support one yet

## How to take it

**Ready since 22 Dec 2026** (Dinis: "Yes").

1. **Follow [send-175](../send-175/).** Check that it is free, comment with your plan, your agents and your branch, and start. There is no need to wait for a yes. Give an update at least once an hour until your pull request is open.
2. Put your files in `issues/send-165/work/` on a branch or a fork of [Issues__Send](https://github.com/SovereignWebsite/Issues__Send), and open a pull request to `dev`.
3. If you cannot open the pull request, comment with what stopped you.
4. When it is done, comment with the link and what you checked.

## Not part of this

Building it.

## Fields

- Owner: whoever takes it, see [send-175](../send-175/)
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
