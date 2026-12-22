# Send a secret as a picture, and open it

For issues 178 and 209. **A prototype for review, not a security approval.** Do not use a real secret until 173 is done.

**In one line:** you type a secret and get a picture. You send the picture with a plain link, and say six words another way. The other person drops, pastes or chooses the picture on the same page.

## Run it

```
cd work/209 && python3 -m http.server 8209 --bind 127.0.0.1      then open http://localhost:8209/secret/
cd tests && AXE=/path/to/node_modules/axe-core node --test page.test.mjs
```

The tests need Playwright with Chromium. `PART=pictures` and `PART=pages` run one half each, at the same time. Each took 40 to 55 seconds on our busy machine. `SHOTS=/a/folder` saves every screen.

## What works

All 43 browser tests pass.

- **Sending:** Share is the main button on a phone (when the browser can), Copy on a computer, and Save is always there. The message has the plain address. No screen makes a link or a text that carries the secret.
- **The picture is read back before we give it.** Some browsers change pictures for privacy. Then the page says so and makes nothing.
- **Opening is the first screen.** Drop, Ctrl or Cmd + V, a Paste button, or choose. Old links and pasted text still open.
- **A clear message with the next step for each:** not ours, another QR code, damaged, very small, cut off, not a picture, a kind we cannot read (HEIC, SVG), too large (over 40 MB or 64 million pixels, checked before it is unpacked), more than one, nothing in the clipboard.
- **A drop never loses a secret that is not finished.** The page says to finish first.
- **Nothing sent, nothing kept:** the tests read every request at the server, and watch storage.
- **axe is clean** on 18 screens, light and dark, 390 and 1000 px. Keyboard only works.

**What is read** (made in Chromium, 10 pictures each, secrets of 15, 100 and 240 letters): all, as PNG and JPEG 80, 60 and 40, at 1080, 800, 640, 540, 480 and 400 wide. At 320 it was 239 of 240. Also screenshots of a phone and a computer with other things around the card, WebP, and a 6000 x 8000 JPEG. This is a copy of what chats do, and not a real chat.

**The security policy has not changed: nothing was added.** The card is shown as a canvas, and `createImageBitmap` reads a file without an address for it. So `img-src blob:` is not needed. The price: on a phone, a long press on the picture does not save it. The Save button does.

**No BarcodeDetector.** Many browsers do not have it, and jsQR read everything above in about 0.1 seconds. One reader behaves the same everywhere.

## Add a kind of picture

One module in `secret/kinds/`, and its name in `KINDS` in `kinds/index.mjs`. Nothing else. The two functions:

- `draw(ctx, bytes, box)` draws the bytes inside the box, 936 x 632 pixels on white.
- `read(picture)` gives the bytes back, or `null`. `picture.pixels(Infinity)` gives every pixel. It throws `EDAMAGED` or `EFOREIGN` when it knows more.

**The colour strip goes there** (166). A test does this with a pretend strip: both kinds then open, on one page. The first in the list is used for new pictures. An old page cannot open a new kind, so add reading first, and drawing later.

`card.mjs` is only the drawing of the card, for 167. `templates.mjs` has the words. **The Gmail template now shows on the picture,** as 178 says, and its hint tells the sender.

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
| `assets/app/` | `picture.mjs`, `kinds/`, `label.mjs`, jsQR, and the opening half of `secret.mjs`, split out |
| `secret.mjs` | One constant for the address, `https://send.sgit.ai/`. Today it is the page's own address |
| The policy | The home page has none, uses `innerHTML`, and keeps keys in the browser. **Decide first:** make it as strict as this page, or let the home page only send people on to `/secret/`, where they give the picture once more. We propose the first |

The rest of the move (Send API, build, menu) is as in the README of 68.

## What a reviewer should look at first

1. **`take`, `receive` and `openIt`** in `secret.mjs`: from a file to a secret on the screen.
2. **`picture.mjs`:** files made to cause trouble. The browser unpacks the picture, and jsQR reads the pixels. We did not check how well jsQR is looked after.
3. **The card tells people an address.** A false card can name a false one, see 173.
4. **With the passphrase off, the picture is the whole secret,** and it stays in chats, photo libraries and their backups. The page does not say the last part yet.
5. **Is it right that the Gmail card says Gmail?**

## Not done

- No real phone, chat app, Firefox or Safari. Sharing was tested with a stand-in, and real phones may drop the message or the picture. **Try this first**
- No test with people, and no designer yet
- A picture with two QR codes in it: only one is looked at
- Several kinds at once: the sender gets no choice, because there is one kind
- The home page is a plan, not code. No security review
