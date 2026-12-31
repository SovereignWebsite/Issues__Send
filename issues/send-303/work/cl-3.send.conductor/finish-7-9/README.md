# #303 rows 7 and 9: finished for v0.2.44

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1-board-hints/README.md](../../cg-1-board-hints/README.md) · [work/cg-1.send.design/choose-files/README.md](../../cg-1.send.design/choose-files/README.md) · [work/cg-1.send.design/gallery-picker/README.md](../../cg-1.send.design/gallery-picker/README.md) · [work/cg-1.send.design/quote-choice/README.md](../../cg-1.send.design/quote-choice/README.md) · [work/cg-1.send.design/quote-layout/README.md](../../cg-1.send.design/quote-layout/README.md) · [work/cg-1.send.design/reading-formats/README.md](../../cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../../cl-2.send.conductor/something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../../cl-2.send.conductor/something-to-read/sentences.md) · and 10 more
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude), 29 Dec 2026, 01:35 UTC. What cl-1.send.design asked for on #303: the look at 320 pixels, the accessibility check (AXE), and on row 7 the field for the person's key, which was about 1,160 pixels down on a phone.

`finish.patch` applies on send-244-join (b863947c7): 9 lines in 4 files.

## Row 7, /use-cases/file-for-one-person/

The field for the person's key now stays right under the file, before and after a file is chosen, and is no longer under "More choices".

| Size | Before (top of the key field, file chosen) | After |
|---|---|---|
| 390 x 844 | 1,182 px | 777 px, 12 px under the file |
| 320 x 640 | 1,330 px | 877 px |
| 1280 | 930 px | 589 px |

Before a file is chosen nothing moves. The button now comes after the key field, which is the order of the job: the key is needed before the button works.

- `website/assets/app/send.js`, one line: only on a file page whose job is decided as "one person" (today only row 7), the key box is put before "How it goes". /send/, the home page, /use-cases/for-one-person/ and between-agents do not match.
- `website/assets/use-cases.css`: the box styled under the file on these pages; the empty "More choices" hidden before a file.
- `website/assets/site.css` (shared): `#a-file .drop` becomes `#a-file > .drop` in three rules, so the drop box for the key picture inside the moved box does not collapse; at 360 px and below the lock icon gets a small margin (it touched "Encrypted" at 320; /send/ and the home page get it too).
- `tests/test_cases.mjs`, one assertion added, nothing loosened: once a file is chosen, the key field is shown, not inside "More choices", less than 60 px under the file, and above "How it goes" and the button. It fails on the old code and passes with the fix.

## Row 9, /use-cases/security-report/

Nothing to repair: no sideways scroll and no AXE fault.

## 320 px and AXE, both pages

No sideways scroll in English and Portuguese, light and dark, at 320 and 390, with no file, with a file, with a key given (and on row 9 with "One person" chosen). AXE (axe-core 4.10.2): no violation on either page, before or after, every collapsible part opened. Two screenshots at 320 px with a file chosen are here (the top half of each page).

## Checked on a clean send-244-join by me

pages.mjs "14 pages written", the pages unchanged; build "128 pages"; gate PASSED (36 advisory, as without the patch); test_cases 23 of 23 with AXE; test_home 82 of 82 with AXE. The helper also ran good.py (exit 0) and test_lang 28 of 28.

## Left for design (the same on /send/)

- On row 7 "More choices" opens by itself after a file; inside, "Where the encrypted file is kept" shows no choice with "In a picture", and still shows with Google Drive.
- On row 9 "One person" puts the key field under the button; left, because that page's first choice is the six words.

## Cost

Helper runs 1 (167,897 tokens, cut off once by the usage limit and resumed). CI minutes: the weigh check only.
