# Issues__Send #303 row 5: /use-cases/wifi-for-a-guest/

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1-board-hints/README.md](../cg-1-board-hints/README.md) · [work/cg-1.send.design/choose-files/README.md](../cg-1.send.design/choose-files/README.md) · [work/cg-1.send.design/gallery-picker/README.md](../cg-1.send.design/gallery-picker/README.md) · [work/cg-1.send.design/quote-choice/README.md](../cg-1.send.design/quote-choice/README.md) · [work/cg-1.send.design/quote-layout/README.md](../cg-1.send.design/quote-layout/README.md) · [work/cg-1.send.design/reading-formats/README.md](../cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../cl-2.send.conductor/something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../cl-2.send.conductor/something-to-read/sentences.md) · and 10 more
<!-- /nav -->

Base: send-242-join at 0f9ee0e0d. Patch: wifi-for-a-guest.patch (source only, no www/). `git apply --check` passes on a clean worktree of that commit.

## What changed, and where

- website/data/use-cases.json: the old stub `wifi` (a card that led to /secret/share/) is now the case `wifi-for-a-guest` with a page. It has the same fields as send-a-password: product `secret`, and a new field `field` = "The Wi-Fi password". The page sits after send-a-password in the "next" chain: send-a-password -> wifi-for-a-guest -> for-one-person. The card text changed, because days are decided on this page: "It goes as a picture. They open it on their phone with the words that you tell them, and copy the password."
- tools/use-cases/pages.mjs: PRODUCTS.secret.html now takes `(g, id)`. It uses `g.field` (default "The password") and `text=${id}`, so send-a-password comes out the same as before.
- tools/use-cases/draw.mjs: the three step drawings for the page are a Wi-Fi sign with a note "Harbour-Guest / Seagull-Tea-7", the existing picture-and-words drawing, and a phone with the password and a Copy button. There is a small `wifi()` helper. SMALL `wifi` is renamed `wifi-for-a-guest`, and it now uses step 1.
- website/pages/use-cases/*: written by `node tools/use-cases/pages.mjs`. This adds the new page and changes the index, and send-a-password's "What next?". The other pages differ only in generated SVG clip ids, because the drawing counter moved.
- website/data/guides/wifi-for-a-guest.md: the agent text version for `text=wifi-for-a-guest`. It follows the send-a-password guide.
- Lists, added the way send-a-password is listed: tools/check.py (pages that need a policy), tools/sitekit.py QUIET (closed pages), tests/test_policy.mjs (ALL, the allowed map, the own-picture list), tests/test_obs.mjs (closed list and CLOSED), tests/test_home.mjs ROUTES, tests/test_cases.mjs (the one-source list for part `secret`, and the first-screen list with `#secret`).
- Portuguese (test_lang required it): website/lang/pages.json gets the new page in `pages` (it loads use-password and use-wifi) and in `whole`. There is a new website/lang/pt/use-wifi.json (26 sentences). In use-every.json, "Give a guest the Wi-Fi password" and "Seagull-Tea-7" moved there from use-list.json, and "Harbour-Guest" and the new card text were added. use-list.json loses the two sentences that are no longer used. One question became "Who can read the password?", not "Who can open it?". The old wording lives in send-box.json, which this page does not load.

What the page claims was checked against the product: the passphrase switch is on by default; the limit is 240 bytes; our page opens it for 7 days (days are decided and hidden); a camera does not open it ("All of them open on this page, and not with a camera"); the guest sees a passphrase box, then the text with Copy. The chat message is the one the product writes.

## Tests (SEND_API=/home/user/SGit-AI__Website__Send__API), last run after the final change

- `python3 tools/build.py`: built 124 pages into www/
- `python3 tools/good.py --self-test && python3 tools/good.py . --limits tools/limits.json`: exit 0, every line ok
- `node tests/test_lang.mjs`: tests 28, pass 28, fail 0
- `node --test tests/test_cases.mjs`: tests 20, pass 20, fail 0, skipped 0
- `node --test tests/test_home.mjs`: tests 82, pass 82, fail 0, skipped 0
- `python3 tools/check.py` (the gate): PASSED (0 failure(s), 36 advisory). None of the advisories is about this page.
- `node --test tests/test_policy.mjs`: tests 32, pass 32. `node --test tests/test_obs.mjs`: tests 26, pass 25, skipped 1 (already skipped, not mine). Both ran before the last drawing change (a wider phone in step 3), which touches neither.

## Not checked

- AXE was not set, so no axe accessibility run. tools/check.sh and the deploy's HTML validity and link-preview checks were not run on their own (check.py passed).
- test_secret, test_pictures, test_badges, test_speed and the other suites were not run. Their lists name only a few pages, and I did not add the new page to them.
- The Portuguese is my own. Nobody who speaks it has read it.
- Screenshots: wifi-for-a-guest-390.jpg and wifi-for-a-guest-1280.jpg were taken out on 29 Dec 2026, because each showed the made-up passphrase that the page suggested, readable. A secret, a passphrase or backup words is never shown in a frame meant for others; a filled bar goes over it before the shot is taken.
