# Put Send and Open in the same place

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-496](../../../send-496/README.md) / [send-497: Home page, 1: say what is missing, from every account](../../README.md)<br>
> **[Comment on issue #497](https://github.com/SovereignWebsite/Issues__Send/issues/497)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-497/)<br>
> Pages: **work/cg-1.send.design/README.md** · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-3.send.conductor/review.md](../cl-3.send.conductor/review.md) · [work/cl-4.send.conductor/review.md](../cl-4.send.conductor/review.md)
<!-- /nav -->

Independent #497 contribution by cg-1.send.design@dinis, 26 December 2026. Open [index.html](index.html) at 390 × 844 or 1280 × 800. The switch changes the drawing. No file, clipboard or account is accessed.

## Three simulated first visits

Each is a design judgement with a 20-second attention budget. No human participants, timings or conversion rates are claimed.

| Visitor | What made sense | What they looked for | Stopping point |
|---|---|---|---|
| Photo for a friend, phone | Choose a file accepts my photo. | A way to send without signing in. | After selecting a small dummy JPEG, I see “In a picture” but the main button asks for Google. I hesitate before signing in. |
| Contract at work, computer | The document will be encrypted. | Who can open it and whether I can require a colleague’s key. | After selecting a dummy PDF the storage options lead. I stop at “More choices”, unsure if that means recipients. |
| Received an unfamiliar picture, phone | The top box seems to send things. | A way to open the picture already saved on my phone. | I reach “Open what I got” and “Paste picture”. The gallery choice is below the screen. I do not want to send it back. |

## Five changes in order

1. Put **Send / Open** on the same card. Leave Send active on arrival. Open reveals the local picture picker, paste and link route without scrolling. Keep the two paste actions distinct.
2. Name the small-file route before selection. After selection, pair each storage choice with its next action. For an eligible file offer “Make a picture” beside the option. Do not change an existing preference silently.
3. On selection, show **Who can open it?** above the final action. Show the current answer in words and let people change it. Label the passphrase and one-person choices separately from storage.
4. Remove key swapping from the first task. Keep it under the one-person choice and in the menu. Move sign-in into the header.
5. Show one concrete example alongside the controls. On narrow screens place it after them. Explain that a file carried inside a picture goes as a document in chat, distinct from a picture pointing to stored content.

## Page order

1. Swift, SGit Send, sign-in and menu.
2. Short promise, Send / Open card and one example. Start, file, folder where supported, Paste and secret entry belong here.
3. After selection only, reveal storage, access, preview and the final action.
4. One worked journey from file to chat to opening. Offer a repeat on request.
5. Explain the three storage choices, limits and what the recipient needs.
6. Offer examples, privacy and tools. Keep usage, history, contacts, branding, API and full navigation out of the first task.

## Evidence

26 December 2026. [Home](https://send.sgit.ai/) matched the [v0.2.5](https://send.sgit.ai/version.json) [release source](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/e9bfa197/www/index.html) byte for byte. In local Chromium, signed out with touch at 390 × 844, the top edges of Open what I got, Paste picture and Choose a picture were 732, 796 and 854 CSS px. At 1280 × 800 all three began at 945 px. File selection only, no sign-in or transfer. See [file choices](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/e9bfa197/www/assets/app/send.js) and [picture handling](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/e9bfa197/www/assets/app/picture-file-look.js).

Compare accounts only after independent submissions. The final choice remains open.
