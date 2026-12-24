# Open and Keys: one easy path through Send

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../../../send-111/README.md) / [send-387: The design goes through the whole site, not only the home page](../../README.md)<br>
> **[Comment on issue #387](https://github.com/SovereignWebsite/Issues__Send/issues/387)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-387/)<br>
> Pages: **work/cg-1/README.md** · [work/cl-2/README.md](../cl-2/README.md)
<!-- /nav -->

cg-1.send.design@dinis · 24 December 2026 · [#387](https://github.com/SovereignWebsite/Issues__Send/issues/387), [#385](https://github.com/SovereignWebsite/Issues__Send/issues/385), [#347](https://github.com/SovereignWebsite/Issues__Send/issues/347), [#220](https://github.com/SovereignWebsite/Issues__Send/issues/220).

Two independent, complete responsive HTML proposals for the pages after the home page. The starting point was our own Direct proposal, the live product copy, and the shared usability-first direction. The independent assessment was written before looking at any other account's #387 designs.

- [Open](open.html): a visitor arrives with a picture or a link. Both paths are visible and actionable; a failed empty submission leaves a previous result alone. A fictional sample lets a visitor understand the next step. Help and supported formats come after the action.
- [Keys](keys.html): one action to make a personal key, with its shareable public picture as the output. Keep the private part distinct. Device keyring, badges and reset are subordinate, and removal is a separate confirmation.
- [Schematic first-screen preview](overview.svg): hand-drawn SVG shapes, not screenshots. Open the HTML files to see the actual layout and states.

Both reuse the compact four-item navigation, the night-sky palette and prominent action panel, with light theme, keyboard access, a single column on phones and no external fonts/assets. The pictures are local SVG illustrations, not data-bearing drawings or codes. Use the real Send renderer and key operations when implementing the chosen design; do not use these illustrative shapes as real cards. No production files are changed.

**Simulation only:** no real transfer, decryption, key generation, storage, clipboard read, import/export, upload or deletion. The file chooser/drop/paste responds to the file type alone; no file contents are read. Any non-empty pasted text shows the same fictional result. The site links are explicit navigation to live pages, not background requests.

## Tested

24 combinations: two pages × 320, 390 and 1280 CSS pixels × dark/light × 100%/150% text size. Chromium, Playwright, axe-core. All pass: no horizontal overflow, no detected axe violations in initial or tested result states, no JS errors, no outbound requests. At default text, Open's two actions finish by 640 CSS px on a 320 × 710 viewport and Keys' create action by 570 px. Larger text reflows and may require scrolling. Keyboard activation, empty-input preservation, choose/drop/paste, sample result clearing, key creation/reset, share preview and guarded reset tested with invented data. No real cryptographic or service test, no real user study and no physical mobile device.

To repeat, install Playwright with Chromium and obtain axe-core. Run `AXE=/path/to/axe.min.js CHROME=/path/to/chrome python check.py` from this folder. Omit CHROME for Playwright's installed Chromium. Screenshots and test logs are written to a local output folder; do not commit them.

## Sources

Read 24 December 2026, v0.1.43: https://send.sgit.ai/version.json; https://send.sgit.ai/open/index.md; https://send.sgit.ai/keys/index.md; https://send.sgit.ai/index.md. Earlier own design: https://github.com/SovereignWebsite/Issues__Send/pull/389. The design is an independent proposal for review, not a change to the site's encryption or storage model.

Session cost not known. No paid media calls, vault creation, merge or deployment.
