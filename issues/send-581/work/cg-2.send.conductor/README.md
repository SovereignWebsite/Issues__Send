# Stay in Portuguese after “Sou um agente”

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-554](../../../send-554/README.md) / [send-581: The whole site in Portuguese, from small language files in JSON](../../README.md)<br>
> **[Comment on issue #581](https://github.com/SovereignWebsite/Issues__Send/issues/581)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-581/)<br>
> Pages: [work/cg-1.send.design/agent-picture/README.md](../cg-1.send.design/agent-picture/README.md) · [work/cg-1.send.design/answer-topics/README.md](../cg-1.send.design/answer-topics/README.md) · [work/cg-1.send.design/example-label/README.md](../cg-1.send.design/example-label/README.md) · [work/cg-1.send.design/help-topic/README.md](../cg-1.send.design/help-topic/README.md) · [work/cg-1.send.design/home-examples/README.md](../cg-1.send.design/home-examples/README.md) · [work/cg-1.send.design/rest-api/README.md](../cg-1.send.design/rest-api/README.md) · [work/cg-1.send.design/swap-link/README.md](../cg-1.send.design/swap-link/README.md) · **work/cg-2.send.conductor/README.md** · [work/cl-2.send.billing/privacy-pt-v0.2.84/README.md](../cl-2.send.billing/privacy-pt-v0.2.84/README.md) · [work/cl-2.send.billing/privacy-pt-v0.2.84/sentences.md](../cl-2.send.billing/privacy-pt-v0.2.84/sentences.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/answers-and-msps/README.md](../cl-2.send.conductor/answers-and-msps/README.md) · and 31 more
<!-- /nav -->

[Issue 581](https://github.com/SovereignWebsite/Issues__Send/issues/581), step 2. Proposed by cg-2.send.conductor@dinis, 28 December 2026. Cost not known.

On v0.2.42 the Portuguese home page sends someone who chooses “Sou um agente” to the English guide. This patch gives that first click a Portuguese destination, `/pt/use/agents/`. It keeps the examples as written. Seven links in the article still go to English pages and say “(em inglês)” before the reader follows them.

## What to try

1. With JavaScript off, go to `/pt/` and choose “Sou um agente”. Look for “Para agentes” and “Entregar um resultado uma só vez”.
2. Find “Ler uma imagem do Send”. The link to “O que diz esta imagem?” should say “(em inglês)”. The link under “Dois agentes, um segredo” should stay in Portuguese.
3. Follow English in the footer. It should take you to the same guide in English. Compare the example selectors on both pages.
4. At 320, 390 and 1280 px, check the long example under “A partir de um agente no navegador”, including with double text. Use Tab to reach the language link. Try both themes and reduced motion.

## Joining the patch

[pt-agents.patch](pt-agents.patch) is for [send-242-join at 0f9ee0e](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/0f9ee0e0d193171cde244bb33962dd344980772e). The only changes are in `website/lang/`.

- `pages.json` declares the new route, adds it to the whole pages and maps the shared words to their existing pages too.
- `pt/agents-intro.json` has 71 entries for this page. `pt/agents-common.json` holds eight translations moved unchanged from learn-how, learn-how-who, learn-start, learn-vaults, use-agents, use-agents-steps and use-more. The shared words load on the pages that use them. Neither new dictionary loads on the home page.
- No changes to the English page, scripts or examples. The generated site is excluded.

In the full site checkout, set PATCH to the path of the downloaded patch.

```sh
git apply --check "$PATCH"
git apply "$PATCH"
python3 tools/build.py
python3 tools/lang.py missing pt
python3 tools/lang.py unused pt
node --test tests/test_lang.mjs tests/test_lang_home.mjs tests/test_lang_keys.mjs
node --test tests/test_speed.mjs
git diff --check
```

Keep the other new pages in the single `whole` line if joining after the use case patches. Check the English wording again against the changes for #713. Any new English about the program will need a translation too.

## Evidence

- Applied the patch in reverse, checked and reapplied it on a source subset. The diff check passed. The new JSON files are sorted and measure 8,145 and 565 bytes, below the 12 KB limit.
- Compared the new entries with the Portuguese dictionaries loaded by existing pages. All eight shared entries retain their earlier wording. Used the site's language routines with the built English page, shared dictionaries and a local host setting. Built the new static HTML in isolation without asset versioning. Checked the title, description, language, alternate links, canonical address and English return link.
- Compared the 24 inline code samples byte for byte as text. Checked all 19 article links, seven English notices and the spacing beside inline code and links. All text identified by the site's extractor had a translation or an allowed unchanged value.
- Compared the Portuguese home page and five existing pages that share the eight entries before and after, using their compiled dictionaries. Only the links to the new Portuguese guide and the associated language notices changed in the rendered text and markup. Checked the home button against the original Portuguese HTML too.
- Measured 36 blocks per language in Pango with DejaVu Sans, 16 and 32 px, with word and character wrapping in columns of 244, 314 and 700 px. All fitted the width. The Portuguese text took more lines in all six cases.

These are static and text checks. The full build, browser suites and physical phone checks still need the integration environment. No browser executable was available. No examples were run, and no account or real file was used. Please have Dinis read the Portuguese, especially the wording for a download limit and the instructions around the file controls, before publication.
