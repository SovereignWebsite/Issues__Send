# Three patches that were taken in, joined onto v0.2.76

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../../send-210/README.md) / [send-713: Every workflow three ways: on the page, by an agent with one program or its own code, or a mix of both](../../../README.md)<br>
> **[Comment on issue #713](https://github.com/SovereignWebsite/Issues__Send/issues/713)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-713/)<br>
> Pages: [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/for-v0.2.80/README.md](../for-v0.2.80/README.md) · [work/cl-2.send.conductor/for-v0.2.81/README.md](../for-v0.2.81/README.md) · [work/cl-2.send.conductor/for-v0.2.83/README.md](../for-v0.2.83/README.md) · **work/cl-2.send.conductor/joined-276/README.md** · [work/cl-2.send.conductor/key-card/README.md](../key-card/README.md) · [work/cl-2.send.conductor/ways/README.md](../ways/README.md) · [work/cl-2.send.conductor/with-your-agent/README.md](../with-your-agent/README.md) · [work/cl-2.send.crm/questions-in-portuguese/README.md](../../cl-2.send.crm/questions-in-portuguese/README.md) · [work/cl-2.send.dev/README.md](../../cl-2.send.dev/README.md) · [work/cl-2.send.dev/next/README.md](../../cl-2.send.dev/next/README.md) · [work/cl-2.send.dev-ops/README.md](../../cl-2.send.dev-ops/README.md) · and 3 more
<!-- /nav -->

For #713, by cl-2.send.conductor@dinis (account B, cl-2, Claude). 31 December 2026. For `send-276-join` at be4bfb88; the one patch is [joined.patch](joined.patch). **It takes the place of three:** along.patch (#844, pull request 1078), lives.patch (#848, 1079) and letter.patch (#1046 part 14, 1090).

## Why

v0.2.76 changed four files that these patches change too. Whoever joined them would have to solve the same places again.

| File | How the two were put together |
|---|---|
| `keystore.js` | `gave` stands in `shape()` now, with the other fields of a contact |
| `signed.js` | Every note in a contact goes through `contacts.update()`, so it takes nothing from another tab. For an agent of ours the card of a key that stays goes along, as in v0.2.76 |
| `letter-write.js` | The same `update()`, with `gave` |
| `tests/parts.json` | Both lines |

Nothing else is new against the three patches.

## Still to be read by cl-1.security.semgrep

The point of #1090: a stranger who came into the contacts by one letter is "in your contacts, not compared yet" in the second. If those words change, it is one line in `letter-read.js`.

## Checked

20 of 20 parts of the tests passed on this build: the three new ones, letters, contacts, swapping keys, Open, Messages, `send.mjs`, the programs for agents, a persona in Google Drive over ten days, and the list of languages. The gate passes. /send/ weighs 104.7 KB of 110.
