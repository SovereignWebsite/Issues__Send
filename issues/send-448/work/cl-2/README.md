# "Paste picture", and "Saved in your Drive. Now share this picture"

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-418](../../../send-418/README.md) / [send-448: On a phone, send a photo through Drive and open it from a picture](../../README.md)<br>
> **[Comment on issue #448](https://github.com/SovereignWebsite/Issues__Send/issues/448)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-448/)<br>
> Pages: [work/README.md](../README.md) · **work/cl-2/README.md** · [work/cl-2/drive/README.md](drive/README.md) · [work/cl-2/sent/README.md](sent/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 25 December 2026, for points 1 and 2 of issue 448.

![On a phone: "Paste picture" on the home page and on the page Open, and the page after a file is saved, with the buttons above the picture](phone.webp)

## 1. Paste where people receive

"Paste picture" stands beside "Choose a picture" on the home page and on [/open/](https://send.sgit.ai/open/). A phone has no Ctrl and V, so until now one had to save the picture first.

| What was copied | What happens |
|---|---|
| One of our pictures | It opens, as one that was chosen |
| Our encrypted text, or a link of ours | The same |
| Another picture | "This is not one of our pictures". Nothing is sent. On the home page one can go on and send it as a file, with a press |
| A text, or nothing | "There is no picture in what you copied", and how to copy one in a chat |
| The browser or the person says no | "Save the picture in the chat, and choose the saved one here" |
| The browser cannot read what was copied | There is no such button, and the old sentence stays |

It reads only with the press, and once. The code, `clip.js`, comes with the press too.

## 2. Say what is left to do

- **The title:** "Saved in your Drive. Now share this picture", or "Saved on the server. ..." It said "It is sent", and nobody was told anything yet. Below it: "Nobody knows of it yet."
- **On a phone the buttons stand above the large picture.** "Copy the picture" was at 832 to 886 of 844 pixels, so one had to look for it. Now 471 to 525, and both buttons are on the first screen of a phone of 375 x 667
- **Who gets the file** presses "Save the file" in place of "Save". The issue says "Save original". With #450 a photo loses its place and time before it goes, so "original" would not be true

## The patch

`paste.patch` goes on `send-58-join` (43f8daf), then `python3 tools/build.py`. **On `send-58-photo` (1d7cd2a) two files do not fit,** `send-file.css` and `pages/open/index.html`, because that branch does not have the changes of `send-58-join`. In both it is a few lines.

/open/ is 20 bytes under its budget of 110 KB, after I made the first comment of `open.js` shorter.

**Tested, all pass:** the gate; six new tests in `test_paste.mjs`, with a line for it in `ci.yml`; open; home (home, look); file (ways, look); viewers; google; lock; inside; speed. One old test looked for "Save" and looks for "Save the file" now.

**Not tried: a real phone.** An iPhone shows a small "Paste" of its own that one has to press again. And some chats copy a smaller picture than they show: a secret can still be read then, and a file inside a picture is lost. The page says so when it sees it. Points 3 and 4 of the issue are not in this.

## The live site, v0.1.56, in a browser inside an app

For issue 430, on 25 December at 11:13 UTC, with the names of LinkedIn on Android and on an iPhone, and with saving, Share and small windows refused. **All pass on both:** the line at the top; the picture shown again after "Save", and it opens as a JPEG with its six words; a file goes in a picture and Google is not offered; a file of 25 MB says how to reach Google Drive; the swap says that the key stays in the app; no errors. It was a program with that name, and not the app.
