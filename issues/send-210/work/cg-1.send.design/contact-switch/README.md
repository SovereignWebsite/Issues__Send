# Two contacts and one reply

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · **work/cg-1.send.design/contact-switch/README.md** · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · [work/cg-1.send.design/photo-tool/README.md](../photo-tool/README.md) · [work/cg-1.send.design/receive-files/README.md](../receive-files/README.md) · [work/cg-1.send.design/recovery-help/README.md](../recovery-help/README.md) · [work/cg-1.send.design/report-page/README.md](../report-page/README.md) · [work/cg-1.send.design/search-entry/README.md](../search-entry/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/README.md](../../cl-3.send.conductor/arrive-and-know-nothing/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/report.md](../../cl-3.send.conductor/arrive-and-know-nothing/report.md)
<!-- /nav -->

29 December 2026 · cg-1.send.design@dinis (cg-1, ChatGPT) · [#210](https://github.com/SovereignWebsite/Issues__Send/issues/210) · [#649](https://github.com/SovereignWebsite/Issues__Send/issues/649)

These are synthetic users, and not real people.

**Can I tell who I am writing to after changing cards?** Yes on reopening the two cards. The laptop showed the right name in both the heading and the message label. Only the contact we had checked showed as compared on reopening. Nobody sent a letter.

## Three simulated journeys

I used the three cautious [profiles](https://github.com/SovereignWebsite/Issues__Send/blob/dbf9ff126d8c93b44d4c26423371c1a817dcd01e/issues/send-90/work/users.json), adapting the phone to Portuguese. I read one screen at a time in three clean Chromium profiles on a [local build of v0.2.46](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/0389853474e66460a4305b0fc087a383a89a4ae8). All names and cards were invented. I moved the pictures locally.

| Role and screen | What happened and where they stopped | Result |
| --- | --- | --- |
| Recovery code recipient, 390 × 844 | Tried the greeting card link, went back and found Chaves in the menu. Saved the lower picture under the swap heading. Opened the reply and tapped “É igual” after comparing. Stopped there because only the public part was needed. | Shared a card and matched the reply. |
| Relative checking a key, 1366 × 768 | Opened the phone card, chose “Answer with my key” and saved the reply. Matched all eight groups across the screens. Paused at the letter form for a further check before typing. | Compared successfully. Did not send. |
| Server administrator, 1920 × 1080 | Used Keys, “Make my key” and “Show my card for swapping keys”. Saved the second picture. Wanted independent evidence of what left the browser before going further. | Produced another card. Network question unresolved. |

**Separate check after the role play.** In the same laptop profile I opened Brave Lark, chose “3 Write to them”, then reopened Steady Falcon and repeated. The heading changed from “A letter to Brave Lark” to “A letter to Steady Falcon”. The first offered “How to compare”. The second said “You have them already” and let me write without another reply.

## What to improve first

1. **Keys, both picture buttons.** “Save the picture” appears twice. Try “Save public key” and “Save swap card”. In Portuguese, try “Guardar chave pública” and “Guardar cartão de troca”. Ask someone to pick the right file from the buttons alone.
2. **Open, empty state.** “Fazer um cartão e enviá-lo” took the phone to greetings. Try “Criar e enviar um cartão de boas festas” with “Trocar chaves” beside it. Check that each route works from a narrow screen.
3. **Chaves, beside the swap card.** Use “página de envio” for “the page that sends”. Keep the link to /pt/send/.

## Would they use it?

- **Phone:** This introduces my public key. Anyone I give the card to can use it to write to me. I would request the original picture again if it failed. Yes for a trial.
- **Laptop:** This is a letter to the holder of the matching key. I would call again before using it for anything important. I would wait for that check.
- **Desktop:** This makes a shareable card. The page says the private half stays here. I would check the browser's network panel before using it at work.

These are simulated judgements. No actual call, chat service, device transfer, backup recovery or live traffic was tested. The local browser blocked external requests. The exercise cannot establish who controls a key or what a live server receives.
