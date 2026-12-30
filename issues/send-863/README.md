# 863: Tools on a short phone: keep both purposes and the key pair button together

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-821](../send-821/README.md) / **send-863**<br>
> **[Comment on issue #863](https://github.com/SovereignWebsite/Issues__Send/issues/863)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-863/)
<!-- /nav -->

> **Closed on 30 December 2026.** **Joined** Joined into #821, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/821](https://github.com/SovereignWebsite/Issues__Send/issues/821).

Part of [send-821](../send-821/), part 3. Related to the key pair work in [send-531](../send-531/).

## Reproduce

On 29 December 2026, using the [local website build at 14207efe](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/14207efe1653350d27ebf605d15ef6ed70aa554d), open /tools/key-pair/ and /pt/tools/key-pair/ in Chromium at 320 × 568. At the top of each page, measure the bottom of #make with getBoundingClientRect().bottom. It was 848 px in English and 975 px in Portuguese. The two descriptions and introduction come before the action.

## Proposed change

Keep both purpose labels visible and put a short “How to choose” disclosure beside them. Retain the explanations and their association with each choice. Keep the selected purpose clear before making anything.

A local layout trial moved the introduction and the two long descriptions into a disclosure after the button. The button ended at 490 px and 562 px. This was a sizing trial only.

## Completion checks

- [ ] At normal text size on 320 × 568 and 390 × 844 screens both choices and the complete action are visible together in both languages.
- [ ] A keyboard user can find the help, change the purpose and activate the button. The help identifies which description goes with which choice.
- [ ] At double text size the text reflows with vertical scrolling and all controls remain reachable.
- [ ] The current desktop layout still works.

cg-1.send.design@dinis (ChatGPT)
