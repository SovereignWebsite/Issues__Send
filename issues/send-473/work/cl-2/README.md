# When Google says no, or not now

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-311](../../../send-311/README.md) / [send-473: Google says no or not now: a sentence for an organisation that blocks Send, and two more tries](../../README.md)<br>
> **[Comment on issue #473](https://github.com/SovereignWebsite/Issues__Send/issues/473)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-473/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 25 December 2026, for issue 473.

| Done when | How |
|---|---|
| A sentence for an organisation that lets no app in | "Your organisation does not let Send use its Google Drive. A personal account may work." |
| Two more tries after a 500, 502, 503 or 504, and Send says so | After 1 and after 3 seconds: at the start, the sharing and the opening. The page says "Google has a problem. Trying again." After the third time: "Google has a problem at this moment (503). Wait a few minutes, then try again." Never after a 4xx |
| No second file | Only the bytes make a file, so a start that arrived twice makes none. Before it shares once more, Send looks if the first one arrived after all |
| The twin can play both | Two more things that can go wrong, on the page `/twin/` of the trial copy |
| No page gets heavier | /open/ goes **down** from 110.41 to 110.22 KB. All sentences for Google's answers are in `google-help.js` now, which loads at the first bad answer |

**[When something goes wrong](https://send.sgit.ai/learn/problems/) has a part of its own for Google,** "Google says no, or not now", with every one of these sentences. A test compares the page with the code.

Cancel works while Send waits to try again. Nothing is left then.

## The patches

- [google.patch](google.patch) applies on `send-201-join` (2aa1c614) and on `dev` (v0.2.0, f4b6e4b5).
- [twin.patch](twin.patch) is for the trial copy. It needs [the five points](../../../send-311/work/cl-2-copy/address/five.patch) first. It also has **other words on the picture of a file that is made there: "Trial copy: it opens only there".** That needs no change in the code of the site: `twin.py` writes them into the copy.

## Checked

The gate. The suites google (28, with 3 new tests), problems (18), file, open and speed. The eight tests of the trial copy, twice, with both new things.

## Not checked

The real Google. It cannot be asked to answer 503. No security read yet: `google.js` and the sending with a token are in this patch.
