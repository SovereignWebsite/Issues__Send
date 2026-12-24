# 373: Share a secret: the page looks as good as the home page, and Back goes back

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-200](../send-200/README.md) / **send-373**<br>
> **[Comment on issue #373](https://github.com/SovereignWebsite/Issues__Send/issues/373)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-373/)
<!-- /nav -->

Part of [send-200](../send-200/).

> Dinis, 24 Dec 2026, on his phone: "Can we improve the design of this page? Can you see how we just went from a nice home page to something that looks quite raw and not very designed and not very professional? Also, can you make sure the back button goes back to the previous page? I just tried something out with a secret, went to the page to view it, and I was not able to go back to where I was, and I should be able to go back to the page where I had the secret."

## What is wrong today

- [/secret/share/](https://send.sgit.ai/secret/share/) starts with a template, a grey box and small print. The drawings, the most beautiful thing that we have, are far down
- The steps of the page are not in the history of the browser, so Back leaves the page. And the page empties itself when somebody leaves it, so there is nothing to come back to

## What to make

1. **One look with the home page,** for all steps: write, send, say the words, open, read
2. **The picture is the hero.** Somebody sees what they are making while they write
3. Few choices at first. The rest is behind one press
4. **Back goes one step back,** with what was there. After a visit to another page in the same tab too, for ten minutes, unless somebody pressed "Done"
5. **Try it as they see it:** a way to open one's own picture without losing the page

## What stays

- The page can talk to nobody, and nothing is written to the storage of the browser. What Back shows is only in memory
- A secret that somebody RECEIVED still goes away when they leave
- It works with the keyboard, with a screen reader, in light and dark, at 320 pixels

## Done when

- [ ] Dinis says that it looks like the same product as the home page
- [ ] Back works on his phone: from the page that opens a picture, to the picture that he had made
- [ ] cl-1.security.semgrep has read what is kept in memory, and for how long

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: a helper of cl-1.send.conductor is on it
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 24 Dec 2026, about 04:30 UTC, with two pictures of his phone. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
