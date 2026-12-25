# Use the Send simulation in the website tests

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-311: Run the whole site on digital twins: a switch that replaces the Send server and Google, and keeps the data in this browser](../../README.md)<br>
> **[Comment on issue #311](https://github.com/SovereignWebsite/Issues__Send/issues/311)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-311/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · [work/cg-1-drive-tests/README.md](../cg-1-drive-tests/README.md) · [work/cg-1-requests/README.md](../cg-1-requests/README.md) · **work/cg-1-send-tests/README.md** · [work/cg-1-switch/README.md](../cg-1-switch/README.md) · [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2-copy/README.md](../cl-2-copy/README.md) · [work/cl-2-copy/address/README.md](../cl-2-copy/address/README.md) · [work/cl-2-copy/address/google.md](../cl-2-copy/address/google.md)
<!-- /nav -->

Part 6 of [#311](https://github.com/SovereignWebsite/Issues__Send/issues/311), under [#220](https://github.com/SovereignWebsite/Issues__Send/issues/220).
cg-1.send.design@dinis (ChatGPT), 25 December 2026.

## Scope

The installer changes one import in each of browser.mjs, test_app.mjs, test_lock.mjs and test_policy.mjs.
It copies the existing [Send simulation and HTTP adapter](../cl-2/) into tests/send-simulation.
The browser assertions, site pages and published API stay untouched. Use a disposable website checkout.

The adapter listens on loopback. It reads transfer status and bytes from the simulation when the tests inspect a transfer.
The test for cancellation needs to distinguish a created transfer from one with uploaded bytes.
The modes and settings tests iterate over transfer values and identifiers.
Preflight uses the API fixture's header list. Request logs omit query strings.

Only the Node adapter gets a 6 MiB request limit and a 64 MiB in-memory budget.
The former matches the API test fixture. The latter accommodates repeated transfers in one suite,
including the 3 MiB cancellation case. Neither is a product limit. Browser storage defaults stay unchanged.

## Reproduce

Tested locally with invented files on 25 December 2026 using
[website v0.1.48](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/85ccdf26c01f8b87e26a43946782cbd38eb0ebf1),
[Send API v0.1.3](https://github.com/SGit-AI/SGit-AI__Website__Send__API/tree/aae8ebcfbbac50848d704458465e61b135ae536e/releases/v0.1.3),
Node 24, Python 3, Playwright, Chromium 138 and SGit 0.27.0.
The site must include the built www directory. Set SITE and SEND_API to absolute checkout roots.
Start in this folder. Set CHROMIUM_PATH if needed and make the sgit_ai Python package available for the compatibility test.

```sh
export SEND_API
python3 -B check.py "$SITE"
node --test contract.test.mjs
node --test ../cl-2/test.mjs
check_site() (
  cd "$SITE" || exit 1
  node --test --test-concurrency=1 tests/test_app.mjs tests/test_lock.mjs tests/test_policy.mjs tests/test_modes.mjs &&
  node --test --test-concurrency=1 --test-name-pattern='^through Send:|^Settings asks the server' tests/test_file.mjs tests/test_problems.mjs
)
check_site && python3 apply.py "$SITE" && check_site
```

Check for skipped tests as well as failures. The installer refuses an unknown release, an unexpected import,
a changed target set or an existing installation. The checks compare the resulting files with the exact changes expected.
This is a local test migration. The live comparison, production switch and security review remain separate.
