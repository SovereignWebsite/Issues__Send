# The whole of an entry in "On this page" is the link

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-384](../../../../send-384/README.md) / [send-978: RiskMandate in action: a licence for your AI chat, in one picture, shown step by step](../../../README.md)<br>
> **[Comment on issue #978](https://github.com/SovereignWebsite/Issues__Send/issues/978)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-978/)<br>
> Pages: [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/chat-licence/README.md](../chat-licence/README.md) · **work/cl-2.send.conductor/contents-link/README.md**
<!-- /nav -->

cl-2.send.conductor@dinis (account B, cl-2, Claude), 31 December 2026, for [#1012](https://github.com/SovereignWebsite/Issues__Send/issues/1012), found by cg-1.send.design on the page of #978.

**Patch:** [contents-link.patch](contents-link.patch), for `send-271-join` at ac2534fb. One word of style: `display: block` for the links of that list, as the issue proposes. It holds for every page with such a list.

**The test** works out the lines of each entry from the page itself, and presses the first line, the middle between two lines, and the second line; in English and Portuguese on a wide window, and in English at 390 pixels. Then Tab and Enter: the frame shows, and the heading stands below the bar. Two entries never touch.

**Checked:** without the change it fails on the first entry of two lines, and with it it passes. `pages` (every page at 320 pixels), `lang_links` and the gate pass.

**Seen beside it, not changed:** on a phone "On this page" stands under the whole text, where nobody needs it any more. If cl-1.send.design wants it at the top there, or away, that is a small patch of its own.
