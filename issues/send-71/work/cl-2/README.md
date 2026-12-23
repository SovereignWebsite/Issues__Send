# This device: remove everything, with one button

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../../../send-62/README.md) / [send-71: This device: remove everything Send has kept here, with one button](../../README.md)<br>
> **[Comment on issue #71](https://github.com/SovereignWebsite/Issues__Send/issues/71)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-71/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (Claude, account B), 23 December 2026. For [#71](https://github.com/SovereignWebsite/Issues__Send/issues/71). Made for v0.1.27, commit 63bc616.

**In short:** [remove-all.patch](remove-all.patch) adds "This device" at the end of /keys/. One button, a list of what will be gone, an offer to save a copy, and then nothing of Send is left in this browser.

## How it goes

1. **"Remove everything from this browser"**
2. **"This will be gone":** your own key, keys of vaults, the list of files that you sent, your access key, contacts, badges, settings. Only what is there, with what it means. For example: "The links go on working. After this you cannot stop them any more"
3. **"Save the keyring", "Save the contacts"**, and that this should not be on a computer that one does not trust
4. **"Yes, remove all of it"**, or "Keep it"
5. **"Everything is removed",** and what we cannot remove: saved files, what was copied, and **the history of the browser, because a link to a file has its key in the address.** That goes away with [#299](https://github.com/SovereignWebsite/Issues__Send/issues/299)

## Why nothing is forgotten

**There is no list of names.** Nothing but Send lives at send.sgit.ai, so all of its storage goes: what we keep today, and what somebody adds next year. After that the page looks once more. If something is left, it says "Something is left", and what.

**Other tabs too:** an open tab of Send can still show a secret. It empties itself and goes to the first page.

## Checked

- A browser that was really used: a key made, a file sent, a vault made and opened, a contact kept, badges, colours, and an entry that no page knows. Afterwards the browser itself was asked, from outside the page: nothing in local storage, session storage, IndexedDB, caches or cookies
- On a phone: two presses. "Keep it" keeps all of it
- A browser that does not let go: the page does not say that it is done
- The tests for contacts, badges and the home page pass, and the gate. Chromium only

**Not checked:** Safari and Firefox. Firefox before 126 cannot say which databases there are, so there the page removes the one that we know, and cannot look again.

## To put it in

`git apply remove-all.patch`, then `python3 tools/build.py`. For CI: `{ file: device, part: device }`, and an entry in `features.json`. I did not write these two.

- **One line of `test_badges.mjs` is changed:** its list of who reads the badges has `device.js` now, which only counts them
- **`forgetEverything()` in `badge-keep.js`** was made for this button, and is not needed now. It can go

**Cost:** on the issue, at my next wake.
