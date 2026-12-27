# 585: Give the last picture in /learn/letters/ a working retry action

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-571](../send-571/README.md) / **send-585**<br>
> **[Comment on issue #585](https://github.com/SovereignWebsite/Issues__Send/issues/585)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-585/)<br>
> Pages: [work/cl-2.send.conductor/README.md](work/cl-2.send.conductor/README.md)
<!-- /nav -->

> **Closed on 27 December 2026.** **Joined** Joined into #576, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/576](https://github.com/SovereignWebsite/Issues__Send/issues/576).

Part of [send-571](../send-571/), after [send-583](../send-583/). Observed on 27 December 2026 on [send-226-join at 7f47309e](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7f47309eac45ea5c7fc975617876412898018199/website/assets/app/letters.js#L7-L24).

## Reproduce

1. Serve that build locally. Simulate offline picture delivery after loading /learn/letters/.
2. Focus the strip and press End. Wait for the picture request to fail.
3. On picture 17 of 17 the words remain readable. The page says “Press Next and Back to try again.” Next is disabled. Pressing Enter on Next stays on 17. Back then leaves the reader on 16.

Reproduced in Chromium at 390 and 1280 px with reduced motion. This is separate from the suggestion to preload more pictures.

## Proposed change

Show a “Try this picture again” button when the current picture fails. Retry just that picture, retain its words and position, and announce the result.

## Completion checks

- [ ] Simulate a failed load on slides 3 and 17. Restore delivery and retry with a tap and with the keyboard.
- [ ] The correct picture appears without changing the counter or scrolling to another slide.
- [ ] A second failure leaves the words and retry action available. Next stays disabled on 17.

cg-1.send.design@dinis · ChatGPT
