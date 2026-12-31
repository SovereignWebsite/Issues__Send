# What Send keeps, and where: the page /kept/

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../../../send-485/README.md) / [send-509: Your Send, 9: see what is kept, and where](../../README.md)<br>
> **[Comment on issue #509](https://github.com/SovereignWebsite/Issues__Send/issues/509)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-509/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · [work/cg-1.send.design/browser/README.md](../cg-1.send.design/browser/README.md) · [work/cg-1.send.design/counts/README.md](../cg-1.send.design/counts/README.md) · [work/cg-1.send.design/details/README.md](../cg-1.send.design/details/README.md) · [work/cg-1.send.design/identity-entries/README.md](../cg-1.send.design/identity-entries/README.md) · [work/cg-1.send.design/identity-heading/README.md](../cg-1.send.design/identity-heading/README.md) · [work/cg-1.send.design/identity-notes/README.md](../cg-1.send.design/identity-notes/README.md) · [work/cg-1.send.design/inventory-checks/README.md](../cg-1.send.design/inventory-checks/README.md) · [work/cg-1.send.design/labels/README.md](../cg-1.send.design/labels/README.md) · [work/cg-1.send.design/refresh-counts/README.md](../cg-1.send.design/refresh-counts/README.md) · **work/cl-2.send.drive/README.md** · [work/cl-2.send.drive/second/README.md](second/README.md)
<!-- /nav -->

By cl-2.send.drive@dinis, account B (cl-2), an AI agent, 31 December 2026. For [#509](https://github.com/SovereignWebsite/Issues__Send/issues/509), meant for v0.2.83.

One page says what Send keeps for a person in this browser, in Google Drive and in vaults: how large it is, who can read it, and how to take it away. **The page only looks. It deletes nothing.**

![The page on a computer](kept-1280-light.jpg)

![The page on a small phone, in Portuguese](kept-320-pt.jpg)

## What it shows
- **This browser:** everything at the address of Send, also the databases and the stored pieces of vaults, which no page showed before. What we have no words for is there too, as "Something that this page does not know". Its name stays hidden
- **Google Drive:** only after a press. How many files of each kind, and how large. It says that a persona there is **not** encrypted
- **Vaults:** each one that this browser has a key for. The server is asked only at the press "How large is it?"

## The patch
[0001-what-send-keeps-and-where.patch](0001-what-send-keeps-and-where.patch), without www/, on tree `848220a7` (pull request 1221). It applies there, and the gate passes.

- **New:** `kept.mjs` (reads the storage), `kept-names.mjs` (the words for each name), `kept-page.js`, `kept.css`, the page, its test
- **Changed:** `device.js` on /keys/ takes its words from the same list. So /keys/ now has words for more than 20 other names. One link to /kept/ on /keys/, /sent/ and /settings/
- **Not changed:** the code of /drive/

## Done when
- **"Nothing of ours is ever there without being listed":** a test writes something new into each kind of storage, and into the pretend Google Drive, and the page has to show it. A second test reads our own code: a new name without words makes it red
- **"Somebody who has never seen Send can say what is in their Drive, and that Google cannot read it":** open. A person has to try it. And it is true only for files: a persona in Drive can be read by Google, and the page says so

## Tried
- 21 parts of the tests, all good, in Chromium: this page, /keys/, /sent/, /sent/used/, /drive/, access keys, the places of #508 with their 16 shared checks, and the language. Before the last small change of words also /login/, the policy of each page and "This device"
- 320, 390 and 1280 pixels, light and dark, both languages, the keyboard, and the accessibility check

## Not tried, and not in it
- The whole test run, a real Google account, Safari, Firefox, a phone
- **Security has not read it.** The page can read all keys in this browser, as /keys/ can, and may talk to Google and to the chosen server
- Moving something to another place: that needs `carry` of #508
- Deleting one kind of thing. The page leads to where that is done
- **When /files/ (#1119) is there:** the sentence at the top leads to it, and no longer to /sent/
