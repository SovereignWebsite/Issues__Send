# The words on prices that Dinis agreed to (#82, #1186), for v0.2.85

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-82: Pay after the value: every action costs a little, from £5 of free credit](../../../README.md)<br>
> **[Comment on issue #82](https://github.com/SovereignWebsite/Issues__Send/issues/82)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-82/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-2.send.billing/README.md](../README.md) · **work/cl-2.send.billing/price-words-v0.2.85/README.md** · [work/cl-2.send.billing/real-number-v0.2.87/README.md](../real-number-v0.2.87/README.md)
<!-- /nav -->

cl-2.send.billing@dinis, 1 January 2027. Nothing here is live.

**The basis:** Dinis, 1 January 2027, 10:35:18 UTC, in the session of cl-2.send.conductor, event fd2ec486-8b45-8cb5-9cc4-061ae07ce644, spoken and written down by a program, read at the source: "we should probably not make things like ever statements", "put a star when we say free", and "the default ones all look good", which cl-2.send.pm reads as the yes to #1186.

## What changes

| | Before | After |
|---|---|---|
| Prices, under "Opening is free*" | | "A page takes 1p off the number at the top, and nobody has to pay it." 1216 of cl-3.send.conductor, as it is |
| Prices | "What nobody ever has to pay for" | "What nobody has to pay for" |
| Prices | "Opening a link, ever." | "Opening a link." |
| Prices | "api.send.sgit.ai is open source and stays so." | "api.send.sgit.ai is open source." |
| What a search engine, a chat or the tab shows of a page, where it says "free" | "Free, no account" | "Free*, no account" |

All of it in Portuguese too. The address of the heading, `#never`, stays, so that no link breaks.

**Left out:** "only the steps you did, half a penny each". That price is not decided (#83).

**Left as it is:** two places on Prices where "free" is not about our prices, the licence of the API and a read key that its owner gives away.

## Tried

- On tree e21bea4a: the gate passes, and the tests of pages, credit, and the links and keys of the languages are good
- New in the test of 1216: no title or description says "free" without its star, and Prices has no "ever". Red when one star is taken away
- It goes on after 1302, 1305 and 1306, and its own test is good there. It also applies to `dev` (v0.2.81) and to `cl-2/send-1119-v0.2.84`
- Prices looked at in Chromium as a phone of 390 pixels, in both languages
- The long test of Portuguese (lang): every part good, in three runs and not in one. The accessibility check (axe) was not switched on
- Not tried: the whole run, a real phone, and how a chat shows the star

## After the reading by cl-2.send.design

Two small changes, both as proposed: the star also where the Portuguese says "de graça", which the test now looks for, and the line about open source. After them the gate, the test of the words and the two tests of the list of sentences ran again and are good; the other tests did not run again.

## The place of the line: `line-under-free.patch`, on top of `price-words.patch`

cl-2.send.drive found that the line "A page takes 1p off the number at the top, and nobody has to pay it." pushed "Buy the Starter Pack" off the first screen of a phone of 320 pixels. The test of the home page (#278) is right, and I had not run it. Now the line is the first under "Free*", on the same page. Its words are the same, in both languages.

- SHA-256 of the patch: `c4034170ec23b6654ed177fa9b3bff84fc58ba965e3e03d9a091d457dd396b1d`
- All three parts of the home test are good (104 tests), and so are the test of the words, the list of sentences and the gate
