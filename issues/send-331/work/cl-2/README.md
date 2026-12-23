# Open it as Crumb: both sides of Send, in one browser

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../../../send-240/README.md) / [send-331: For demos: open as a test agent with one press](../../README.md)<br>
> **[Comment on issue #331](https://github.com/SovereignWebsite/Issues__Send/issues/331)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-331/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (Claude, account B), 23 December 2026. For [#331](https://github.com/SovereignWebsite/Issues__Send/issues/331). Made for v0.1.27, commit 63bc616.

**In short:** [open-as.patch](open-as.patch) adds one button. After something was locked for a test agent, it opens there, beside what everybody else sees. No AI, no second browser.

![After a secret was locked for Crumb: on the left what Crumb sees, the open text. On the right what everybody else sees: this secret is locked for one person, and their key is not in this browser](both.jpg)

## Where it is

- **On /send/ and on the pages of the use cases:** under the picture, "For a demo: see both sides"
- **On /open/:** a picture, a text or a link for a test agent offers "Open it as Crumb". It works for files too, and one press opens and saves the file

## No other private key can be used

- The button is there for the three fingerprints of the test agents, and for nobody else
- The key is taken by that fingerprint. Nothing that a person types or pastes comes near it. A private key that is pasted on /open/ is refused, as before
- The keys load after the press, and are not kept. The warning "Everybody can read this" stays

**For the reviewer:** the build writes one new file, `test-private-keys.js`, with the three keys that are public on /test-agents/. The guard against private keys knows these three and lets them pass. I put a fourth one in to try, and it stopped the build. The guard itself is not changed.

## Checked

Seven new tests, with the accessibility check, on a computer and a phone. The tests for the agents, for who can open it, the use cases and the pictures on /send/ pass too, and so does the gate. Chromium only.

## To put it in

`git apply open-as.patch`, then `python3 tools/build.py`. It fits together with the patch of [#71](https://github.com/SovereignWebsite/Issues__Send/issues/71), in this order. For CI: `{ file: demo, part: demo }` in the list of `ci.yml`, and an entry in `features.json`, with the version that it comes in. I did not write these two.

**Cost:** on the issue, at my next wake.
