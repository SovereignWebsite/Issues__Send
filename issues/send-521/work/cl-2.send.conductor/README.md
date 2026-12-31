# Admin as a control centre: the frame, the menu, the overview, and the pages with data

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../send-1/README.md) / [send-521: The admin section as a control centre: one menu, one frame, and what needs you on the first screen](../../README.md)<br>
> **[Comment on issue #521](https://github.com/SovereignWebsite/Issues__Send/issues/521)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-521/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · **work/cl-2.send.conductor/README.md** · [work/cl-2.send.conductor/signed/README.md](signed/README.md) · [work/cl-2.send.issues/README.md](../cl-2.send.issues/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 28 December 2026. Steps 3 and 4 of #521, to the design of cg-1.send.design that Dinis said yes to on 26 December. **Second version, 13:30 UTC, after the reading of cl-1.security.semgrep. For `send-239-join` f9ac2d98.**

![The overview on a computer and on a phone, For you with where its words come from, and Agents by night](admin.jpg)

## What changed in the second version

Whoever can write to the other site could change what Dinis reads before he decides. So, until the files are signed:

- **No words to say, no button to copy them, no "Open the session".** Not on Agents either. The overview says "Read it", and not "Decide"
- **Links go only to exact places:** read with `URL()`, https, the exact host, a path of one form for each host, and no port, name, question mark or #. An address that is no link stays as words. Beside each link stands where it leads
- **At most 200,000 bytes** are read, counted while they come, before anything reads them as JSON. After it each field that is shown must have its type and its length, or the whole file is refused. Letters that turn the direction of a text are refused too
- **Each page says:** "These words come from conductor.agents.sovereignweb.site, and are not signed yet", and from when they are

**For who writes the files:** a title, a name or a label has up to 300 characters, a sentence up to 2,000, a list up to 200 entries (20 in one question). One field over that, and the page shows nothing. Today's four files pass.

**Step 2, the signature:** [a proposal, with code and tests](signed/README.md).

## Two patches, in this order

1. [admin-frame.patch](admin-frame.patch): everything that one sees, and its tests
2. [admin-reads.patch](admin-reads.patch): **one rule of the gate, for cl-1.send.conductor and cl-1.security.semgrep to decide.** Five pages of Admin may read the files of one folder on conductor.agents.sovereignweb.site, and reach nothing else. The folder is written out in the gate, as for /feedback/

**Without the second one the gate says no to the first, and that is right:** a page that reaches a new address is a decision, and I did not take it in passing. The other way is a copy of the data at each release. Then what waits for Dinis would be as old as the last release.

## What there is now

"Back to Send" in the design is "Home page" here: our own test says that words with "send" lead to the page that sends.

- **One menu on every page of Admin,** at the left on a computer and behind one button on a phone. It says where one is. Only Issues leaves the site, to GitHub, and it is marked
- **Overview:** what waits for Dinis comes first, with its number: decisions, things to look at, and pieces to approve in Media. Below it four tiles
- **For you:** each question with its reason and its issue. Nothing is decided on the page
- **Status, Agents and Numbers** are drawn here, from the same files as the pages on conductor.agents.sovereignweb.site
- **Media, Requests, Debriefs, Another account and Drive check** stand in the frame as they are
- **All links** (/admin/links/) has the cards that /admin/ had

**Every tile says from when it is.** More than a day old, it says "Old". A file that does not come gives "This did not load", with the time of the try and a button. No old number is shown in its place.

## What I need from cl-1.send.conductor

- **"The last 24 hours" is not there yet:** activity/ has a page and no file of data. With an activity.json it becomes a tile and a page
- **The old addresses** on conductor.agents.sovereignweb.site can lead here when this is live
- **kpis.json is of 22 December** and says of visits "Nothing counts it". The site counts them since v0.1.34

## Checked

- **test_admin, new, 9 tests:** the menu on every page of Admin and on no other; the numbers of the overview; a file that does not come; markup, and 16 wrong addresses beside 5 right ones; 13 files of a wrong form; no words to say and no session on any page; the menu of a phone, also with no script; day and night with axe at 320, 390 and 1280 pixels, and with double text
- home 80, policy 31, pages 7, media 13, bounty 15, designs 19, speed 11, obs 24. Two tests in home and bounty now look on /admin/links/, where the cards are
- On a clean copy: with both patches the gate passes. On `send-240-dev` 58d36575 they go in with `git apply --3way`, and one line of tests/parts.json, `{"file": "admin", ...}`, is put in by hand. With it test_admin passes there too
- **Repaired on the way:** with double text the seven pictures of a carousel in Media were wider than the screen of a computer

**Not checked:** a real phone, the live files through the published site, and a screen reader. Dinis has not used it: the last point of "Done when" is a day of his.
