# 64: Turn features on and off by mode, in one place

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-64**<br>
> **[Comment on issue #64](https://github.com/SovereignWebsite/Issues__Send/issues/64)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-64/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Overtaken by [send-508](../send-508/).** One module for what each place can do is now Your Send 8. See also [send-62](../send-62/).

**All modes.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

A small module that answers one question: is this feature on in the current mode? Every page of the app asks it. A feature that is off is shown greyed out with its reason, or hidden when it would only confuse.

## Where to start

- The pages are plain modules in `website/assets/app/`: `send.js`, `open.js`, `keys.js`, `vaults.js` and `settings.js`.
- The current mode is kept in one place, and changing it updates the page without a reload.

## Done when

- [ ] One module decides, and no page has its own rule
- [ ] In the browser test, each mode shows exactly the features the data file says
- [ ] A feature that is off cannot be used by calling the page's own buttons
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

The page where a person chooses the mode. That is [send-65](../send-65/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-63](../send-63/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
