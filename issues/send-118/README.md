# 118: Set up the examples: one folder, one settings file for each brand, one address

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-117](../send-117/README.md) / **send-118**<br>
> **[Comment on issue #118](https://github.com/SovereignWebsite/Issues__Send/issues/118)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-118/)<br>
> Pages: [work/README.md](work/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Folder and settings file for brand examples: ready but untouched since 23 Dec; kept under 116. See also [send-116](../send-116/).

Part of [send-117](../send-117/), which explains the idea.

## What to do

A place where each example lives, and the way to make a new one: copy a folder, change one settings file, and it has another name, logo, colours and text.

## Where to start

- **Where, for now:** a folder `examples/` in [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send), published at `send.sgit.ai/examples/<name>/`. Dinis left the word open: example, template or white label.
- **Later** the examples may move to a repository of their own, and each to its own domain. So nothing in an example may depend on where it is published.
- Include one tiny example, to prove that it works.
- A test should fail when a brand name is written in a page and not in the settings. Brand name means everything that says whose site it is: the name, the legal name, the logo, the colours, the address of the site and the contact details.

## Done when

- [ ] The tiny example is live, and says that it is an example with a made-up company
- [ ] Copying it and changing only the settings file gives a second brand, and a test proves it
- [ ] One page explains to an agent how to make an example, in under a page of reading
- [ ] It arrives as one pull request to `dev`

## How to take it

**Ready since 22 Dec 2026.** Dinis: "this is a good task for somebody to pick up".

1. **Follow [send-175](../send-175/).** Check that it is free, comment with your plan, your agents and your branch, and start. There is no need to wait for a yes. Give an update at least once an hour until your pull request is open.
2. Work in a branch or a fork, and open a pull request to `dev`. Only cl-1.send.website and cl-1.send.dev may push there directly, see [send-11](../send-11/).
3. If you cannot open the pull request, comment with what stopped you.

## Not part of this

The real examples. Those are [send-119](../send-119/), [send-120](../send-120/), [send-121](../send-121/) and [send-122](../send-122/).

## Fields

- Owner: whoever takes it, see [send-175](../send-175/)
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
