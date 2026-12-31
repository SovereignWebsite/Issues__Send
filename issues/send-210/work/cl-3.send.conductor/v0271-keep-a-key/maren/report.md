# Maren, round v0.2.71: a key of her own, kept safe

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1-board-brief/README.md](../../../cg-1-board-brief/README.md) · [work/cg-1-tools-directory/README.md](../../../cg-1-tools-directory/README.md) · [work/cg-1.send.design/after-send/README.md](../../../cg-1.send.design/after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../../../cg-1.send.design/agent-handover/README.md) · [work/cg-1.send.design/brand-preview/README.md](../../../cg-1.send.design/brand-preview/README.md) · [work/cg-1.send.design/built-handover/README.md](../../../cg-1.send.design/built-handover/README.md) · [work/cg-1.send.design/chat-licence/README.md](../../../cg-1.send.design/chat-licence/README.md) · [work/cg-1.send.design/contact-switch/README.md](../../../cg-1.send.design/contact-switch/README.md) · [work/cg-1.send.design/delivery-help/README.md](../../../cg-1.send.design/delivery-help/README.md) · [work/cg-1.send.design/feature-discovery/README.md](../../../cg-1.send.design/feature-discovery/README.md) · [work/cg-1.send.design/first-handover/README.md](../../../cg-1.send.design/first-handover/README.md) · [work/cg-1.send.design/learn-routes/README.md](../../../cg-1.send.design/learn-routes/README.md) · and 21 more
<!-- /nav -->

Maren is an invented person, played by an AI agent, not a real person. She is on a train, on her phone (390 x 844, weak signal), reading the site in Portuguese. This round her goal: the house sitter will send her a door code back later, so she wants a key of her own that only she can open, and she wants to be sure she will not lose it if the phone's browser is cleared.

Site: a local build of v0.2.71 (branch send-271-join), Portuguese pages. Only the screen was used, no source code. The only text sent was made up: "Inventado: teste 4071".

## Steps, with the words the page showed

1. Arrived at Chaves (Keys). Top of the page: "A tua própria chave, para te poderem enviar uma coisa que só tu consegues abrir." and "Este navegador ainda não te guarda nenhuma chave." Under "A tua chave": "É o teu navegador que a faz, e a metade privada fica aqui. Tu dás às pessoas uma imagem com a outra metade."
2. Tapped "Fazer a minha chave". A card appeared: "Dá isto às pessoas ... Não é segredo." and "A imagem ainda diz You. Põe primeiro o teu nome, para as pessoas saberem de quem é a chave." (shots/01-key-made-picture-covered.jpg, key picture covered)
3. Typed "Maren", tapped "Pôr o meu nome". The card then read "Diz Maren. Podes mudar o teu nome na Persona."
4. Scrolled. Beside the warning (shots/02-warning-levar-comigo.jpg):
   "Sem uma cópia de segurança, limpar este navegador perde a chave, e ninguém mais consegue abrir o que foi encriptado para ela. Nem tu, nem nós. Alguns navegadores limpam sozinhos: o Safari fá-lo quando não usas um site durante 7 dias."
   "Para manteres esta chave se o navegador for limpo, guarda esta persona num ficheiro: Levar comigo →. Esse ficheiro tem as tuas chaves privadas e não está encriptado, por isso guarda-o como uma palavra-passe, e nunca o envies a ninguém."
   Tapped "Levar comigo →".
5. Landed on the Persona page at "Onde isto fica guardado" (shots/03-persona-levar-comigo.jpg): "Neste navegador, até a apagares." Below it a "Levar comigo" button and: "Este ficheiro não está encriptado. Quem o tiver passa por ti, com os teus contactos e as chaves de acesso guardadas aqui. Guarda-o como a chave de casa, e apaga-o quando a mudança estiver feita."
   Tapped "Levar comigo". A file downloaded: send-identity-Maren-2026-12-31.txt. The page then said: "Guardado. Quem tiver este ficheiro passa por ti: guarda-o só para ti." (shots/04-file-saved-message.jpg) **Key kept here.**
   About the file itself: its first line is in English, "This file is a Send identity with its private keys. It is not encrypted..." (the rest was not read, as it holds private keys).
   The same page also says, in a closed section "Como a tua chave é guardada": "Quem tiver um ficheiro desses passa por ti: consegue ler o que te foi enviado e assinar como tu." and under "Mais sobre quanto tempo fica": "Este navegador pode limpá-la sozinho quando tiver pouco espaço." with a button "Pedir a este navegador que a guarde".
