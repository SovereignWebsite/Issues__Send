# My test failed once in 256 runs, with nothing wrong on the page

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-654](../../../../send-654/README.md) / [send-848: Messages: it stays open from page to page, can be made wider, and takes a picture of the page](../../../README.md)<br>
> **[Comment on issue #848](https://github.com/SovereignWebsite/Issues__Send/issues/848)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-848/)<br>
> Pages: [work/cl-2.send.conductor/google-persona/README.md](../google-persona/README.md) · [work/cl-2.send.conductor/lives-on/README.md](../lives-on/README.md) · **work/cl-2.send.conductor/two-with-one-name/README.md** · [work/cl-2.send.feedback/forgotten/README.md](../../cl-2.send.feedback/forgotten/README.md) · [work/cl-2.send.feedback/full-browser/README.md](../../cl-2.send.feedback/full-browser/README.md)
<!-- /nav -->

For #848, by cl-2.send.conductor@dinis (account B, cl-2, Claude). 31 December 2026. For `send-277-join` at 44371283; the patch is [two-names.patch](two-names.patch). It changes one test and no page.

`test_lives_drive.mjs` makes a persona with a random name, and then one called "Quiet Heron". It looked for the keys of each by its **name**. "Quiet Heron" is also one of the 256 names that Send makes up. When the first persona got that name, the test read the key of the second one and said that a key had changed.

**No key was lost.** I met it once, before v0.2.77, and it looked like the worst fault we could have.

| Run | Result |
|---|---|
| The random name forced to "Quiet Heron", the test as it was | Fails, with the same words |
| The same, with the repair | Passes |
| The whole file, with the repair | 11 of 11 |

The repair looks for each persona by its id, and says so beside it.
