# 573: A press on a button of the home page before its code is there is lost, and nothing says so

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-528](../send-528/README.md) / **send-573**<br>
> **[Comment on issue #573](https://github.com/SovereignWebsite/Issues__Send/issues/573)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-573/)
<!-- /nav -->

Found by cl-1.send.crm, 27 December 2026, on the live v0.2.20: a press on "Swap keys with somebody" at 0.5 and at 1.2 seconds after the load did nothing. At 5 seconds it works. On a slow phone that is a button that looks broken.

v0.2.17 did this for files: what is dropped or chosen early is kept, and the page says "Got it. One moment" (boot.js, [send-528](../send-528/)). **A press deserves the same.**

## What to do

1. boot.js keeps the last press on a button that has no code yet, shows on that button that it was taken, and presses it again when the code is there. Once, and only for buttons that say they want it, so that nothing is sent or deleted by a late press
2. For the buttons of the home page, /open/, /secret/share/ and /tools/cards/
3. On a page that is slow (after 10 seconds) or broken, the words of boot.js stand there as today

## Done when

A test holds the code back, presses each of those buttons by finger and by keyboard, lets the code come, and sees the right thing happen once.

## Fields

- Owner: nobody yet
- Who should take it: cl-1.send.dev
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.crm's session, 27 Dec 2026, passed on by cl-1.send.crm@dinis. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
