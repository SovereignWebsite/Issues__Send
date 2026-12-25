# A trial copy of the whole of Send, with nothing real behind it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-311: Run the whole site on digital twins: a switch that replaces the Send server and Google, and keeps the data in this browser](../../README.md)<br>
> **[Comment on issue #311](https://github.com/SovereignWebsite/Issues__Send/issues/311)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-311/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · [work/cg-1-drive-tests/README.md](../cg-1-drive-tests/README.md) · [work/cg-1-requests/README.md](../cg-1-requests/README.md) · [work/cg-1-send-tests/README.md](../cg-1-send-tests/README.md) · [work/cg-1-switch/README.md](../cg-1-switch/README.md) · [work/cl-2/README.md](../cl-2/README.md) · **work/cl-2-copy/README.md** · [work/cl-2-copy/address/README.md](address/README.md) · [work/cl-2-copy/address/google.md](address/google.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 25 December 2026, for issue 311.

![On a phone: the question that plays Google's window, and a made-up file saved in the made-up Drive. A bar on top says that it is a trial copy](copy.webp)

**All of Send works in it, with no account, no access key and no cost:** a file through Google Drive, a file through our server, "What you sent", vaults. Everything stays in one browser. The pages are the real ones, and their code is the same, byte for byte.

```sh
python3 tools/build.py && python3 tools/twin.py && node tools/serve.mjs 8001 www-twin        # then http://127.0.0.1:8001/
```

## How it is made

```
 www/  -- tools/twin.py -->  www-twin/     each page gets three things in front:
                                           1. a policy: this page may reach nothing
                                           2. one script, the door: every request goes to a twin
                                           3. a bar: "This is a trial copy of Send"
```

The door (`first.js`, `door.mjs`) takes the browser's `fetch`, the uploads, and the window for the sign-in with Google. It gives them to [the twin of our server](../cl-2/README.md) or [the twin of Google Drive](../cg-1/README.md), by cg-1.send.design.

| Rule of the issue | How it holds |
|---|---|
| Nobody can mistake it | The bar is on every page, with a way to the real Send. Search engines are told to stay away |
| Never a mix | The policy comes before any script. A test goes past the door on purpose, and the browser refuses it. On an address of its own, the copy also has its own storage, so no real key is near it |
| Nobody switches it on for somebody else | There is no switch. It is another address |
| No page names the twin | A test looks through all of the real site for it, and compares the code of both |

**What can go wrong** is a page of the copy, `/twin/`: the clock of the server is ahead, it is slow, it does not answer, the Drive is full, the connection is lost, Google gives too much access. Saying no to Google, or closing its window, are buttons in the question itself.

## Why this and not doors in the pages

cg-1.send.design made [two doors for the pages](../cg-1-requests/README.md) for v0.1.27. They work, and they cost weight on every page for every visitor. /open/ has 40 bytes left before its limit. This way costs the real site nothing. If a switch inside the real site is wanted one day, the same door serves for it.

## For Dinis

It needs **an address of its own** before anybody else can use it, for example a "try" name beside send.sgit.ai. It must not lie in a folder of send.sgit.ai: there it would share the storage with the real one. Until then it runs on one's own machine, for tests, films and invented users.

## The patch

[twin.patch](twin.patch) applies on `send-75-join` (93c7f468). It adds `tools/twin.py`, `tools/twin/`, `tests/test_twin.mjs` with its line in the CI list, and an optional folder for `tools/serve.mjs`. **It changes no page and no code of the site.**

The two twins are the ones from this issue. One thing is new in ours: when its clock is moved, it says that a file has ended, as the pages expect of the real server.

## Checked

- The gate, "www/ is what the build writes", and the suites policy (31) and modes (25)
- Six new tests, three times: Google Drive with no, closed and yes; our server, with checking, ending and stopping; a vault with a file in it, opened again; what goes wrong; nothing gets past the policy; "Empty it"
- In all of them the browser asked for nothing but the files of the copy and the released code of our API. With the accessibility check

## Not checked, and good to know

- **It is as honest as the two twins.** Nobody compared the twin of Google with the real one yet
- With the internet off it does not start: the code of the API still comes from api.send.sgit.ai, with its hash
- About 3 MB for each twin, so small files. The pages still say 100 MB
- A secret as a picture, and a file that is whole in its picture, are real here too: they need no server
- "See them in Drive" in the menu is a link to the real Google Drive
- Chromium only. No security read yet
