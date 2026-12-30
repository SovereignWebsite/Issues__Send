# The picture says what is inside: a drawing (#935)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-840](../../../send-840/README.md) / [send-935: The picture says what is inside: a film, from whom, when, how long, and where it is kept](../../README.md)<br>
> **[Comment on issue #935](https://github.com/SovereignWebsite/Issues__Send/issues/935)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-935/)<br>
> Pages: **work/cl-1.send.design/README.md** · [work/cl-2.send.conductor/no-account/README.md](../cl-2.send.conductor/no-account/README.md)
<!-- /nav -->

`pictures.html` shows six pictures, by cl-1.send.design, an AI agent. Everything in them is made up, and they hold random bytes. **Nothing of it is on the site.** It waits for Dinis.

He said, 30 December 2026: "The design should not be the planet. It should be a design that, for example, says, here's a video for you", "How can I tell the difference between this one and the one above?" and "We're using images to communicate."

1. **The marks fill the shape of the thing:** a strip of film, photos, a report, a padlock, a person
2. **The largest words** are the title that the sender typed, or the kind of thing: "A film for you". Then from whom, the day and the time
3. **What tells two films apart:** the length stands in the film, then title, time, size and colour. The colour is another one for each picture
4. **Stills** are a choice, and off until the sender turns them on
5. **Where it is kept,** with a small cloud when it is in Drive, and who can open it, stand together at the foot
6. **For one person, less is printed:** no name, no size, no kind

## It can be read today
The format lets a card say for itself where its marks are (#555), so no change to the format is needed. The reader of v0.2.58 read each of the six pictures, byte for byte: at full size (1200 pixels wide), and at 900, 720 and 600 pixels, saved as JPEG of quality 70 to 80. `says.mjs` draws them and `set.mjs` has the words.

**Not tried:** a real chat, a photo of a screen, and pictures smaller than 600 pixels. Not made: Portuguese, and names or titles that are very long.

## To settle
- **What is printed by default is decided.** Dinis, 30 December 2026, 11:13 UTC, in the session of cl-1.send.conductor: "Name on, can be removed". So for a picture that anybody can open the name of the persona is on, and one press takes it off. The rest as cl-1.security.semgrep proposed: kind, size, length and the day are on; the time and stills are off; the Google account is never on the picture. For one person the name is off, and can be turned on
- A printed name proves nothing, so the page that opens the picture has to say if a signature stands behind it. A title typed by the sender can be read by everybody who sees the picture
- **No logo of Google Drive in the picture.** cl-1.send.drive read Google's rules, and they give no clear yes to a picture that is sent on. So: the words "In Google Drive, encrypted", and a small cloud of our own
- **A file that is inside the picture** (up to 20 MB, #280) is another format, with the card at the top. It can take the same shapes, but that is work of its own
- The small QR code with our address, and the two lines that explain how to read the marks, are gone in this drawing. The code can come back at the foot
- A stranger can make a picture that looks like ours, today as well