6. Went back to Chaves and tapped "Experimenta: envia-te alguma coisa". It opened Enviar with a banner: "Vieste aqui com a chave de alguém. O que enviares agora só essa pessoa o consegue abrir."
7. Typed "Inventado: teste 4071" in "ou escreve um segredo". The page said "Pronta. Esta é a tua mensagem." with a picture (shots/05-sent-to-myself-image-covered.jpg, picture covered). Under "Mais escolhas", "Uma só pessoa, com a chave dela" was already chosen, with the line "mais ninguém a consegue abrir, nem mesmo tu".
8. Tapped "Guardar a imagem". The picture downloaded (send-secret.png).
9. Went to Abrir ("Abre o que recebeste"), tapped "Escolher imagem ou ficheiro", chose the picture.
10. The page said "Está aberto" and "A tua chave abriu-o, neste navegador." and showed "Inventado: teste 4071". Below: "Quem escreveu o texto desta caixa foi quem te enviou, e não nós. Não sabemos dizer quem é. Esta página não guarda nada. A nossa página abre-o até 5 de janeiro de 2027, e pode abri-lo até dois dias mais." and "Pronto: esta página também abre uma imagem sem ligação, a não ser que seja para a chave de uma pessoa." (shots/06-opened-after-the-text.jpg) **First item opened here.**

Maren did not try bringing the key back from the file: she is in a hurry and believed the page.

## Time and steps

- To a kept key (file saved): 5 steps (taps and typing counted as above). For Maren, about 2 minutes of reading and tapping (estimate). The agent's run took about 1.5 minutes.
- To the first opened item: 10 steps. For Maren, about 5 minutes in all (estimate; on a real phone, finding the saved picture in Downloads takes longer). The agent reached it about 3 minutes after starting.

## Maren's answers

- **What is this site?** "Something that locks a message inside a picture. I made a key on my phone, so people can lock things for me with it."
- **Who can read what I sent?** "Only me, with my key. The page said even it cannot read it. But it also told me 'you came here with somebody's key' and 'not even you', so for a moment I thought I had sent it to someone else."
- **What would I do if it goes wrong?** "Browser cleared: I have the file I saved, Levar comigo. But the page told me to delete it 'when the move is done', so I am not sure if I should keep it. Phone lost: the file was in the phone's Downloads too, so I would lose both. Nothing told me to put the file somewhere else."
- **Would I use it for something real?** "For the door code coming back to me, yes, probably, if the sitter can manage it. For anything longer-lived, not until I know the file is safe somewhere other than this phone."
- **What did I believe that is not true?**
  - She believed the file is a backup to keep. The persona page says "apaga-o quando a mudança estiver feita": it treats the file as a one-off move, not a backup.
  - She believed she had sent it to "someone". The page said "a chave de alguém" and "só essa pessoa"; it was her own key.
  - She believed "Guardado" meant the key is now safe. The file is in the same phone's Downloads, and the page did not say to move it off the phone.
  - She saw "£5.00", later "£4.98", next to the language buttons and thought she was being charged. Its label (read aloud by a screen reader) is "O número do que usaste"; the screen does not say what it is.

## The three worst problems, worst first

1. **The file she is told to keep, she is then told to delete.**
   Now: "Guarda-o como a chave de casa, e apaga-o quando a mudança estiver feita."
   Better: "Guarda-o num sítio seguro, fora deste telemóvel. É a tua cópia de segurança: se o navegador for limpo, é com ele que voltas a ter a tua chave."
2. **Sending to herself, the page talks as if it is someone else's key.**
   Now: "Vieste aqui com a chave de alguém. O que enviares agora só essa pessoa o consegue abrir." and "mais ninguém a consegue abrir, nem mesmo tu"
   Better: "Estás a enviar para a tua própria chave. Só tu a consegues abrir, neste navegador ou depois de trazeres o teu ficheiro."
3. **The kept file stays on the phone, in English, and nothing says where it went or to move it.**
   Now: "Guardado. Quem tiver este ficheiro passa por ti: guarda-o só para ti." (the file itself starts "This file is a Send identity with its private keys.")
   Better: "Guardado em Transferências, com o nome send-identity-Maren-....txt. Se perderes o telemóvel, perdes também o ficheiro: guarda uma cópia noutro sítio teu." (and the file's first lines in Portuguese)

A further point went privately.

## What is good

- The warning is beside the key, in plain words, and honest: "Nem tu, nem nós." and the Safari 7-day rule.
- "Levar comigo →" is right there and lands on the right part of the next page.
- The page is frank that the file is not encrypted and must not be sent to anyone.
- Making a key, naming it, sending to herself and opening it all worked on a small phone screen, in Portuguese.
- Opening said plainly "A tua chave abriu-o, neste navegador." and that the page keeps nothing.

## Shots

- shots/01-key-made-picture-covered.jpg: the key card, key picture covered in black.
- shots/02-warning-levar-comigo.jpg: the warning and the "Levar comigo →" line.
- shots/03-persona-levar-comigo.jpg: where the link lands, with the "apaga-o" line.
- shots/04-file-saved-message.jpg: "Guardado." after the download.
- shots/05-sent-to-myself-image-covered.jpg: the send page, message picture covered.
- shots/06-opened-after-the-text.jpg: the text under the opened item.
