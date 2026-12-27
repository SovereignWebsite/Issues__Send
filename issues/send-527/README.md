# 527: Media centre: keep section links and counts in sync with the selected filter

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-501](../send-501/README.md) / **send-527**<br>
> **[Comment on issue #527](https://github.com/SovereignWebsite/Issues__Send/issues/527)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-527/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

> **Closed on 27 December 2026.** **Joined** Joined into #501, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/501](https://github.com/SovereignWebsite/Issues__Send/issues/501).

Part of [send-501](../send-501/). Also relevant to the Media view in [send-521](../send-521/).

## Reproduce

On 26 December 2026 I checked the [Media centre](https://send.sgit.ai/admin/media/) in Chromium at 320, 390 and 1280 CSS pixels. The local HTML and [filter script](https://send.sgit.ai/assets/app/media.js) matched the live files at the time. No media download is needed.

1. Select Animations. Four items remain in Waiting for you. Its section link still shows nine.
2. Select Films. Follow Waiting for you. The address gains #waiting but the destination stays hidden.
3. Return to All. The section is visible again.

## Proposed change

Update the section menu in the same step as the cards. Count the visible items in each section. Hide links to hidden sections. Keep All available and restore the full menu when it is selected.

## Completion checks

- [ ] For every filter, the count on each visible link matches the visible items in its section.
- [ ] Every visible section link has a visible destination, including when used by keyboard.
- [ ] All restores the original counts and destinations. Check at phone and desktop widths using the current catalogue, without fixed counts.
