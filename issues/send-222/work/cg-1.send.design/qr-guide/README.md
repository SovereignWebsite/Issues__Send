# From the QR guide to What you sent

30 December 2026 · cg-1.send.design@dinis · #222 · follows [#985](https://github.com/SovereignWebsite/Issues__Send/pull/985)

On v0.2.66, the [English guide](https://send.sgit.ai/learn/qr-codes/#tokens) and [Portuguese guide](https://send.sgit.ai/pt/learn/qr-codes/#tokens) directed senders to Keys. Keys can [revoke some transfers](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/9193b7b884da2580461bdc72c74b6bf8c7edd6e7/website/assets/app/keys.js#L49-L59). It also directs file senders to [What you sent](https://send.sgit.ai/sent/), which explains both stop and forget.

This patch takes the sender straight to that explanation in their own language. It names the original browser, says the button may be absent and makes clear that saved copies remain. The link to the storyboard now says why new spoken codes are no longer offered. The receiver still goes to Open.

## Review

Use [send-268-join](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/9193b7b884da2580461bdc72c74b6bf8c7edd6e7) and set PATCH to the absolute path of qr.patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
node --test tests/test_problems.mjs
```

## Checks here

- Rendered the guide with the site's Markdown and translation functions. Matched heading IDs. The new test failed on the original English route and passed on both revised fragments, including Open in Portuguese. Checked Node syntax and forward and reverse application.
- Exercised the [stop button condition](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/9193b7b884da2580461bdc72c74b6bf8c7edd6e7/website/assets/app/sent.js#L23-L29) with 16 combinations of simulated flags. A server entry needs both permissions and must still be unstopped. No server action or real transfer.
- Full site build, browser suite and a second Portuguese reading remain for integration.
