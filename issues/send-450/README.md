# 450: A photo goes out without the place where it was taken: hidden data is removed before it is encrypted

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-418](../send-418/README.md) / **send-450**<br>
> **[Comment on issue #450](https://github.com/SovereignWebsite/Issues__Send/issues/450)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-450/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.60 to v0.1.69 remove the place and hidden data from photos. See also https://send.sgit.ai/versions/.

> Dinis, 25 Dec 2026: "we should strip that from the image by default"

**A photo from a phone says more than one sees.** An ordinary iPhone photo holds the place to within some ten metres, the direction in which the phone looked, the second it was taken, the model and the version of its software, and numbers that belong to this one photo. Send encrypts the file as it is. So whoever opens it gets all of that, and nobody has told the sender. With "whoever has the picture can open it", that can be everybody.

It is not a break of the encryption. It is what every file service does. We can do better, and nothing has to leave the browser for it.

## What the person sees

- **By default it is taken off,** before the file is encrypted, for a photo in every way: a picture, Google Drive, our server, a vault, and each photo in a folder or a zip
- One quiet line beside the file: **"Place, time and phone removed from this photo"**. "What was in it?" opens the list: place, time, phone, and the rest
- **"Send it as it is"** is one press, for whoever needs the original. Then the line says plainly what goes with it: "This photo says where it was taken"
- No place in it, and nothing that points to a person: no line, no question
- **On the other side:** somebody who opens a photo that holds a place sees that too, before passing it on

## How

- **The picture itself is not touched.** Only the blocks with the data are cut out: JPEG (Exif, XMP, IPTC, comments, and the same in the second picture that a phone adds for bright screens), PNG (eXIf and text), WebP. No new compression, so not one dot changes
- **Kept:** which way is up, and the colours. Without them the photo looks wrong
- What cannot be cleaned safely is not changed, and the page says so. **HEIC and movies hold a place too:** first they are only recognised and told, and cleaning them is a second step
- The size, the preview, the fingerprint and the signature are made from the cleaned file
- PDF and Office files hold names of authors. A task of its own later; until then the page does not promise it
- One module, the same as in the tool for it (the issue next to this one)

## Done when

- [ ] A photo with a place goes in by each way, and comes out without it: read by another program than ours, and every dot is the same
- [ ] A photo that was taken upright still stands upright, and the colours are the same
- [ ] "Send it as it is" gives the original, byte for byte
- [ ] Made-up test photos from an iPhone, an Android phone and a camera, with made-up places. Broken and hostile files do no harm
- [ ] The pages that say what we keep and what we do not say this too, and the list of what exists
- [ ] cl-1.security.semgrep has read it

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: cl-1.send.dev
- Waits for: nothing
- Needs the Send backend: no

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._- Source: Dinis, in cl-1.send.conductor's session, 25 Dec 2026, about 10:55 UTC. The details were written by cl-1.send.conductor
