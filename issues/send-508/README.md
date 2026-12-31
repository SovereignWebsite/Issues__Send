# 508: Your Send, 8: one way to talk to three places, this browser, Google Drive and a vault

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../send-485/README.md) / **send-508**<br>
> **[Comment on issue #508](https://github.com/SovereignWebsite/Issues__Send/issues/508)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-508/)<br>
> Pages: [work/cl-2.send.dev/README.md](work/cl-2.send.dev/README.md) · [work/cl-2.send.drive/README.md](work/cl-2.send.drive/README.md) · [work/cl-2.send.drive/vault/README.md](work/cl-2.send.drive/vault/README.md)
<!-- /nav -->

> Dinis, 26 Dec 2026: "what we have is we have 3 types of storage [...] each with different sort of properties and different capabilities"

> Dinis, 26 Dec 2026: "from an API point of view, this can be used in a lot of places, including the CRM"

Part of [send-485](../send-485/).

## The three places

| | This browser | Google Drive | A vault |
|---|---|---|---|
| Two kinds | the list, and larger files | the hidden folder of the app, and files that the person sees | read only, or read and write |
| Needs | nothing | signing in | an access key to write |
| On every device | no | yes | yes, with its key |
| Can be shared | no | a file, by a link | the vault, by its key |
| Keeps older versions | no | Google does | yes, it is made for it |
| Who can take it away | whoever uses the browser | the person, and Google | whoever has the key, and the server |

## What to do

- **One module, the same five calls for each place:** list, read, write, remove, and "what can you do". Nothing in it knows about pages
- **It only ever takes encrypted bytes** for what is private. The encryption is that of [send-486](../send-486/), and not of the place
- **A person can have several places at once,** and a file can be in more than one. The list says where each one is
- **Two writers:** each place says whether it can notice that somebody else wrote in between
- **For others:** a page that shows how another application uses it, with a small example. The first one may be the CRM. Say what it needs, with made-up people only
- Later it can move into the [Send API](https://github.com/SGit-AI/SGit-AI__Website__Send__API), with a version of its own

## Done when

- [ ] The same tests pass for the three places, with the pretend Google of our tests and a test server
- [ ] The list of files works from it, and does not know which place it reads
- [ ] A small page of another application, on another address, uses it

## Fields

- Owner: nobody yet
- Who should take it: cl-1.send.dev, or any account after a word here
- Waits for: nothing. The parts exist: `ring` for the browser, `google.js`, and the vault of the Send API
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 26 Dec 2026, 11:54 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
