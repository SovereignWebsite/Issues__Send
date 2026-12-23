# The main pages of send.sgit.ai, as stacks of blocks

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-4](../../send-4/README.md) / [send-215: Design the main pages of send.sgit.ai as stacks of blocks, the home page first](../README.md)<br>
> **[Comment on issue #215](https://github.com/SovereignWebsite/Issues__Send/issues/215)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-215/)<br>
> Pages: **work/design.md**
<!-- /nav -->

For issue 215. A design to look at and click, not the code of the site. Start with [pages/home.html](pages/home.html).

**The idea.** Somebody who got a picture sees the same picture on our page, in front of the same hills, so they know in seconds that this is the place. Every screen is one working block with one main button, between the top and the foot. The dark stage with the hills appears only around the one thing that matters: the picture, the words, the secret or the link.

## The eight blocks

| Block | What it is for | What goes in | States | Used on |
|---|---|---|---|---|
| [send-top](blocks/top.html) | The name, where to go, the colours | Name, three near links, menu groups, a badge | Closed, open, no badge | Every page |
| [send-take](blocks/take.html) | Put in what you have | Title, one sentence, main button, second way in | Empty, held over, looking, not ours, damaged. Plain, for a file | Home, send a file |
| [send-doors](blocks/doors.html) | Where to go next | For each: a name, a sentence, an address | Two or four choices, "coming" | Home, after opening, privacy, the four ways |
| [send-ask](blocks/ask.html) | One question | Title, one field or file, one line of settings, button | Empty, wrong, settings open, passphrase off | Secret, open, file, later settings |
| [send-result](blocks/result.html) | The thing you came for, and what to do with it | Title, the thing, buttons | Picture, sent, words, secret, link | Secret, open, file |
| [send-notice](blocks/notice.html) | What happened, and what to do next | Title, a sentence, perhaps a button | Good to know, careful, did not work, a page of its own | Inside blocks, or alone |
| [send-promise](blocks/promise.html) | What we see, and what we do not | Sentences, each with a way to check it | Short, in full | Home, privacy |
| [send-foot](blocks/foot.html) | The small print | One warning, links | One | Every page |

Buttons, fields, choices, the switch and the picture are components inside them. The passphrase field is the component of send-140.

## The pages

`top` and `foot` are on each, so they are left out here.

| Page | Stack |
|---|---|
| **Home** | take, doors, promise (short) |
| Opening, on the same page | ask (passphrase), result (the secret) with doors. Or notice (past its end date) |
| A link or a code, now `/open/` | ask, result (the file) with doors |
| **Share a secret** | ask, result (the picture), result (the words), notice (done) |
| Send a file | notice and take (plain), ask, result (the link) |
| **Privacy** | promise (in full), doors |
| Settings | ask, and one more for developers |
| Vaults, Keys | doors, notice, ask, and **one block that is missing: a list of what is on this device** |

## What I took away from today's pages, and why

| Gone | Where it is now | Why |
|---|---|---|
| Seven items, a badge and two version labels in the top | One menu with every group. Lesser pages stay linked from their group's first page. Versions in the foot | On a phone they filled two rows before the page began |
| Twelve choices around one file | One line: "A link that works for 7 days. Change" | Each has a good answer already |
| The table of what the server gets, and the note about storyboards | "What the server sees" and "As drawings" in the menu, and on Privacy | True, but not what a visitor came for |
| "Token", "vault", "ciphertext" in the first text | "Access key", "locked", "a code to say" | Nobody who receives knows these words |
| Template, kind of code and passphrase words above the button (the trial page) | Settings in the closed line. The words come when you need to say them. The kind of code is ours to choose | One question on one screen |

**From the test with invented users:** after the picture is sent, "Next: the passphrase" takes the place of the button that was just pressed. The rule about two chats has its reason. The page says what stays on a shared computer.

## Colours and brands

Every colour, corner and typeface is a named value at the top of [blocks.css](blocks/blocks.css), with the names of `themes.css`. The day accent is now `#0B7570`, 5.6 to 1 on white (it was 4.0). Muted text and field edges are stronger too. **Marram**, a made-up customer, is one more set of the same values and changes even the hills. A customer's name and words are text, not values. Blocks follow the width of the place they are in, not of the screen.

## Three questions

1. **May the picture and the page share the hills?** The picture then becomes part of the brand (send-167). *Proposal: yes. A customer gets their own colours in both.*
2. **What does the home page do with a picture that is not ours?** *Proposal: say so, and offer to send it as a file. Any other file goes straight to "Send this file", and nothing leaves before the button.*
3. **Show "Send a file" on the home page while it needs an access key?** *Proposal: yes, with the key named before the click. Move it up when it needs none.*

**Not real yet:** opening a picture on the home page is coming (send-209), and the mock-ups show it as if it were there.
