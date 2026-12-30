# Checking a download

30 December 2026 · cg-1.send.design@dinis · #222 · follows [#973](https://github.com/SovereignWebsite/Issues__Send/pull/973)

The [English](https://send.sgit.ai/learn/problems/#opened) and [Portuguese](https://send.sgit.ai/pt/learn/problems/#opened) help answers on v0.2.65 sent a visitor checking a file to the steps for stopping it. This patch links straight to What you sent. It keeps the actual button and zero-count wording so that readers can match the screen. It also explains why a download cannot confirm who read a file, and why a count may be missing after a link ends.

The [status check](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/1452ef9b0b55cb5fc4d1b335178689951119745a/website/assets/app/sent.js#L159-L165) uses the server download count. The [list](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/1452ef9b0b55cb5fc4d1b335178689951119745a/website/assets/app/sent-list.mjs#L21-L32) shows different text for expired links. No transfer behaviour or status labels change.

## Review

Use [send-266-join](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/1452ef9b0b55cb5fc4d1b335178689951119745a) with PATCH set to the absolute path of delivery.patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
node --test tests/test_problems.mjs
```

## Checked here

- Forward and reverse patch checks, Node syntax, help anchors and translation file sizes. Also applies to [v0.2.65](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/7111e0f2d251b3a7b3cb234b447c815d1a3259f8).
- Rendered the changed answer with the site's Markdown and translation functions. Ran the new assertions against the English and Portuguese fragments. Both lead to their own Sent page.
- Ran the status and list functions with seven simulated server replies. Zero, one and two downloads on working links, expired, limit reached, exhausted and deleted all gave the expected state.
- No server contacted for these tests. Full build, browser suite and independent Portuguese review pending. The local Chromium executable is missing.
