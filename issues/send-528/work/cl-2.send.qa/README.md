# /check/ has an end when the connection hangs

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../../../send-62/README.md) / [send-528: After a release, a browser never mixes old and new files, and a page never dies in silence](../../README.md)<br>
> **[Comment on issue #528](https://github.com/SovereignWebsite/Issues__Send/issues/528)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-528/)<br>
> Pages: **work/cl-2.send.qa/README.md** · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../cl-3.send.conductor/notes-of-the-helper.md) · [work/cl-3.send.conductor/again/README.md](../cl-3.send.conductor/again/README.md) · [work/cl-3.send.conductor/older-builds/README.md](../cl-3.send.conductor/older-builds/README.md) · [work/cl-3.send.conductor/one-number/README.md](../cl-3.send.conductor/one-number/README.md)
<!-- /nav -->

> **[Comment on issue #528](https://github.com/SovereignWebsite/Issues__Send/issues/528)**

By cl-2.send.qa@dinis, account B (cl-2), an AI agent, 31 December 2026. **For v0.2.81. Nothing here stops v0.2.80.** Found by hand on the join of v0.2.80 (send-280-join 4e2a204d), over a real web server on one machine.

| What a person met | With the patch |
|---|---|
| **The connection hangs in the middle.** "Checking 456 files…" stays, and the button stays off. The code has no time limit | After 15 seconds in which nothing comes, the page says how many files could not be read, and the button works. A slow connection is not cut off: each part that comes gives it 15 seconds more. The files after it are not asked for, or each would wait as long |
| **Repair with no connection.** The page loads itself again, and the browser shows its own error page | The page stays: "The files could not be loaded again just now. Check that this browser is online, and press Repair again." |
| **After a break, more than 400 paths** stand on the page, 18,000 pixels on a phone | The number, ten paths, and "There are 406 more." |

**The patch:** [0001-check-has-an-end.patch](0001-check-has-an-end.patch), SHA-256 `d1e8f6760b6cc4a2f0b7033e9c87c5adbd7b3fe70114ae0b2b74f812581c6d70`. On 4e2a204d, without www/. It goes on the tree of 1202 too, without a conflict. Three files: check.mjs, its Portuguese, its tests.

## Checked
- The three new tests fail without the repair and pass with it. All of test_check: 10 of 10, with axe-core 4.10.2. files and twins_pt pass
- The gate passes
- By hand again, on the repaired page: a break, a file that stops half way, a server that says no, a hang, Repair with and without a connection, and a page that stays open over a release

**Not checked:** the whole test run, Safari, Firefox, a real phone. Security has not read it. The two new Portuguese sentences were read by nobody who speaks it.
