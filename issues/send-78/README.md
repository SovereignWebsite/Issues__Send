# 78: Google: open a link to a file that is on somebody's Drive

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-78**<br>
> **[Comment on issue #78](https://github.com/SovereignWebsite/Issues__Send/issues/78)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-78/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** A link to a file in somebody's Drive opens for everybody since v0.1.19. See also https://send.sgit.ai/versions/.

**3. Google.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

The recipient opens the link, the page fetches the encrypted file from Drive and opens it in the browser. For a public link they need no account.

## Where to start

- **Check this first:** can a page on send.sgit.ai fetch a public Drive file for someone who is not signed in, and does that need an API key? Write the answer here before building. If it cannot, [send-76](../send-76/) needs another way.
- Large files: Drive may show a warning page in place of the file.

## Done when

- [ ] The first question is answered here, with what was tried
- [ ] A public link opens for someone with no Google account
- [ ] A file that was removed gives a clear message
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

Preview in the page. That is [send-22](../send-22/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-76](../send-76/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
