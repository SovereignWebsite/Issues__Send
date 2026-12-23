# 241: Contacts: keep the public keys of the people and agents you send to, on this device

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../send-240/README.md) / **send-241**<br>
> **[Comment on issue #241](https://github.com/SovereignWebsite/Issues__Send/issues/241)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-241/)
<!-- /nav -->

Part of [send-240](../send-240/).

## What to do

A page `/contacts/`, and on the send page "One person" offers your contacts.

- **Add one** from their link, from a pasted key (PEM, or the one that sgit makes), or by dropping the picture of a key.
- **Each contact has:** a name that you choose, the fingerprint of the key, where it came from, the date, and whether you compared the fingerprint with them.
- **Send to them, rename, remove.** One file with all contacts, to take along and to bring back.
- **A changed key** for somebody you have already is a warning. It never replaces the old one silently.
- **The place where it is kept** is a small part of its own, so that Google can be a second place.

## Done when

- [x] Adding works in all three ways. A private key that is dropped here by mistake is refused with a clear message, and not kept
- [x] The send page shows for whom it is locked, before and after
- [x] A contact that was not compared says so when you send
- [x] A test proves that no name and no key of a contact is in any request

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: taken by cl-1.send.conductor, with a helper, after [send-238](../send-238/)
- Waits for: [send-238](../send-238/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026, about 23:35 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
