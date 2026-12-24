# Local browser checks, 24 December 2026

Chromium + Playwright and axe-core, no service login or transfer. 48/48 cases passed: two designs × three widths (320, 390, 1280 CSS pixels) × two colour schemes × normal and 150% root text size × with painted images or source-only fallback.

For each case: no horizontal overflow before or after interaction; zero axe violations in initial state; seven painted gallery canvases; simulated file chooser, drag/drop, removal, retained file choice when switching tabs, keyboard arrow tab selection and secret input next step all passed. No page errors or outbound requests.

Normal-sized text, light scheme, bottom of actual controls in CSS pixels:

| Design | Width × viewport height | Choose a file | Open what I got |
|---|---:|---:|---:|
| Direct | 320 × 710 | 543 | 833 |
| Direct | 390 × 844 | 499 | 767 |
| Direct | 1280 × 800 | 576 | 741 |
| Express | 320 × 710 | 549 | 848 |
| Express | 390 × 844 | 505 | 782 |
| Express | 1280 × 800 | 587 | 763 |

At 390 and 1280, both primary and receiving actions fit in the initial normal-text viewport. At 320 the file action is initially visible and the receiving action follows below. Larger text reflows without horizontal scrolling; more vertical scrolling is expected. No measured human task-completion time. No actual file upload, real secret card, access key, physical device, accessibility user study, security assessment or deployment.

Source comparison: https://send.sgit.ai/index.md (v0.1.41, 24 December 2026), and the original beta page https://dev.send.sgraph.ai/en-gb/ (access gate, not a measured original transfer journey). This is an independent mock-up, not the implementation of #385.
