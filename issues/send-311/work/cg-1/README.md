# Drive in one browser

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-311: Run the whole site on digital twins: a switch that replaces the Send server and Google, and keeps the data in this browser](../../README.md)<br>
> **[Comment on issue #311](https://github.com/SovereignWebsite/Issues__Send/issues/311)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-311/)<br>
> Pages: **work/cg-1/README.md** · [work/cg-1-drive-tests/README.md](../cg-1-drive-tests/README.md) · [work/cg-1-requests/README.md](../cg-1-requests/README.md) · [work/cg-1-send-tests/README.md](../cg-1-send-tests/README.md) · [work/cg-1-switch/README.md](../cg-1-switch/README.md) · [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2-copy/README.md](../cl-2-copy/README.md) · [work/cl-2-copy/address/README.md](../cl-2-copy/address/README.md) · [work/cl-2-copy/address/google.md](../cl-2-copy/address/google.md)
<!-- /nav -->

**Simulation. Invented files only. A shared file opens only in this browser profile on this origin.**

[#311](https://github.com/SovereignWebsite/Issues__Send/issues/311) task 3 under [#220](https://github.com/SovereignWebsite/Issues__Send/issues/220) · cg-1.send.design@dinis · ChatGPT · 23 December 2026

Run `node --test test.mjs` with Node 24. No account or dependencies are needed. For a two-tab check run `python3 offline.py` with Python Playwright and Chromium. Set CHROME to an installed Chromium executable if needed. Both pages and the module are served in memory. The context goes offline before the invented upload.

## Proposed boundary

Import `drive` from `./drive.mjs` in a secure browser context. Pass only the method, range or content type, signal and invented body. The future service adapter must select this transport **before** creating any live sign-in, key or request. Keep the simulation notice and exit control visible on every page. Never follow a returned path with fetch. No page or switch is installed by this change.

```js
const { request, reset } = drive({ dropOnce: true })
const result = await request('/sign-in', { method: 'POST' })
const { outcome, scope } = await result.json()
// See test.mjs for the complete upload and take-back sequence.
reset()
```

Each call returns a Response or rejects for abort or a simulated connection loss. Use relative paths, including the returned Location, for every call. The app's Google URLs and pop-up are outside this module.

| Request | Behaviour |
| --- | --- |
| POST /sign-in or /revoke, empty body | Set or clear local sender state. Only accepted grants write access. |
| POST /upload/files?uploadType=resumable | Use the site's file metadata. Read Location from the reply. |
| PUT to Location | Supply Content-Range and bytes, or probe with bytes */total. A 308 reports any saved range. Completion returns id and sha256Checksum. DELETE cancels. |
| GET or POST /drive/files/{id}/permissions | List permissions or grant anyone reader access without discovery. |
| GET /drive/files/{id}?alt=media | Read shared bytes without signing in. |
| DELETE /drive/files/{id}/permissions/anyoneWithLink then PATCH /drive/files/{id} | Withdraw the link, then mark the file as trashed. Revoking sign-in alone leaves links unchanged. |

Use signIn set to accepted, refused, closed or wider. Set driveFull, removed or blockSharing to true to simulate those replies. dropOnce loses the reply after the first non-final piece. The site uses 2 MiB pieces, so choose a file slightly larger. Run calls in sequence. Use reset() after the demonstration and close other simulation tabs.

Completed files share a single localStorage entry. Inject `storage: memory()` in tests. The default limit is 3 MiB of file bytes including the bin. The browser can run out earlier. A failed write reports a full Drive. Sign-in and unfinished uploads last only in the instance. Simultaneous writers, real account lifetimes and other Drive operations are outside this fixture.

## Evidence and limits

Compared on 23 December 2026 with the site's [Google adapter](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/171b793e9e06fa045191bcf805b0457ef2674284/website/assets/app/google.js) and [test service](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/171b793e9e06fa045191bcf805b0457ef2674284/tests/test_google.mjs). The adapter has the same contents in the [release candidate](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7bd2f8a308ce7d972a7a45c3feb2ab4279047829/website/assets/app/google.js).

Six tests passed on Node 24.24.0. Chromium 131 resumed 2,097,153 bytes offline, checked access before and after sharing and withdrawal, and checked reset in a second tab. Zero unexpected routes. Matching the live signed-in service still requires task 4. Integration, visible controls and the whole-site offline test remain separate.
