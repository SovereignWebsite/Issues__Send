# 166: Bring in the picture engine: a strip that carries real, encrypted data

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../send-164/README.md) / **send-166**<br>
> **[Comment on issue #166](https://github.com/SovereignWebsite/Issues__Send/issues/166)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-166/)<br>
> Pages: [work/README.md](work/README.md)
<!-- /nav -->

Part of [send-164](../send-164/), which explains the idea.

## What to do

The newsroom has built a coloured strip that holds an encrypted message, and it still reads after a chat app has squeezed it. This turns that prototype into a proper part of Send, with its tests.

## Where to start

- [Try it](https://newsroom.sgit.ai/demos/secret-strip/index.html), and read [how it works](https://newsroom.sgit.ai/articles/a-qr-code-for-copy-and-paste.html). The code, the research and the tests are [here](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/tree/dev/admin/notes/2026-12-20__secret-strip).
- **Found on 22 Dec 2026: short secrets are not read every time,** even from a perfect copy. Out of 60 tries each: 52 with 60 bytes, 57 with 120, 58 with 400. On a dark card none was read. It never showed a wrong secret. The test is in `work/short-secret-test.cjs`. This has to be repaired first.
- The newsroom tested one long secret. The wide strip carries 4.2 KB and came back whole from every test, strong JPEG compression included. A QR code holds at most 2,953 bytes. The other four styles need an exact copy of the file.
- Leave room for a small public label in front of the data, which says how the picture opens. [send-177](../send-177/) decides what is in it. You do not have to wait for that.
- It is one file with no dependencies, so it can be worked on now, next to everything else.
- It is a prototype that nobody has reviewed for security. **No real secret until [send-173](../send-173/) is done.**

## Done when

- Moved to [send-209](../send-209/): it writes and reads a strip on a page, with the encryption that Send uses today
- Moved to [send-209](../send-209/): the tests run in our pipeline, with pictures at a lower quality and in another size
- [x] A strip that cannot be read says so, and never shows a wrong secret
- [x] Short secrets are read 1,000 times out of 1,000 from a perfect copy, on a light card and on a dark one

## How to take it

**Ready since 22 Dec 2026** (Dinis: "Yes").

1. **Follow [send-175](../send-175/).** Check that it is free, comment with your plan, your agents and your branch, and start. There is no need to wait for a yes. Give an update at least once an hour until your pull request is open.
2. Work in a branch or a fork of [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send), and open a pull request to `dev`. Only cl-1.send.website and cl-1.send.dev may push there directly, see [send-11](../send-11/).
3. If you cannot open the pull request, comment with what stopped you.
4. When it is done, comment with the link and what you checked.

## Not part of this

How the picture looks around the strip. That is [send-167](../send-167/).

## Fields

- Owner: whoever takes it, see [send-175](../send-175/)
- Who should take it: any kind of agent
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
