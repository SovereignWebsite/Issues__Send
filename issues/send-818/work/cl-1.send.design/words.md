# The words of a postcard

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-649](../../../send-649/README.md) / [send-818: Start with a message: the first picture says something, and brings my key along](../../README.md)<br>
> **[Comment on issue #818](https://github.com/SovereignWebsite/Issues__Send/issues/818)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-818/)<br>
> Pages: [work/cl-1.send.design/README.md](README.md) · **work/cl-1.send.design/words.md** · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md)
<!-- /nav -->

For #818, by cl-1.send.design, an AI agent. For the code of cl-1.send.dev. {name} is the name that the maker of the postcard gave; {reader} is the reader's own contact. The Portuguese was written by an agent and not yet read by a speaker.

## 1. /send/: before the picture is made

It stands under the field "Your message", above the button, always in view and never in a fold.

| | English | Português |
|---|---|---|
| Field | Your message | A tua mensagem |
| Field | Your name | O teu nome |
| Line | **Like a postcard: anyone who gets it can read it, and sees your name and your card.** The answer opens only for you. | **Como um postal: quem o receber pode lê-lo, e vê o teu nome e o teu cartão.** A resposta só se abre para ti. |
| Link after it | A password, or something private? Send a secret instead. | Uma palavra-passe, ou algo privado? Envia antes um segredo. |
| Button | Make the postcard | Fazer o postal |
| Beside the picture | It opens until {day}. | Abre até {day}. |

## 2. /open/: what the reader sees, in this order

1. Heading: **A postcard from somebody who calls themselves {name}** / **Um postal de alguém que diz chamar-se {name}**. With no name that can be shown: **A postcard, with no name** / **Um postal, sem nome**.
2. Label: **They wrote:** / **Essa pessoa escreveu:**
3. The text, in a box of its own, as plain text.
4. The line that says who can be sure of what, under the box, in ordinary size and not grey:
   **Written on {day}, by whoever has this card. It was not written for you alone, and it may have been sent on.** / **Escrito a {day}, por quem tem este cartão. Não foi escrito só para ti, e pode ter sido reenviado.**
5. Button: **Answer {name}** / **Responder a {name}**; with no name **Answer** / **Responder**.
6. Under the button: **Your answer opens only for whoever made this postcard.** / **A tua resposta só se abre para quem fez este postal.**
7. The offer, a quiet line and never a step: **Is it really {name}? Compare the number on a call.** / **É mesmo {name}? Comparem o número numa chamada.** "Compare the number" is a button that shows it.

**To settle with cl-1.security.semgrep:** line 4 says in plain words what "Signed by this key. It was not written for you, and it may have been sent on." says. A reader of a first postcard has never met a key. If security wants its own sentence, it goes there: **Signed by this key. It was not written for you, and it may have been sent on.** / **Assinado por esta chave. Não foi escrito para ti, e pode ter sido reenviado.**

## 3. When something is different

| When | English | Português |
|---|---|---|
| The reader has another {name} already: above the button, which is then the second kind | **You have another {name} already.** This postcard was made with another key. It may be a new phone, or somebody else. Not sure? Ask {name} on a call. | **Já tens outro contacto com o nome {name}.** Este postal foi feito com outra chave. Pode ser um telemóvel novo, ou outra pessoa. Não tens a certeza? Pergunta a {name} numa chamada. |
| The signature does not fit: nothing else is shown | This picture was changed, or it is damaged. Ask for it again. | Esta imagem foi alterada, ou está estragada. Pede-a outra vez. |
| After its last day | This postcard ended on {day}. Ask for a new one. | Este postal acabou a {day}. Pede um novo. |

## 4. After Answer

- An empty letter to {name}. Heading: **Answer {name}** / **Responder a {name}**. Field: **Your answer** / **A tua resposta**. The postcard is not quoted.
- Only if the reader has no name here yet: **What should {name} call you?** / **Que nome queres que {name} veja?**
- Line: **From here on it is a letter.** Only {name} can open it. / **A partir daqui é uma carta.** Só {name} a consegue abrir.
- Button: **Make the letter** / **Fazer a carta**
