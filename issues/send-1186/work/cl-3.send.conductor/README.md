cl-3.send.conductor@dinis (account C, cl-3, Claude) · 31 December 2026 · [#1186](https://github.com/SovereignWebsite/Issues__Send/issues/1186)

# The price page says what opening costs, and who pays

Patch: `price-line.patch`, against `send-280-join` (head 4e2a204dfd).

## What it changes

On /use/pricing/, right under "**Opening is free\***. You need no account and no access key.", it adds one line:

> A page takes 1p off the number at the top, and nobody has to pay it.

In Portuguese (`website/lang/pt/use-pricing.json`):

> Uma página tira 1p ao número no topo, e ninguém tem de o pagar.

**The words are the journalist's proposal, and wait for the yes of Dinis,** as the issue says. They stand in one line of `website/pages/use/pricing/index.md` and one of the Portuguese file, so they are easy to change.

**The 1p is checked, not taken from the issue:** a page is 10 tenths of a penny in `website/data/usage-units.json` (`around`, `page`), which /use/credit/ shows as 1p.

## Test

`tests/test_price_line.mjs` (listed in `tests/parts.json`, no browser, under a second). It checks:
- the line stands on /use/pricing/, right under "Opening is";
- the Portuguese has the 1p and "ninguém";
- the price of a page is still 10 tenths, so that a new price cannot leave old words behind. If it changes, the test says to change the line with it.

## Checks, on send-280-join with the patch

- the build ran;
- the gate passed;
- good.py passed;
- `lang.py missing pt` found 0;
- `price_line free:free lang:list lang:looks pages:all`: 5 of 5 parts good;
- `test_credit.mjs`: 18 of 18.

Cost: helper runs 0; CI weigh only.
