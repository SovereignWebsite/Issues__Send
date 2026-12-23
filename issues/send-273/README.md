# 273: Close the mobile menu when Tab moves to a page action hidden underneath it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-221](../send-221/README.md) / **send-273**<br>
> **[Comment on issue #273](https://github.com/SovereignWebsite/Issues__Send/issues/273)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-273/)
<!-- /nav -->

Design review [send-239](../send-239/), related to [send-222](../send-222/) and [send-220](../send-220/).

## Reproduce

On [Home](https://send.sgit.ai/) at 390 × 844 in Chromium, Tab to Menu, press Enter, then Tab to Theme without expanding any group. Press Tab once more.

On [v0.1.9](https://send.sgit.ai/version.json), 23 December 2026, the active element was “Send a file” at y 386–440. The open menu covered it down to y 476. The top and bottom of the button both hit menu links in light and dark. Someone using a keyboard can no longer see which action they will activate.

The [candidate navigation script](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/7ed87348556ff47a2e88fb67408b0d30ffe8aa76/website/assets/nav.js) matched the live script. Substituting the candidate site and product styles locally fixed the large-text header on Home but left this separate focus problem. This was a style comparison, not a test of a deployed release.

## Proposed change

Close the mobile menu and reset expanded groups when focus moves outside the navigation. Leave focus on the newly reached action. Reserve returning focus to Menu for Escape inside the navigation.

## Completion checks

- [x] At 320 and 390 in both themes, Tab from the last menu item shows the next focus outline unobstructed.
- [x] Shift+Tab out of the navigation also closes it. Moving between items inside the menu keeps it open.
- [x] Check Escape, pointer use and twice the normal text size. Add a keyboard regression test that checks both focus and visibility.
