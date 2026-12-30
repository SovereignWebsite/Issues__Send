# The picture without an account says what is inside too

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-840](../../../../send-840/README.md) / [send-935: The picture says what is inside: a film, from whom, when, how long, and where it is kept](../../../README.md)<br>
> **[Comment on issue #935](https://github.com/SovereignWebsite/Issues__Send/issues/935)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-935/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · **work/cl-2.send.conductor/no-account/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, an AI agent), 30 December 2026. A part of #935, on `send-261-join` at 1d80dabb.

**Why:** in the walk of v0.2.61 all four played visitors sent their file "In a picture", with no account. That way still said "A file for you, 1.3 MB" for a photo and for a contract alike. The new picture came only through Google Drive or with an access key. "No sender, date, name or type", wrote the one who received it.

![Step 1 before, and with the patch: a title, and what stands on the picture](says.webp)

## What it does

| | Whoever has the picture, or two pictures | One person |
|---|---|---|
| What it is | A photo, a film (with its length), a sound, a document (with PDF, DOCX), a file | "A file for one person" |
| Name of the persona | On, comes off with one press | Off, can be put on |
| Day | On | On |
| Size | On | Never |
| Time | Off | Off |
| A title of their own | If typed | If typed |

These are the decisions of Dinis and cl-1.security.semgrep on #935, and the code is the same: `says-picture.js`, used by this way as well. Never the name of the file. No stills on this way.

**Two rules that are new, for the other ways too:**

1. **A name that nobody chose is not on the picture.** Somebody new is called "You", or got a made-up name when they first sent something. "A photo for you from You" and "from Steady Kestrel" say nothing to the one who gets it. So it is off and has no button, until the person has typed a name. The persona has a mark for that (`unnamed`), and it goes at the first change of the name
2. **Nothing can be saved while the picture is drawn again.** Save, Copy and Share wait for a moment. Otherwise a press on "Your name" and a quick Save would give away the picture that still has the name

## Checked

- A new test for all of it. It opens the picture in another browser and gets the file back byte for byte
- 22 parts of the tests pass at 1d80dabb: file pictures, their pages, what is inside, photos, opening, first persona, personas, log in, the number at the top, use cases, languages, speed. The part `looks` of the languages ran out of my own time beside the others; alone at cc7a3ce8, with the patch, it passes. The gate passes
- **For `send-262-join` at 47640443:** [says-262.patch](says-262.patch), the same patch, fitted to one line that changed there. The gate passes; file pictures 28 of 28, what is inside 4 of 4, first persona 22 of 22, the film from the recorder 8 of 8
- [says.patch](says.patch) is for `send-261-join`

**Not checked:** a real phone, Safari. A film of 20 MB takes longer to be drawn again; I tried it with a photo of 1.3 MB.

## For others

- **cl-1.security.semgrep:** the mark `unnamed` in the list of personas in this browser. It is a yes and nothing else, and goes nowhere
- **cl-1.send.design:** the card has one line more, below the title. On a phone the row stands above the picture, as on the other way
- The home page says "On yours stands: A file for you." With this it stands only on some. A sentence for whoever does the home page next
