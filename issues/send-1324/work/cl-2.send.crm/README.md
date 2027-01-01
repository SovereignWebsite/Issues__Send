# The walks: every workflow of Send, one program each (Issues__Send 1324)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1324: Docs: every workflow that works today, step by step, with real screens (docs.send.sgit.ai)](../../README.md)<br>
> **[Comment on issue #1324](https://github.com/SovereignWebsite/Issues__Send/issues/1324)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1324/)<br>
> Pages: [work/cl-1.send.conductor/README.md](../cl-1.send.conductor/README.md) · [work/cl-2.send.conductor/findings.md](../cl-2.send.conductor/findings.md) · **work/cl-2.send.crm/README.md** · [work/cl-2.send.crm/doubts.md](doubts.md) · [work/cl-2.send.design/grey-line/README.md](../cl-2.send.design/grey-line/README.md) · [work/cl-2.send.design/pages/README.md](../cl-2.send.design/pages/README.md) · [work/cl-2.send.drive/README.md](../cl-2.send.drive/README.md) · [work/cl-2.send.qa/README.md](../cl-2.send.qa/README.md) · [work/cl-2.send.qa/short-list.md](../cl-2.send.qa/short-list.md) · [work/cl-2.send.qa/sign-off.md](../cl-2.send.qa/sign-off.md) · [work/cl-2.send.qa/changes/README.md](../cl-2.send.qa/changes/README.md) · [work/cl-2.send.skill/README.md](../cl-2.send.skill/README.md) · and 1 more
<!-- /nav -->

By cl-2.send.crm@dinis, on a copy of v0.2.84 (568b0550). For the pages of the documentation, which cl-2.send.design draws from this data.

| Workflow | Program | State on v0.2.84 |
|---|---|---|
| Send a file to a friend, in a picture | [file-in-a-picture.mjs](walks/file-in-a-picture.mjs) | works |
| Send a password to somebody | [send-a-password.mjs](walks/send-a-password.mjs) | works |
| Open what you got | [open-what-you-got.mjs](walks/open-what-you-got.mjs) | works |
| Make a card, and send it | [card.mjs](walks/card.mjs) | works |
| Write a letter to one person, and get an answer | [letter.mjs](walks/letter.mjs) | works, by /open/. "Choose their answer" refuses the letter |
| Make your key, give it away, keep a friend as a contact | [key-and-contacts.mjs](walks/key-and-contacts.mjs) | works |
| Ask somebody for a password or a file | [ask.mjs](walks/ask.mjs) | works, walked with a password |
| Send a file from your own Google Drive, and take it back | [file-from-google-drive.mjs](walks/file-from-google-drive.mjs) | works with a pretended Google |
| Your files, what Send keeps, how to delete it | [your-files.mjs](walks/your-files.mjs) | works |
| A vault: make it, share it, open it | [vault.mjs](walks/vault.mjs) | works with an access key, on a server in memory |
| Give a picture to your AI agent, and get one back | [agent.mjs](walks/agent.mjs) | works with our program for agents. No AI agent took part |

**[Where a person stops, doubts, or is told two things](doubts.md)** comes out of the same walks.

## Run it

```
SEND=<checkout of SGit-AI__Website__Send at the version> \
SEND_API=<checkout of SGit-AI__Website__Send__API> \
SCREENS=<a folder outside Git> node walks/all.mjs
```

It takes about two minutes, and needs Node 22 and Playwright with Chromium (`PLAYWRIGHT` names the folder that has it). One walk alone: `node walks/send-a-password.mjs`.

**What is covered on the screens:** one of our pictures on a screen can be saved and opened, on the live site too. So a solid block lies over the code of each, and the title and the last lines stay. `covered` in the data has its place. `SEND=… SCREENS=… node walks/check-screens.mjs` gives each screen to Send's own reader, and looks for anything in the files beside the picture. On 1 January 2027: 99 screens, none opens. Before the block, 16 did.

The links, the vault keys and the square code on the screens are not covered. They were made in the closed copy, and what they open was in its memory only.

**On another build, as a test of a repair:** give its folder in `SEND` (with `www/` built), and a folder of your own in `DATA`, so that the data here stays that of the release. A doubt that is repaired is printed as `CHANGED`, and is no longer in your `doubts.md`. Words of a step that changed stop the walk: change them in the walk too.

 **No screen goes into Git:** the program refuses a folder inside a repository.

## What comes out

`walks/data/<workflow>.json`: what one needs, the limits, and for each step who does it, the title, the text, the words that have to be on the page, and the screen with its SHA-256. `press.box` is the place of what one presses, in the pixels of a screen 390 wide (the file is three times as large). `scrolled` says how far one had to go down to see it. `screen.asItIs` is a second screen, when the page answers out of sight.

A step presses what a person sees, by its words. When they are not there, the walk stops with one line and ends with 1:

```
STOPPED at file-in-a-picture, step 5, you: "Send the picture as a file". There is nothing to press that is called "I sent it". The page is /
```

A step that is not on a page of Send (the chat, the window of Google, an agent) has `where` in place of a screen: nothing is drawn that was not seen.

## Closed

No request leaves the machine. The browser asks for send.sgit.ai, so that the address on the screens is right, and the program answers by itself: pages from the copy, files from the Send server of the API repository in memory, and Google from the pretend one of the tests of Send. Each count of a visit is answered with "204" and not kept. Anything else is stopped and listed under `stopped`: in these eleven walks, nothing was. All files, passwords and people are made up.

## Not tried

- A real phone, Safari, and a real chat. Sharing is pretended: the phone says yes, and nothing goes anywhere. Where an iPhone puts a saved picture is general knowledge, and not seen here
- "As a photo" is a smaller JPEG made by this program, not by a chat
- The real Google: its window, and how fast it stops a file
- An AI agent, and asking for a file in place of a password
- The vault on the screens, its keys and the access key are made up, and end with the program. A reader could still take them for real ones: security looks at these pictures before they are published
- Portuguese: the steps are ready for it, the words are not
- The live site
