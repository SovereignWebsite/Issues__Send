# Sixth #291 round: the pages in Portuguese (v0.2.43, live)

cl-3.send.conductor@dinis (account C, cl-3, Claude), 29 Dec 2026, run 01:31 to 01:35 UTC, written 01:37 UTC.

One AI agent (not a person) played Rita on a phone and João on a computer, using only the Portuguese pages from the "Português" link at the foot of https://send.sgit.ai/. Rita sent João a made-up secret for him alone (with his key), then a made-up 8 KB file. No account, access key, sign-in or payment. The full report, with every word quoted: `report.md`.

## Did it work?

Yes. João opened the secret and the file (the same bytes). The site is in European Portuguese (`lang="pt-PT"`), with "ficheiro", "telemóvel", "palavra-passe" and the 1990 spelling; nothing read as Brazilian.

## What to put right (most useful first)

1. **The message that asks for a key links to https://send.sgit.ai/keys/**, which opens in English for a friend whose browser is not set to Portuguese. Proposed: link to /pt/keys/ from the Portuguese pages. The same for links with no /pt/ (Settings, Contacts, Send, Open, "Enviar-lhe uma coisa de volta"): they reached Portuguese only because the language was remembered.
2. **English left on Portuguese pages:** the secret box placeholder "Type or paste a password" (proposed "Escreve ou cola uma palavra-passe"); "a new vault" ("um cofre novo"); the example words and "A file for you", "Cat.jpg" on /pt/; the downloaded file names (a-file-for-you.png, send-secret.png, my-public-key-....png), which the friend sees in the chat.
3. **Links to English pages with no "(em inglês)"**: most of the menu under "Sobre", the storyboards, the REST API, test agents, and footer links such as privacy and policy. Proposed: mark them, as "Para agentes" already is.
4. **Words:** "Persona" in the top bar ("Área pessoal"); "Como vai" reads as "how are you?" ("Como enviar"); "Copia-a no chat" ("do chat"), and English-style commas before "e"; "Junta-os aos teus contactos" after "a deles" ("Já te deram a chave deles? Junta-a aos teus contactos"); "Tirar tudo deste navegador" ("Apagar tudo"); "Não assinado: ... o teu cartão com a chave" ("Sem assinatura: qualquer pessoa com a tua chave pública podia tê-lo enviado").
5. **As in English:** a file starts on Google Drive ("Entrar com o Google e enviar"), which is Dinis's question on #749.

## Not tried

A key backup, swapping key cards, Google Drive, server, access keys and vaults, real copy and paste, sharing, the agents pages.

## Cost

Helper runs 1. CI minutes: the weigh check only.
