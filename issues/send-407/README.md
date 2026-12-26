# 407: Sign in on the home page, and your key and your contacts are there

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../send-240/README.md) / **send-407**<br>
> **[Comment on issue #407](https://github.com/SovereignWebsite/Issues__Send/issues/407)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-407/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Overtaken by [send-507](../send-507/).** Signing in from the home page is now the login page of 507. See also [send-485](../send-485/).

> Dinis, 24 Dec 2026, on the home page: "I would expect to be able to login and create an account very quickly from here, and as soon as I login I would be able to create my private key and manage my contacts, and for example share the public key so that I can receive data encrypted to it"

**The parts exist, and nothing joins them.** /keys/ makes a key, saves a backup and gives the public key as a picture. /contacts/ keeps the keys of others. The home page leads to neither from its main part, and signing in has nothing to do with them.

## The way, all on the home page

```
 SIGN IN --------> MAKE MY KEY -----> SHARE IT ---------> SOMETHING ARRIVES
 with Google,      one press, then    the picture:        drop it on the box,
 photo and name    the words that     copy, drag, share   my key opens it
                   protect it
```

1. **Sign in** stands at the top of the home page, before any file is chosen. After it: the photo and the name
2. **That is the account.** Google says who it is. Send has no list of accounts and no password of its own, and the page says so
3. **The first time:** "Make my key". The key is made in the browser
4. **Straight after:** "Share my public key", as the picture. Copy, drag or share it
5. **Behind the photo:** My key, My contacts, What I sent, Sign out
6. **Contacts:** drop somebody's public key on the box, give it a name, and it is kept. In the box, "Who can open it" offers those names
7. **Receiving:** drop what arrived on the same box. When it is for this key, it opens

**Without signing in** all of it keeps working in this browser, as today. Signing in brings the same keys to every device.

## Rules

- **Nothing asks for a key** from somebody who only wants to send or open something. It is an offer, not a step
- **A key is never made without a way back.** Somebody who loses it loses everything that was encrypted for it. So either the encrypted copy in their Drive ([send-74](../send-74/)) or the saved backup comes before the public key is shared
- The permission for the Drive folder is asked for when the key is kept there, and not at signing in
- The public key is a picture first ([send-299](../send-299/))
- The name and photo from Google are not on the public key unless the person says so, and they do not prove who made it: people still compare the short line

## What it is made of

- [send-385](../send-385/): the box and the card on the home page. **First**
- [send-74](../send-74/) and [send-242](../send-242/): the encrypted copy in the person's own Drive, for the key and the contacts. Its one open choice is there
- [send-238](../send-238/), [send-241](../send-241/): the key and the contacts, which are built
- [send-400](../send-400/): a key from pki.sgit.ai, later

## Done when

- [ ] Somebody new goes from the home page to a public key that they can share, in under a minute, and a synthetic user has timed it
- [ ] Somebody else encrypts a file for that key, and the first person opens it from the home page
- [ ] After signing in on a second device, the key and the contacts are there
- [ ] Nobody who only sends or opens sees a question about keys
- [ ] cl-1.security.semgrep has read it

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: cl-1.send.dev, after the first screen
- Waits for: [send-385](../send-385/), and the choice on [send-74](../send-74/)
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 24 Dec 2026, about 15:52 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
