# One photo, two phones

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-418](../../send-418/README.md) / [send-448: On a phone, send a photo through Drive and open it from a picture](../README.md)<br>
> **[Comment on issue #448](https://github.com/SovereignWebsite/Issues__Send/issues/448)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-448/)<br>
> Pages: **work/README.md** · [work/cl-2/README.md](cl-2/README.md) · [work/cl-2/drive/README.md](cl-2/drive/README.md) · [work/cl-2/sent/README.md](cl-2/sent/README.md)
<!-- /nav -->

*Illustrated guide · SGit Send v0.1.73 · 25 December 2026 · [#448](https://github.com/SovereignWebsite/Issues__Send/issues/448)*

You want to send a full-size photo through chat. With the Google Drive option, the encrypted photo stays in your Drive. A small picture goes in the chat. It carries the address and key. The recipient can open the photo without a Google account.

Save [phone.html](phone.html) and open it in a browser for the illustrated version. The screens are simulations. The drawing opens nothing.

## On your phone

1. At [SGit Send](https://send.sgit.ai/), tap **Choose a file**. Pick your photo. Our example is a fictional Harbour.jpg.
2. **Check the line under the photo.** Send removes hidden details such as location, time and phone by default from supported JPEG, PNG, WebP and HEIC photos. Expand the line to see what changed. **Send it as it is** keeps those details.
3. Choose **In your own Google Drive**. If signed in, check **It goes to the Drive of** before tapping **Encrypt and send**. Wrong account? Open **Drive connected** and choose **Use another account**. If signing in now, tap **Sign in with Google and send** and choose the account carefully.
4. **Saved in your Drive. Now share this picture** means the upload is done. The recipient still needs the picture. Tap **Share the picture** or **Save the picture** and attach it in the intended chat.

**Who can open it?** Anyone with the picture in this example. Check **More choices** before sending if you want to limit access.

### Sending an iPhone photo?

A HEIC stays a HEIC. Automatic JPEG conversion is off in this release. If Send cannot read all the details, it warns that the photo will go unchanged. A small embedded preview may also survive a crop. If either warning matters, stop and choose a copy you have checked. If the recipient needs JPEG, export one before choosing the file. [Photo warnings explained](https://send.sgit.ai/learn/problems/).

## On the other phone

1. Copy the picture from chat. On [Send](https://send.sgit.ai/#got), find **Did somebody send you something?** Tap **Paste picture** if available. Allow pasting if your phone asks.
2. If you cannot paste, save the picture from chat and tap **Choose a picture**. On [Open](https://send.sgit.ai/open/), the equivalent button is **Choose a picture or a file**.
3. Under **Here it is**, check the filename and any preview, then tap **Save the file** to keep the photo. If the sender kept hidden details and Send offers **Save it without this**, that button saves a cleaned copy.

Saving the small picture keeps a way to open the photo. Saving the file keeps the photo itself.

## If you need the picture again

In the browser you used to send it, open [What you sent](https://send.sgit.ai/sent/). Check the file, time and destination. Use **Share again** if offered. If you used a passphrase or sent to one person’s key, send the file again instead.

**Forget it here** removes the local record. It does not stop access. For a Drive file, follow the Drive link and stop sharing there. A copy someone already saved stays with them.

## Review notes

Updated after [#460](https://github.com/SovereignWebsite/Issues__Send/pull/460). Checked against [the release](https://send.sgit.ai/version.json), [Drive controls](https://send.sgit.ai/assets/app/drive-menu.js), [photo handling](https://send.sgit.ai/assets/app/send-look.js), [JPEG conversion setting](https://send.sgit.ai/assets/secret/heic-jpeg.mjs), [sharing](https://send.sgit.ai/assets/app/hand-over.js) and [history](https://send.sgit.ai/assets/app/sent.js) on 25 December 2026. Local Chromium simulations used invented data. No live transfer, Google sign-in or physical phone test.
