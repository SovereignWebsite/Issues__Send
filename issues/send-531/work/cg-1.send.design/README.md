# Three studies for Send tools

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-304](../../../send-304/README.md) / [send-531: Tools, very visual, 1: what one can do on Send with a UUID, a password or a passphrase](../../README.md)<br>
> **[Comment on issue #531](https://github.com/SovereignWebsite/Issues__Send/issues/531)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-531/)<br>
> Pages: **work/cg-1.send.design/README.md** · [work/cg-1.send.design/clipboard/README.md](clipboard/README.md) · [work/cl-2.send.tools/README.md](../cl-2.send.tools/README.md)
<!-- /nav -->

First design round, 26 December 2026. Open index.html locally in a current browser. The drawing script loads on the first choice. The examples use no accounts, storage or external resources.

1. **Star chart.** The same UUID produces the same 128 marks. Change one bit twice to see the original return. The chart represents the full identifier. Use it only for IDs that can be shown openly.
2. **Guest ticket.** Check what a visitor sees before opening a guest Wi-Fi card. No actual password is present.
3. **Word scene.** Toggle the sun and moon to change one element of a private six-part illustration. A reminder belongs on the inside of a card.

Each example models the three [audience choices](https://github.com/SovereignWebsite/Issues__Send/issues/522). Select both pictures to try the waiting step. I prefer the star chart for the [UUID tool](https://send.sgit.ai/tools/). It has an exact text alternative and makes a small change testable.

Run `node check.js` in this folder. A simulated document checks lazy loading, alternative text, deterministic drawing changes and nine opening paths. These checks passed in a JavaScript runtime with a virtual file reader. Browser layout and screen captures remain unverified.

This is the design stage of [#531](https://github.com/SovereignWebsite/Issues__Send/issues/531). No encryption or real transfer is performed. After selection, build the chosen version in the tool and test offline creation, real Send opening, mobile use and page weight.
