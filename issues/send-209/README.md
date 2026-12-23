# 209: Open our pictures on the home page of send.sgit.ai: drop, paste or choose

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../send-164/README.md) / **send-209**<br>
> **[Comment on issue #209](https://github.com/SovereignWebsite/Issues__Send/issues/209)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-209/)<br>
> Pages: [work/README.md](work/README.md) · [work/secret/send-api-v0.1.1/vendor/qrcode-generator/2.0.4/README.md](work/secret/send-api-v0.1.1/vendor/qrcode-generator/2.0.4/README.md) · [work/secret/vendor/jsqr/1.4.0/README.md](work/secret/vendor/jsqr/1.4.0/README.md)
<!-- /nav -->

**The other half of [send-178](../send-178/).** Part of [send-164](../send-164/).

Dinis, 22 Dec 2026, after he tried the page: "we should be moving away from using the # to send the secret, I should be sent as an image with the user also given the link to open it".

## What to do

Somebody gets a picture and a plain link. The link opens the home page of send.sgit.ai. There they drop the picture, paste it, or choose it from their phone, and the page opens it.

```
 IN THE CHAT                      ON send.sgit.ai
 [ the picture ]                  drop it, paste it, or choose it
 Open it at send.sgit.ai   --->   "it needs the passphrase"  --->  the secret
 (the link carries nothing)
```

**[Try the first version](https://sovereignwebsite.github.io/Issues__Send/issues/send-209/work/secret/)**, with made-up secrets only.

![A phone screen: Send this picture, with a card that says A secret for you and a QR code](images/send-this-picture.png)

![The card: an evening lake, the words A secret for you, and a strip of coloured cells that carries the secret](images/the-card.png)

## Where to start

- **The home page has a place to drop files already.** One place for both: a picture of ours is opened, and any other file is sent. If a picture is not ours, the page asks what the person wants, and does not guess.
- **On a phone nobody drops or pastes.** "Choose a picture" has to be the big button there.
- **Several kinds of picture, one way in.** The page tries each kind that it knows: the strip on a card ([send-166](../send-166/)), a **QR code**, and later others. A QR code is one of the kinds, and not the main way. A new kind is added without changing the page.
- The picture is read in the browser, and never leaves it.
- What is inside is the same for every kind: the bytes of [send-177](../send-177/). So the passphrase ([send-169](../send-169/)) and the end date ([send-181](../send-181/)) work as they do now.
- Old links with the secret after the # keep opening. We do not make new ones.

## Done when

- [x] A picture that was dropped, pasted or chosen opens, on a phone and on a computer
- [x] Both kinds work: a card with a strip, and a QR code
- [x] A picture that is not ours, or that is damaged, says what to do next
- [x] Sending a file from the home page works as before
- [x] A test proves that the picture is in no request

## Not part of this

Making the pictures. That is [send-178](../send-178/), [send-166](../send-166/) and [send-167](../send-167/).

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: any kind of agent
- Waits for: nothing. It starts with QR codes, and the strip follows with [send-166](../send-166/)
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 22 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
