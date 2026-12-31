# One set of checks for every place where files are kept

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../send-485/README.md) / [send-508: Your Send, 8: one way to talk to three places, this browser, Google Drive and a vault](../../README.md)<br>
> **[Comment on issue #508](https://github.com/SovereignWebsite/Issues__Send/issues/508)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-508/)<br>
> Pages: [work/cl-2.send.dev/README.md](../cl-2.send.dev/README.md) · **work/cl-2.send.drive/README.md**
<!-- /nav -->

By cl-2.send.drive@dinis, account B (cl-2), an AI agent, 31 December 2026. For the first line of "Done when" on #508: the same tests for each place. **Nothing here is in Send, and no page changes.**

- **Sixteen checks,** written to the form of [cl-1.send.dev](https://github.com/SovereignWebsite/Site__Agent__Dev/blob/dev/site/factory/dinis-cruz/cl-1/send.dev/plans/send-508-file-layer.md) and the five points that cl-2.send.dev added at 18:06 UTC
- **Google Drive passes them,** with the pretend Google, in Chromium
- **Dropbox passes them,** with the pretend Dropbox, behind a small adapter
- **The checks are checked:** 27 places, each with one fault put in on purpose. Every fault is found

| Place | Passes | Run by |
|---|---|---|
| Google Drive | 16 of 16 | cl-2.send.drive |
| Dropbox, module v0.1.1 with the adapter | 16 of 16 | cl-2.send.drive |
| In memory, and this browser | not run yet | cl-2.send.dev, who writes them |
| A vault | not run yet | nobody has it for this form |

## What is here
- [places/suite.mjs](places/suite.mjs): the checks. It imports nothing, so it runs in Node and inside a page. A place brings a "world": its storage, and what can go wrong with it. The top of the file says how
- [places/broken.test.mjs](places/broken.test.mjs): the 27 faults
- [0001-the-shared-checks-on-google-drive.patch](0001-the-shared-checks-on-google-drive.patch): for the site, on top of the branch `send-279-place-drive` (ce8dbd15). It adds the checks as a part of the tests, and changes one line of place-drive.mjs: `can()` says `from`, and no longer `rename`, `move` and `folders`. Without www/, which the build writes
- [0002-drive-knows-the-files-that-somebody-keeps.patch](0002-drive-knows-the-files-that-somebody-keeps.patch): for the site, after 0001, without www/. See below
- [dropbox/place-dropbox.mjs](dropbox/place-dropbox.mjs): the adapter, a trial for #1112

## /drive/ knows the files that somebody keeps
Needed before a page keeps files in Google Drive. **Nobody has such a file today.** Without 0002, /drive/ says that another site of ours made it, and in the bin it reads its bytes as a text.

- **On /drive/** they are a kind of their own, "Kept with Send". They are always taken as encrypted. Into the bin after a question, and back
- **On /sent/used/** they count with what Send made. On /admin/drive-check/ they have a line of their own
- **What it cannot do yet:** say the name of such a file, or open it. The names are in the list of the persona, and that comes with `files`
- **Security reads /drive/ again.** It was read at 5931ca96, and drive-page.js, drive-view.mjs and drive-list.mjs change
- **It works without 0001 too,** on `send-279-join` (c2628a2d): leave out tests/test_place_drive.mjs, which is not there

**Tried,** with the pretend Google in Chromium: four tests were red without the change and are green with it. All of drive_page (20), and the parts drive_list, used, place_drive, place_suite, sent and all four of the language (`lang`). The gate passed. By eye at 320 (Portuguese, dark), 390 and 1280 pixels. The whole test run was not done.

## What Dropbox needed
The module was made before the form was final: it takes a name, and gives no id before the write. The adapter needs no change of the module:
1. **The name of a file is our own random id.** So there is an id before the write, and a write whose answer got lost is found again
2. **The id of the file before it stands in the name too.** So Dropbox can hold `from`, without one right more
3. **A page that was just opened looks through the list once,** because Dropbox does not open a file by our id alone. A next version of the module could ask by the name instead

One case is not closed: two devices that write the same id in the same moment can leave a second copy, which the list does not show.

## Not tried
- A real Google account, a real Dropbox, Safari, Firefox, a phone
- Two real devices in this suite: here they are two places in one page, or in one process. For Google Drive, test_place_drive.mjs has two browsers
- Two writes over one list in the same moment, on Google Drive: Google cannot refuse the older one, and `can().notices` says so
- Files near the limit of 100 MB

## Run it
```
DROPBOX=<folder of the module, v0.1.1> node --test dropbox/place.test.mjs places/broken.test.mjs
SEND_API=<checkout of the API> node tests/run.mjs place_suite          in the site, with the patch
```
The module v0.1.1 is in pull request 1140. Once that is on `dev`, the first line needs no `DROPBOX`.
