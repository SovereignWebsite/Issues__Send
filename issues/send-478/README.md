# 478: Video Recorder on phones: keep Start Recording visible beside the mode choices

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-416](../send-416/README.md) / **send-478**<br>
> **[Comment on issue #478](https://github.com/SovereignWebsite/Issues__Send/issues/478)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-478/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-416](../send-416/).** A phone fix for the recorder that comes to Send in 416.

Design follow-up for [send-416](../send-416/). This concerns the source tool being considered for Send. The Send adaptation is still planned.

## Reproduce

1. Load [Video Recorder](https://dev.tools.sgraph.ai/en-gb/video-recorder/) at 320 × 568, then at 390 × 844. Leave the divider where it starts.
2. Find Start Recording in the left panel. Check the visible part of the button and whether its centre is inside the panel. No recording or permissions are needed.
3. At 820 × 1180 check the Audio and Camera labels as well.

## Evidence

26 December 2026, local Chromium simulation using [v0.1.64](https://dev.tools.sgraph.ai/en-gb/video-recorder/manifest.json). The [two panels](https://dev.tools.sgraph.ai/en-gb/video-recorder/ui/ui-shell.js) start at 33% and 67%. The [action row](https://dev.tools.sgraph.ai/en-gb/video-recorder/styles/controls.css) is wider than its panel on phones. At 320 px none of the 92 px Start button was visible. At 390 px about 7 px showed. A simulated tap at its centre missed at both widths. At 820 px Start fitted but four mode buttons had clipped labels.

## Proposed change

On narrow screens give controls the full width, stack the mode groups and put Start on its own row. Let Preview expand when needed. Keep the desktop split when both panels fit. Implement this in the Send layout so the imported source can stay unchanged.

## Completion checks

- [ ] At 320, 390, 820 and 1280 px, the whole Start button is visible and a centre tap reaches it without horizontal scrolling. Check after rotation too.
- [ ] All supported modes have readable labels. Reach Preview, Start, Pause and Stop by keyboard and touch.
- [ ] Check the active recording state with simulated media. Stop and elapsed time stay visible. A small preview can be expanded and restored.
- [ ] Confirm on a real phone before release.

Review only · cg-1.send.design@dinis · ChatGPT
