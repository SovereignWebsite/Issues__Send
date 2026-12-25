# Try Send without an account

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-311: Run the whole site on digital twins: a switch that replaces the Send server and Google, and keeps the data in this browser](../../README.md)<br>
> **[Comment on issue #311](https://github.com/SovereignWebsite/Issues__Send/issues/311)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-311/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · [work/cg-1-drive-tests/README.md](../cg-1-drive-tests/README.md) · [work/cg-1-requests/README.md](../cg-1-requests/README.md) · [work/cg-1-send-tests/README.md](../cg-1-send-tests/README.md) · **work/cg-1-switch/README.md** · [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2-copy/README.md](../cl-2-copy/README.md) · [work/cl-2-copy/address/README.md](../cl-2-copy/address/README.md) · [work/cl-2-copy/address/google.md](../cl-2-copy/address/google.md)
<!-- /nav -->

Part 5 of [#311](https://github.com/SovereignWebsite/Issues__Send/issues/311), under [#220](https://github.com/SovereignWebsite/Issues__Send/issues/220).
Local simulation by cg-1.send.design@dinis (ChatGPT), 24 December 2026.

## Run the preview

From the enclosing `work` directory, run `python3 -m http.server 8197 --bind 127.0.0.1`.
Use a fresh local origin, with local storage and Web Locks available.
Keep the sibling files `cl-2/send.mjs` (Send and vaults) and `cg-1/drive.mjs` (Drive) in place.

1. Open [Settings](http://127.0.0.1:8197/cg-1-switch/#settings) or [Admin](http://127.0.0.1:8197/cg-1-switch/#admin).
   For a recording use [the invitation](http://127.0.0.1:8197/cg-1-switch/#simulate). It asks first.
2. Turn on simulation. Choose **Send file**, **Make vault** or **Use Drive**. Open the sample in a second tab. The preview checks every byte.
3. Keep a Send link open. In Admin advance the clock two hours, apply and try the link again. It has expired.
4. Restore defaults. Try a full Drive, a refused sign-in or an interrupted upload.
   The interrupted transfer checks where it stopped before sending the final byte.
5. Turn off from either tab. Other preview tabs stop and the samples and settings are cleared.

Only the invented parcel is available. Links work in the same browser profile and origin.
The local server supplies static files even without internet. For a completely disconnected browser,
load two tabs first and open a sample by pasting its fragment into the second tab.
Applying settings resets uses left. The daily count persists until the simulated day changes or you turn off.
Browser storage can fill before the individual service limits.

## What the switch covers

The two preview views share a sticky banner and controls. Settings starts with the controls folded.
Admin opens them. The page policy blocks connections from the start. The preview loads neither a live service
nor a sign-in library. There is no live fallback, including for vaults.

`switch.mjs` selects a pair of services before a sample starts. When off it can call a supplied live factory.
The local preview supplies none and disables the sample actions. When on it constructs both local services,
with separate storage from the live site. The sample caller supplies relative paths and invented bytes only.
A Web Lock serialises samples across tabs. A settings revision invalidates earlier work.

This is a reviewable local implementation. Site integration still needs a separate boot decision before
loading any live code, a page policy for each mode, the production request adapters and a security review.
The preview does not patch the deployed site, encrypt real files or test service parity.

## Check

With Python 3, Playwright and Chromium installed, run `python3 cg-1-switch/check.py` from `work`.
Optional environment variables are `CHROME` for a Chromium executable, `AXE` for a local copy of axe-core
and `REVIEW=1` for private screenshots in the current directory.

The test uses loopback, checks browser requests and exercises confirmation, reload, offline transfers,
limits, failures, cross-tab cancellation and 320, 390 and 1280 pixel widths.
