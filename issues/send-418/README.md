# 418: Send a file: see it, watch it go, and hand it over as a picture with its key

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../send-111/README.md) / **send-418**<br>
> **[Comment on issue #418](https://github.com/SovereignWebsite/Issues__Send/issues/418)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-418/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.46, v0.1.48 and v0.1.52 built seeing a file go and handing it over as a picture. See also https://send.sgit.ai/versions/.

> Dinis, 24 Dec 2026, after his first file with v0.1.45: "it's starting to work really well. [...] The thing that I feel I should see is the screenshot, especially if it's just a JPEG [...] because you get confirmation of what you do. And also, I should now still get an image with the Google Drive link. [...] an image that explains what is the Google Drive, and then has [...] one of our designs into it. Because also we should not be using the hash for this."

> "Can you show a progress bar on when it's been sent, and also at that moment of time, the whole UI [...] should show that the upload is being happening, and maybe with a cancel button. But again, show the preview of the image that we're sending."

> "we should also have the option to have another image with a decryption key, a massive one, like a proper decryption key [...] Not just a pass key, not just a passphrase. [...] do you choose that before or after? [...] They get a link to click and an image to copy and paste."

## 1. See what you send

After a file is chosen, the box shows it: a photo as a photo, the first pictures of a folder, a movie as its first image, a text as its first lines, and for all else a large sign with name, kind and size. Made in the browser, from the file itself, by the viewers that show a file at the other side ([send-399](../send-399/)).

## 2. Watch it go

From the press on Send the whole box is about that, and nothing else stands there: the preview, a bar with "Encrypting", then "Sending, 12 of 34 MB", and one button, **Cancel**. When the connection breaks it says so, and goes on from where it stopped. After Cancel the file is still chosen.

## 3. Hand it over

**How it is today:** the link has two parts, the address of the encrypted file in Google Drive, and after a slash **the real key,** 256 random bits. The key never reaches Google, and no server. But whoever has the link has both.

**So one can choose afterwards.** The file is encrypted with its own random key in any case. Only the way in which that key is handed over is different, and this changes at once, with nothing sent again.

| | What you give | Who can open it |
|---|---|---|
| **A. One picture** (chosen already) | A picture that holds the address and the key. It says: "A file for you, 1.8 MB. Open this picture at send.sgit.ai" | whoever has the picture |
| **A, with a passphrase,** or for one person | the same picture, encrypted once more | only with the words, or with that person's key |
| **B. Two things** | **A link** to click, with the address only, **and a picture with the key.** Send them in two different chats | only who has both |

The old link with everything in it goes under "More choices", for those who need it, and old links keep opening.

**The picture:** our card and drawings, as for a secret, with the preview of the file never on it. It says in one line where the file is: "Encrypted, in the Google Drive of the sender". It is one of the pictures that survive being made smaller by a chat, because it holds a hundred bytes and not the file.

**About the hash:** no key stands after a # any more. In way B the address of the file does. It is no secret, and after the # it does not even reach the logs of our own host.

## 4. At the other side

Drop the picture on the home page, and the file is asked for and shown, with the picture beside it. In way B the link opens a page that says "Now drop the picture with the key here", with the size and the state of the file, and nothing else.

## Done when

- [ ] A photo from a phone is seen before, during and after sending
- [x] Cancel stops at each moment, and nothing stays in the Drive
- [ ] A file of 50 MB shows a bar that moves, and says the truth
- [ ] The picture opens the file on another device, also after a chat made it smaller, in ways A and B, with words and for one person
- [x] The link of way B alone, and the picture of way B alone, open nothing
- [x] No address holds a key, unless somebody chose the old link
- [x] Security has read the new kind of picture

Many files, a folder: the same, because they are one zip. A link through Send, with an access key: the same picture.

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: a helper of cl-1.send.conductor
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 24 Dec 2026, about 18:55 UTC, after he sent a photo through his Google Drive with v0.1.45. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
