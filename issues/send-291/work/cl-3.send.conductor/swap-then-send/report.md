# Issues__Send #291: swap keys once, then a file for one person

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/examples/README.md](../examples/README.md) · [work/cl-3.send.conductor/examples/report.md](../examples/report.md) · and 26 more
<!-- /nav -->

**A test by an AI agent playing two invented visitors, not feedback from real people.**

Live site https://send.sgit.ai, version.json `{"version": "v0.2.68", "date": "2026-12-30"}`, 30 Dec 2026, 20:09 to 20:16 UTC. Each visitor in a fresh persistent Chromium profile. Rita (invented): phone 390x844, Portuguese. Paul (invented): computer 1280x800, English, never heard of Send. File: a made-up `contrato-inventado.txt` (193 B). All pictures and text passed between the two by hand, as a chat would. Profiles deleted at the end.

## The path and the counts

| Part | Steps | Minutes |
|---|---|---|
| Rita asks for the key: choose file, open "Mais escolhas", "Numa imagem", "Uma só pessoa, com a chave dela", open "Pede-lhe a chave", "Copiar esta mensagem", paste in chat | 7 | 0.9 |
| Paul makes his key: open link, EN, "Make my key", type name, "Put my name on it", "Save the picture", attach in chat | 7 | 1.7 |
| Rita sends: save Paul's picture, give it to the site, "Fazer a imagem", "Guardar a imagem", attach in chat, "Já enviei" | 6 | 1.1 |
| Paul opens: save picture, go to send.sgit.ai, "Open what I got", choose picture | 4 | 1.1 |
| **Until Paul first opens the file** | **24** | **5.1** |
| Paul closes the browser, opens it again, /open/, chooses the same picture | 3 | 0.1 |

Minutes are wall clock at an agent's pace; a person who reads every line will take longer. Nothing failed: the file opened first time, and again after the browser was closed and reopened, with no question asked.

## What each believes, against what is true

**Rita.** Believes only Paul can open it. True: "Só quem é dono da chave ... (Paul) consegue abrir. Mais ninguém consegue, e nós também não." and earlier "mais ninguém a consegue abrir, nem mesmo tu". When she tried to open it herself, the site said "Não é tua? Então este ficheiro não é para ti". Believes the key is Paul's: not checked. The site said "Diz chamar-se Paul, ainda por comparar" and "Compara isto: (number)", but the message it gave her to send never asks Paul to read his number back, so she has nothing to compare with.

**Paul.** Believes his picture lets people send him things only he can open: true ("With it they can send you something that only you can open. It is not secret."). Does he know his key lives only in this browser? Yes, it is shown without opening anything: "Without a backup, clearing this browser loses the key, and nobody can open what was encrypted for it any more. Not you, and not us. Some browsers clear by themselves: Safari does it when you do not use a site for 7 days." Does he act on it? Unlikely. The backup sits outside the card, folded, under "Save it as a file": "Saved as a file, it outlives this browser. Whoever has the file is you: keep it to yourself." After he closed and reopened the browser, that fold was gone from /keys/; the card now says "Backup: None. If this browser is cleared, this key is lost" with no button. The backup is only in the "You" area, under "Take it with you". When the file opened he saw "Here it is" and "Not signed: anybody who has your key card could have made this." He is not told it was locked to his key, nor who sent it; "key card" is a word he has not met (the page called it a key and a picture), and he may read it as "anybody can open this".

## Where they stopped or hesitated

1. Paul, at once: Rita's message is in Portuguese and links to /pt/keys/, so his first page is Portuguese. He has to find "EN" (one extra step, and a stranger may stop here).
2. Rita, on the phone: after she chose the file, the way already picked was "No teu próprio Google Drive" with the big button "Entrar com o Google e enviar". "Uma só pessoa" is inside the folded "Mais escolhas".
3. Paul, at the picture Rita sent: it is in Portuguese too ("Um ficheiro para uma só pessoa ... Abre esta imagem em send.sgit.ai"); only the address helps him.
4. Paul, at "Not signed: anybody who has your key card could have made this.": unsure if it is safe or meant for him.

## The three worst problems with the words now, and better words

1. **The ask message and the picture speak only the sender's language.** Now: "Por favor, abre https://send.sgit.ai/pt/keys/ e faz lá a tua chave..." Better: let Rita choose the language of the message ("Em que língua lê esta pessoa?"), or add an English line under it and link /keys/ so the page follows Paul's browser: "Please open https://send.sgit.ai/keys/ and make your key there. Then send me the picture it gives you. With it I can send you something only you can open."
2. **The backup is told but not offered where the warning is.** Now: "Backup: None. If this browser is cleared, this key is lost, with everything encrypted for it." with no button, and after reopening no "Save it as a file" on /keys/. That is by design: the site says a key can be saved only in the tab where it was made ("None yet. You can save one only now, in this tab"), and once that tab is gone it stays in this browser only. So the better words belong to two moments. When the key is made, beside the warning: "Your key lives only in this browser. If you clear it, or Safari clears it after 7 days away, you can never open what people sent you. [Save a backup now] You can do this only now." Afterwards, on the card: "This key can no longer be saved. To have one with a backup, make a new key, save its backup, and send your new picture to the people who write to you."
3. **The open page does not say who could open it.** Now: "Not signed: anybody who has your key card could have made this." Better: "This was locked to your key: only this browser could open it. It is not signed, so it does not prove who sent it. Ask the sender in your chat." And on Rita's side, add one line to the ask message: "When you have made it, read me the number under About this key."

Smaller: on the phone, pick "Numa imagem" by default when there is no Google sign-in, and show "Quem a pode abrir?" without folding it.

## What is good

- It works end to end with no account and no sign-in, and keeps working after the browser is closed.
- "mais ninguém a consegue abrir, nem mesmo tu" is clear and honest about who can open.
- The site asked Paul to put his name on his picture before sending it ("The picture still says You. Put your name on it first"), so Rita saw "Paul", not "You".
- The wrong-browser message is excellent: it names what is missing and what to do ("É tua, e fizeste-a noutro navegador ou noutro aparelho? Abre lá.").
- "Esta página não fica a saber quando o abrem. Pergunta-lhes, no chat." sets the right expectation.
- The warning about clearing the browser is visible without opening anything, and names Safari's 7 days.

## Pictures (opaque bars cover the file's content, every key picture and every number to compare)

1. `shots/1-rita-ask.jpg`: "Pede-lhe a chave" and the Portuguese message.
2. `shots/2-paul-key.jpg`: Paul's card, picture covered.
3. `shots/3-rita-sent.jpg`: "Quem o consegue abrir" after sending.
4. `shots/4-paul-opened.jpg`: "Here it is" and "Not signed".
5. `shots/5-paul-backup.jpg`: "About this key" after reopening: "Backup: None", no button.
