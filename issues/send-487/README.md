# 487: Your Send, 2: Files, everything that you sent, on every device

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../send-485/README.md) / **send-487**<br>
> **[Comment on issue #487](https://github.com/SovereignWebsite/Issues__Send/issues/487)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-487/)<br>
> Pages: [work/cg-1.send.design/README.md](work/cg-1.send.design/README.md) · [work/cg-1.send.design/background-focus/README.md](work/cg-1.send.design/background-focus/README.md) · [work/cg-1.send.design/batch-retry/README.md](work/cg-1.send.design/batch-retry/README.md) · [work/cg-1.send.design/check-focus/README.md](work/cg-1.send.design/check-focus/README.md) · [work/cg-1.send.design/device-list/README.md](work/cg-1.send.design/device-list/README.md) · [work/cg-1.send.design/empty-results/README.md](work/cg-1.send.design/empty-results/README.md) · [work/cg-1.send.design/filter/README.md](work/cg-1.send.design/filter/README.md) · [work/cg-1.send.design/keyboard/README.md](work/cg-1.send.design/keyboard/README.md) · [work/cg-1.send.design/name-checks/README.md](work/cg-1.send.design/name-checks/README.md) · [work/cg-1.send.design/two-browsers/README.md](work/cg-1.send.design/two-browsers/README.md)
<!-- /nav -->

Part of [send-485](../send-485/). [What you sent](https://send.sgit.ai/sent/) is the start: it knows one browser and the files of our server and of Google Drive.

## What to do

- **All devices in one list,** from the file of [send-486](../send-486/). A line says on which device it was sent
- **Find it:** a search over names and people, and "still works", "ended", "stopped"
- **For each file:** open it, make its picture again, who can open it, how often it was opened where we know it, stop it for everybody
- **What was in a picture as a whole** cannot be stopped. It may be in the list, if the person wants, as "sent, and nobody can take it back"
- **Send again** to somebody else, without choosing the file again, where it is still there
- **Many at once:** choose several, stop them all

## Done when

- [ ] A file that was sent on a phone is stopped on a computer
- [ ] With 300 files the list is there in one second, and it works on 320 pixels and with the keyboard
- [ ] Nothing about the names leaves the browser unencrypted, and a test proves it

## Fields

- Owner: nobody yet
- Who should take it: any account
- Waits for: [send-486](../send-486/) for the devices. The list itself can start now
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 26 Dec 2026, about 10:48 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
