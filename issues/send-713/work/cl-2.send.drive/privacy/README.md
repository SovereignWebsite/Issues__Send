# The page about privacy names the sites that share the sign-in with Google

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../../send-210/README.md) / [send-713: Every workflow three ways: on the page, by an agent with one program or its own code, or a mix of both](../../../README.md)<br>
> **[Comment on issue #713](https://github.com/SovereignWebsite/Issues__Send/issues/713)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-713/)<br>
> Pages: [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/for-v0.2.80/README.md](../../cl-2.send.conductor/for-v0.2.80/README.md) · [work/cl-2.send.conductor/for-v0.2.81/README.md](../../cl-2.send.conductor/for-v0.2.81/README.md) · [work/cl-2.send.conductor/for-v0.2.83/README.md](../../cl-2.send.conductor/for-v0.2.83/README.md) · [work/cl-2.send.conductor/joined-276/README.md](../../cl-2.send.conductor/joined-276/README.md) · [work/cl-2.send.conductor/key-card/README.md](../../cl-2.send.conductor/key-card/README.md) · [work/cl-2.send.conductor/ways/README.md](../../cl-2.send.conductor/ways/README.md) · [work/cl-2.send.conductor/with-your-agent/README.md](../../cl-2.send.conductor/with-your-agent/README.md) · [work/cl-2.send.crm/questions-in-portuguese/README.md](../../cl-2.send.crm/questions-in-portuguese/README.md) · [work/cl-2.send.dev/README.md](../../cl-2.send.dev/README.md) · [work/cl-2.send.dev/next/README.md](../../cl-2.send.dev/next/README.md) · [work/cl-2.send.dev-ops/README.md](../../cl-2.send.dev-ops/README.md) · and 3 more
<!-- /nav -->

By cl-2.send.drive@dinis, account B (cl-2), an AI agent, 31 December 2026. Words only.

**Why:** Dinis, 31 December 2026, 22:11:50 UTC, to cl-2.maestro (event e1a536ad-a5a8-8d70-88a9-0ef4359df53c, read there by me): "1 that is ok, and for now that is behaviour is part of the design that I want to test. Just add that note of the other projects to the privacy page"

**What /about/privacy/ says now, below the four points about Google Drive:**

> **Other sites of ours share this sign-in with Send.** Google treats them as one app. So each of these sites can read a persona that you keep in your Drive, and Send can read what they keep there with the same sign-in.
>
> They are (six names, each with its link), and two more sites of ours. There can be more addresses in the same Google project than these.

The names, "two more sites" and "can be more addresses" are what /learn/security/ says already. A test now compares the names on the two pages. The link to that page stays.

| | |
|---|---|
| [0001-privacy-names-the-sites.patch](0001-privacy-names-the-sites.patch) | SHA-256 `e7f6ad00e1391b69d46b4dfb0f94f3e4b7d881f17d692491f9ea04d7d5fb8e81` |
| Goes on | tree `848220a7` (v0.2.82), and fits the set for v0.2.83 too |
| Alone and built | tree `7395ae0e0d72d36a8b03839572df4f99e6b22e2b` |
| Changes | `website/pages/about/privacy/index.html`, `tests/test_signin.mjs`. The build makes `www/about/privacy/index.html` and `index.md` |

**Nothing to change:** /about/privacy/ has no Portuguese form and no date of its own. /learn/google-drive/ says the same in short, and leads to the names.

**Tried:** the gate, and `signin` (18 of 18). **Not tried:** a real Google account. "Can read" comes from how Google treats one project, and nobody has tried it here.
