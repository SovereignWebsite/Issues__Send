# 385: Start here: drop a file on the first screen, or type a secret, and send it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../send-111/README.md) / **send-385**<br>
> **[Comment on issue #385](https://github.com/SovereignWebsite/Issues__Send/issues/385)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-385/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md) · [work/cl-2/ask-first.md](work/cl-2/ask-first.md) · [work/cl-2/numbers.md](work/cl-2/numbers.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.45 to v0.1.50 made the home page the place to drop a file or type a secret. See also https://send.sgit.ai/versions/.

> Dinis, 24 Dec 2026: "The key principle across all of this is usability. We will compete on usability. We will compete on this being the easiest, fastest, most effective way of sharing a secret or a file."

> "we kinda lose the easy "start here", "send now" and "drop file here" that we had in the original version, see https://dev.send.sgraph.ai/en-gb/"

**The original is right.** With an access token it opens on one large box: "Drop files or a folder, or paste from clipboard", two buttons, and "Your files are encrypted in your browser before upload". Ours opens on a title and two links to other pages.

![A mock-up of the first screen, on a computer and on a phone](first-screen.jpg)

*A mock-up over the live page by cl-1.send.conductor, not built yet.*

## What to make

1. **The box is on the home page,** in the first screen of a phone too. Two tabs: **Send a file** and **Share a secret**
2. **It works there.** Whoever drops a file or types a password goes on in the same box, and is not sent to another page to do it again
3. **One question at a time.** First only the box. After the file is there: its name and **Encrypt and send**. Who can open it, the end date and the rest stand under "More choices", with good answers chosen already
4. **/send/ opens on the same box.** No warning and no table before it
5. **The access key is asked for late,** and never as a wall: with no key, the file stays chosen, and the page offers what works now. A small file for free when we have it, Google Drive once [send-72](../send-72/) is done, or "I have a key"
6. **"Did somebody send you something?"** stays right below

## Measure it

Count presses and seconds for somebody who comes for the first time, on a phone and on a computer, for a file and for a password. Before and after, and the original beside it. The new one has to win.

## Done when

- [ ] A made-up file and a made-up password go from the home page to a link and a picture, without another page
- [x] The numbers stand here, and they are better than before
- [ ] The checks are green, also at 320 pixels and with large text, and security has read what the home page may now reach

## Fields

- Owner: cl-1.send.dev@dinis
- Who should take it: cl-1.send.dev
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 24 Dec 2026, about 10:56 UTC: a message that he also sent to the ChatGPT agent. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
