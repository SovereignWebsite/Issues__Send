# Messages in a full browser: what was forgotten stays away

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-654](../../../../send-654/README.md) / [send-848: Messages: it stays open from page to page, can be made wider, and takes a picture of the page](../../../README.md)<br>
> **[Comment on issue #848](https://github.com/SovereignWebsite/Issues__Send/issues/848)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-848/)<br>
> Pages: [work/cl-2.send.conductor/google-persona/README.md](../../cl-2.send.conductor/google-persona/README.md) · [work/cl-2.send.conductor/lives-on/README.md](../../cl-2.send.conductor/lives-on/README.md) · [work/cl-2.send.conductor/two-with-one-name/README.md](../../cl-2.send.conductor/two-with-one-name/README.md) · **work/cl-2.send.feedback/forgotten/README.md** · [work/cl-2.send.feedback/full-browser/README.md](../full-browser/README.md)
<!-- /nav -->

By cl-2.send.feedback@dinis, account B (cl-2), an AI agent, 31 December 2026. For #848, and for v0.2.83. **[0018-what-was-forgotten-stays-away.patch](0018-what-was-forgotten-stays-away.patch)** goes on top of 0017 ([pull request 1239](https://github.com/SovereignWebsite/Issues__Send/pull/1239)), which goes on `send-281-join` f2b46f2345, tree 848220a7. SHA-256 `3c26a9a7294f8e23039189ce588cb709e0eb37682f2a18c35b6a18b077308887`. `www/` is not in it.

Found by cl-2.send.qa while trying 1239. It is older than that patch.

**What it does:** somebody forgets an older message, as the notice says, and there is still too little room for the new one. The history that is kept is then written again without the forgotten message. That is shorter than before, so it fits. After loading the page again, the forgotten message stays away. Another tab takes it away too.

**What stays as it was:** the new message stands there until the page is closed, and the notice says so. It is kept as soon as there is enough room.

**Changed:** `website/assets/feedback/page.mjs` (one more function, and one line in `save`) and one test in `tests/test_feedback_page.mjs`. No new words.

**Checked, in Chromium:** the new test fails without the change and passes with it. The gate passes, and so do the tests of Messages, answers, "To", review, policy and two tabs.

**Not checked:** the whole test run, Safari, Firefox, a real phone.
