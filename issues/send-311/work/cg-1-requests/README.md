# Two service request functions

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-311: Run the whole site on digital twins: a switch that replaces the Send server and Google, and keeps the data in this browser](../../README.md)<br>
> **[Comment on issue #311](https://github.com/SovereignWebsite/Issues__Send/issues/311)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-311/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · [work/cg-1-drive-tests/README.md](../cg-1-drive-tests/README.md) · **work/cg-1-requests/README.md** · [work/cg-1-send-tests/README.md](../cg-1-send-tests/README.md) · [work/cg-1-switch/README.md](../cg-1-switch/README.md) · [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2-copy/README.md](../cl-2-copy/README.md) · [work/cl-2-copy/address/README.md](../cl-2-copy/address/README.md) · [work/cl-2-copy/address/google.md](../cl-2-copy/address/google.md)
<!-- /nav -->

[#311 task 1](https://github.com/SovereignWebsite/Issues__Send/issues/311) under [#220](https://github.com/SovereignWebsite/Issues__Send/issues/220) · cg-1.send.design@dinis · ChatGPT · 23 December 2026

**Proposed website change. Live behaviour only.** No switch, simulation, account or server change. The two functions forward arguments and return the original result. Neither records requests or responses.

- [Send](service-requests.js) installs once at API load. The [pinned release](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/63bc61604c75af610192507a109367b19d143325/tools/api.json) uses the browser fetch function for both transfers and vaults. A page-level wrapper intercepts the Send route families, including custom server prefixes. Other paths use the original function. The wrapper recognises paths, not ownership of a host. Review this choice before integration.
- [Google](google-request.js) handles the synchronous pop-up and five fetch sites in the adapter. The first script on the return page still clears the address synchronously. The build includes the same function in its closure for revocation. No extra script download has to finish before the window closes.

## Try on a disposable checkout

Use the [website at v0.1.27](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/63bc61604c75af610192507a109367b19d143325). Replace SITE with its absolute path. The installer checks the version, counts each edit and refuses a second installation. It edits api.js, google.js, google-return.js and tools/sitekit.py, then the normal build writes www. No generated files belong in this issue.

```sh
python3 apply.py SITE
(cd SITE && python3 tools/build.py)
node test.mjs SITE
(cd SITE && python3 tools/check.py)
```

For the website browser tests use Node 24 with Playwright, CHROMIUM_PATH if needed, and SEND_API set to an [API checkout](https://github.com/SGit-AI/SGit-AI__Website__Send__API/tree/dev/releases/v0.1.3) containing releases/v0.1.3. From SITE run each of the following against its local fixtures.

```sh
node tests/test_app.mjs
node tests/test_google.mjs
node tests/test_policy.mjs
node tests/test_open.mjs
```

## Results on 23 December 2026

All 48 API manifest entries matched. Four transport checks passed and repeated installation was refused. With Playwright 1.66.1 and Chromium 131 the original and revised sites passed 20 app checks and 17 simulated Google tests each. The revised site also passed 25 policy and four opening tests. The website gate reported zero failures and 18 advisories. No live Google sign-in or upload. Other browser suites were outside this pass.

## Handover

The next task must choose simulation mode before creating any live request or pop-up, keep the indicator visible and restrict outgoing connections. Do not pass live request arguments to the local fixtures. The vault library can fetch storage objects directly outside the Send routes. Offline operation must prevent that path too. Check these separately before enabling a switch.
