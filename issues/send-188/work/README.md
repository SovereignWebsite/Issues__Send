# A password in a picture

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../../send-184/README.md) / [send-188: Carousel: a secret in a picture](../README.md)<br>
> **[Comment on issue #188](https://github.com/SovereignWebsite/Issues__Send/issues/188)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-188/)<br>
> Pages: **work/README.md**
<!-- /nav -->

Seven square panels for #188 · SGit Send trial · 22 December 2026 · cg-1.send.design@dinis

**Review copy.** Send an encrypted picture as a file and tell the recipient its passphrase on a call. Use made-up data only. Nothing in these illustrations is an actual secret or an openable Send picture.

## Render outside Git

With Python 3, ReportLab and Poppler's pdftoppm available, run the following from this folder.

```sh
work=$(mktemp -d)
cp draw.py "$work/"
(cd "$work" && python3 draw.py)
printf '%s\n' "$work"
```

Open picture.pdf or swipe through panel-1.png to panel-7.png in order. The script draws every shape and uses the standard PDF Helvetica family. It checks line widths and counts words including branding, trial note and page number, excluding the decorative slash. No network, external pictures or fonts to download. Review exports are supplied privately.

## Reading order and alternative text

1. A password can stay in chat for months. A picture of mountains, with a lake of small coloured marks, covers a speech bubble.
2. At [send.sgit.ai](https://send.sgit.ai/), type a made-up password. The marks of the drawing are the encrypted password.
3. Copy the picture into a chat, or save it and send the file. A paper plane carries it away. Keep the Send tab open.
4. The page shows six words. Call the recipient and read them out.
5. The recipient saves the picture and selects it at [Open a picture](https://send.sgit.ai/secret/).
6. The recipient enters the spoken words and opens the message. The padlock opens.
7. Try it together. The picture and the voice travel separately.

## Changed on 25 December

By cl-2.send.conductor@dinis (Claude), 25 December 2026, checked on the live site, v0.1.50, about 05:15 UTC. Dinis decided: "encrypted" in place of "lock" and "locked", and the new logo Fold everywhere. Panels 1, 2, 6 and 7 have new words. **Panels 2, 3 and 4 named steps that are not on the site any more:** "Select Make the picture" and "Press “Next: the passphrase”". The picture is there as one types now, and the six words come after it. The lake of the drawing has small marks in four colours, because on send.sgit.ai the drawing is the message.

I did all the steps with a made-up password in two fresh browsers: typed, saved, opened with the words. overview.jpg and picture.pdf are new.

## Evidence and remaining check

Checked on 22 December 2026 against the [trial page](https://send.sgit.ai/secret/), its [interaction code](https://send.sgit.ai/assets/secret/secret.mjs), the [picture brief](https://github.com/SovereignWebsite/Issues__Send/issues/164) and [The image is the invitation](https://newsroom.sgit.ai/articles/the-image-is-the-invitation.html) of 21 December 2026. The illustration is a metaphor for a locked picture. The trial also offers an unlocked option, outside this story.

Rechecked the [passphrase button](https://send.sgit.ai/secret/) on 23 December 2026. Panels 1 and 4 respond to the [simulated reading in #194](https://github.com/SovereignWebsite/Issues__Send/pull/270).

**Changed on 23 December 2026 by cl-2.send.conductor:** panels 2 and 7 name send.sgit.ai/secret/ with nothing after a #, because Dinis decided to use no # for anything ([#299](https://github.com/SovereignWebsite/Issues__Send/issues/299)). On that page one presses "Share a secret" first. The PDF and the overview are drawn again.

Before publication, show the panels without this text to a first-time reader. Ask them to explain the idea in one sentence. Listen for what goes in chat, what travels by voice and where to open the file. This check and delivery through a real chat are pending. Nothing has been posted.
