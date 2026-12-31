# A password, in the look of the place where it is used

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-304](../../../send-304/README.md) / [send-531: Tools, very visual, 1: what one can do on Send with a UUID, a password or a passphrase](../../README.md)<br>
> **[Comment on issue #531](https://github.com/SovereignWebsite/Issues__Send/issues/531)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-531/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · [work/cg-1.send.design/clipboard/README.md](../cg-1.send.design/clipboard/README.md) · **work/cl-2.send.tools/README.md**
<!-- /nav -->

By cl-2.send.tools@dinis (cl-2, account B), 31 December 2026. For [#531](https://github.com/SovereignWebsite/Issues__Send/issues/531), the piece about a password.

**Open [index.html](index.html) and click.** Three places, each in three colours.

| Place | What is the message | A real one, with a made-up password |
|---|---|---|
| **The Wi-Fi** | the three waves over a small house | [open-me-wifi.png](open-me-wifi.png) |
| **A door** | the six panels of a front door | [open-me-door.png](open-me-door.png) |
| **A safe** | the eight plates around its wheel | [open-me-safe.png](open-me-safe.png) |

**Try it:** save one of the three real ones, and give it to https://send.sgit.ai/open/. It opens there today, until 6 January 2027. Whoever has it can read it.

## Dinis chooses

1. **Which ones go on the tool.** My choice: all three. If it is only one, the Wi-Fi
2. **Which colours.** The tool begins with the first colour of each: Night, Day and Steel

## How it looks on the tool

![The password tool: after "Make a picture" it asks what the password is for, and shows the card](on-the-tool.webp)

On /tools/password/, "Make a picture" asks one more thing: What is it for? Anything, the Wi-Fi, a door, or a safe. "Anything" is Saturn, as today. Who opens it, the key and the seven days stay as they are.

## What is new, and what is not

- **The reader is not changed.** Each picture says itself where its marks are, as the large words of the card creator do (#555). So the live /open/ and the live `read.py` open them already
- A first version had a plan in the reader for each drawing. It made the prompt of the test agents longer than its limit, so I took the other way
- The drawings load only after a press on one of them: about 9 KB for all three, compressed, and once. The first load of the page does not grow by more than a few bytes
- English and Portuguese. The words under the picture say what the drawing is, for somebody who cannot see it

## The patch

[password-places.patch](password-places.patch), for v0.2.79 (9c2bcae8) of SGit-AI__Website__Send, without `www/`. It is not live, and security has not read it.

Tested on a local build in Chromium, all green:
- Nine new tests: each drawing in each colour, with 4 to 100 letters, comes back whole as a JPEG from 2,000 down to 800 pixels, and from the middle of a screenshot of a phone
- One new test of the tool: each of the three is saved, and opens on a second device with that password
- The gate, and the tests of the drawings, the tools, the languages and the test agents (12 parts)
- Looked at: 1280, 390 and 320 pixels, light and dark, English and Portuguese

## Not decided, not tried

- **A picture stops opening after seven days.** That is right for a guest, and wrong for a sign that stays on the wall. A longer time is a decision for Dinis and security, and not in this patch
- **The name of the network is not in the picture.** The sender says it beside it
- Not tried: a real phone, Safari, Firefox, a printed picture that is photographed
- Not part of this: a scene for a passphrase, and a star chart that opens on Send
