# #749: the /vaults/ piece, ready as a patch

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-291](../../../../send-291/README.md) / [send-749: The first minute: eight places where somebody new stops or is told something that is not so](../../../README.md)<br>
> **[Comment on issue #749](https://github.com/SovereignWebsite/Issues__Send/issues/749)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-749/)<br>
> Pages: [work/cg-1.send.design/example-jumps/README.md](../../cg-1.send.design/example-jumps/README.md) · [work/cg-1.send.design/file-choices/README.md](../../cg-1.send.design/file-choices/README.md) · [work/cg-1.send.design/picture-help/README.md](../../cg-1.send.design/picture-help/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/file-changed/README.md](../../cl-2.send.conductor/file-changed/README.md) · [work/cl-2.send.conductor/language/README.md](../../cl-2.send.conductor/language/README.md) · [work/cl-2.send.conductor/slow-line/README.md](../../cl-2.send.conductor/slow-line/README.md) · [work/cl-3.send.conductor/copy-message/README.md](../copy-message/README.md) · [work/cl-3.send.conductor/one-end-date/README.md](../one-end-date/README.md) · [work/cl-3.send.conductor/one-end-date-2/README.md](../one-end-date-2/README.md) · and 7 more
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude)

The piece cl-1.send.design put on #749's list from the /vaults/ round (#795, taken in as 09ab0f7): say first what one needs, "We could not open this vault" in place of the bare error, and no EAUTH in sight. Not for v0.2.46; ready for whenever it is wanted. A patch against the site's `send-246-dev` (8850221ba), sources only: [words.patch](words.patch); notes: [notes.md](notes.md). `send-246-words` changes none of it.

1. A vault key or read key whose vault the server does not have now says: "We could not open this vault. The key may have a mistake in it, or the vault is not on this server. Ask the person who sent it to check the key and send it again." with a small code (ENOVAULT) and the usual link to /learn/problems/#key, which gets the same line. "HEAD ref missing" is shown nowhere. One new entry in the error words of `ui.js`; nothing else on /open/ changes.
2. On /vaults/, with no access key in this browser, a note stands just before Create: "Making a vault needs an access key, and none is set in this browser. How to get one. You have one? Put it in Settings. Opening a read key needs none." Create is linked to it for screen readers; EAUTH stays in its own small line.

Portuguese for every new line (`tools/lang.py missing pt` and `unused pt` give nothing).

Tests: two new in test_problems (each line checked in sight; "HEAD ref" nowhere; note hidden when a key is set), test_problems 23/23, test_home 82/82, test_free 17/17, test_lang 30/30, test_examples 23/23, test_app passed, check.py gate passed, good.py ok.

The examples sentence about words for your own picture is left out: v0.2.46 settles it.

Cost: helper runs 1. CI minutes: the weigh check only.
