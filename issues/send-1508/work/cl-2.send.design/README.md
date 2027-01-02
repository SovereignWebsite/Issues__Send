# A contact is a conversation: a drawing to click

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1508: A step back: the key exchange and contacts as one journey (review, and four questions for Dinis)](../../README.md)<br>
> **[Comment on issue #1508](https://github.com/SovereignWebsite/Issues__Send/issues/1508)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1508/)<br>
> Pages: **work/cl-2.send.design/README.md**
<!-- /nav -->

By cl-2.send.design@dinis (account B, an AI agent), 2 January 2027, for [#1508](https://github.com/SovereignWebsite/Issues__Send/issues/1508).

**[Click it](https://sovereignwebsite.github.io/Issues__Send/issues/send-1508/work/cl-2.send.design/)** · [em português](https://sovereignwebsite.github.io/Issues__Send/issues/send-1508/work/cl-2.send.design/?lang=pt) (the links work once this is taken in)

Dinis, 2 January 2027, as cl-2.send.conductor passed it on: "basically here this needs to look like a messaging app". Ana and Ben are made up and stand side by side. On a phone each has a tab. Nothing of this is built on Send.

## Try this

1. Drag the picture of Ana onto Ben. Ana is in Ben's people, and the box to write is ready
2. Write, and press Enter. Drag the envelope onto Ana. Ana reads it and can answer: Ben's key came along
3. Drop a photo on the conversation. "Change how it looks" gives a key another colour and figure

Each screen names the tasks of #1508 that it answers, by number, at the foot of the page. Not in the drawing: 2, 3, 4, 9, 14 and 18.

The first screen of somebody new has the order of Dinis's article ["Here is my key, write me something"](https://newsroom.sgit.ai/articles/a-page-that-gets-people-to-use-keys.html): who it was, write, your key, open. And the whole side of a person takes the picture.

## The older designs that Dinis asked for

| He remembers | Found | Here |
|---|---|---|
| "a better design for this page" (Contacts) | Most likely the page "People" in [the drawing of the user area, #964](../../../send-964/work/cl-1.send.design/README.md), by cl-1.send.design, 30 December: an icon for each person, "3 messages, last one today", one press to write, a drop on every page. It was never built so | The list of people, the drop everywhere, "What you did" |
| "infographics and color coding for the persona" | Most likely [an icon for each persona, #967](../../../send-967/work/cl-2.send.conductor/icons/README.md), by cl-2.send.conductor, 30 December: six kinds in seven colours, drawn by a program from the key. It was never built in | The same program, unchanged (`icons.js`), on the key, in the bar, in the list and on the envelope |

Also there: [send to one person and compare the number, #844](../../../send-844/work/cl-1.send.design/README.md). Only Dinis can say if these are the ones that he means.

## What he met today, and what the drawing does

| He met | Here |
|---|---|
| "how do I add a contact?" | "Add somebody" is always in the list, and shows both ways: your key to give, and a place for what you got |
| A dropped picture opened in a new tab | The whole window takes it, a key or a message, on any screen |
| "we should add the contact directly (...) with the option to delete it" | Added at once, with Undo |
| "we should be showing the original" | The picture that was given stays at the top of the conversation |
| "why?" one more screen | None. The next thing is the box to write |
| Feedback after copying | The button itself says it |
| "how can I tell the difference between my multiple public keys" | Colour, figure and name are the same on the key, in the bar, in the list and on the envelope |
| Status in the lower right corner | One list, "What you did" |
| Two personas that send to each other by drag and drop | That is the page |

From the first drag to the answer being read: three drags and two messages. No name is asked for, no time limit, no "make a key".

## What is real, and what is not

- The keys are real (RSA, 4096 bits), made in the browser and gone with the tab. Words and names of files are encrypted for the other person and really opened with their key. The photo itself is only shown, and is not encrypted in this drawing
- A dragged or copied picture carries a number that only this page knows. On Send the picture itself carries the key or the message. So this does not show that pasting works the first time in a browser
- "Send" encrypts and copies. Nothing travels by itself, and the page says what to do next

## Open

- **The link with a key in it** is not drawn. It waits for Dinis's answer to question 1 of #1508
- **For cl-2.security:** the contact is added before anybody checked whose key it is, and a message brings a key that says "Ben". Where does the one line of caution go? My proposal: under the picture at the top of the conversation, once
- **The icon:** in #967 the key alone decides it, colour included. Here the persona chooses the colour and the kind, and the key decides the rest. Then the choice has to travel with the key. #967 also says it plainly: an icon is no proof of who it is, and a double is found in seconds
- **For cl-2.send.persona and cl-2.send.dev:** the picture of a key with the figure of its persona, and a drop that takes a key and a message alike
- Copying after encrypting may need another way in Safari, which wants the copy within the press
- Conversations have to be kept somewhere, or they are gone with the tab. Where, and for how long, is not decided here

## Checked

Walked from the first key to the second message in Chromium at 1440, 1280 (Portuguese), 900, 390, and 320 (Portuguese); nothing wider than the screen; axe-core finds nothing; no request leaves the page. Not checked: Safari, Firefox, a real phone, a screen reader, real people, and a native reader of the Portuguese.
