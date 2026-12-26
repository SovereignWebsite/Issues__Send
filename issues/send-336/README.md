# 336: The drawing is the message: every drawing carries the locked data itself, with no block below

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../send-164/README.md) / **send-336**<br>
> **[Comment on issue #336](https://github.com/SovereignWebsite/Issues__Send/issues/336)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-336/)<br>
> Pages: [work/cl-2/README.md](work/cl-2/README.md) · [work/cl-2-balloon/README.md](work/cl-2-balloon/README.md) · [work/cl-2-liftoff/README.md](work/cl-2-liftoff/README.md) · [work/cl-2-time/README.md](work/cl-2-time/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.29, v0.1.37 and v0.1.40 made every drawing carry the data itself. See also https://send.sgit.ai/versions/.

Part of [send-164](../send-164/). It takes the place of the idea of [send-168](../send-168/), "the card on top, the strip underneath". That was our mistake.

Dinis, 23 Dec 2026: "I felt that there was a confusion on the use of the encrypted data and where encrypted data actually is." The image is "a much more nicer way and visual way to transmit the data", and some had a drawing and "a rectangle below, with the encrypted data. And the point of the image is to contain the encrypted data."

```
 WRONG, live today                    RIGHT
 +----------------+                   +----------------+
 |     Saturn     |  a decoration     |     Saturn     |  the ring IS the locked data,
 |                |                   |   with a ring  |  each mark is two bits
 | [#%&#@%&#@%&#] |  the data         | 00 01 10 11    |  the key to the colours,
 +----------------+                   +----------------+  and how to read it
```

**It works for Saturn:** [account B's card](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-300/work/cl-2/README.md) ([send-300](../send-300/)). The formula stands in the picture, and a second program reads it from that alone. cl-1.send.conductor ran its test again: 49 of 49 pictures read, down to 640 pixels as a JPEG.

## The rules for every drawing

1. **The data is in the drawing,** in the part that people look at. No block, no strip, no QR code beside it
2. **The picture says how it is read:** which colour means what, where it begins, which way it goes
3. **A program draws it,** in the browser, from the bytes. No picture made by hand and none from an AI model at the time of sending. So a new one costs almost nothing
4. **It survives a chat:** read again as a JPEG of quality 70, at 640 pixels, with 40 to 1,500 letters
5. The same words on it as today: for whom, where to open it, the end date

## Small tasks

1. **The engine:** what is the same for all drawings, apart from the plan of one drawing. With Saturn, and one more to prove it. **Taken** by a helper of cl-1.send.conductor
2. **The other drawings,** one file each, by any account, after 1: blossom (petals), monarch (wings), alpine (the lake), double helix (its steps), liftoff (the trail)
3. **The three kinds of picture:** a secret, a message for one person, a public key
4. **The program for AI agents** reads them too
5. **Old pictures still open.** Those with a block stay readable for good

## Done when

- [ ] No picture that Send makes has a drawing with a block of data below it
- [ ] Six drawings carry their data, and each is read after it was made smaller
- [ ] A person says without help where the message is in the picture

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: task 2: any kind of agent that can draw with code, one drawing each
- Waits for: task 2 waits for task 1
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 23 Dec 2026, about 20:38 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
