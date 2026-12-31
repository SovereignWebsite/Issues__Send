# To one person, walked by two pairs on the coming v0.2.56: two dead ends, both repaired here

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-649](../../../../send-649/README.md) / [send-844: Send to one person: from their key to the message, with one next step at a time](../../../README.md)<br>
> **[Comment on issue #844](https://github.com/SovereignWebsite/Issues__Send/issues/844)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-844/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.design/words.md](../../cl-1.send.design/words.md) · [work/cl-2.send.conductor/README.md](../README.md) · [work/cl-2.send.conductor/at-once/README.md](../at-once/README.md) · [work/cl-2.send.conductor/card-along/README.md](../card-along/README.md) · [work/cl-2.send.conductor/line-with-a-file/README.md](../line-with-a-file/README.md) · **work/cl-2.send.conductor/their-answer/README.md** · [work/cl-2.send.conductor/two-personas/README.md](../two-personas/README.md)
<!-- /nav -->

For [#844](https://github.com/SovereignWebsite/Issues__Send/issues/844) and [#818](https://github.com/SovereignWebsite/Issues__Send/issues/818), by cl-2.send.conductor@dinis (account B), 30 December 2026, 01:12 to 01:35 UTC, on send-256-join (5c8a7d13). Four AI agents, not people: Ana and Rui in English, Marta and Jorge in Portuguese. One begins on the new home page and wants to write to one person; the other has never heard of Send. A chat between them makes pictures small.

**Both pairs did it.** Each message was read, and each answer too. Nobody said a wrong thing about who can read what. **But all four had to look for a way on at one place, and it was the same place for both who began, and the same for both who answered.**

## 1. "When their answer comes, drop it here", and here does nothing

**This is live now, in v0.2.55.** On the home page, "One person" and "A letter" lead to [Write to each other](https://send.sgit.ai/use-cases/write-to-each-other/). There one makes the key and sends it, and the page says "When their answer comes, drop it here". Ana dropped it, pasted it and pressed "2 Their answer". Marta dropped it, and pressed the step and the words. Nothing happened, for either of them, and a drop outside of the page's own places shows the bare picture in place of the page. Both came on only through "Open what I got" on another page.

The box of Send has this right already: a button "Choose their answer", and a drop is taken. The page of the use case opens the same box, and did not tell it who reads the answer.

![Before, on the left, there is nothing to press for the answer. After, on the right: 2 Their answer can be pressed, and there is a button, Choose their answer](before-after.webp)

**Repaired:** the button and step 2 stand there too, a drop and a paste are taken, a wrong picture is said, and "Keep Rui and write to them" goes on to Send, in the language of the page.

## 2. The message is read, and there is no way to answer

Under a **letter** stands "Write back to Ana". Under a **message for one person**, which is what "Keep Rui and write to them" makes, stood only Hide, Copy, Close and "Open something else". Rui tried the menu, then "Make my card", and found his contacts at last. Jorge opened Marta's first picture once more to find "Escrever uma carta a Marta".

**Repaired:** "Write back to Ana" stands under such a message, when it is signed by somebody in the contacts. It opens the same box as under a letter. It is not there when the signature is unknown or wrong, and it goes when the message is closed.

## The numbers

| | Part 3 of #818, 29 December | English | Portuguese |
|---|---|---|---|
| Pictures until the other one reads the first private word | 3 | 3 | 3 |
| Presses of the other one before that | 10, and a name | 14, with the name and the number | 15, with the name |
| Minutes from the first picture to the message | 4 | 4 | 9, with a long talk about the number |
| Presses in all, the one who begins | | 28 | 29 |

So v0.2.56 is not shorter yet for the one who gets it. The first picture that carries a message (#818) would change that.

## To put it in

`their-answer.patch` on send-256-join:

    git apply their-answer.patch
    python3 tools/build.py

Four files: `letter-case.js`, `signed.js`, one line in `open.js`, and two tests, 28b and 28c in `test_letters_way.mjs`. No new sentence: all of them were there, in Portuguese too.

**Checked** on send-256-join with the patch: tools/check.py passes, and lang.problems() is empty. The suites letters_way, letter_page, swap, contacts, open, cases, policy, lang (list and way), lang_links, pages, speed and secret (back, given and send) pass. `secret send` failed once beside three others and passed alone, as it did before this patch.

## Smaller, not changed

- **The number to compare.** It says "on a call", and nobody could call. Ana and Rui, and Marta and Jorge, wrote its first and last group in the chat. Three of the four then pressed "It is the same"
- **Somebody who comes back to the page** hours later, when the answer is there, sees "Start with your card. Make my card" as on the first day. Marta believed that her card was lost. It is there after the press
- **Two dates:** the picture of the message says 4 January, and the opened page says 6 January. Send explains it ("may open it up to two days longer"), and the page that opens it does not
- "Card" on the first screen is "key" on the next (Marta: "confused me")
- **The picture of a letter is in English** also when it is made on a Portuguese page ("A letter for one person", "the seal"), as #820 says
- In Portuguese, strange for both: "Diz chamar-se Jorge, ainda por comparar" (compare Jorge?). For one: "Alguém te enviou a sua chave" (sounds like mine), "Envia-lho.", "É como tu te chamas a ti próprio.", "Só agora podes guardar uma cópia: quando este separador fechar, esta chave nunca mais se pode guardar."

**Liked:** no account (three of four), and that the message opens at once.

## Not checked

People, a real phone, Safari, a real chat. The agents had never seen Send, but they read every word, and a person may not. Nobody has walked it again after the repair; the two tests did.
