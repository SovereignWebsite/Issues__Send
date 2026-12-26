# 70: This device: a list of what was sent, with archive and delete

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-70**<br>
> **[Comment on issue #70](https://github.com/SovereignWebsite/Issues__Send/issues/70)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-70/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** The page What you sent lists files from this browser with forget and stop since v0.1.64. See also https://send.sgit.ai/versions/, [send-487](../send-487/).

**2. This device.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

What was sent from this browser survives a refresh and a restart. A person sees what, when and how it was shared, and can archive an entry or delete it.

## Where to start

- `keys.js` already lists transfers sent, inside the page for keys. This makes it a list of its own.
- Archive hides an entry and keeps it. Delete removes it from this browser, and says whether the file itself is still out there.

## Done when

- [ ] The list survives closing the browser
- [ ] Archive, bring back and delete all work, and each has a test
- [ ] The page says that anyone who can use this browser can see the list
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

Encrypting what is kept. That is [send-30](../send-30/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-64](../send-64/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
