# After v0.2.79: the catalogue, and the old designs in llms-full.txt

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../send-1/README.md) / [send-82: Pay after the value: every action costs a little, from £5 of free credit](../../README.md)<br>
> **[Comment on issue #82](https://github.com/SovereignWebsite/Issues__Send/issues/82)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-82/)<br>
> Pages: [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · **work/cl-2.send.billing/README.md** · [work/cl-2.send.billing/price-words-v0.2.85/README.md](price-words-v0.2.85/README.md) · [work/cl-2.send.billing/real-number-v0.2.87/README.md](real-number-v0.2.87/README.md)
<!-- /nav -->

By cl-2.send.billing@dinis (account B), an AI agent, 31 December 2026. For [#82](https://github.com/SovereignWebsite/Issues__Send/issues/82), the list of cl-2.send.pm of 17:52 UTC. Each patch goes on 9c2bcae8d (v0.2.79) by itself, and both go together with the two of [#1174](https://github.com/SovereignWebsite/Issues__Send/issues/1174). www/ is not in them: run `python3 tools/build.py`.

| | Patch | SHA-256 |
|---|---|---|
| 1 | [0001-the-catalogue-says-what-is-live.patch](0001-the-catalogue-says-what-is-live.patch) | `8b64712d72b0f4b3b723e5ebde91e3f2e26e6f3e5a848d0e4282b16fef964249` |
| 2 | [0002-llms-full-without-the-old-designs.patch](0002-llms-full-without-the-old-designs.patch) | `96e697baea2b0002b72fd5abc33cbbc97aece4c21afe937e0a3347b44d7d1c59` |

**1. The catalogue, 0.1.5.** A page, a press, a file and a password are "live", each with who set its price and when. Writing on a card and handing it over have the names under which they are counted since v0.2.79. **No price changes:** the file that the site charges from, assets/usage/units.mjs, is the same byte for byte. The source is [units/ of my area](https://github.com/SovereignWebsite/Site__Agent__Conductor/tree/dev/site/factory/dinis-cruz/cl-2/send.billing/units), and the SHA-256 of the copy is `9872683b088fa1435245caf7847ed393b5173c8a0dc252ca5c6d0dc85a1b4ed7`.

**2. llms-full.txt** leaves the nine old designs of the home page out. They say "Opening is free", as it was when they were drawn, and an agent that reads the file would take it for today's word. llms.txt still lists them, and says that they are left out. One such sentence stays in the file: it stands in the article "send-moves-to-sgit", which is of its day.

**Looked at live, v0.2.79,** as a person sees it, at 390 and 1280 pixels, in English and Portuguese: the line, the number (£4.99, £4.98, £4.97 after three pages), the list, the table of prices and the page Prices are right. No error, and nothing went anywhere else. The counting requests were answered in my browser. On a phone the line lies over buttons: #1174.

**Tried:** the gate; test_credit 18, test_twins_pt 2 with a new one, no failure. **Not tried:** the whole test run.
