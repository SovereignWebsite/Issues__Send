# Send a secret as a picture, and open it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../send-164/README.md) / [send-209: Open our pictures on the home page of send.sgit.ai: drop, paste or choose](../README.md)<br>
> **[Comment on issue #209](https://github.com/SovereignWebsite/Issues__Send/issues/209)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-209/)<br>
> Pages: **work/README.md** · [work/secret/send-api-v0.1.1/vendor/qrcode-generator/2.0.4/README.md](secret/send-api-v0.1.1/vendor/qrcode-generator/2.0.4/README.md) · [work/secret/vendor/jsqr/1.4.0/README.md](secret/vendor/jsqr/1.4.0/README.md)
<!-- /nav -->

For issues 178 and 209. **A prototype for review, not a security approval.** Do not use a real secret until 173 is done.

**In one line:** you type a secret and get a picture. You send the picture with a plain link, and say six words another way. The other person drops, pastes or chooses the picture on the same page.

## Run it

```
cd work/209 && python3 -m http.server 8209 --bind 127.0.0.1      then open http://localhost:8209/secret/
cd tests && AXE=/path/to/node_modules/axe-core node --test page.test.mjs
```

The tests need Playwright with Chromium. `PART=reading`, `refusing`, `pictures`, `pages` or `screens` runs one part, 30 to 45 seconds each on our machine, two at a time. `SHOTS=/a/folder` saves every screen.

## What works

All 55 browser tests pass.

- **Two kinds of code:** the colour strip of 166, which new pictures use, and a QR code. The sender finds the choice in one quiet line, "Kind of code". Both open on the same page, by drop, paste, the Paste button or choosing.
- **Sending:** Share is the main button on a phone (when the browser can), Copy on a computer, and Save is always there. The message has the plain address. No screen makes a link or a text that carries the secret. Old ones still open.
- **The picture is read back before we give it.** Some browsers change pictures for privacy. Then the page says so and makes nothing.
- **A message with the next step for each:** not ours, another QR code, damaged, very small, made by a newer page, took too long, cut off, not a picture, a kind we cannot read (HEIC, SVG), too large (over 40 MB or 64 million pixels, checked before it is unpacked), more than one file, nothing in the clipboard.
- **Two codes in one picture:** when they differ, the page says so and opens neither. The same secret twice opens. jsQR often reads none of two QR codes. Then the page says that there is more than one code.
- **Passphrase off:** the page says where it is switched off, and on the last screen, that the picture is the whole secret and stays in chats, photo libraries and their backups.
- **The end date on the card is in UTC, in our own words,** so every browser writes the same.
- **A drop or a paste never loses a secret that is not finished.** The page says to finish first.
- **Nothing sent, nothing kept:** the tests read every request at the server, and watch storage. axe is clean on 19 screens, light and dark, 390 and 1000 px. Keyboard only works.

## What is read, and where it stops

Width of the whole card when it arrives. 10 pictures for each of PNG and JPEG 80, 60, 50 and 40, in Chromium. **A plan number: 320 or wider.**

| Secret | Strip: all read | Strip: first fails | QR code: all read | QR code: first fails |
|---|---|---|---|---|
| 15 letters | 200 and wider | 160, at JPEG 40 | 200 and wider | 160, at JPEG 80 |
| 100 letters | 320 and wider | 240, at JPEG 40 | 240 and wider | 200, also as PNG |
| 240 letters | 320 and wider | 240, at JPEG 40 | 240 and wider | 200, also as PNG |

So the two are about equal, and the QR code reads a little smaller. The strip leaves room for a picture. The tests also read both kinds from screenshots, on dark and on black, as WebP, and in a 6000 x 8000 JPEG. This is a copy of what chats do, and not a real chat.

**The security policy has not changed: nothing was added.** The card is shown as a canvas, and `createImageBitmap` reads a file without an address for it. The price: on a phone, a long press on the picture does not save it. The Save button does.

**No BarcodeDetector.** Many browsers do not have it. One reader behaves the same everywhere.

## Add a kind of picture

One module in `secret/kinds/`, and its name in `KINDS` in `kinds/index.mjs`. The first in the list is used for new pictures. A test adds a third kind this way.

- `draw(ctx, bytes, box)` draws the bytes inside the box. `shape` is `wide` (1000 x 284, with art above) or `square` (936 x 640).
- `read(picture, { quick })` gives a list of all that it can read, or an empty one. `kinds/index.mjs` has the codes for "damaged", "newer" and so on.

An old page cannot open a new kind. So add reading first, and drawing later.

**For the designer (167):** `art.mjs` is the picture above the strip, 1080 x 540. Now it is an evening by a lake, drawn in code in the colours of the strip. `card.mjs` is the rest. The strip has cells of 9 to 14 pixels, never scaled. `templates.mjs` has the words. **The Gmail template shows on the picture,** as 178 says, and its hint tells the sender.

## On the home page of send.sgit.ai: one place for both

Today every file dropped there is a file to send (`assets/app/send.js`, `fileDrop`). Proposed:

| What is dropped, pasted or chosen | What happens |
|---|---|
| One picture, and it is ours | The opening screens, on the same page |
| One picture with a damaged code | "We could not read it", with two buttons: **Choose another picture** and **Send it as a file** |
| One picture that is not ours | "This is not one of our pictures. What do you want to do?" **Send it as a file**, or **Choose another picture** |
| Any other file, or several | As today |

It is safe to look first: nothing is uploaded until the person presses "Encrypt and send".

| File | Change |
|---|---|
| `pages/index.html` | The box says "Drop a file to send, or a picture you got". On a phone, two buttons: "Open a picture" and "Send a file". "Share a secret" links to `/secret/`. Add the opening screens |
| `assets/app/send.js`, `ui.js` | In `fileDrop`, ask `loadPicture` and `readPicture` before a file is listed. Add paste |
| `assets/app/` | `picture.mjs`, `kinds/`, `strip.mjs`, `label.mjs`, jsQR, and the opening half of `secret.mjs`, split out |
| `secret.mjs` | One constant for the address, `https://send.sgit.ai/`. Today it is the page's own address |
| The policy | The home page has none, uses `innerHTML`, and keeps keys in the browser. **Decide first:** make it as strict as this page, or let the home page only send people on to `/secret/`, where they give the picture once more. We propose the first |

The rest of the move (Send API, build, menu) is as in the README of 68.

## What a reviewer should look at first

1. **`take`, `receive` and `openIt`** in `secret.mjs`: from a file to a secret on the screen.
2. **`picture.mjs`:** files made to cause trouble. The browser unpacks the picture, and jsQR reads the pixels. We did not check how well jsQR is looked after.
3. **The card tells people an address.** A false card can name a false one, see 173.
4. **Two codes:** when one can be read and the other cannot, the readable one opens, with no word about the other.
5. **Is it right that the Gmail card says Gmail?**

## Not done

- No real phone, chat app, Firefox or Safari. Sharing was tested with a stand-in, and real phones may drop the message or the picture. **Try this first**
- No test with people, and no designer yet
- The home page is a plan, not code. No security review
