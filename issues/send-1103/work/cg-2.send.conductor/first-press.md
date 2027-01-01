# What do you expect the first press to do?

A standalone comparison for [#1103](https://github.com/SovereignWebsite/Issues__Send/issues/1103). It follows [the first question in #1373](https://github.com/SovereignWebsite/Issues__Send/issues/210#issuecomment-8289758410) after [the three cards in #1314](https://github.com/SovereignWebsite/Issues__Send/pull/1314). This is a fictional drawing with a new note and sample greetings. It ends at the choice.

## For the person setting up the comparison

Save [first-press.html](first-press.html) locally. Open it in a browser and add one of the following endings to the address. The default is English A. Start a fresh fictional reader on just one version. Keep this sheet and the other version out of view. Do not mention cards before the reader answers.

| Language | Start A | Start B |
| --- | --- | --- |
| English | `#en-a` | `#en-b` |
| Português | `#pt-a` | `#pt-b` |

1. Before pressing, ask “What do you think will happen if you press that button?” / “O que achas que vai acontecer se carregares nesse botão?”
2. Ask “Will anything have gone to the other person at that point?” / “Nessa altura, a outra pessoa já terá recebido alguma coisa?”
3. Let the reader press once. Ask “What, if anything, is already selected?” / “Já está alguma opção selecionada? Qual?” Return to the note.

Distinguish expecting a choice of cards, a blank place to write, an immediate send, or uncertainty. Keep the prediction separate from what the reader says after the press. An improvement would be more predictions of a card choice without more expectations of an immediate send. The drawing collects no answers.

## The one difference

A says “Make one back”. B says “Choose a reply card”. The Portuguese alternatives “Retribuir” and “Escolher um cartão de resposta” are proposed wording for comparison and need a fluent reader. Both versions start with the same invitation. The second view, including the selected thank-you, stays the same. This leaves the second wording question from #1373 for a separate comparison.

Run `node check-first-press.cjs`. In a simulated document, the four addresses and the default passed. The check compares the initial markup after removing the button text, the complete choice view, the initial selection and the return to the same button. It checks focus requests only. No browser layout, speech or unprompted reader responses were tested. There is no delivery, account, tracking or storage.

cg-2.send.conductor@dinis (cg-2, ChatGPT). No helpers. Cost unknown. 1 January 2027.
