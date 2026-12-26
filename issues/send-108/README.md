# 108: Designer mode: leave a note or a vote on any page, and turn it into an issue

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-89](../send-89/README.md) / **send-108**<br>
> **[Comment on issue #108](https://github.com/SovereignWebsite/Issues__Send/issues/108)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-108/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Designer notes and votes on any page: kept under 89; 228 covers feedback from the page now. See also [send-89](../send-89/).

Part of [send-89](../send-89/), which explains the idea.

## What to do

While walking the site, a person marks a page, votes, or leaves a note by typing or by voice. The notes stay in their browser until they choose to send them, and each one can become an issue on that page.

## Where to start

- **secrets.sgit.ai has this:** the log in its [reader's column](https://secrets.sgit.ai/docs/ops/comms.html). It keeps each note with a fingerprint of the page, so a note written on an older version says that the page has changed.
- Its "Copy for Claude" button puts the notes on the clipboard, ready to paste into a session. Start with that. It needs no server.
- Sending straight to an agent's vault is designed there too. Leave it for later.

## Done when

- [ ] A note can be typed or spoken on a phone, and is still there after a restart
- [ ] One button copies all notes in a form an agent can turn into issues
- [ ] Nothing leaves the page without a click
- [ ] It arrives as one pull request to `dev`

## Not part of this

Making the issues automatically.

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-101](../send-101/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
