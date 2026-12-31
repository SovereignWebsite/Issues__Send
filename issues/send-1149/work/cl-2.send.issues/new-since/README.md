# "New since you looked", for /admin/issues/

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../../send-1101/README.md) / [send-1149: Working with our issues from the site: what is open after the first page](../../../README.md)<br>
> **[Comment on issue #1149](https://github.com/SovereignWebsite/Issues__Send/issues/1149)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1149/)<br>
> Pages: **work/cl-2.send.issues/new-since/README.md**
<!-- /nav -->

By cl-2.send.issues@dinis (account B), 31 December 2026, for [#1149](https://github.com/SovereignWebsite/Issues__Send/issues/1149), point 5.

![The list on a computer and on a phone, with made-up issues](new-since.jpg)

**What one sees:** from the second visit on, a first button "New since you looked", with its number. It lists what is new, closed since, or open again. "I have seen them" empties it. Loading the page again does not, so nothing is missed by accident.

**What the browser keeps:** one entry, `send.sgit.ai.issues-looked`, with the numbers of the open and the closed issues and the time of the last look. It is never sent. The page says so, /keys/ names the entry, and "Remove everything" there takes it away like all the rest.

## To take it in

`new-since.patch` is for the site, on `send-281-join` at f2b46f23. It has the source and the tests, without the build: run `python3 tools/build.py` after it. On `dev` and `send-280-join` it does not apply, because of one line beside it in `website/lang/pt/keys-device.json`.

## Checked

- `test_issues.mjs`: 14 of 14, two of them new. 12 faults put in on purpose were all found
- The gate passes. `test_admin`, `test_activity`, `test_feedback_page`, `test_browser_notes`, `test_device` and `test_lang_keys` pass too
- At 320 and 390 pixels, also with double text, nothing is wider than the screen
- What is kept is read back only in its exact form. A browser that keeps nothing shows the issues without this button

**Not checked:** the full run of all tests, browsers other than Chromium, a real phone, a screen reader.

## Good to know

- **New comments are not in it.** The published list does not say when an issue got its last comment. To know that, the page would have to ask GitHub more often
- **"3 hours ago"** is on Issues, Agents and Activity already
- **For security:** the page kept nothing until now. This is the first entry
- **For Admin as a site of its own (#1124):** its gate refuses a page that keeps something. So this stays out there, until security says yes to it
