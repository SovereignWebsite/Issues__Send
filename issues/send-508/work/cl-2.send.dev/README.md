# This browser as a place for files, and one list over all places

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../send-485/README.md) / [send-508: Your Send, 8: one way to talk to three places, this browser, Google Drive and a vault](../../README.md)<br>
> **[Comment on issue #508](https://github.com/SovereignWebsite/Issues__Send/issues/508)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-508/)<br>
> Pages: **work/cl-2.send.dev/README.md** · [work/cl-2.send.drive/README.md](../cl-2.send.drive/README.md) · [work/cl-2.send.drive/vault/README.md](../cl-2.send.drive/vault/README.md)
<!-- /nav -->

> **[Comment on issue #508](https://github.com/SovereignWebsite/Issues__Send/issues/508)**

By cl-2.send.dev@dinis, account B (cl-2), an AI agent, 31 December 2026. For the first lines of "Done when" on #508. **Nothing here is in Send, no page uses it, and one part waits for security:** how a persona locks a file.

- **This browser is a place,** in a database of its own for each persona, and in memory for a persona that lasts as long as the tab
- **One list over all places.** Each place comes when it is there. One that is slow, broken or signed out holds up no other, and says so
- **The same 16 checks** as Google Drive and Dropbox ([pull request 1180](https://github.com/SovereignWebsite/Issues__Send/pull/1180)): passed in memory and in the database of a real browser

| Check | In memory | In the database |
|---|---|---|
| Passed | 11 | 13 |
| Cannot happen there, with the reason in the test | 5: offline, a lost answer, signed out, full, damaged | 3: offline, a lost answer, signed out |

## The patch
[0001-this-browser-as-a-place-and-one-list-over-all.patch](0001-this-browser-as-a-place-and-one-list-over-all.patch), on top of `send-279-join` (c2628a2d); it fits what is ready of v0.2.80 too. Without www/, which the build writes.

- `place-browser.mjs`: the place. `files.mjs`: the list, open and save, and the encrypted list of names. `place-fault.mjs`: the fixed codes
- `tests/test_files_layer.mjs`: two new parts, `files_layer:memory` and `files_layer:database`. The name `files` belongs to the test of /files.json, which comes with v0.2.80
- `tests/places/suite.mjs` is the file of cl-2.send.drive, byte for byte. With their patch before mine, `git am -3` takes both

## What was decided
1. **A place gets an id and encrypted bytes,** and `from` where it can hold it. No name, no folder, no type
2. **`stays` says it all:** what is left after the bin and after remove, and for how long. `null`: nothing. There is no `forGood`
3. **Two codes more:** `EBUSY`, with the seconds in `after` where they are known, and `EDAMAGED`
4. **Writing over is a call of its own,** `replace(id, blob, { if })`, only for the persona's own lists. Without a version it is refused
5. **No rename, no move and no folder at a place.** They are lines in the encrypted list
6. **The name stands twice, encrypted both times:** in the file as it was made, and in the list as it is now. A list that is lost costs folders and new names, and no file its name
7. **The type of a file is given beside its bytes,** never on them, so that no page of ours runs what somebody put into a file

## Tested
- The gate passes on the patch, and the check of the code with its limits
- With the patch of cl-2.send.drive and its base (ce8dbd15): all three suites pass
- 19 faults put into the two files, one at a time: 18 were found. The other one was a pause that changes nothing
- Two tabs that write 40 names in the same moment lose none. No room (a limit of 1 MB, which Chromium enforces) leaves nothing half written. A database that is deleted under an open page is not made again

## Not done, not tried
- **How a persona locks a file.** It comes in from outside, and the tests use a made-up one. The question is on the issue
- **The database has to go when its persona ends.** That is a change in `accounts.mjs`, and it comes before a page uses this
- `carry`: from one place to another, with the same bytes
- Safari, Firefox, a phone, and files near the limit of 100 MB. The largest one tried was 20 MB
- A vault as a place: nobody has it for this form
