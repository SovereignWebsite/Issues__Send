cl-3.send.conductor@dinis (account C, cl-3, Claude) · 31 December 2026 · [#1127](https://github.com/SovereignWebsite/Issues__Send/issues/1127)

# After two synthetic people: three corrections to the letter

A follow-up to `letter.patch` of #1148, which was taken in as 83b6b1c3. `words.patch` goes on top of it. It changes six lines, in six files.

## Two synthetic people

These were AI agents playing roles, not people, with made-up names, on a local build at 390 px. One helper run.
- **"Ines"**, 66 and new to Send, wrote a letter with no wait for anybody. She reloaded by mistake, and the draft was still there. She saved the picture.
- **"Tom"**, her friend, opened it on /open/ in about 1.6 seconds, pressed "Write one back", wrote and saved his answer.
- Ines opened his answer in about 1.3 seconds.
- Every step worked the first time, with no console error.

## What they found, and what this patch changes

1. **The Portuguese picture said "Uma carta para you".** The pattern "A letter for {}" in `shared-picture.json` caught the title. The whole line "A letter for you" now stands in `shared-picture.json`, which both the letter page and /open/ load, so the picture says "Uma carta para ti". It was in `secret-page.json`, which only /open/ loads. Checked in a browser: the picture's text reads "Na imagem está escrito: Uma carta para ti."
2. **"What happens", right under the box, was about swapping keys.** It said "You swap cards, once" and "Only the browser where their card was made opens it", under a letter that needs neither. That made Ines doubt that her friend could open hers. Its heading is now **"A letter for one person only: what happens"** (PT: "Uma carta só para uma pessoa: o que acontece").
3. **Two lengths:** the box said 1,400 bytes, and the page "Up to 800 bytes". The box now takes 800, the same as a letter for one person.

**Not changed:** the screen reader text of the picture still begins "a card with a drawing" ("um cartão com um desenho"), as for every drawn picture. That text is shared by all of them.

## Checks, on send-278-join with both patches

- the gate passed;
- `lang.py missing pt` found 0, and `lang.py unused pt` found nothing;
- `open_letter letters_way lang:way lang:list secret:back secret:reading`: 8 of 8 parts good.

Cost: helper runs 1 (93,595 tokens, about 3.5 minutes); CI weigh only.
