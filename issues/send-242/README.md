# 242: Contacts and keys in the person's own Google Drive, so that they are on every device

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../send-240/README.md) / **send-242**<br>
> **[Comment on issue #242](https://github.com/SovereignWebsite/Issues__Send/issues/242)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-242/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Overtaken by [send-485](../send-485/).** Keeping contacts and keys in one's own Google Drive is now part of Your Send, 485 and 508. See also [send-508](../send-508/), [send-74](../send-74/).

Part of [send-240](../send-240/).

## What to do

After signing in with Google, contacts are kept in the hidden folder that Google gives an app in the person's own Drive, and a second computer finds them.

- **Locked before they leave the browser.** The names of contacts are private, so Google only holds something that it cannot read.
- **The person's own key** goes there only as the backup that is locked with a passphrase, and only when they ask for it.
- **Two devices that both changed something** are put together, and nothing is lost.
- It needs a second narrow permission, `drive.appdata`. Google lists it as non-sensitive. Ask for it only when somebody switches this on.

## Done when

- [ ] Contacts that were added on one computer are there on another one, after signing in
- [ ] What Google holds shows no name and no key in plain text, and a test proves it
- [ ] Switching it off removes the copy from Drive, when the person says so

## Fields

- Owner: not set
- Who should take it: any account, once [send-72](../send-72/) is done
- Waits for: [send-241](../send-241/), [send-72](../send-72/), [send-73](../send-73/). It belongs with [send-74](../send-74/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026, about 23:35 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
