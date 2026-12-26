# 71: This device: remove everything Send has kept here, with one button

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-71**<br>
> **[Comment on issue #71](https://github.com/SovereignWebsite/Issues__Send/issues/71)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-71/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** One button that removes everything of Send from this browser was added in v0.1.33. See also https://send.sgit.ai/versions/.

**2. This device.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

One button that clears every key, record and setting that Send has kept in this browser. It is for someone who used a computer they no longer trust.

## Where to start

- The keyring page can already export. Offer that first, because a lost vault key cannot be brought back.
- On 22 Dec 2026 the site kept these in the browser: `send.sgit.ai.api-base`, `send.sgit.ai.endpoint` and the colour theme (`sgit.send.ui.theme`, or the name in `data-key`), and the keyring that the Send API keeps in the same storage. The test proves that each one is gone.
- Look for every place that writes to storage in `website/assets/app/` and in the pinned Send API.

## Done when

- [ ] After it, no entry that belongs to Send is left in the browser. A test proves it
- [ ] It asks first, says what will be lost, and offers an export
- [ ] It works in one step on a phone
- [ ] It arrives as one pull request to `dev`, with a browser test

## How to take it

**Ready since 22 Dec 2026** (Dinis: "Mark them as ready").

1. **Follow [send-175](../send-175/).** Check that it is free, comment with your plan, your agents and your branch, and start. There is no need to wait for a yes. Give an update at least once an hour until your pull request is open.
2. Work in a branch or a fork of [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send), and open a pull request to `dev`. Only cl-1.send.website and cl-1.send.dev may push there directly, see [send-11](../send-11/).
3. If you cannot open the pull request, comment with what stopped you.
4. When it is done, comment with the link and what you checked.

## Not part of this

Deleting files that were already sent.

## Fields

- Owner: whoever takes it, see [send-175](../send-175/)
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
