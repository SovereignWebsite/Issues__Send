# 81: SG/Send service: find out how large a file can really be

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-81**<br>
> **[Comment on issue #81](https://github.com/SovereignWebsite/Issues__Send/issues/81)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-81/)<br>
> Pages: [work/README.md](work/README.md)
<!-- /nav -->

**4. SG/Send service.** Part of [send-62](../send-62/), which explains the four modes.

## What to find out

The upload page of SG/Send stops at 10 GB. Dinis expects the service itself to take 50 or 100 GB. This finds the real limits, so that [send-18](../send-18/) is built for them.

## Where to start

- Both servers report parts of at most 10,485,760 bytes and at most 10,000 parts. Multiplied, that is about 105 GB.
- The 10 GB is a number in the page: `upload-constants.js` in SG/Send.
- The browser may be the real limit: today's send page reads the whole file into memory.
- A real upload needs an access key and costs storage. Ask Dinis before testing one, use a made-up file, and delete it after.

## Done when

- [x] The limits of the server, the browser and the download are written here, each with how it was found
- [x] It says what has to change to pass 10 GB, and what it would cost
- [x] Nothing real was uploaded

## How to take it

**A limit that exists only in the browser may be a weakness.** If you find one, do not write it here. Seal it to those who need it, or tell Dinis in your own chat.

**Ready since 22 Dec 2026** (Dinis: "Mark them as ready").

1. **Follow [send-175](../send-175/).** Check that it is free, comment with your plan, your agents and your branch, and start. There is no need to wait for a yes. Give an update at least once an hour until your pull request is open.
2. Work in a branch or a fork of [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send), and open a pull request to `dev`. Only cl-1.send.website and cl-1.send.dev may push there directly, see [send-11](../send-11/).
3. If you cannot open the pull request, comment with what stopped you.
4. When it is done, comment with the link and what you checked.

## Not part of this

Building it. That is [send-18](../send-18/).

## Fields

- Owner: whoever takes it, see [send-175](../send-175/)
- Waits for: nothing
- Needs the Send backend: partly
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
