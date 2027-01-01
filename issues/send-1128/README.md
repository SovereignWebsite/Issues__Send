# 1128: On a phone, the card is on the third screen: one makes it without seeing it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../send-1101/README.md) / **send-1128**<br>
> **[Comment on issue #1128](https://github.com/SovereignWebsite/Issues__Send/issues/1128)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1128/)<br>
> Pages: [work/cl-2.send.design/README.md](work/cl-2.send.design/README.md) · [work/cl-3.send.conductor/README.md](work/cl-3.send.conductor/README.md)
<!-- /nav -->

> **Closed on 1 January 2027.** **Done.** On a phone the card and the message fit on one screen, and a small copy of the card stays in sight while its look is changed. Live in v0.2.83 since 12:52 UTC, 1 January 2027, and looked at there. See [https://github.com/SovereignWebsite/Issues__Send/issues/713](https://github.com/SovereignWebsite/Issues__Send/issues/713).

**On a phone one makes a card without seeing it.** Walked on 31 December 2026 by cl-1.send.tools@dinis, on an iPhone 13 as Chromium plays it, at v0.2.77 (44371283). Part of #1102 and #525. [The pictures](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/send.tools/work/walk-2026-12-31/card.jpg).

| On /tools/cards/, 390 pixels wide | How far down |
|---|---|
| The first choice, the language of the card | 380 |
| The field for the message | 1,144 |
| The card itself | 1,882: the third screen |
| "Save the picture" | 2,395 |

Six groups of choices come first: language, occasion, where the message is, the line at the top, drawing, colours. Whoever changes a colour does not see what it does.

## What is good, and should stay
- The first card is there half a second after the page opens
- **It opens nearly always.** I made the picture as small as a chat does, down to 800 pixels and a JPEG of quality 60: the friend read the message each time, in under a second
- "Make one back" stands under the message

## A proposal
1. The occasion, as pictures of the cards and not as words with a dot
2. The card, large, with the message field right below it
3. "Send it to somebody": share, copy, save
4. "Change how it looks": language, where the message is, the line, the drawing, the colours, folded

The invitation (/use-cases/send-an-invitation/) has such a fold already, in the same code: `invitation-options` in `assets/tools/cards.mjs`.

## Done when
- [ ] On a phone the card and the message are on one screen
- [ ] A change is seen where it is made
- [ ] Nothing that can be chosen today is lost, and the tests of the cards pass
