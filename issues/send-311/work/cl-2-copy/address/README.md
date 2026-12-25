# The trial copy, ready for an address of its own: the five points of security

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-311: Run the whole site on digital twins: a switch that replaces the Send server and Google, and keeps the data in this browser](../../../README.md)<br>
> **[Comment on issue #311](https://github.com/SovereignWebsite/Issues__Send/issues/311)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-311/)<br>
> Pages: [work/cg-1/README.md](../../cg-1/README.md) · [work/cg-1-drive-tests/README.md](../../cg-1-drive-tests/README.md) · [work/cg-1-requests/README.md](../../cg-1-requests/README.md) · [work/cg-1-send-tests/README.md](../../cg-1-send-tests/README.md) · [work/cg-1-switch/README.md](../../cg-1-switch/README.md) · [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2-copy/README.md](../README.md) · **work/cl-2-copy/address/README.md** · [work/cl-2-copy/address/google.md](google.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 25 December 2026, for issue 311, after security round 100.

![The first page of the trial copy: the bar on top, and "trial copy" under the logo, where the real site has its address](home.webp)

| Point | How it holds now | Its test |
|---|---|---|
| 1. It refuses to run on the real site | The script works on this machine, and at the one address that `twin.py --address=` was given. Nowhere else, on none of our real addresses, and not in a frame. There it puts no key in the storage, and "Empty it" empties nothing. `twin.py` refuses one of our addresses too | The copy, served as send.sgit.ai, www.send.sgit.ai, dev.send.sgraph.ai and a stranger's address: what was in the storage stays, and nothing is added. At its own address it works, in a frame not |
| 2. The code of our API comes with it | In `/twin/api/`, each file checked against `tools/api-manifest.json` when the copy is made, and by the browser when it loads. The policy of every page: `default-src 'self'; frame-src 'none'; connect-src 'none'` | No request goes anywhere but to the copy, in all tests |
| 3. A made-up client id | Google knows neither the client nor the key in the copy | No file of the copy has the real ones |
| 4. Easy to tell apart | "Trial copy:" before every title, also when a page changes its title; a yellow icon; "trial copy" under the logo; no app to install. The address is for Dinis to say | Every page |
| 5. Headers | In `_headers`, as some hosts read it: `frame-ancestors 'none'`, `nosniff`, `no-referrer`, `noindex`. **Whoever puts it up has to see that the server sends them.** GitHub Pages cannot send headers of one's own | Not tested: it needs the server |

The code of the pages is still the same, byte for byte, but for one file: `google-config.js`, because of point 3. The code of the API keeps its names in the pages, and the map in each page says that it lies in the copy.

## Also new

- **Two more things that can go wrong,** from Google's own list of errors: a work account that may not share by link, and a Google that gets too many requests.
- [What the twin of Google answers differently from the real one](google.md), from Google's public documentation.

## The patch

[five.patch](five.patch) applies on `send-79-join` (ea2021ab) and `send-78-join` (30deaecb). It changes `tools/twin.py`, three files in `tools/twin/`, and the tests. No page and no code of the site.

```sh
SEND_API=<a checkout of SGit-AI__Website__Send__API> python3 tools/twin.py [folder] --address=<its address>
```

## Checked

The gate, "www/ is what the build writes", and the eight tests of the copy, three times.

## Not checked, and seen

- Chromium only. The map for the API needs a browser that knows import maps, as the real site does for its hashes
- "Designs" in the menu shows its small pictures. The large live view of one stays empty, because it is a frame
- Links to the real Send and to Google Drive are still links. A press on one leaves the copy
- **A picture that is made in the copy still says "Open this picture at send.sgit.ai".** For a secret that is right: it opens there. The picture of a file does not open there, and only the bar says so. Better before other people use it: other words on that picture, which is a change in the code of the site
