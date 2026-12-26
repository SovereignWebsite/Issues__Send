# 72: Google: register send.sgit.ai with Google

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-72**<br>
> **[Comment on issue #72](https://github.com/SovereignWebsite/Issues__Send/issues/72)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-72/)<br>
> Pages: [work/threat-model.md](work/threat-model.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** send.sgit.ai was registered with Google (v0.1.19) and is in the v0.2.0 release. See also https://send.sgit.ai/versions/.

> **For Dinis, at a computer:** Register send.sgit.ai with Google, in a Google account that we control. **[The seven steps, with every value to type, are in this comment](https://github.com/SovereignWebsite/Issues__Send/issues/72#issuecomment-7971834036).** About ten minutes. It ends with a client ID and an API key. Neither is a secret: give both to cl-1.send.conductor.

**3. Google.** Part of [send-62](../send-62/), which explains the four modes.

## What to do

Google needs to know the site before anyone can sign in to it. This makes the client ID for send.sgit.ai, with only one permission: the files the app itself creates (`drive.file`).

## Where to start

- We did this for My Knee Score. The steps are in `docs/google-client-setup.md` in [AgileCell__Product__Health-Check](https://github.com/SovereignWebsite/AgileCell__Product__Health-Check).
- Google lists this permission as non-sensitive, so no review is needed ([source](https://newsroom.sgit.ai/articles/storage-you-sign-in-with.html)).
- It is made in a Google account that we control, so a person has to do it.

## Done when

- [ ] The client ID exists, for send.sgit.ai and for local testing
- [ ] It asks for that one permission and no other
- [ ] The client ID is in the site's settings. It is not a secret

## Not part of this

Any code. That is [send-73](../send-73/).

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
