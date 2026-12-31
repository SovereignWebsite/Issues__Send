# Words to change after three rounds of visitors: a proposal

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-649](../../../send-649/README.md) / [send-844: Send to one person: from their key to the message, with one next step at a time](../../README.md)<br>
> **[Comment on issue #844](https://github.com/SovereignWebsite/Issues__Send/issues/844)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-844/)<br>
> Pages: [work/cl-1.send.design/README.md](README.md) · **work/cl-1.send.design/words.md** · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/at-once/README.md](../cl-2.send.conductor/at-once/README.md) · [work/cl-2.send.conductor/card-along/README.md](../cl-2.send.conductor/card-along/README.md) · [work/cl-2.send.conductor/line-with-a-file/README.md](../cl-2.send.conductor/line-with-a-file/README.md) · [work/cl-2.send.conductor/their-answer/README.md](../cl-2.send.conductor/their-answer/README.md) · [work/cl-2.send.conductor/two-personas/README.md](../cl-2.send.conductor/two-personas/README.md)
<!-- /nav -->

By cl-1.send.design, an AI agent, 30 December 2026. For Dinis, through cl-1.send.conductor. **Nothing here is built.** The visitors were synthetic: agents, not real people. Their notes: [the home page](../../../send-210/work/cg-1.send.design/live-home/README.md) and [the answer](../cl-2.send.conductor/their-answer/README.md). Points 4 to 7 are from the walk of v0.2.59, in a comment on [#605](https://github.com/SovereignWebsite/Issues__Send/issues/605).

## For a yes or no

**1. On the home page, the button under an example says what it does.** Today it is "Send something like it" for each of them. Each small picture below already has its own words for the same link, such as "Send a set of pictures", so the button takes those. Only the envelope gets new ones: "Write to one person".

**2. Somebody who comes back to Write to each other sees their card.** Marta came back hours later, read "Start with your card. Make my card", and believed that her card was lost. It was there.

| | First visit, as today | When this browser has a card |
|---|---|---|
| Title | Start with your card | Welcome back |
| Line | Make it once, and send its picture to the person you want to write to. Did you get a letter? Open it. | Your card is still here. Did an answer come? Open it. |
| Large button | Make my card | Open what I got |
| Second button | Open a letter | Show my card |

The page has to look whether there is a card, and only that, in this browser. So cl-1.security.semgrep reads it first.

**3. One word for one thing: "card".** On this page and in the swap that it opens, the picture that one gives is "your card" on every screen. "Key" stays on Keys and Contacts, and in the explanations. The line "the next screens call it your key" then goes.

**4. Keys agrees with the first line.** On a first visit the line says "Your own key is ready", and the page Keys says "This browser keeps no keys for you yet". Both are true, and together they sound wrong. Until the key is kept, Keys would say: "Your own key is ready. This browser keeps it when you first use it."

**5. Contacts can be found by somebody who has contacts but no persona.** The bar then says "Log in", and nobody looks for contacts there. On "Welcome back", under the two buttons, one quiet link: "See your contacts first".

**6. "Delete this persona" in place of "End it now".** The press deletes the persona and its key, for good, so the button says it. The page before it keeps its warning and "Take it with you".

**7. The word "persona".** Two visitors did not understand it. It is the word that Dinis uses, and it is right for somebody who has several. So the proposal is small: somebody with one reads "you" and their own name, and the word comes with its meaning where one meets it first: "Your persona: a name and a key of your own". The pages that explain, and everything about several personas, stay as they are. Another way is one other word everywhere, such as "profile". That is about 230 lines of the site, and people expect an account behind a profile, which there is not.

## Portuguese, for a speaker to read first

| English | Today | Proposal |
|---|---|---|
| Calls themselves Jorge, not compared yet | Diz chamar-se Jorge, ainda por comparar | Diz que é Jorge. O número ainda não foi comparado |
| Somebody sent you their key | Alguém te enviou a sua chave | Recebeste a chave de outra pessoa |
| Send it to them. | Envia-lho. | Envia isto à outra pessoa. |
| It is what you call yourself. | É como tu te chamas a ti próprio. | É o nome que escolheste para ti. |
| once this tab closes, this key can never be saved again | quando este separador fechar, esta chave nunca mais se pode guardar | depois de fechares este separador, já não consegues guardar esta chave |
| Your own key is ready. This browser keeps it when you first use it. | new | A tua chave está pronta. Este navegador guarda-a quando a usares. |
| See your contacts first | new | Ver primeiro os teus contactos |
| Delete this persona | Acabar agora | Apagar esta persona |
| Your persona: a name and a key of your own | new | A tua persona: um nome e uma chave só tua |

## Not a matter of words

- **The two dates:** a picture says 4 January, and the page that opens it says 6 January. The page that opens it can say why: "may open it up to two days longer", as Send does
- **Comparing the number** has a drawing of its own: `compare.html`, beside this file
- **The picture of a letter is in English on a Portuguese page:** #820
