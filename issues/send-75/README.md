# 75: Google: upload the encrypted file to the person's own Drive

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-75**<br>
> **[Comment on issue #75](https://github.com/SovereignWebsite/Issues__Send/issues/75)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-75/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** An encrypted file goes to the person's own Drive since v0.1.44. See also https://send.sgit.ai/versions/, [send-182](../send-182/).

**3. Google.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

The browser encrypts the file and saves the encrypted copy in the person's Drive, as a file that Send created. We never receive it.

## Where to start

- Google allows files of up to 5 TB, and free accounts have 15 GB in all ([source](https://newsroom.sgit.ai/articles/storage-you-sign-in-with.html)).
- Use an upload that can carry on after a lost connection.
- The name goes inside the encrypted file, so the name in Drive says nothing.

## Done when

- [ ] A file goes from the browser to Drive with no request to us
- [ ] A lost connection carries on instead of starting again
- [ ] A full Drive gives a clear message
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

Sharing it. Those are [send-76](../send-76/) and [send-77](../send-77/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-73](../send-73/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
