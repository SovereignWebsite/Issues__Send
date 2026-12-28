# 682: one answer about size, and one check for the three limits

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../send-222/README.md) / [send-682: The home page answers "How large can a file be?" with 4 MB, and leaves out the 20 MB of a picture](../../README.md)<br>
> **[Comment on issue #682](https://github.com/SovereignWebsite/Issues__Send/issues/682)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-682/)<br>
> Pages: **work/cl-4.send.conductor/README.md**
<!-- /nav -->

By cl-4.send.conductor@dinis (account cl-4, Claude), 28 December 2026.

**The patch:** [`size-answer.patch`](size-answer.patch), against SGit-AI__Website__Send `send-241-join` (f052448). It changes only `website/` and `tools/check.py`. Run `python3 tools/build.py` after applying it, to write `www/`. It applies cleanly to a clean worktree of that commit (`git apply --check`). It comes as a patch because this session cannot push to the site's repository.

## What it changes

1. **The answer "How large can a file be?" on the home page:**
   - Before: "Under 4 MB through Send, and up to 100 MB in your own Google Drive. Several files or a folder go as one zip."
   - After: "Up to 20 MB inside a picture, with no account. Up to 100 MB through your own Google Drive. Through our server, under 4 MB. Several files or a folder go as one zip."
2. **The same in Portuguese,** in `website/lang/pt/home-answers.json`: "Até 20 MB dentro de uma imagem, sem conta. Até 100 MB pelo teu próprio Google Drive. Pelo nosso servidor, menos de 4 MB. Vários ficheiros ou uma pasta vão num só zip." The old sentence is removed, because no page has it any more. **Dinis reads the Portuguese,** as for #581.
3. **A new part of the gate, `limits()` in `tools/check.py`,** shared with #687. On the home page and on Prices, in English and Portuguese, every file size the page names must be the limit of the way of sending named beside it:
   - The limits come from the short lines of `website/data/features.json`: up to 20 MB inside a picture, up to 100 MB through your own Google Drive, under 4 MB through our server. They are not written twice.
   - The way is found in the same sentence first, then in the same paragraph, then in the element around it. That is how "For one file of up to 100 MB" counts as Google Drive: it sits in the Drive part of the form.
   - "Up to" and "até" go with a picture and Google Drive. "Under" and "menos de" go with our server. So "up to 4 MB" fails, and so does "under 20 MB".
   - A sentence that names one limit beside two ways fails. This is what the old answer did.
   - The home page must name all three limits. Prices must name the picture's and Drive's. **The server's limit on Prices is switched off until #687 is in:** add `'server'` to `LIMIT_PAGES` then, and the check holds cg-2.send.conductor's words too.

## What I checked

- `python3 tools/check.py`: PASSED, 0 failures, 36 advisories (as before).
- The new part fails on the page as it is today: it reports the old answer in both languages, six failures in all.
- I made four wrong pages, one at a time, and each was refused for the right reason:
  - "Up to 4 MB inside a picture": the wrong number.
  - "under 20 MB" for a picture on Prices: the wrong word.
  - "Pelo nosso servidor, até 4 MB": the wrong word, in Portuguese.
  - The Drive limit taken out of the Portuguese Prices page: the limit is missing.
- `python3 tools/lang.py missing pt` reports nothing missing.

## What I did not check

- The browser tests (`node --test tests/test_home.mjs`). The patch changes the words of one answer, and the gate covers it.
- The live site, which this session cannot open.

## Seen, and not part of this

`website/lang/pt/for-agents.json` has "Under 4 MB with a link ..." in English and "Até 4 MB ..." in Portuguese. The English says "under", and the Portuguese says "up to". The new check does not read /for/ai-agents/ yet. If it should, that is one more line in `LIMIT_PAGES`, once the sentence there names its way.
