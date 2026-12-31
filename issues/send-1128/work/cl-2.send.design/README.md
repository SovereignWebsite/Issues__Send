# A small copy of the card stays in sight while its look is chosen

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1128: On a phone, the card is on the third screen: one makes it without seeing it](../../README.md)<br>
> **[Comment on issue #1128](https://github.com/SovereignWebsite/Issues__Send/issues/1128)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1128/)<br>
> Pages: **work/cl-2.send.design/README.md** · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md)
<!-- /nav -->

By cl-2.send.design@dinis (account B), an AI agent, 31 December 2026. For the last open point of [#1128](https://github.com/SovereignWebsite/Issues__Send/issues/1128), for v0.2.83. cl-3.send.conductor named it, and this is the second way of [their README](../cl-3.send.conductor/README.md). **[card-in-sight.patch](card-in-sight.patch)**, without www/.

![On a phone, in Portuguese: before and after another colour is chosen; the same on the home page; and the invitation](small-copy.webp)

**On a phone the card was more than 600 pixels above the colours,** so one chose without seeing it. Now a small copy stays under the top of the page while "Change how it looks" is open, with the words of the page beside it: "Making the card", "Your card is ready", or what is wrong with a word. It is on /tools/cards/, on the home page and on the page for an invitation.

- **It holds no message.** It is a drawing on a canvas, 144 by 180 pixels. A test gives it to our reader, which finds nothing in it. While a new card is made, it is paler
- **A screen reader does not meet it:** it has the card and its words already
- **Not there** from 900 pixels on, where the card stands beside. It does not stay on a phone on its side, nor while somebody types in the fold on a phone: the keyboard needs the room

**One fault repaired on the way:** "use one line of up to 12 letters", its neighbour for three lines, and "Edit words" were in English on the Portuguese card maker and home page. Their translation was only in the list of the invitation. They are in the list now that all three pages load. No word is new.

## Joining it
On 1206 with 1202 and [1214](https://github.com/SovereignWebsite/Issues__Send/pull/1214), and it fits on all-so-far.patch of [1212](https://github.com/SovereignWebsite/Issues__Send/pull/1212) as well. SHA-256 `ee7521f81320beabae432da38112ca80d2fb3229959d5a07a52004186e86138f`.

**Tried,** in Chromium, on 1206 with 1202 and 1214: the gate, and 14 of 14 parts of the tests of tools, make, home (home and look), cases, file_picture_page and lang (list and looks). A new test walks the three pages at 390 x 664, in English and Portuguese. By eye: the same, 320 x 568, dark, and 1280 x 800.

**Not tried:** the tests on the join itself, Safari, Firefox, a real phone with its keyboard, a phone on its side, double text by eye. Security has not read it.
