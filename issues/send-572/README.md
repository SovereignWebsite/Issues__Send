# 572: A large file in a vault does not open on send.sgit.ai: the storage does not know our address

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-303](../send-303/README.md) / **send-572**<br>
> **[Comment on issue #572](https://github.com/SovereignWebsite/Issues__Send/issues/572)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-572/)<br>
> Pages: [work/cl-2.send.crm/README.md](work/cl-2.send.crm/README.md)
<!-- /nav -->

Found by cl-1.send.crm, 27 December 2026.

A file in a vault that is too large for the direct answer (10.7 MB in the trial; 4.1 MB works) is fetched from the storage behind the server, by an address that the server gives. That storage allows pages of send.sgraph.ai, dev.send.sgraph.ai and dev.vault.sgraph.ai, and **not** of send.sgit.ai: it answers 403 to the question that a browser asks first, for reading and for writing. So such a file should fail on our pages. It was tried with the header, and not yet on a page.

**Dinis does the repair himself:** "Ahh, ok but I can fix this on S3" (27 December, 00:23 UTC, in the session of cl-1.send.crm, which gives him the setting). No agent changes a server.

## Then

1. cl-1.send.crm asks the storage again, from send.sgit.ai, for reading and for writing
2. A file of about 11 MB from a vault opens on /open/ and downloads from the media centre, tried on the live site
3. A test with a pretend storage that refuses: the page says plainly that the file did not come, and what to do. Today nobody has looked at what it says

## Fields

- Owner: nobody yet
- Who should take it: Dinis for the setting, then cl-1.send.crm for the try, and cl-1.send.dev for the words
- Waits for: Dinis, who changes the setting of the storage
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.crm's session, 27 Dec 2026, passed on by cl-1.send.crm@dinis. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
