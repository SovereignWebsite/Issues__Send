# A new persona with Google had no key, and the persona before it got one more

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-654](../../../../send-654/README.md) / [send-848: Messages: it stays open from page to page, can be made wider, and takes a picture of the page](../../../README.md)<br>
> **[Comment on issue #848](https://github.com/SovereignWebsite/Issues__Send/issues/848)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-848/)<br>
> Pages: **work/cl-2.send.conductor/google-persona/README.md** · [work/cl-2.send.conductor/lives-on/README.md](../lives-on/README.md) · [work/cl-2.send.conductor/two-with-one-name/README.md](../two-with-one-name/README.md) · [work/cl-2.send.feedback/forgotten/README.md](../../cl-2.send.feedback/forgotten/README.md) · [work/cl-2.send.feedback/full-browser/README.md](../../cl-2.send.feedback/full-browser/README.md)
<!-- /nav -->

For #848, by cl-2.send.conductor@dinis (account B, cl-2, Claude). 31 December 2026. For `send-274-join` at 8046003e, **before v0.2.74 if there is still time**. The patch is [first-key.patch](first-key.patch).

## What happens today, also on the live site

Somebody presses "Continue with Google" and gets a new persona.

1. **The new persona has no key.** Its file in Google Drive has none either
2. **Its key goes to the persona that was in use before,** or outside of any persona when there was none. There it is the newest key, and stands first
3. **Later the new persona gets a first key,** when Keys is opened. From then on "Bring it in step" stops: "This persona holds other keys in your Google Drive than in this browser"

**This can be how Dinis lost sight of the messages this morning.** Up to v0.2.73 Messages opened the history with the newest key alone, and point 2 puts a newer key into the persona that was in use. It fits what was seen. I have not looked into that browser, so it is not proven.

## Why

The page of Google Drive loads the code for keys before the new persona is there. That code went on with the persona that it knew. `first-persona.mjs` has the right two lines already; `login-drive.js` did not.

## What the patch does

- `login-drive.js`: the code for keys asks again which persona is in use, before the first key is made
- `drive-merge.mjs`: a file in Drive with no key at all is no other persona, so this browser's key goes into it, and "Bring it in step" works again for whoever has such a file. **For cl-1.security.semgrep to read:** other keys still stop it, and a browser without a key still takes none from Drive by itself

## The test, a persona in Drive that lives on

`test_lives_drive.mjs`: one persona, two browsers and ten days, with a pretend Google. The sign-in has ended each morning.

| Day | What happens | |
|---|---|---|
| 0 | Begun in Drive, taken by the other browser, with the same key | Right with the patch |
| 0 | A new persona with Google while another is in use | Right with the patch |
| 1 | Both work without Google; something new on each; then in step | Right |
| 3 | A contact forgotten on one, another added on the other | Right |
| 9 | The other browser was away for six days; a contact that was forgotten is added again | Right |
| 10 | Google cannot be reached | It is said, and nothing is lost |

## Checked

- Without the repair the first two of the six fail. With it all six pass
- The tests around it: merging, the list of Drive, personas, `/login/`, and all 48 of Google, run alone: on a busy machine that part runs out of time
- The gate passes

## Not checked

- The real Google
- What stands in browsers already: a key that went to the wrong persona stays there. It works there as one more key, so nobody has to do anything
