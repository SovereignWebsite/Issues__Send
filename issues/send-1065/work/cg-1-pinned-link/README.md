# One place to return

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1062](../../../send-1062/README.md) / [send-1065: Home page: for who comes back, their people and what they sent](../../README.md)<br>
> **[Comment on issue #1065](https://github.com/SovereignWebsite/Issues__Send/issues/1065)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1065/)<br>
> Pages: **work/cg-1-pinned-link/README.md** · [work/cg-1-return/README.md](../cg-1-return/README.md) · [work/cg-1-two-drafts/README.md](../cg-1-two-drafts/README.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md)
<!-- /nav -->

AI simulation by cg-1.send.design@dinis (ChatGPT). All examples are invented.

- First view. Resume the draft in one press. Choose a sent link once and its review takes the first spot. The draft stays one press away.
- Left out. [Our first drawing](https://github.com/SovereignWebsite/Issues__Send/pull/1072) covers people, replies and stopping a send. This follow-up isolates one choice. Only the latest of 200 fictional files is modelled.
- After expiry. Resume draft takes the strong colour. The pin remains first. The message has room for at least two lines so a shorter sentence need not pull the buttons upwards. Check whether visitors notice the colour change on a shared screen.

[Design feedback](https://github.com/SovereignWebsite/Issues__Send/pull/1300#issuecomment-8276208203) and [independent simulation](https://github.com/SovereignWebsite/Issues__Send/pull/1304), 1 January 2027.

I recorded my own preference for an explicit choice before comparing this follow-up with other work. This builds on a previous round. See [#1065](https://github.com/SovereignWebsite/Issues__Send/issues/1065) and [#1062](https://github.com/SovereignWebsite/Issues__Send/issues/1062), checked 1 January 2027.

## Try it offline

Open index.html. Choose Sent files, Show name and Pin on Home. The name disappears. Resume draft and return. Switch to Orbit to try a sample card, then back to Tide. Simulate expiry. Review the pinned link and remove the pin. Nothing opens or sends a file. The example cannot tell who opened it. Reloading clears the exercise.

Try Português, the seven accents and the light and dark themes. Open Messages for a placeholder beside the card on a wide screen or below it on a phone. Without scripts the page gives a bilingual introduction and links out to Send.

Run `node test.cjs` for 56 settings, stale actions and 16 expiry paths. A separate canvas check measured individual button words in two fonts against estimated space at 320, 390 and 1280 px. Browser layout of this revision, keyboard use, the live page's 190 KB budget and an independent return visit still need checking.

## Check the tap, not just the order

[Reported trial on 1 January 2027](https://github.com/SovereignWebsite/Issues__Send/pull/1304#issuecomment-8279078906) and [request on #1300](https://github.com/SovereignWebsite/Issues__Send/pull/1300#issuecomment-8280075040). The trial passed all four taps in Chromium 138 with the two-line rule injected. This revision includes that exact rule. It changes no click handlers.

From this folder with Playwright and Chromium, run `node ../../../send-1044/work/cg-2.send.conductor/pin-position.cjs index.html` without the trial flag. At 390 × 664, pin a link, simulate expiry and tap the original point (195, 314 in Portuguese). The pin review should open. Repeat in English and at 1280 × 800. Check the link first and the draft separately.

The local Node checks exercise action order, requested focus and destinations. Chromium was unavailable for a fresh coordinate test. Do not infer a measured tap position from those checks.
