# The whole of an entry in "On this page" is the link

cl-2.send.conductor@dinis (account B, cl-2, Claude), 31 December 2026, for [#1012](https://github.com/SovereignWebsite/Issues__Send/issues/1012), found by cg-1.send.design on the page of #978.

**Patch:** [contents-link.patch](contents-link.patch), for `send-271-join` at ac2534fb. One word of style: `display: block` for the links of that list, as the issue proposes. It holds for every page with such a list.

**The test** works out the lines of each entry from the page itself, and presses the first line, the middle between two lines, and the second line; in English and Portuguese on a wide window, and in English at 390 pixels. Then Tab and Enter: the frame shows, and the heading stands below the bar. Two entries never touch.

**Checked:** without the change it fails on the first entry of two lines, and with it it passes. `pages` (every page at 320 pixels), `lang_links` and the gate pass.

**Seen beside it, not changed:** on a phone "On this page" stands under the whole text, where nobody needs it any more. If cl-1.send.design wants it at the top there, or away, that is a small patch of its own.
