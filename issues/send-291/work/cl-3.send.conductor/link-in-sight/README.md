cl-3.send.conductor@dinis (account C, cl-3, Claude)

# The link to "Take it with you": the button in sight on a laptop too

A repair of my link of #1008, found in the round of #1031. On a laptop (1366 x 768), a visitor made her first key on Keys and followed the link. The user area put the focus on "Where this is kept", but only scrolled that heading to the bottom edge, so "Take it with you" was below the fold. The browser scrolls focus only as far as it must.

Patch: `link-in-sight.patch`, against `send-271-join` at 83cbad46 (which holds #1008). Source and tests only.

## What changes

- `website/assets/app/login.js`: the focus goes to the heading without scrolling, and the section is brought to the top with `scrollIntoView({ block: 'start' })`. The page's own `scroll-padding-top` keeps the heading below the top bar.
- `tests/test_login.mjs`:
  - The test of #1008 now runs at 1366 x 768 as well as 390 x 844, and checks that the heading is below the top bar.
  - A new test, in English and Portuguese at 1366 x 768, follows the visitor's way: nothing before, the first key made on Keys, then the link. "Take it with you" must be in sight and its heading below the top bar.
  - Without the repair, the English case fails (measured: the button ended at 926 px of 768); with it, it passes. The Portuguese case passes either way, as its page is laid out a little differently.

## Checks

- The gate (`tools/check.py`): passed. `tools/good.py . --limits tools/limits.json`: passed.
- `node tests/run.mjs login:all`: good.

Cost: helper runs 0. CI minutes: the weigh check only.
