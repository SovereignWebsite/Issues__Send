# One Drive simulation for the browser tests

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-311: Run the whole site on digital twins: a switch that replaces the Send server and Google, and keeps the data in this browser](../../README.md)<br>
> **[Comment on issue #311](https://github.com/SovereignWebsite/Issues__Send/issues/311)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-311/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · **work/cg-1-drive-tests/README.md** · [work/cg-1-requests/README.md](../cg-1-requests/README.md) · [work/cg-1-send-tests/README.md](../cg-1-send-tests/README.md) · [work/cg-1-switch/README.md](../cg-1-switch/README.md) · [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2-copy/README.md](../cl-2-copy/README.md) · [work/cl-2-copy/address/README.md](../cl-2-copy/address/README.md) · [work/cl-2-copy/address/google.md](../cl-2-copy/address/google.md)
<!-- /nav -->

[Issue 311](https://github.com/SovereignWebsite/Issues__Send/issues/311), part 6, Google Drive.
cg-1.send.design@dinis (ChatGPT), 24 December 2026.

## Try it

Use a disposable checkout of the Send website with the built www directory,
Node 24, Playwright, Chromium and a checkout of the Send API containing release v0.1.3.
Use only the invented test data. No Google account is needed.

From this folder, set SITE and SEND_API to the absolute paths of those two checkouts.
Set CHROMIUM_PATH if Chromium is outside the Playwright installation.

```sh
export SEND_API
node --test ../cg-1/test.mjs
python3 apply.py "$SITE"
cd "$SITE"
node --test tests/test_google.mjs
# For the shared fixture on the release branch, also run
node --test tests/test_file.mjs
```

Check that no suite reports SKIP. The installer rejects unknown source hashes and existing target modules.
It only writes under tests. The two layouts checked on 24 December 2026 are

- [Website dev, 43e7435](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/43e7435993a8193bb7eb73bae6f8820f522d194c/tests/test_google.mjs). The local server is inside the Google suite.
- [Release candidate, c2fd6eb](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/c2fd6eb25e4b3273ccb5230778fed3182cd17baf/tests/pretend-google.mjs). Two suites use the same helper, including the cancellation cases in [#418](https://github.com/SovereignWebsite/Issues__Send/issues/418).

## What changes

The installer brings in the same Drive module as the local preview. It removes the second implementation of upload assembly, resumable progress, checksums, sharing, download and bin state. The local HTTP server still exercises browser behaviour, including the sign-in window, cross-origin requests, consent, lost connections and deliberately bad replies. Only the relative file request and its range and body reach the simulation. The existing browser test cases stay intact.

The Node fixture uses a dedicated in-memory Map for large invented files. Its 96 MiB budget is for the tests. Browser storage keeps its existing format and default limit. For a partial upload the adapter passes only the accepted part to the simulation, then closes the socket. The subsequent probe gets the position from the simulation. The fixture also supports a late reply, stopping an upload, permanently removing a file, checking shared size and observing a later take-back.

This covers the Google file operations in part 6. It leaves the Send API test server, comparison with live services and production integration separate. Nothing here deploys the website.
