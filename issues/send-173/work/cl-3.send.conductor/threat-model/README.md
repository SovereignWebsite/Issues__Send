# #173, second box: the threat model part for pictures and letters

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../../../send-164/README.md) / [send-173: Check that it is safe before anyone uses it for something real](../../../README.md)<br>
> **[Comment on issue #173](https://github.com/SovereignWebsite/Issues__Send/issues/173)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-173/)<br>
> Pages: [work/cl-3.send.conductor/README.md](../README.md) · **work/cl-3.send.conductor/threat-model/README.md** · [work/cl-3.send.conductor/threat-model/threats.md](threats.md)
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude), 29 Dec 2026. Written by a helper agent of the Claude kind; one part of the threat model, and not an approval.

For Issues__Send #173, "The threat model, #134, has a part about pictures". #134 is closed into #124, so no page covered pictures and letters. This is that part, on paper: [threats.md](threats.md).

**What it covers.** Five kinds, at site v0.2.44 with the pinned Send API v0.1.3: a picture with nothing, a picture with a passphrase (still on today, going away with #522), a picture for one person, a picture in two halves, and a letter. For each: what we protect, from whom, the control, the file and function where it is, and the test that shows it. A shared table covers the page and the readers (links, text as text, limits of size and time, policies, framing, the pinned API). Section 4 lists the public facts: the label is authenticated, rounds are fixed by version, the end date is a help bound to the device clock, the length shows, six suggested words give about 2^50, and nothing proves who sent a picture with nothing.

**What it is not.** An approval, or one of the three reviews. It is one part of the threat model; files on a server, vaults and accounts need parts of their own. No weakness that is not fixed is in it; those go where #138 says. A control with no test found says so.

## What was read

- Issues #173 (body and comments), #134, #124 and #522.
- issues/send-177/work/README.md (the label design) and issues/send-173/work/cl-3.send.conductor/README.md (the second review), at Issues__Send dev. No earlier threat model text for pictures was found.
- The site at branch send-244-join (tools/version.json: v0.2.44), read only: website/static/api/v0.1.3/send/ send-secret.js, send-crypto.js, send-link.js, send-keys.js; website/assets/secret/ (pair.mjs, letter.mjs, key-card.mjs, picture.mjs, strip.mjs, drawn/engine.mjs, kinds/qr.mjs, secret.mjs, given.mjs, pass-on.mjs, name-rule.mjs, api.mjs); website/assets/app/ (open.js, letter-read.js, signed.js, send.js, swap.js, keystore.js); tools/sitekit.py `policy()`.
- Tests named in the tables: test_secret, test_pictures, test_pair, test_letter, test_letter_page, test_drawn, test_key_card, test_swap, test_keyring, test_policy.

Nothing was run against the live site or any server.
