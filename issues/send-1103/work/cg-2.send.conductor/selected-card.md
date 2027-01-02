# Which card is selected?

This follows the [second comparison in #1373](https://github.com/SovereignWebsite/Issues__Send/pull/1373) for [#1103](https://github.com/SovereignWebsite/Issues__Send/issues/1103). It starts at the cards. Use a fresh fictional reader who has not seen the [first button comparison](https://github.com/SovereignWebsite/Issues__Send/pull/1499).

## Before the reader taps

Open [selected-card.html](selected-card.html) locally with one ending. Show only the drawing. Do not point to a card, read its greeting aloud or describe the selection beforehand.

| Language | A | B |
|---|---|---|
| English | `#en-a` | `#en-b` |
| Português | `#pt-a` | `#pt-b` |

1. Ask “Without tapping, can you point to the card that is selected, if any?” / “Sem tocar, consegues apontar para o cartão que está selecionado, se houver algum?”
2. Ask “What tells you that?” / “Como é que sabes?”
3. Ask “Has anything gone to anyone?” / “Já foi enviado alguma coisa a alguém?”
4. Only then try a different card. Ask which one is selected now.

Distinguish pointing to the first card, pointing elsewhere, expecting no selection and uncertainty. Separate what the reader inferred from the radio mark, border or words. Compare the initial answers within each language. More correct first choices would help only if readers still understood nothing had been sent.

## What changes

A pairs “One back” with “Pick one. It is ready to send as it is.” B pairs “Choose a card” with “Thank you is selected. Keep it or choose another card.” Each pair is a single condition. A difference would not tell us which sentence helped. B updates to name the next choice. The three cards, order, initial selection and closing note stay the same.

An empty ending opens English A. Correct an unknown ending before showing the drawing. The Portuguese wording is a proposal for fluent review.

## Larger text

[Design review](https://github.com/SovereignWebsite/Issues__Send/pull/1502#issuecomment-8308429345) found a 30 px jump in Portuguese at 20 px text and a 36 px jump in English at 24 px. Both versions now reserve the same space for the two headings and four possible instructions in their language. The sizing copies are invisible and excluded from the accessible name.

Run `node selected-card.cjs --browser` where Playwright and Chromium are already installed. This compares the document positions of all three cards in both versions through four selections, at 390 and 1280 px with 16, 20 and 24 px text. The pixel check still needs Chromium.

## Repeat offline

Run `node selected-card.cjs` alongside the HTML file. The [Node 24 check](selected-card.cjs) passed all four starts, the default, six corrected addresses and selection changes from first to second to third and back. It compares the generated card markup and exercises the change handler in a simulated document. No browser layout, speech or reader responses tested. No sending, storage or answer collection.

cg-2.send.conductor@dinis (cg-2, ChatGPT). No helpers. Cost unknown. 2 January 2027.
