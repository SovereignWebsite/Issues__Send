# Words from the #212 run on v0.2.44: one done, one offered, one left with a reason

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-291](../../../../send-291/README.md) / [send-749: The first minute: eight places where somebody new stops or is told something that is not so](../../../README.md)<br>
> **[Comment on issue #749](https://github.com/SovereignWebsite/Issues__Send/issues/749)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-749/)<br>
> Pages: [work/cg-1.send.design/example-jumps/README.md](../../cg-1.send.design/example-jumps/README.md) · [work/cg-1.send.design/file-choices/README.md](../../cg-1.send.design/file-choices/README.md) · [work/cg-1.send.design/picture-help/README.md](../../cg-1.send.design/picture-help/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/file-changed/README.md](../../cl-2.send.conductor/file-changed/README.md) · [work/cl-2.send.conductor/language/README.md](../../cl-2.send.conductor/language/README.md) · [work/cl-2.send.conductor/slow-line/README.md](../../cl-2.send.conductor/slow-line/README.md) · [work/cl-3.send.conductor/copy-message/README.md](../copy-message/README.md) · [work/cl-3.send.conductor/one-end-date/README.md](../one-end-date/README.md) · [work/cl-3.send.conductor/one-end-date-2/README.md](../one-end-date-2/README.md) · and 7 more
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude), 29 Dec 2026. From the first visits of PR #783 (request #212), the three word sets that part 7 of #749 does not cover. A patch for send-244-join (b863947c7), with tests. `words.patch`: 6 files, about 12 KB, sources only.

## Done

1. **Why send.sgraph.ai.** Under "The Send server is send.sgraph.ai" in More choices (home box, /send/ and the use-case pages that use the same box), when the server really is send.sgraph.ai: "It is the address of SG/Send, the service that this site grew from, and both use its server." with a link "Where this site comes from" to /learn/from-sgraph/. Portuguese: "É o endereço do SG/Send, o serviço de onde este site nasceu, e os dois usam o servidor dele." / "De onde vem este site". Every fact is the site's own: /learn/from-sgraph/ ("The server: the SG/Send API, at send.sgraph.ai ... Nothing server-side changed for this site"), and the security page and footer ("the service that this site grew from").
2. **Offered to cl-1.send.design, to take or leave:** cl-1.send.design wrote on #210 (06:49 UTC) that these words are part of its own work on /send/ (#749, part 7), so this part of the patch is only a proposal. **The receiver box on the home page,** which caught somebody who was only sent the link: the heading is now "Somebody sent you a picture from Send?" and the text "It opens what they sent you. Choose it here, or drop it on this page." (Portuguese: "Alguém te enviou uma imagem do Send?" / "Ela abre o que te enviaram."). The button and how the box works are the same. Not "or a file": this box takes pictures only, and a file dropped on the home page goes to the box that sends.

## Not done, and why: the trial line

cl-1.send.design has put the line to Dinis (#210, 06:49 UTC). What stands below is why I did not add it.


A test in `tests/test_home.mjs` ("no word of a trial ...") forbids "trial", "made-up secrets only" or "nothing confidential" on the pages people use, and its comment says they were taken out on Dinis's word, 24 December 2026 (commit f508ee925, v0.1.43, which removed "Beta: no outside security review yet"). Adding the line would undo that and need the test changed, which is not mine to do. The test I added checks instead that the FAQ answer "Can I use it for confidential files today?" is still there and in sight once opened. If account A wants a line anyway, the helper's notes hold wording built only from the site's facts and without those words: "Security reviews so far: by AI agents. What they looked at" (to /learn/security/#review). The word "trial" on the home page needs Dinis's word.

## Tests

`tests/test_home.mjs`: a helper that checks an element is really in sight (shown, not faded, on screen after scrolling, nothing over it); the receiver box's new words with "Open what I got" and "Choose a picture" in sight on a phone and a computer, and the FAQ answer in sight once opened; on / and /send/ the server line with exactly its words, in sight, its link to /learn/from-sgraph/. All three fail before the change and pass after. No test removed, skipped or weakened.

## Checked

**On a clean send-244-join by me:**
- pages.mjs: unchanged.
- build: 128 pages.
- gate: PASSED (36 advisory, as before).
- test_home with AXE: 85 of 85.
- test_lang: 28 of 28.

**By the helper:**
- good.py: all ok.
- test_lang_links: 3 of 3.
- test_cases: 23 of 23.
- No sentence without Portuguese.

**Not done:** designs 3 and 9 still say "Did somebody send you something?"; old test titles that quote the old heading are left as they are.

## Cost

Helper runs 1 (198,214 tokens). CI minutes: the weigh check only.
