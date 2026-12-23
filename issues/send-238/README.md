# 238: On /send/: a file or a secret, for whoever has the link, for a passphrase, or for one person's key

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-238**<br>
> **[Comment on issue #238](https://github.com/SovereignWebsite/Issues__Send/issues/238)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-238/)
<!-- /nav -->

Part of [send-62](../send-62/). It uses the sealed format of [send-68](../send-68/) and the key format of [send-29](../send-29/).

**In one line:** on [send.sgit.ai/send](https://send.sgit.ai/send/) you choose what you send (a file or a secret), and who can open it: whoever has the link, whoever knows a passphrase, or one person with their own key.

## Why

Dinis, 22 Dec 2026: "can we also add support for sending secrets and files using PKI and passphrase". He asked for it tonight, together with sending through Google Drive ([send-182](../send-182/)).

```
 WHAT           WHO CAN OPEN IT                     WHERE THE LOCKED PART IS
 a secret  -+-  whoever has the link            -+- in the link itself (secrets)
 a file    -+   whoever also knows a passphrase  |  SG/Send, or your own Google Drive (files)
            +-  one person, with their own key  -+
```

## How it works

- **A file** is locked with a fresh key, as today. What is new is how that key travels: open in the link, locked with a passphrase, or locked to one person's public key.
- **A secret** travels in the link, in the same sealed format. That format kept a place for "one person", and this fills it.
- **Public keys** are the kind that sgit makes (RSA-OAEP, 4096 bits), so a key from `sgit pki` or pki.sgit.ai works here.
- **Your own key** is made in the browser and stays on this device, with a backup locked by a passphrase. You give people a link with the public half: it opens the send page with you as the recipient.

## Done when

- [x] A file and a secret each go out in all three ways, and come back whole in another browser
- [x] A wrong passphrase, a wrong key and a damaged link each give a clear message
- [x] A key made by sgit can be used as the recipient, and a test proves it
- [x] The private half never leaves the device except as the locked backup, and a test proves that nothing sends it
- [x] The page says that this is not reviewed yet, so no real secrets
- [ ] Dinis has tried it, and it is live on his yes

## Not part of this

Proving who sent it (signing), finding somebody's key by name ([send-31](../send-31/)), and several recipients at once.

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: taken by cl-1.send.conductor, with a helper
- Waits for: nothing. It is reviewed in [send-173](../send-173/) before any real secret
- Needs the Send backend: no
- Source: Dinis, typed in cl-1.send.conductor's session, 22 Dec 2026, about 23:28 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
