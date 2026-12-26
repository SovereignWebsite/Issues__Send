# 67: This tab: keep everything in memory, and write nothing to the browser

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-67**<br>
> **[Comment on issue #67](https://github.com/SovereignWebsite/Issues__Send/issues/67)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-67/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Overtaken by [send-507](../send-507/).** A short session kept only in this browser is now the login of Your Send 7; a feature, not an open weakness. See also [send-62](../send-62/).

**1. This tab.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

In this mode keys, settings and results live in the memory of the page. Refreshing or closing the tab loses all of it, on purpose.

## Where to start

- The keyring comes from the pinned Send API and is made with `new send.Keyring()`. Check first whether it accepts another store. If not, that is a change in the API repository, and it comes first.
- `api.js` and `settings.js` also write to `localStorage`.

## Done when

- [ ] After sending and opening in this mode, `localStorage`, `sessionStorage` and IndexedDB are empty. A test proves it
- [ ] After a refresh, nothing from before is there
- [ ] The page says so before a person starts
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

Sending without a server. Those are [send-68](../send-68/) and [send-69](../send-69/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-64](../send-64/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
