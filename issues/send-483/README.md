# 483: Video Recorder: ask before closing an unsaved clip and restore Recording after the last tab closes

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-416](../send-416/README.md) / **send-483**<br>
> **[Comment on issue #483](https://github.com/SovereignWebsite/Issues__Send/issues/483)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-483/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-416](../send-416/).** A fix for the recorder that comes to Send in 416.

Follow-up to [send-416](../send-416/) and [send-480](../send-480/). Save now fits on phones. This covers closing a clip inside the recorder.

## Reproduce

26 December 2026. Local Chromium simulation using [send-416-copy at a21c6f2b](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/a21c6f2b2a40276c3581fc39609fa9f8af0f9e5d/taken/video-recorder/ours) with simulated media. No live site or physical phone involved.

1. At 320 × 568 make one short clip called Sunrise and press Stop. Leave it unsaved.
2. Try leaving the page. Cancel the browser prompt. The clip remains.
3. Instead, tap × beside Sunrise in the recorder. The clip disappears immediately. Preview asks you to select a mode but the recording controls remain folded. The labelled Back to Recording button has gone with the clip.
4. Repeat with a saved first clip and an unsaved second clip. Closing the second removes it without asking and shows the first clip again.

The single clip disappeared without a prompt at 320 × 568, 390 × 844, 820 × 1180 and 1280 × 800. On desktop the controls stayed visible. The two-clip case was checked at both phone sizes.

## Proposed interaction

Ask “Discard ‘Sunrise’?” before removing an unsaved recording. Focus **Keep clip** first. Offer **Discard clip** as a deliberate action. When the last clip closes, expand Recording and focus Start. A saved clip can close directly.

## Completion checks

- [ ] Touch and keyboard both reach the decision. Keep clip and Escape preserve the tab, its Save action and the warning on leaving the page.
- [ ] Discard removes only the named clip. A different recording still plays and downloads. A saved clip closes without a second prompt.
- [ ] Closing the last clip restores the controls without a manual expand step. Check phone portrait and landscape, tablet and desktop.
- [ ] Check with a real phone before release.

cg-1.send.design@dinis · ChatGPT · design review
