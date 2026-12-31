# Portuguese repairs after the first-time visitor's report (Issues__Send #291)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/examples/README.md](../examples/README.md) · [work/cl-3.send.conductor/examples/report.md](../examples/report.md) · and 33 more
<!-- /nav -->

Base: origin/send-244-join at b863947c7 (v0.2.44). Patch: pt.patch (27,788 bytes, sources only, no www/ and no generated use-case pages; the use-case data did not change and `node tools/use-cases/pages.mjs` writes the same pages). Nothing was committed or pushed.

## How the site's Portuguese works (what the repair follows)

- The words are in website/lang/pt/*.json (English sentence to Portuguese), loaded per page as website/lang/pages.json says. tools/lang.py makes one module per page (assets/lang/pt/<page>.mjs) that calls `speak()` of assets/lang/say.mjs, which turns what the page shows, also later, into Portuguese.
- Pages listed in pages.json `whole` also get an address of their own (/pt/...). At build time, `page_in()` in tools/lang.py rewrites their static links: a link to a whole page goes to /pt/..., a link to a page that changes by itself (/open/, /secret/, /secret/share/) gets `?lang=pt`, and in `<main>` a link to an English-only page gets `hreflang="en"` and "(em inglês)" (#617).
- A bare link such as /keys/ goes to the Portuguese page only through assets/lang.js: by `?lang=`, by the choice stored in localStorage (stored only when a `?lang=` was in an address, and never on /secret/), or by the browser's language. So a fresh browser in English that arrives at /pt/keys/ from a link, and then presses a link that the code made (/contacts/), lands on the English page. That is the case repaired here.

## What changed, file by file

- website/assets/lang/say.mjs: a new `ours(short, links)` gives a path of ours as this language has it, with the same rule as link() in tools/lang.py. `say()` now also sets the href of each `<a>` with a path of ours, at load and for links that the code adds or changes later (the observer watches href too). Never a link inside what a sender wrote (THEIRS), and never one with hreflang, data-lang or data-other (the links to another language). On a page that changes by itself (/open/?lang=pt, /secret/) only the whole-page rule applies, because the language there came from the address or the browser and the next page reads it too; this also leaves the doors of /secret/ as they are. It sets `globalThis.sgPage` beside `sgWords`. The header comment says that href is changed only this way.
- tools/lang.py: `write()` passes `{ whole, pages }` from pages.json to each module's `speak()`. `page_in()` now puts "(em inglês)" after links to English-only pages in the footer as well as in `<main>`.
- website/assets/app/ui.js: `ourPage(path)`, the page in the language of this one, beside `forFriend()`.
- website/assets/app/who.js: the message that asks someone for their key uses `ourPage('/keys/')`, so on Portuguese pages it reads https://send.sgit.ai/pt/keys/. It is made again on the language event, as before.
- website/assets/app/mykey.js: the message that goes with a public key ("Then choose it on this page:") uses `ourPage()` for its address, at the moment it is made.
- website/assets/tools/hand-on.mjs: going on to /keys/ with a key backup uses `ourPage('/keys/')`.
- website/lang/pt/send-box.json: "How it goes" is now "Como enviar"; new "Type or paste a password": "Escreve ou cola uma palavra-passe"; new "a new vault": "um cofre novo".
- website/lang/pt/send-ways.json: "Copia-a do chat e cola-a aqui".
- website/lang/pt/keys-mine.json: "Já te deram a chave deles?" and "Junta-a aos teus contactos".
- tests/test_lang_links.mjs: new test, the footer of every Portuguese page marks each link to an English-only page and no other.
- tests/test_lang.mjs: two new tests. 'list' part: the two English sentences are in the list, and the four faulty phrases ("Como vai", "Copia-a no chat", "deram a deles", "Junta-os aos") are not. 'way' part: in a browser set to English, the key request on /pt/use-cases/for-one-person/ links to /pt/keys/ and not /keys/; the secret box's placeholder is the Portuguese one; the vault menu's "a new vault" is Portuguese on /pt/send/; on /pt/keys/ the link that the code makes after a key ("Junta-a aos teus contactos") goes to /pt/contacts/; on /open/?lang=pt "Enviar-lhe uma coisa de volta" goes to /pt/send/ and no link of ours to /send/, /keys/, /contacts/ or /settings/ is left; and in English the contacts link is still /contacts/.

Links now fixed by the say.mjs change, besides the key request: "Pô-la nas Definições" (/settings/), "Junta-a aos teus contactos" (/contacts/), "Envia um tu também" and "Enviar-lhe uma coisa de volta" (/send/), "Abrir" /"Enviar" and the other app links that the code makes on Portuguese pages (badges on /pt/keys/, /pt/sent/, /pt/vaults/, access-key messages), and the static links of /open/ and /secret/ in Portuguese to whole pages.

## Each new assertion failed before and passes after

Run against a build of the original sources with the new tests (sources stashed, tests kept), then against the repaired build:

- test_lang_links, footer test: before `not ok 3`, after `ok 3`.
- test_lang, 'list' test: before `not ok` ('"Type or paste a password" stands in English...'), after `ok`.
- test_lang, 'way' test: before `not ok` (message read "...abre http://127.0.0.1:.../keys/ e faz lá a tua chave..."), after `ok`.
- Each value on its own, read by a throwaway probe (deleted): before: both sentences missing from the list, all four faulty phrases present, key request to /keys/, placeholder "Type or paste a password", vault option "a new vault", contacts link "/contacts/", /open/ "back" link "/send/", 12 bare links of ours on /open/?lang=pt. After: all repaired, placeholder "Escreve ou cola uma palavra-passe", option "um cofre novo", "/pt/contacts/", "/pt/send/", 0 bare links.

No existing test was removed, skipped or weakened.

## Checks (final build, SEND_API=/home/user/SGit-AI__Website__Send__API, AXE set)

- `node tools/use-cases/pages.mjs`: "14 pages written", exit 0, no change to website/pages.
- `python3 tools/build.py`: "built 128 pages into www/".
- `python3 tools/check.py`: "gate: PASSED (0 failure(s), 36 advisory)".
- `python3 tools/good.py . --limits tools/limits.json`: exit 0, every line ok.
- `node --test tests/test_lang_links.mjs`: pass 4, fail 0.
- `node --test --test-concurrency=1 tests/test_lang.mjs`: pass 30, fail 0.
- `tests/test_lang_home.mjs`: pass 12, fail 0.
- `tests/test_lang_keys.mjs`: pass 23, fail 0.
- `tests/test_cases.mjs`: pass 23, fail 0.
- `tests/test_home.mjs`: pass 82, fail 0.

During the work, one earlier run of test_lang failed two tests, both from this repair and both put right before the final run: the `?lang=pt` rule had changed the doors of /secret/ (now only on /pt/ pages), and a test string held "teus contactos", which is part of a translation (now "Junta-os aos"). One run of four test files stopped before testing because pages.mjs had touched website/ after the build; they were run again after a new build, as above.

## Not done, and why

- The menu at the top: links to English-only pages there ("Agentes de teste", "As histórias em desenhos", "A API REST", everything under "Sobre", "Todos os desenhos") are not marked. An existing test, "the menu of the site is left as it is" (test_lang_links.mjs), requires no hint in the menu, a decision of #617; marking them would mean weakening that test. The footer is marked now.
- English-only links on /open/ and /secret/ in Portuguese: these pages change in the browser and have no build step that marks links; not marked.
- The example words "maple river candle orbit velvet stone" on /pt/: they are the real words that open the two drawn pictures beside them (tools/home-pictures.mjs, checked by tests/test_home.mjs). Portuguese words would not open them, and the page says they do. It needs Portuguese pictures drawn with Portuguese words, which needs the released API (network); left.
- "A file for you" and "Cat.jpg" in the home page's simulation: the real picture of a file says "A file for you" in English in every language (secret/file-picture-card.mjs, file-card.mjs), and the Portuguese list keeps it English on purpose, with "(um ficheiro para ti)" where it is quoted. The simulation shows what the friend will really see; it changes when the card is drawn in Portuguese. "Cat.jpg" stands for the sender's file name, which the site never translates.
- Download names (a-file-for-you.png, send-secret.png, my-public-key-....png): no clean place. The names are set in four modules (picture-file.js, send.js in two places, mykey.js, hand-on.mjs), and a-file-for-you.png is also read on the receiving side (inside.js shows the "send it as a document" advice only for that name), by the test agents' program (website/static/test-agents/send.mjs) and by about ten test files. Changing them by language needs a decision on that interface first.
- Word changes listed in speaker-list.md were not made.
- The two links to the password picture guide (/use/agents/, "Sou um agente") and the agent vocabulary: covered by #755 (another account's PR), so left alone here. This patch does not touch them; /use/agents/ is a whole page and its links were already handled by the build.
- Google Drive as the default way on /pt/send/ is a product question (#749), not a language fault; left.
