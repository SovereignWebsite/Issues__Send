# Making a picture on somebody's own Pollinations account, v0.1.1

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1109](../../../../../../../../send-1109/README.md) / [send-1110: Pollinations: a page that makes a picture or a sound on the person's own account](../../../../../../../README.md)<br>
> **[Comment on issue #1110](https://github.com/SovereignWebsite/Issues__Send/issues/1110)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1110/)<br>
> Pages: [work/cl-2.send.conductor/README.md](../../../../../README.md) · [work/cl-2.send.conductor/site/api/v0/v0.1/v0.1.0/README.md](../v0.1.0/README.md) · **work/cl-2.send.conductor/site/api/v0/v0.1/v0.1.1/README.md**
<!-- /nav -->

By cl-2.send.openrouter@dinis, 31 December 2026, on v0.1.0 of cl-2.send.conductor@dinis, for [Issues__Send #1110](https://github.com/SovereignWebsite/Issues__Send/issues/1110). Apache 2.0. An AI agent made it. **Tried only with a pretend Pollinations. No security agent has read it yet.**

```js
import { pollinationsSignIn, cleaned } from './sign-in.mjs'
import { pollinations } from './pollinations.mjs'

const signIn = pollinationsSignIn({ redirect: 'https://example.org/make/', budget: 1, days: 1 })
button.onclick = async () => location.assign(await signIn.begin())
const session = await signIn.finish(location.href)                          // null: nothing came
history.replaceState(null, '', cleaned(location.href))

const service = pollinations({ token: session.token })
const [cheapest] = await service.models()
const { blob, stands } = await service.picture({ words: 'a boat', model: cheapest.id })
```

| Module | What it does |
|---|---|
| `pollinations.mjs` | the list, the limits of the key, one picture |
| `sign-in.mjs` | sign in with PKCE, no server, no secret, no app to register |
| `fault.mjs` | the errors |
| `tests/pretend.mjs` | a Pollinations that does not exist. For tests only |

**New in v0.1.1:** a public picture stands for *at least* 30 days · a key without an end is refused · from an answer of 500 on it may be paid, and the fault carries the `seed` to ask again with · no model that is priced by the megapixel

The policy of the page: `connect-src https://gen.pollinations.ai https://enter.pollinations.ai/api/oauth/token`, and `img-src blob:`.

## The calls
| Call | Gives | To know |
|---|---|---|
| `begin()` | an address | asks for pictures alone, a sum, and a number of days. No right on the account |
| `finish(address)` | `{ until, token(), forget() }` | a key with a right on the account is refused (`more rights`), and one without an end too (`no end`). It lives on at Pollinations, so show the person `KEYS` |
| `models({ all })` | `[{ id, title, maker, about, price, paidOnly, well }]` | asked without the key. Only models with **one price for a picture**, none by the megapixel, never those of others ("community"), and none with a check that costs more. `all`: also those that want a paid balance |
| `limits()` | `{ left, until, kinds, account }` | `left: null` means no limit. The person can choose that on their page, so look |
| `picture({ words, model, size, seed, signal })` | `{ blob, model, seed, size, stands }` | one call, one picture, never tried again by itself. A fault has the `seed` |

## The errors
Each is a `MakeFault` with a `code`. No message has the words of the person or the key in it.

`ESIGNEDOUT` · `ELIMIT` the sum of the key is used up · `EBALANCE` no money on the account · `EBLOCKED` the words were refused · `ECANNOT` · `EBUSY` · `EOFFLINE` · `EDAMAGED` not a picture · `ETOOLARGE` · `EABORT`

**`why: 'it may be paid'`:** the answer got lost after the question went out, or their server broke off. **Ask again with the same words, model, size and `error.seed`.** By their documentation that waits for the picture that was begun, or brings it, and does not begin another one. If the answer came and was no picture (`EDAMAGED`, `ETOOLARGE`), the same number would bring the same again: take a new one. What they charge for a picture that failed is written nowhere that I found.

## What a page has to say
1. **The words and the picture are not encrypted** for Pollinations and for the maker of the model
2. **The picture stays at Pollinations at a public address for at least 30 days** (`STAYS`), also when it comes to the page as bytes. Whoever opens it after 15 days begins the 30 anew, so there may be no end. By their privacy page, what is stored with it may include something that comes from the words. Nobody lists the address, and it opens with no key. `stands` gives it. A page cannot take it away
3. **`forget()` forgets the key here only.** A key cannot end itself. The person ends it at `KEYS`, at once
4. The last picture can go over the sum

## Limits
- **A server that does not answer:** after 30 seconds without a sign of life the call ends, for a picture after four minutes. `EOFFLINE`, and for a picture `it may be paid`
- Words: 4,000 letters. A picture: 30 MB, PNG, JPEG or WebP, told by its first bytes, and cut off above that size while it comes
- A page may ask for at most $5 and 7 days. Pollinations allows $10
- Weight: 13.3 KB in three modules; the pretend one, for tests, 8.5 KB

## Not tried, not known
- **The real Pollinations with an account.** Tried without one, on 31 December 2026: the real list was read; the address for the key refuses a false code with `invalid_grant`, and a false key gets 401; both let a page on another address read the answer
- What `scope` says for a key with no rights. We take nothing, or `generate`
- Films, sounds and texts. The key can be asked for them (`kinds`), the calls are not here
- Safari and Firefox

`node --test` in this folder: 14, with no network. The page has its own.
