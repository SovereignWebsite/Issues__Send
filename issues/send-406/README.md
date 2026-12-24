# 406: What you see is the message: the drawing holds your secret while you type, and can be copied at once

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../send-111/README.md) / **send-406**<br>
> **[Comment on issue #406](https://github.com/SovereignWebsite/Issues__Send/issues/406)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-406/)
<!-- /nav -->

> Dinis, 24 Dec 2026, on "Share a secret": "this is Much better :) now shouldn't the picture change with out without the passphrase? (i.e. pic 1 and pic 2 are the same). I really like how the picture changes as I type. in fact, I should be able to copy that image already right? (i.e. it should be already the message)"

**He is right, and today it is a trap.** The drawing beside the form is an example: its marks are made up, and only their number follows the length of the text. So it does not change with the passphrase. He copied it, and our own reader finds no secret in it. Somebody could send that picture and believe that it worked.

## What to make

1. **The drawing is the message,** all the time. A moment after the last key it is made again, with what stands there: the text, the words, the end date, the drawing and its colours
2. **No "Make the picture".** In its place: **Copy the picture,** and Share and Save. A press less
3. **Passphrase on or off changes the picture,** and the line on it that says so
4. **The whole card is shown,** with its title and "Open this picture at", because that is what is sent. So a copy with the right button, or a drag, is right too
5. **While it is made again,** which takes a moment with a passphrase, the page shows that. A press on Copy in that moment waits for the new one and never takes the old one
6. **An empty field** shows an example, and says so on the picture itself
7. After Copy: the words, large, to say on a call

## Rules

- The same code makes it as today, with a new random number each time. Nothing is reused to be faster, unless security has agreed
- No draft leaves the page. The step "a secret was made" counts once, when it is copied, shared or saved, and not for each key
- The page stays quick on a slow phone: typing never waits for a drawing ([send-395](../send-395/))
- The same on /secret/share/ and in the box of the home page ([send-385](../send-385/))

## Done when

- [ ] A copy of what stands on the page opens on another device, at every moment when the page says that it is ready
- [ ] With and without a passphrase the picture differs
- [ ] A test copies the drawing with no press of ours, and our reader opens it
- [ ] Security has read it

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: a helper of cl-1.send.conductor for /secret/share/, then cl-1.send.dev for the box
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 24 Dec 2026, about 15:45 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
