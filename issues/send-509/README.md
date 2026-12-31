# 509: Your Send, 9: see what is kept, and where

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../send-485/README.md) / **send-509**<br>
> **[Comment on issue #509](https://github.com/SovereignWebsite/Issues__Send/issues/509)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-509/)<br>
> Pages: [work/cg-1.send.design/README.md](work/cg-1.send.design/README.md) · [work/cg-1.send.design/browser/README.md](work/cg-1.send.design/browser/README.md) · [work/cg-1.send.design/counts/README.md](work/cg-1.send.design/counts/README.md) · [work/cg-1.send.design/details/README.md](work/cg-1.send.design/details/README.md) · [work/cg-1.send.design/identity-entries/README.md](work/cg-1.send.design/identity-entries/README.md) · [work/cg-1.send.design/identity-heading/README.md](work/cg-1.send.design/identity-heading/README.md) · [work/cg-1.send.design/identity-notes/README.md](work/cg-1.send.design/identity-notes/README.md) · [work/cg-1.send.design/inventory-checks/README.md](work/cg-1.send.design/inventory-checks/README.md) · [work/cg-1.send.design/labels/README.md](work/cg-1.send.design/labels/README.md) · [work/cg-1.send.design/refresh-counts/README.md](work/cg-1.send.design/refresh-counts/README.md) · [work/cl-2.send.drive/README.md](work/cl-2.send.drive/README.md) · [work/cl-2.send.drive/second/README.md](work/cl-2.send.drive/second/README.md)
<!-- /nav -->

> Dinis, 26 Dec 2026: "it removes a bit of a black magic from this. It allows us to understand better what exists in the storage"

Part of [send-485](../send-485/).

## What to do

- **Three columns, or three parts on a phone:** this browser, Google Drive (the hidden folder and the files that can be seen), vaults
- **For each entry:** a name in plain words, its size, when it was written, what it is for, and whether Send can read it without the person. The real name of the entry stands behind "more"
- **The hidden folder is not hidden here.** Google shows a person only how large it is. We show what is in it
- **Look inside:** the encrypted bytes as they lie there, and beside them, after unlocking, what they say. That is the best explanation of what "encrypted" means
- **Take out, remove, move:** each entry can be saved as a file, removed, or moved to another place
- "This device" on [/keys/](https://send.sgit.ai/keys/) is the start ([#71](https://github.com/SovereignWebsite/Issues__Send/issues/71))

## Done when

- [ ] A test writes something new into each place, and the page shows it, or fails: nothing of ours is ever there without being listed
- [ ] Somebody who has never seen Send can say what is in their Drive, and that Google cannot read it

## Fields

- Owner: nobody yet
- Who should take it: any account
- Waits for: nothing for this browser. The part with Google waits for [send-486](../send-486/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 26 Dec 2026, 11:54 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
