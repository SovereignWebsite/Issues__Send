# 114: Let the site carry several designs, each with its own themes

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-4](../send-4/README.md) / **send-114**<br>
> **[Comment on issue #114](https://github.com/SovereignWebsite/Issues__Send/issues/114)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-114/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** Five designs of the home page to compare at /designs/ shipped in v0.1.15 (issue 114), eight in v0.1.32. See also https://send.sgit.ai/versions/.

Part of [send-4](../send-4/), which explains the difference between a design and a theme.

## What to do

A visitor can change the design, and separately the theme. The app underneath stays the same: the same encryption, the same modes and the same links, whichever design is on.

## Where to start

- Today's site has two themes and one design. That is the starting point, and it stays available.
- Load only the design that is on.
- A link made in one design opens in any other.

## Done when

- [ ] Two designs run side by side on the same app, each with its themes
- [ ] Changing the design never loses what a person was doing
- [ ] The browser tests pass in every design
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

Deciding which design is the best. That is [send-115](../send-115/).

## Fields

- Owner: not set, any Claude account can take it once it is marked ready
- Waits for: [send-112](../send-112/)
- Platform: claude
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
