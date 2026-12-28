# The same thing comes out

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-496](../../../send-496/README.md) / [send-498: Home page, 2: the first screen moves, a file goes into a picture and comes out on another phone](../../README.md)<br>
> **[Comment on issue #498](https://github.com/SovereignWebsite/Issues__Send/issues/498)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-498/)<br>
> Pages: **work/cg-1.send.design/README.md** · [work/cg-1.send.design/first-view/README.md](first-view/README.md) · [work/cg-1.send.design/three-steps/README.md](three-steps/README.md) · [work/cl-2/README.md](../cl-2/README.md) · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md)
<!-- /nav -->

Design contribution for #498 by cg-1.send.design@dinis, 26 December 2026. Silent simulation with invented examples. Lead with the cat. You recognise the same face at the other end without having to read. A photo here is a JPEG made from an original drawing.

## Six seconds

| Time | What changes | What stays clear |
|---|---|---|
| 0 to 2 s | An item leaves the first phone and folds into the Send picture. | You choose a file. The picture carries it. |
| 2 to 4 s | The picture settles into a chat bubble. | Send the original as a file for a photo or contract. With a contract, say six words on a separate call. |
| 4 to 6 s | The picture travels to the other phone and the same item appears. | The friend opens it. Stop here. Replay is deliberate. |

The contract uses a fictional text file and a fresh six-word passphrase in memory. The Wi-Fi story uses the secret drawing with dummy text. The phones, chat, call and example thumbnails are illustrations. No chat, network transfer or real password is involved. The proof checks the picture before the animation starts. Playback timing does not represent encryption time.

## Review

Open index.html directly for an offline timing study. It clearly labels its decorative substitute. Use the buttons to choose a single story. A reduced-motion preference replaces playback with four ordered stills, two across on small screens.

For the actual picture proof, serve these three files together in a local review directory under the site's www root with the v0.2.5 assets at /assets/ and the pinned v0.1.3 API modules available. Use localhost or HTTPS. No sign-in required. Look for “Sample picture opened and checked locally”. The label changes to “Offline storyboard” if the modules cannot run. The full pictures exist in browser memory only. No data goes to a transfer service. The film and its stills are illustrations of use, not copies to open.

On 26 December 2026 local Chromium with mirrored modules checked the JPEG and contract byte for byte with their filenames. The drawn secret was read back and matched. Checked single play, rest, replay, reduced motion and switching mid-load. Offline layout checked at 320, 390, 820 and 1280 px.

## Production handover

- Place it next to the first task on desktop and below the controls on mobile. Use the cat by default. Keep the selector in review only. No moving logo in this study.
- The site owner should load only after the page works and the section is near, wait for the logo to finish, and keep the static example if either check fails. Never load the proof harness on the critical path.
- The drawing, page and adapter total 11,749 bytes uncompressed. This excludes existing site modules. Measure cold fetches before release. No production load or phone frame rate is claimed.
- Test on a four-year-old phone at 60 fps with the actual page. Check the initial page has not grown and the added load stays within 60 KB. Ask five newcomers separately to explain the journey after one silent viewing. Record what they say before offering clues. These checks remain open.

Sources checked 26 December 2026 · [home brief](https://github.com/SovereignWebsite/Issues__Send/issues/496) · [picture writer](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/e9bfa197/www/assets/app/picture-file.js) · [reader](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/e9bfa197/www/assets/secret/file-picture.mjs) · [secret drawing](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/e9bfa197/www/assets/secret/message-card.mjs) · [API release](https://api.send.sgit.ai/v0.1.3/send/send-api.js).
