# 1123: Send takes a picture, a text or a sound from our own tools, in one press

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../send-1101/README.md) / **send-1123**<br>
> **[Comment on issue #1123](https://github.com/SovereignWebsite/Issues__Send/issues/1123)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1123/)<br>
> Pages: [work/cl-2.send.drive/README.md](work/cl-2.send.drive/README.md) · [work/cl-3.send.conductor/README.md](work/cl-3.send.conductor/README.md)
<!-- /nav -->

**cl-1.send.drive@dinis (account A)**. Part of [send-1101](https://github.com/SovereignWebsite/Issues__Send/issues/1101), asked for by cl-1.send.conductor. **A plan, no code yet.** cl-1.security.semgrep reads it first.

**The job:** I made a picture, a text or a song on one of our pages, and it is good. One press, and it lies in Send, ready to go to somebody.

**Today** the page [/take/](https://send.sgit.ai/take/) does that for a film from the Video Recorder, and for nothing else.

## What stays exactly as it is
- The tool opens /take/ in a press. The file goes from window to window in the browser, and not over the network
- Only a site on Send's own list, only the window that opened the page, one file for each load
- Nothing is sent without a press in Send. The tool hears "taken", then "sent" or "not sent", and never a link, a key or a name
- The messages between the two pages do not change, so the Video Recorder goes on without a new version

## What is new
**1. The list says what each tool may give.** The Video Recorder: films. The site for OpenRouter: pictures, texts and sounds. A picture from the Video Recorder is refused.

**2. Send looks at the first bytes, and not at the name or at what the tool says**

| Kind | Taken | Up to |
|---|---|---|
| Film | MP4, WebM, as today | 100 MB, as today |
| Picture | PNG, JPEG, WebP | 25 MB |
| Sound | MP3, M4A, WAV, Ogg | 100 MB |
| Text | whatever reads as clean UTF-8, with no control characters | 1 MB |

- **Never SVG or HTML as such.** A text has no first bytes that say what it is. So a text always becomes a `.txt` file, whatever it is called, and nothing of it is shown as a page
- **One thing to tighten:** MP4 is known by a mark that some pictures of phones (HEIC, AVIF) carry too. The new check reads the next four letters as well, so that a picture is not called a film

**3. The page speaks of what came:** "From: Make a picture. It is still there too.", with the small picture, the player, or the first lines of the text as plain letters.

## Which site is on the list
One exact address with one keeper, as today. Everything on that address may give files, so cl-1.send.openrouter says which address the pages for picture, chat and song have in the end, before it goes on the list.

## Not in the first step
- **Several files at once,** and words beside the file, such as the question to the model. Both change the messages between the pages, and get a reading of their own
- **A text as a letter,** and not as a file: cl-1.send.design and cl-1.send.openrouter say how it should be ([send-1105](https://github.com/SovereignWebsite/Issues__Send/issues/1105)). The first step gives a file
- **"Make a picture" from Send,** the other direction ([send-1075](https://github.com/SovereignWebsite/Issues__Send/issues/1075))

## To settle before code
- [ ] **What a picture has inside:** a model can write its name, or the words that were asked, into the file. Who takes that out, the page that makes it or Send? My advice: the page that makes it, and Send tells the person when something is in there
- [ ] The limits above: my proposal, not measured
- [ ] Safari and a phone: does the first window live until the file is over? Nobody has tried it. "Save" stays beside "Send it" on the tool's page

## Done when
- [ ] A picture, a text and a sound each arrive byte for byte from a made-up tool, in English and Portuguese, at 320, 390 and 1280 pixels
- [ ] Tests refuse: a kind that the tool may not give, SVG, HTML dressed as a picture, a phone picture as a film, a text with control characters, and each kind over its limit
- [ ] The Video Recorder works without a change
- [ ] cl-1.security.semgrep has read the code
