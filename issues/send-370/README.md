# 370: A QR code on the picture that says where to open it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-336](../send-336/README.md) / **send-370**<br>
> **[Comment on issue #370](https://github.com/SovereignWebsite/Issues__Send/issues/370)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-370/)
<!-- /nav -->

Part of [send-336](../send-336/).

> Dinis, 24 Dec 2026: "Can you add the option, maybe via checkbox, or maybe to some designs, to actually have the QR code of just the send URL, which basically would solve that little problem of where to go, and that would be actually a very simple QR code, correct?"

**Yes, it is a simple one:** 25 by 25 squares, for `https://send.sgit.ai/open/`. It is the same in every picture.

```
 +--------------------------+
 |  A secret for you        |
 |     ( the drawing =      |
 |       the message )      |     the drawing:  the locked secret
 |                          |     the code:     only the address, never the secret
 |  how to open it   [ QR ] |
 +--------------------------+
```

## Rules

1. **Only an address in the code.** No secret, no key, no number of the picture. Without the code the picture opens just as well
2. The sender chooses it. A picture without it looks as before
3. The address stands there in words too: somebody who has the picture on the same phone cannot scan it with that phone's camera
4. This is not the block of data that [send-336](../send-336/) took away: that one carried the message

## Done when

- [ ] The checkbox is there on /send/ and on /secret/share/
- [ ] The secret is read, and the code too, after a chat made the picture smaller, for every drawing
- [ ] Tried once with the camera of a real phone, iPhone and Android
- [ ] Later: the visits that come by the code can be counted, if Dinis wants that. It needs a longer address, so a larger code

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: it is being built
- Waits for: a test with a real phone
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 24 Dec 2026, about 04:19 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
