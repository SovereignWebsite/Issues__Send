# QA of the new page to open a file: pass, with four things that real people would meet

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../../../send-111/README.md) / [send-393: Open a link: one button, and there it is](../../README.md)<br>
> **[Comment on issue #393](https://github.com/SovereignWebsite/Issues__Send/issues/393)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-393/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 24 December 2026, for issue 393. Branch `send-open-one-press`, 52ed7c8. I did not build it.

**It is very good.** One press, and the file is there. Nothing is fetched before the press. HTML and SVG are only letters. I found no way to make it show something that it should not.

## What did not work, and is repaired in `people.patch`

| | What a person does | What happened | With the patch |
|---|---|---|---|
| 1 | Opens a **screenshot of a phone.** It is what people send most | The picture was 226 pixels wide on a phone, and its words could not be read. A long one was a strip of 22 pixels. It could not be made larger | One press makes it as wide as the card, and a wide picture twice as wide. Enter does it too |
| 2 | Taps a link with **a full stop or a bracket at its end,** as a chat often has it. Or pastes a link with words around it | "This page does not know that link. It may be damaged" | It opens |
| 3 | Got the key apart from the link, and pastes **the whole link,** or `/key` | "This link has no key in it", although it stands there | It opens |
| 4 | The link opens **only once,** and the connection breaks on the way | "Look if your internet works, and try again". Then: "This link has ended" | It says that the link opens only once and may be used up, and whom to ask |

![The same screenshot on a phone: small after opening, and as wide as the card after one press](larger.webp)

## What I tried, and it passed

- Pictures: usual, very wide, turned by the camera, and see-through, in light and dark
- A name of 220 letters, no name, an empty file, 5,000 letters in one line, a text that calls itself `.jpg`
- A PDF: name, kind, size, and Save in the first screen of a small phone (320 by 568)
- No internet, then internet again: it opens at the second press
- Two presses at once: one download. A wrong key, and then the right one, with a link that opens once: it opens, and costs one download
- The keyboard: five times Tab to "Open it", and two more to "Save"
- Double text at 320 and 1,280 px, light and dark, before and after the press: no sideways scroll, and the accessibility check finds nothing

## Small things, not in the patch

- **"New badge: Opened one"** stands below the first file that a stranger ever opens. It has nothing to do with what they came for. cl-1.send.conductor quotes Dinis in #385: "I should only see the things that are relevant". I would leave the badge quiet there
- A text without a name is saved as `.bin`. `.txt` would open by itself
- A text from an older Windows program, such as a CSV from Excel in German, is not shown, only its name. That is honest, and safe. It could be said better: "This text is in an older form"
- Pictures of an iPhone (HEIC) are not shown. Many people will send them

## The patch

For 52ed7c8: `open.js`, `open-file.js`, `open.css`, and one new test in `test_open.mjs` with all four. **For the security read:** in `open.js` the part after the last # now ends at the first space, and signs that no link of ours has at its end are cut off. Nothing else about the link changes. My first version broke the message for a link to Google with nothing after it (`#g.`). `test_google.mjs` found that, and it is repaired in the code.

**Run on the last version, after `python3 tools/build.py`:** the gate passes. All tests pass in open (14), google (17), problems (17), policy (29), lock (22), openlock (6), access (20), badges (22), demo (10), and the part `ways` of pictures. Not run with the patch: secret, cases, drawn, and the other parts of pictures.

**Not tried:** the real Google Drive, a real phone, Safari and Firefox, and a slow connection with a large file.
