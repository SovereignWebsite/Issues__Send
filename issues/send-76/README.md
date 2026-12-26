# 76: Google: share a sent file with anyone who has the link

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-76**<br>
> **[Comment on issue #76](https://github.com/SovereignWebsite/Issues__Send/issues/76)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-76/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** A Drive link opens for everybody with no Google account since v0.1.19. See also https://send.sgit.ai/versions/.

**3. Google.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

Drive lets anyone with the link fetch the encrypted file. Send gives back one link that holds the key after the #, or the link and the key separately.

## Where to start

- The public only ever gets encrypted bytes. The key is what protects the file.
- Drive cannot put an end date on a public link, so say that it stays until the person removes it. Removing is [send-79](../send-79/).

## Done when

- [ ] The link opens in a browser that is not signed in to anything
- [ ] The key can be handed over separately
- [ ] The list of what was sent shows that this one is public
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

The page that opens it. That is [send-78](../send-78/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-75](../send-75/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
