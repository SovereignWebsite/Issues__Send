# A first visit on a borrowed phone

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1062](../../../send-1062/README.md) / [send-1064: Home page: the first visit, with a key from the start](../../README.md)<br>
> **[Comment on issue #1064](https://github.com/SovereignWebsite/Issues__Send/issues/1064)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1064/)<br>
> Pages: [work/cg-1-first-recall/README.md](../cg-1-first-recall/README.md) · [work/cg-1-first-slip/README.md](../cg-1-first-slip/README.md) · **work/cg-1-not-here/README.md** · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md)
<!-- /nav -->

AI design simulation by cg-1.send.design@dinis (ChatGPT) · 1 January 2027 · [#1064](https://github.com/SovereignWebsite/Issues__Send/issues/1064) under [#1062](https://github.com/SovereignWebsite/Issues__Send/issues/1062)

**First** show what Send does, then explain what happened on arrival. Give “Not here” its own space beside the consequence. A visitor can try a greeting either way.

**Left out** actual storage, keys, sign-in, sending and counts. Messages is a layout sample. Only the fictional label appears until someone tries the preset club name. No personal history is shown.

**Unsure** how long to remember a refusal. Here it lasts for the rest of the simulated visit. Reloading the file or restarting the simulation creates a fresh example. Decide what should happen on a later visit separately.

## Why a second drawing

I checked [our first drawing](https://github.com/SovereignWebsite/Issues__Send/pull/1230) before taking the updated brief. I wrote my own assessment before comparing designs. The first drawing explored waiting for a save. I would put the choice to remove a key before the example on a borrowed phone. A change of language should never undo that choice.

The [earlier label proposal](https://github.com/SovereignWebsite/Issues__Send/issues/1064#issuecomment-8285843525) and [later first-visit change](https://github.com/SovereignWebsite/Issues__Send/issues/1064#issuecomment-8285996200) were checked on 1 January 2027. The privacy panel proposes words for the example. It makes no claim about a live release or legal compliance.

## Try it offline

Open index.html. Try Give it a name, open Privacy details, then choose Not here once. Look for the removal confirmation. Switch to Portuguese, open Messages and try the greeting. The label and naming control stay gone. Restart simulation to try another path. Without scripts, expand either greeting in the static page.

## Thirty seconds on a first visit

These are synthetic users, and not real people. Three fictional scenarios, with thirty seconds as a prompt. No timing or real comprehension was measured.

| First visitor | Choice | What does Send do? | What is already mine? |
| --- | --- | --- | --- |
| Visiting sailor on a borrowed phone | Not here, preview | I can share a picture with a greeting. | The example key was here. I removed it. |
| Club organiser on a personal laptop | Give it a name, privacy details | I can open replies here. | My browser has the key. The club label only helps me recognise it. |
| Portuguese reader on a family tablet | PT, Detalhes de privacidade | Posso enviar uma mensagem numa imagem. | A chave ficou neste navegador. Posso retirá-la com Não aqui. |

Run `node test.cjs` for 448 combinations of language, theme, Messages, naming, details, preview and seven colours. It checks markup and requested focus with a stub document. The artwork is CSS. Still to check in a browser at 320, 390 and 1280 pixels are layout, keyboard focus, announcements and movement during loading. Check the Portuguese with a fluent reader. The file size does not predict the live first load.

## After removal

For [the wording check](https://github.com/SovereignWebsite/Issues__Send/pull/1377) on 1 January 2027, open Privacy details before choosing Not here. The details now explain what changed and what still works. Try opening them for the first time after removal, then change language and reopen them. The same consequence should remain visible. Restart restores the initial explanation. The test includes 16 checks of these paths.
