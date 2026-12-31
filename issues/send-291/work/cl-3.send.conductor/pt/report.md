# send.sgit.ai in European Portuguese: Rita sends João a secret and a file

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/examples/README.md](../examples/README.md) · [work/cl-3.send.conductor/examples/report.md](../examples/report.md) · and 34 more
<!-- /nav -->

This test was run by an AI agent playing two made-up first-time visitors, Rita and João. It is not a person. All content was made up.

- João opened the secret: **yes** ("Código do portão 5512, inventado" shown after "Está aberto").
- João opened the file: **yes** (notas-inventadas.txt, 8,192 bytes, byte-for-byte the same as sent).
- Clock: start Tue 29 Dec 2026 01:31:36 UTC, end 01:35:27 UTC, about 4 minutes.
- Set-up: Playwright with Chromium. Rita: 390x844, isMobile, hasTouch. João: 1280x800, in a separate context. deviceScaleFactor 1. Pictures were passed between the contexts inside the script.
- Switching language: the English home page has a "Português" link in the footer (/pt/?lang=pt). I used that and did not guess any address. The page reports lang="pt-PT".

## Steps

| # | Page's Portuguese words | What was done | Result | Match |
|---|---|---|---|---|
| 1 | "Português" (footer) | Rita tapped it | /pt/ "Envia um ficheiro, uma pasta ou uma palavra-passe, encriptados" | yes |
| 2 | "Só para uma pessoa ... Ver como" | Rita opened /pt/use-cases/for-one-person/ | "Enviar um segredo que só uma pessoa consegue abrir" | yes |
| 3 | "Pede-lhe a chave" / "Copiar esta mensagem" | Read the message to send João | The message links to https://send.sgit.ai/keys/ and not /pt/keys/ | partly |
| 4 | /pt/keys/ "Fazer a minha chave" | João made a key | "A tua chave pública", "Compara isto: ..." | yes |
| 5 | "Guardar a imagem" | João saved his public-key picture and handed it to Rita | my-public-key-....png | yes |
| 6 | "O teu segredo" (the box's placeholder is in English, see below) | Rita typed the made-up secret | accepted | yes |
| 7 | "A imagem com a chave pública dessa pessoa" | Rita gave it João's picture | "Esta é a chave sha256:..." and "Compara isto:", the same as on João's page | yes |
| 8 | "Pronta. Esta é a tua mensagem." / "Guardar a imagem" | Rita saved the picture | send-secret.png | yes |
| 9 | /open/?lang=pt "Abre o que recebeste" / "Escolher imagem ou ficheiro" | João gave it the picture | "Está aberto. A tua chave abriu-o, neste navegador." and the secret | yes |
| 10 | /pt/send/ "Escolher um ficheiro" | Rita chose the 8 KB notes | "notas-inventadas.txt 8.0 KB" | yes |
| 11 | "Como vai" / "Numa imagem" | Rita chose it (the default was Google Drive, with the button "Entrar com o Google e enviar") | button becomes "Fazer a imagem" | yes |
| 12 | "Mais escolhas" / "Uma só pessoa, com a chave dela" | Rita chose it and gave João's picture | "mais ninguém a consegue abrir, nem mesmo tu" | yes |
| 13 | "Fazer a imagem", then "Guardar a imagem" | Rita saved it | a-file-for-you.png (2.6 MB) | yes |
| 14 | /open/ then "Guardar o ficheiro" | João opened it and saved the file | "Aqui está", file identical | yes |

## Language faults

The site uses European Portuguese throughout: "ficheiro", "telemóvel", "palavra-passe", "Definições", "Contactos", "equipa", "Carrega numa", "descarregado", and "tu" forms ("Envia", "Recebes"). Spelling follows the 1990 Agreement ("projeto", "veem", "Correções"), which is correct for Portugal today. I found nothing that reads as Brazilian.

1. All pages, top bar: "Persona" (link to /pt/login/). This is not Portuguese in this sense. Proposed: "Área pessoal".
2. /pt/use-cases/for-one-person/, the secret box's placeholder: "Type or paste a password" is in English. Proposed: "Escreve ou cola uma palavra-passe".
3. /pt/send/ and the page above, vault menu: "a new vault" is in English. Proposed: "um cofre novo".
4. /pt/ home: the example words "maple river candle orbit velvet stone" are in English. The simulation shows "A file for you" and "Cat.jpg". Proposed: Portuguese example words, "Um ficheiro para ti" and "Gato.jpg".
5. Downloaded file names are in English: "a-file-for-you.png", "send-secret.png" and "my-public-key-....png". João sees these names in the chat. Proposed: "um-ficheiro-para-ti.png", "segredo.png", "a-minha-chave-publica-....png".
6. /pt/send/ and /pt/: "Como vai" (meaning "how it is sent") reads first as "how are you?". Proposed: "Como enviar".
7. /pt/: "Copia-a no chat, e cola-a aqui." The verb wants "do", and the comma before "e" follows English. Proposed: "Copia-a do chat e cola-a aqui." The same English-style comma comes up often: "Escreve uma palavra-passe, e recebes uma imagem".
8. /open/, file opened: "Não assinado: qualquer pessoa que tenha o teu cartão com a chave podia ter feito isto." It is unclear what a "cartão" is to João here. Proposed: "Sem assinatura: qualquer pessoa com a tua chave pública podia tê-lo enviado."
9. /pt/keys/: "Já te deram a deles? Junta-os aos teus contactos." The two pronouns do not agree ("a" means the key, "os" means the people). Proposed: "Já te deram a chave deles? Junta-a aos teus contactos."
10. /pt/keys/: "Tirar tudo deste navegador". Proposed: "Apagar tudo deste navegador", which is clearer for a destructive action.

## Links from Portuguese pages that land on English pages

- Not marked "(em inglês)": in the menu, "Agentes de teste, para experimentar" (/test-agents/), "As histórias em desenhos" and its three sub-items (/storyboards/...), "A API REST", everything under "Sobre" (/about/, /articles/, /about/brief/, /about/corrections/, /about/reality/, /versions/, /about/team/, /policy/, /about/needs/, /about/participant/, /admin/), and "Todos os desenhos" (/designs/). In the footer: "Em desenhos", "Este site", "Artigos", "Versões", "Quem publica isto", "o que conta, e como desligar" (/about/privacy/), "com regras escritas" (/policy/) and "O que funciona hoje".
- Marked "(em inglês)", which is fine: "Para agentes", "Sou um agente", "Uma lista pública", the storyboards on /pt/send/, and "agentes de teste" on /pt/keys/.
- The "Pede-lhe a chave" message sends João to https://send.sgit.ai/keys/. In a fresh browser set to English this opens the English "Keys" page. With a pt-PT browser, or once Portuguese was chosen, it redirects to /pt/keys/. Proposed: link to https://send.sgit.ai/pt/keys/.
- Several links have no prefix: "Pô-la nas Definições" (/settings/), "Junta-os aos teus contactos" (/contacts/), and "Enviar"/"Abrir" in the badges list on /pt/keys/. "Envia um tu também" and "Enviar-lhe uma coisa de volta" on /open/ go to /send/. All of these redirected to /pt/ in my test because the language was remembered. They would be English for a visitor without that setting.

## Other faults

- /pt/send/: "Como vai" defaults to Google Drive ("Entrar com o Google e enviar"), even though the home page says no account is needed. Proposed: make "Numa imagem" the default.
- The file picture is 2.6 MB for an 8 KB file. The page says it should be sent "como ficheiro", which is fine, but on a phone that is large.

## Not tried

- Saving a backup of João's key ("Guardar uma cópia de segurança"), so no backup words were made.
- "Mostrar o meu cartão para trocar chaves", "Trocar chaves com alguém", Google Drive, the Send server, access keys and vaults (all need sign-in or a key).
- Real copy and paste, touch drag and drop, "Partilhar a imagem", contacts, and comparing keys by voice (only the fingerprints on screen were compared).
- The "És um agente? Como ler esta imagem" (/agents/read/) and "Encontraste uma falha?" pages.

Screenshots (JPEG, quality 70, all under 100 KB): 0-start.jpg, 1-pt-home.jpg, 2-joao-key.jpg, 3-rita-secret.jpg, 4-joao-secret.jpg, 5-rita-file.jpg, 6-rita-file-done.jpg, 7-joao-file.jpg.
