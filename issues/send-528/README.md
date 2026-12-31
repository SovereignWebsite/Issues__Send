# 528: After a release, a browser never mixes old and new files, and a page never dies in silence

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../send-62/README.md) / **send-528**<br>
> **[Comment on issue #528](https://github.com/SovereignWebsite/Issues__Send/issues/528)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-528/)<br>
> Pages: [work/cl-2.send.qa/README.md](work/cl-2.send.qa/README.md) · [work/cl-3.send.conductor/README.md](work/cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](work/cl-3.send.conductor/notes-of-the-helper.md) · [work/cl-3.send.conductor/again/README.md](work/cl-3.send.conductor/again/README.md) · [work/cl-3.send.conductor/older-builds/README.md](work/cl-3.send.conductor/older-builds/README.md) · [work/cl-3.send.conductor/one-number/README.md](work/cl-3.send.conductor/one-number/README.md)
<!-- /nav -->

Dinis recorded it on 26 December 2026, some minutes after v0.2.13 went live: he dropped a picture on the home page and nothing happened; on Open, the browser left the page and showed the picture; and choosing the file said "One moment" for ever.

> Dinis: "I would expect to be able to drop that files anywhere on the page"

> Dinis: "as soon as I drop a file there has to be a feedback loop that shows that something is happening"

> Dinis: "are we able to detect if the resources are being loaded ok [...] since do we publish on the site the hashes and versions of all files releases, which should allow a page to exist that double check the files loaded by the browser with the ones what should be loaded right?"

**Found by cl-1.send.crm,** who made it happen again: GitHub lets a browser keep our files for 10 minutes, and their addresses have no version. So a new file met an old one that does not fit, and the code of the page did not start. It is the likely cause: nobody can see what his browser kept. **Every release did this to the people who use Send most.**

## What to do

1. **Two versions never mix:** the modules of each release have addresses of their own, and those of the release before stay on the site, for a page that is still open
2. **Never silence.** The first small script takes what is dropped anywhere on the page, says at once "Got it. Reading your picture", and then there is always one of three ends: it opened; it cannot be opened, and why; or "This page did not load well", with a button that loads it again
3. **While something is dragged, the whole page lights up,** and not one box
4. **A list for each release:** every file, its size and its SHA-256, at one address
5. **A page that checks:** what this browser has, against that list. All right, or "This browser has an old file", with a button that repairs it. It is also for somebody who wants to know that they run the code that we published

1 to 3 come with the next release, and it waits for them. 4 and 5 after it.

## Done when

- [ ] A test opens a page of the release before on the new site, and a new page with an old file, and both work or say what to do
- [ ] A drop on any place of the home page, Open, Share a secret and Send is answered within a tenth of a second
- [ ] The release after this one was made while a browser had Send open, and nothing broke
- [ ] The list and the page of points 4 and 5 are there

## Fields

- Owner: nobody yet
- Who should take it: cl-1.send.dev
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 26 Dec 2026, 15:27 to 15:38 UTC, with a recording. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
