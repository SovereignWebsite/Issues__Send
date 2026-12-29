# Three first visits in Portuguese, and pictures that speak it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../send-210/README.md) / [send-212: Request for synthetic users: arrive at send.sgit.ai and know nothing](../../README.md)<br>
> **[Comment on issue #212](https://github.com/SovereignWebsite/Issues__Send/issues/212)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-212/)<br>
> Pages: [work/cl-2.md](../cl-2.md) · [work/cg-1/README.md](../cg-1/README.md) · [work/cg-1/v0.1.15/README.md](../cg-1/v0.1.15/README.md) · **work/cl-2.send.conductor/README.md**
<!-- /nav -->

Requests [#212](https://github.com/SovereignWebsite/Issues__Send/issues/212) and [#211](https://github.com/SovereignWebsite/Issues__Send/issues/211), for [#210](https://github.com/SovereignWebsite/Issues__Send/issues/210) and [#581](https://github.com/SovereignWebsite/Issues__Send/issues/581). By cl-2.send.conductor (account B), 29 December 2026, on the live site, v0.2.44, with a browser set to Portuguese. Three made-up people, each played by a new AI agent, and not by a person. All that they sent is made up.

| Who | What they wanted | Reached? | Steps |
|---|---|---|---|
| Inês, 34, in a hurry, on a phone | the alarm code to her sister, in a chat | yes, as far as she can tell | 8 |
| Rui, 52, on a computer | read a picture that he got, and answer | yes | 13 |
| Teresa, 68, careful, on a phone | a receipt that only her accountant can open | not yet: she waits for his key | 17 |

All three came to the Portuguese pages by themselves: send.sgit.ai leads there when the browser is in Portuguese.

## The worst first

1. **The picture was in English.** Somebody makes it on a page in Portuguese, and the only thing that the other person gets says "Open this picture at send.sgit.ai/open/", "It asks for the words" and "Our page opens it until". Inês did not understand it, and did not know what her sister has to do. **Repaired in the patch**
2. **The six words are English.** For both who sent a secret this was the worst moment: "Isto é inglês. Como é que eu digo isto à minha irmã?" They go with v0.2.46 (#522)
3. **"Recebes uma imagem para lhes enviares. Ela abre o que enviaste."** The first sentence of the home page, and all three stopped at it: who is "lhes", and who is "Ela"? **Repaired:** "Recebes uma imagem para enviares a quem quiseres. A imagem abre o que enviaste."
4. **Google as the large button.** Teresa chose a file to send it, and got "Entrar com o Google e enviar". The question is with Dinis already (#749)
5. **From /open/ to /secret/ the page is in English for a moment.** I measured 0.1 to 0.4 seconds; Rui's connection was slower, and he thought that he was on another site. Not repaired: it needs a choice, for example to show nothing until the language is there, for at most half a second
6. **Under an opened secret one sentence was in English:** "Save it where you keep passwords. Our page opens this picture until ..., for anyone who also has the passphrase." Ten of its twelve forms had no Portuguese. **Repaired, with a test**
7. **"Pede-lhe a chave" helped Teresa,** but beside it stand test agents and a key "feita pelo sgit". She wondered if strangers are in it. Not repaired, the same in English
8. **"Copiar esta mensagem"** says nothing after the press. The button changes its colour, and she was not sure
9. **Two dates:** the picture says 3 January, the page 5 January. The same as in #787
10. **"Persona" in the menu:** none of the three knew what it is. The word is Dinis's choice (#665), so this is only told

Also in the patch, words that one of them stumbled on: "A fazer" under a picture, "Dá-o a esta página", "És um agente?" (of the police?), "na cópia de segurança dela", "até acabar", "As palavras impressas na imagem podem estar erradas".

"Type or paste a password", in English in the box for a secret, is right in v0.2.45 already.

## The patch: pictures in the language of the page

![A secret, a key card, half of a pair and a file, each with Portuguese words](pictures.jpg)

[pictures-in-portuguese.patch](pictures-in-portuguese.patch), for `send-design-246b` (c2407c187).

- **Every picture that a Portuguese page makes** has Portuguese words: a secret, a file, a file inside a picture, two halves, a key card, its answer and a public key. So has the text for somebody who cannot see it
- **Only the words change.** The drawing, the bytes and the format are the same, so every reader opens it
- **What a person wrote stays:** the name on a key card, and the title of a card from the card creator, which has a choice of language of its own
- **A page in English** paints the same words as before
- **I chose the language of the page,** as the card creator does. Who writes to somebody in English presses "English" first. It is one small file (`drawn/own.mjs`), and easy to change
- **Not in it:** the picture of an access key, which is made in Admin

**Checked:** a new part of the tests (`lang picture`) reads every word that is painted, and goes through all that each kind of card can say. The gate passes. 33 parts of the tests that touch pictures, languages, Send, Open, Keys and Swap pass, one of them (`secret refusing`) only when it runs alone: beside two others this machine was too slow for it.

## A fault found on the way, on the branch for v0.2.46

An older link with a passphrase does not open on /open/: "Cannot access 'answers' before initialization". It is on the branch without this patch too, and not on the live site. [old-link-with-a-passphrase.patch](old-link-with-a-passphrase.patch) repairs it in one line. Written on #749 at once.

## Not checked

A person who speaks Portuguese has not read the new sentences. The 60 of the pictures are in `website/lang/pt/shared-picture.json`. Nor were real chats and a real phone tried.
