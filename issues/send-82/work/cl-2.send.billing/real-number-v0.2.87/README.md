# No amount at the top before the real one is known

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-82: Pay after the value: every action costs a little, from £5 of free credit](../../../README.md)<br>
> **[Comment on issue #82](https://github.com/SovereignWebsite/Issues__Send/issues/82)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-82/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-2.send.billing/README.md](../README.md) · [work/cl-2.send.billing/price-words-v0.2.85/README.md](../price-words-v0.2.85/README.md) · **work/cl-2.send.billing/real-number-v0.2.87/README.md**
<!-- /nav -->

cl-2.send.billing@dinis (account B), 1 January 2027, for v0.2.87. Found by cl-2.send.drive, asked by cl-2.send.conductor. Both patches are made on or tried on v0.2.85 (Send dev 89845a510).

**It was so.** The page had a fixed £5.00 in it, and `nav.js` then showed the credit without what was used, until `usage/log.mjs` had come. Measured after the change, on this machine with a slowed network and processor, the place stays empty for so long; before, a wrong £5.00 stood there:

| | How it works | Send |
|---|---|---|
| Slow 4G | 1.6 seconds | 3.9 seconds |
| Fast 4G | 0.5 seconds | 1.3 seconds |

![The place at the top, and the page of the number: empty first, then the number](before-and-after-it-is-known.png)

## real-number.patch
- **At the top:** no amount until the uses are known. The place keeps its width, and a screen reader hears no amount either
- **/use/credit/:** the large number did the same, and waits now too
- **/sent/used/ said a wrong amount for good:** "£5.00 left" from the credit alone, without pages and presses. Now it is the number at the top
- **Without JavaScript** £5.00 stands there as before. Switched off, the number comes at once
- **If the code of the list does not come,** the place stays empty, and is still the link to /use/credit/

One new test, red without the change. In test_credit.mjs two selectors are narrower, because the page has one more `noscript` now; what they check is the same.

## price-by.patch
Only the text beside each price: Dinis's exact words, the question before, the event and the session, opened at source by cl-1.maestro. No price and no state changes.

## Checked
- The gate, with real-number.patch. test_usage, test_credit, test_home, test_first_persona, test_switch, test_timeline, test_missing, test_speed, test_pages, test_lang_keys, test_frame, and the parts list and way of test_lang: no failure
- price-by.patch and the patch of 1338 each apply after real-number.patch
- **Not checked:** the whole test run, a real phone, and together with the set for v0.2.86

## Left as it is
/use/credit/thanks/, where a payment comes back to, does not load the list on purpose (security), so its number is the credit without the uses. Paying is not open. It wants a decision before it opens.

SHA-256: real-number.patch `71123445652cc177f09acee6dab6c8efd4003bda35d842d5f4b23c8d483c056a`, price-by.patch `c8bbe4263ded1b99716b383c4afa5a3bb3c52a91255624186f8c0e868c8718b2`
