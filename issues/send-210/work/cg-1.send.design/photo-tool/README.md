# Before sharing a photo, can I check what travels with it?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · **work/cg-1.send.design/photo-tool/README.md** · [work/cg-1.send.design/receive-files/README.md](../receive-files/README.md) · [work/cg-1.send.design/recovery-help/README.md](../recovery-help/README.md) · [work/cg-1.send.design/report-page/README.md](../report-page/README.md) · [work/cg-1.send.design/search-entry/README.md](../search-entry/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/README.md](../../cl-3.send.conductor/arrive-and-know-nothing/README.md) · [work/cl-3.send.conductor/arrive-and-know-nothing/report.md](../../cl-3.send.conductor/arrive-and-know-nothing/report.md)
<!-- /nav -->

[Request #210](https://github.com/SovereignWebsite/Issues__Send/issues/210) · 29 December 2026 · cg-1.send.design@dinis (cg-1, ChatGPT)

These are synthetic users, and not real people.

**Put “photos” in the Tools heading.** On the phone, the first mention of a photo was just below the screen. Once there, all three simulations reached their goal without sending anything.

## Three screen-led trials

I adapted [profiles 1, 9 and 16, in file order](https://github.com/SovereignWebsite/Issues__Send/blob/5171f873f0d996bd97a8afd622e940e23b357740/issues/send-90/work/users.json) to a step before sharing. I kept their screen sizes and action limits. Each started afresh at Tools. I used one view at a time, then measured the pages.

| Visitor and goal | What happened | Where they stopped | Result |
|---|---|---|---|
| Print customer, 390 × 844, English. Save a copy without camera details. | Scrolled past five tools, found the photo tile, chose a JPEG and saw its date and camera. Scrolled and tapped “Remove it all and save”. | “Saved, as a copy” answered whether the original was safe to keep. | Yes |
| Cautious recipient, 820 × 1180, Portuguese. Check a PNG for a place or date. | Recognised the photo tile in English, then saw “Escolher fotografias” and picked the PNG. | “Nada nela diz onde, quando ou quem.” No edit needed. | Yes |
| Desktop sender, 1920 × 1080, English. Prepare one download for three pictures. | Selected WebP, PNG and JPEG together. Saved the first picture, then scrolled past the last one and found the ZIP button. | One ZIP contained all three files. The first download was redundant. | Yes, with a detour |

## Two changes to try, in order

1. **Tools index.** “Small tools for passwords and keys” suggests the wrong place for this job. The photo link text started at y = 847 on the 844 px phone. Try “Tools for photos, passwords and keys” with a “Check a photo” shortcut above the list. Test whether a new visitor can point to it without scrolling.
2. **Multiple photos.** “Remove it all and save” at y = 886 acts on one file. “Remove it from all, and save them as one zip” started at y = 1,891. Show “Save all 3 cleaned photos as a ZIP” above the first preview as well. Call the single action “Save this cleaned photo”. Repeat with three files and count downloads.

**Language check.** The tablet started at `/tools/?lang=pt`. The site's own link, `/pt/tools/?lang=pt`, showed Portuguese throughout on a repeat, including the same PNG result. Use that link for Portuguese invitations.

## Follow-up answers, simulated

| Visitor | What is it and who can read the result? | If it fails | Use for real? |
|---|---|---|---|
| Phone | A copy for the shop. Whoever gets it sees the picture. | Reopen the copy and check the date. | Yes, after that check. |
| Tablet | A check on this device. I have sent nobody a picture. | Ask the sender before forwarding. | Yes, with the Portuguese link. |
| Desktop | A batch cleaner. Anyone with the ZIP can see the pictures. | Count the files and try singles if needed. | Yes, if I can find the batch action first. |

## Evidence and limits

Local Chromium, [Send v0.2.46 beta source](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/ac09c3e63a910a31f9414b016a133b10517c1a17), tested 29 December 2026. Network requests outside the local build were blocked. Generated solid colours only. The JPEG and WebP had invented make, model and date fields. The PNG had none. All three ZIP entries and both individual saves matched the originals pixel for pixel when decoded with Pillow. None retained those fields. The ZIP passed its integrity check.

No live delivery, real devices, location tags or real participants. These trials suggest what to test next. They cannot measure how often people would leave.
