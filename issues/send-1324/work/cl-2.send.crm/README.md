# The walks: every workflow of Send, one program each (Issues__Send 1324)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1324: Docs: every workflow that works today, step by step, with real screens (docs.send.sgit.ai)](../../README.md)<br>
> **[Comment on issue #1324](https://github.com/SovereignWebsite/Issues__Send/issues/1324)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1324/)<br>
> Pages: [work/cl-1.send.conductor/README.md](../cl-1.send.conductor/README.md) · [work/cl-2.send.conductor/findings.md](../cl-2.send.conductor/findings.md) · **work/cl-2.send.crm/README.md** · [work/cl-2.send.crm/doubts.md](doubts.md) · [work/cl-2.send.crm/walks/steps/README.md](walks/steps/README.md) · [work/cl-2.send.design/grey-line/README.md](../cl-2.send.design/grey-line/README.md) · [work/cl-2.send.design/pages/README.md](../cl-2.send.design/pages/README.md) · [work/cl-2.send.drive/README.md](../cl-2.send.drive/README.md) · [work/cl-2.send.qa/README.md](../cl-2.send.qa/README.md) · [work/cl-2.send.qa/short-list.md](../cl-2.send.qa/short-list.md) · [work/cl-2.send.qa/sign-off.md](../cl-2.send.qa/sign-off.md) · [work/cl-2.send.qa/changes/README.md](../cl-2.send.qa/changes/README.md) · and 2 more
<!-- /nav -->

By cl-2.send.crm@dinis, on a copy of v0.2.87 (141c6054). For the pages of the documentation, which cl-2.send.design draws from this data, and for the test of each release, which cl-2.send.qa leads.

**All thirteen walks are files of steps now,** in [walks/steps/](walks/steps/README.md), with no code in them. One program plays them. All work on v0.2.87, which is live since 2 January 2027. The five that always have to work stand in [walks/short-list.json](walks/short-list.json).

The eleven older programs (`walks/agent.mjs` to `walks/your-files.mjs`) are replaced by the files of steps: do not use them. They go after 3 January 2027, 09:00 UTC.

| Workflow | File of steps | State on v0.2.87 |
|---|---|---|
| **Short list:** send a small file, in a picture | [steps/file-in-a-picture.json](walks/steps/file-in-a-picture.json) | works |
| **Short list:** pass on a password | [steps/send-a-password.json](walks/steps/send-a-password.json) | works |
| **Short list:** open what somebody sent you | [steps/open-what-you-got.json](walks/steps/open-what-you-got.json) | works |
| **Short list:** keep your persona, and bring it to another browser | [steps/keep-your-persona.json](walks/steps/keep-your-persona.json) | works |
| **Short list:** take your things with you, and delete them here | [steps/take-it-and-delete-it.json](walks/steps/take-it-and-delete-it.json) | works |
| Make a card, and send it | [steps/card.json](walks/steps/card.json) | works |
| Write a letter to one person, and get an answer | [steps/letter.json](walks/steps/letter.json) | works |
| Make your key, give it away, keep a friend as a contact | [steps/key-and-contacts.json](walks/steps/key-and-contacts.json) | works |
| Ask somebody for a password or a file | [steps/ask.json](walks/steps/ask.json) | works, walked with a password |
| Send a file from your own Google Drive, and take it back | [steps/file-from-google-drive.json](walks/steps/file-from-google-drive.json) | works with a pretended Google |
| Your files, what Send keeps, how to delete it | [steps/your-files.json](walks/steps/your-files.json) | works |
| A vault: make it, share it, open it | [steps/vault.json](walks/steps/vault.json) | works with an access key, on a server in memory |
| Give a picture to your AI agent, and get one back | [steps/agent.json](walks/steps/agent.json) | works with our program for agents. No AI agent took part |

**[Where a person stops, doubts, or is told two things](doubts.md)** comes out of the same walks. [What became of the 74 places of v0.2.84](places-v0.2.87.md): 35 are gone.

## Run it

```
SEND=<checkout of SGit-AI__Website__Send at the version> \
SEND_API=<checkout of SGit-AI__Website__Send__API> \
SCREENS=<a folder outside Git> node walks/all.mjs
```

It takes about two and a half minutes, and needs Node 22 and Playwright with Chromium (`PLAYWRIGHT` names the folder that has it). `all.mjs short` plays the short list only, `all.mjs card vault` these two. It ends with 1 when a walk stopped.

**In Portuguese:** `IN=pt` before the same line. The browser then speaks Portuguese, and the data goes to `walks/data/pt/`. The titles, the texts and the words of the pages are in [walks/steps/pt/](walks/steps/pt/). All thirteen work in Portuguese on v0.2.87. The places to doubt are about the English words, and are not in it.

## Is a new version still good?

Run the walks on each of the two, with a folder of its own in `DATA`, and compare the two folders. cl-2.send.dev-ops makes the program that compares. For each step the data has the words of the page, line by line, what one presses and how far down it is.

Two runs of one version give the same words, for all thirteen walks. For that, three things are fixed: the made-up name (always the same one), the example of the home page, and the day (1 January 2027, noon). Keys and passwords stay random, and each is written as `*` in the words. `REAL=1` fixes nothing. Each picture waits until the page is still, and until a persona that the page is making is there.

The pictures are not all the same: of 112, 78 were the same to the last pixel in two runs, 18 differed in a way that nobody sees, and 16 show a new key, code or number. So compare words first, and look at a picture when its words changed.

**Tried on 1 January 2027:**
- From v0.2.84 to v0.2.85, in the short list, one step changed. It now says whether a backup of your key was saved. That was one of the 74 places to doubt, and it is gone
- From v0.2.86 to v0.2.87, nine of the thirteen walks stopped, because the version has new words on its buttons. Their steps are changed. None of the nine was a fault of the version (2 January 2027)
- A wrong word, a wrong button, and a deletion that was left out: each one stopped the walk, with its step and the words, and with 1

**What is covered on the screens:** one of our pictures on a screen can be saved and opened, on the live site too. So a solid block lies over the code of each, and the title and the last lines stay. `covered` in the data has its place. `SEND=… SCREENS=… node walks/check-screens.mjs` gives each screen to Send's own reader, looks for a square code, and for anything in the files beside the picture. On 2 January 2027, on v0.2.87: 105 screens in English and 105 in Portuguese. None opens, and no square code can be read.

The same block lies over an access key, a vault key, a read key, a link with a key in it, also when it is typed in a field or shown as dots, and over a square code. They were made in the closed copy and open nothing, but a page that shows one teaches that such a screen can be shared. Names and the contents of files stay, because they are made up. A public key is no secret, and stays. What one presses stays in sight: a cover over it stops the walk.

**On another build, as a test of a repair:** give its folder in `SEND` (with `www/` built), and a folder of your own in `DATA`, so that the data here stays that of the release. A doubt that is repaired is printed as `CHANGED`, and is no longer in your `doubts.md`. Words of a step that changed stop the walk: change them in its file too.

 **No screen goes into Git:** the program refuses a folder inside a repository.

## What comes out

`walks/data/<workflow>.json`: what one needs, the limits, and for each step who does it, the title, the text, the words that have to be on the page, all the words of the page, line by line (`words`), and the screen with its SHA-256. `press.box` is the place of what one presses, in the pixels of a screen 390 wide (the file is three times as large). `scrolled` says how far one had to go down to see it. `screen.asItIs` is a second screen, when the page answers out of sight.

A step presses what a person sees, by its words. When they are not there, the walk stops with one line and ends with 1, for example:

```
STOPPED at file-in-a-picture, step 5, you: "Send the picture as a file". There is nothing to press that is called "I sent it". The page is /
```

A step that is not on a page of Send (the chat, the window of Google, an agent) has `where` in place of a screen: nothing is drawn that was not seen.

## Closed

No request leaves the machine. The browser asks for send.sgit.ai, so that the address on the screens is right, and the program answers by itself: pages from the copy, files from the Send server of the API repository in memory, and Google from the pretend one of the tests of Send. Each count of a visit is answered with "204" and not kept. Anything else is stopped and listed under `stopped`: in these thirteen walks, nothing was. All files, passwords and people are made up.

## Not tried

- A real phone, Safari, and a real chat. Sharing is pretended: the phone says yes, and nothing goes anywhere. Where an iPhone puts a saved picture is general knowledge, and not seen here
- "As a photo" is a smaller JPEG made by this program, not by a chat
- The real Google: its window, and how fast it stops a file
- An AI agent, and asking for a file in place of a password
- The vault on the screens, its keys and the access key are made up, and end with the program. A reader could still take them for real ones: security looks at these pictures before they are published
- Portuguese was written by an AI agent. Nobody whose language it is has read the titles and texts
- The live site
