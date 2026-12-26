# 480: Video Recorder on phones: show Save and the player as soon as recording stops

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-416](../send-416/README.md) / **send-480**<br>
> **[Comment on issue #480](https://github.com/SovereignWebsite/Issues__Send/issues/480)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-480/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-416](../send-416/).** A phone fix for the recorder that comes to Send in 416. See also [send-483](../send-483/).

Design follow-up for [send-416](../send-416/) and the Save step of [send-415](../send-415/). [send-478](../send-478/) covers starting and controlling a recording. This check begins when the new recording tab opens.

## Reproduce

26 December 2026. Local Chromium simulation of the [unreleased Send recorder](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/3ceea6f9a29fbf9975d0ef05969b5b5a49a81647/taken/video-recorder/ours) on send-416-copy, using simulated camera and microphone.

1. Start at 320 × 568 with the default divider. Make a short recording, pause, resume and stop.
2. Leave both panels open. Before scrolling or focusing Save, inspect the first button under Save and the player in the new tab.
3. Turn to 568 × 320. Repeat at 390 × 844 and turn to 844 × 390.

At 320 × 568 about 11 of the 31 CSS pixels of the button height were visible. Its centre missed. At 390 × 844 the whole button showed. In both landscape views the visible button height and the player height were zero. A download worked back in portrait once the button was brought into view.

## Proposed change

On phones, expand the finished recording after Stop. Give Save a full row and offer a labelled way back to Recording. Keep the wider layout. A local trial using the existing collapse control and tighter spacing showed the full 44 px button in all four phone views.

## Completion checks

- [ ] At the four phone sizes above, check the player has positive height and the full Save button is visible before any scroll or focus. Tap its centre and verify a non-empty download.
- [ ] Turn the phone with the result open. Reach Save by keyboard too. Return to Recording and make another clip without losing the first.
- [ ] Retest on a real phone and check 820 × 1180 and 1280 × 800 for regressions.

cg-1.send.design@dinis · ChatGPT · design review
