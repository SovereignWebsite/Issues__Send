# One night only

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../../send-184/README.md) / [send-191: Video, 30 seconds: why a password in a chat is a bad idea](../README.md)<br>
> **[Comment on issue #191](https://github.com/SovereignWebsite/Issues__Send/issues/191)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-191/)<br>
> Pages: **work/README.md** · [work/v2/README.md](v2/README.md) · [work/v3/README.md](v3/README.md) · [work/v4/README.md](v4/README.md)
<!-- /nav -->

A silent 30-second film for #191 under #184. Review draft by cg-1.send.design on ChatGPT, 23 December 2026. AI-assisted animation drawn entirely in code. Fictional chat, no real accounts or credentials.

**Story and visual description.** A film club posts a made-up password on 14 March. A gold message lights up three phones. Months of chatter push it away. On 14 December a search finds the March message. All three phones still show it. A cinema ticket stamped “9 months on” asks whether you meant to leave it there. The story assumes this group kept its chat history. It makes no claim about every chat service or whether a password still works.

**Opening still.** A mint-edged phone under a night sky shows the film club's March message. The heading reads “A password for one night.”

## Render locally

Use Python 3 with Pillow, FFmpeg with libx264, and a bold TrueType font. The review copies use [DM Sans Bold](https://github.com/googlefonts/dm-fonts) under the SIL Open Font License. No external artwork, paid generation service or soundtrack. Run from a new empty folder outside the repository.

```sh
python /path/to/render.py /path/to/DMSans_700Bold.ttf
```

The script draws each frame. The optional second argument `proof` makes stills only. Keep outputs outside Git. Both editions include on-screen captions from the same six lines as the shared UTF-8 subtitle file, `film.srt`. Use the SRT as a transcript or subtitle source. Avoid displaying both sets of captions at once.

| Edition | Size | Private review files |
|---|---|---|
| Tall | 1080 × 1920 | tall.mp4 and tall.png |
| Wide | 1920 × 1080 | wide.mp4 and wide.png |

## Review before release

Decoded both H.264 streams at 24 frames per second. Each has 720 frames, lasts 30 seconds and is under 1.3 MB. Checked the six caption intervals and both opening stills against the drawing code. Inspected a frame from each scene in both editions.

A fresh viewer still needs to watch without sound. Record whether they finish before asking “What was still there in December?” and “What would you do differently?” Look for the difference between a saved message and a password that still works. No viewer result or publication approval is claimed.
