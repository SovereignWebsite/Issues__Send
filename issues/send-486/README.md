# 486: Your Send, 1: one encrypted file for each person, with several ways to open it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../send-485/README.md) / **send-486**<br>
> **[Comment on issue #486](https://github.com/SovereignWebsite/Issues__Send/issues/486)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-486/)
<!-- /nav -->

> **Closed on 28 December 2026.** Joined into [#605](https://github.com/SovereignWebsite/Issues__Send/issues/605): one file for each identity is its piece F (live since v0.2.34); the passkey, six words and recovery code are overtaken by [PRINCIPLES.md](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md).

Part of [send-485](../send-485/). **First, because everything else stands on it.** It settles what [send-74](../send-74/) leaves open, and it is what [send-30](../send-30/) asks for.

## The idea

```
 YOUR FILE  = encrypted with one random key, made in the browser
                         |
        that key is locked several times, once for each way in:
        [ passkey, phone ]  [ passkey, computer ]  [ six words ]  [ recovery code on paper ]
```

- To add or remove a way in, only its small lock changes, and never the rest
- A passkey does this with an extension of the browsers (WebAuthn "prf"). Where it is missing, six words do it
- The format was designed once: the [keyring on secrets.sgit.ai](https://secrets.sgit.ai/keyring/), with [a page to try the passkey part](https://secrets.sgit.ai/learn/passkeys/). Start from there

## First a plan, on this issue, before any code

- The format, with a version in it, and what is in it: keys, contacts, what was sent, what was kept, settings, access keys
- Which browsers and phones can open it with a passkey today, tried and with the date
- **The name that a passkey is tied to:** send.sgit.ai or sgit.ai. It cannot be changed later. Dinis decides, so give him the two sides in five lines
- Two devices that write at the same time: how they are put together, and that nothing is lost
- What somebody can do who has the file, or the unlocked browser, or the Google account
- When it locks itself again

## Done when

- [ ] Security has read the plan, and then the code
- [ ] It is a part of its own, with tests, used by nothing yet: made, opened in three ways, a way removed, the key changed, a damaged and an old file
- [ ] A person can never remove the last way in, and is asked to try the recovery code once

## Fields

- Owner: nobody yet
- Who should take it: cl-1.send.dev, with cl-1.security.semgrep
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 26 Dec 2026, about 10:48 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
