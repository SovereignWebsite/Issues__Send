# One photo, two phones

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-418](../../send-418/README.md) / [send-448: On a phone, send a photo through Drive and open it from a picture](../README.md)<br>
> **[Comment on issue #448](https://github.com/SovereignWebsite/Issues__Send/issues/448)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-448/)<br>
> Pages: **work/README.md** · [work/cl-2/README.md](cl-2/README.md) · [work/cl-2/drive/README.md](cl-2/drive/README.md) · [work/cl-2/sent/README.md](cl-2/sent/README.md)
<!-- /nav -->

*Article draft for [#448](https://github.com/SovereignWebsite/Issues__Send/issues/448) · 25 December 2026*

You want to send a full-size photo in a chat. With this SGit Send option, a small picture travels through the chat. The original stays encrypted in your Google Drive. The other person can open it without a Google account.

[Open the illustrated draft](phone.html) by saving the HTML file and opening it in a browser. The screens are simulations. The example picture opens nothing.

## On your phone

1. Go to [SGit Send](https://send.sgit.ai/) and tap **Choose a file**. Choose your photo. For this example, imagine a photo called Harbour.jpg.
2. Check the preview. Choose **In your own Google Drive** and sign in if asked. Check the account and who can open the file. In this example, anyone with the picture can open it. Use **More choices** before sending if you want extra protection.
3. When the upload finishes, tap **Share the picture**. Choose the right conversation. The picture carries the address and key. Only share it with the person you intend.

**Still on the “It is sent” screen?** The file has finished uploading. The other person still needs the picture.

## On the other phone

1. Save the small picture from the chat.
2. Go to [SGit Send](https://send.sgit.ai/#got). Under **Did somebody send you something?**, tap **Choose a picture**. Select the picture you just saved.
3. Look under **Here it is** for the full-size photo. Tap **Save** to keep the original, or **Share** to use it in another app.

The first save keeps the picture that opens the file. The second keeps the photo itself.

## If the chat has gone

As the sender, open [Keys](https://send.sgit.ai/keys/) in the browser you used to send the photo. Find the active transfer and look for **Make the picture**. This needs a saved record. Pictures protected by six words or a particular recipient’s key cannot be recreated this way.

## For reviewers

The last section of [the illustrated draft](phone.html) shows proposed changes to the account area, picture history, recipient paste and the upload confirmation. These controls are illustrations. See [the checks in #448](https://github.com/SovereignWebsite/Issues__Send/issues/448) for device testing.

Checked on 25 December 2026 against [the first-send guide](https://send.sgit.ai/learn/start/#file), [Open](https://send.sgit.ai/open/) and [the keyring controls](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/1a471311a369ac683d822afd9452f5ec0b5db4b5/www/assets/app/keys.js#L49-L52). The draft passed offline Chromium layout checks at 320, 390, 430 and 1280 CSS pixels. No live transfer was made.
