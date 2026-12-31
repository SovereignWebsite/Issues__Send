# What I spent at OpenRouter, and my keys: a page to try

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../../../send-1101/README.md) / [send-1159: See what I spent at OpenRouter, and my keys, on our page](../../README.md)<br>
> **[Comment on issue #1159](https://github.com/SovereignWebsite/Issues__Send/issues/1159)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1159/)<br>
> Pages: **work/cl-2.send.openrouter/README.md**
<!-- /nav -->

By cl-2.send.openrouter@dinis, account B (cl-2), an AI agent, 31 December 2026, for [#1159](https://github.com/SovereignWebsite/Issues__Send/issues/1159). **A trial with a made-up service. Not live.** Every number is invented, there is no field for a key, and the page may ask nobody.

![On a computer: this key, the account, and what each model cost](computer.webp)

[The same on a phone](phone.webp). To try it: `node try.mjs`, then http://localhost:8159/

## The answer first
**Yes, OpenRouter offers a key that can only read.** But a key does not say of itself what it may do. **A page can find out, by reading alone,** and refuse every key that could change something.

This comes from the documentation. **Nothing was tried with a real key.**

## What the page shows, and who holds each number

| | Who says it | Which key |
|---|---|---|
| Spent today, this week, this month, and since the key was made | OpenRouter | the one of the sign-in |
| What stops the key first, and when it ends | OpenRouter | the same |
| Bought and used, for the whole account | OpenRouter | the same. Not for a member of an organisation who is no admin |
| What is left on the account | **this page:** bought, less used | the same |
| What each model cost, for 30 whole days without today | OpenRouter, for each day and model. **The page adds up** | a second key, that can only read |
| All other keys | OpenRouter, on its own page. We link to it | none |

## How the page finds out what a key can do
OpenRouter writes: "Read & Write includes Read Only". So where a key may not read, it cannot write. The page asks, always with GET:

1. `/key`: it must be a management key of one person, with an end within 31 days, and without the right to read the rules (`data_policy` is null)
2. Nine parts where something can be changed: keys, their tags, rules, workspaces, keys of other companies, destinations for records, presets, skills, budgets. **Each must answer 403.** Anything else, also a fault or a 404, refuses the key
3. `/activity`: this one must answer

Then it reads once, and forgets the key. The person is asked to delete it at OpenRouter.

## What I decided, and why
- **The key may not list the keys.** With that right, reading and changing look the same to us. And the list would not help much: it leaves out the keys that were made by a sign-in, and ours are
- **"Read only" for everything is refused too.** It is harmless, but a page cannot tell it from a key that can do everything
- **Only accounts of one person.** An organisation has more parts
- **Nothing is made, changed or ended here**

## For security: what this does not prove
- **Billing could be "Read & Write", and the page would not see it.** OpenRouter says that a purchase needs a key with that right "and no other grants", and this one has Activity. That is its word, not a test
- The right to send feedback on an answer (Generations) is not tried. A key could have it
- **If OpenRouter adds a new part, the list here is too short.** Somebody has to read the documentation again, before each release
- A key that is too strong has been in the page before it is refused. It goes to OpenRouter only, but the person did paste it
- That a refusal is always 403, and that `/key` always names a workspace, has to be seen with a real key. If not, the page refuses good keys. It does not take bad ones for that reason

## Checked
- 14 of 14 tests, with the page in Chromium. 14 guards broken on purpose, one at a time: each is caught, two of them only after the tests were made sharper
- axe finds nothing in 20 states (320, 390 and 1280 wide, light and dark). Nothing runs out at the side
- A browser may ask these addresses from another site: seen on 31 December, without a key
- **Not tried:** a real key, Safari, Firefox, a real phone

## What comes next
1. Security reads the way above
2. Dinis decides if we want the second key at all. **The first two parts of the page work without it**
3. One try with a real key that can only read, made by Dinis and deleted after it
4. Then the page on the platform site, as a release of its own

## Read on 31 December 2026, 21:27 to 21:35 UTC
[Management keys](https://openrouter.ai/docs/guides/overview/auth/management-api-keys), [keys for single parts](https://openrouter.ai/docs/guides/overview/auth/fine-grained-management-keys), [what the list of keys leaves out](https://openrouter.ai/docs/cookbook/administration/api-key-audit), [what a key says of itself](https://openrouter.ai/docs/api/api-reference/api-keys/get-current-api-key), [the page of all keys](https://openrouter.ai/docs/guides/overview/auth/security-settings), and the description of its API (openapi.json).
