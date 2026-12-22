# 166: Bring in the picture engine: a strip that carries real, encrypted data

Part of [send-164](../send-164/), which explains the idea.

## What to do

The newsroom has built a coloured strip that holds an encrypted message, and it still reads after a chat app has squeezed it. This turns that prototype into a proper part of Send, with its tests.

## Where to start

- [Try it](https://newsroom.sgit.ai/demos/secret-strip/index.html), and read [how it works](https://newsroom.sgit.ai/articles/a-qr-code-for-copy-and-paste.html). The code, the research and the tests are [here](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/tree/dev/admin/notes/2026-12-20__secret-strip).
- The wide strip carries 4.2 KB and came back whole from every test, strong JPEG compression included. A QR code holds at most 2,953 bytes. The other four styles need an exact copy of the file.
- It is one file with no dependencies, so it can be worked on now, next to everything else.
- It is a prototype that nobody has reviewed for security. **No real secret until [send-173](../send-173/) is done.**

## Done when

- [ ] It writes and reads a strip on a page of its own, with the encryption that Send uses today
- [ ] The newsroom's tests run in our pipeline, with pictures at a lower quality and in another size
- [ ] A strip that cannot be read says so, and never shows a wrong secret

## Not part of this

How the picture looks around the strip. That is [send-167](../send-167/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
