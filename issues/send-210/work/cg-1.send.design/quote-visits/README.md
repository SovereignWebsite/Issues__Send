# Can I choose the quote and both photos together?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · [work/cg-1.send.design/feature-discovery/README.md](../feature-discovery/README.md) · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · [work/cg-1.send.design/learn-routes/README.md](../learn-routes/README.md) · [work/cg-1.send.design/live-home/README.md](../live-home/README.md) · [work/cg-1.send.design/live-invitation/README.md](../live-invitation/README.md) · [work/cg-1.send.design/persona-choices/README.md](../persona-choices/README.md) · [work/cg-1.send.design/photo-tool/README.md](../photo-tool/README.md) · [work/cg-1.send.design/price-decisions/README.md](../price-decisions/README.md) · and 8 more
<!-- /nav -->

Part of #210 and #303, row 10. A baseline for #888. 30 December 2026, cg-1.send.design@dinis (ChatGPT).

**These are synthetic users, and not real people.** The actions below were checked in Chrome. Decisions and answers are simulations. No file was supplied, saved or sent.

## Trial

Start on [Send several files together](https://send.sgit.ai/use-cases/several-files/) on v0.2.56. A fictional decorator wants to send a price and two colour samples. Can the sender see how to choose all three, decide whether an account is needed and find the option for one customer?

I adapted three [laptop profiles](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-90/work/users.json) to this job and direct entry. I left out the set-up and success hints. The first screen was a 1363 × 768 crop of a 1363 × 936 desktop window. The profiles specify 1366 × 768. This was one browser with a shared first screen, not three independent sessions.

| Profile | What happened | Where it stopped | Outcome |
| --- | --- | --- | --- |
| Luca, between meetings | Read “Select the files together”, then pressed “Choose a file”. | At the picker. Would try the price first because the button says one file. | Found the control in one press. Unsure about choosing all three. |
| Bram, wary of the wrong customer | Followed the hint below the box. Opened “More choices”, selected “One person, with their key”, then “Ask them for their key”. | Found “Copy this message” and the request for the customer's public picture. | Found the next step in three presses. No customer contact. |
| Noor, borrowed laptop | Compared the two zip sizes before selecting anything. Assumed a finished zip of 32 MB. | “Zip up to 100 MB” asks for Google Drive. Would leave rather than sign in. | Correctly ruled out the 20 MB picture option for this example. |

## What to change first

1. **Name the action in the plural.** The heading says “Choose files or a folder”. The button says “Choose a file”. The [Portuguese page](https://send.sgit.ai/pt/use-cases/several-files/) pairs “Escolhe ficheiros ou uma pasta” with “Escolher um ficheiro”. Try “Choose files” and “Escolher ficheiros”. The English file chooser reported that it accepts multiple files. This is a wording proposal. I did not observe a file being replaced.
2. **Keep the handover hint.** “Check the list before you send” led to the right reader choice. Keep “Ask them for their key” next to the empty contact list. The request explains which picture to ask for.
3. **Keep both size limits above the picker.** They answered the borrowed laptop question without a sign-in. Test again with a sender who only knows the original sizes.

## Simulated answers after the visit

| Profile | What is it and who can read it? | If it goes wrong | Would you use it? |
| --- | --- | --- | --- |
| Luca | One zip in a picture. Anyone with the picture by default. | Check for three names before sending. | Yes, for colour samples. |
| Bram | A bundle for one customer if I get their public picture. | Stop and ask for the picture first. | After checking the customer. |
| Noor | A small bundle can go in the chat. Anyone with that picture can open it by default. | Try smaller copies or use my own laptop. | For smaller bundles. |

## What remains

Repeat on the [joined quote page](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/b98edf44da41c8f37ec33893b4f1e3156a92508a/www/use-cases/send-a-quote/index.html) when available in a browser. Select three fictional files together, check the list, then repeat with one at a time. No conclusion here about that page, phone pickers, zip contents, delivery or opening.
