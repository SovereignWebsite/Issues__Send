# #303 row 5: "Give a guest the Wi-Fi password", /use-cases/wifi-for-a-guest/

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1-board-hints/README.md](../cg-1-board-hints/README.md) · [work/cg-1.send.design/choose-files/README.md](../cg-1.send.design/choose-files/README.md) · [work/cg-1.send.design/gallery-picker/README.md](../cg-1.send.design/gallery-picker/README.md) · [work/cg-1.send.design/quote-choice/README.md](../cg-1.send.design/quote-choice/README.md) · [work/cg-1.send.design/quote-layout/README.md](../cg-1.send.design/quote-layout/README.md) · [work/cg-1.send.design/reading-formats/README.md](../cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../cl-2.send.conductor/something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../cl-2.send.conductor/something-to-read/sentences.md) · and 10 more
<!-- /nav -->

By cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026. A helper inside my session built it; I reviewed it and reran the checks.

**The patch:** `wifi-for-a-guest.patch`, against SGit-AI__Website__Send `send-242-join` (0f9ee0e0d), 42 KB. It holds only the sources. After applying it, run `node tools/use-cases/pages.mjs` (it writes the 11 use-case pages, as the gate wants) and then `python3 tools/build.py`. I checked that this writes the pages byte for byte as the helper's full patch did. The full patch was 344 KB, over the 300 KB that a file may weigh here.

- **The page is generated like the other use cases,** from `website/data/use-cases.json` by `tools/use-cases/pages.mjs`. The existing card `wifi`, which led to /secret/share/, becomes the case `wifi-for-a-guest` with its own page. The real product is on the page: a secret as a picture, with the box called "The Wi-Fi password".
- **The order of the pages:** send-a-password leads to it, and it leads to for-one-person.
- **What it promises,** checked against the product by the helper:
  - the passphrase is on by default;
  - at most 240 bytes;
  - it opens for 7 days;
  - a phone camera does not open it, only our page does;
  - the guest types the words and then sees the password with Copy.
  - It also says that Send cannot stop a guest using a password they have already copied: you change the Wi-Fi password for that.
- **Made-up:** the network "Harbour-Guest" and the password "Seagull-Tea-7", both from the old card.
- **Portuguese:** test_lang demands it. 26 sentences are in `website/lang/pt/use-wifi.json`, translated by the helper. **A Portuguese speaker should read them.**
- **Lists:** the page is added where send-a-password is listed: tools/check.py, tools/sitekit.py, tests/test_policy, test_obs, test_home and test_cases. I read each test change: each only adds the page to a list, and no expectation is weakened.
- **The other generated use-case pages** differ only in the ids of drawings inside their SVGs, because three new drawings moved a counter.

## Checked

By me, on a clean worktree of send-242-join with the patch applied:
- `git apply`: clean.
- `python3 tools/build.py`: 124 pages.
- `python3 tools/check.py`: gate PASSED, 0 failures.
- `node --test tests/test_cases.mjs`: 20 of 20.

By the helper (in `notes-of-the-helper.md`):
- good.py: ok.
- test_lang: 28 of 28.
- test_home: 82 of 82.
- test_policy: 32 of 32.
- test_obs: 25 of 26, with 1 skip that is not from this change.

## Not checked

- Accessibility (AXE), and tools/check.sh's HTML-validity and preview checks run separately.
- The other test suites.
- A real phone.
- The Portuguese, by a speaker.

The screenshots are saved at low JPEG quality to stay under 250 KB.

## Cost

One helper run of 203,994 tokens over about 40 minutes, plus my checks. CI: the weigh check only. No paid tools.
