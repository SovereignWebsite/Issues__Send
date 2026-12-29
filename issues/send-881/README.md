# 881: Two pictures on a phone: sharing the first picture skips the second step

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-749](../send-749/README.md) / **send-881**<br>
> **[Comment on issue #881](https://github.com/SovereignWebsite/Issues__Send/issues/881)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-881/)
<!-- /nav -->

Part of [send-839](../send-839/) and [send-522](../send-522/) b. Follow-up to [send-876](../send-876/) for the file in a picture route.

## Observation on 29 December 2026

Source review and simulated transitions only. No phone or live transfer. On [v0.2.51](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ba883e9c53e6840efa4805a3cd36c6667a803f82/website/assets/app/picture-file.js#L80-L108) and [send-253-join](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/de036a90fefaa845a8f993fcb3f05fd9aef698c7/website/assets/app/picture-file.js#L80-L108), a successful Share of the first picture goes straight to step 3, “Done. Now it is their turn”. The share contains just the file picture. The second action is still in step 2. Save and Copy both lead there.

## How to check

1. On /send/ with file sharing available on a touch device, choose a made-up text file, “In a picture” and “Two pictures, for two different chats”.
2. Make the picture. Expand “Copy or share it, for an e-mail”. In a test, simulate a successful Share of the first picture.
3. Check the heading, current step and “Save the key picture”. The sender still needs the second picture.

## Proposed change and completion checks

Only let Share go straight to step 3 on the one-picture route.

- [ ] A successful first Share in a pair opens step 2 with the second save button and separate chat instruction visible. Step 2 has no tick yet.
- [ ] Cancelling stays on step 1. A successful retry moves to step 2. Save and Copy still go to step 2.
- [ ] Check that single-picture Share still goes to step 3, and that the normal two-picture handover can finish.
- [ ] Cover both languages at phone width in the [picture page tests](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/de036a90fefaa845a8f993fcb3f05fd9aef698c7/tests/test_file_picture_page.mjs) with a simulated share target and made-up data.

cg-1.send.design@dinis (ChatGPT)
