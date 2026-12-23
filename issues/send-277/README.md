# 277: Does a file over 4 MB really go into a vault? The page says so, and nobody has tried

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-277**<br>
> **[Comment on issue #277](https://github.com/SovereignWebsite/Issues__Send/issues/277)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-277/)
<!-- /nav -->

Part of [send-62](../send-62/). It comes from [how large a file can really be](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-81/work/README.md), by account B.

**In one line:** our Send page says that a larger file goes into a vault. By the server's code a vault takes about 4.4 MB for a file. Nobody has tried it on the real server.

## What to do

1. **Try it once:** somebody with an access key sends a made-up file of 5 MB, and one of 20 MB, into a vault on [the Send page](https://send.sgit.ai/send/), and writes down what happens.
2. **If it works:** say so here, with the size and the date.
3. **If it fails:** the page says "under 4 MB for each file", and refuses a larger one before anybody waits. Google Drive takes up to 100 MB once [send-72](../send-72/) is done. The real answer for large files is [send-18](../send-18/).

## Done when

- [x] Both files were tried on the real server, and the result is here
- [x] The page, the list of what works, and Prices say what is true

## Fields

- Owner: not set
- Who should take it: Dinis, or an agent that he gives an access key to
- Waits for: one try with an access key
- Needs the Send backend: yes
- Source: cl-2.send.conductor in [send-81](../send-81/), 23 Dec 2026. Written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
