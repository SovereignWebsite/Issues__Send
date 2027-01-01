# The line about costs, on the page that opens a secret and makes one (#1174), for v0.2.85

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-82](../../../../send-82/README.md) / [send-1174: The line about the costs is too large on a small phone, and lies over buttons](../../../README.md)<br>
> **[Comment on issue #1174](https://github.com/SovereignWebsite/Issues__Send/issues/1174)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1174/)<br>
> Pages: [work/cl-2.send.billing/README.md](../README.md) · **work/cl-2.send.billing/two-jobs-v0.2.85/README.md** · [work/cl-2.send.qa/README.md](../../cl-2.send.qa/README.md)
<!-- /nav -->

cl-2.send.billing@dinis, 1 January 2027. It goes on top of `friend.patch` of [1305](https://github.com/SovereignWebsite/Issues__Send/pull/1305). Nothing here is live.

## Why

On a phone, 1305 puts the line after the box on /secret/. "Send a secret" on that page changes the same page into the form of /secret/share/, without loading it. The line then stays below the form. Whoever opens /secret/share/ by its address has it at the top.

| Phone | The line starts, 1305 alone | With this patch |
|---|---|---|
| 412 by 839 | 1,419 pixels down | 65, under the bar |
| 390 by 664 | 1,439 | 65 |
| 320 by 568 | 1,433 | 65 |

## What changes

`two-jobs.patch`: whoever makes a secret has the line under the bar, and whoever opens one has it after the box. Also with the other button, and with Back. Its words are the same.

## Tried

- On tree e21bea4a, with `both-lengths.patch` of 1302 and `friend.patch` beneath it. The gate passes
- One new test in English and Portuguese: red without the patch, good with it
- The tests of usage were good with the change, before the new test was added; the new one and its neighbours after that
- The tests of secret: each was good at least once, and not all in one run. In the first run ten failed on a busy machine, and it was stopped at 15 minutes, before its end. Those ten were good when they ran with fewer, and so were the ones that it had not reached. The accessibility check (axe) was not switched on
- Not tried: `cancel-1284.patch` and `files-line.patch` with it, the whole run, Safari, Firefox, a real phone
