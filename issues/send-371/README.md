# 371: Send as an icon on a phone

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-200](../send-200/README.md) / **send-371**<br>
> **[Comment on issue #371](https://github.com/SovereignWebsite/Issues__Send/issues/371)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-371/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.36 made Send an icon on a phone. See also https://send.sgit.ai/versions/.

Part of [send-200](../send-200/).

> Dinis, 24 Dec 2026: "How hard would it be to add the option to add this site as an app icon to iOS and Android so that it has an icon on my phone"

**Not hard.** Three steps, and the first is small.

| Step | What | Works on | State |
|---|---|---|---|
| 1 | An icon, a name, and a page that says how: Share, "Add to Home Screen" | iPhone and Android | being built |
| 2 | **Share a picture from a chat straight into Send:** "Send" stands in the list of apps when somebody shares a picture | Android only: an iPhone does not allow this to a website | needs a security review: a small program stays in the browser |
| 3 | An app in the stores | both | not now: accounts, reviews and rules of two companies |

## What is different on an iPhone

**The icon keeps its own things, apart from Safari.** A key made in Safari is not in the icon. The page has to say so, or somebody thinks that the key is lost.

## Done when

- [ ] Dinis has the icon on his own phone, and opened a picture with it
- [ ] The same on the other kind of phone
- [ ] The icon is the new sign, once [send-348](../send-348/) is decided
- [ ] We see how many people come by the icon, without knowing who ([send-206](../send-206/))

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: it is being built
- Waits for: a test with real phones
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 24 Dec 2026, about 04:21 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
