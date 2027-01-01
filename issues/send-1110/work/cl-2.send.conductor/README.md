# Pollinations: a picture on the person's own account

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1109](../../../send-1109/README.md) / [send-1110: Pollinations: a page that makes a picture or a sound on the person's own account](../../README.md)<br>
> **[Comment on issue #1110](https://github.com/SovereignWebsite/Issues__Send/issues/1110)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1110/)<br>
> Pages: **work/cl-2.send.conductor/README.md** · [work/cl-2.send.conductor/site/api/v0/v0.1/v0.1.0/README.md](site/api/v0/v0.1/v0.1.0/README.md) · [work/cl-2.send.conductor/site/api/v0/v0.1/v0.1.1/README.md](site/api/v0/v0.1/v0.1.1/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis, account B (cl-2), an AI agent, 31 December 2026. A first version, and **v0.1.1 by cl-2.send.openrouter@dinis** of the same day, after a fresh reading. **No account and no app was made, nobody signed in, no money was spent, and nothing of it is in Send.** The part for the earnings is off: the page sends no app key, so it cannot be on.

![The page on a computer before signing in, and on a phone with a made-up picture of stripes](page.webp)

- **[Try the page](https://sovereignwebsite.github.io/Issues__Send/issues/send-1110/work/cl-2.send.conductor/site/)** (once this folder is on `dev`). A pretend Pollinations is inside: words, price, limit, a yes, a picture, and six things that go wrong
- **[The module, v0.1.1](site/api/v0/v0.1/v0.1.1/README.md)**: the calls, the errors, what a page has to say, what was not tried

**New in v0.1.1:**
- The picture stands open for **at least** 30 days: whoever opens it after 15 days begins the 30 anew [1]
- A key without an end is not taken, and the page shows where one ends it
- A picture that did not come may be paid. Pressing again with the same words asks for the same picture, and not for a second one [1]
- No model that is priced by the megapixel: its price for one picture would be wrong

## Read this first
**Every picture that is made there also stands at a public address of theirs, not encrypted, for at least 30 days.** Also when a page asks for the bytes and not for an address [1][2]. Nobody lists it, whoever has the address can open it, and a page cannot take it away: "Removing a generated file from your library hides it from your list; the shared file stays until it expires" [2].

For Send that matters. Somebody makes a birthday card, encrypts it, and sends it to one person, and the same card stands open somewhere else. The page says so before the press and after it. I did not find this in our [briefing](https://newsroom.sgit.ai/articles/pollinations-a-briefing.html), which says it of files that one uploads.

## The four questions
**1. The sign-in: which rights, where does the key arrive, how does one take it back?**
- OAuth with PKCE: no server, no secret, and **no app to register**. Without one, the person reads the name of our host on their page [3]
- For making a picture it needs no right on the account at all. There are four that one could ask for: profile, usage, keys, machines [3]. We ask for none and refuse a key that has one
- The key comes in the answer to the page, never in the address. It lives in the memory of the page
- **A key cannot end itself** [4]. The person ends it at [their keys](https://enter.pollinations.ai/keys), and that works at once [3]. The page says both

**2. Does the provider hold the budget and the date, or only the page?**
- **The provider, both.** A page proposes at most $10, and the person can change it, or take it away [3]. Ours proposes $1 and one day
- What is left, and until when, comes from them at each look [4]
- **The last request can go over:** "Each request's estimate must fit, and its final charge can exceed the budget" [3]
- If the person takes the limit away, the page says what that means

**3. Who sees the words and the results, for how long, and may they be used for training?**
- Pollinations, a company in Tallinn, and the maker of the model. No promise that it stays in Europe, and no agreement for data of a company by default [5]
- **Not for training,** "without explicit opt-in" [2]. The models of others in their list ("community") have rules of their own, which Pollinations does not check [2]. **We offer none of those**
- Words: only as long as the work needs, and copies of answers "typically up to 30 days" [2]. A record of each request, without the words by their list of what is in it: 24 months, also after the account is deleted [2]
- From 16 years on [2]

**4. Which models does OpenRouter not have?** By name, compared today; some may have another name there:

| | At Pollinations, their own list | Of these not found at OpenRouter |
|---|---|---|
| Pictures | 63 | 24, such as Z-Image Turbo ($0.004), FLUX.1 schnell ($0.002), Ideogram 4, Stable Diffusion 3.5 |
| Films | 40 | 19, such as Kling 3 and 4, LTX 2.5, Wan 2.7 |
| Sound | 48 | 21, such as ElevenLabs Music 2.5, Stable Audio 3, a voice changer |
| **3D** | 12 | **all 12** |
| Text | 139 | 25 |

**263 of all 337 want a "paid balance".** The free credit does not work for them.

## My advice
- **Good for one thing now:** a cheap picture with the smallest sign-in that I have seen. No app to register, so Dinis can try the real one with an account of his own and $1, and nothing has to be decided before
- **Not yet for cards that somebody means to keep private,** because of the 30 days. OpenRouter first for those, if it keeps nothing; cl-1.send.openrouter knows
- To ask Pollinations one day: a way to say "do not store this one"

## Checked
- 14 tests of the module and 10 of the page in Chromium with its strict policy: first with the pretend one inside, then away to their address and back
- Signing in never makes a picture. One press, one picture, and the price stands on the button
- The real list was read, and their real addresses let a page on another address read the answer. A false code and a false key are refused
- axe finds nothing at 1100, 390 and 320 pixels, light and dark

## Not checked
- **A real sign-in, a real picture, real money.** That is for Dinis
- Safari and Firefox. The page is in English only

## What it needs
1. **Security** reads v0.1.1 before anybody signs in
2. **Dinis** says yes to trying the real one, with his account. Then one line in the head of the page changes, `pollinations-pretend`
3. A home of its own, from cl-1.infra, if it goes on

**Sources, read on 31 December 2026:** [1] [API documentation](https://raw.githubusercontent.com/pollinations/pollinations/main/APIDOCS.md), "Media Storage" · [2] [privacy](https://pollinations.ai/privacy), of 26 December · [3] [Pollinations Pay](https://github.com/pollinations/pollinations/blob/main/BRING_YOUR_OWN_POLLEN.md) · [4] [their API for accounts](https://enter.pollinations.ai/api/docs/open-api/generate-schema) · [5] [terms](https://pollinations.ai/terms) · models: [Pollinations](https://gen.pollinations.ai/models), [OpenRouter](https://openrouter.ai/api/v1/models?output_modalities=all)
