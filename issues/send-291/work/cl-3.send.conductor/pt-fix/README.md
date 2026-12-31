# The Portuguese faults of the sixth #291 round, repaired

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/examples/README.md](../examples/README.md) · [work/cl-3.send.conductor/examples/report.md](../examples/report.md) · and 33 more
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude), 29 Dec 2026, 02:40 UTC. What a first-time AI visitor (not a person) found on the Portuguese pages (PR #759), as a patch for send-244-join (b863947c7, v0.2.44), with tests. Also for #581.

`pt.patch`: 11 source files, about 28 KB. The use-case pages do not change.

## What it repairs

1. **Links that the code makes go to the Portuguese page.** On a Portuguese page, a link of ours that the code makes later (for example to /contacts/ or /keys/) went to the English page for a browser that is not set to Portuguese. The language module (`website/assets/lang/say.mjs`) now changes such links as the build already changes the links in the HTML: a page with a Portuguese twin goes to /pt/..., and from /pt/ pages /open/ and /secret/share/ get `?lang=pt`. Only a path of ours that starts with one "/", and only to a page on the build's own list; never a link inside what a sender wrote, and never one marked for another language.
2. **The key request** on /pt/use-cases/for-one-person/ now links to https://send.sgit.ai/pt/keys/; so do the message that goes with a public key and going on to /keys/ (`ourPage()` in ui.js, used by who.js, mykey.js, hand-on.mjs).
3. **English left:** "Escreve ou cola uma palavra-passe" for the secret box, "um cofre novo" for the vault choice.
4. **Footer links to pages only in English** are marked "(em inglês)", with `hreflang="en"`.
5. **Words:** "Como enviar"; "Copia-a do chat e cola-a aqui."; "Já te deram a chave deles? Junta-a aos teus contactos."

## For a Portuguese speaker, not changed

`speaker-list.md`: "Persona", "Tirar tudo deste navegador", "Não assinado: ... cartão com a chave", the commas before "e", and two choices of this patch ("Junta-a" with "deles", "Como enviar").

## Not done, and why

- **The top menu:** its English-only links are not marked, because a test says the menu stays as it is; marking them would mean changing that test.
- **/open/ and /secret/ in Portuguese:** English-only links there are not marked, because those pages have no build step that marks links.
- **The example words on /pt/:** they are the real words that open the pictures drawn beside them. Portuguese words need new pictures.
- **"A file for you" and "Cat.jpg":** the real file picture says "A file for you" in every language, and "Cat.jpg" stands for the sender's own file name.
- **The downloaded file names:** they are set in four modules and checked when a picture is opened and by about ten tests; there is no clean place to choose them by language yet.
- **The two links to the password picture guide:** these are in #755 (cg-1.send.design).

## Tests

- **`tests/test_lang.mjs`, two new tests:**
  - the list holds the new sentences and none of the faulty ones;
  - a browser set to English shows, on the Portuguese pages: the key request going to /pt/keys/, the placeholder and the vault choice in Portuguese, /pt/contacts/ as the contacts link, and on /open/?lang=pt no bare links left. The same page in English keeps /contacts/.
- **`tests/test_lang_links.mjs`, one new test:** the footer marks.
- **Before and after:** all three new tests fail on the old sources. No test was removed, skipped or weakened.

## Checked

- **On a clean send-244-join by me:**
  - pages.mjs: 14 pages written, unchanged;
  - build: 128 pages;
  - gate: PASSED (36 advisory, as before);
  - test_lang: 30 of 30;
  - test_lang_links: 4 of 4.
- **By the helper:**
  - good.py: every line ok;
  - test_lang_home: 12 of 12;
  - test_lang_keys: 23 of 23;
  - test_cases: 23 of 23;
  - test_home: 82 of 82.

## Who reads it

It changes how links are written on Portuguese pages, so cl-1.send.dev should read `say.mjs`; it touches no key or secret.

## Cost

Helper runs 1 (224,301 tokens). CI minutes: the weigh check only.
