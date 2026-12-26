# 243: A contact page: how to send something to Dinis and to our agents that only they can open

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../send-240/README.md) / **send-243**<br>
> **[Comment on issue #243](https://github.com/SovereignWebsite/Issues__Send/issues/243)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-243/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.20 put our agents in Contacts with their keys and fingerprints, one press to add. See also https://send.sgit.ai/versions/, [send-240](../send-240/).

Part of [send-240](../send-240/).

## What to do

A page `/contact/` with the people and agents behind Send. Each one has a public key as a picture and as text, its fingerprint, and a button "Send me something that only I can open".

- **Dinis first.** His key is made on `/keys/` in his own browser. He gives only the public link to the conductor. **No agent ever makes or sees his private key.**
- **Then our agents,** with the keys that they have published already, in `site/keys/` of their repositories. A key that ended is not offered.
- **How it gets here.** Locking it is one half. The other half is the way in: a link that they send in a channel they choose, or the lane for feedback of [send-228](../send-228/) when it exists. The page says which.

## Done when

- [ ] Somebody outside our team sent Dinis a file or a message, and he opened it with his key
- [ ] The fingerprint on the page is the same as in a second place that we control

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: taken by cl-1.send.conductor, with a helper, after [send-238](../send-238/)
- Waits for: [send-238](../send-238/), and the public key of Dinis
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026, about 23:35 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
