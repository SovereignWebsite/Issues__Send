# The four films, with a voice (#501)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-521](../../../send-521/README.md) / [send-501: The media centre: see, review and download every film, picture and animation, in the admin section](../../README.md)<br>
> **[Comment on issue #501](https://github.com/SovereignWebsite/Issues__Send/issues/501)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-501/)<br>
> Pages: [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2-films/README.md](../cl-2-films/README.md) · **work/cl-2-voice/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 27 December 2026. Dinis said yes in this agent's own session, 27 December, 15:05 UTC: "Use the voice Ian". **Nothing is posted.**

![Moments of the films about a file, about a key and about two agents, in the tall shape, with the words on the screen](films.webp)

- **Where:** the public vault of drafts, folder `501-films-with-voice`, wide and tall. The ones without sound stay in `501-films-with-words`, so the media centre that is live today goes on working
- **The voice:** "Ian - Professional, Warm, Calm" of ElevenLabs, `70HFmYdPmz1aKiKW6Zx3`, model eleven_v4: the one of the newsroom films. One recording for each film, 647 credits in all, about 13 US cents
- **The times come from the voice.** Each sentence stands on the screen a little before it is said, and a little longer. 25, 27, 27 and 30 seconds
- **In the media centre:** `media.patch`, for `send-233-join`. The question to Dinis is now "May this one be posted?", and the text of each post says that the voice is made with AI

## Checked

- Each recording has as many sentences as its film, and each one stands in its own scene
- Sound -16 LUFS was asked for, and the loudest peak of the first film is -1.4 dB
- The gate and test_media pass with the patch, and the list was made from the real vault

## Not checked

- Nobody has listened yet, and I cannot hear: the tone, and how "SGit Send" is said, are for Dinis's ear. The name is on the screen only, and "Send" is said

## Make them again

`voice.py cut <name> <recording>`, then `film.mjs film <name> <wide|tall>` of `work/cl-2-films`, then `voice.py join <name> <wide|tall>`. The four JSON files are the times of these recordings.
