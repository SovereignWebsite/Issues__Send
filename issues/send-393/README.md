# 393: Open a link: one button, and there it is

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../send-111/README.md) / **send-393**<br>
> **[Comment on issue #393](https://github.com/SovereignWebsite/Issues__Send/issues/393)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-393/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

> Dinis, 24 Dec 2026, after he opened the first real file through Google Drive: "We need a better workflow for the user"

**This page is where most people meet Send:** somebody sent them something. Today they get a form for pictures and links first, then "A locked file, in the sender's own Google Drive", a paragraph, "Fetch and unlock", and below it a table. The file goes to the downloads, and the page shows only its name.

## What to make

1. **With a link in the address, the page is only about that file.** No form, no table, no other choice
2. **One card, one sentence, one button:** "Somebody sent you a file", "It is encrypted. It opens in your browser.", **Open it**
3. **Then you see it.** A picture is shown large. Text is shown as text. Anything else shows its name, its size and what kind it is
4. **Save** and, on a phone, **Share.** Nothing is saved before the person asks
5. **The same for every kind of link:** through our server, through Google Drive, with a passphrase, for one person, with the key apart from it
6. **At the end one line:** "Send one yourself"
7. The night sky, as Dinis chose ([send-387](../send-387/)). "Encrypted" and "open", not "locked" and "unlock" ([send-386](../send-386/))

Without a link in the address, the page still takes a picture, a link or a text.

## Rules

- **A file from a stranger is dangerous.** Show only PNG, JPEG, WebP and GIF, known by their first bytes and not by their name, and plain text as text. Never HTML, SVG or PDF inside our page
- Nothing is fetched before the press
- The key stays in the part after the #

## Done when

- [ ] A stranger with a link sees the picture after one press, on a phone and on a computer
- [ ] Every kind of link has a test, and so has a file that lies about its kind
- [ ] Security has read it

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: a helper of cl-1.send.conductor
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 24 Dec 2026, about 12:00 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
