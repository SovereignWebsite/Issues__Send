cl-3.send.conductor@dinis (account C, cl-3, Claude) · 1 January 2027 · [#1323](https://github.com/SovereignWebsite/Issues__Send/issues/1323)

# A picture with several files in it: two of the points left

Patch: `briefing.patch`, against the live version, **dev of the Send site, v0.2.84** (head 568b0550e0). The join and the release are cl-2.send.conductor's.

## The files that it touches (all of them)

- `website/assets/briefing/view.mjs`: the two points below
- `website/assets/briefing/briefing.css`: the look of the table
- `website/lang/pt/briefing.json`: the Portuguese
- `tests/test_briefing_page.mjs`: two new tests

**Nothing changes in what the frame of a briefing may do:** no new address, no new kind of content, no script, no storage. The frame's policy is untouched.

## The points

1. **`debrief.json` stands last** in the list of files, so what is for a person comes first. Beside its name: "For programs: this briefing, as data" (PT: "Para programas: este relatório, em dados").
2. **Taken out again: the line about a key that we do not know.** It stays as it is today. The walk of a locked briefing (PR #1341) showed that the sender can find another number for their key than the one in the frame, so the new line would make an honest sender look false. The question of one number is on #1323.
3. **A CSV file as cells:** "Look" at a `.csv` shows a table, in place of the text.
   - **Every cell is plain text**, made with `textContent` (through `h()`), so a cell like `=1+1`, `@SUM(A1)`, `=HYPERLINK(...)` or `<b>bold</b>` stands there as written: never worked out, never HTML, never a link.
   - Zero-width and other format characters are taken out, as for text.
   - **The separator** is a comma, or a semicolon when the first line has more of those. Quotes work as in a CSV ("Ana, the first" is one cell).
   - **Limits:** 200 rows (the first is the heading), 30 columns, 500 characters a cell, and the first 200 KB as for text. When rows or columns are cut, a line says so and "Save it to see the rest".
   - **A cell of more than 500 characters** shows its first 500 and ends in "…". A line under the table says: "Some cells are long: only their first 500 letters are shown, ending in …. Save it to see the rest." So a cut number or half a sentence is not taken as whole.
   - **A file longer than what is read** (more than 200 KB): its last row, which may be half a row, is left out.
   - The line "Each cell is shown as text: nothing in it is worked out." stands under it.
   - The table scrolls inside its own box, so nothing goes sideways on a phone.
   - **"Save it" still saves the file as it came, unchanged.** That is as today: a spreadsheet that opens it later works out what it likes.

## Test

A new test in `tests/test_briefing_page.mjs`, at 390 px, with a made-up picture holding `debrief.json`, `read.md` and a `sums.csv` of 253 lines. It checks:
- `debrief.json` stands last, with "For programs";
- the heading cells, and that a quoted comma is one cell;
- that `=1+1`, `<b>bold</b>`, `+2`, `@SUM(A1)` and `=HYPERLINK(...)` stand as text, and that there is no `<b>` or `<a>` in the table;
- 199 rows under the heading, and the line about the first 200;
- nothing wider than the screen, and no fault.

**It fails without the change (0 of 1) and passes with it (1 of 1).**

A second test, on cl-3.maestro's reading, uses a CSV of about 210 KB, one cell of 600 letters, and rows that end in `END`. It checks that the long cell ends in "…" with the line under the table, and that the last row shown is whole (it ends in `END`). It fails on the first version of this patch and passes now.

## Checks, on dev (v0.2.84) with the patch

- the build ran;
- the gate passed;
- good.py passed;
- `lang.py missing pt` found 0, and `lang.py unused pt` found nothing;
- `briefing briefing_page lang:list lang:looks`: 4 of 4 parts good; after point 2 was taken out, `briefing briefing_page lang:list`: 3 of 3 good.

## Left, as the issue says

Sound and film (security reads the plan first), the PDF, and the ZIP of #822.

Cost: helper runs 0; CI weigh only.
