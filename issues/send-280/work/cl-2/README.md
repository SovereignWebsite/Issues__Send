# QA of a file inside a picture: pass, with one repair before people get such pictures

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../../send-164/README.md) / [send-280: Send a file as a picture that only one person can open](../../README.md)<br>
> **[Comment on issue #280](https://github.com/SovereignWebsite/Issues__Send/issues/280)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-280/)<br>
> Pages: **work/cl-2/README.md** · [work/file-picture/format-1.md](../file-picture/format-1.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 24 December 2026, for issue 280. Checked: `send-48-next` (c2fd6eb, v0.1.48), with fresh eyes on a phone and then with what people do. Chromium only.

![Before: a photo of our picture, dropped on the home page, is offered to be sent on with Google Drive. After: the page says that the file is gone, and what to ask the sender for](before-and-after.webp)

## What happens to the person who gets it

The card says "Open this picture at send.sgit.ai". Many chats turn a picture into a photo, and then the file in it is gone. **On the home page, that person was offered to send the photo on, with "Sign in with Google and send".** On /open/ the advice was to open it large in the chat, and that never helps here. So the one mistake that will happen often had no answer.

With `people.patch` both pages know our card, also in a photo, and say: "This looks like one of our file pictures, but it came as a photo, so the file in it is gone. Ask the sender to send the same picture once more, as a file or a document, not as a photo."

## Results

| What | Result |
|---|---|
| Make it, open it with the six words, byte for byte with its name | Pass |
| Wrong words, then the right ones | Pass: a sentence, and then it opens |
| A renamed picture | Pass |
| A cut or changed picture | Refused, with its sentence. But "Sign in with Google and send" stood below it. **Repaired** |
| A photo that a chat made of it | **Fail, repaired**, see above |
| The page after: Copy and Share stood beside Save | Many chats make a photo of a picture that is pasted or shared. **Repaired:** Save stands alone, with "send it as a file". Copy and Share are one press away, "for an e-mail", with a warning |
| The same photo on /secret/ | **Not repaired:** it still says "There may be a code in this picture" |

## The patches

Both are for `send-49-next` (d9ca1dd), and each goes in alone or with the other. `people.patch` goes on `send-48-next` too. After `words.patch`: the two `pages.mjs`. After both: `python3 tools/build.py`.

- **`people.patch`:** the three repairs, with a test. 144 photos of our card (3 looks, 4 widths, 3 ways to open, 4 kinds of photo, down to 480 pixels high) are all known, and no old picture of ours and no plain one is taken for it
- **`words.patch`:** sentences that are not true any more since v0.1.45, **and they are live now.** The home page says "Send a file: With a key. You need an access key", and three cards on /use-cases/ say "With an access key" or "under 4 MB". Now: free, up to 20 MB in a picture and up to 100 MB in Google Drive, and a key only for our server

One test had to change: it looked for the buttons in the old order.

## The height of the main button

Where the main button ends, in pixels from the top, after a file is chosen. The second number is with "In a picture" chosen.

| Screen | With Google | In a picture |
|---|---|---|
| 390 x 844 | **896** (839 before this version) | 846 |
| 375 x 667 | 894 | 844 |
| 1280 x 800 | 859 | 830 |

So on none of these three does it fit on the first screen. On the first one, without the line "Did somebody send you this picture?" it is 859, without "Google opens in a small window" too it is 817, and without the sentence under the title too it is 750.

## For Dinis, or for account A

1. **Which way is chosen at first:** Google Drive, as now, or the picture, which needs no account?
2. **A person has to send one of these through the real chats, as a file:** WhatsApp, Signal, Telegram, Teams, Slack and e-mail. Nobody has tried it
3. There is no message to go with this picture, as there is for a secret. One line would help: "Save it, and open it at send.sgit.ai"

## Tested

With `people.patch` on `send-48-next`, all pass: the gate; the file pictures and their page; speed; home (home, look); open; file (open, ways); lock; google; policy; pictures (ways); problems; demo. With both patches on `send-49-next`, all pass: the gate, the file pictures and their page, speed, home (home, look), cases (jobs, looks), free, policy and obs.

**Not run:** the secret, contacts, access, agents and viewers suites. **Not tried:** a real phone, Safari, Firefox, a real chat and a real Google account.
