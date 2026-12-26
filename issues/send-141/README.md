# 141: Map today's code of send.sgit.ai into components and layers

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-139](../send-139/README.md) / **send-141**<br>
> **[Comment on issue #141](https://github.com/SovereignWebsite/Issues__Send/issues/141)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-141/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Map today's code into components: part of the components idea in 139, which nobody builds now. See also [send-139](../send-139/).

Part of [send-139](../send-139/), which explains the idea.

## What to find out

A list of the parts that today's pages are made of, and where the lines between them should be. It becomes one small issue for each part.

## Where to start

- The code is small: seven files and about 480 lines, in `website/assets/app/` in [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send). None of it is a web component today. Each file mixes what a page shows with what it does.
- Some parts are on more than one page, such as the box for a file, the link with its QR code, and messages. Those come first.
- [send-112](../send-112/) makes the same list from the design side. Use the same names.

## Done when

- [ ] Each part has a name, a job, what goes in and what comes out
- [ ] The parts that other sites of ours could use are marked
- [ ] There is an order: which to convert first, and why

## Not part of this

Writing the components.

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
