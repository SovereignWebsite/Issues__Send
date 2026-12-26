# 107: Use the stories to test: every story has a check that a synthetic user can run

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-89](../send-89/README.md) / **send-107**<br>
> **[Comment on issue #107](https://github.com/SovereignWebsite/Issues__Send/issues/107)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-107/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Story checks for synthetic users: the requests in 210 carry this work today. See also [send-210](../send-210/).

Part of [send-89](../send-89/), which explains the idea.

## What to do

A story says what a person expects. This turns each one into something a synthetic user can try, so that QA and design work from the same words.

## Where to start

- Start with the stories of the home page.
- A check passes when the person got what they expected, not only when nothing broke.
- How synthetic users run is [send-49](../send-49/).

## Done when

- [ ] Each story of the home page has a check, and one run with its result
- [ ] A story that fails becomes an issue that links back to the story
- [ ] It is written down how the next page does the same
- [ ] It arrives as one pull request to `dev`

## Not part of this

The other pages. Each follows when its file is done.

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-90](../send-90/), [send-94](../send-94/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
