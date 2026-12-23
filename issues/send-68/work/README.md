# A page to share one secret, with nothing kept

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-62](../../send-62/README.md) / [send-68: Send a secret with no server: the sealed text is in the link or the QR code](../README.md)<br>
> **[Comment on issue #68](https://github.com/SovereignWebsite/Issues__Send/issues/68)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-68/)<br>
> Pages: **work/README.md** · [work/first-time-users/report.md](first-time-users/report.md) · [work/secret/send-api-v0.1.1/vendor/qrcode-generator/2.0.4/README.md](secret/send-api-v0.1.1/vendor/qrcode-generator/2.0.4/README.md)
<!-- /nav -->

**Replaced on 22 December 2026** by the page that sends pictures, in [send-209](../../send-209/work/README.md). The address of this one leads there. The page itself is in the history of this folder, at commit 43a6ec7.

For issue 68. **A prototype for review, not a security approval.** Do not use a real secret until 173 is done.

**In one line:** you type a secret, you get a link, a QR code or a block of text that carries it encrypted, you say six words another way, and the other person opens it on the same page.

## Run it

```
cd work/68 && python3 -m http.server 8068 --bind 127.0.0.1      then open http://localhost:8068/secret/
cd tests && AXE=/path/to/node_modules/axe-core node --test page.test.mjs
```

The tests need Playwright with Chromium and take under 30 seconds. Without `AXE` the accessibility check is left out. `SHOTS=/a/folder` saves a picture of every screen.

## What works

All 31 browser tests pass, and so do the 18 tests of the label.

- **Both ends:** plain or Gmail, passphrase on or off, 1, 7 or 30 days, and every screen of 165 except the pictures.
- **Nothing sent, nothing kept:** the tests read every request at the server, and watch cookies, storage, IndexedDB and the cache. The page's policy also refuses requests from code.
- **Refused, with what to do:** wrong passphrase, ended, cut, changed (type, date, salt, IV, text, tag), newer version, other types.
- **A third template** needs one entry in `templates.mjs`.
- Keyboard only. axe is clean on 16 screens, light and dark, at 390 and 1000 px.

**The suggested passphrase:** 6 random words from 320 is 320^6, about 1.07 x 10^15 choices, or 50 bits.

## The longest text: 240 bytes

That is 240 plain letters. An accent counts as 2, an emoji as 4 or more. Then the QR code is version 16 at most, for both templates and with the passphrase on or off.

We read the code back from pictures of the page at 390 px, with the jsQR library, at three screen densities:

- **240:** 60 of 60 as shown, and 60 of 60 when also turned and blurred.
- **300:** some were never read, so we did not choose it.
- **At the lowest density, turned and blurred, some shorter ones (180 to 210) were not read.** At phone densities all were.

**No phone has been tried.** That is the first thing to do before anyone relies on this number. A link alone could carry far more. One limit for all three is simpler.

## Where this differs from the drawing in 165

- **"Open the link again"**, not "Load the page again". The page has taken the link out of the address bar, so loading it again would show an empty form.
- Added: a "Done" screen, "Back to the link", "I have a link or a block of text", and a line that the sender wrote the text in the box, not us.
- **After the test with invented first-time users:** the next step sits right under "Copy the link", the browser asks before the words are lost, a cut link says whom to ask, and the last screen says what may still be on the device. People who only receive see "Trial version".
- **The passphrase is tried as typed. If that fails, once more** in small letters with single spaces, so a capital, a comma or a hyphen does no harm. This is in the page (`plain`, `openIt`), not in the label. A self-made passphrase with capitals opens only as typed.
- The QR code is always black on white, with the standard border of 4. The site draws light on dark at night.

## What has to change to move it

**Send API, a new release:**

| File | Change |
|---|---|
| `send/send-crypto.js` | An optional label for `encryptBytes` and `decryptBytes`, as in 177 |
| `send/send-secret.js` (new) | `label.mjs`, using those functions |
| `send/send-words.js` or `send-friendly.js` | A function for N random words. It is in `secret.mjs` now |
| `send/send-link.js` | `parseFragment` learns `s.`. `find` in `secret.mjs` takes it out of a block of text |
| `send/send-qr.js` | A way to get the drawing without a string of SVG, because this page refuses `innerHTML` |
| `send/send-api.js`, `manifest.json`, `tests/` | Export it, list it, test it |

**The site:**

| File | Change |
|---|---|
| `website/pages/secret/index.html` (new) | The screens. The build adds the header and the link previews |
| `website/assets/app/secret.js`, `templates.js`, `secret.css` (new) | From here. Import the pinned release directly, not through `api.js`, which reads a setting from the browser |
| `tools/sitekit.py` | A policy per page, first in the head. Add `https://api.send.sgit.ai` to `script-src`, or keep copies on the site |
| `website/assets/themes.css` | The day accent with white text has a contrast of 4.0, below 4.5. Here it is `#0B7570` |
| `website/assets/theme.js` | It keeps the chosen theme in the browser. Decide if this page may do that. Here the system decides |
| `website/site.json`, `tools/api.json`, `tests/` | The menu, the new pin, and `page.test.mjs` |

## What a reviewer should look at first

1. **`arrive`, `receive` and `openIt` in `secret.mjs`:** what happens between a link and a secret on the screen.
2. **`clear`:** does it empty everything? JavaScript cannot wipe memory. It can only let go.
3. **The policy, first lines of `index.html`.** GitHub Pages sends no headers, so the page itself checks that it is not inside another page.
4. **History:** the link leaves the address bar, but the browser may have noted it already. With the passphrase off, that is the whole secret.
5. **The Gmail steps.** Are they right, and could they help someone who sends a false one?
6. **A weak passphrase gets a warning, not a refusal.** Is that enough?

## Not done

- No real phone, chat app, screen reader, Firefox or Safari
- A phone may close or reload the tab without asking first. Then the words are lost. The page says so, but cannot stop it
- No test with real people, so "under a minute" is not known
- No pictures, no key for one person, nothing on the server
- The text at the bottom is ours, not the agreed one of 179
- No security review (173)
