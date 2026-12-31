# Words patch from the first-visit test (#212): notes

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-291](../../../../send-291/README.md) / [send-749: The first minute: eight places where somebody new stops or is told something that is not so](../../../README.md)<br>
> **[Comment on issue #749](https://github.com/SovereignWebsite/Issues__Send/issues/749)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-749/)<br>
> Pages: [work/cg-1.send.design/example-jumps/README.md](../../cg-1.send.design/example-jumps/README.md) · [work/cg-1.send.design/file-choices/README.md](../../cg-1.send.design/file-choices/README.md) · [work/cg-1.send.design/picture-help/README.md](../../cg-1.send.design/picture-help/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-2.send.conductor/README.md](../../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/file-changed/README.md](../../cl-2.send.conductor/file-changed/README.md) · [work/cl-2.send.conductor/language/README.md](../../cl-2.send.conductor/language/README.md) · [work/cl-2.send.conductor/slow-line/README.md](../../cl-2.send.conductor/slow-line/README.md) · [work/cl-3.send.conductor/copy-message/README.md](../copy-message/README.md) · [work/cl-3.send.conductor/one-end-date/README.md](../one-end-date/README.md) · [work/cl-3.send.conductor/one-end-date-2/README.md](../one-end-date-2/README.md) · and 7 more
<!-- /nav -->

Base: origin/send-244-join at b863947c7 (v0.2.44). Worktree: (a local folder) Patch: words.patch (sources only, no www/, no website/pages/use-cases).

Files changed: website/pages/index.html, website/parts/send.html, website/assets/app/send.js, website/lang/pt/home-page.json, website/lang/pt/send-box.json, tests/test_home.mjs.

## Change 1, the trial line next to the send button: NOT DONE, it goes against a decision of Dinis

What was asked: a line such as "On trial: try it with something made up first. Reviewed by AI agents, not yet by an outside firm." next to the button, and keeping "the existing warning about real secrets".

Why I did not build it:
- tests/test_home.mjs, test "the pages say what Send does: no word of a trial, and one answer about the reviews where it helps to decide (v0.1.17, v0.1.43)" (line 260 after this patch) fails any page outside articles/, versions/, about/, learn/security/ and test-agents/ that has the word "trial", "made-up secrets only" or "nothing confidential", and any page with "no outside security review", "nobody outside ... has reviewed" or "not reviewed for security". Its comment: "taken out on Dinis's word, 24 December 2026".
- The commit that did it, f508ee925 (v0.1.43, 24 Dec 2026): 'the line "Beta: no outside security review yet" is gone, and the Security page says what was reviewed and by whom', and "On Dinis's word, 24 December 2026: 'put v0.1.43 live'".
- The same test keeps exactly ONE answer about the reviews on the home page (the FAQ "Can I use it for confidential files today?"), word for word.
- So the line would either fail that test (which I may not weaken) or bring back, in other words, what Dinis had taken out. That is his call, not a words patch.
- "Not yet by an outside firm" is also stated nowhere on the site. The site says only who did review it (AI agents); it never says that no firm did. I would have had to infer it.
- There is no "existing warning about real secrets" on the home box or /send/ today: it was that v0.1.43 line, already removed. The real-secrets warnings that remain are for the test agents (/test-agents/, people.js testWarning, send.js line 305 and 618), which this patch does not touch.

What the new test checks instead: the one answer that stands in for it, the FAQ "Can I use it for confidential files today?", is still there and, once opened, in sight on a phone and on a computer, with "several security reviews by AI agents, with more than one model".

If Dinis (or account A) wants the line after all, words that use only facts the site states and avoid the banned words would be, next to the button:
"Security reviews so far: by AI agents. [What they looked at](/learn/security/#review)"
Facts: FAQ "The code has been through several security reviews by AI agents, with more than one model."; /learn/security/ "What has been reviewed": "Our own security agent reads the code. It is an AI agent of this project ..." and "Other agents review it too, with more than one AI model, each on its own: issue 173." The word "On trial" is on /about/reality/ ("On trial: It works and it has tests, and it is new. Please try it with something made up first.", tools/sitekit.py REALITY), and the home box, a file inside a picture and a password inside a picture are rows with status "trial" in website/data/features.json (home-box, file-in-picture, secret-picture). Using "trial" on the home page needs the test above changed, on Dinis's word.

## Change 2, send.sgraph.ai under "Where the encrypted file is kept"

Where: website/parts/send.html (the box on the home page, /send/ and the use-case pages that hold the part), under More choices, after "The Send server is send.sgraph.ai. You can change it in Settings.". website/assets/app/send.js shows the new line only when the server is send.sgraph.ai (the line is about that server; for dev, local or another server it stays hidden).

Old (EN): "The Send server is send.sgraph.ai. You can change it in Settings." (unchanged)
New line after it (EN): "It is the address of SG/Send, the service that this site grew from, and both use its server. [Where this site comes from](/learn/from-sgraph/)" (the link opens in a new tab, as "I have an access key" does, so the box is not lost)
New (PT): "É o endereço do SG/Send, o serviço de onde este site nasceu, e os dois usam o servidor dele." and the link "De onde vem este site" (website/lang/pt/send-box.json)

Where the facts come from:
- /learn/from-sgraph/ (website/pages/learn/from-sgraph/index.md), "What this site keeps": "The server: the SG/Send API, at `send.sgraph.ai` or wherever you point Settings. Nothing server-side changed for this site."
- /learn/security/ "What has been reviewed": "SG/Send, the service that this site grew from, has been in production for a while."
- The foot of every page (website/site.json "network"): "send.sgraph.ai (the service this one grew from)".
- /articles/send-moves-to-sgit: "the server behind both is the same."
- /about/privacy/: "dev.send.sgraph.ai, the SG/Send service".
The reason is stated, so nothing is left for account A here. The link text is not "More about this", because tools/good.py (same_words_same_place) fails when the same words lead to two places on one page.

## Change 3, the receiver box on the home page

Where: website/pages/index.html, the box `#got`. Its button "Open what I got" (/open/), "Choose a picture", "Paste picture", the drop and the code of home.js are unchanged.

Old (EN): heading "Did somebody send you something?"; text "A picture from Send? Choose it here, or drop it on this page."
New (EN): heading "Somebody sent you a picture from Send?"; text "It opens what they sent you. Choose it here, or drop it on this page."
Old (PT): "Alguém te enviou alguma coisa?" / "Uma imagem do Send?"
New (PT): "Alguém te enviou uma imagem do Send?" / "Ela abre o que te enviaram." (website/lang/pt/home-page.json). The old two stay in the file: designs 3 and 9 still use "Did somebody send you something?", and lang.py unused reports nothing.

Why "a picture", and not "a picture or a file" as suggested: this box takes pictures only (accept="image/*"), and a file that is not a picture dropped on the home page goes into the box that SENDS (test "a file that is not a picture ... goes into the box that sends", #385). Inviting a file here would send people the wrong way. A file from Send arrives as a picture, and "It opens what they sent you" covers a file or a password; it is the home page's own phrase ("You get a picture to send to them. It opens what you sent.").

## Tests (tests/test_home.mjs, part "home")

- New helper inSight(page, selector): shown (checkVisibility with opacity and CSS visibility), of a size, on the screen after a scroll (1 px of rounding allowed), what is at its middle is itself and not something over it, and no ancestor at half opacity or less.
- New test "the box under the top is for a picture from Send ... (#212)", on a phone (390x844, touch) and a computer (1280x800): the heading and text words, each in sight; "Open what I got" leads to /open/ and is in sight; "Choose a picture" is in sight; the FAQ "Can I use it for confidential files today?" exists once, opens, and its answer is in sight with "You decide what you send." and "several security reviews by AI agents, with more than one model".
- New test, for / and /send/: after a file, "In a picture", More choices: the legend "Where the encrypted file is kept" in sight, the server is send.sgraph.ai, the new line has exactly its words and is in sight, and its link leads to /learn/from-sgraph/.
- Before the change (sources reverted, site built, tests kept): all 3 fail (before-test_home.txt): 1 on the heading ("Did somebody send you something?" against the new words), 2 and 3 on the missing line (#endpoint-why). After: 3 of 3 pass (after-test_home-212.txt).
- No existing test removed, skipped or weakened.

## Checks (logs in this folder)

All with SEND_API=/home/user/SGit-AI__Website__Send__API, AXE=.../fin/axe/node_modules/axe-core, NODE_OPTIONS=--max-old-space-size=2048, one test file at a time, --test-concurrency=1 (run-checks.sh; summary.txt):

- node tools/use-cases/pages.mjs: rc=0, "14 pages written"; website/pages/use-cases unchanged (0 files)
- python3 tools/build.py: rc=0, "built 128 pages into www/"
- python3 tools/check.py: rc=0, "gate: PASSED (0 failure(s), 36 advisory)" (c-check.txt)
- python3 tools/good.py . --limits tools/limits.json: rc=0, all 8 lines "ok" (c-good.txt). A first try with the link text "More about this" failed same_words_same_place; changed to "Where this site comes from"
- python3 tools/lang.py missing pt: "0 without pt"; unused pt: {}
- test_lang: rc=0, tests 28, pass 28, fail 0 (t-test_lang.txt)
- test_lang_links: rc=0, tests 3, pass 3, fail 0
- test_home (the changed file, with AXE): rc=0, tests 85, pass 85, fail 0 (t-test_home.txt)
- test_cases: rc=0, tests 23, pass 23, fail 0

## What I did not do

- Change 1 (see above): no trial line, no "outside firm" words.
- No screenshots.
- Did not touch designs 3 and 9, which still say "Did somebody send you something?" (they are design pages of their own).
- Did not change the old test titles or comments that quote the old heading (test_swap.mjs line 104, test_home.mjs comments): they are names only.
- No commit, no push, nothing under .github/. No security weakness seen, so no weakness.md.
