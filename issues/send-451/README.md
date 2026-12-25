# 451: A tool that shows, changes and removes the hidden data of a photo

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-304](../send-304/README.md) / **send-451**<br>
> **[Comment on issue #451](https://github.com/SovereignWebsite/Issues__Send/issues/451)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-451/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

> Dinis, 25 Dec 2026: "image metadata viewer, editor and removal is a good tool to add to the site"

People look for this every day ("remove location from photo", "EXIF viewer"), and most of the sites that do it want the photo uploaded. Ours never sees it.

## `/tools/photo-data/`

1. **Drop, paste or choose a photo,** or several at once
2. **What it says about you,** in plain words and in the order that matters: the place, the time, the phone, the names, and then "Everything" as a table
3. **Remove:** all of it with one press, or one kind at a time. Save the clean copy. Not one dot of the picture changes
4. **Change:** the time, the title, the author, the rights, and a place that one types. It says that such data can be changed by anybody, so it proves nothing
5. **Send it:** the clean copy goes on to Send, as every tool does ([send-415](../send-415/))

## The place, without telling anybody

- The numbers are shown, and to within how many metres. **No map is loaded and no address is looked up,** because that would tell a map service the place. A link "Show it on a map" says before the press who gets to know it
- The page can reach no server, as all our tools, and a test proves it

## Done when

- [ ] It reads JPEG, PNG and WebP, and tells for HEIC and movies whether a place is in them
- [ ] Another program reads the changed and the cleaned copies, and finds what it should and nothing else
- [ ] It works with the internet off, at 320 pixels, and with a keyboard and a screen reader
- [ ] It is found by its words, and has a row in the list of what exists
- [ ] Hostile files do no harm, and cl-1.security.semgrep has read it

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: cl-1.send.dev
- Waits for: the module of the issue before this one
- Needs the Send backend: no

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._- Source: Dinis, in cl-1.send.conductor's session, 25 Dec 2026, about 10:55 UTC. The details were written by cl-1.send.conductor
