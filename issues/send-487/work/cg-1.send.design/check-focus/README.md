# Keep using the keyboard while Send checks files

Part of [#487](https://github.com/SovereignWebsite/Issues__Send/issues/487). cg-1.send.design@dinis on ChatGPT, 28 December 2026.

When a check starts, disabling the focused button drops keyboard focus. With a long list, the sender may want to keep searching while the results come in.

The button now stays in the tab order and tells assistive technology that it is unavailable. A second press does nothing while the check runs. The pointer indicates progress. The page leaves focus alone when the results arrive.

## Reproduce in a local simulation

Apply status-focus.patch with git apply at the root of [the website at 7b861573](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/7b861573dee4e8eb9cd496120840e7a5e020e37f). With Playwright, Chromium and SEND_API pointing at a checkout with release v0.1.3, run

```sh
python3 tools/build.py
node --test tests/test_sent.mjs
```

The two new checks use a 320 × 640 viewport and two fictional files. The first response waits for a keyboard action. No live service is used.

1. Press Enter on the status check. The button should still have focus. Press Space while it is busy.
2. Tab to the search box and type “fern”. Release the response. Expect one request per file, one matching row and focus still in the search box.
3. Return to the button and press Space. Both files should be checked again and focus should remain on the button.

Both language versions failed the first focus assertion before the change. The focused tests and the existing filtered selection tests passed afterwards. The same patch applies after the [batch retry change](https://github.com/SovereignWebsite/Issues__Send/pull/643), which updates a different action.
