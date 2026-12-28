# 74: Google: keep keys, settings and history in the app's own Drive folder

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-74**<br>
> **[Comment on issue #74](https://github.com/SovereignWebsite/Issues__Send/issues/74)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-74/)
<!-- /nav -->

> **Overtaken in part, 28 Dec 2026:** the Drive folder stays; the keyring opened by a passkey with a recovery code does not ([PRINCIPLES.md](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md), principle 4; [#605](https://github.com/SovereignWebsite/Issues__Send/issues/605)).

**3. Google.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

What the browser keeps in the other mode is kept here in a hidden folder of the person's own Drive that only Send can read. Signing in on another device brings it back.

## Where to start

- The same pattern as My Knee Score, in [Site__Template__Health-Check](https://github.com/SovereignWebsite/Site__Template__Health-Check).
- It holds keys, so decide whether it is encrypted before it is stored, and what opens it. Write the choice on this issue before building.
- We designed this once: the [keyring on secrets.sgit.ai](https://secrets.sgit.ai/keyring/) is an encrypted file opened by a passkey, with a recovery code. It covers two devices writing at the same time. That app was not built, but the format is written down, and it has a [page where you can try the passkey part](https://secrets.sgit.ai/learn/passkeys/).
- Two devices can write at the same time. Say what happens then.

## Done when

- [ ] Keys and history made on one device appear on another after signing in
- [ ] Nothing is left in the browser after signing out
- [ ] Removing Send from the Google account leaves the person's own files alone
- [ ] It arrives as one pull request to `dev`, with a browser test

## Not part of this

Files that are sent. Those are [send-75](../send-75/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-73](../send-73/), [send-70](../send-70/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
