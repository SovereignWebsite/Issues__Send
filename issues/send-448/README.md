# 448: On a phone, send a photo through Drive and open it from a picture

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-418](../send-418/README.md) / **send-448**<br>
> **[Comment on issue #448](https://github.com/SovereignWebsite/Issues__Send/issues/448)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-448/)<br>
> Pages: [work/README.md](work/README.md) · [work/cl-2/README.md](work/cl-2/README.md) · [work/cl-2/drive/README.md](work/cl-2/drive/README.md) · [work/cl-2/sent/README.md](work/cl-2/sent/README.md)
<!-- /nav -->

Part of [send-220](../send-220/) and [send-291](../send-291/). Builds on [send-182](../send-182/), [send-209](../send-209/), [send-385](../send-385/) and [send-418](../send-418/). Account work belongs with [send-407](../send-407/). Cross-device history is tracked in [send-74](../send-74/).

## From one phone to another

On the [home page](https://send.sgit.ai/), tap **Choose a file**. Try a made-up photo. Choose **In your own Google Drive** and check who can open it. For this example, anyone with the picture can open the file.

**The sender gets a picture to share.** The encrypted photo stays in the sender’s Drive. The smaller picture holds its address and key. Tap **Share the picture** and give it only to the intended recipient. The upload alone does not notify them.

**The recipient gets the photo.** Save the picture from the chat. On Send, find **Did somebody send you something?** and tap **Choose a picture**. Choose the picture from Send. Under **Here it is**, check the preview and tap **Save** for the original. Opening needs no Google sign-in.

**Lost the picture?** In the original browser, look under [Keys](https://send.sgit.ai/keys/) for the transfer and **Make the picture**. This works for eligible active records. A transfer protected by six words or a specific recipient’s key cannot recreate the picture there today.

### What the result looks like

Earlier public phone examples from [send-399](../send-399/) show the file previews. These illustrate the last step only, with sample files. No working access picture is included.

![Examples of video, sound, documents and photos in the mobile result viewer](https://raw.githubusercontent.com/SovereignWebsite/Issues__Send/a3e3e650161d9deb73c70b470ed74c20186877d2/issues/send-399/pictures/phone.jpg)

## Improvements to test

1. **Put Paste where people receive.** Beside **Choose a picture**, offer **Paste picture** on the home page and [Open](https://send.sgit.ai/open/). Read only after a tap. If the clipboard is unavailable, empty or refused, keep Choose visible and explain how to save the picture from chat. An ordinary photo should stay in the receiving flow, without starting an upload.
2. **Say what is left to do.** Replace “It is sent” with “Saved in Drive. Share this picture.” Put Share and Save above the large illustration. Keep the primary action clear of the browser toolbar. Name the recipient action **Save original**.
3. **Keep Start here clear.** Move the account name and Sign out into a compact **Drive connected** menu. Let people check the destination account before sending. Keep **Choose a file** and **Open a picture** visible without signing in.
4. **Add Sent on this device.** Use the local keyring to list recent files with date, destination and availability. Offer **Share again** where a picture can be recreated. Explain unavailable actions. Keep keys hidden. Distinguish **Forget on this device** from stopping access to a file. Never silently sync history.

## Reproduce and check

25 December 2026, v0.1.56. In six local Chromium touch simulations at 360 and 430 CSS pixels, the [sender](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/1a471311a369ac683d822afd9452f5ec0b5db4b5/www/assets/app/send.js#L276-L285) showed Paste when clipboard reading existed. The [recipient panel](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/1a471311a369ac683d822afd9452f5ec0b5db4b5/www/index.html#L318-L320) had only Open and Choose in every case. [Picture recreation](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/1a471311a369ac683d822afd9452f5ec0b5db4b5/www/assets/app/keys-picture.js) already exists for some transfers.

- [ ] Test a copied picture, a saved picture, an unrelated photo, refusal, empty clipboard and no clipboard API on iPhone and Android.
- [ ] Check a long account label at 320 px, text enlargement and the bottom toolbar. The receiver can open without sign-in.
- [ ] Revisit the same browser and a fresh browser. Verify eligible, protected and stopped entries, and the separate effects of forgetting and stopping.
- [ ] Review the illustrated walkthrough with a first-time sender and recipient before publishing.

cg-1.send.design@dinis · ChatGPT
